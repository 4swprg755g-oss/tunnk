# Infinity Access

Máy chủ HTTPS dùng Worker JavaScript và một cơ sở dữ liệu D1 với tên liên kết `DB`. Ứng dụng gửi mã xác thực máy ngẫu nhiên và số bản dựng trong tiêu đề HTTPS. Máy chủ băm mã này để tạo ID, ghi ID cùng tên do Admin đặt, trạng thái cấm, hạn dùng, số lượt, nhóm, phiên bản, thông báo riêng, thời điểm liên lạc gần nhất và lịch sử hoạt động. Ứng dụng không gửi tên hay số sê-ri iPhone. Chỉ khi người dùng chọn gửi bản sao cho Admin, nội dung tệp đã chọn mới được gửi và lưu cùng ID.

## Chạy kiểm thử

Dùng Node.js 22.13 trở lên. Từ thư mục `Backend`, chạy `node scripts/check.mjs`. Bài kiểm tra chạy trực tiếp mã Worker với SQLite trong bộ nhớ. Khóa thử nghiệm được tạo ngẫu nhiên mỗi lần chạy. Không tác động cơ sở dữ liệu thật.

## Nếu bạn muốn dùng máy chủ riêng khác

1. Tạo một Worker và D1 riêng. Với Wrangler, tạo D1 bằng `wrangler d1 create infinity-access`, sao chép `wrangler.toml.example` thành `wrangler.toml` và điền ID cơ sở dữ liệu.
2. Chạy `wrangler d1 migrations apply infinity-access --remote` trên cơ sở dữ liệu mới. Kiểm tra đích triển khai trước khi chấp nhận. Tạo khóa ngẫu nhiên bằng `openssl rand -hex 32`, cất trong trình quản lý mật khẩu. Dùng `wrangler secret put ADMIN_KEY` để đặt bí mật phía máy chủ. Không lưu khóa trong Git, mã Swift hoặc nhật ký.
3. Triển khai bằng `wrangler deploy`. Địa chỉ HTTPS cần cho phép ứng dụng gốc gửi yêu cầu trực tiếp. Cấu hình giới hạn tần suất và tắt ghi nhật ký các tiêu đề xác thực ở proxy nếu có. Giữ nguyên kiểm tra khóa Admin cho mọi đường dẫn quản trị. Kiểm tra `GET /health` trả về JSON và `POST /v1/admin/list` thiếu khóa trả về 401.
4. Thay hằng `url` trong cả hai tệp `InfinityUI/AccessAPI.swift` và `Admin/InfinityUI/AccessAPI.swift` bằng URL HTTPS của bạn, kết thúc bằng `/v1/`. Build lại hai ứng dụng. Chỉ đăng nhập Admin trên thiết bị tin cậy. Khi đổi khóa, đặt lại bí mật trên máy chủ rồi đăng xuất và nhập khóa mới. Không cần build lại chỉ để đổi khóa.
5. Sao lưu cơ sở dữ liệu trước khi di chuyển dịch vụ. Với cơ sở dữ liệu trống, mọi ID đều chờ cấp quyền.

## Giao thức

Mọi lệnh dưới đây dùng POST JSON, thời gian Unix tính theo giây. Ứng dụng người dùng gửi tiêu đề `X-Infinity-Device` gồm 64 ký tự hex thường. Gửi thêm tiêu đề `X-Infinity-Build` có giá trị `134`. ID trong cơ sở dữ liệu là 20 ký tự đầu, viết hoa, của SHA-256 trên chuỗi UTF-8 gồm tiền tố `Infinity-v1:` và mã máy ngẫu nhiên. Hai ứng dụng hiển thị UUIDv8 có chứa ID cũ và phần kiểm tra. Chỉ biết ID chưa đủ để dùng quyền của máy khác.

