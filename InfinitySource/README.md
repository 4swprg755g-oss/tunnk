# Infinity 10.0 · Bản dựng 115

Gói mã nguồn độc lập cho iPhone và iPad từ iOS 16. Kiểm tra số bản dựng ở cuối **Cài đặt** sau khi cài. Tên dự án và scheme là `MidnightInfinity`. Mã gói mặc định là `com.tuan2319v.midnight.infinity`. Mã 3105 nằm trong `Host/` để lưu trữ, ngoài target ứng dụng.

## Tự build

**Trên Mac**, giải nén rồi mở `MidnightInfinity.xcodeproj`. Để cài lên máy thật qua Xcode, chọn nhóm ký và mã gói phù hợp. Để đóng gói IPA chưa ký, chạy `bash build-ios.sh` trong thư mục vừa giải nén. Script in ra thư mục kết quả riêng trong `build/`. Đã có sẵn dự án Xcode và tài nguyên. Chỉ dùng `project.yml` nếu bạn muốn tạo lại dự án bằng XcodeGen.

**Trên GitHub**, đặt toàn bộ nội dung ZIP ở gốc kho riêng, bao gồm thư mục ẩn `.github`. Kiểm tra có `InfinityUI/AvatarWriter.swift` và `MidnightInfinity.xcodeproj/project.pbxproj` tại đúng vị trí. Chỉ thay YAML sẽ không cập nhật ứng dụng. Dùng **Actions → Infinity IPA → Run workflow** trên commit vừa tải lên. Lượt chạy mặc định dùng macOS 26 Apple Silicon. Khi GitHub thiếu máy, chọn **Infinity 10.0 Intel** hoặc **Dùng macOS 26 Intel ngay**. Re-run jobs chạy lại commit cũ trên Intel. Năng lực cấp máy phụ thuộc vào GitHub.

Sau khi build thành công, giải nén **Artifacts → Infinity-IPA** để lấy IPA chưa ký. Nếu gặp mã 65, mở **Infinity-build-log** và tìm dòng lỗi đầu tiên của Xcode. Nếu chưa được cấp máy, chưa có nhật ký Xcode. Gói có mã nguồn và nhạc riêng, hãy giữ trong kho riêng của bạn.

## Thay đổi trong bản 115

- **Avatar → 7 · AIMLOCK** giữ thông số và mã định danh 17 của mẫu Neck 2. Mục Gắn đầu vào thân đã được bỏ khỏi cả Avatar lẫn Cơ thể. Mã cũ 13 không được chuyển thành chức năng khác.
- **Avatar → 8 · AIM Lưng** sử dụng chín số từ ảnh. App nhận diện `bone_Left_Spine_Weapon` theo mã 1121682369, đổi tên thành `bone_Head` và giữ cha `bone_Spine1`. Vị trí Z lấy từ mỗi bộ khung. Tệp gốc vẫn được giữ riêng.
- **Avatar → 9 · AIMBOT Dị Tật** và **Đầu và cổ** mở trình chọn tệp khi chọn chế độ mới. Nếu hủy, dùng nút **Chọn tệp từ bên ngoài**. Chọn một assetindexer UnityFS hoặc một ZIP có chứa asset tương thích. Hệ thống không tự dùng tệp tích hợp trong hai chế độ này.
- Trong **AIMBOT Dị Tật**, chỉnh độ hạ, độ lệch, góc cúi và tỉ lệ cổ đi theo chuyển động của đầu. Có hai công tắc độc lập **Đổi tên cổ và hông** và **Áp dụng mẫu lưng · 9 số**. Cả hai đều tắt khi bắt đầu. Đây là bộ chỉnh tư thế trên tệp, không điều khiển ngắm bắn hay sát thương trong trò chơi.
- **Cài đặt → Nền trong ứng dụng** cho chọn nền Ngân Hà, nền tối hoặc ảnh cá nhân. Nền mặc định được tạo theo ảnh tham chiếu. Chọn ảnh riêng để dùng đúng bản gốc từ thư viện Ảnh. Khi chọn ảnh, ứng dụng lưu một bản thu nhỏ trong vùng dữ liệu của nó. Xóa bản sao này sẽ giữ nguyên ảnh trong thư viện.

### Mẫu lưng trên Nam và Nữ

| Nhóm | Giá trị theo thứ tự |
| --- | --- |
| Vị trí X, Y, Z | −0.20967652, 0.013857499, theo tệp |
| Xoay X, Y, Z, W | −0.021036863, 0.7079509, 0.00000321291, 5.4298437e−7 |
| Tỉ lệ X, Y, Z | 0.99, 0.100999884, 0.9379998 |

## Nạp tệp

