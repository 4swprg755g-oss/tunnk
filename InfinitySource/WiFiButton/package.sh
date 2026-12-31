#!/bin/bash
# Run on a Mac with Xcode and dpkg-deb. An already linked arm64e binary can
# also be supplied as the first argument when cross-compiling on Linux.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
temp="$(mktemp -d "$PWD/build/stage.XXXXXXXX")"
out="$temp/root/var/jb/Library/MobileSubstrate/DynamicLibraries"
mkdir -p "$temp/root/DEBIAN" "$out"
bin="$out/InfinityWiFi.dylib"
if [[ $# -eq 0 ]]; then
    xcrun --sdk iphoneos clang -target arm64e-apple-ios16.0 -isysroot "$(xcrun --sdk iphoneos --show-sdk-path)" \
        -fobjc-arc -fvisibility=hidden -fblocks -Os -dynamiclib -Wno-deprecated-declarations \
        -framework Foundation -framework UIKit -framework CoreGraphics -framework QuartzCore \
        -Wl,-install_name,@rpath/InfinityWiFi.dylib -o "$bin" InfinityWiFi.m
    codesign -f -s - "$bin"
    codesign -v "$bin"
    xcrun lipo -verify_arch arm64e "$bin"
else
    cp "$1" "$bin"
fi
file "$bin" | grep -Eq 'arm64e'
cp control "$temp/root/DEBIAN/control"
cp InfinityWiFi.plist "$out/"
find "$temp/root" -type d -exec chmod 755 {} +
chmod 644 "$temp/root/DEBIAN/control" "$out/InfinityWiFi.plist"
chmod 755 "$bin"
dpkg-deb -Zxz --root-owner-group --build "$temp/root" build/Infinity-WiFi-iOS18-rootless.deb
