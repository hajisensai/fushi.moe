---
title: "Fushi khác gì asbplayer, Language Reactor, Migaku, Yomitan và Anki? Có dùng chung được không?"
description: "Yomitan là tiện ích tra từ trên trình duyệt, asbplayer và Language Reactor chủ yếu thêm phụ đề tra từ được vào video trên trình duyệt, Migaku là gói đăng ký trả phí tất cả trong một, còn Anki dùng để ôn tập theo quãng lặp lại. Fushi là ứng dụng độc lập, miễn phí, mã nguồn mở, gộp xem anime, đọc light novel, OCR manga, tra từ galgame, tạo thẻ và ôn tập (tích hợp sẵn hoặc qua Anki) vào một chỗ — và hoạt động song song với tất cả các công cụ này."
category: "Giới thiệu Fushi"
order: 25
date: 2026-11-30
lang: vi
---

Nếu bạn học ngôn ngữ bằng phương pháp đắm mình (xem [Học đắm mình là gì?](/vi/immersion)), bộ công cụ của bạn có lẽ đã có sẵn vài thứ: Yomitan trên trình duyệt, Language Reactor hoặc asbplayer cho Netflix, và Anki cho thẻ học. Fushi không yêu cầu bạn thay thế tất cả; nó lấp những chỗ các công cụ kia chưa phủ tới. Trang này đi qua từng công cụ, điểm khác biệt và cách kết hợp chúng.

Trước hết, Fushi là gì: **một ứng dụng độc lập bạn cài đặt** (Windows, macOS, Android, iOS và Linux — xem [Hỗ trợ những nền tảng nào?](/faq/platforms.vi)), không phải tiện ích trình duyệt. Nó gom trình phát video cục bộ, trình đọc EPUB, trình đọc manga, sách nói, nhạc, hook văn bản galgame và tra từ điển vào một chương trình, rồi biến từ vừa tra thành thẻ chỉ bằng một chạm, để dùng cho phần ôn tập Fushi tích hợp sẵn hoặc cho Anki. Fushi là mã nguồn mở theo GPLv3 và hoàn toàn miễn phí (xem [Fushi có miễn phí không?](/faq/free.vi)).

Những gì nêu dưới đây về các công cụ khác dựa trên tài liệu công khai của họ. Tính năng và giá có thể thay đổi, nên hãy kiểm tra trang riêng của từng công cụ.

## Điểm khác biệt trong nháy mắt

| | Hình thức | Công dụng chính | Chi phí | Ôn tập (SRS) |
|---|---|---|---|---|
| **Fushi** | Ứng dụng độc lập (máy tính + di động), kèm tiện ích trình duyệt | Anime / video cục bộ, light novel EPUB, manga, sách nói, galgame, trang web | Miễn phí, mã nguồn mở | Ôn tập Fushi tích hợp sẵn, hoặc chuyển sang Anki |
| **Yomitan** | Tiện ích trình duyệt | Rê chuột tra từ trên trang web | Miễn phí, mã nguồn mở | Chuyển sang Anki |
| **asbplayer** | Tiện ích trình duyệt + trình phát web | Phụ đề và tạo thẻ từ câu trên trang xem phim trực tuyến và video cục bộ | Miễn phí, mã nguồn mở | Chuyển sang Anki |
| **Language Reactor** | Tiện ích trình duyệt | Phụ đề song ngữ và tra từ trên Netflix và YouTube | Gói miễn phí và Pro trả phí | Xem trang của họ |
| **Migaku** | Tiện ích trình duyệt + ứng dụng | Tra từ và tạo thẻ trên web và video, theo dõi từ vựng | Đăng ký trả phí | Tích hợp sẵn |
| **Anki** | Ứng dụng độc lập | Ôn tập theo quãng lặp lại | Bản máy tính và AnkiDroid miễn phí, AnkiMobile trả phí | Chính là SRS |

## Fushi và Yomitan