1. Chọn **Trang chủ → Nạp từ Tệp**, **Avatar → Nạp từ Tệp** hoặc **Cơ thể → Nạp**. Bạn cũng có thể dùng lệnh mở bằng Infinity trong ứng dụng Tệp nếu iOS hiển thị lựa chọn đó.
2. Chọn assetindexer UnityFS có hai bộ khung tương thích. Tên tùy ý, có thể không có đuôi. GLB cần chứa cấu hình Infinity hoặc Forma. Tệp GLB chỉ áp dụng cấu hình lên phiên đang mở. Tệp CSV nạp mẫu AIMHEAD lên nguồn hiện tại.
3. Một tệp đơn hợp lệ có thể mở ngay nếu phiên hiện tại chưa chỉnh. Nếu chọn nhiều tệp, chọn bản cần dùng trong **Kiểm tra tệp**. Để mở một asset cùng một CSV, chọn dòng asset rồi bật **Áp dụng kèm AIMHEAD**. Tùy chọn này hiện khi danh sách có đúng một CSV hợp lệ. Nếu chọn riêng dòng CSV, app vẫn dùng asset đang mở.
4. Khi đổi nguồn, chọn **Giữ chỉnh sửa hiện tại** nếu muốn tiếp tục dùng cấu hình cũ. Khi thay CSV, mẫu Avatar mới sẽ thay mẫu cũ. Chọn **Hủy** để giữ phiên trước. Nếu nhà cung cấp chưa cấp quyền hoặc chưa tải tệp, mở tệp trong ứng dụng Tệp để kiểm tra trạng thái tải.
5. Kiểm tra tên và số byte trong **Nguồn đang mở**. Thư viện giữ riêng bản nhập và bản xuất. Nguồn nén được lưu nguyên byte và có bản giải nén để chỉnh. Khi xuất dạng này, dung lượng có thể khác bản nhập.

Tối đa 12 tệp mỗi lượt, 32 MiB mỗi tệp. ZIP tối đa 16 MiB, 12 MiB sau giải nén, hỗ trợ ZIP lưu nguyên hoặc Deflate. Tổng cộng tối đa 64 mẫu và 64 MiB dữ liệu mỗi lượt. UnityFS cần có một CAB, dữ liệu lưu nguyên hoặc dùng LZ4/LZ4HC. Lỗi định dạng hoặc thiếu bộ khung sẽ được báo riêng.

**Thư viện và bản gốc → Nạp lại bản gốc** mở một trong hai mẫu tích hợp đã khóa, 46.192 hoặc 46.096 byte. Bản nhập từ ngoài được lưu riêng theo tùy chọn. Khôi phục bản nhập trả lại nội dung tại thời điểm chọn tệp, kể cả khi tệp đã qua chỉnh sửa từ trước.

## Các mẫu điểm gắn tay trái

Mở **Avatar → Chọn mẫu**. Các mẫu 5, 6 và 7 dùng cột B của ba ảnh theo đúng thứ tự. Ứng dụng áp dụng số đã cho cho cả Nam và Nữ, tìm điểm gắn tay trái trên từng bộ khung bằng mã xương, đổi tên thành `bone_Head` và nối với `bone_Spine1`. Mã xương phân biệt điểm gắn này với xương đầu gốc.

| Mẫu | Vị trí XYZ | Xoay XYZW | Tỉ lệ mỗi trục |
| --- | --- | --- | --- |
| 5 · AIM Neck 1 | −0.14370476, −0.0102021145, −6.0074164e−8 | 6.180791e−14, 3.9917686e−7, −0.14392011, 0.98958933 | 1.5555551 |
| 6 · AIM Bụng | −0.0446, −0.0039, −5.96e−9 | X theo tệp, Y bằng 3.0412555, Z và W theo tệp | 1.5555556 |
| 7 · AIMLOCK | −0.305083, 0.024639, −0.000002 | 0, 2.686321, −0.000008, −0.000013 | 1.555556 |

**AIM Bụng** đặt 7 số. Ba trường xoay ghi **Theo tệp** lấy dữ liệu riêng từ từng bộ khung đang mở. Nếu tự chỉnh, dùng **Lấy lại** để trả từng trục về số trong tệp. Sau khi lưu và nạp lại mẫu, các trục chưa chỉnh vẫn lấy theo tệp hiện tại.

Dùng **Chỉnh thông số điểm gắn** để nhập số chính xác và **Đối chiếu Nam và Nữ** để xem 10 giá trị trước khi xuất. Chọn **Đặt lại mẫu** để hủy chỉnh sửa điểm gắn. Khi xuất dạng **Xương**, tệp có thể được nạp lại để kiểm tra. Nếu một số đã trùng với mẫu, số lượng thay đổi thực tế sẽ ít hơn. Mỗi lần xuất đều kiểm tra cả 10 trường của từng bộ khung.

