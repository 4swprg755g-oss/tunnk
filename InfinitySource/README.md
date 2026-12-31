# Infinity 10.0 · Bản dựng 124

Gói mã nguồn độc lập cho iPhone và iPad từ iOS 16. Kiểm tra số bản dựng ở cuối **Cài đặt** sau khi cài. Tên dự án và scheme là `MidnightInfinity`. Mã gói mặc định là `com.tuan2319v.midnight.infinity`. Mã 3105 nằm trong `Host/` để lưu trữ, ngoài target ứng dụng.

## Tự build

**Trên Mac**, giải nén rồi mở `MidnightInfinity.xcodeproj`. Để cài lên máy thật qua Xcode, chọn nhóm ký và mã gói phù hợp. Để đóng gói IPA chưa ký, chạy `bash build-ios.sh` trong thư mục vừa giải nén. Script in ra thư mục kết quả riêng trong `build/`. Đã có sẵn dự án Xcode và tài nguyên. Chỉ dùng `project.yml` nếu bạn muốn tạo lại dự án bằng XcodeGen.

**Trên GitHub**, đặt toàn bộ nội dung ZIP ở gốc kho riêng, bao gồm thư mục ẩn `.github`. Kiểm tra có `InfinityUI/AvatarWriter.swift` và `MidnightInfinity.xcodeproj/project.pbxproj` tại đúng vị trí. Chỉ thay YAML sẽ không cập nhật ứng dụng. Dùng **Actions → Infinity IPA → Run workflow** trên commit vừa tải lên. Mặc định dùng macOS 26 Apple Silicon. Cả hai loại máy đều tạo IPA cho iPhone arm64.

### Khi GitHub báo “The job was not acquired by Runner”

- Để bỏ qua hàng chờ Apple Silicon, mở **Actions → Infinity IPA → Run workflow**, chọn nhánh có mã nguồn, bật **Dùng macOS 26 Intel ngay**, giữ trống digest và scheme nếu tự build rồi bấm **Run workflow**. Cũng có thể chọn **Infinity 10.0 Intel** nếu kho có workflow này.
- Để cập nhật kho đã có mã nguồn, chỉ cần thay `.github/workflows/infinity-ipa.yml` ở gốc kho và tạo commit. Bấm **Run workflow** để dùng commit mới. **Re-run all jobs** dùng lại commit của lượt cũ.
- Ở lượt mặc định, nếu GitHub kết thúc job Apple Silicon trước khi ghi nhận bước đầu tiên, workflow thử macOS 26 Intel một lần nếu GitHub vẫn tiếp tục xử lý workflow. Khi GitHub hủy hoặc dừng hẳn lượt chạy do lỗi máy chủ, hãy chọn Intel trực tiếp. Không có bảo đảm GitHub sẽ cấp được máy.
- Khi Apple Silicon đã chạy bước đầu nhưng không tải lên IPA thành công, workflow báo lỗi. Xem bước đầu tiên bị lỗi trong job Apple Silicon. Job **Report build failure** chỉ chuyển trạng thái lỗi đó về workflow. Không tự chạy bản thứ hai khi Xcode lỗi.

Sau khi build thành công, giải nén **Artifacts → Infinity-IPA** để lấy IPA chưa ký. Nếu gặp mã 65, mở **Infinity-build-log** và tìm dòng lỗi đầu tiên của Xcode. Nếu chưa được cấp máy, chưa có nhật ký Xcode. Gói có mã nguồn và nhạc riêng, hãy giữ trong kho riêng của bạn.

## Nút WF ngoài ứng dụng · iPhone iOS 18

**Gói Infinity Wi-Fi** dành riêng cho iPhone arm64e đã có môi trường jailbreak rootless tương thích, hỗ trợ tiện ích SpringBoard. Hướng dẫn dùng, gỡ và kiểm tra trong [WiFiButton/README.md](WiFiButton/README.md). Gói .deb hoạt động độc lập với IPA. Có thể thử riêng gói này mà không cần build Infinity. Khả năng tương thích với máy thực tế chưa được xác nhận.

## fakelag → OB56 Net

