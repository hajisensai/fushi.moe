---
title: "Fushi có đồng bộ được những gì tôi xem và đọc lên AniList, MangaBaka và Bangumi không? Bật theo dõi nội dung thế nào và dữ liệu nào được tải lên?"
description: "Có. «Theo dõi nội dung» là một mô-đun tùy chọn được thêm vào Fushi 3.4 và mặc định đang tắt. Hãy bật nó tại Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng, rồi đăng nhập Bangumi, AniList hoặc MangaBaka tại Cài đặt → Theo dõi nội dung. Từ đó, các tập bạn xem và các chương / tập manga, tiểu thuyết bạn đọc trong Fushi sẽ tự động được gửi lên danh sách của bạn trên các trang đó. Thiết bị của bạn kết nối trực tiếp với các trang, thông tin đăng nhập được lưu mã hóa trên thiết bị, và các tác phẩm đặt ở chế độ riêng tư sẽ không bao giờ được tải lên. Cả ba trang đều hoạt động trên Windows, macOS, Linux và Android; trên iOS chỉ có Bangumi."
category: "Cài đặt và thiết lập"
order: 57.95
date: 2026-11-30
lang: vi
---

Có. Nếu bạn theo dõi anime đã xem và sách đã đọc trên Bangumi, AniList hoặc MangaBaka, mô-đun **Theo dõi nội dung** được thêm trong bản 3.4 có thể cập nhật các danh sách đó giúp bạn. Xem xong một tập, đọc xong một chương hoặc một tập sách trong Fushi, tiến độ sẽ tự động được gửi lên danh sách của bạn trên các trang đó, bạn không cần cập nhật thủ công.

Đây là **mô-đun tùy chọn và mặc định đang tắt**. Khi còn tắt, không có gì được gửi tới bất kỳ trang nào trong số này.

## Những trang nào và ghi lại gì

| Trang | Có thể theo dõi | Loại bật sẵn theo mặc định | Đăng nhập |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, tiểu thuyết, trò chơi | Tất cả | Token truy cập cá nhân |
| **AniList** | Anime, manga, light novel | Anime | Đăng ký client API AniList của riêng bạn một lần, rồi dán token từ trang cấp quyền |
| **MangaBaka** | Manga, tiểu thuyết | Manga, tiểu thuyết | Token truy cập cá nhân |

Tại «Trang theo từng loại media», bạn chọn cho từng loại media những trang đã đăng nhập nào sẽ nhận tiến độ của bạn. Ví dụ, anime có thể chỉ gửi tới AniList, còn manga gửi tới cả Bangumi và MangaBaka.

Thứ được gửi là **bạn đã đến đâu**: số tập với anime, số chương hoặc tập sách với manga và tiểu thuyết, cùng trạng thái trong danh sách (đang xem, đã hoàn thành, v.v.). Fushi luôn tuân theo một vài quy tắc:

- **Tiến độ không bao giờ bị giảm**: nếu một trang đã hiển thị tiến độ nhiều hơn Fushi, nó sẽ không bị hạ xuống.
- **Thận trọng với «đã hoàn thành»**: một mục chỉ được đánh dấu hoàn thành khi bạn đã xem / đọc xong trong Fushi và đã đạt tổng số tập hoặc số tập sách của trang. Các mục đã được đánh dấu hoàn thành hoặc đang xem lại trên trang sẽ giữ nguyên trạng thái.

## Cách bật

1. Vào **Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng** và bật «Theo dõi nội dung».
2. Trong **Cài đặt → Theo dõi nội dung** (nhóm «Kết nối»), hãy đăng nhập:
   - **Bangumi**: đi theo liên kết tới bgm.tv, tạo token truy cập cá nhân có quyền ghi rồi dán vào.
   - **AniList**: AniList chỉ cấp token cho các client API đã đăng ký, và Fushi không kèm client riêng. Lần đầu, hãy đăng ký một client trên AniList (tên tùy ý, URL chuyển hướng là `https://anilist.co/api/v2/oauth/pin`) rồi nhập client ID của nó vào Fushi. Sau đó Fushi mở trang cấp quyền của AniList; hãy chấp thuận và dán lại token mà trang hiển thị. Client ID được ghi nhớ, nên lần đăng nhập lại sau này chỉ cần token mới.
   - **MangaBaka**: đăng nhập mangabaka.org, mở Settings › API and apps, tạo token truy cập cá nhân (bắt đầu bằng `mb-` và chỉ hiển thị một lần) rồi dán vào.
3. Sau đó cứ xem và đọc như bình thường.

Bangumi hiển thị là «Tích hợp sẵn trong Fushi: có thể tắt nhưng không thể xóa». AniList và MangaBaka hiển thị là «Đi kèm Fushi: có thể tắt hoặc xóa», nên hãy chọn «Xóa» nếu không cần và «Thêm lại» nếu sau này đổi ý. Sau khi được cài nhưng trước khi đăng nhập, chúng hiển thị «Chỉ dùng sau khi bạn đăng nhập» và trong thời gian đó không có gì được gửi.

