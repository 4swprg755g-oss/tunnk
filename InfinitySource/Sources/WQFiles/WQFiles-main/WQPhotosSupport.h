//
//  WQPhotosSupport.h
//  WQ Files
//
//  Matching files in DCIM to items in the Photos library (no Photos
//  framework), so it can be tested.
//

#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

// "DCIM/100APPLE/IMG_0001.JPG" for a file in one of DCIM's folders: how the
// Photos library names it (folder and file name). nil for anything else.
static inline NSString *_Nullable WQPhotosKeyForPath(NSString *path)
{
    if ([path hasPrefix:@"/var/"]) path = [@"/private" stringByAppendingString:path];
    NSString *media = @"/private/var/mobile/Media/";
    if (![path hasPrefix:media]) return nil;
    NSString *key = [path substringFromIndex:media.length];
    NSArray<NSString *> *parts = [key componentsSeparatedByString:@"/"];
    if (parts.count < 3 || ![parts[0] isEqualToString:@"DCIM"]) return nil;
    for (NSString *part in parts) if (!part.length || [part hasPrefix:@"."]) return nil;
    return key;
}

// The keys in `wanted` that Photos doesn't list. A file next to a listed one
// with the same name but another extension belongs to it (a Live Photo's
// video, an edit's .AAE) and goes along with it, so it isn't missing.
static inline NSArray<NSString *> *WQPhotosMissingKeys(NSArray<NSString *> *wanted, NSSet<NSString *> *found)
{
    NSMutableSet<NSString *> *stems = [NSMutableSet new];
    for (NSString *key in found) [stems addObject:key.stringByDeletingPathExtension];
    NSMutableArray<NSString *> *missing = [NSMutableArray new];
    for (NSString *key in wanted)
        if (![found containsObject:key] && ![stems containsObject:key.stringByDeletingPathExtension]) [missing addObject:key];
    return missing;
}

NS_ASSUME_NONNULL_END