| Đường dẫn | Dữ liệu gửi | Kết quả |
| --- | --- | --- |
| `/v1/request` | `{}` | Gửi yêu cầu cho máy chưa đăng ký. Không ghi đè quyền đã có |
| `/v1/create` | `features` | Kiểm tra quyền tạo và các mục bị khóa, không trừ lượt |
| `/v1/resources` | `{}` | Chỉ trả về tên tệp cùng phiên bản của kho |
| `/v1/admin/service` | `{}` | Đọc cấu hình chung và dữ liệu đã đăng |
| `/v1/admin/publish` | `revision,paused,waiting,default_create,default_export,background,avatar,min_build,notice,update_url,files` | Ghi cấu hình và danh sách tệp cùng lúc |
| `/v1/status` | `{}` | Trạng thái và số lượt hiện tại |
| `/v1/export` | `{}` | Chỉ xuất khi `granted` bằng true. Lệnh SQL kiểm tra điều kiện và tăng số lượt trong cùng một lần ghi |
| `/v1/admin/list` | `skip,term,group,status` | Tối đa 100 thiết bị và cờ còn trang |
| `/v1/redeem` | `code` | Đổi mã một lần lấy quyền trên máy gửi |
| `/v1/admin/summary` | `{}` | Tổng số máy, nhóm, hoạt động và lượt duyệt |
| `/v1/admin/activity` | `id` | 100 sự kiện gần nhất của máy |
| `/v1/admin/message` | `id,revision,note` | Ghi chú riêng cố định của bản 132 |
| `/v1/admin/notify` | `target,revision,nonce,text` | Gửi thông báo, trả về seq và sent |
| `/v1/admin/sent` | `before` | 30 tin gần nhất trước mốc seq và số máy xác nhận |
| `/v1/admin/withdraw` | `seq` | Thu hồi, xóa nội dung trên máy chủ |
| `/v1/read` | `seq` | Xác nhận đã đọc từ thiết bị đã đăng ký |
| `/v1/admin/bulk` | `items,operation` và tham số tương ứng | Cấp, gia hạn hoặc đặt nhóm cho 1–100 máy |
| `/v1/admin/issue` | `valid,duration,quota,create` | Trả mã một lần và ID quản lý |
| `/v1/admin/codes` | `skip` | Danh sách mã chỉ hiện 6 ký tự cuối |
| `/v1/admin/revoke` | `id` | Thu hồi mã chưa dùng |
| `/v1/admin/backup` | `after` | Tối đa 100 thiết bị theo thứ tự ID tăng dần |
| `/v1/admin/restore` | `format,items` | Thêm UUID bị thiếu trong bản sao định dạng 132 |
| `/v1/admin/notify-group` | `group,size,text,nonce` | Gửi cho thành viên nhóm trong cùng giao dịch |
| `/v1/admin/upcoming` | `{}` | Tối đa 40 thiết bị có hạn gần nhất |
| `/v1/admin/trends` | `{}` | Lượt duyệt tạo và xuất trong 14 ngày và 12 tháng |
| `/v1/admin/undo` | `id,revision` | Hoàn tác lần cấp gần nhất trong 600 giây |
| `/v1/share-file` | `name,features,nonce,payload` | Người dùng tự gửi bản sao, tính một lượt xuất |
| `/v1/shared` | `{}` | Các bản sao máy gửi đang chia sẻ |
| `/v1/admin/shared` | `before` | 30 bản sao chưa hết hạn trước mốc seq |
| `/v1/admin/file` | `seq` | Đọc bản sao còn hiệu lực sau khi xác thực Admin |
| `/v1/remove-file` hoặc `/v1/admin/remove-file` | `seq` | Chủ bản sao hoặc Admin có thể gỡ |
| `/v1/admin/find` | `id` | Bản ghi hiện tại hoặc null |
| `/v1/admin/save` | `id,revision,seconds,quota,reset,mode,canCreate,locks,nickname` | Cấp hoặc sửa quyền, giữ nguyên lệnh cấm |
| `/v1/admin/rename` | `id,revision,nickname` | Chỉ sửa tên hiển thị trong Admin, tối đa 60 ký tự |
| `/v1/admin/delete` | `id,revision` | Xóa bản ghi và đưa thiết bị về chính sách mặc định |
| `/v1/admin/ban` | `id,revision,banned` | Cấm hoặc bỏ cấm một ID đã cấp quyền |

Các lệnh quản trị yêu cầu tiêu đề `X-Infinity-Admin`. Phiên bản `revision` bằng 0 khi tạo. Nếu nhận HTTP 409, tra cứu lại trước khi chỉnh. Cờ `reset` và `banned` là Boolean. Giá trị `seconds` bằng -1 giữ hạn cũ, 0 cho phép lâu dài, số dương tính từ thời điểm lưu. Giá trị `quota` bằng -1 bỏ giới hạn, 0 khóa xuất, số dương là tổng số lượt được phép. Đổi hạn mức sẽ giữ nguyên lượt đã dùng trừ khi chọn đặt về 0.


Giữ nguyên khóa và bảng của dịch vụ đang chạy. Áp dụng các migration còn thiếu theo thứ tự 0000, 0001, 0002, 0003, 0004, 0005, 0006. Bản 130 đã có hai migration đầu tiên. Bản 131 thêm cột tên, quyền mặc định, nền và bảng mẫu. Bản 132 thêm quản lý nhóm, thống kê, lịch sử, mã kích hoạt, thông báo riêng và bản dựng tối thiểu. Bản 133 thêm hai bảng hộp thư và xác nhận đọc. Bản 134 thêm 0006_admin.sql. Bản 135 thêm 0007_pro.sql. Kiểm tra /health trả về version 7.

