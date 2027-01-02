# Infinity 10.0 · Bản dựng 136

Gói mã nguồn có hai ứng dụng iOS độc lập cho iPhone và iPad từ iOS 16, kèm máy chủ tại `Backend`. Mã trong `Host/` chỉ lưu trữ. Hai target đều kết nối dịch vụ Infinity Access qua HTTPS.

## Dùng bản 136

- **Admin → Thiết bị** có hàng lọc cuộn ngang, menu đầy đủ và nút bỏ lọc. Có thể chọn lại danh sách chờ khi không có kết quả.
- **Quản lý chung → Bảo trì** cho chọn nền Dải Ngân Hà hoặc màu chung. Khi tạm dừng, Infinity chỉ hiện thông báo, liên kết cập nhật nếu có, nút kiểm tra và UUID.
- **Tệp · Toàn hệ thống** có khóa tạo riêng, khóa kho và ba mức tải. Chọn **Theo máy** để áp dụng quyền hiện tại. **Giới hạn** đặt trần lượt trên mỗi UUID. Mức này không cấp thêm quyền. **Khóa** chặn tải, lưu và chia sẻ. Chạm ổ khóa trong danh sách tệp để ẩn và chặn tải từng tệp. Nhấn **Cập nhật** để lưu. Các tệp đã lưu về máy trước đó vẫn còn.
- Trong **Avatar** và **Cơ thể → Thân**, kéo **Chiều ngang nhân vật** hoặc chạm mức phần trăm. 100% là tỉ lệ chuẩn. Hai khung cùng thay đổi. Dùng **Xương** để giữ toàn bộ số đo khi mở lại. Bản Lưới có thể đọc lại chiều cao, ngang và sâu khi đối chiếu khớp từng byte. Các phép biến đổi lưới phức tạp có thể không xác định được số đo ban đầu.
- **Samples/Infinity-136-*.json** chứa các bảng Float32 cho AIMMAGIC, AIMLOCK, AIMHEAD và AIMBODY. Chọn định dạng mới khi dán AIMMAGIC. Bảng có hai hàng theo thứ tự Nam, Nữ. Thao tác chỉnh một ô chỉ đồng bộ ô đó. Mẫu cá nhân đã lưu và cấu hình Admin đang phát hành được giữ nguyên. Nạp hai tệp khác nhau có thể cho kết quả cùng thông số nhưng khác byte do nén và cấu trúc bên ngoài.
- Kiểm thử bằng `bash Checks/test-profiles.sh` và `node Checks/roundtrip136.cjs` từ thư mục gốc. Để đối chiếu bốn tệp riêng, làm theo đầu tệp `Checks/Reference136.swift` và chuyển đường dẫn thư mục tạm cho `node Checks/roundtrip136.cjs`.

## Infinity Admin 136

Xem [bảng tra cứu 70 mục](TINH-NANG-135.md) để tìm từng chức năng và phạm vi áp dụng. Năm tab quản trị gồm Tổng quan, Thiết bị, VIP, Trung tâm và Hệ thống.

### Cài và cập nhật

- Cài Infinity 136 cho người dùng. Chỉ chủ quản trị cài Infinity Admin 136. Ký lại IPA bằng cùng nhóm và mã gói để giữ Keychain. Bản mới dùng khóa hiện tại để nhận phiên đăng nhập trong 30 ngày. Giữ một bản khóa riêng trước khi thay đổi thiết lập. Không gửi khóa kèm IPA.
- Bản thường dùng được khi chứng chỉ không có App Group. Bản Widget là lựa chọn thay thế cùng mã ứng dụng. Chỉ dùng khi đã cấu hình App Group chung cho ứng dụng và tiện ích. Trong thư mục Admin chạy `xcodegen generate --spec project-widget.yml` để dựng dự án kèm tiện ích. Đặt cùng App Group đã được cấp trong Widget/Group.entitlements, Widget/Summary.swift và InfinityUI/SnapshotBridge.swift. Ký cả tiện ích và ứng dụng. Widget chỉ đọc ba số đếm và mốc thời gian, có thể hiển thị khi ứng dụng đã khóa. Đăng xuất để xóa bản tóm tắt trên máy.
- Phát bài vừa thêm bằng cách chọn **Infinity Mix 2** trong bảng nhạc ở Hệ thống của Admin hoặc Cài đặt của Infinity. Bản ghi do người dùng cung cấp, giữ nguyên dữ liệu âm thanh. Bản nâng cấp giữ tùy chọn bật và tắt nhạc trước đây.
- Backend dùng dịch vụ phiên bản 8. Xem Backend/README.md để cài riêng. Khi tự nâng cấp cần áp dụng các migration còn thiếu theo thứ tự tới 0008_file_policy.sql trước khi chạy Worker mới. Bản sao danh sách thiết bị định dạng 132 chỉ chuyển các quyền cơ bản. Dùng bản sao toàn bộ cơ sở dữ liệu khi chuyển dịch vụ.


Cài hai IPA bản 136 để sử dụng đầy đủ các chức năng. Ký bằng cùng nhóm ký và giữ mã gói để ứng dụng có thể đọc lại Keychain. Hai ứng dụng không chứa khóa quản trị.

### Bảo mật và quản lý

1. Trong **Admin → Hệ thống**, bật **Khóa Admin bằng Face ID**. Công tắc tắt mặc định. iOS xác thực bằng Face ID, Touch ID hoặc mật mã máy. Lần sau mở app hay trở về từ nền, bấm **Mở khóa** để xác thực. Khi bật khóa ứng dụng, hãy lưu bản nháp trước khi chuyển app. Khóa này chỉ bảo vệ giao diện trên máy đang dùng. Vẫn cần giữ bí mật khóa đăng nhập.
2. Trong **Trung tâm → Gửi theo nhóm**, chọn nhóm, kiểm tra số máy, xem trước rồi gửi. Tất cả máy trong nhóm tại thời điểm gửi đều được đưa vào danh sách nhận, kể cả máy đang chờ. Đổi nhóm sau khi gửi không làm thay đổi danh sách đó. Dùng **Thu hồi** trong mục Đã gửi để gỡ tin đã gửi nhầm.
3. **Tổng quan → Sắp hết hạn** lọc máy còn tối đa 7 ngày. Trong **Hệ thống → Nhắc trước khi hết hạn**, chọn 1, 3 hoặc 7 ngày rồi cho phép thông báo trên iOS. Infinity cũng có lựa chọn này trong **UUID Infinity** khi có hạn dùng cụ thể. Đây là thông báo cục bộ của từng iPhone, tắt mặc định. Mốc đã qua sẽ không được đặt lại. Hạn trong 7 ngày vẫn có cảnh báo khi mở app. Admin lập lịch cho tối đa 40 hạn gần nhất khi đồng bộ, kể cả khi sau đó đóng ứng dụng. Nếu gia hạn trên máy khác, mở lại ứng dụng có đặt lịch để làm mới.
4. **Gói VIP** có các mốc 7, 30, 90 ngày. Chọn trong mục cấp quyền từng thiết bị, cấp lại hàng loạt hoặc tạo mã kích hoạt. Mẫu cho phép tạo và tải không giới hạn, giữ các khóa chức năng. Có thể sửa hạn mức trước khi lưu. Hạn tính từ lúc cấp hoặc kích hoạt mã. Để cộng ngày vào hạn đang có, dùng Gia hạn.
5. **Thiết bị → Quản lý → Hoàn tác cấp quyền** khôi phục quyền trước lần cấp gần nhất trong 10 phút theo giờ máy chủ. Áp dụng từng máy, kể cả máy thuộc lượt cấp hàng loạt hay vừa kích hoạt mã. Máy chưa từng có hồ sơ trở về chính sách chờ theo mặc định. Thay đổi tiếp theo trên hồ sơ sẽ làm hết hiệu lực hoàn tác. Không thay đổi lệnh cấm, không hoàn lại lượt xuất đã dùng, không phục hồi mã đã tiêu thụ hoặc thu hồi tệp đã lưu.
6. **Tổng quan → Hoạt động xuất tệp** có hai chế độ, 14 ngày và 12 tháng, theo UTC+7. Chạm một cột để xem số lần máy chủ duyệt tạo và tải. Bắt đầu ghi theo từng ngày từ bản 136. Các cột trước thời điểm đó không có dữ liệu, tổng từ bản 132 vẫn giữ nguyên.

