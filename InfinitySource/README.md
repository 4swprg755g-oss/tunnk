# Unified WQ + Infinity SRC (v2 - Fixed Integration)

Gộp hoàn chỉnh hai gói mã nguồn **WQFiles** và **Infinity-136-SRC** thành một cấu trúc dự án iOS thống nhất với giao diện `TabView` 2 tab (`WQ` và `Infinity`).

## Các mục đã sửa & hoàn thiện tích hợp
1. **Bổ sung Entry Point (`HostTabView/UnifiedApp.swift`)**: Thêm `@main struct UnifiedWQInfinityApp` để project có thể khởi chạy trực tiếp trên Xcode mà không bị thiếu điểm vào ứng dụng.
2. **Bổ sung `HostTabView/Info.plist` & `HostTabView/Unified.entitlements`**: Đầy đủ cấu hình bundle, hướng màn hình iPhone/iPad và quyền App Group / File Sharing.
3. **Cập nhật `project.yml` (XcodeGen)**: Cấu hình `info`, `entitlements`, `excludes`, `TARGETED_DEVICE_FAMILY`, `SWIFT_VERSION: 5.9` và `iOS 17.0` để tránh lỗi duplicate resource / missing Info.plist khi chạy `xcodegen generate`.
4. **Cải tiến `HostTabView/UnifiedSourceRootView.swift`**:
   - Hiển thị đúng số lượng file thực tế đã quét từ `Sources/WQFiles/WQFiles-main` (180 files) và `Sources/Infinity136` (149 files).
   - Lọc bỏ file ẩn/thư mục rỗng khi duyệt Bundle, gắn icon theo loại file (`.swift`, `.m`, `.plist`, ảnh, âm thanh/video).
   - Giữ tách biệt `buildPhase: none` cho hai cây nguồn gốc để tránh xung đột symbol/Info.plist khi biên dịch thực tế.

## Cách mở & build trên Xcode
```bash
brew install xcodegen
cd CombinedSRC
xcodegen generate
open UnifiedWQInfinitySRC.xcodeproj
```
