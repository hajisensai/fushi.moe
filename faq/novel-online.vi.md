---
title: "Làm thế nào để đọc web novel trực tuyến trong Fushi bằng plugin LNReader và tải về dạng EPUB vào giá sách?"
description: "Fushi hỗ trợ plugin tiểu thuyết của LNReader: tự thêm kho plugin, cài các nguồn tiểu thuyết, rồi tìm kiếm và đọc web novel trực tuyến với tra từ bằng cách chạm và tạo thẻ; hoặc tải một khoảng chương về dạng EPUB có mục lục và hình minh họa để đọc ngoại tuyến từ giá sách. Có trên Windows, macOS, Android và Linux; iOS không có tính năng này."
category: "Giá sách"
order: 64
date: 2026-11-30
lang: vi
---

Bạn muốn luyện đọc với web novel tiếng Nhật mà không phải sao chép trang web bằng tay? Fushi có sẵn môi trường chạy cho plugin [LNReader](https://github.com/LNReader/lnreader-plugins): mỗi plugin tương ứng với một trang web tiểu thuyết, và sau khi cài đặt, bạn có thể tìm kiếm, duyệt danh sách chương và đọc trực tuyến ngay trong Fushi. Khi đọc, bạn **chạm vào từ để tra và chạm vào dấu cộng để tạo thẻ** giống như với một EPUB thông thường, còn vị trí đọc và thống kê vẫn được ghi lại như bình thường. Để đọc ngoại tuyến, hãy tải một khoảng chương về thành một EPUB trong giá sách.

## Trước tiên, hãy kiểm tra nền tảng của bạn

- **Windows, macOS, Android**: có hỗ trợ.
- **Linux**: có hỗ trợ; plugin chạy trên WPE WebKit (đi kèm trong Flatpak; bản tar.gz dùng WPE đã cài trên hệ thống của bạn, và nếu thiếu thành phần đó, trang nguồn tiểu thuyết sẽ cho biết thiếu gì và cần cài gì).
- **iOS**: **không có**. Theo quy định kiểm duyệt của App Store, bản iOS không có bất kỳ nguồn trực tuyến nào (không có nguồn manga, video hay tiểu thuyết); giá sách, đọc sách trong máy, tra từ và tạo thẻ không bị ảnh hưởng. Để đọc web novel trên iOS, hãy tải về dạng EPUB trên máy tính rồi nhập vào, hoặc đọc từ máy tính qua [Fushi Interconnect](/faq/interconnect.vi).

## Bước 1: thêm kho plugin (Fushi không kèm sẵn kho nào)

Plugin LNReader là các tập lệnh của bên thứ ba lấy nội dung từ các trang web; Fushi không duy trì chúng. **Fushi không kèm sẵn bất kỳ kho plugin tiểu thuyết nào**: lần đầu mở, danh sách trống và bạn cần tự thêm một kho mà bạn tin tưởng.

1. Mở **Duyệt → Tiện ích** ở thanh dưới và chọn **Tiểu thuyết** làm loại nội dung ở phía trên. Tab con “Tiện ích” của Giá sách cũng là trang này.
2. Chạm **Kho** ở đầu trang, rồi chạm **Thêm cửa hàng tiện ích**.
3. Dán URL chỉ mục của kho. Chỉ mục của một kho LNReader là tệp JSON (thường có tên `plugins.min.json`) do tác giả kho cung cấp; nếu địa chỉ sai hoặc nội dung không phải chỉ mục plugin LNReader, bạn sẽ nhận được lỗi và không có gì được thêm. Trước khi thêm, Fushi sẽ cảnh báo “chỉ thêm những kho bạn tin tưởng” — plugin là tập lệnh chạy trên thiết bị của bạn và truy cập các trang web thay mặt bạn, vì vậy đừng thêm kho không rõ nguồn gốc.

Sau này, hãy chạm **Làm mới cửa hàng** khi kho có bản cập nhật; nếu địa chỉ của kho thay đổi, dùng **Sửa địa chỉ kho**; khi không cần nữa, chọn **Xóa cửa hàng tiện ích mở rộng**.

Lưu ý cho người dùng lâu năm: các phiên bản trước có sẵn kho LNReader chính thức. Nếu bạn từng cài plugin từ đó, sau khi nâng cấp nó được giữ lại như một mục kho bình thường mà bạn có thể xóa như bất kỳ kho nào tự thêm; nếu bạn chưa từng dùng, nó sẽ không còn xuất hiện.

Không thấy Duyệt ở thanh dưới? “Duyệt” là một mô-đun tính năng có thể bật tắt; hãy bật trong **Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng**. Các tab con “Nguồn” và “Tiện ích” trên trang Giá sách không phụ thuộc vào công tắc này.

## Bước 2: cài các nguồn tiểu thuyết

Sau khi thêm kho, danh sách tiện ích sẽ hiển thị các plugin mà kho cung cấp. Bạn có thể lọc theo **Ngôn ngữ** (chọn tiếng Nhật nếu bạn đang học tiếng Nhật) và tìm theo tên plugin.

- Chạm **Cài đặt** để cài một plugin, hoặc **Cài hàng loạt** để cài nhiều plugin cùng lúc;
- Khi kho có phiên bản mới hơn, chạm **Cập nhật** hoặc **Cập nhật tất cả**.

Các plugin đã cài xuất hiện trong **Duyệt → Nguồn** (chọn “Tiểu thuyết”) và ở tab con “Nguồn” của Giá sách. Hãy ghim những plugin bạn hay dùng bằng **Ghim lên đầu**; nếu một plugin lưu dữ liệu như mã đăng nhập và bạn muốn xóa chúng, dùng **Xóa dữ liệu nguồn** (bản thân plugin vẫn được giữ lại).

## Bước 3: tìm kiếm và đọc trực tuyến

Mở một nguồn:

- **Phổ biến / Mới nhất** để duyệt bảng xếp hạng của trang, còn **Tìm tiểu thuyết** ở phía trên giúp tìm tác phẩm theo từ khóa; nếu plugin hỗ trợ còn có **Bộ lọc** (thể loại, trạng thái, v.v.).
- Chạm vào một tác phẩm để mở trang chi tiết: ảnh bìa, tác giả, trạng thái (Đang tiến hành, Hoàn thành, Tạm ngưng…), tóm tắt và đầy đủ danh sách **Chương**.

Chạm **Đọc trực tuyến** để mở trong trình đọc của Fushi. Lần đầu mở một tác phẩm trực tuyến, Fushi tạo sách trong giá sách của bạn cùng mục lục và ảnh bìa, và chỉ lấy nội dung của một chương từ trang web khi bạn đọc đến chương đó, nên không phải chờ cả cuốn. Các chương đã đọc được lưu đệm; nếu bạn đang ngoại tuyến và mở một chương chưa được tải, bạn sẽ thấy “Chương này chưa được tải” — hãy mở lại chương khi có mạng trở lại.

Một cuốn sách đọc trực tuyến chỉ là một cuốn sách bình thường trong giá sách: các chế độ phân trang / cuộn / visual novel, văn bản dọc và ngang, phông chữ và cỡ chữ đều hoạt động (xem [Nên dùng chế độ đọc nào?](/faq/reader-modes.vi) và [Cài đặt kiểu chữ](/faq/reader-typography.vi)), còn tra từ, tạo thẻ và thống kê đọc hoàn toàn giống với EPUB thông thường — xem [Làm thế nào để đọc light novel EPUB trong Fushi?](/faq/epub-reader.vi).

Để theo dõi một tác phẩm lâu dài, chạm **Thêm vào giá sách** trên trang chi tiết; với những tác phẩm đã có trong giá sách, nút chính sẽ đổi thành **Đọc tiếp**. Không muốn giữ nữa? Chạm **Xóa khỏi kệ sách** — thao tác này cũng xóa các chương đã lưu đệm và tiến độ đọc của bạn.

## Bước 4: tải một khoảng chương về dạng EPUB

Đọc trực tuyến phụ thuộc vào trang web. Để hoàn toàn ngoại tuyến hoặc đọc trên thiết bị khác, hãy tải về:

1. Chạm **Tải xuống** trên trang chi tiết để mở hộp thoại **Tải chương**;
2. Kéo thanh trượt khoảng để chọn chương đầu và chương cuối; hộp thoại hiển thị “Chương X–Y (N) sẽ được lưu vào giá sách của bạn thành một EPUB”; để tải toàn bộ tác phẩm, chạm **Tất cả chương**;
3. Chạm **Tải xuống**; tiến trình cho biết chương nào đang được lấy, sau đó là “Đang tạo EPUB…”; khi xong, bạn sẽ được thông báo là đã thêm vào giá sách.

Bạn cũng có thể chạm “Tải từ chương này” bên cạnh một chương trong danh sách để bắt đầu khoảng tải ngay tại đó.

Kết quả là một EPUB chuẩn: **tiêu đề mỗi chương được đưa vào mục lục**, còn ảnh bìa và hình minh họa trong chương được đóng gói kèm. Từ đó nó hoàn toàn giống một cuốn sách bạn tự nhập — không còn phụ thuộc vào trang web, và bạn thậm chí có thể ghép với sách nói. Nếu một chương bị lỗi giữa chừng khi tải, bạn sẽ được cho biết là chương nào để tải lại từ đó; hủy giữa chừng không để lại nửa cuốn sách.

## Các tình huống thường gặp

- **Yêu cầu xác minh trang web**: trang web dùng bước xác minh người thật như Cloudflare và các yêu cầu của plugin bị chặn. Chạm nút “Xác minh trang web” xuất hiện và vượt qua bước xác minh trong trang vừa mở; các yêu cầu sau đó tự động mang theo kết quả. Fushi không bao giờ tự bật các trang xác minh ở chế độ nền — chỉ khi bạn chạm nút.
- **Trang web cần đăng nhập**: chạm **Đăng nhập** trong menu “⋯” của danh sách nguồn hoặc menu của trang tác phẩm và đăng nhập trên trang vừa mở; các yêu cầu sau của plugin tự động mang theo thông tin đăng nhập của bạn. Trên máy tính, bạn cũng có thể dùng “Nhập từ trình duyệt” để đưa phiên từ trình duyệt hệ thống sang qua tiện ích trình duyệt của Fushi.
- **Trang Nguồn báo chưa có nguồn tiểu thuyết nào**: chưa cài plugin nào; hãy cài một plugin trước trong “Tiện ích”.
- **Danh sách tiện ích trống**: chưa thêm kho nào — xem bước 1.
- **Không tìm thấy gì / chương không tải được**: thường là trang web đã thay đổi mà plugin chưa theo kịp; hãy chờ kho cập nhật plugin rồi chạm “Cập nhật”. Bạn cũng có thể dùng “Mở trên trang web” trong menu trang chi tiết để kiểm tra xem chính trang web có hoạt động không.
- **Bản quyền**: plugin chỉ giúp bạn truy cập các trang web; nội dung đến từ các trang nguồn. Hãy tuân thủ điều khoản sử dụng của từng trang và ưu tiên các nền tảng nơi tác giả tự đăng tác phẩm của mình.

Manga và video cũng có các tiện ích nguồn trực tuyến tương tự; về cách chúng hoạt động, xem [Tiện ích Mihon / Aniyomi là gì?](/faq/mihon.vi). Chưa cài Fushi? Hãy chọn nền tảng của bạn trên [trang tải xuống](/vi/download).