### Xem và chia sẻ tệp

- Khi vừa tạo tệp, mở **Xuất tệp → Xem và chia sẻ tệp đã tạo**. Với bản đã lưu, vào **Trang chủ → Thư viện → Đã tạo → Xem và chia sẻ**. Có thể kiểm tra tên, kích thước, mã SHA-256 và xem trước phần đầu văn bản hoặc dữ liệu nhị phân. Xem không tốn lượt. Nút chia sẻ qua iOS dùng bảng chia sẻ hệ thống.
- Chọn **Gửi bản sao cho Admin** rồi xác nhận mới gửi tệp đính kèm UUID. Cần quyền riêng đầy đủ, quyền Thư viện và quyền xuất. Mỗi lần gửi thành công tính một lượt. Tệp tối đa 50 MiB, tối đa 10 bản đang chia sẻ mỗi máy. Tệp lớn hơn có thể chia sẻ qua iOS. Không tự động gửi bản gốc, thư viện hay tệp khác.
- **Admin → Hệ thống → Thư viện tệp** có hai mục. Mục **Được chia sẻ** hiển thị các bản sao được người dùng gửi. Mục **Admin đã tạo** hiển thị tệp đang phát hành trong kho chung. Chạm tên để xem, lưu hoặc chia sẻ lại với sự đồng ý của chủ tệp.
- Bản gửi cho Admin có thể truy cập tối đa 7 ngày. Người gửi có thể vào **UUID Infinity → Tệp đã chia sẻ với Admin → Gỡ chia sẻ**. Admin có thể vuốt để gỡ. Bản đã tải trước đó không tự biến mất. Sau khi hết hạn, máy chủ chặn đọc và dọn các bản hết hạn vào lần gửi tiếp theo hoặc khi Admin tải danh sách.

## Các mục khác trong Admin

- **Tổng quan** hiển thị số thiết bị, tỷ lệ online, lượt tạo, tải và các yêu cầu chờ duyệt. Chạm **Cần gia hạn** để lọc máy đã hết hạn.
- **Thiết bị** cho phép lọc trên máy chủ theo trạng thái, tên, nhóm hoặc UUID. Dán UUID để cấp quyền cho máy mới. Chạm **Gửi tin** trên dòng thiết bị hoặc vào chi tiết máy để gửi tin riêng. Đối chiếu UUID đầy đủ trước khi gửi.
- **Trung tâm** có ba lựa chọn. Tin nhóm dùng danh sách người nhận cố định. Tin riêng chỉ đến UUID được chọn. Thông báo chung hiện cả với máy chưa đăng ký, kể cả ở màn hình chờ. Chọn **Xem trước**, kiểm tra người nhận và nhấn nút gửi. Tin có tối đa 800 ký tự Unicode tính theo mã vô hướng. Nếu mất phản hồi, thử gửi lại trong cùng cửa sổ và giữ nguyên nội dung để tránh tạo tin trùng.
- Trong **Đã gửi**, có thể kiểm tra xác nhận đọc và thu hồi. Người nhận có thể đã xem hoặc sao chép nội dung trước khi thu hồi. Mỗi máy có tối đa 30 tin gần nhất gồm tin riêng, tin nhóm và tin chung. Tin đã thu hồi không còn hiển thị sau khi máy đồng bộ. Bản sao thiết bị không lưu hộp thư. Xóa thiết bị cũng xóa tin riêng và xác nhận của máy đó.
- **Hệ thống** chứa cấu hình chung, phân nhóm và cấp quyền hàng loạt, mã kích hoạt, sao lưu, nhạc nền, màu nền và đăng xuất. Ghi chú cố định trong Quản lý chung vẫn hiện ở mục UUID. Dùng tab Trung tâm để gửi tin mới.

### Nhận tin trên Infinity 136

Khi ứng dụng ở phía trước và có mạng, máy kiểm tra thông báo khoảng 10 giây một lần. Không có push APNs khi đóng ứng dụng. Chạm thanh thông báo hoặc mở **UUID Infinity → Hộp thư**. Dấu × chỉ ẩn thanh. Bấm **Đã đọc** để xác nhận. Máy đã đăng ký gửi xác nhận đến Admin, máy chưa đăng ký chỉ lưu dấu đọc cục bộ cho đến khi đăng ký. Đóng ứng dụng rồi mở lại vẫn giữ trạng thái đọc. Nếu mất kết nối, ứng dụng thử gửi lại xác nhận khi đồng bộ. Bản 132 nhận nội dung mới nhất trong mục UUID, chưa có hộp thư và xác nhận.

### Quản lý quyền và thiết bị

