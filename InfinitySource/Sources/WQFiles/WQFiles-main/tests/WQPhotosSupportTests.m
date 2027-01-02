#import <Foundation/Foundation.h>
#import "WQPhotosSupport.h"

static int failures;

#define WQCheck(condition) do { \
    if (!(condition)) { \
        fprintf(stderr, "FAIL %s:%d: %s\n", __func__, __LINE__, #condition); \
        failures++; \
    } \
} while (0)

int main(void)
{
    @autoreleasepool {
        // Only files in one of DCIM's folders have an entry in Photos (#149).
        NSString *key = @"DCIM/100APPLE/IMG_0001.JPG";
        WQCheck([WQPhotosKeyForPath(@"/private/var/mobile/Media/DCIM/100APPLE/IMG_0001.JPG") isEqualToString:key]);
        WQCheck([WQPhotosKeyForPath(@"/var/mobile/Media/DCIM/100APPLE/IMG_0001.JPG") isEqualToString:key]);
        for (NSString *other in @[@"/private/var/mobile/Media/DCIM", @"/private/var/mobile/Media/DCIM/100APPLE",
                                  @"/private/var/mobile/Media/DCIM/100APPLE/", @"/private/var/mobile/Media/DCIM/.MISC/Incoming/a.jpg",
                                  @"/private/var/mobile/Media/DCIM/100APPLE/../a.jpg", @"/private/var/mobile/Media/DCIM2/100APPLE/a.jpg",
                                  @"/private/var/mobile/Media/PhotoData/Thumbnails/a.jpg", @"/private/var/mobile/Media/Downloads/x/a.jpg",
                                  @"/tmp/private/var/mobile/Media/DCIM/100APPLE/a.jpg", @""])
            WQCheck(WQPhotosKeyForPath(other) == nil);

        // A Live Photo's video and an edit's .AAE go along with their photo.
        NSArray<NSString *> *wanted = @[@"DCIM/100APPLE/IMG_0001.HEIC", @"DCIM/100APPLE/IMG_0001.MOV", @"DCIM/100APPLE/IMG_0001.AAE",
                                        @"DCIM/100APPLE/IMG_0002.JPG", @"DCIM/101APPLE/IMG_0001.MOV"];
        NSArray<NSString *> *missing = WQPhotosMissingKeys(wanted, [NSSet setWithObject:wanted[0]]);
        WQCheck([missing isEqualToArray:(@[wanted[3], wanted[4]])]);
        WQCheck([WQPhotosMissingKeys(wanted, [NSSet set]) isEqualToArray:wanted]);
    }
    if (failures) return 1;
    puts("All Photos matching tests passed.");
    return 0;
}
