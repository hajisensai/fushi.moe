---
title: "Cài Fushi trên Android như thế nào? Nên chọn APK kiến trúc nào?"
description: "Trên Android, hãy tải APK Android (arm64) — dùng được cho gần như mọi điện thoại — trên Android 8.0 trở lên. Thiết bị 32 bit cũ dùng arm32, trình giả lập và máy tính bảng x86 dùng x86_64, còn kênh gỡ lỗi chỉ có một gói arm64. Sau đó ứng dụng tự kiểm tra cập nhật và chọn đúng gói cho thiết bị của bạn, nên bạn có thể xem anime, đọc light novel, tra từ, tạo thẻ và ôn tập ngay."
category: "Cài đặt và thiết lập"
order: 41.2
date: 2026-11-30
lang: vi
---

Fushi cho Android không có trên cửa hàng ứng dụng nào; bạn tải APK từ [trang tải xuống](/vi/download) rồi cài đặt. Yêu cầu tối thiểu là **Android 8.0 (API 26)** — hệ điều hành cũ hơn không cài được (phiên bản 3.4.1 đã nâng yêu cầu từ Android 7.0; thiết bị Android 7.x dừng lại ở các phiên bản trước).

## Tôi nên tải APK nào?

Trong mục "Ổn định", trang tải xuống có ba dòng Android. Chúng chỉ khác nhau ở kiến trúc CPU:

| Dòng trên trang tải xuống | Tên tệp kết thúc bằng | Dành cho ai |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | Hầu hết điện thoại |
| Android (arm32) | `-armeabi-v7a.apk` | Thiết bị 32 bit cũ |
| Android (x86_64) | `-x86_64.apk` | Trình giả lập / máy tính bảng x86 |

Nếu không chắc, hãy chọn **arm64**: điện thoại, máy tính bảng và hầu hết máy đọc e-ink những năm gần đây đều là ARM 64 bit. Chỉ khi không cài được (hệ thống báo không tương thích với thiết bị, không phân tích được gói, v.v.) thì mới thử arm32. Nếu bạn chạy Fushi trong trình giả lập Android trên PC, hãy chọn x86_64.

Chuyển sang "Gỡ lỗi" thì Android chỉ có **một gói arm64** (tên tệp kết thúc bằng `-debug.apk`), nên không có gì để chọn; thiết bị 32 bit cũ và trình giả lập x86 không cài được bản gỡ lỗi và nên dùng gói ổn định tương ứng. Về sự khác biệt giữa các kênh, xem [Bản ổn định, beta và gỡ lỗi](/faq/channels.vi).

## Các bước cài đặt

1. Mở [trang tải xuống](/vi/download) trong trình duyệt của điện thoại và nhấn "Tải xuống" ở đúng dòng. Trang tải theo từng phần song song và kiểm tra SHA-256; "SHA-256 đã xác minh" nghĩa là tệp đầy đủ. Nếu mạng chậm, hãy dùng "liên kết trực tiếp GitHub" bên cạnh; xem [Tải xuống chậm hoặc không mở được](/faq/download.vi). Bạn cũng có thể tải trên máy tính rồi chép sang điện thoại.
2. Mở APK vừa tải. Lần đầu cài ứng dụng từ trình duyệt hoặc trình quản lý tệp, hệ thống sẽ yêu cầu cho phép "cài đặt ứng dụng không rõ nguồn gốc"; làm theo hướng dẫn để bật, quay lại và nhấn Cài đặt. Cách diễn đạt khác nhau tùy hãng, và một số máy chạy thêm bước quét bảo mật — hãy chọn tiếp tục cài đặt.
3. Mở Fushi. Lần khởi chạy đầu tiên sẽ bật trình hướng dẫn làm quen: chọn ngôn ngữ giao diện và chủ đề, chọn các tính năng bạn muốn, tải gói được khuyến nghị và chọn "Cách ôn tập" (mặc định là **Ôn tập Fushi**: không cần cài thêm gì, và các thẻ bạn tạo đi thẳng vào phần ôn tập; để tiếp tục dùng Anki, nhấn "Dùng Anki thay thế…" rồi kết nối AnkiDroid). Xem [Tôi đã đóng trình hướng dẫn làm quen giữa chừng. Làm sao mở lại?](/faq/onboarding.vi)

Gói được khuyến nghị (từ điển tiếng Nhật + thư viện âm thanh phát âm tiếng Nhật / tiếng Anh) nặng khoảng 9,5 GB. Trước khi tải trên điện thoại, hãy chắc chắn còn đủ dung lượng và tốt nhất là dùng Wi-Fi. Nếu bạn học ngôn ngữ khác, có thể bỏ qua và nhập từ điển của riêng mình; xem [Chỉ dành cho tiếng Nhật thôi sao?](/faq/languages.vi)

## Cập nhật hoạt động thế nào trên Android?

Bạn không cần quay lại trang tải xuống mỗi lần. Fushi tự kiểm tra phiên bản mới; trong **Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng** có:

- **Kênh cập nhật**: Ổn định / Beta / Gỡ lỗi.
- **Nguồn tải xuống ưu tiên**: Tự động (khuyến nghị) / Máy chủ gương Cloudflare / GitHub trực tiếp; nếu nguồn bạn chọn không dùng được, ứng dụng tự chuyển sang nguồn khác.
- **Kiểm tra cập nhật**: kiểm tra ngay; "Xem nhật ký thay đổi" cho biết mỗi phiên bản đã thay đổi gì.
- **Tự động cài đặt bản cập nhật**: khi bật, phiên bản mới được tải xuống và trình cài đặt tự động khởi chạy.