1. **Online và Offline** trong **Tổng quan** tính trên các UUID đã có trong danh sách. Online nghĩa là máy chủ đã ghi nhận liên lạc trong 45 giây gần nhất. Chọn máy để xem thời điểm gần nhất và bản dựng. Có thể kéo xuống để làm mới.
2. **Lượt tạo** và **Tải / lưu** đếm yêu cầu được máy chủ duyệt kể từ khi nâng cấp dịch vụ lên bản 132. Nếu hủy thao tác sau khi duyệt, lượt vẫn được ghi nhận. Tổng toàn hệ thống có cả các lượt dùng quyền mặc định từ máy chưa đăng ký.
3. Chọn một máy rồi mở **Lịch sử hoạt động** để xem tối đa 100 sự kiện gần nhất. Lịch sử không chứa nội dung tệp, thông báo hay mã kích hoạt.
4. Mở **Cấp quyền, gia hạn và nhóm**, chọn tối đa 100 máy mỗi lượt rồi xác nhận. Cấp quyền đặt lại số lượt đã dùng trong hạn mức và giữ các khóa tính năng. Gia hạn chỉ dành cho máy đã được cấp quyền có thời hạn. Hạn mới cộng từ hạn cũ hoặc từ hiện tại nếu đã hết hạn. Nếu có máy bị cấm hoặc vừa đổi quyền, tải lại danh sách trước khi thử lại.
5. Mở **Mã kích hoạt**, đặt hạn nhập mã, thời hạn sử dụng sau khi nhập, quyền tạo và hạn mức xuất. Chép mã ngay sau khi tạo vì máy chủ không lưu bản rõ. Có thể thu hồi mã chưa dùng. Máy mới, máy đang theo chính sách mặc định và máy hết quyền sử dụng đầy đủ có thể vào **UUID Infinity → Nhập mã kích hoạt**. Mỗi mã chỉ dùng một lần. Mã không gỡ lệnh cấm hoặc chế độ chờ riêng do Admin đặt.
6. Trong **Thông báo**, chọn **Gửi tin riêng** để gửi tin đến một thiết bị. Mỗi lần gửi mới có mã riêng, kể cả khi nội dung giống nhau.
7. **Tự khóa khi hết hạn** theo đồng hồ máy chủ. Gia hạn trong màn hình máy hoặc cấp theo nhóm. Khi mất mạng, phiên sử dụng tự khóa trong tối đa 30 giây.
8. Trong **Quản lý chung → Phiên bản Infinity**, bật **Bắt buộc cập nhật** khi đã có link HTTPS cho người dùng tải và cài được bản mới. Chọn số bản dựng tối thiểu, điền link, nhấn **Cập nhật** và xác nhận. Số 136 tương ứng gói này. Nếu chọn cao hơn 136, cả người dùng bản này sẽ bị chặn. Có thể tắt yêu cầu qua Admin. Link tải riêng của chủ tài khoản không dùng để phát hành cho người dùng khác.
9. **Tìm kiếm và phân nhóm** theo tên, UUID hoặc nhóm khách hàng. Chọn một máy để nhập tên nhóm, hoặc dùng **Cấp quyền, gia hạn và nhóm** để gán nhiều máy. Xóa tên nhóm để bỏ phân nhóm.
10. **Sao lưu và khôi phục** cho phép lưu danh sách thiết bị vào Tệp và nạp lại JSON bản 132 tối đa 16 MiB. Chỉ khôi phục UUID còn thiếu. Quyền và lệnh cấm của máy hiện có được giữ nguyên. UUID đã xóa có thể nhận lại quyền từ bản sao. Chỉ dùng bản sao tin cậy, bảo mật tệp vì có tên, mã thiết bị và quyền. Bản sao không gồm khóa, thông báo, lịch sử, mã kích hoạt hoặc cấu hình chung.

## Quản lý từng máy và quyền mặc định

- Vào **Quản lý chung → Quyền mặc định**. Tắt **Phải chờ duyệt mới vào** để thiết bị mới vào được ứng dụng. Hai công tắc bên dưới cho phép tạo tệp và cho tải hoặc lưu không giới hạn một cách độc lập. Tắt cả hai để chỉ xem và chỉnh thử. Khi bật chờ duyệt, hai công tắc này được tắt. Chọn **Cập nhật** rồi xác nhận. Thiết bị có quyền riêng không bị thay đổi. Tạm dừng toàn hệ thống, cấm và hết hạn vẫn có hiệu lực.
- Chọn thiết bị trong danh sách, nhập **Tên thiết bị** rồi chọn **Chỉ lưu tên** để giữ nguyên quyền. Để trống và chọn **Bỏ tên đã đặt** để gỡ tên. Có thể tìm theo tên, UUID và nhóm trên máy chủ. Nút **Xem thêm** nạp trang tiếp theo. Tên này chỉ dành cho Admin. Với UUID chưa có bản ghi, nhập tên rồi lưu cùng quyền.
- **Xóa thiết bị** xóa cả tên, quyền, lượt và lệnh cấm của UUID, sau khi xác nhận. Máy đó nhận quyền mặc định và có thể gửi lại yêu cầu. Dùng **Cấm sử dụng** nếu muốn chặn máy.
- **Màu nền Admin** chỉ đổi trên máy quản trị. **Quản lý chung → Dùng màu chung cho Infinity** tạm thay nền người dùng, kể cả trên màn hình chờ. Tắt để khôi phục ảnh hoặc video cá nhân. Nền có lớp tối để văn bản dễ đọc.

### Mẫu Avatar và Float32

1. Mở **Quản lý chung → Mẫu Avatar · Float32** rồi chọn đúng mẫu. Thao tác lưu trong màn hình này mới cập nhật bản nháp. Quay lại **Quản lý chung**, nhấn **Cập nhật** và xác nhận để phát hành. Nếu máy chủ báo có người khác đã sửa, đóng rồi tải lại trước khi thay đổi.
2. Với mẫu điểm gắn, chọn tệp gốc tương thích nếu khác bản tích hợp, rồi chọn **Nạp tệp đã sửa**. Admin giải nén và so sánh theo bộ khung và mã điểm gắn, không đưa tệp lên máy chủ. Nhận UnityFS không nén, LZ4 và LZ4HC tối đa 32 MiB. Mỗi bên chỉ lấy vị trí XYZ, xoay XYZW, tỉ lệ XYZ. Các thay đổi ở xương khác, ma trận, tên hay liên kết cha không được nhập qua bảng số. Mỗi chức năng có sẵn logic xử lý cấu trúc riêng.
3. Hoặc dùng **Dán Float32 hoặc JSON**. Dán 10 số dùng chung hoặc 20 số Nam trước, Nữ sau. Dùng dấu chấm thập phân. Có thể nhập trực tiếp hai hàng JSON như các tệp trong `Samples`. Vị trí và xoay nằm trong khoảng −10 đến 10. Tỉ lệ từ 0,1 đến 10, riêng Y của AIMMAGIC mới tối đa 14. Bốn số xoay không được cùng bằng 0. Ba mẫu AIM Tùy chỉnh, AIM Dị Tật và AIMBOT Dị Tật dùng một hàng tư thế gồm hạ, trước, lệch trái và cúi đầu, với giới hạn ±80, ±45, ±55, ±85.
4. Trong Infinity 136, chọn mẫu sau khi máy đồng bộ. Để thay thông số khi đang sửa, nhấn **Nạp lại mẫu Admin**. Mẫu lưu riêng giữ số khi lưu. Khi gỡ tùy chỉnh, chọn lại mẫu để dùng bản tích hợp. **Đặt lại mẫu** cũng có thể khôi phục bảng tích hợp. Đối với AIM Neck, bảng Admin được áp dụng ở chế độ mẫu. Chọn **Tệp gốc** để giữ thông số gốc.
5. **AIMBODY** và **Cân check** là hai mẫu độc lập. AIMBODY mới giữ số của từng khung. Mẫu cũ vẫn có trong bộ chọn. Các thông số mô hình chỉ xác nhận thay đổi của tệp. Không có dữ liệu xác nhận sát thương hay vùng va chạm trong game.
6. Các bảng chỉ chứa dữ liệu. Thay đổi mã Swift hoặc JavaScript vẫn cần kiểm tra, build lại và ký IPA. Không gửi mã thực thi trong bảng. Dùng `node Checks/managed-avatar.cjs` để thử hai mẫu. Có thể thêm đường dẫn của hai tệp đã sửa theo thứ tự AIMBODY rồi Cân check để kiểm tra lại từng byte. Có thể kiểm tra phần đọc của Admin bằng `swiftc -parse-as-library Admin/InfinityUI/AvatarTable.swift Admin/InfinityUI/BodyLayout.swift Checks/TemplateTests.swift -o /tmp/InfinityTests && /tmp/InfinityTests`.

