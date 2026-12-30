# Nút Wi-Fi trên iPhone

## Dùng một nút trên nhiều ứng dụng

Để dùng thời gian từ **fakelag**, cài và mở Infinity 119 ít nhất một lần. Trong **fakelag**, thử đặt **2,0 giây** trước. Bạn chỉ cần tạo phím tắt hẹn giờ một lần.

### 1. Tạo phím tắt Infinity WiFi

Mở ứng dụng **Phím tắt** của Apple, bấm **+**, đặt tên đúng là **Infinity WiFi**. Thêm các tác vụ theo thứ tự trong bảng.

| Thứ tự | Tác vụ | Cách đặt |
| --- | --- | --- |
| 1 | Lấy thời gian fakelag | Tìm trong mục ứng dụng Infinity. Kết quả là số giây từ 0 đến 5. |
| 2 | Đặt Wi-Fi | Chọn **Tắt**. |
| 3 | Nếu | Chọn kết quả bước 1 và điều kiện **lớn hơn 0**. |
| 4 | Chờ | Đặt bên trong **Nếu**. Nhấn giữ số giây, chọn biến kết quả của bước 1. |
| 5 | Kết thúc nếu | Để trống nhánh **Nếu không**. |
| 6 | Đặt Wi-Fi | Chọn **Bật**. Đặt sau **Kết thúc nếu** để Wi-Fi luôn được bật lại khi chạy đến bước này. |

Bấm chạy thử trước khi gán nút. Mở **Cài đặt → Wi-Fi** để kiểm tra. Ở mức 0,0 giây, hai lệnh tắt và bật được gửi liên tiếp. iOS có thể làm tròn thời gian hoặc gộp thay đổi. Bật Wi-Fi và kết nối lại với mạng là hai bước riêng. Nếu Phím tắt bị dừng sau bước 2, hãy bật lại Wi-Fi trong Cài đặt. Trong lúc mất Wi-Fi, máy có thể dùng dữ liệu di động.

### 2. Gán nút hệ thống

Mở **Cài đặt → Trợ năng → Cảm ứng → AssistiveTouch**. Bật AssistiveTouch, vào **Tác vụ tùy chỉnh** và chọn phím tắt trong danh sách cho từng thao tác có sẵn trên máy.

| Thao tác | Gợi ý |
| --- | --- |
| Chạm một lần | **Infinity WiFi** để tắt theo thời gian trong app |
| Chạm hai lần | **Infinity WiFi On** để bật lại ngay |
| Nhấn giữ | **Infinity VPN** hoặc để mở menu hệ thống |

Nếu đã dùng AssistiveTouch cho chức năng trợ năng khác, hãy giữ thao tác đó và chọn một thao tác còn trống. Bạn có thể thêm lệnh vào menu nếu phiên bản iOS hỗ trợ. iOS hiển thị một nút hệ thống. Các nút Infinity chỉ hiện trong Infinity.

### 3. Bật, tắt riêng và kết nối VPN

- **Infinity WiFi On** chỉ có **Đặt Wi-Fi → Bật**.
- **Infinity WiFi Off** chỉ có **Đặt Wi-Fi → Tắt**. Phím tắt này không bật lại theo giờ hẹn.
- **Infinity VPN** dùng **Đặt VPN → Kết nối** và chọn cấu hình bạn đã cài. Nếu nhà cung cấp có tác vụ kết nối riêng, có thể dùng tác vụ đó. Thử kết nối thủ công trước.
- Muốn tự kết nối VPN sau khi bật Wi-Fi, thêm **Đọc tùy chọn VPN của fakelag** sau bước 6 của **Infinity WiFi**. Thêm **Nếu** kết quả là đúng, **Chạy phím tắt → Infinity VPN**, rồi **Kết thúc nếu**. Nếu mạng chưa sẵn sàng, thêm **Chờ** trước khi kết nối. Để bật **Dùng chung phím tắt hẹn giờ cho VPN** trong Infinity.
- Nếu bạn đã có hai phím tắt riêng, tắt tùy chọn dùng chung. Khi bật VPN, nút hẹn giờ trong Infinity sẽ chạy **Infinity WiFi VPN**. Gán đúng phím tắt cho AssistiveTouch nếu dùng hai bản riêng.

Không nhập tài khoản VPN vào mã nguồn. Ứng dụng không đi kèm máy chủ, tài khoản hay cam kết tốc độ VPN.

## Dùng nhiều nút trong Infinity

Mở tab **fakelag** bên trái **Cài đặt**. Bật **Hiện nút nổi trong Infinity** và chọn một đến năm nút. Kéo từng nút sang mép trái hoặc phải. Nhấn giữ để ẩn từng nút. **Đặt lại vị trí các nút** đưa chúng về vị trí ban đầu. Nếu nút hệ thống đã đủ, bạn có thể ẩn cả nhóm trong app.

Chọn thời gian bằng thanh trượt hoặc nút tăng giảm từng 0,1 giây. Lần đầu nên thử **Bật Wi-Fi ngay**. Khi mở Phím tắt thành công, Infinity chỉ xác nhận đã gửi yêu cầu. Hãy xem kết quả trong Phím tắt. Nhãn mạng hiển thị đường kết nối đang dùng, không đo trạng thái công tắc Wi-Fi.

## Mẫu dự phòng và ký trên Mac

Nếu chưa thấy tác vụ của Infinity, có thể dùng các mẫu độc lập trong thư mục này. Mẫu **Infinity WiFi** nhận 0–50 từ app và chia 10 để được số giây. Khi chạy trực tiếp từ AssistiveTouch không có đầu vào, mẫu dùng **1 giây**. Muốn lấy thời gian động ngoài app, dùng cách ở mục 1 hoặc thay bước tính toán trong mẫu bằng tác vụ **Lấy thời gian fakelag** rồi chọn lại biến đó cho các điều kiện và lệnh Chờ. Mẫu không kèm lựa chọn VPN cá nhân.

**Unsigned** chứa ba mẫu chưa ký. iPhone cần mẫu đã ký hoặc phím tắt tạo trực tiếp trên máy. Để ký trên Mac, chạy `bash WiFi/sign.sh` từ thư mục dự án có Python 3 và Phím tắt. Lệnh tạo thư mục **Signed-…** riêng và gửi ba mẫu đến Apple để xác thực. Chuyển các tệp trong đó sang iPhone, kiểm tra tác vụ rồi thêm vào Phím tắt.

Nếu tự build qua GitHub, có thể chạy riêng **Actions → Infinity WiFi Shortcuts → Run workflow** và chọn đồng ý xác thực với Apple. Khi máy macOS hỗ trợ ký, tải artifact **Infinity-WiFi**. Việc ký tách riêng với build IPA. Nếu máy GitHub thiếu điều kiện ký, dùng hướng dẫn trên iPhone hoặc Mac.

[Hướng dẫn AssistiveTouch của Apple](https://support.apple.com/vi-vn/111794) · [Chạy Phím tắt bằng URL](https://support.apple.com/guide/shortcuts/apd624386f42/ios) · [Ký Phím tắt trên Mac](https://support.apple.com/guide/shortcuts-mac/-apd455c82f02/mac)
