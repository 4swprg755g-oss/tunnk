//
//  WQPhotos.m
//  WQ Files: Delete from Photos (#149)
//
//  Deleting a file in DCIM leaves its entry and thumbnail in the Photos
//  library. This deletes the library's item instead, which takes the file
//  along when Photos empties its Recently Deleted.
//

#import "WQPhotos.h"
#import "WQPhotosSupport.h"
#import "WQAccess.h"
#import "WQLocalization.h"
#import "WQUI.h"
#import <Photos/Photos.h>

BOOL wq_photos_can_delete(NSArray<NSString *> *paths)
{
    for (NSString *path in paths) if (!WQPhotosKeyForPath(path)) return NO;
    return paths.count > 0;
}

// An asset's folder and file name. PhotoKit has both but doesn't document
// them; if iOS stops answering, nothing is found and nothing is deleted.
static NSString *wq_photos_asset_key(PHAsset *asset)
{
    @try {
        NSString *directory = [asset valueForKey:@"directory"], *name = [asset valueForKey:@"filename"];
        if (![directory isKindOfClass:NSString.class] || ![name isKindOfClass:NSString.class]) return nil;
        return [directory stringByAppendingPathComponent:name];
    } @catch (NSException *exception) {
        return nil;
    }
}

// The library's items for `keys`, by key. Reads the library: off the main thread.
static NSDictionary<NSString *, PHAsset *> *wq_photos_find(NSSet<NSString *> *keys)
{
    PHFetchOptions *options = [PHFetchOptions new];
    options.includeHiddenAssets = YES;
    options.includeAllBurstAssets = YES;
    PHFetchResult<PHAsset *> *all = [PHAsset fetchAssetsWithOptions:options];
    NSMutableDictionary<NSString *, PHAsset *> *found = [NSMutableDictionary new];
    NSUInteger unnamed = 0;
    // Newest last: what is looked for is more often recent.
    for (NSUInteger i = all.count; i-- > 0 && found.count < keys.count;) {
        @autoreleasepool {
            PHAsset *asset = [all objectAtIndex:i];
            NSString *key = wq_photos_asset_key(asset);
            if (!key) unnamed++;
            else if ([keys containsObject:key]) found[key] = asset;
        }
    }
    wq_log(@"photos: found %lu of %lu file(s) among %lu items (%lu without a file name)", (unsigned long)found.count,
           (unsigned long)keys.count, (unsigned long)all.count, (unsigned long)unnamed);
    return found;
}

static void wq_photos_ask_for_access(UIViewController *host)
{
    UIAlertController *alert = wq_alert_controller(@"Cannot delete",
        @"To delete from Photos, WQ Files needs full access to your photo library. You can allow it in the Settings app, under WQ Files → Photos.",
        UIAlertControllerStyleAlert);
    [alert addAction:wq_alert_action(@"Cancel", UIAlertActionStyleCancel, nil)];
    [alert addAction:wq_alert_action(@"Settings", UIAlertActionStyleDefault, ^(UIAlertAction *__unused a) {
        [UIApplication.sharedApplication openURL:[NSURL URLWithString:UIApplicationOpenSettingsURLString] options:@{} completionHandler:nil];
    })];
    [wq_presentation_host(host) presentViewController:alert animated:YES completion:nil];
}

static void wq_photos_delete_found(UIViewController *host, NSArray<NSString *> *keys, void (^finished)(void))
{
    dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
        NSDictionary<NSString *, PHAsset *> *found = wq_photos_find([NSSet setWithArray:keys]);
        NSArray<NSString *> *missing = WQPhotosMissingKeys(keys, [NSSet setWithArray:found.allKeys]);
        // Kept: iOS's own question makes the app inactive for a moment, and a
        // plain alert is dropped then.
        void (^reportMissing)(void) = ^{
            if (!missing.count) return;
            NSString *why = WQLocalized(@"WQ Files couldn't find this in your photo library. It may be hidden, already in Recently Deleted in the Photos app, or part of another photo, such as a Live Photo.");
            wq_alert_kept(host, @"Cannot delete", WQVerbatim(keys.count == 1 ? why
                : WQLocalizedFormat(@"Items not deleted: %lu of %lu.\n\n%@", (unsigned long)missing.count, (unsigned long)keys.count, why)));
        };
        if (!found.count) {
            dispatch_async(dispatch_get_main_queue(), reportMissing);
            return;
        }
        [PHPhotoLibrary.sharedPhotoLibrary performChanges:^{
            [PHAssetChangeRequest deleteAssets:found.allValues];
        } completionHandler:^(BOOL ok, NSError *error) {
            BOOL cancelled = !ok && [error.domain isEqualToString:PHPhotosErrorDomain] && error.code == PHPhotosErrorUserCancelled;
            wq_log(@"photos: delete %lu item(s): %@", (unsigned long)found.count, ok ? @"OK" : cancelled ? @"cancelled" : (id)error);
            dispatch_async(dispatch_get_main_queue(), ^{
                if (ok) {
                    finished();
                    reportMissing();
                } else if (!cancelled) {
                    wq_alert_kept(host, @"Cannot delete", WQVerbatim(error.localizedDescription ?: WQLocalized(@"unknown error")));
                }
            });
        }];
    });
}

void wq_delete_from_photos(UIViewController *host, NSArray<NSString *> *paths, void (^finished)(void))
{
    NSMutableArray<NSString *> *keys = [NSMutableArray new];
    for (NSString *path in paths) {
        NSString *key = WQPhotosKeyForPath(path);
        if (key) [keys addObject:key];
    }
    if (!keys.count) return;
    [PHPhotoLibrary requestAuthorizationForAccessLevel:PHAccessLevelReadWrite handler:^(PHAuthorizationStatus status) {
        dispatch_async(dispatch_get_main_queue(), ^{
            // Limited access shows only the chosen photos, so the one to
            // delete would look as if it weren't in the library.
            if (status == PHAuthorizationStatusAuthorized) wq_photos_delete_found(host, keys, finished);
            else {
                wq_log(@"photos: no full access (status %ld)", (long)status);
                wq_photos_ask_for_access(host);
            }
        });
    }];
}
