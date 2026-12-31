#!/usr/bin/env bash
# Build and package locally without a signing identity or a network request.
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v xcodebuild >/dev/null || ! command -v xcrun >/dev/null; then
  echo "Cần máy Mac có Xcode và iOS SDK." >&2
  exit 1
fi
mkdir -p build
work="$(mktemp -d "$PWD/build/release.XXXXXXXX")"
echo "Thư mục kết quả $work"
set -o pipefail
{
  xcodebuild -project MidnightInfinity.xcodeproj -scheme MidnightInfinity \
    -destination 'generic/platform=iOS' -configuration Release -sdk iphoneos \
    -derivedDataPath "$work/Derived" ARCHS=arm64 ONLY_ACTIVE_ARCH=NO \
    CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" \
    CONFIGURATION_BUILD_DIR="$work/Output" build
  app="$work/Output/MidnightInfinity.app"
  test -s "$app/Info.plist"
  xcrun lipo "$app/MidnightInfinity" -verify_arch arm64
  for f in Resources/*.bin Resources/FormaCore.js Resources/AimDrag.js Resources/*.mp3 Resources/Horizon.mp4; do cmp "$f" "$app/$(basename "$f")"; done
  plutil -lint Infinity.entitlements
  cp Infinity.entitlements "$work/Infinity.entitlements"
  mkdir -p "$work/Pack/Payload"
  ditto "$app" "$work/Pack/Payload/MidnightInfinity.app"
  cd "$work/Pack"
  zip -Xqry "$work/Infinity.ipa" Payload
  unzip -tq "$work/Infinity.ipa"
  echo "Đã tạo $work/Infinity.ipa (chưa ký)"
} 2>&1 | tee "$work/build.log"
