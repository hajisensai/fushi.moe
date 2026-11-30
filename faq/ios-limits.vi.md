---
title: "Cài Fushi trên iOS thế nào? Vì sao iPhone không có Khám phá và nguồn trực tuyến?"
description: "Fushi cho iPhone / iPad được cài qua TestFlight và cần iOS 15.1 trở lên. Theo quy định duyệt của App Store, bản iOS không có mô-đun Duyệt: không có trang Khám phá, không có nguồn manga / video / tiểu thuyết trực tuyến và không có trung tâm tải xuống. Light novel, manga và anime nhập cục bộ vẫn dùng bình thường, còn tra từ và tạo thẻ, ôn tập Fushi, máy chủ media và kết nối liên thiết bị đều có đủ; trang Trò chơi là một ứng dụng khách phát trực tuyến."
category: "Cài đặt và thiết lập"
order: 41.4
date: 2026-11-30
lang: vi
---

Fushi trên iPhone và iPad được cài qua **TestFlight** và cần **iOS 15.1 trở lên**. Giao diện, trình đọc và trình phát giống hệt các nền tảng khác, nhưng quy định của App Store loại bỏ một vài nhóm tính năng. Dưới đây: trước hết là cách cài, sau đó là những gì còn thiếu, lý do và cách khắc phục.

## Cài trên iPhone / iPad thế nào?

1. Cài ứng dụng **TestFlight** của Apple từ App Store.
2. Trên iPhone / iPad, mở liên kết mời TestFlight công khai của Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (dòng iOS trên [trang tải xuống](/vi/download) cũng ghi "Cài qua TestFlight").
3. Trong TestFlight, nhấn "Chấp nhận" → "Cài đặt"; sau đó Fushi sẽ xuất hiện trên màn hình chính.
4. Lần mở đầu tiên sẽ hiện trình hướng dẫn làm quen: chọn ngôn ngữ và giao diện, chọn tính năng, cài gói đề xuất và chọn "Cách ôn tập". Mặc định là **Ôn tập Fushi**, cũng được tích hợp sẵn trên iOS, và các thẻ bạn tạo sẽ vào thẳng phần ôn tập; xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi)
   - **Nếu bạn muốn tiếp tục dùng Anki**: ở bước đó, nhấn "Dùng Anki thay thế…"; trên iOS, việc này sẽ kết nối với AnkiMobile; xem [Kết nối Anki thế nào?](/faq/anki.vi)

**Cập nhật**: các phiên bản mới được phát qua TestFlight, thường chậm hơn các nền tảng khác vài ngày (vì phải qua bước xử lý của Apple trước). Trong Fushi, vào **Cài đặt → Hệ thống và giới thiệu** rồi nhấn "Kiểm tra cập nhật"; nếu có phiên bản mới, sẽ hiện nút "Mở TestFlight" đưa bạn tới đó để cập nhật. iOS không cho phép cài đặt từ bên trong ứng dụng, nên không có công tắc "Tự động cài đặt bản cập nhật".

GitHub Releases cũng có tệp `fushi-<version>-ios.ipa`. Gói này **chưa được ký** và chỉ dành cho những người tự ký rồi cài ngoài (sideload); mọi người khác nên dùng TestFlight. Bản cài sideload có cùng tính năng với bản TestFlight — các hạn chế bên dưới cũng áp dụng cho nó.

## iOS thiếu những tính năng nào?

Bản iOS không có mô-đun **Duyệt**. Cụ thể, trên iPhone / iPad không dùng được bất cứ mục nào sau đây:

| Còn thiếu | Trên các nền tảng khác là gì |
|---|---|
| **Khám phá** | Tab "Khám phá" của mô-đun Duyệt, cùng tab con "Khám phá" ở từng trang thư viện (sách, manga, video, trò chơi); các nguồn khám phá bên ngoài tích hợp sẵn và các trình lập chỉ mục tài nguyên video (các máy chủ mà bạn tự nhập địa chỉ — OPDS, AList / OpenList, Kavita, Audiobookshelf — không bị ảnh hưởng, vẫn có thể duyệt, đọc và tải về thiết bị) |
| **Nguồn manga trực tuyến** | Tiện ích mở rộng Mihon và tải tập từ mokuro.moe; xem [Đọc manga trực tuyến và OCR văn bản để tạo thẻ thế nào?](/faq/manga-online.vi) |
| **Nguồn video trực tuyến** | Tiện ích mở rộng Aniyomi; xem [Xem anime qua nguồn video thế nào?](/faq/anime-online.vi) |
| **Nguồn tiểu thuyết trực tuyến** | Plugin LNReader |
| **Trung tâm tải xuống** | Hàng đợi tải xuống BitTorrent / magnet / liên kết trực tiếp, kể cả qBittorrent bên ngoài |
| **Nguồn nhạc trực tuyến** | Các nguồn dạng plugin trong mô-đun nhạc kết nối với nền tảng nhạc bên thứ ba, và nguồn YouTube tích hợp sẵn (thư viện cục bộ và máy chủ Jellyfin / Subsonic của riêng bạn vẫn dùng bình thường) |
| **Giải mã AACS cho Blu-ray** | Đĩa Blu-ray được mã hóa không thể phát trực tiếp (bản sao đã giải mã và đĩa không mã hóa vẫn phát bình thường) |