## Ghép tác phẩm của bạn với mục trên các trang

Fushi cần biết mục nào trên trang tương ứng với anime bạn đang xem hoặc cuốn sách bạn đang đọc trước khi gửi bất cứ thứ gì.

- **Liên kết tự động**: khi một tác phẩm đã được [quét thông tin](/faq/scraping.vi) và có ID cơ sở dữ liệu anime, hoặc tiêu đề đủ rõ ràng, Fushi sẽ liên kết nó trong lúc bạn xem hoặc đọc và hiện một thông báo để bạn «Xem lại» hoặc hoàn tác. Không có gì được gửi cho đến khi thông báo đó đóng. Khi bạn liên kết thủ công, nhấp vào một kết quả tìm kiếm sẽ tạo liên kết, và cũng vậy, không có gì được gửi khi bạn vẫn còn có thể hoàn tác.
- **Các tác phẩm không khớp** hiện ở «Cần chú ý» tại **Cài đặt → Theo dõi nội dung → «Trang theo dõi»**, mỗi mục kèm lý do («Không có thông tin quét để đối chiếu», «Có vài kết quả có thể khớp», «Lần gửi trước thất bại», v.v.). Mở một mục để tìm theo tiêu đề, ID hoặc liên kết và liên kết thủ công.
- **Sách và manga**: menu của thẻ sách có «Theo dõi», cho xem hoặc đổi mục mà một tập đang liên kết tới và nó được tính là số tập nào. Trang của một bộ manga giữ liên kết cho cả bộ, nên các tập bạn thêm sau cũng được tính.
- **Bộ sưu tập có nhiều mùa**: các trang theo dõi liệt kê mỗi mùa thành một mục riêng, vì vậy hãy tách bộ sưu tập theo mùa trong trang của nó trước rồi liên kết từng mùa.

Để loại một tác phẩm ra, hãy dùng «Không theo dõi» (hoặc «Không theo dõi series»). Nó được chuyển sang «Đã bỏ qua» và sẽ không bao giờ được gửi hay liên kết tự động nữa.

Trang theo dõi có bốn tab: **Cần chú ý**, **Đã liên kết**, **Hoạt động** (500 lần cập nhật gần nhất đã gửi, mới nhất ở trên) và **Đã bỏ qua**. Các cập nhật thất bại vẫn nằm trong hàng đợi và được gửi lại khi có kết nối trở lại hoặc khi bạn đăng nhập lại. Bạn cũng có thể nhấn «Đồng bộ ngay».

## Quyền riêng tư: dữ liệu đi đâu

- **Chỉ tới các trang bạn đã đăng nhập**: thiết bị của bạn gửi yêu cầu thẳng tới API của Bangumi / AniList / MangaBaka, và không có gì đi qua máy chủ của Fushi (Fushi không có máy chủ riêng). Các plugin AniList và MangaBaka chạy trong một sandbox trên thiết bị của bạn và chỉ truy cập được các tên miền mà chúng khai báo, được liệt kê khi cài đặt.
- **Thông tin đăng nhập ở lại trên thiết bị**, được lưu mã hóa, và bị xóa khi bạn gỡ plugin hoặc đăng xuất.
- **Chỉ tiến độ và trạng thái được gửi**: mục nào, bạn đã đến tập / chương / quyển nào và trạng thái danh sách. Ghi chú, các lần tra từ và thẻ của bạn không bao giờ được gửi.
- **Tác phẩm riêng tư không bao giờ được tải lên**: tiến độ của các tác phẩm bạn đặt là **Riêng tư** trong «Quyền riêng tư» của tác phẩm hoặc bộ sưu tập sẽ không được gửi tới các trang này, và các tác phẩm đó cũng không được dùng để tìm kiếm ghép mục.
- **Dừng bất cứ lúc nào**: khi mô-đun «Theo dõi nội dung» tắt, không có gì được ghi lại hay gửi đi. Các liên kết, cập nhật trong hàng đợi và thông tin đăng nhập của bạn vẫn được giữ, nên bật lại sẽ tiếp tục từ chỗ cũ. Khi bạn hủy liên kết một tác phẩm hoặc gỡ một plugin, **tiến độ đã gửi vẫn ở lại trên trang**; hãy tự xóa ở đó nếu bạn muốn xóa.

Để biết Fushi còn lưu gì khác trên thiết bị của bạn và liệu có gì được tải lên không, xem [dữ liệu của tôi được lưu ở đâu?](/faq/data.vi).

## Khác biệt giữa các nền tảng

- **Windows, macOS, Linux, Android**: cả ba trang đều hoạt động, và «Cài từ tệp» thêm các plugin theo dõi của bên thứ ba cho các trang khác (chỉ cài plugin từ người bạn tin tưởng).
- **iOS**: quy định của App Store không cho phép chạy plugin, nên ở đó chỉ có Bangumi tích hợp sẵn (nhập token truy cập và nhấn «Kết nối và xác minh»). Trên iOS không có AniList, không có MangaBaka và không cài được plugin; xem [giới hạn trên iOS](/faq/ios-limits.vi) để biết lý do.
