# Infinity 10.0 · bản dựng 108

Cần iOS 16 trở lên. Mã gói là `com.tuan2319v.midnight.infinity`. Màn hình chính, Avatar, Cơ thể và Cài đặt đều dùng Infinity. Thư mục `Host/` giữ mã cũ để lưu trữ, nằm ngoài target Xcode và XcodeGen. Bất kể tùy chọn trong các bản trước, ứng dụng không còn tab, công tắc hay lối tắt sang 3105.

## Dùng đúng bản mới

Giải nén gói Full, mở `Infinity-Tools/Infinity-Builder-10.0.html` trong trình duyệt hỗ trợ JavaScript và bấm **Bắt đầu build**. Builder này đã nhúng bản dựng 108. Bạn cũng có thể nạp trực tiếp ZIP Full mới vào Builder. **Build lại từ kho** chỉ dùng mã đã có trên nhánh nên không cập nhật ứng dụng trong lần đầu. Nên dùng kho riêng vì gói có nhạc bạn cung cấp.

## Máy build

**Để chuyển một kho InfinitySource cũ sang macOS 26**, mở Builder đi kèm trong thư mục Infinity-Tools. Nhập thông tin kho và bấm **Build lại từ kho**. Builder cập nhật workflow chuẩn rồi tạo lượt chạy mới trên nhánh mặc định. Các lượt chạy trước vẫn dùng cấu hình của commit cũ, kể cả khi chọn Re-run jobs.

Mở lượt chạy mới **Infinity IPA → iOS · Release · macOS 26 · Apple Silicon → Verify macOS 26 and Apple Silicon**. Dòng Runner và mục Summary hiển thị phiên bản hệ điều hành thực tế cùng kiến trúc CPU. Workflow dừng trước khi tải mã nguồn nếu máy không chạy macOS 26 trên arm64.

Builder và hai workflow cố định **macOS 26 · Apple Silicon** bằng lệnh `runs-on: macos-26`. Cấu hình nằm trong tệp workflow, độc lập với cài đặt trình duyệt. Khi GitHub chưa cấp máy, quy trình chờ máy macOS 26 và không tự đổi sang nhóm máy khác.

Nếu kho đã có InfinitySource do Builder quản lý, chọn **Build lại từ kho** trong Builder mới để chỉ cập nhật workflow và chạy lại mã nguồn hiện có. Nếu dùng kho mới, chọn **Bắt đầu build**. Các lần chạy từ commit cũ vẫn dùng cấu hình tại commit đó.

## Nhật ký Xcode

Nếu biên dịch thất bại, mở **Actions → lần chạy mới nhất → Summary** và tìm **Xcode · Lỗi biên dịch**. Nhật ký đầy đủ của Builder nằm trong **Artifacts → Infinity-build-log**. Dùng **Bắt đầu build** trong Builder 108 để cập nhật mã nguồn từ bản cũ. Nếu Xcode báo lỗi, cuối bước biên dịch cũng sẽ hiện dòng lỗi đầu tiên khi có. **Build lại từ kho** chỉ dùng lại các tệp đang có trên GitHub.

## Nạp và bảo toàn dữ liệu

- Vào **Trang chủ → Nạp tệp → Nhập từ Tệp hoặc iCloud**. Có thể chọn đồng thời tối đa 12 tệp, 32 MiB mỗi tệp. ZIP tối đa 16 MiB và 12 MiB sau giải nén. Tối đa 64 mẫu và 64 MiB dữ liệu trong một lần xem. Tên trùng trong hai thư mục khác nhau được phân biệt bằng đường dẫn.
- Chọn assetindexer UnityFS tương thích, kể cả bản đã sửa, hoặc GLB có cấu hình Infinity hay Forma. Cũng có thể mở từ ứng dụng Tệp. Kiểm tra thông tin trước khi bấm **Nạp tệp đã chọn**. Với GLB, cấu hình áp dụng lên nguồn đang mở. Hủy và so sánh đều giữ phiên hiện tại.
- Bật **Lưu bản nhập vào Thư viện** để lưu nguyên dữ liệu của mẫu đã mở. Bản trùng tên và nội dung được dùng lại. **Thư viện → Bản nhập** là các bản nhận từ ngoài. **Đã tạo** là kết quả xuất. **Lấy lại nguồn** tạo bản sao riêng từ trước khi chỉnh trong Infinity.
- **Nạp tệp → Nạp lại bản gốc** thay các chỉnh sửa chưa lưu bằng mẫu 46.192 hoặc 46.096 byte của tệp YML đã cung cấp. Chỉ hai mẫu này có mã SHA-256 trùng danh sách gốc. Để xuất, mở **Bản gốc đã khóa** ở Trang chủ. Hãy chọn đúng phiên bản theo nguồn của bạn. Ứng dụng không suy ra nội dung nguyên bản của một phiên bản khác chỉ từ kích thước tệp.
- Bản từng ghim ở bản cũ vẫn có thể mở như bản nhập nếu còn trên máy. Các bản lưu trong ứng dụng có thể mất khi gỡ ứng dụng. Hãy xuất các tệp quan trọng ra ngoài trước.

