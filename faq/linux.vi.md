---
title: "Fushi có chạy trên Linux không? Có gói cho Linux không?"
description: "Có: các bản phát hành chính thức kèm ứng dụng máy tính cho Linux từ 3.4.1, chủ yếu dưới dạng Flatpak chính thức (x86_64) đã tích hợp sẵn WPE WebKit, mpv và các phụ thuộc khác, tự cập nhật ngay trong ứng dụng và có trên trang tải xuống, cùng một gói tar.gz di động trên GitHub Releases; bạn cũng có thể tự biên dịch từ mã nguồn. Để chạy Fushi trên máy chủ Linux hoặc NAS, hãy dùng fushi_server không giao diện, cũng có gói Linux chính thức."
category: "Cài đặt và thiết lập"
order: 41.5
date: 2026-11-30
lang: vi
---

Có hai câu trả lời, tùy bạn muốn nói đến điều gì:

- **Ứng dụng máy tính cho Linux**: có các gói chính thức — chủ yếu là một **Flatpak (x86_64)** ở hàng Linux của [trang tải xuống](/vi/download), cùng một gói **tar.gz** di động cho các bản phân phối không có Flatpak, chỉ có trên [GitHub Releases](https://github.com/hajisensai/Fushi/releases). Các bản phát hành chính thức có từ 3.4.1, và mọi bản debug đều kèm một gói. Nếu muốn, bạn vẫn có thể tự biên dịch từ mã nguồn (xem bên dưới).
- **Máy chủ Linux / NAS**: có gói chính thức. Máy chủ không giao diện **fushi_server** có bản dựng Linux x64 để bạn cài trên máy chủ gia đình, NAS hoặc VPS, làm máy chủ thư viện phương tiện cho Fushi trên điện thoại và máy tính của bạn; xem [Máy chủ Fushi (fushi_server) là gì?](/faq/server.vi)

## Cài Flatpak như thế nào?

1. Hệ thống cần có Flatpak (hầu hết bản phân phối đã có sẵn hoặc cài bằng một lệnh; chế độ máy tính để bàn của Steam Deck đã tích hợp sẵn).
2. Tải `fushi-<version>-linux-x86_64.flatpak` từ trang tải xuống và chạy `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. Runtime GNOME cần thiết sẽ tự động được kéo về từ Flathub.
3. Hoặc bỏ qua tệp và cài thẳng từ kho Flatpak của Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (bản beta và debug: `app.fushi.reader.beta.flatpakref` và `app.fushi.reader.debug.flatpakref`).

Sau đó mở Fushi từ menu ứng dụng. Cập nhật: «Kiểm tra cập nhật» trong ứng dụng sẽ tải phiên bản mới qua cổng Flatpak rồi khởi động lại, hoặc chỉ cần chạy `flatpak update`. Kênh cập nhật đi theo nhánh bạn đã cài (`stable` cho bản chính thức, `beta` cho bản beta, `debug` cho bản debug); để đổi kênh, hãy cài nhánh còn lại.

Flatpak đã kèm sẵn **WPE WebKit** (WebView đứng sau trình đọc, cửa sổ tra từ và các nguồn tiểu thuyết) và **mpv** (phát video), nên bạn không cần tự cài các gói này của bản phân phối.

## Không dùng Flatpak: tar.gz di động

`fushi-<version>-linux-x64.tar.gz` trên [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (không có trên trang tải xuống) là toàn bộ thư mục chương trình; giải nén rồi chạy `fushi` bên trong. Gói này không có trình cài đặt trong ứng dụng: khi «Kiểm tra cập nhật» tìm thấy phiên bản mới, nó chỉ mở trang phát hành, và bạn tự thay thư mục bằng gói mới. Gói được biên dịch trên Debian 13 (trixie), nên máy đích cần ít nhất glibc đó — Debian 13, Ubuntu 25.04, Fedora 42 trở lên, hoặc bản phân phối rolling như Arch / SteamOS — và bạn tự cài các thư viện runtime như khi biên dịch từ mã nguồn (xem «Các phụ thuộc runtime khác» và phần WPE WebKit bên dưới).

## Khác gì so với các bản máy tính khác?

Về tính năng, về cơ bản nó giống ứng dụng máy tính Windows / macOS: light novel EPUB, manga, anime cục bộ, tra từ và tạo thẻ (chức năng ôn tập tích hợp của Fushi, hoặc Anki desktop + AnkiConnect), tra từ ngoài ứng dụng và OCR màn hình, tiện ích mở rộng Mihon, liên kết thiết bị và sao lưu đám mây đều có đủ. **Việc bắt văn bản / giọng nói của galgame chỉ có trên Windows**; trên Linux, trang «Trò chơi» là một ứng dụng khách phát trực tuyến, có thể khởi chạy trò chơi trên một máy Windows đã ghép nối và phát chúng sang. Các bản phát hành không được kiểm thử trên từng bản phân phối Linux; nếu có gì chỉ lỗi trên Linux, chúng tôi hoan nghênh phản hồi và bản sửa.

## Biên dịch từ mã nguồn: trình đọc và cửa sổ tra từ phụ thuộc vào gì? (WPE WebKit)

Vài phần tiếp theo áp dụng cho bản dựng **bạn tự biên dịch từ mã nguồn**, và tar.gz cũng cần các thư viện runtime tương tự; Flatpak đã đóng gói sẵn các phụ thuộc này.

Trình đọc EPUB của Fushi, cửa sổ tra từ, các nguồn tiểu thuyết LNReader và những màn hình tương tự chạy bên trong một WebView. Trên Linux, WebView đó là **WPE WebKit**, và đây là một phụ thuộc runtime **tùy chọn**:

- **Có cài WPE**: mọi thứ hoạt động. Trên Debian / Ubuntu 25.04 trở lên, cài `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; trên Fedora / Arch, cài `wpewebkit`.
- **Không có WPE**: ứng dụng vẫn khởi động và mọi thứ không cần WebView vẫn hoạt động; ở chỗ lẽ ra là trình đọc / cửa sổ tra từ / nguồn tiểu thuyết, nó hiển thị lý do và gợi ý cài đặt thay vì bị lỗi.
- **Lưu ý trên Ubuntu 24.04**: kho chính thức **không có** WPE. Hơn nữa, từ Ubuntu 24.04 AppArmor mặc định hạn chế user namespace không đặc quyền, mà sandbox của WPE cần chúng — khi bị hạn chế thì WebView cũng không dùng được (Fushi sẽ hiển thị lý do). Các container Docker mặc định cũng không có user namespace.

Việc biên dịch cũng tương tự: thư viện triển khai WebView chỉ được dựng khi máy biên dịch có các gói phát triển WPE; không có thì bạn vẫn có bản dựng khởi động được, chỉ là không có WebView.

## Các phụ thuộc runtime khác (bản dựng từ mã nguồn)

Máy chạy bản dựng do bạn biên dịch cần các gói sau của bản phân phối:

- **GTK 3**, **libmpv2** (phát video), **libkeybinder-3.0** (phím tắt toàn cục);
- **ffmpeg / ffprobe** trong PATH (bản dựng Linux không kèm ffmpeg rút gọn; nó dùng bản của hệ thống);
- **parecord** (ghi âm; do PulseAudio hoặc PipeWire-pulse cung cấp);
- tùy chọn: **Open JTalk** (phương án dự phòng cuối cùng cho âm thanh từ trên thẻ, đọc được kanji; trên Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) hoặc **espeak-ng** (chỉ kana).

Thư viện công cụ BitTorrent tích hợp chỉ được đóng gói nếu có: nếu bản dựng của bạn không có, việc tải xuống sẽ chuyển sang qBittorrent bên ngoài; xem [BitTorrent là gì?](/faq/bittorrent.vi)

## Biên dịch từ mã nguồn như thế nào?

Các bước đầy đủ nằm ở [phần Building của kho GitHub](https://github.com/hajisensai/Fushi#building); chi tiết riêng cho Linux (danh sách phụ thuộc, ghi chú đóng gói, cách kiểm tra trong Docker) nằm trong `docs/agent/build.md` của kho, mục «Linux 桌面（源码构建）» (máy tính Linux, biên dịch từ mã nguồn). Tóm lược:

1. Cài **Flutter 3.50.0** (kho được khóa ở phiên bản này; 3.44 trở về trước không biên dịch được).
2. Cài các phụ thuộc biên dịch. Ví dụ trên Debian trixie: `clang cmake ninja-build make pkg-config g++` (g++ 14 trở lên), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; với WebView, thêm `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Chạy `bash tool/bootstrap.sh` ở thư mục gốc của kho (tải phụ thuộc và áp dụng các bản vá trong một lần), rồi trong `fushi/` chạy `flutter build linux --release`.
4. Kết quả nằm trong `build/linux/x64/release/bundle/`. Hãy sao chép toàn bộ thư mục bundle để chạy, không chỉ riêng tệp thực thi.

Kho không kèm tệp `.desktop`, nên để liên kết tệp và liên kết `fushi://` hoạt động, bạn cần tự viết và đăng ký một tệp. Fushi chỉ chạy một phiên bản trong mỗi phiên làm việc: khởi chạy lần nữa sẽ chuyển tệp cần mở cho cửa sổ đang chạy.

## Bản dựng của tôi không khởi động trên máy khác — phải làm sao?

Khi nó chạy tốt trên máy biên dịch nhưng không chạy trên máy khác, gần như luôn là do thiếu thư viện runtime. Hãy kiểm tra theo thứ tự:

1. Trong thư mục bundle trên máy đích, chạy `ldd ./fushi | grep "not found"`; những gì được liệt kê là còn thiếu. Bình thường chỉ nên thiếu các gói của bản phân phối trong mục «Các phụ thuộc runtime khác» ở trên — hãy cài chúng.
2. Chạy `find lib -xtype l` để chắc chắn không có liên kết hỏng trong `lib/` trỏ ngược về máy biên dịch. Khi sao chép, hãy giữ nguyên toàn bộ cấu trúc thư mục bundle: công cụ từ điển, công cụ BitTorrent, pdfium và các thư viện gốc khác của Fushi được nạp theo đường dẫn tuyệt đối từ `lib/` cạnh tệp thực thi.
3. Lưu ý rằng các kiểm tra trên máy biên dịch luôn cho kết quả xanh: các plugin ghi lại đường dẫn tìm thư viện lúc biên dịch trỏ ngược vào thư mục biên dịch. Để chắc chắn một gói thực sự phân phối được, hãy kiểm tra trên máy hoặc container sạch.
4. Nếu nó khởi động nhưng trình đọc hoặc cửa sổ tra từ trống, hãy đọc lý do hiển thị ở vùng đó: thường là WPE chưa được cài, hoặc hệ thống cấm user namespace không đặc quyền (xem ở trên).

Nếu bạn đóng gói cho cộng đồng (ví dụ trong kho của một bản phân phối), hãy khai báo các phụ thuộc runtime này trong gói và kèm một tệp `.desktop` để người dùng mở được từ menu ngay sau khi cài.

## Chỉ muốn dùng trên máy chủ Linux? Hãy dùng fushi_server

Nếu máy Linux của bạn là NAS hoặc máy chủ đặt ở góc nhà và bạn không cần ứng dụng máy tính, hãy dùng thẳng **fushi_server**:

- Tải `fushi_server-…-linux-x64.tar.gz` từ [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (các kênh chính thức, beta và debug đều được phát hành tự động cùng ứng dụng) rồi giải nén — cũng có ảnh Docker chính thức; công cụ BitTorrent tích hợp và onnxruntime dùng cho OCR / nhận dạng phụ đề đã được đóng gói sẵn;
- cần glibc 2.35 trở lên (Debian 12 / Ubuntu 22.04 trở lên), và ffmpeg / ffprobe trong PATH hoặc đường dẫn của chúng trong cấu hình;
- có WebUI và có thể quét các thư mục video / sách / manga của bạn thành thư viện, OCR cả tập manga, nhận dạng phụ đề và tải xuống thay bạn; Fushi trên điện thoại và máy tính của bạn ghép nối với nó qua [Liên kết Fushi](/faq/interconnect.vi) rồi duyệt và phát trực tiếp từ nó.

Về các bước triển khai, xem [Máy chủ Fushi (fushi_server) là gì?](/faq/server.vi) Về các nền tảng khác, xem [Fushi hỗ trợ những nền tảng nào?](/faq/platforms.vi) và [Cài Fushi trên Windows như thế nào?](/faq/windows-install.vi)