## Cài đặt và cấp quyền

1. Ký riêng hai IPA bằng chứng chỉ và hồ sơ cấp phép phù hợp. Giữ tên gói và nhóm ký như khi cài bản 129–133 nếu muốn ứng dụng tiếp tục đọc được mã trong Keychain. Gói mặc định là `com.tuan2319v.midnight.infinity` và `com.tuan2319v.midnight.infinity.admin`.
2. Người dùng mở **Infinity → Cài đặt → UUID Infinity → Gửi yêu cầu cấp quyền** hoặc sao chép UUID gửi cho Admin. Trang chủ cũng có mã này. Máy mới nhận chính sách đang đặt trong Quản lý chung. Nếu bật chế độ chờ duyệt thì máy mới chỉ vào màn hình chờ cho tới khi được duyệt hoặc dùng mã hợp lệ. Nếu chưa kết nối được máy chủ, máy cần kiểm tra quyền trước khi vào ứng dụng.
3. Mở **Infinity Admin**, đăng nhập với khóa 64 ký tự đã nhận riêng. Bản này sử dụng lại khóa Admin 129 trên cùng dịch vụ. Kéo xuống làm mới danh sách, chọn **Yêu cầu mới** hoặc dán UUID. ID 20 ký tự của bản cũ vẫn dùng được. Chỉ dùng UUID Infinity, không dùng IDFV của Apple.
4. Chọn **Mở ứng dụng**, **Chỉ xem thử** hoặc **Giữ ở màn hình chờ**. Nếu muốn người dùng tạo được cả tệp và lưu ra ngoài, bật **Cho phép tạo tệp** và chọn **Xuất tệp → Không giới hạn** hoặc **Giới hạn lượt**. Khi duyệt máy mới, mặc định mở 1 ngày, cho phép tạo tệp và vẫn khóa tải đến khi Admin cho phép. Chọn **Không thời hạn** nếu muốn dùng lâu dài. Kiểm tra lại rồi lưu.
5. Có thể chọn hạn 1 giờ, 1 ngày, 7 ngày, 30 ngày, 90 ngày hoặc số phút tùy ý. Hạn mới tính từ lúc lưu theo đồng hồ máy chủ. **Giữ hạn cũ** chỉ thay đổi các quyền khác. Hết hạn khóa ứng dụng. **Cấm sử dụng** có ưu tiên cao hơn cấp quyền. **Bỏ cấm** giữ hạn và lượt đã dùng. Nếu đã hết hạn, cần gia hạn riêng.
6. Mở từng nhóm **Các tab**, **Từng mẫu AIM** và **Công cụ** để bật hoặc khóa riêng từng mục. Khi thay nhóm bị khóa, ứng dụng tạo lại màn hình chỉnh sửa để đóng cả bảng đang mở. Hãy lưu công việc trước khi đổi quyền. Gỡ khóa ở một chức năng vẫn phải tuân theo quyền tab, hạn sử dụng và hạn mức chung.

### Toàn hệ thống

Trong Admin, mở **Quản lý chung**. Các thay đổi có hiệu lực sau khi chọn **Cập nhật** và xác nhận.

- **Tạm dừng Infinity** khóa mọi máy người dùng. Admin vẫn vào được để tắt tạm dừng. **Phải chờ duyệt mới vào** hiển thị màn hình chờ cho thiết bị chưa được duyệt. Máy đã cấp quyền không bị đổi chế độ khi đổi cài đặt này.
- Nhập thông báo và tùy chọn đường dẫn HTTPS đến bản cập nhật tin cậy. Ai mở ứng dụng cũng có thể thấy thông báo và liên kết, kể cả khi đang chờ duyệt. Không nhập khóa hoặc đường dẫn chứa thông tin bí mật.
- Chọn **Thêm từ Tệp** hoặc **Tạo tệp** để phát hành tệp văn bản UTF-8. Chạm tên để sửa, vuốt để gỡ. Hỗ trợ tối đa 8 tệp TXT, CSV, JSON, 48 KiB mỗi tệp, tổng JSON 256 KiB. Người được cấp quyền vào **Cài đặt → Tệp từ Admin** để tải phiên bản hiện tại. Mỗi lần duyệt tải tính một lượt. Thay đổi hoặc gỡ tệp trên máy chủ không thay đổi bản đã lưu trên máy người dùng.
- Các tệp là dữ liệu. Admin không thể xem hay ghi đè tệp riêng của người dùng. Muốn sửa mã, thay tài nguyên đóng gói hoặc thêm chức năng, cần sửa SRC, build lại, ký rồi cài IPA mới. Có thể gửi link bản mới qua mục cập nhật.

### Lượt sử dụng và bảo mật

Ứng dụng kiểm tra khi mở, quay lại từ nền và khoảng 10 giây sau mỗi lần kiểm tra trong lúc sử dụng. Mỗi lần tạo hoặc xuất cần máy chủ duyệt. Phiên hiện tại tự khóa sau tối đa 30 giây từ đầu lần xác nhận gần nhất nếu mất mạng, hoặc sớm hơn nếu hết hạn. Có thể mất chỉnh sửa chưa lưu. Chọn nút làm mới cạnh trạng thái để kiểm tra ngay.