## Chỉnh Avatar ở bản 108

1. Mở **Avatar → Nạp từ Tệp**, chọn assetindexer rồi nhấn **Nạp tệp đã chọn**. Với ZIP từ Asset Diff, chọn A hoặc B bằng đường dẫn hiển thị dưới tên. CSV là báo cáo, cần nạp tệp nhị phân để chỉnh. Bản này đọc UnityFS một CAB không nén hoặc nén LZ4/LZ4HC, với hai khung UMA hỗ trợ. Tệp nén dùng bản làm việc đã giải nén, dung lượng khi xuất có thể khác. Giữ bản nhập trong thư viện để phục hồi đúng dữ liệu ban đầu.
2. Chọn **Đầu và cổ**, **AIM Dị Tật**, **AIM Drag USP** hoặc **AIM R8**. Cả bốn có mục Đầu và cổ với vị trí, kích thước và góc cúi từ −85° đến +85°. Chọn Ngực rồi xem từ bên để kiểm tra. Các thay đổi áp dụng cho hai bộ khung. Mở **Chỉnh cơ thể cho Nam và Nữ** để đặt chiều dài, độ dày cổ, kích cỡ thân và các cột.
3. Dùng **Tạo tệp**, xem kết quả đọc lại và **Lưu vào Tệp trên iPhone**. Trong **Cơ thể → Xuất**, chọn **Giữ thông số xương** nếu cần mở lại. Bản lưới sử dụng ma trận, nên các thanh xương có thể hiển thị số cũ.
4. Tư thế áp dụng cho đầu theo mã xương và cho các điểm gắn R8 hoặc Drag đã mang tên đầu ở thân trên. Cúi dùng góc dương, ngả sau dùng góc âm. Thao tác đặt tư thế có thể hiện lại đầu đã cắt. Tóc, mắt hoặc phụ kiện thuộc tệp khác cần dữ liệu riêng. Mô hình chỉ dùng để kiểm tra tư thế, không kiểm chứng kết quả trong trò chơi.

### AIM R8

Khi chọn R8, Infinity dùng 10 giá trị Float32 cột B của Infinity-Bones.csv, đặt tên bone_Head và liên kết xương cha theo mã bone_Spine1. Mã gốc của điểm gắn vẫn giữ nguyên. Bảng gửi chỉ có Nam, nên Nữ dùng cùng thông số theo chế độ đồng bộ. Bốn thành phần xoay được giữ đúng như CSV, dù độ dài quaternion khoảng 0,686. **Theo tệp** ở đầu bảng R8 bỏ áp dụng mẫu. Nút **Theo tệp** ở mục Đầu và cổ chỉ đặt lại tư thế. Sau khi chỉnh tư thế, vị trí và xoay của điểm gắn có thể đổi theo.

### AIM Drag USP và AIM Dị Tật

Drag dùng điểm gắn ba lô, thay tên và giá trị trên hai bộ khung mà không dựng lại danh mục. Dị Tật đảo hai tên cổ và hông. Nạp bản đã đảo rồi chạy lại sẽ đảo ngược tên. Dùng bản sao ban đầu nếu cần phục hồi toàn bộ thông số.

## YouTube trong ứng dụng

Vào **Cài đặt → YouTube**, dán liên kết, chọn **Mở video** rồi nhấn phát. Khi trình phát báo đã bắt đầu, cửa sổ tự thu gọn sau khoảng 1,6 giây. Chạm biểu tượng YouTube để mở lại. Mũi tên cho phép đổi vị trí, nút đóng dừng video. Có thể tắt **Tự thu gọn YouTube khi phát**. Một số video không cho phép nhúng. iOS hoặc YouTube có thể dừng phát khi cửa sổ thu gọn.

Khi bật nhạc nền trong ứng dụng, Infinity đóng cửa sổ video. Để mở lại, dùng **Mở lại video gần nhất** trong Cài đặt. Ứng dụng chỉ nhớ video này trong phiên hiện tại.

