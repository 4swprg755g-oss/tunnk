//
//  WQPhotos.h
//  WQ Files: Delete from Photos (#149)
//

#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

// Whether every one of `paths` is a file Photos may list (see WQPhotosSupport.h).
BOOL wq_photos_can_delete(NSArray<NSString *> *paths);
// Deletes the Photos items `paths` belong to, through Photos: iOS asks for
// access the first time and confirms every delete itself. The items go to
// Recently Deleted in Photos. `finished` runs on the main thread after a
// delete, not when nothing was deleted.
void wq_delete_from_photos(UIViewController *host, NSArray<NSString *> *paths, void (^finished)(void));

NS_ASSUME_NONNULL_END