- Tạo bản xem trước và tạo tệp trong bộ nhớ không trừ lượt. Quyền tạo tệp được quản lý riêng với quyền lưu bản hiện có. Khi khóa tạo, nút xuất sinh bản mới cũng bị tắt. Nếu không muốn tải các bản đã lưu trước, hãy khóa cả quyền xuất tệp.
- Mỗi lần máy chủ duyệt lưu thư viện, lưu vào Tệp, chia sẻ tệp, ghi vào thư mục đã chọn, ghi tự động, tải tệp Admin hoặc xuất cấu hình Wi-Fi đều tính một lượt. Nếu hủy hộp thoại hoặc ghi thất bại sau khi duyệt, lượt vẫn tính. Admin có thể đặt lại lượt đã dùng trong hạn mức mà vẫn giữ thống kê tạo và tải. Mở nguồn, xem và khôi phục bản sao gốc trong phiên hợp lệ không bị trừ lượt.
- UUID Infinity gắn với mã ngẫu nhiên lưu ở Keychain của bản cài, không phải mã phần cứng. Đổi nhóm ký, mã gói, thiết bị hoặc xóa Keychain có thể sinh UUID mới. UUID mới dùng quyền mặc định cho tới khi được cấp quyền riêng. Cấm một UUID không khóa tất cả thiết bị của một người. Giới hạn áp dụng trong ứng dụng tích hợp quản lý. Không thể thu hồi tệp đã tải hay ngăn người tự thay mã ứng dụng.
- Nên cập nhật cả hai ứng dụng lên 136. Bản 131 chưa hỗ trợ mã kích hoạt và thông báo riêng. Bản 130 không nhận bảng Float32 và màu nền mới. Bản 129 không hiển thị các quyền chi tiết. Máy chủ từ chối mở phiên 129 nếu cần áp dụng các khóa mới mà phiên bản đó chưa hỗ trợ. Không phân phối khóa Admin cho người dùng. Chọn **Đăng xuất** khi ngừng quản lý trên máy này.

### Tự build

Trên Mac chạy `bash build-ios.sh` và `bash build-admin.sh`. Hoặc mở `MidnightInfinity.xcodeproj` và `Admin/InfinityAdmin.xcodeproj`. GitHub Actions **Infinity IPA** tạo hai mục tải riêng, ưu tiên macOS 26 Apple Silicon. IPA chưa ký. Để tự triển khai dịch vụ hãy xem [Backend/README.md](Backend/README.md). Kiểm thử quyền bằng `cd Backend && node scripts/check.mjs`. Không lưu khóa Admin, bí mật thiết bị hoặc hồ sơ ký vào Git.

## AIM Neck trong bản 128

Chọn **Avatar → Chọn mẫu → 5 · AIM NECK**. Bảng **Điểm gắn** có hai cột **Gốc** và **Đang dùng**. Chạm một dòng để chỉnh giá trị Float32 cho Nam và Nữ. Chuyển nhân vật phía trên để xem hai bộ số. Các trục chưa chỉnh giữ giá trị của từng bên.

- **Tệp gốc** là lựa chọn ban đầu. Khi không có chỉnh sửa khác, bản Xương giữ nguyên dữ liệu đã nạp. Chỉnh một dòng sẽ ghi đúng dòng đó trên hai bộ khung.
- **AIM Neck → Đủ mẫu** áp dụng 10 số mỗi bên. Điểm gắn tay trái đổi tên thành `bone_Head` và chuyển sang cha `bone_Spine1`. Tỉ lệ của Nam là 1,55555546 và của Nữ là 1,5. **Chỉ Float32** giữ tên và liên kết từ tệp nạp.
- **Mẫu cũ** giữ lựa chọn Neck của bản 127 và các mã chia sẻ cũ.
- **Thông số preset đầu** cho phép chỉnh lên xuống, trái phải, trước sau và góc cúi. **Gốc** bỏ chỉnh sửa tư thế của Avatar và lấy lại giá trị hiện có từ tệp hoặc tab Cơ thể. Đổi mẫu điểm gắn sẽ xóa các số điểm gắn bạn nhập, vẫn giữ tư thế đầu riêng.

Tệp tham chiếu đổi điểm gắn, giữ nguyên xương đầu và cổ thật. Hãy dùng một tệp gốc chưa chỉnh nếu muốn đối chiếu đúng mẫu.

## Các mẫu Avatar

Vào **Avatar → Chọn mẫu**. Để đối chiếu với tệp tham chiếu, mở một bản gốc, chọn **Đủ mẫu** và xuất bản **Xương** khi chưa chỉnh thông số khác. **Chỉ Float32** giữ tên và liên kết cha có sẵn. Chế độ này không hoàn tác các lần đổi tên trước. Chọn **Xuất riêng cơ thể** nếu chỉ cần tư thế, cột và kích thước.

| Mẫu | Dữ liệu trong tệp tham chiếu | Tùy chọn |
| --- | --- | --- |
| 2 · AIM Drag USP | 10 số Nam và 10 số Nữ, đổi tên và cha của điểm gắn tay trái | Giữ riêng hai bộ số. Chỉnh một dòng để đồng bộ dòng đó. Có thể chọn Drag bản cũ. |
| 3 · AIM R8 | 10 số Nam, đổi tên và cha của một điểm gắn | Mặc định đồng bộ sang Nữ. Tắt **Áp dụng điểm gắn cho cả Nữ** để khớp mẫu chỉ sửa Nam. |
| 9 · AIMMAGIC | 10 số mỗi bên, cùng tỉ lệ điểm gắn 10×, khác nhau ở xoay X | Chọn **Mới · 10×** hoặc **Cũ · 8,888×**. Mở bảng đối chiếu để xem số thực tế. |
| 10 · AIMBOT Dị Tật | 29 số Nam và 21 số Nữ, đổi 5 tên xương | Giữ mã và liên kết cha. Số 500 ở ma trận e33 của ngón tay trái Nữ. Tư thế, kích thước đầu và cột được chỉnh tay có ưu tiên. |

Mẫu số 1 vẫn là **AIM Dị Tật** cũ. Mã chia sẻ cũ giữ cách ghi trước đây. Mẫu mới dùng số thập phân Float32, tìm theo từng bộ khung, mã xương và quan hệ cha rồi đọc lại sau khi ghi. Với bản cập nhật mới, hãy nạp tệp gốc đúng phiên bản. Nếu cấu trúc cần thiết đã đổi, ứng dụng có thể từ chối xuất. Tệp nén được chỉnh trên bản giải nén. Bản sao giữ phần dữ liệu phía sau dung lượng UnityFS khai báo.

Tên mẫu do người dùng đặt. Đây là công cụ chỉnh mô hình cục bộ. Các tệp mẫu không xác nhận vùng trúng đạn và không có logic tự ngắm hoặc tự bắn. Đầu, tư thế và tỉ lệ điểm gắn có thể ảnh hưởng hình dạng vật đi kèm.

Bảng `Checks/Infinity-128-Float32.csv` liệt kê 120 số khác bản gốc của năm tệp, gồm từng trục và tên cha trước và sau. Chạy `node Checks/samples.cjs` để kiểm tra hai bố cục, cách ghi, mở lại và phân biệt các xương trùng tên. Nếu thay đổi mã JavaScript, chạy `node build.cjs` trong `ModelSource` sau khi cài phụ thuộc, rồi chép `FormaCore.js` vào `Resources`. Bản ZIP đã có sẵn tệp này.

## Tự build

**Trên Mac**, giải nén rồi mở `MidnightInfinity.xcodeproj`. Để cài lên máy thật qua Xcode, chọn nhóm ký và mã gói phù hợp. Để đóng gói IPA chưa ký, chạy `bash build-ios.sh` trong thư mục vừa giải nén. Script in ra thư mục kết quả riêng trong `build/`. Đã có sẵn dự án Xcode và tài nguyên. Chỉ dùng `project.yml` nếu bạn muốn tạo lại dự án bằng XcodeGen.