## Nhạc nền

Vào **Trang chủ → Nhạc & video** hoặc **Cài đặt → Nhạc nền**. Bản `The Spectre` là MP3 bạn đã cung cấp, dài khoảng 64 giây. Nhạc lặp khi ở trong ứng dụng và dừng khi ra ngoài. Tắt chế độ im lặng để nghe. Có thể chỉnh âm lượng, nhập nhạc cá nhân và chọn lại bài đi kèm.

## Avatar và mô hình 3D

- Mở **Avatar → AIM Dị Tật**. Chọn **Nam** hoặc **Nữ**, nhấn **Theo tệp / Xem trước** để đối chiếu. Chọn **Tạo tệp AIM Dị Tật** rồi **Lưu tệp đã tạo**.
- Chế độ này đổi đồng thời mọi chuỗi đúng chữ hoa thường `bone_Neck` và `bone_Hips` trong toàn bộ bản sao. Infinity kiểm tra thao tác đổi tên hai chiều trước khi ghi các trục vị trí mà bạn chọn. Tệp giữ nguyên kích thước.
- Mô hình lưới được dựng riêng cho Infinity. Khi nhận diện tên cổ và hông đã đảo, mô hình dang tay. Đây là quy ước hiển thị trong ứng dụng. Tệp không chứa lệnh tạo tư thế này và chưa xác nhận kết quả trong trò chơi.
- Kéo để xoay, chụm hai ngón để thu phóng. Dùng nút căn khung khi thay đổi tỉ lệ lớn. Để xuất GLB có tư thế mới, nạp kết quả vừa tạo rồi vào Cơ thể và chọn xuất mô hình 3D. Dữ liệu xuất GLB gồm mô hình hiển thị và thông số có thể nạp lại trong Infinity.

## Dựng ứng dụng

Có thể dùng Builder 10.0 với ZIP đã nhúng sẵn. Kiểm tra kho, nhánh và tệp thay đổi trước khi xác nhận. Chỉ nhập token GitHub trực tiếp vào Builder. Builder giải nén vào InfinitySource và dùng workflow riêng. Nếu dùng kho riêng và giải nén ZIP vào gốc kho, chạy workflow **Build Infinity 10.0**. IPA xuất từ Actions chưa ký. Cần ký hợp lệ để cài.

Trên macOS, mở MidnightInfinity.xcodeproj và chọn scheme MidnightInfinity. Dự án có sẵn tài nguyên. Tệp project.yml dùng cho XcodeGen. Mã dựng mô hình nằm trong ModelSource. Nếu muốn sửa mô hình, chạy `npm install` và `npm run build` tại thư mục đó để tạo lại ba tài nguyên trong Resources. Không cần Node để mở và biên dịch dự án đã đóng gói bằng Xcode.


### Khi GitHub chưa cấp máy

Nếu Annotations báo “The job was not acquired by Runner”, GitHub chưa giao việc cho máy macOS. Hãy chờ rồi thử lại trên macOS 26. Bản xuất cho iPhone vẫn dùng arm64. GitHub quyết định thời gian xếp hàng.

1. Giải nén gói Full mới. Mở Infinity-Tools/Infinity-Builder-10.0.html trong trình duyệt có hỗ trợ chạy JavaScript. Chọn đúng kho.
2. Bấm **Build lại từ kho** để giữ nguyên InfinitySource trên nhánh mặc định. Trang kiểm tra dữ liệu do Builder quản lý. Lần đầu trang cập nhật workflow chuẩn của Builder sau khi bạn xác nhận. Trang sẽ dừng nếu gặp workflow lạ hoặc nguồn đã bị sửa thủ công. Để build mã nguồn mới trong ZIP, dùng **Bắt đầu build**.
3. Sau khi đã nâng cấp workflow, có thể vào Actions → Infinity IPA → Run workflow, chọn nhánh và giữ trống digest để dùng bản nguồn đã lưu. Nút Re-run jobs trên lần chạy cũ vẫn dùng cấu hình của lần đó. Mỗi lượt build có thể phát sinh phí.

Nếu trình duyệt không mở HTML, tệp Infinity-Tools/infinity-ipa.yml trong gói Full là bản workflow riêng cho kho có InfinitySource và .infinity-build/source-tree.txt của Builder. So sánh với .github/workflows/infinity-ipa.yml trước khi cập nhật. Nếu giải nén dự án thẳng vào gốc kho, dùng Build Infinity 10.0 có sẵn ở .github/workflows/build-infinity-100.yml.