"Tải xuống bằng AI" nằm trên trang Khám phá cũng không còn; xem [Tải xuống bằng AI là gì?](/faq/ai-download.vi)

## Vì sao thiếu? Không phải vì iOS không làm được

Không tính năng nào trong số này là bất khả thi về mặt kỹ thuật — cùng một đoạn mã vẫn chạy trên Android, Windows và macOS. Lý do là **nguyên tắc duyệt của App Store không cho phép** những loại tính năng này: chỉ mục nội dung bên thứ ba và nguồn torrent tích hợp sẵn, các trình chủ nguồn nội dung nạp kho tiện ích mở rộng bên thứ ba tùy ý khi chạy (tiện ích Mihon / Aniyomi, plugin LNReader — bản thân plugin là mã của bên thứ ba), trình tải BitTorrent / magnet đa dụng và việc gỡ bảo vệ chống sao chép của đĩa đều khiến ứng dụng bị từ chối.

Vì vậy Fushi loại khỏi bản iOS đúng những khả năng này và không gì khác; bốn nền tảng còn lại không phát hành qua cửa hàng nên hoàn toàn không bị ảnh hưởng. Yếu tố quyết định là "đây có phải iOS không?", chứ không phải bạn cài qua TestFlight hay sideload.

## iOS vẫn giữ lại những gì?

Ngoài bảng trên, mọi thứ hoạt động như trên các nền tảng khác:

- **Nhập cục bộ, đọc và phát**: có thể nhập light novel EPUB, manga, video và anime cục bộ, cùng sách nói; trình đọc, trình phát video, chạm để tra từ và phụ đề song ngữ đều có đủ.
- **Nhập từ ứng dụng Tệp** (từ bản 3.4.0): trong ứng dụng Tệp, đặt tệp vào thư mục Sách / Manga / Video dưới Trên iPhone (hoặc iPad) › Fushi, rồi quay lại Fushi, nhấn "Nhập từ ứng dụng Tệp" ở trang nhập để nhập hàng loạt; các tệp được chép vào cấp cao nhất của thư mục Fushi bằng Chia sẻ tệp iTunes trên máy tính sẽ được nhập sau khi Fushi hỏi bạn.
- **Từ điển và tạo thẻ**: nhập từ điển, gói đề xuất, cửa sổ tra từ và thẻ một chạm (kèm câu, ảnh chụp màn hình và âm thanh gốc); xem [Đã cài xong — làm sao tạo thẻ khi xem anime?](/faq/first-card.vi)
- **Ôn tập Fushi**: cách ôn tập mặc định; chức năng lặp lại ngắt quãng tích hợp sẵn cũng chạy trên iOS và các thẻ bạn tạo vào thẳng phần ôn tập; xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi). Nếu bạn muốn tiếp tục dùng Anki, hãy chuyển "Đích tạo thẻ" sang Anki trong **Cài đặt → Tạo thẻ** và tạo thẻ vào AnkiMobile.
- **Máy chủ media**: kết nối, duyệt và phát từ Jellyfin / Emby / Plex như bình thường; xem [Jellyfin, Emby và Plex là gì?](/faq/media-servers.vi)
- **Kết nối liên thiết bị của Fushi**: ghép đôi với máy tính hoặc [máy chủ Fushi](/faq/server.vi) để duyệt thư viện media của nó, phát trực tuyến từ đó và đồng bộ tiến độ cũng như bản sao lưu.
- **Trang Trò chơi là ứng dụng khách phát trực tuyến**: việc bắt văn bản / giọng nói của Galgame chỉ có trên Windows; trên iPhone / iPad, trang "Trò chơi" liệt kê thư viện game của các máy Windows đã ghép đôi, cho phép khởi chạy game từ xa và phát trực tuyến game đó cho bạn, còn thẻ được tạo trên máy tính.

## Vậy xem nội dung trực tuyến trên iPhone thế nào?

Cách mượt nhất là để thiết bị khác làm "nguồn" còn iPhone chỉ việc xem:

1. Dùng các nguồn trực tuyến hoặc tính năng tải xuống của Fushi trên máy tính Windows / Mac để đưa sách, manga và anime vào thư viện cục bộ; nếu bạn có NAS, [máy chủ Fushi](/faq/server.vi) trên đó cũng có thể tải và nhập giúp bạn.
2. Biến máy tính hoặc máy chủ đó thành host, rồi ghép đôi iPhone với nó qua [kết nối liên thiết bị của Fushi](/faq/interconnect.vi) (iPhone là máy khách); sau đó duyệt thư viện, phát trực tuyến và đồng bộ tiến độ ngay trên iPhone.
3. Hoặc đưa nội dung vào Jellyfin / Emby / Plex của riêng bạn và xem trên iPhone như một máy chủ media.

Như vậy mọi thứ trên iPhone đều là "thư viện của chính bạn", nằm ngoài phạm vi các quy định duyệt hạn chế, còn tra từ và tạo thẻ hoạt động hoàn toàn như nhau. Để xem tổng quan mọi nền tảng, hãy đọc [Hỗ trợ những nền tảng nào?](/faq/platforms.vi); về cách cài trên các nền tảng khác, xem [Cài Fushi trên Android thế nào?](/faq/android-install.vi) và [Cài Fushi trên macOS thế nào?](/faq/macos-install.vi)