Mở bảng **OB56 Net** rồi chọn một chế độ. **FakeLag** có độ trễ từ 0 đến 2.000 ms và dao động từ 0 đến ±500 ms. **Ping cao** dùng khoảng chờ cố định từ 0 đến 3.000 ms. Giá trị ban đầu lần lượt là 200, 50 và 500 ms. Các thông số lưu trên thiết bị. Khi mở lại app, OB56 ở trạng thái dừng.

- **Bắt đầu** áp dụng độ trễ cho yêu cầu xem IP và thời tiết do Infinity gửi. Mỗi yêu cầu lấy thông số một lần. **Thử tại chỗ** đo thời gian chờ mà không gửi dữ liệu. Kết quả có thể chênh nhẹ do iOS lập lịch.
- **Đặt lại 3 giây** giải phóng các yêu cầu đang chờ, tạm bỏ độ trễ và khôi phục với thông số mới nhất. **Dừng** hủy cả hẹn giờ. Khi chuyển sang FL hoặc đưa ứng dụng xuống nền, OB56 cũng dừng.
- Bản này chạy trong Infinity. Không thay đổi ping trong game, Wi-Fi hệ thống hay cấu hình VPN. Đoạn Packet Tunnel được cung cấp không có máy chủ chuyển tiếp. Chuyển toàn bộ IPv4 vào luồng rồi ghi gói đi trở lại máy có thể làm mất kết nối. Xem [TN3120 của Apple](https://developer.apple.com/documentation/technotes/tn3120-expected-use-cases-for-network-extension-packet-tunnel-providers).

## fakelag · Nút nổi trong Infinity

Khi mở lần đầu, **WF** nằm dưới **NB** bên trái và **FL** nằm bên phải. Các nút này chỉ hiện trong Infinity. Kéo để di chuyển, nhấn giữ để sửa, nhân bản, ẩn hoặc xóa.

### Wi-Fi · WF

Chạm **WF** để xem đường mạng mà iOS đang cung cấp cho Infinity. WF sáng khi đường mạng đang dùng Wi-Fi. Khi iPhone chuyển sang dữ liệu di động hoặc chưa có mạng, WF vẫn không thể kết luận công tắc Wi-Fi của máy đã tắt. Infinity không tự chuyển mạng, không tắt Wi-Fi và không hẹn giờ bật lại Wi-Fi.

- Để bật hoặc tắt hoàn toàn, dùng **Cài đặt → Wi-Fi** trên iPhone. Nút **Mở Cài đặt của Infinity** mở trang của ứng dụng. Từ đó, quay lại màn hình chính của Cài đặt và chọn Wi-Fi.
- Để dùng nút nổi của hệ thống bên ngoài Infinity, chọn **fakelag → Nút nổi ngoài ứng dụng**. Trên iOS 26 trở lên khi build bằng Xcode 26 trở lên, **Mở AssistiveTouch** dẫn đến mục [AssistiveTouch](https://developer.apple.com/documentation/accessibility/accessibilitysettings/feature/assistivetouch). Nếu không có nút này, vào **Cài đặt → Trợ năng → Cảm ứng → AssistiveTouch** rồi bật thủ công.
- Trong [AssistiveTouch](https://support.apple.com/vi-vn/111794), bạn có thể gán **Nhấn giữ → Siri** rồi thử yêu cầu “Bật Wi-Fi” hoặc “Tắt Wi-Fi” theo ngôn ngữ Siri của máy. Tính năng tùy thiết bị và ngôn ngữ. Hãy xác nhận và kiểm tra kết quả trong Cài đặt.
- Gán **Chạm một lần → Trung tâm điều khiển** nếu bạn muốn [ngắt và kết nối lại mạng](https://support.apple.com/vi-vn/102412). Wi-Fi vẫn có thể hoạt động sau khi ngắt. iPhone có thể chuyển sang dữ liệu di động.

Khi cập nhật từ bản 122, Infinity giữ vị trí nút cũ và thêm WF nếu danh sách chưa trống. Để thêm lại nút sau khi xóa, chọn **fakelag → Thêm nút → Khi chạm → Wi-Fi → Lưu**. Phần thiết lập AssistiveTouch vẫn có trong tab fakelag ngay cả khi bạn ẩn toàn bộ nút.

### NetBoost · NB

1. Chạm **NB** và bật **Ưu tiên phản hồi**. Nút chuyển sang màu xanh dương. Bạn cũng có thể dùng công tắc NetBoost trong tab **fakelag**.
2. Mở **Cài đặt** trong Infinity, bấm **Xem IP công cộng** hoặc tự làm mới thời tiết. Bật NB không tự gửi yêu cầu mạng.
3. Mở lại NB để xem thời gian tải của yêu cầu thủ công gần nhất cùng trạng thái NB lúc gửi. Số đo tính từ lúc gọi URLSession tới khi nhận phản hồi, sau khoảng chờ do FL tạo ra. Dữ liệu có thể đến từ bộ nhớ đệm. Số đo này không phải ping game. Infinity chỉ giữ số đo trong bộ nhớ và không ghi địa chỉ IP vào lịch sử NB.

Khi bật NB, Infinity đề nghị iOS ưu tiên yêu cầu tương tác qua [responsiveData của Apple](https://developer.apple.com/documentation/foundation/nsurlrequest/networkservicetype-swift.enum/responsivedata). Tốc độ thực tế tùy thiết bị, đường truyền và dịch vụ. Cập nhật thời tiết tự động giữ mức mặc định. Đổi công tắc có hiệu lực với yêu cầu sắp gửi, kể cả yêu cầu còn chờ FL. Các yêu cầu đã gửi giữ nguyên cấu hình.

Mọi nút NB dùng chung một công tắc. Infinity lưu trạng thái qua các lần mở và tắt NB khi bạn ẩn hoặc xóa nút NB cuối cùng, đổi tác vụ của nút NB duy nhất hay ẩn toàn bộ nút. Nếu đã xóa, chọn **fakelag → Thêm nút → Khi chạm → NetBoost → Lưu**. Khi nâng từ bản 121, các nút cũ vẫn được giữ. Danh sách đã xóa hết vẫn trống.

### Độ trễ · FL

**Chạm FL** để mở bảng cạnh nút. Bật công tắc, chỉnh **Độ trễ** từ 0 đến 1.000 ms và **Dao động** từ 0 đến ±300 ms. Mặc định là 200 ±50 ms. Mỗi yêu cầu mới lấy một giá trị ngẫu nhiên trong khoảng đã chọn, tối thiểu 0 ms. **Thử tại chỗ** đo thời gian chờ bằng đồng hồ của thiết bị mà không gửi dữ liệu. Thời gian đo có thể chênh nhẹ do iOS lập lịch.

Bảng chỉ tác động tới yêu cầu thời tiết và xem IP công cộng của Infinity. Nút chỉ hiện trong Infinity. Wi-Fi hệ thống, VPN và các ứng dụng khác giữ nguyên.

- **fakelag → Thêm nút** tạo thêm nút với tên, màu, biểu tượng, kích thước, độ rõ và thông số riêng. Nếu đã xóa hết, chọn **Thêm nút → Bảng FL → Lưu**.
- **Tạm dừng yêu cầu** giữ các yêu cầu mới đến cùng một thời điểm, tùy chỉnh 0,0–5,0 giây. Chạm lần nữa để tiếp tục ngay. Nút đặt 0,0 giây dừng hiệu ứng đang chạy.
- **Độ trễ có hẹn giờ** thêm thời gian chờ cho từng yêu cầu mới trong một khoảng thời gian. Chạm lần nữa để kết thúc sớm.
- Mỗi lần chỉ một nút điều khiển độ trễ. Đóng bảng bằng dấu × vẫn giữ chế độ đang chạy. Tắt công tắc, chọn **Dừng ngay**, ẩn hay xóa nút đang chạy hoặc đưa Infinity xuống nền để kết thúc. Ứng dụng lưu thông số và bố cục trên máy. Công tắc FL bắt đầu ở trạng thái tắt khi mở lại.
- Khi nâng từ bản 120, các nút quản lý và độ trễ cũ vẫn được giữ. Nếu trước đây đã dùng nút hệ thống, kiểm tra lại danh sách trong tab **fakelag**. Nút FL thay cho nhóm nút hệ thống đang hiện. Danh sách đã xóa hết vẫn để trống.

## Chỉnh kích cỡ

1. Nạp tệp và mở **Avatar → Kích cỡ toàn thân** hoặc **Cơ thể → Thân**. Bấm **125%** để thử hoặc nhập tỉ lệ chính xác. Dòng **Toàn thân** trong khung 3D hiển thị tỉ lệ đang chỉnh. Kính lúp, chụm ngón tay và nút vừa khung chỉ thay đổi góc nhìn.
2. Khi mở Cơ thể, các kích thước đã chỉnh ở Avatar được đưa vào bộ chỉnh chung. Có thể hoàn tác cả nhóm bằng một lần bấm. Khi chỉnh tiếp trong Cơ thể, ứng dụng cập nhật các giá trị tương ứng ở Avatar. Các trục chưa chỉnh vẫn lấy số riêng của từng bộ khung.
3. Trong **Avatar**, chọn **Lưới** rồi tạo tệp. Trong **Cơ thể**, chọn **Xuất → Lưới**. Chọn **Cơ thể và Avatar** nếu cần ghép thêm mẫu. Lưới là lựa chọn mặc định mới ở Avatar. Trang chủ dùng chung lựa chọn này. Bản Lưới ghi biến đổi vào các ma trận liên quan của cả Nam và Nữ, gồm cả vai, tay và chân. Màn hình kết quả hiển thị số ma trận đã kiểm tra.
4. Chọn **Lưu thêm bản Xương** để giữ các giá trị thanh chỉnh. Với tỉ lệ toàn thân đồng đều, Infinity thử ghi lại và so khớp từng byte trước khi khôi phục thanh kích thước. Lưới biến đổi nhiều vùng có thể không suy ra được các số ban đầu. Hãy giữ bản Xương khi chỉnh nhiều vùng.
5. **Avatar → Xuất riêng cơ thể** áp dụng kích thước và các cột đã chọn trên nền chỉnh sửa của tab Cơ thể. Nút này bỏ qua mẫu Avatar và tư thế trong mẫu. Khi chỉ muốn đổi tỉ lệ, tránh dùng mẫu đổi tên cổ và hông.
6. **Cơ thể → Xuất → Khôi phục khung Nam và Nữ** hoặc **Avatar → … → Khôi phục khung Nam và Nữ** kiểm tra mã và thứ tự của xương, khôi phục khung, điểm gắn và ma trận trên bản sao. Lệnh không áp dụng bản nháp. Chọn **Dùng làm nguồn mới** để sửa từ bản đó. Khi nguồn đã khớp mẫu, ứng dụng báo kết quả và giữ nguyên tệp. Kiểm tra mã rút gọn của bản xuất để phân biệt các tệp trùng tên.

Bảng 3D minh họa tư thế. Kết quả kiểm tra tệp không xác nhận cách trò chơi xử lý hoạt ảnh, trang phục, kích thước hoặc sát thương. Kiểm tra trên các mẫu đã cung cấp không nhận diện được thành phần va chạm 3D hay tên trường mô tả vùng trúng đạn.

## Avatar

- Đã bỏ **8 · Tư thế Dị Tật**. Mã cũ 19 được loại khỏi danh sách mẫu và không được gán lại. Mẫu **1 · AIM Dị Tật** và **9 · AIMMAGIC** giữ nguyên số.
- **AIM TUỲ CHỈNH** là tên mới của **Đầu và cổ**. Chọn tệp riêng để chỉnh. **5 · AIM NECK** giữ nguyên mã mẫu và 10 giá trị của **5 · AIM Neck 1**.
- **9 · AIMMAGIC** có thể dùng luôn với mẫu tích hợp. Mẫu này ghi 10 thông số của điểm gắn trong ảnh lên cả hai bộ khung. Điểm gắn có tên mới `bone_Spine` và xương cha `bone_Spine1`. Mục **Đối chiếu nguồn với AIMMAGIC** so sánh tệp đang mở với ảnh. Tỉ lệ 8.888 có thể làm to vật đi kèm. Đây là thông số mô hình, không xác định vùng tính sát thương hoặc điều khiển ngắm bắn.
- Với các chỉnh sửa mới, app áp dụng cùng lựa chọn cho Nam và Nữ. Khi chỉ chuyển nhân vật để xem, các trục chưa chỉnh vẫn lấy từ từng bộ khung. Nhập GLB có cấu hình Forma sẽ áp dụng tư thế cho cả hai.
- Mô hình 3D trong Avatar và Cơ thể dùng chung nền của ứng dụng. Tên tác giả hiển thị ở Trang chủ.

**Cài đặt → Nền trong ứng dụng → Hố đen.** Bản cài mới dùng video dọc 15 giây bạn cung cấp. Video lặp khi app ở tiền cảnh. Đã bỏ phần âm thanh của video để giữ nhạc riêng. Tắt **Phát nền động** hoặc dùng **Giảm chuyển động** của iOS để hiển thị khung hình tĩnh. Ô xem trước trong Cài đặt luôn là ảnh tĩnh. Nếu nâng cấp và đã chọn nền khác, bạn có thể chuyển sang **Hố đen** tại đây.

## Nạp tệp

1. Chọn **Trang chủ → Nạp từ Tệp**, **Avatar → Nạp tệp** hoặc **Cơ thể → Nạp**. Bạn cũng có thể dùng lệnh mở bằng Infinity trong ứng dụng Tệp nếu iOS hiển thị lựa chọn đó.
2. Nếu chưa có nguồn trong AIM TUỲ CHỈNH, bấm **Chọn tệp từ bên ngoài**. Nếu tệp bị mờ, bấm **Chọn thư mục chứa tệp** hoặc **… → Chọn thư mục**. Chọn assetindexer UnityFS có hai bộ khung tương thích. Tên tùy ý, có thể không có đuôi. GLB cần chứa cấu hình Infinity hoặc Forma. Tệp GLB chỉ áp dụng cấu hình lên phiên đang mở. Tệp CSV nạp mẫu AIMHEAD lên nguồn hiện tại.
3. Một tệp đơn hợp lệ có thể mở ngay nếu phiên hiện tại chưa chỉnh. Nếu chọn nhiều tệp, chọn bản cần dùng trong **Kiểm tra tệp**. Để mở một asset cùng một CSV, chọn dòng asset rồi bật **Áp dụng kèm AIMHEAD**. Tùy chọn này hiện khi danh sách có đúng một CSV hợp lệ. Nếu chọn riêng dòng CSV, app vẫn dùng asset đang mở.
4. Khi nạp một asset trong Avatar, app giữ mẫu đang chọn. Khi đổi nguồn, chọn **Giữ chỉnh sửa hiện tại** nếu muốn tiếp tục dùng cấu hình cũ. Khi thay CSV, mẫu Avatar mới sẽ thay mẫu cũ. Chọn **Hủy** để giữ phiên trước. Nếu nhà cung cấp chưa cấp quyền hoặc chưa tải tệp, mở tệp trong ứng dụng Tệp để kiểm tra trạng thái tải.
5. Kiểm tra tên và số byte trong **Nguồn đang mở**. Thư viện giữ riêng bản nhập và bản xuất. Nguồn nén được lưu nguyên byte và có bản giải nén để chỉnh. Khi xuất dạng này, dung lượng có thể khác bản nhập.

Tối đa 12 tệp mỗi lượt, 32 MiB mỗi tệp. ZIP tối đa 16 MiB, 12 MiB sau giải nén, hỗ trợ ZIP lưu nguyên hoặc Deflate. Tổng cộng tối đa 64 mẫu và 64 MiB dữ liệu mỗi lượt. UnityFS cần có một CAB, dữ liệu lưu nguyên hoặc dùng LZ4/LZ4HC. Lỗi định dạng hoặc thiếu bộ khung sẽ được báo riêng.

**Thư viện và bản gốc → Nạp lại bản gốc** mở một trong hai mẫu tích hợp đã khóa, 46.192 hoặc 46.096 byte. Bản nhập từ ngoài được lưu riêng theo tùy chọn. Khôi phục bản nhập trả lại nội dung tại thời điểm chọn tệp, kể cả khi tệp đã qua chỉnh sửa từ trước.

## Các mẫu điểm gắn tay trái

Mở **Avatar → Chọn mẫu**. Các mẫu 5, 6 và 7 dùng cột B của ba ảnh theo đúng thứ tự. Ứng dụng áp dụng số đã cho cho cả Nam và Nữ, tìm điểm gắn tay trái trên từng bộ khung bằng mã xương, đổi tên thành `bone_Head` và nối với `bone_Spine1`. Mã xương phân biệt điểm gắn này với xương đầu gốc.

| Mẫu | Vị trí XYZ | Xoay XYZW | Tỉ lệ mỗi trục |
| --- | --- | --- | --- |
| 5 · AIM NECK | −0.14370476, −0.0102021145, −6.0074164e−8 | 6.180791e−14, 3.9917686e−7, −0.14392011, 0.98958933 | 1.5555551 |
| 6 · AIM Bụng | −0.0446, −0.0039, −5.96e−9 | X theo tệp, Y bằng 3.0412555, Z và W theo tệp | 1.5555556 |
| 7 · AIMLOCK | −0.305083, 0.024639, −0.000002 | 0, 2.686321, −0.000008, −0.000013 | 1.555556 |

**AIM Bụng** đặt 7 số. Ba trường xoay ghi **Theo tệp** lấy dữ liệu riêng từ từng bộ khung đang mở. Nếu tự chỉnh, dùng **Lấy lại** để trả từng trục về số trong tệp. Sau khi lưu và nạp lại mẫu, các trục chưa chỉnh vẫn lấy theo tệp hiện tại.

Dùng **Chỉnh thông số điểm gắn** để nhập số chính xác và **Đối chiếu Nam và Nữ** để xem 10 giá trị trước khi xuất. Chọn **Đặt lại mẫu** để hủy chỉnh sửa điểm gắn. Khi xuất dạng **Xương**, tệp có thể được nạp lại để kiểm tra. Nếu một số đã trùng với mẫu, số lượng thay đổi thực tế sẽ ít hơn. Mỗi lần xuất đều kiểm tra cả 10 trường của từng bộ khung.

Các tên AIM phân biệt mẫu trong ứng dụng. Dữ liệu điểm gắn không xác nhận vị trí tính sát thương trong trò chơi. Mã chia sẻ của ba mẫu cần bản 114 trở lên.

## AIMHEAD và xuất tệp

Chọn **Avatar → Chọn mẫu → 4 · AIMHEAD → Điểm gắn · 10 số**. Mẫu tích hợp lấy cột B trong Infinity-Bones.csv. Ở mỗi bộ khung, app tìm điểm gắn tay trái bằng mã xương, đổi tên từ `bone_Left_Weapon` thành `bone_Head` và chuyển xương cha từ `bone_LeftHand` sang `bone_Spine1`. App tìm lại vị trí ghi sau khi đổi tên và đọc lại cả 10 giá trị Float32. Tên xương có thể trùng nên luôn đối chiếu theo mã.

**Chỉnh thông số điểm gắn** gồm ba trục vị trí, bốn thành phần xoay quaternion theo thứ tự XYZW và ba trục tỉ lệ. Chạm vào số để nhập chính xác. Mỗi trục bạn chỉnh được áp dụng đồng thời cho cả hai bộ khung. Các trục còn lại giữ số riêng. Tỉ lệ mặc định của Nam là 1,5555551 trên cả ba trục. Nữ dùng 1,5 theo tệp CSV đã cung cấp. Nút **Đặt lại mẫu** khôi phục các giá trị đã nạp.

**Chỉ tỉ lệ đầu** giữ cách xử lý của bản 112. Mã chia sẻ cũ sẽ mở ở chế độ này. Để dùng chế độ mới, chọn **Điểm gắn · 10 số** rồi lưu thành mẫu mới. Khi cần di chuyển hoặc đổi kích thước xương đầu gốc, dùng **AIM TUỲ CHỈNH** hoặc **Kích thước đầu**. Mô hình minh họa tư thế, không xác nhận cách trò chơi xử lý ngắm bắn hoặc sát thương.

**Nhập CSV** hỗ trợ Infinity-Bones.csv theo cấu trúc điểm gắn nói trên. Một bộ đủ 10 dòng sẽ dùng chung cho cả hai nhân vật. Nếu đủ 20 dòng, Nam và Nữ giữ số riêng. App kiểm tra mã xương, xương cha, tên trường và giá trị hữu hạn.

**Xuất và đối chiếu** bằng cách chọn **Xương → Tạo tệp AIMHEAD** và lưu bản mới vào Tệp. Chọn **Chi tiết điểm gắn** để xem trước và sau. Khi xuất từ Trang chủ hoặc Cơ thể, chọn **Cơ thể và Avatar** để gộp các chỉnh sửa. Bản Lưới dùng ma trận biến đổi và có thể khác số ở bảng Xương. Giữ bản Xương để chỉnh tiếp.

## Phát nhạc

Lần đầu mở app, Infinity bật nhạc nền và chọn **NTP VINAHOUSE · ntpzum**. Nút phát trên Trang chủ và công tắc **Cài đặt → Nhạc nền** dùng chung một lựa chọn. Tắt nhạc sẽ hủy các lần phát lại đang chờ. Đổi bài khi đang tắt chỉ chọn bài cho lần bật sau. Ứng dụng ghi nhớ trạng thái khi mở lại.

App tạm dừng khi xuống nền. Khi quay lại, app tiếp tục nếu đang bật nhạc và iOS cho phép phát. Có ba bài tích hợp và một vị trí để nhập nhạc cá nhân tối đa 64 MiB. Nếu đã chọn bài không còn trong bản cài, ứng dụng chọn bài đầu danh sách. Video YouTube có thể cần chạm Phát.

## Kiểm tra sau khi build

- Chạy `node Checks/reopen.cjs` để kiểm tra nạp lại Lưới, đổi tỉ lệ nhiều lần và khôi phục khung.
- Chạy `bash Checks/test-controls.sh` để kiểm tra các nút, hẹn giờ, lưu cấu hình và yêu cầu mô phỏng. Khi chạy trên Mac, bài kiểm tra còn đối chiếu loại dịch vụ mạng của yêu cầu ưu tiên. Trên iPhone, thử kéo FL sát các cạnh, mở bảng rồi dùng **Thử tại chỗ**.

- Chạy `node Checks/intake.cjs` để kiểm tra nạp, đọc bảng kiểu, chỉnh tư thế, xuất và nạp lại. Có thể thêm đường dẫn tới assetindexer UnityFS tương thích chưa nén ở cuối lệnh. Kiểm tra này không ghi đè các tệp đầu vào.
- Chạy `node Checks/body.cjs` để so sánh hai đường xuất, thử ghi lưới từng nhóm xương và kiểm tra hoàn tác. Chọn lại tệp riêng rồi kiểm tra tên và mã tệp còn đúng. Nạp lại bản tích hợp để kiểm tra trạng thái chờ tệp riêng.
- Chọn nền Hố đen, chuyển tab rồi đưa app xuống nền và mở lại. Kiểm tra chuyển động, độ tối và nhạc nền.

- Chạy `node Checks/avatar.cjs` với Node.js 18 trở lên nếu muốn kiểm tra bộ xử lý 3D của hai mẫu đi kèm. Lệnh đọc trực tiếp `Resources/FormaCore.js` và không tải thư viện.
- Trên iPhone, thử chọn tệp từ iCloud, hủy, mở lại và chọn tệp khác. Kiểm tra tên nguồn, lưu bản xuất dưới tên mới rồi nạp lại bản Xương.
- Chạy `node Checks/sync.cjs` để kiểm tra đồng bộ tư thế và kích thước, hoàn tác, nạp GLB của từng nhân vật và đọc lại tệp xuất.
- Tắt nhạc trên Trang chủ, chọn bài khác rồi mở lại ứng dụng. Nhạc phải giữ trạng thái tắt. Bật lại trong Cài đặt và kiểm tra nút trên Trang chủ.
