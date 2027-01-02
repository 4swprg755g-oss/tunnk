#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v xcodebuild >/dev/null || ! command -v xcrun >/dev/null; then
  echo "Cần máy Mac có Xcode và iOS SDK." >&2
  exit 1
fi
cmp InfinityUI/AccessAPI.swift Admin/InfinityUI/AccessAPI.swift
mkdir -p build
work="$(mktemp -d "$PWD/build/admin.XXXXXXXX")"
dest="$work/InfinityAdmin.ipa"
if [[ -n "${1:-}" ]]; then
  [[ "$1" == /*.ipa ]] || { echo "Hãy dùng đường dẫn tuyệt đối tới tệp .ipa"; exit 2; }
  dest="$1"
fi
xcodebuild -project Admin/InfinityAdmin.xcodeproj -scheme InfinityAdmin \
  -destination 'generic/platform=iOS' -configuration Release -sdk iphoneos \
  -derivedDataPath "$work/Derived" ARCHS=arm64 ONLY_ACTIVE_ARCH=NO \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" \
  CONFIGURATION_BUILD_DIR="$work/Output" build 2>&1 | tee "$work/build.log"
app="$work/Output/InfinityAdmin.app"
plutil -lint "$app/Info.plist"
xcrun lipo "$app/InfinityAdmin" -verify_arch arm64
mkdir -p "$work/Pack/Payload"
ditto "$app" "$work/Pack/Payload/InfinityAdmin.app"
(cd "$work/Pack" && zip -Xqry "$work/unsigned.zip" Payload)
unzip -tq "$work/unsigned.zip"
cp "$work/unsigned.zip" "$dest"
echo "Đã tạo $dest (chưa ký)"
