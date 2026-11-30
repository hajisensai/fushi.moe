---
title: "Tiện ích Mihon / Aniyomi là gì? Làm sao thêm kho và cài đặt nguồn?"
description: "Manga, video và tiểu thuyết dùng chung một hệ thống tiện ích cho nguồn trực tuyến: tiện ích Mihon cho manga, tiện ích Aniyomi cho video (đều là APK), plugin LNReader cho tiểu thuyết. Tất cả được cài trong «Duyệt → Nguồn → Tiện ích»: Fushi không tích hợp sẵn kho nào, nên trước hết hãy tự thêm URL kho (hoặc nhập APK cục bộ), rồi cài từ danh sách. Dùng được trên Windows, macOS, Linux và Android, không có trên iOS."
category: "Tiện ích mở rộng (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: vi
---

Fushi có hệ thống tiện ích tích hợp tương thích với [Mihon](https://mihon.app/), dùng chung cho cả manga và video, cùng một hệ thống riêng cho tiểu thuyết:

- **Manga**: cài APK tiện ích nguồn manga của Mihon (họ Tachiyomi);
- **Video**: cài APK tiện ích nguồn video của Aniyomi (extensions-lib 14–17); các tập được phát trong trình phát tích hợp;
- **Tiểu thuyết**: cài plugin [LNReader](https://github.com/LNReader/lnreader-plugins) để đọc trực tuyến hoặc tải các chương về giá sách dưới dạng EPUB.

Một **tiện ích** là một APK chứa một hoặc nhiều **nguồn** (bộ điều hợp cho một trang web cụ thể). Cài tiện ích xong, các nguồn của nó sẽ xuất hiện trong danh sách nguồn trực tuyến; việc tìm kiếm và lấy danh sách chương / tập do nguồn thực hiện trực tiếp với trang web. Tiện ích không do Fushi duy trì — chúng đến từ các **kho tiện ích** của cộng đồng.

**Hỗ trợ Windows, macOS, Linux và Android; bản iOS không có tính năng nguồn trực tuyến do quy định của App Store.**

## Bước 1: mở danh sách tiện ích

Thanh dưới cùng **Duyệt → Nguồn**, chuyển sang **Tiện ích** ở bên phải, rồi chọn tiểu thuyết / manga / video ở trên cùng. Thẻ «Nguồn» ở đầu thư viện manga, thư viện video và giá sách là cùng một trang.

Cả ba đều **không tích hợp sẵn kho tiện ích** (sau khi cài mới, danh sách kho trống; các kho bạn đã dùng trước khi nâng cấp được giữ lại như mục thông thường và có thể xóa). Để cài một nguồn, chạm **Kho** ở phần đầu và chọn một trong hai cách:

- **Thêm cửa hàng tiện ích**: dán URL của kho tương thích Mihon / Aniyomi (thường là liên kết kết thúc bằng `index.min.json`). «This repository returned 0 extensions» thường có nghĩa là URL trỏ tới chỉ mục theo định dạng cũ; hãy dùng URL mới mà kho cung cấp.
- **Nhập APK cục bộ**: đã có sẵn APK tiện ích của một nguồn? Hãy nhập thẳng tệp đó.

## Bước 2: cài đặt một nguồn

Danh sách tiện ích có thể lọc theo **ngôn ngữ** (đang học tiếng Nhật: lọc tiếng Nhật, thường là `ja`) và sắp xếp theo độ phổ biến (số lượt tải); mỗi tiện ích có thể mở rộng để xem các nguồn nó chứa.

- Nhấn **Cài đặt**. Tiện ích đầu tiên của một người ký sẽ hiện «Tin tưởng nhà phát hành tiện ích?» kèm SHA-256 của người ký — tiện ích chạy mã với quyền của Fushi, nên chỉ cài những nguồn bạn tin tưởng.
- Chưa chắc? Hãy **Xem trước** trước: chạy nguồn trước khi cài và cho bạn xem kết quả tìm kiếm cùng danh sách chương / tập; xem trước chỉ đọc và không ghi gì vào thư viện cho đến khi bạn chọn cài.
- Cài nhiều cái cùng lúc? Dùng **Cài hàng loạt**; khi kho có phiên bản mới hơn, dùng **Cập nhật tất cả**.

Các nguồn đã cài xuất hiện trong **Duyệt → Nguồn → Nguồn**; hãy tắt hoặc gỡ những tiện ích bạn không dùng. Các tùy chọn như chất lượng và ngôn ngữ nằm trong «Cài đặt nguồn» của từng tiện ích.

## Sau khi cài xong

- Manga: tìm → đọc trực tuyến hoặc thêm vào giá sách → nhận dạng văn bản, xem [Làm sao đọc manga trực tuyến và dùng OCR nhận dạng văn bản để tạo thẻ?](/faq/manga-online.vi)
- Video: tìm → chạm vào một tập → phát, xem [Làm sao xem anime trực tuyến qua nguồn video?](/faq/anime-online.vi)
- Tiểu thuyết: «Đọc trực tuyến» trên trang của tác phẩm, hoặc «Tải xuống» một loạt chương thành một EPUB về giá sách.

## Các tình huống thường gặp

- **Xác minh trang web**: một số trang nằm sau Cloudflare và hiện trang thử thách; chỉ cần vượt qua một lần ở bên trong, việc tải sẽ tự tiếp tục.
- **Trang cần đăng nhập**: nguồn có «Đăng nhập» — đăng nhập trên trang rồi chạm «Xong» để giữ phiên; trên máy tính bạn cũng có thể «Nhập từ trình duyệt» một phiên đã đăng nhập sẵn.
- **Không tìm thấy gì / tải thất bại**: trước hết kiểm tra xem bản thân trang web có mở được không. «Xóa dữ liệu nguồn» xóa tùy chọn và cookie của một nguồn mà không gỡ tiện ích.
- **Cập nhật tiện ích**: khi kho có phiên bản mới hơn, danh sách tiện ích sẽ đánh dấu — nhấn cập nhật (nếu bật nhắc cập nhật tiện ích manga, trung tâm cập nhật cũng sẽ báo); đổi URL kho không ảnh hưởng đến các tiện ích đã cài.