Cập nhật trong ứng dụng **chọn gói theo kiến trúc của thiết bị bạn**: nếu bạn đang cài arm64 thì sẽ luôn nhận arm64, không bao giờ nhầm gói. Lần đầu cập nhật từ trong ứng dụng, hệ thống hiện "Cho phép cài đặt bản cập nhật" — Android yêu cầu cấp quyền riêng cho từng ứng dụng cài APK. Hãy cho phép Fushi cài ứng dụng trong cài đặt hệ thống, quay lại và nhấn "Thử cài đặt lại".

## Có dùng được trên máy tính bảng và máy đọc e-ink không?

Có. Máy tính bảng Android dùng cùng một APK; bố cục thích ứng theo chiều rộng màn hình, nên xem anime ngang và đọc hai cột đều dùng được. Khi gắn bàn phím hoặc tay cầm, bạn có thể di chuyển qua hầu hết các trang bằng phím mũi tên và xác nhận.

Trên máy đọc e-ink dùng Android (Boox, iReader và tương tự), với light novel và manga hãy vào **Cài đặt → Giao diện → Chủ đề** và bật "Chế độ e-ink": chủ đề đen trắng thuần, không hoạt ảnh, dùng nét gạch để tô sáng, giúp giảm bóng mờ khi màn hình e-ink làm mới. Phần cài đặt tra từ cũng có "Cuộn tức thì cửa sổ tra"; dùng cùng nhau sẽ giảm đáng kể số lần làm mới. Các thiết bị này phần lớn cũng là ARM 64 bit nên hãy lấy gói arm64; một vài mẫu cũ là 32 bit — chuyển sang arm32 nếu không cài được.

## Câu hỏi thường gặp và những cái bẫy

- **Không thể cài bản ổn định và bản gỡ lỗi song song.** Chúng là cùng một ứng dụng (cùng tên gói): cài bản gỡ lỗi sẽ thay thế bản ổn định và giữ nguyên dữ liệu, và ngược lại.
- **Quay về phiên bản cũ hơn sẽ không cài được.** Android không cho cài gói có mã phiên bản thấp hơn đè lên gói cao hơn, nên việc từ bản gỡ lỗi mới hơn quay về bản ổn định cũ hơn bị từ chối. Cách duy nhất là xuất bản sao lưu trong **Cài đặt → Đồng bộ & Sao lưu**, gỡ cài đặt, cài phiên bản cũ rồi nhập bản sao lưu. Đó chính là lý do bạn nên xuất bản sao lưu trước khi đổi kênh.
- **Gỡ cài đặt sẽ xóa dữ liệu của bạn.** Trên Android, cơ sở dữ liệu của Fushi (tiến độ đọc, nhật ký học, cài đặt) cùng các từ điển và sách bạn đã nhập nằm trong bộ nhớ riêng của ứng dụng và bị xóa khi gỡ cài đặt; chỉ các tệp gốc mà bạn tham chiếu trực tiếp từ bộ nhớ điện thoại, như video, vẫn nằm nguyên chỗ cũ. Luôn sao lưu trước khi gỡ cài đặt, hoặc thiết lập sao lưu đám mây / [sao lưu qua kết nối liên thiết bị](/faq/interconnect.vi).
- **Thư viện nằm ở đâu**: mặc định trong bộ nhớ trong của ứng dụng, ngoài tầm với của trình quản lý tệp và ứng dụng dọn dẹp (cơ sở dữ liệu luôn nằm bên trong). Phiên bản 3.4.0 đặt thư viện của bản cài mới ở bộ nhớ ngoài `Android/data/…/files/data`, thư mục mà trình quản lý tệp, máy tính và ứng dụng dọn dẹp có thể xóa nhầm; từ 3.4.1 nó lại nằm bên trong, và các bản cài có thư viện vẫn ở bộ nhớ ngoài sẽ nhận một lời nhắc một lần ở trang chủ để chuyển về bộ nhớ trong, hoặc bạn có thể chuyển sau trong **Cài đặt → Bộ nhớ**. Với những cuốn sách đã mất tệp, nhập lại tệp gốc sẽ khôi phục chúng tại chỗ kể từ 3.4.2, giữ nguyên tiến độ và thống kê.
- **Mở từ ứng dụng khác**: trong trình quản lý tệp, trình duyệt hoặc ứng dụng nhắn tin, dùng "Mở bằng" Fushi hoặc "Chia sẻ" tệp EPUB / PDF / TXT / CBZ tới Fushi là nó được nhập và mở ngay.
- **Nên dùng cách ôn tập nào**: mặc định là ôn tập tích hợp của Fushi; xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi) **Nếu bạn muốn tiếp tục dùng Anki**: trên Android đó là AnkiDroid. Hãy cài AnkiDroid từ cửa hàng ứng dụng trước, rồi nhấn "Dùng Anki thay thế…" trong phần làm quen, hoặc đổi "Đích tạo thẻ" sang Anki trong **Cài đặt → Tạo thẻ** và kết nối; xem [Làm sao kết nối Anki?](/faq/anki.vi)
- **Tính năng chỉ có trên máy tính**: ghi nhận văn bản / giọng nói Galgame chỉ có trên Windows; trên điện thoại, bạn có thể chơi game trên PC qua [truyền phát game](/faq/game-streaming.vi). Nếu thư viện của bạn lớn và không muốn nhập lại trên điện thoại, hãy biến máy tính thành máy chủ [Kết nối liên thiết bị Fushi](/faq/interconnect.vi) rồi duyệt và phát từ điện thoại.

Về các nền tảng khác, xem [Cài Fushi trên Windows như thế nào?](/faq/windows-install.vi) và [Cài bản iOS như thế nào, và vì sao thiếu một số tính năng?](/faq/ios-limits.vi); để so sánh tất cả nền tảng, xem [Hỗ trợ những nền tảng nào?](/faq/platforms.vi)