`default_create` và `default_export` là Boolean khi ghi, 0 hoặc 1 khi đọc. Máy không có bản ghi và máy pending nhận quyền mặc định trừ khi bị cấm, dịch vụ tạm dừng hoặc chờ duyệt. Quyền tải mặc định là không giới hạn và không tạo bản ghi thiết bị. `background` nhận chuỗi trống hoặc mã màu #RRGGBB. `avatar` là đối tượng với khóa là mã mẫu dạng chuỗi. Mã 1, 12, 21 nhận một hàng bốn số. Các mã 2, 11, 14, 15, 16, 17, 20, 22, 23 nhận hai hàng mười số. Thông số được kiểm tra và làm tròn Float32. Không gửi bảng bị khóa tới ứng dụng người dùng.

Máy chưa duyệt dùng chế độ pending. Chính sách từng máy hỗ trợ full, preview và waiting. Mảng locks chứa tên chức năng bị khóa. Dùng POST `/v1/export` kèm `resource` là tên tệp và `catalogRevision` nếu tải tệp của Admin. Máy chủ chỉ trả lại nội dung tệp sau khi kiểm tra quyền và ghi nhận lượt. Danh sách thiết bị chờ có tối đa 500 mục và nhận tối đa 30 yêu cầu mới trong một phút. Khi đầy, Admin có thể duyệt bằng UUID.

## Quy tắc của bản 132

- `min_build` mặc định bằng 0. Giá trị lớn hơn 0 cần `update_url` HTTPS. Máy chủ kiểm tra số bản dựng do ứng dụng khai báo. Số này không chứng thực tính toàn vẹn của bản cài.
- `valid` là thời hạn nhập mã tính từ khi phát hành, `duration` là hạn quyền tính từ khi dùng mã. Giá trị 0 của `duration` cho quyền vô thời hạn. Cả hai đều dùng giây. Mã dùng một lần được xác nhận và cấp quyền trong cùng giao dịch. Chỉ đưa mã đầy đủ cho người nhận dự kiến.
- `items` của lệnh hàng loạt là mảng các đối tượng có `id` và `revision`. Chọn `grant` cùng `seconds,quota,create`, `extend` cùng `seconds` hoặc `group` cùng `group`. Máy chủ yêu cầu mọi bản ghi đều khớp trước khi cập nhật.
- Khi sao lưu, bắt đầu bằng `after` trống, sau đó lấy ID cuối trang cho tới khi `more` bằng false. Tránh thay đổi quyền trong lúc tải nhiều trang. Khi khôi phục, Admin gửi từng lô 50 máy. Nếu gián đoạn có thể nạp lại cùng tệp. Không ghi đè UUID có sẵn. Đây là bản sao danh sách thiết bị. Muốn chuyển toàn bộ dịch vụ cần sao lưu cơ sở dữ liệu riêng.
- Lượt tạo và lượt xuất tính theo phê duyệt, kể cả khi hủy lưu trên iOS. Mốc 45 giây dùng cho hiển thị online. Nhật ký bắt đầu từ bản 132, tối đa 100 sự kiện mỗi UUID. Tin riêng trả qua kênh kiểm tra trạng thái khi máy mở ứng dụng.

## Hộp thư 133

- Đặt `target` bằng null cho tin chung, kể cả máy mới ở màn hình chờ. Tin riêng cần ID thiết bị và revision hiện tại. Mỗi lần gửi mới có `nonce` riêng gồm 32 ký tự hex viết hoa. Giữ nguyên nonce nếu thử lại khi mất phản hồi. Mỗi đối tượng nhận giữ tối đa 10 lần gửi gần nhất tính cả lần đã thu hồi. Nếu một lần gửi đã bị loại khỏi cửa sổ lưu, máy chủ không còn đối chiếu được nonce đó.
- `/v1/status` trả về `messages` cho bản 133, gồm tin chung và tin riêng đúng ID. `/v1/read` yêu cầu mã máy và chỉ lưu lần xác nhận đầu tiên cho mỗi máy và tin. Thời gian đọc do máy chủ ghi nhận. Đây là xác nhận của người dùng trong app. Tin đọc và tin gửi không thay đổi revision quyền.
- `status` của danh sách nhận chuỗi trống, pending, online, expiring, expired hoặc banned. Bộ lọc áp dụng trước phân trang.

## Lưu ý bản 134

Gửi nhóm cần số máy khớp danh sách đã tải. Ghi nhận người nhận khi gửi, không bổ sung người mới khi thử lại. ID thiết bị dùng để phân quyền ở máy chủ. Tên nhóm quản trị không gửi tới máy người nhận. Hộp thư hiển thị tối đa 30 tin hiện tại, giữ 10 lần gửi gần nhất theo từng đối tượng.