**Trên GitHub**, đặt toàn bộ nội dung ZIP ở gốc kho riêng, bao gồm thư mục ẩn `.github`. Kiểm tra có `InfinityUI/AvatarWriter.swift` và `MidnightInfinity.xcodeproj/project.pbxproj` tại đúng vị trí. Chỉ thay YAML sẽ không cập nhật ứng dụng. Dùng **Actions → Infinity IPA → Run workflow** trên commit vừa tải lên. Mặc định dùng macOS 26 Apple Silicon. Cả hai loại máy đều tạo IPA cho iPhone arm64.

### Khi GitHub báo “The job was not acquired by Runner”

- Để bỏ qua hàng chờ Apple Silicon, mở **Actions → Infinity IPA → Run workflow**, chọn nhánh có mã nguồn, bật **Dùng macOS 26 Intel ngay**, giữ trống digest và scheme nếu tự build rồi bấm **Run workflow**. Cũng có thể chọn **Infinity 10.0 Intel** nếu kho có workflow này.
- Để cập nhật kho đã có mã nguồn, chỉ cần thay `.github/workflows/infinity-ipa.yml` ở gốc kho và tạo commit. Bấm **Run workflow** để dùng commit mới. **Re-run all jobs** dùng lại commit của lượt cũ.
- Ở lượt mặc định, nếu GitHub kết thúc job Apple Silicon trước khi ghi nhận bước đầu tiên, workflow thử macOS 26 Intel một lần nếu GitHub vẫn tiếp tục xử lý workflow. Khi GitHub hủy hoặc dừng hẳn lượt chạy do lỗi máy chủ, hãy chọn Intel trực tiếp. Không có bảo đảm GitHub sẽ cấp được máy.
- Khi Apple Silicon đã chạy bước đầu nhưng không tải lên IPA thành công, workflow báo lỗi. Xem bước đầu tiên bị lỗi trong job Apple Silicon. Job **Report build failure** chỉ chuyển trạng thái lỗi đó về workflow. Không tự chạy bản thứ hai khi Xcode lỗi.

Sau khi build thành công, giải nén **Artifacts → Infinity-IPA** để lấy IPA chưa ký. Nếu gặp mã 65, mở **Infinity-build-log** và tìm dòng lỗi đầu tiên của Xcode. Nếu chưa được cấp máy, chưa có nhật ký Xcode. Gói có mã nguồn và nhạc riêng, hãy giữ trong kho riêng của bạn.

## Wi-Fi và VPN tự động trên iOS 18

Bản 125 thay tab fakelag và các nút nổi mạng bằng tab **Wi-Fi** cạnh **Cài đặt**. Không cần jailbreak hay Phím tắt. Infinity đã bỏ cơ chế cố tình giữ yêu cầu mạng và công tắc VPN thủ công. Con số 0 ms chỉ mức chờ mà app tự thêm. Mạng thực luôn có độ trễ.

### Cài một lần

1. Dùng dịch vụ tin cậy có **IKEv2 với tài khoản và mật khẩu EAP**, máy chủ có chứng chỉ hợp lệ. Gói này không kèm máy chủ hoặc thuê bao. Tài khoản VPN có thể khác tài khoản đăng nhập trang web của nhà cung cấp. Cấu hình WireGuard, OpenVPN, chứng chỉ máy khách hoặc khóa chia sẻ không dùng được với mẫu này.
2. Trên cùng mạng Wi-Fi, chọn **Đo Wi-Fi** trước khi cấu hình để có số liệu so sánh. Thử chọn máy chủ gần vị trí của bạn. Tốc độ phụ thuộc cả máy chủ và tuyến đường.
3. Mở **Wi-Fi → Thiết lập VPN**. Nhập tên máy chủ và tài khoản. Chỉ nhập tên miền hoặc địa chỉ IP, bỏ giao thức và cổng. Trong **Định danh nâng cao**, điền ID máy chủ theo chứng chỉ và ID máy khách khi nhà cung cấp yêu cầu. Nếu để trống, app dùng tên máy chủ và tài khoản.
4. Chọn **một** trong hai cách cài dưới đây. Chỉ xác nhận khi đúng máy chủ và bạn tin cậy nhà cung cấp. Lưu lượng mạng có thể đi qua máy chủ đó.

