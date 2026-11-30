---
title: "Làm sao kết nối Fushi với Anki? Cần cài gì trên PC, Android và iPhone?"
description: "Mặc định Fushi dùng chức năng ôn tập Fushi tích hợp sẵn, không cần Anki. Nếu bạn muốn tiếp tục dùng Anki: trên Windows / macOS / Linux hãy cài Anki bản máy tính cùng tiện ích AnkiConnect, trên Android cài AnkiDroid, trên iOS cài AnkiMobile, rồi bấm \"Tạo bộ thẻ Lapis\" trong Cài đặt → Tạo thẻ của Fushi. Thẻ tạo khi Anki đang đóng sẽ chờ trong Thẻ chờ; bạn cũng có thể đồng bộ thẳng tới máy chủ Anki mà không cần cài Anki."
category: "Ôn tập và tạo thẻ"
order: 57
date: 2026-11-30
lang: vi
---

Mặc định Fushi dùng [Ôn tập Fushi](/faq/srs.vi) tích hợp sẵn: thẻ bạn tạo sẽ vào thẳng các bộ thẻ của nó, không cần cài Anki và không phải kết nối gì. Bài này dành cho những ai muốn tiếp tục dùng Anki (AnkiDroid, AnkiMobile hoặc Anki bản máy tính).

## Nếu bạn muốn tiếp tục dùng Anki

Fushi gửi thẻ tới ba ứng dụng khách Anki; hãy cài đúng loại cho thiết bị của bạn:

- **Windows / macOS / Linux**: cài Anki, rồi cài tiện ích [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (khi Anki đang chạy, nút "Cài đặt AnkiConnect" trong cài đặt tạo thẻ của Fushi sẽ tải tiện ích và chuyển cho Anki — hãy xác nhận và khởi động lại khi Anki yêu cầu). Giữ Anki mở trong lúc tạo thẻ, hoặc bật "Khởi động Anki khi Fushi khởi động" trong cài đặt tạo thẻ để khỏi phải làm thủ công.
- **Android**: cài AnkiDroid.
- **iOS**: cài AnkiMobile.

Chạm "Dùng Anki thay thế…" ở bước "Cách ôn tập" của trình hướng dẫn ban đầu, hoặc đặt "Đích tạo thẻ" thành **Anki** trong **Cài đặt → Tạo thẻ**; khi đã kết nối, "Tạo bộ thẻ Lapis" sẽ thiết lập một bộ thẻ dùng loại ghi chú Lapis tích hợp chỉ bằng một lần chạm.

Từ đó, mỗi khi bạn tra một từ lúc xem phim, đọc sách hay chơi game, dấu cộng cạnh phần định nghĩa sẽ tạo một thẻ chứa câu gốc, ảnh chụp màn hình / đoạn video và âm thanh gốc.

Thẻ có đoạn video cần loại ghi chú phát được video: nếu bạn dùng mẫu riêng (Kiku và tương tự) thay vì bộ thẻ Lapis do Fushi tạo, hãy bấm "Bật / cập nhật" ở mục "Điều chỉnh phát video" trong **Cài đặt → Tạo thẻ** để điều chỉnh (sẽ sao lưu trước và có thể khôi phục mẫu gốc); các loại ghi chú chưa điều chỉnh sẽ dùng GIF + âm thanh.

## Nếu Anki đang đóng hoặc không kết nối được thì sao?

Thẻ tạo khi không kết nối được Anki sẽ không bị mất: chúng vào **Thẻ chờ** trên thiết bị và được gửi tự động ở lần tiếp theo kết nối được Anki; bạn cũng có thể bấm "Gửi tất cả" trong **Cài đặt → Tạo thẻ → Thẻ chờ**. Muốn gom một loạt thẻ rồi gửi một lượt, hãy bật "Tạo thẻ hàng loạt".

Hai cách khác để tạo thẻ trên thiết bị không có Anki:

- **Chuyển thẻ sang thiết bị khác**: sau khi ghép nối điện thoại qua [Kết nối Fushi](/faq/interconnect.vi), bật "Gửi thẻ đến máy chủ Kết nối Fushi" và thẻ sẽ vào Anki trên máy tính; khi máy tính tắt, thẻ chờ trên điện thoại và được chuyển đi ngay khi máy tính kết nối được. Với đồng bộ đám mây (Google Drive, WebDAV, v.v.), bạn có thể bật "Nhận thẻ từ thiết bị khác" trên thiết bị có Anki, và thẻ tạo ở nơi khác sẽ được chuyển tới nó qua đồng bộ.
- **Đồng bộ thẳng tới máy chủ Anki**: **Cài đặt → Tạo thẻ → Đồng bộ Anki (không cần Anki)** — bật "Đồng bộ thẻ thẳng tới Anki", nhập máy chủ đồng bộ tự lưu trữ và tài khoản, rồi bấm "Đăng nhập và tải bộ sưu tập". Để trống máy chủ nghĩa là dùng AnkiWeb — nhưng điều khoản của AnkiWeb chỉ cho phép ứng dụng chính thức đồng bộ; Fushi tự xưng danh trung thực, nên AnkiWeb có thể từ chối kết nối hoặc xử lý tài khoản của bạn. Máy chủ đồng bộ tự lưu trữ không có hạn chế này.

## Làm sao chuyển về ôn tập Fushi?

Fushi có chức năng ôn tập lặp lại ngắt quãng riêng (tab **Ôn tập**). Chọn **Ôn tập Fushi** làm "Đích tạo thẻ" trong **Cài đặt → Tạo thẻ** và thẻ sẽ vào thẳng các bộ thẻ riêng của Fushi. Chức năng này chạy trên cả năm nền tảng, nhập tệp `.apkg` / `.colpkg` của Anki và xuất `.apkg`; xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi).