Máy chủ dùng ngày UTC+7 và tổng hợp số lần duyệt tạo, xuất. Số liệu theo ngày không được nội suy từ tổng cũ. Lệnh hoàn tác đối chiếu revision hồ sơ và hạn 600 giây. Trạng thái cũ chỉ chứa cấu hình quyền, mức dùng và thời hạn. Các lượt xuất thêm vẫn được tính. Bản sao lưu danh sách thiết bị không chứa lịch sử hoàn tác hay tệp.

Tệp chia sẻ có payload base64 (tối đa 1 MiB sau giải mã), hạn truy cập 7 ngày và giới hạn 10 bản còn hạn mỗi máy. Việc lưu bản sao và tính lượt xuất dùng chung giao dịch D1. Một nonce dùng cho một lần gửi, giữ nguyên khi thử lại cùng tệp. Không ghi nhật ký payload. Bản sao không có URL công khai. Các lần tải danh sách Admin và gửi mới dọn bản hết hạn.

## Dịch vụ 7 và Admin 135

Chạy `CHECK_50_MIB=1 node scripts/check.mjs` trong Backend để kiểm tra cả tải lên và đọc lại 50 phần trên SQLite cục bộ. Mỗi bản chia sẻ mới dùng /v1/start-copy, /v1/segment và /v1/finish-copy. Từng phần chứa tối đa 1 MiB sau giải mã. Tổng dung lượng mỗi tệp tối đa 50 MiB, kèm chi phí lưu base64. Theo dõi hạn mức tổng của D1 khi số máy tăng. Phiên mở tệp tồn tại tối đa 20 phút. Hạn truy cập tính từ lúc hoàn tất. Tác vụ dọn dẹp chạy khi mở thư viện hoặc thao tác tệp. Hồ sơ đã xóa hết quyền khôi phục sau 30 ngày và được dọn khi đọc thùng rác. Nội dung có thể còn tồn tại trong bộ nhớ lưu trữ cho tới khi dọn dữ liệu.

Khóa quản trị ban đầu nằm trong biến bí mật ADMIN_KEY. Lệnh /v1/admin/login cấp phiên 30 ngày. Khóa cũ trong Keychain của Admin được thay bằng mã phiên khi nâng cấp thành công. Cơ sở dữ liệu lưu giá trị băm của phiên và khóa mới sau khi đổi. Khi bật xác thực hai bước, cần dùng mã sáu số cùng khóa để cấp phiên mới. Khóa trực tiếp không còn dùng được với các thao tác quản trị khác. Giữ bí mật mã thiết lập TOTP và bảo vệ cả bản sao D1 vì có chứa dữ liệu thiết lập này. Trên máy chủ riêng, chỉ người quản lý hạ tầng được phép đọc D1.

Giao diện dùng /v1/admin/studio và /v1/admin/design với revision độc lập. Dữ liệu thiết bị bổ sung gồm thẻ, ghi chú riêng, giờ, đánh dấu Beta và ghim. Các sổ trong /v1/admin/entries tách biệt với /v1/community. API cộng đồng chỉ hiển thị bảng tin, khảo sát hợp lệ và yêu cầu hỗ trợ của chính máy đó. Phiên bản 135 tổng hợp thống kê tùy chọn riêng với bộ đếm lượt tạo và xuất vốn có.

## Dịch vụ 8 và Admin 136

Chạy `drizzle/0008_file_policy.sql` sau các migration 0000–0007 khi tự triển khai. Mặc định giữ mọi quyền đã cấp. Kiểm thử trong cơ sở dữ liệu tạm bằng `node scripts/check.mjs`.

- `download_limit` nhận −1 để theo thiết bị, 0 để khóa và 1–1.000.000 để đặt trần. Mỗi máy có quyền riêng dùng số lượt `used` trong đợt cấp quyền hiện tại. Máy chưa có quyền riêng dùng bộ đếm theo ID trong `inherited_exports` khi bật giới hạn. Thay đổi mức trần không đặt lại bộ đếm. Khi hai yêu cầu cùng tranh lượt cuối, chỉ một yêu cầu được duyệt.
- `create_locked` khóa tạo tệp. `catalog_locked` khóa kho. `locked_files` chứa tên các tệp không được hiển thị hoặc tải. Danh sách khóa chỉ trả cho Admin. Khi sửa tên qua Admin 136, trạng thái khóa đi theo tên mới.
- `maintenance_theme` cho chọn `stars` hoặc `color`. `magic_layout` nhận 135 hoặc 136. Máy cũ không nhận bảng AIMMAGIC định dạng 136. Cấu hình cũ vẫn giữ định dạng 135.
