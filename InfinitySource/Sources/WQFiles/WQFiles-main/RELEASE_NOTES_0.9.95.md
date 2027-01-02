> **Requires:** iOS 15.0 or later (Shortcuts actions: iOS 16). iOS 26 and iOS 27 up to 27.3 beta 1 use worse_query when the signature has an App Group, and hotd0g otherwise; iOS 15 to 18 and iOS 27.3 beta 2+ use hotd0g.
> **hotd0g needs:** no special entitlement, but the signature must have an application-identifier (needed at least on iOS 16 and 17): with TrollStore or TrollStore Lite, install **WQFiles-trollstore.tipa**, not WQFiles.ipa. On iOS 18 and later it needs a FileProvider carrier, which WQ Files now sets up by itself. See [Signing: hotd0g](https://github.com/kolbicz/WQFiles#signing-hotd0g-ios-161718).


# Worse Query Files 0.9.95

Favorites keep working when an app gets a new folder, the Cache Cleaner can leave out small apps, and WQ Files can open items that their own permissions lock.

## New

- **Minimum Size in the Cache Cleaner (#155):** **Select → Minimum Size** hides apps with less than 1, 10, 50, 100 or 500 MB to clean. Hidden apps are never cleaned from this screen. Crash Logs and folders you added yourself stay in the list. It is off by default, and shortcuts don't use it.

## Improved

- **Favorites follow their app (#154):** iOS gives an app a new folder when you install it again, and sometimes when it is updated. A Favorite in an app's data stopped opening then. It now remembers its app, finds the new folder when you tap it, and keeps its name and place.
  - Open WQ Files once after updating, so that your existing Favorites can learn which app they belong to.
  - A Favorite that is already broken is repaired only if iOS still knows whose folder it was. Otherwise, remove it and add the folder again.
- **Change and Open (#152):** some apps take away the read permission of their own files or folders. The "No access" message now has a button that adds just the permission needed and opens the item. Items that belong to root still can't be opened. The app may have locked the item on purpose, and WQ Files doesn't change the permissions back afterwards.

## Credit

001-001haha reported the broken Favorites ([#154](https://github.com/kolbicz/WQFiles/issues/154)), eyyybroo suggested the minimum size ([#155](https://github.com/kolbicz/WQFiles/issues/155)), and free-as-bird reported the locked files ([#152](https://github.com/kolbicz/WQFiles/issues/152)).

Sandbox escapes: worse_query by forcequit ([@forcequitOS](https://x.com/forcequitOS)) and hotd0g by lost ([@lost_fnm](https://x.com/lost_fnm)), both GPL-3.0-or-later.