**Ký có Personal VPN**. Bật [Personal VPN](https://developer.apple.com/documentation/networkextension/personal-vpn) cho App ID và dùng provisioning profile hỗ trợ [quyền allow-vpn](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.networking.vpn.api). Xcode dùng `Infinity.entitlements`. Khi build IPA chưa ký, tệp quyền nằm cạnh IPA để kiểm tra lúc ký. Chỉ thêm tệp quyền không cấp quyền cho chứng chỉ. Nhập mật khẩu trên iPhone, chọn **Cài VPN tự động → Lưu trên iPhone** và đồng ý trong hộp thoại iOS. Mật khẩu lưu trong Chuỗi khóa trên máy, cấu hình trong app dùng tham chiếu. Trạng thái “VPN đã kết nối” chỉ xuất hiện khi iOS xác nhận kết nối của Infinity.

**ESign thiếu quyền Personal VPN**. Để trống ô mật khẩu, chọn **Xuất tệp cấu hình cho iOS**. Lưu `Infinity-WiFi.mobileconfig` vào Tệp trên iPhone, mở tệp, vào **Cài đặt → Đã tải về hồ sơ** hoặc **Cài đặt chung → VPN & Quản lý thiết bị**. Kiểm tra đúng một mục VPN IKEv2 của bạn trước khi cài. Hồ sơ tự tạo chưa ký, chứa tên máy chủ và tài khoản, không có mật khẩu, chứng chỉ gốc hay quyền quản lý thiết bị. Nhập mật khẩu khi iOS yêu cầu, rồi xóa bản tệp nếu không cần. Không chia sẻ tệp. iOS hoặc chính sách quản lý thiết bị có thể hạn chế việc cài. Với hồ sơ cài bên ngoài, kiểm tra trạng thái trong Cài đặt vì Infinity không thể đọc hồ sơ này.

### Wi-Fi đi trực tiếp

Mặc định danh sách trống. Để dùng đường mạng gốc ở nơi VPN chậm hơn, vào **Thiết lập VPN → Wi-Fi đi trực tiếp**, nhập đúng tên mạng hoặc chọn **Nhập config.json**. Giải nén WiFi Proxy Pilot trước khi chọn tệp. Infinity chỉ đọc mảng tên `Whitelist` trong cấu hình phiên bản 1 hoặc 2. Bản mẫu kèm WiFi Proxy Pilot có danh sách trống. Tên mới được gộp vào danh sách để bạn kiểm tra, giữ khoảng trắng và loại trùng theo byte UTF-8. Tên hợp lệ dài từ 1 đến 32 byte. Quy tắc của iOS dùng tên mạng, hãy gõ đúng chữ hoa và chữ thường. Chỉ đưa vào danh sách các mạng bạn thực sự tin cậy. Tên mạng có thể bị giả mạo.

Dùng dấu trừ để bỏ từng tên. Cài hoặc xuất lại sau khi chỉnh. Quy tắc ưu tiên ngắt VPN Infinity với những tên đã chọn, yêu cầu VPN trên Wi-Fi còn lại và ngắt khi rời Wi-Fi. Danh sách được lưu trong cấu hình VPN, kể cả tệp xuất. Không nhập cổng proxy, địa chỉ kiểm tra hoặc các chương trình chạy trên Windows. Với tệp cài trong Cài đặt, hãy giữ danh sách riêng để sửa lại vì app không thể đọc cấu hình cài bên ngoài.

### Kiểm tra kết nối

- Khi có yêu cầu mạng qua Wi-Fi ngoài danh sách đi trực tiếp, [quy tắc theo yêu cầu](https://developer.apple.com/documentation/networkextension/neondemandrule) đề nghị iOS kết nối. Khi chuyển sang mạng khác, quy tắc sau yêu cầu ngắt VPN này. Thử mở một trang web và xem trạng thái trong Cài đặt. Không dùng đồng thời với một VPN khác.
- Khi trạng thái ổn định, nhấn **Đo Wi-Fi** lần nữa. Lệnh đo chỉ chạy khi bạn chọn, không cho phép dữ liệu di động. Infinity liên hệ `speed.cloudflare.com` qua HTTPS, bỏ lần khởi động, lấy trung vị 5 lượt phản hồi và đo tải xuống 4 MB. Điểm đo nhận địa chỉ IP kết nối. Không gửi thông tin tài khoản VPN. Kết quả chỉ lưu trong bộ nhớ. Nếu mạng hoặc trạng thái VPN trong app thay đổi khi đo, hãy đo lại.
- So sánh ms thấp hơn và Mbps cao hơn trên cùng Wi-Fi. Số đo là phản hồi HTTPS và tốc độ tải ngắn tới Cloudflare. Các dịch vụ khác có thể có kết quả khác. VPN đôi khi làm chậm mạng. Nếu kết nối kém, kiểm tra ID máy chủ, thử một máy chủ khác do nhà cung cấp hỗ trợ hoặc xóa cấu hình trong **Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị**. Kiểm tra rõ tên Infinity Wi-Fi trước khi gỡ.

## Tư thế đầu và cổ trong bản 126

- Trong **Cơ thể → Đầu**, chọn **Bụng**. Hoặc nạp tệp trong **Avatar → AIM TUỲ CHỈNH** rồi chọn **Bụng** ở phần tư thế. Cả hai đặt mức hạ 30%, trước 10%, ngang 0% cho Nam và Nữ. **Gốc** trả cả góc cúi về 0°. Mẫu điểm gắn **6 · AIM Bụng** là thao tác riêng, không phải nút tư thế Bụng.
- Bản Lưới cũ có thể giữ hình ảnh đã dời trong ma trận nhưng trả xương đầu và cổ về vị trí ban đầu. Từ bản 126, khi đổi tư thế, bản Lưới giữ biến đổi đầu và cổ trên khung, chỉ chuyển các tỉ lệ còn lại sang ma trận. Nếu chỉ đổi tư thế thì hai cách xuất có thể tạo tệp giống nhau. Tùy chọn riêng **Chỉ lưới đầu** vẫn chủ ý giữ xương gốc. Chọn **Xương** trong mục Đầu để dời cả đầu và cổ.
- Khi chuyển từ Avatar sang Cơ thể, các trục và góc đã chỉnh được chuyển cùng nhóm kích thước. Hoàn tác một lần để bỏ cả nhóm. Đổi tư thế trong Cơ thể sẽ cập nhật các trục tương ứng ở Avatar. Đổi chiều dài hoặc độ dày cổ sau khi mở lại giữ nguyên mức hạ và lệch đã chọn.
- Để đối chiếu, lưu bản mới, mở lại và kiểm tra **Hạ đầu**, **Đưa ra trước**, **Lệch trái** trên mỗi nhân vật. Bản Lưới có báo cáo đọc lại tệp xuất. Giữ thêm bản Xương để sửa kích thước sau này.
- Với bản Lưới cũ chỉ có một tư thế chuẩn, ứng dụng thử nhận diện Ngực, Bụng và Hông bằng cách đối chiếu từng byte. Nếu không khớp, ứng dụng giữ dữ liệu và báo lưới đã chỉnh nhiều phần. Khi đó nên dùng bản Xương hoặc tệp gốc. Tệp nguồn luôn được giữ nguyên.
- Đây là chỉnh sửa mô hình. Ở tệp 46.192 byte đã kiểm tra, bảng kiểu có 24 đối tượng và 659 trường. Không nhận diện được thành phần va chạm 3D hay trường xác định vùng tính sát thương. Việc kiểm tra tư thế không chứng minh thay đổi cách trò chơi tính bắn trúng đầu.

## Chỉnh kích cỡ

1. Nạp tệp và mở **Avatar → Kích cỡ toàn thân** hoặc **Cơ thể → Thân**. Bấm **125%** để thử hoặc nhập tỉ lệ chính xác. Dòng **Toàn thân** trong khung 3D hiển thị tỉ lệ đang chỉnh. Kính lúp, chụm ngón tay và nút vừa khung chỉ thay đổi góc nhìn.
2. Khi mở Cơ thể, tư thế và các kích thước đã chỉnh ở Avatar được đưa vào bộ chỉnh chung. Có thể hoàn tác cả nhóm bằng một lần bấm. Khi chỉnh tiếp trong Cơ thể, ứng dụng cập nhật các giá trị tương ứng ở Avatar. Các trục chưa chỉnh vẫn lấy số riêng của từng bộ khung.
3. Trong **Avatar**, chọn **Lưới** rồi tạo tệp. Trong **Cơ thể**, chọn **Xuất → Lưới**. Chọn **Cơ thể và Avatar** nếu cần ghép thêm mẫu. Lưới là lựa chọn mặc định mới ở Avatar. Trang chủ dùng chung lựa chọn này. Bản Lưới ghi biến đổi vào các ma trận liên quan của cả Nam và Nữ, gồm cả vai, tay và chân. Màn hình kết quả hiển thị số ma trận đã kiểm tra.
4. Chọn **Lưu thêm bản Xương** để giữ các giá trị thanh chỉnh. Với tỉ lệ toàn thân đồng đều, Infinity thử ghi lại và so khớp từng byte trước khi khôi phục thanh kích thước. Lưới biến đổi nhiều vùng có thể không suy ra được các số ban đầu. Hãy giữ bản Xương khi chỉnh nhiều vùng.
5. **Avatar → Xuất riêng cơ thể** áp dụng tư thế đầu, góc cúi, kích thước và các cột đã chọn trên nền chỉnh sửa của tab Cơ thể. Nút này bỏ qua phần đổi tên hoặc điểm gắn của mẫu Avatar. Khi chỉ muốn đổi tỉ lệ, tránh dùng mẫu đổi tên cổ và hông.
6. **Cơ thể → Xuất → Khôi phục khung Nam và Nữ** hoặc **Avatar → … → Khôi phục khung Nam và Nữ** kiểm tra mã và thứ tự của xương, khôi phục khung, điểm gắn và ma trận trên bản sao. Lệnh không áp dụng bản nháp. Chọn **Dùng làm nguồn mới** để sửa từ bản đó. Khi nguồn đã khớp mẫu, ứng dụng báo kết quả và giữ nguyên tệp. Kiểm tra mã rút gọn của bản xuất để phân biệt các tệp trùng tên.

Bảng 3D minh họa tư thế. Kết quả kiểm tra tệp không xác nhận cách trò chơi xử lý hoạt ảnh, trang phục, kích thước hoặc sát thương. Kiểm tra trên các mẫu đã cung cấp không nhận diện được thành phần va chạm 3D hay tên trường mô tả vùng trúng đạn.

## Avatar

- Đã bỏ **8 · Tư thế Dị Tật**. Mã cũ 19 được loại khỏi danh sách mẫu và không được gán lại. Mẫu **1 · AIM Dị Tật** và **9 · AIMMAGIC** giữ nguyên số.
- **AIM TUỲ CHỈNH** là tên mới của **Đầu và cổ**. Chọn tệp riêng để chỉnh. **5 · AIM NECK** giữ nguyên mã mẫu, các giá trị cũ nằm trong **Mẫu cũ**.
- **9 · AIMMAGIC** dùng được với tệp có sẵn hoặc tệp nhập. Mẫu đầy đủ đổi điểm gắn thành `bone_Spine` với cha `bone_Spine1`. Bảng **Đối chiếu nguồn với AIMMAGIC** so sánh từng nhân vật với lựa chọn hiện tại.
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

Trong **Infinity Admin → Quản lý**, bật **Infinity Mix** để nghe lặp lại bài mới khoảng một phút. Nhạc Admin tắt mặc định, có thanh âm lượng riêng, tạm dừng khi chuyển sang ứng dụng khác hoặc đăng xuất. Tắt nhạc khi ngắt tai nghe. Hai ứng dụng lưu lựa chọn độc lập.

Khi cài mới, Infinity bật nhạc nền và chọn **Infinity Mix**. Cập nhật từ bản trước sẽ giữ bài và công tắc đã lưu. Nút phát trên Trang chủ và công tắc **Cài đặt → Nhạc nền** dùng chung một lựa chọn. Tắt nhạc sẽ hủy các lần phát lại đang chờ. Chọn bài hoặc nhập thành công nhạc mới sẽ bật phát ngay. Khi ngắt tai nghe, nhấn Phát để tiếp tục. Ứng dụng ghi nhớ trạng thái khi mở lại.

App tạm dừng khi xuống nền. Khi quay lại, app tiếp tục nếu đang bật nhạc và iOS cho phép phát. Có bốn bài tích hợp và một vị trí để nhập nhạc cá nhân tối đa 64 MiB. Nếu đã chọn bài không còn trong bản cài, ứng dụng chọn bài đầu danh sách. Video YouTube có thể cần chạm Phát.

Nền động Hố đen dùng một trình phát không âm thanh. Khi quay lại từ nền, video tiếp tục nếu iOS cho phép. Nếu phát bị đứng, trình phát thử nạp lại và có ảnh tĩnh dự phòng. Chế độ Giảm chuyển động của iOS dùng ảnh tĩnh. Đổi ảnh riêng hoặc tắt nền động tại **Cài đặt → Nền trong ứng dụng**.

## Kiểm tra sau khi build

- Trên hai thiết bị thử, xác minh máy mới vào xem thử, bị khóa tạo và tải, rồi xin quyền. Kiểm tra với 1 lượt tải, hết hạn, khóa 1 mẫu, khóa tab, cấm và bỏ cấm. Chỉ thử tạm dừng toàn hệ thống trên máy chủ thử.
- Kiểm tra nhạc qua chuyển tab, tắt mở, chọn bài, ngắt tai nghe, gọi điện, khóa màn hình và mở lại. Thử bật Giảm chuyển động và đổi ảnh riêng trên thiết bị thật.

- Chạy `node Checks/pose.cjs` hoặc thêm đường dẫn đến các tệp ngoài chưa nén để đối chiếu tư thế giữa Avatar và Cơ thể, xuất hai kiểu, nạp lại, đổi kích thước cổ và hoàn tác. Đặt biến môi trường `INFINITY_125_CORE` tới tệp `Resources/FormaCore.js` của bản 125 nếu cần kiểm tra khôi phục lưới cũ.

- Chạy `node Checks/reopen.cjs` để kiểm tra nạp lại Lưới, đổi tỉ lệ nhiều lần và khôi phục khung.
- Chạy `bash Checks/test-wifi.sh` bằng Swift 5.7 trở lên để kiểm tra dữ liệu IKEv2, tệp xuất, phép đo và hủy đo với phản hồi mô phỏng. Kiểm tra kết nối VPN thật cần iPhone và tài khoản hoạt động.

- Chạy `node Checks/intake.cjs` để kiểm tra nạp, đọc bảng kiểu, chỉnh tư thế, xuất và nạp lại. Có thể thêm đường dẫn tới assetindexer UnityFS tương thích chưa nén ở cuối lệnh. Kiểm tra này không ghi đè các tệp đầu vào.
- Chạy `node Checks/body.cjs` để so sánh hai đường xuất, thử ghi lưới từng nhóm xương và kiểm tra hoàn tác. Chọn lại tệp riêng rồi kiểm tra tên và mã tệp còn đúng. Nạp lại bản tích hợp để kiểm tra trạng thái chờ tệp riêng.
- Chọn nền Hố đen, chuyển tab rồi đưa app xuống nền và mở lại. Kiểm tra chuyển động, độ tối và nhạc nền.

- Chạy `node Checks/avatar.cjs` với Node.js 18 trở lên nếu muốn kiểm tra bộ xử lý 3D của hai mẫu đi kèm. Lệnh đọc trực tiếp `Resources/FormaCore.js` và không tải thư viện.
- Trên iPhone, thử chọn tệp từ iCloud, hủy, mở lại và chọn tệp khác. Kiểm tra tên nguồn, lưu bản xuất dưới tên mới rồi nạp lại bản Xương.
- Chạy `node Checks/sync.cjs` để kiểm tra đồng bộ tư thế và kích thước, hoàn tác, nạp GLB của từng nhân vật và đọc lại tệp xuất.
- Tắt nhạc trên Trang chủ rồi mở lại ứng dụng. Nhạc phải giữ trạng thái tắt. Chọn một bài khác để phát ngay và kiểm tra công tắc trong Cài đặt. Tắt nhạc trong Cài đặt rồi kiểm tra nút trên Trang chủ.