Các tên AIM phân biệt mẫu trong ứng dụng. Dữ liệu điểm gắn không xác nhận vị trí tính sát thương trong trò chơi. Mã chia sẻ của ba mẫu cần bản 114 trở lên. Bản này giữ cách phát nhạc và công tắc tự phát của bản 113.

## AIMHEAD và xuất tệp

Chọn **Avatar → Chọn mẫu → 4 · AIMHEAD → Điểm gắn · 10 số**. Mẫu tích hợp lấy cột B trong Infinity-Bones.csv. Ở mỗi bộ khung, app tìm điểm gắn tay trái bằng mã xương, đổi tên từ `bone_Left_Weapon` thành `bone_Head` và chuyển xương cha từ `bone_LeftHand` sang `bone_Spine1`. App tìm lại vị trí ghi sau khi đổi tên và đọc lại cả 10 giá trị Float32. Tên xương có thể trùng nên luôn đối chiếu theo mã.

**Chỉnh thông số điểm gắn** gồm ba trục vị trí, bốn thành phần xoay quaternion theo thứ tự XYZW và ba trục tỉ lệ. Chạm vào số để nhập chính xác. Mỗi trục bạn chỉnh được áp dụng đồng thời cho cả hai bộ khung. Các trục còn lại giữ số riêng. Tỉ lệ mặc định của Nam là 1,5555551 trên cả ba trục. Nữ dùng 1,5 theo tệp CSV đã cung cấp. Nút **Đặt lại mẫu** khôi phục các giá trị đã nạp.

**Chỉ tỉ lệ đầu** giữ cách xử lý của bản 112. Mã chia sẻ cũ sẽ mở ở chế độ này. Để dùng chế độ mới, chọn **Điểm gắn · 10 số** rồi lưu thành mẫu mới. Khi cần di chuyển hoặc đổi kích thước xương đầu gốc, dùng **Đầu và cổ** hoặc **Kích thước đầu**. Mô hình minh họa tư thế, không xác nhận cách trò chơi xử lý ngắm bắn hoặc sát thương.

**Nhập CSV** hỗ trợ Infinity-Bones.csv theo cấu trúc điểm gắn nói trên. Một bộ đủ 10 dòng sẽ dùng chung cho cả hai nhân vật. Nếu đủ 20 dòng, Nam và Nữ giữ số riêng. App kiểm tra mã xương, xương cha, tên trường và giá trị hữu hạn.

**Xuất và đối chiếu** bằng cách chọn **Xương → Tạo tệp AIMHEAD** và lưu bản mới vào Tệp. Chọn **Chi tiết điểm gắn** để xem trước và sau. Khi xuất từ Trang chủ hoặc Cơ thể, chọn **Cơ thể và Avatar** để gộp các chỉnh sửa. Bản Lưới dùng ma trận biến đổi và có thể khác số ở bảng Xương. Giữ bản Xương để chỉnh tiếp.

## Phát nhạc

Lần đầu mở app từ bản 113 trở đi, app bật tự phát và chọn **NTP VINAHOUSE · ntpzum**. Nếu âm lượng trong ứng dụng từng bằng 0, app đặt lại 28% một lần. Những lần sau app nhớ công tắc **Cài đặt → Nhạc khi mở ứng dụng**, âm lượng và bài được chọn thủ công. Chuyển bài tự động không đổi bài mở đầu.

Khi tự phát đang bật, nhạc phát khi mở ứng dụng và tiếp tục khi trở lại từ nền. Nút tạm dừng có hiệu lực trong lần sử dụng hiện tại. Tắt công tắc để giữ im lặng lần sau. Nhạc dừng khi app xuống nền. Nếu trình phát khởi động nhưng thời gian bài hát đứng yên, ứng dụng thử lại tối đa ba lần. Các lần thử bị hủy khi tạm dừng hoặc tắt nhạc.

Có năm bài tích hợp và một vị trí để nhập tệp nhạc cá nhân tối đa 64 MiB. Nếu bài đang chọn không đọc được, app thử bài khác. Tự phát áp dụng cho nhạc cục bộ. Video YouTube có thể cần chạm Phát.

## Kiểm tra sau khi build

- Chạy `node Checks/avatar.cjs` với Node.js 18 trở lên nếu muốn kiểm tra bộ xử lý 3D của hai mẫu đi kèm. Lệnh đọc trực tiếp `Resources/FormaCore.js` và không tải thư viện.
- Trên iPhone, thử chọn tệp từ iCloud, hủy, mở lại và chọn tệp khác. Kiểm tra tên nguồn, lưu bản xuất dưới tên mới rồi nạp lại bản Xương.
- Thử tạm dừng nhạc rồi đóng hẳn và mở lại app. Tiếp theo tắt tự phát trong Cài đặt và mở lại lần nữa. Kiểm tra hai trường hợp cho kết quả khác nhau.