[Yomitan](https://yomitan.wiki/) (người kế nhiệm Yomichan) là từ điển bật lên cho trình duyệt: giữ Shift, rê chuột lên một từ trên trang web, định nghĩa sẽ hiện ra, sẵn sàng để thành thẻ Anki. Đây là tiêu chuẩn trên thực tế cho việc tra từ trên web, và định dạng từ điển của nó đã trở thành định dạng chung của cộng đồng.

Mối liên hệ với Fushi:

- **Cùng từ điển**: Fushi nhập trực tiếp các tệp zip từ điển Yomitan (và cả MDict `.mdx` / `.mdd`, `.dsl` và StarDict), đồng thời dùng bảng biến đổi của Yomitan để đưa từ về dạng gốc. Các từ điển bạn đã gom cho Yomitan dùng được nguyên trạng; xem [Làm sao nhập từ điển?](/faq/dictionaries.vi)
- **Cùng cơ sở dữ liệu âm thanh**: cơ sở dữ liệu đứng sau "máy chủ âm thanh cục bộ" của Yomitan có thể dùng trực tiếp — trỏ "cơ sở dữ liệu âm thanh cục bộ" của Fushi tới tệp `entries.db` của nó.
- **Khác nơi dùng**: Yomitan sống trong trình duyệt; trong Fushi bạn chạm vào từ ngay trong ứng dụng, phủ những gì nằm ngoài trình duyệt — phụ đề video cục bộ, EPUB, chữ trong ảnh manga, thoại galgame — và dùng được cả trên điện thoại.
- **Dùng chung được**: Fushi có tiện ích trình duyệt riêng, cũng tra từ bằng Shift, dùng các từ điển trong Fushi. Nếu cài cả hai tiện ích, mỗi cái sẽ bật cửa sổ riêng, nên chỉ giữ một cái để tra từ trên web (xem [Làm sao tra từ trên trình duyệt?](/faq/browser-lookup.vi)). Fushi cũng có thể chạy một "Máy chủ Fushi API" nói giao thức yomitan-api, để các công cụ viết cho Yomitan truy vấn từ điển của Fushi.

## Fushi, asbplayer và Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) là tiện ích trình duyệt và trình phát web mã nguồn mở, hiển thị phụ đề có thể chọn trên các trang xem phim trực tuyến và video cục bộ, phối hợp với Yomitan để tra từ, và biến dòng hiện tại (kèm ảnh chụp màn hình và âm thanh) thành thẻ Anki. Phần phụ đề phát trực tuyến của tiện ích trình duyệt Fushi đã lấy nó làm tham chiếu.

[Language Reactor](https://www.languagereactor.com/) là tiện ích trình duyệt cho Netflix và YouTube, nổi tiếng với phụ đề song ngữ, từ điển bật lên và tự động tạm dừng. Có gói miễn phí và gói Pro trả phí với nhiều tính năng hơn.

Khác biệt lớn nhất so với Fushi là **nơi bạn xem**:

- Chúng chủ yếu chạy trên trình duyệt máy tính, xoay quanh các trang xem phim trực tuyến;
- Trình phát video của Fushi là trình phát cục bộ (dựa trên mpv). Nó phát anime từ ổ đĩa của bạn, NAS, máy chủ media Jellyfin / Emby / Plex (xem [máy chủ media](/faq/media-servers.vi)) hoặc máy tính đã ghép đôi, và chạy được cả trên điện thoại. Chạm vào một từ trong phụ đề để tra; có [phụ đề song ngữ / phụ](/faq/secondary-subtitle.vi), danh sách phụ đề, phát lại dòng hiện tại và căn chỉnh thời gian phụ đề, và thẻ được tạo sẽ tự động có ảnh chụp màn hình hoặc đoạn clip của dòng đó cùng âm thanh gốc.
- Với video trên web, tiện ích trình duyệt của Fushi cũng có thể phủ phụ đề Fushi tra từ được lên các trang như Netflix và YouTube, và kéo phụ đề vào bảng bên.

**Có dùng chung được không?** Được. Một cách chia thường gặp: tiếp tục dùng asbplayer hoặc Language Reactor để xem phim trực tuyến trên trình duyệt, và dùng Fushi cho anime đã tải về và khi xem trên điện thoại. Chỉ lưu ý rằng chạy hai lớp phụ đề và hai tiện ích tra từ bằng Shift trên cùng một trang sẽ cản trở nhau, nên hãy chọn một cái cho mỗi trang.

## Fushi và Migaku

[Migaku](https://migaku.com/) là công cụ học tất cả trong một mang tính thương mại, bán theo hình thức đăng ký: tiện ích trình duyệt của nó lo việc tra từ và tạo thẻ trên trang web và video, có hệ thống ôn tập thẻ riêng, theo dõi những từ bạn đã biết và ước tính bạn sẽ hiểu bao nhiêu phần của một nội dung.

Fushi khác ở chỗ:

- **Chi phí và tính mở**: Migaku là gói đăng ký thương mại trả phí; Fushi miễn phí, mã nguồn công khai và không có giao dịch mua trong ứng dụng.
- **Nơi ôn tập**: Migaku có hệ thống ôn tập riêng; Fushi cũng có [ôn tập Fushi](/faq/srs.vi) tích hợp sẵn (lập lịch RWKV / FSRS-7, nhập và xuất Anki .apkg), hoặc mọi thẻ đều có thể chuyển sang Anki, với bộ thẻ, mẫu thẻ và FSRS của riêng bạn.
- **Trọng tâm nội dung**: Fushi nghiêng về nội dung cục bộ — anime cục bộ, light novel EPUB, OCR manga, sách nói, và hook văn bản galgame trên Windows.
- **Dữ liệu**: Fushi không cần tài khoản, và dữ liệu của bạn mặc định nằm trên thiết bị của bạn (xem [Dữ liệu của tôi được lưu ở đâu?](/faq/data.vi)).

Nếu bạn đã tích lũy lượt ôn tập trong Migaku, không cần chuyển sang Fushi; hai hệ thống thẻ tách biệt nhau, và thẻ do Fushi tạo sẽ đi vào ôn tập Fushi hoặc Anki.

## Fushi và chính Anki

Anki là phần mềm ôn tập theo quãng lặp lại. Fushi có phần ôn tập riêng tích hợp sẵn ([ôn tập Fushi](/faq/srs.vi)); đó là cách ôn tập mặc định và không cần cài Anki. Nếu bạn muốn tiếp tục dùng Anki — vì đã quen, hoặc vì bạn muốn đúng AnkiDroid / AnkiMobile / Anki máy tính — Fushi vẫn đưa thẻ vào đó:

- Trên máy tính, Fushi kết nối với Anki qua tiện ích bổ sung AnkiConnect, với AnkiDroid trên Android và AnkiMobile trên iOS; bạn thậm chí có thể không cài Anki mà đồng bộ thẳng tới máy chủ đồng bộ Anki (xem [Làm sao kết nối Anki?](/faq/anki.vi)).
- Chạm dấu cộng trong cửa sổ tra từ là có ngay một thẻ gồm câu gốc, ảnh chụp màn hình / clip video, âm thanh gốc và cách phát âm của từ; mẫu Lapis tích hợp sẵn có thể thiết lập chỉ bằng một chạm.
- Việc tra từ nhận ra những từ đã có trong Anki, nên bạn không tạo thẻ trùng.
- Khi chọn Anki làm đích tạo thẻ, việc ôn tập, lập lịch và FSRS đều diễn ra trong Anki; phần hướng dẫn ban đầu của Fushi nhắc bạn bật FSRS ở đó.

Vì vậy "Fushi hay Anki" không phải là lựa chọn một mất một còn: Fushi lo phần đầu vào và tạo thẻ, còn ôn tập mặc định diễn ra trong ôn tập Fushi, hoặc trong Anki nếu bạn thích (bạn chọn một bên làm đích tạo thẻ, và .apkg chuyển thẻ qua lại giữa hai bên).

## Khi Fushi không phải lựa chọn tốt nhất

Nói thật, có những tình huống hợp với công cụ khác hơn:

- **Bạn chỉ đọc bài viết trên trình duyệt**: Yomitan là đủ; không cần cài cả một ứng dụng.
- **Bạn chủ yếu xem Netflix trên trình duyệt máy tính**: bộ asbplayer / Language Reactor bạn đã quen vẫn chạy tốt; tiện ích trình duyệt của Fushi đáng thử nhưng không bắt buộc.

Ngược lại, nếu nội dung của bạn chủ yếu là anime cục bộ, light novel, manga hoặc galgame, hoặc bạn muốn tra từ và tạo thẻ trên điện thoại giống như trên máy tính, thì đó chính là điều Fushi được tạo ra để làm. Hãy cài từ [trang tải xuống](/vi/download) và làm theo [hướng dẫn ban đầu](/faq/onboarding.vi) — thẻ đầu tiên của bạn chỉ cách vài phút.
