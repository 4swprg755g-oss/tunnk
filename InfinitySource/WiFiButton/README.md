# Infinity Wi-Fi 1.0 · Gói thử nghiệm

Gói này dành cho iPhone **iOS 18.x, arm64e**, có sẵn môi trường **rootless** chuẩn và hỗ trợ tiện ích SpringBoard. Kiểm tra tên công cụ jailbreak, phiên bản iOS đầy đủ và khả năng tương thích trước khi cài. ESign dùng cho IPA. Gói .deb cần trình quản lý gói của máy đã jailbreak. Gói không cần Phím tắt, không đọc lưu lượng mạng và không nạp vào game.

## Dùng thử

1. Trên máy tương thích, mở tệp .deb bằng trình quản lý gói, kiểm tra tên «Infinity Wi-Fi», chỉ cài khi các phụ thuộc đã được đáp ứng. Làm theo yêu cầu tải lại giao diện của trình quản lý gói. Gói không chứa script tự động khởi động lại máy.
2. Mở khóa và tìm vòng tròn **WF**. Lần đầu, chạm chỉ mở bảng điều khiển. Kéo để di chuyển. Nhấn giữ để chỉnh lại sau khi đã chọn chế độ chạm nhanh.
3. Thử tại **Cài đặt → Wi-Fi**, khi không có cuộc gọi hoặc lượt tải quan trọng. Dùng công tắc trong bảng và đối chiếu công tắc Wi-Fi của iOS. Màu xanh ngọc là trạng thái nguồn Wi-Fi đã đọc được. Việc kết nối lại với mạng có thể chậm hơn. Dữ liệu di động có thể tiếp tục hoạt động.
4. Muốn tự bật lại, kéo thanh thời gian rồi bấm **Tắt tạm thời**. Thử mốc 2,0 giây trước. Thời gian bắt đầu sau khi xác nhận Wi-Fi đã tắt. Mốc 0,0 giây yêu cầu bật lại ngay sau xác nhận. Chạm **Bật lại ngay** để kết thúc chờ sớm. Không thể hẹn giờ nếu Wi-Fi đang tắt.
5. Chọn **Mở bảng**, **Bật / tắt** hoặc **Hẹn giờ** để quy định hành động khi chạm nút. Dùng **+ Nút** để có tối đa 5 nút riêng, **Xóa** để gỡ nút đang chỉnh. Luôn giữ một nút để mở bảng. Các nút dùng chung công tắc Wi-Fi và một bộ hẹn giờ. Gỡ gói để bỏ toàn bộ nút.

## Nếu gặp sự cố

- Thấy **WF ?** nghĩa là không đọc được công tắc, thiếu điều khiển tương thích hoặc chưa xác nhận được bước bật lại. Kiểm tra và bật lại tại **Cài đặt → Wi-Fi**. Nếu SpringBoard khởi động lại giữa lúc đang chờ, hẹn giờ có thể bị gián đoạn.
- Nút được ẩn khi khóa màn hình và khi không xác định được trạng thái khóa. Nếu không thấy sau khi mở khóa, hoặc giao diện không ổn định, gỡ **Infinity Wi-Fi** bằng trình quản lý gói. Dùng chế độ an toàn của công cụ jailbreak nếu cần. Tránh thử liên tục khi máy không hỗ trợ.
- Tiện ích phụ thuộc giao diện nội bộ của iOS. Gói đã được kiểm tra cấu trúc và bộ hẹn giờ trên máy build. Chưa kiểm tra trên iPhone thật. Thứ tự cửa sổ, màn hình ngang và điều khiển Wi-Fi phụ thuộc vào môi trường cụ thể.

## Mã nguồn và kiểm thử

- Chạy `bash Checks/test-controls.sh` ở gốc dự án trên máy có Swift và trình biên dịch C. Kiểm thử dùng dữ liệu mô phỏng, không thay đổi mạng.
- Thư mục này nằm ngoài target IPA. Có thể build riêng trên Mac có Xcode và dpkg-deb bằng `bash package.sh`, hoặc dùng Makefile với Theos. Kết quả của script nằm trong `build/`.
- Kiểm tra gói bằng `python3 Tests/check_deb.py build/Infinity-WiFi-iOS18-rootless.deb` khi có Python 3.9 trở lên và dpkg-deb. Bài kiểm tra đọc phạm vi, file, mã kiến trúc, thư viện và các trang chữ ký ad hoc của bản thử nghiệm.
