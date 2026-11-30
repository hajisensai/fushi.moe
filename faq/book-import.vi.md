---
title: "Fushi nhập được những định dạng sách nào? Làm sao đưa EPUB, PDF và TXT vào giá sách?"
description: "Có thể nhập EPUB, PDF và văn bản thuần như TXT, HTML, Markdown (tự động chuyển thành EPUB); cũng có thể đọc trực tiếp văn bản dán vào, nhập nguyên cả tệp nén 7z / zip / rar (kể cả có mật khẩu và nhiều phần), tạo sách nói chỉ từ phụ đề + âm thanh, quét cả thư mục và chuyển từ bản sao lưu của Hoshi Reader. MOBI / AZW3 và sách điện tử có DRM không được hỗ trợ."
category: "Giá sách"
order: 65
date: 2026-11-30
lang: vi
---

Bước đầu tiên để đọc light novel trong Fushi và chạm tra từ là đưa sách vào giá sách. Bài này nói về **những gì bạn nhập được, những gì không, nên dùng lối vào nào**, và mỗi định dạng dùng được đến đâu sau khi đã nhập.

## Các định dạng được hỗ trợ

| Định dạng | Trở thành | Chạm để tra từ | Ghi chú |
|---|---|---|---|
| **EPUB** | Giữ nguyên EPUB | Có | Định dạng nên chọn: giữ nguyên bố cục gốc, furigana, mục lục và hình minh họa |
| **PDF** | Một cuốn sách PDF, hiển thị từng trang | Có, với PDF có lớp văn bản | Tiến độ theo số trang, có hỗ trợ dấu trang; PDF quét ảnh không có văn bản — xem bên dưới |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, cùng RST, Org, CSV, TSV, LOG, JSON, XML | Tự động chuyển thành EPUB | Có | Chỉ có văn bản, không có bố cục gốc |
| **Phụ đề (SRT / VTT / ASS / SSA / LRC) + âm thanh** | Một cuốn sách nói được dựng lại từ văn bản phụ đề | Có | Giải pháp thay thế khi bạn không có sách — xem [Làm sao dùng sách nói?](/faq/audiobook.vi) |

**Không hỗ trợ**: các định dạng Kindle như MOBI, AZW3 và KFX, FB2, tài liệu Word (DOCX) và mọi tệp có **DRM** (chống sao chép). Định dạng Kindle phải được chuyển sang EPUB bằng công cụ khác trước; sách có DRM thì Fushi không mở được, và Fushi cũng không cung cấp cách gỡ DRM — khi mua, hãy ưu tiên các cửa hàng bán EPUB không DRM.

Khi cùng một cuốn sách có nhiều định dạng, **hãy chọn EPUB**: đây là định dạng duy nhất vừa giữ nguyên bố cục dọc gốc, furigana và mục lục, vừa cho phép bạn đổi cỡ chữ và phông chữ thoải mái. PDF phù hợp với những sách mà bố cục trang chính là nội dung (giáo trình, sách đầy biểu đồ); TXT phù hợp với kho tiểu thuyết web dạng văn bản thuần — đơn giản nhất để đọc, nhưng tra từ và tạo thẻ vẫn hoạt động y như vậy.

Manga không đi qua đường này: nếu trong "Nhập sách" bạn chọn một tệp manga như kho ảnh CBZ / ZIP hoặc tệp `.mokuro`, Fushi sẽ báo "Đây có vẻ là truyện tranh" và sau khi bạn xác nhận sẽ chuyển sang trình nhập manga.

## Lối vào 1: Nhập sách (từng cuốn một)

Ở thanh dưới cùng, vào **Sách → Nhập** rồi chạm **Nhập sách** (khi giá sách trống, "Đi đến nhập" cũng đưa bạn tới đây; bước "Nhập sách và sách nói" trong phần giới thiệu ban đầu cũng là hộp thoại này):

1. **Chọn EPUB** (chọn tệp sách): chọn tệp EPUB, PDF hoặc văn bản; tiêu đề được điền sẵn theo tên tệp;
2. **Tiêu đề sách** và **Tác giả (tùy chọn)** có thể chỉnh sửa;
3. Muốn dùng ảnh bìa khác, chạm **Chọn ảnh bìa**;
4. Nếu chỉ muốn đọc, bạn có thể nhập ngay. Với sách nói, hãy chọn thêm **Chọn tệp phụ đề** và **Chọn tệp âm thanh**, Fushi sẽ căn phụ đề khớp với văn bản.

Nếu trên giá sách đã có cuốn trùng tên, sẽ hiện thông báo "Sách trùng lặp": "Có, thêm hậu tố" nhập thêm một bản sao có đánh số thứ tự, "Không, hủy" bỏ qua cuốn này. (Từ 3.4.2, nếu các tệp của cuốn sách đã có trên giá bị mất, nhập lại tệp gốc sẽ lấp đầy lại ngay tại chỗ và giữ nguyên tiến độ đọc, thống kê và bộ sưu tập.)

**Nguyên cả tệp nén**: từ 3.4.0 bạn có thể chọn tệp 7z / zip / rar ở mục "Chọn EPUB"; Fushi sẽ giải nén, nhập hàng loạt mọi EPUB / PDF / TXT bên trong và kết thúc bằng một bản tóm tắt (đã nhập bao nhiêu, bao nhiêu đã có trên giá, bao nhiêu thất bại). Tệp nén có mật khẩu sẽ hỏi mật khẩu (bạn có thể tích "Ghi nhớ mật khẩu"), còn tệp nén nhiều phần thì chọn phần đầu (`.001`), các phần còn lại để cùng thư mục. Tệp nén hóa ra chỉ chứa ảnh trang sẽ được chuyển sang nhập manga. zip và 7z giải nén được trên cả năm nền tảng; rar cần 7-Zip (đi kèm trình cài đặt Windows; trên macOS / Linux, `7z` hoặc `7za` phải có trong PATH).

Trên máy tính (Windows, macOS, Linux) bạn cũng có thể **kéo tệp thẳng vào cửa sổ giá sách**, sẽ mở cùng hộp thoại nhập với tệp đã điền sẵn. Điện thoại cũng có lối tắt:

- **Android**: trong trình quản lý tệp, trình duyệt, ứng dụng nhắn tin hay bất kỳ ứng dụng nào khác, dùng "Mở bằng" Fushi hoặc "Chia sẻ" tới Fushi với tệp EPUB / PDF / TXT (hoặc manga CBZ / CBR / CB7), và tệp sẽ được nhập và mở ngay;
- **iOS**: đặt sách vào ứng dụng Tệp, trong Trên iPhone (hoặc iPad) › Fushi › Books, rồi quay lại Fushi chạm "Nhập từ ứng dụng Tệp"; xem [Làm sao cài Fushi trên iOS?](/faq/ios-limits.vi).

## Không có tệp nào: đọc văn bản dán vào

Khi bạn chỉ có một đoạn văn bản (bài báo web, nhật ký trò chuyện, lời bài hát), vào **Sách → Nhập → Dán văn bản**: dán hoặc gõ văn bản, đặt tiêu đề rồi chạm "Đọc". Văn bản được lưu trong thư viện như một cuốn sách và nhớ vị trí đọc, còn tra từ và tạo thẻ hoạt động như ở mọi cuốn sách khác.

## Lối vào 2: Thư mục nhập (hàng loạt)

Với cả một thư mục sách, dùng **Sách → Nhập → Thư mục nhập**, chọn thư mục rồi chọn một trong hai tùy chọn:

- **Thêm làm nguồn thư viện**: Fushi ghi nhớ thư mục và tiếp tục quét, nên sách mới bạn bỏ vào sẽ được tự động thêm;
- **Chỉ nhập một lần**: quét và nhập, không lưu lại vị trí quét.

Quét thư mục chỉ nhận **EPUB và PDF** (TXT và các tệp văn bản khác hãy nhập từng cái bằng "Nhập sách"). Tệp phụ đề và âm thanh trùng tên với một cuốn sách sẽ được ghép với sách đó làm tài liệu sách nói. Nếu bạn xóa một cuốn sách khỏi thư mục nguồn thư viện, Fushi sẽ gỡ nó khỏi giá sách ở lần quét tiếp theo (chỉ động đến mục trong thư viện — không bao giờ xóa tệp nguồn của bạn); đặt tệp lại và lần quét sau sẽ nhập lại.

Nguồn thư viện cũng có thể là thư mục từ xa: ở **Thêm nguồn** chọn **Mạng** (thư viện từ xa SFTP / FTP / WebDAV), Fushi sẽ tải sách từ xa về thiết bị trước khi nhập — tiện nếu bạn lưu sách trên NAS.

## Lối vào 3: chuyển từ trình đọc khác

Nếu bạn từng dùng Hoshi Reader, sách, vị trí đọc và thống kê đọc có thể chuyển sang cùng lúc: trong Hoshi Reader, sao lưu thư viện ở "Settings › Backup" để có tệp `Books_….hoshi`; rồi trong Fushi mở **Cài đặt → Đồng bộ & Sao lưu → Sao lưu cục bộ → Nhập từ bên thứ ba** và chạm **Chọn tệp sao lưu**. Trước khi nhập bạn sẽ thấy bản xem trước có bao nhiêu sách mới và bao nhiêu sách đã có trong thư viện; sách đã có sẽ không bị nhập hai lần, và nhập lại cùng một bản sao lưu cũng không làm số liệu tăng gấp đôi.

Còn hai cách nữa không cần nhập tệp:

- **Tiểu thuyết web trực tuyến**: đọc trực tuyến bằng plugin LNReader, hoặc tải một khoảng chương thành EPUB thẳng vào giá sách — xem [Làm sao đọc tiểu thuyết web trực tuyến bằng plugin LNReader?](/faq/novel-online.vi) (không có trên iOS);
- **Sách trên thiết bị khác**: sau khi thiết lập [Kết nối liên thiết bị Fushi](/faq/interconnect.vi), sách trong thư viện của máy tính hoặc máy chủ có thể đọc trực tiếp trên điện thoại.

## Các định dạng khác nhau thế nào sau khi nhập

**EPUB** cho trải nghiệm đầy đủ nhất: chữ dọc, furigana, CSS của sách, hình minh họa và mục lục đều được giữ, đủ cả ba chế độ đọc và mọi thiết lập dàn chữ — xem [Làm sao đọc light novel EPUB trong Fushi?](/faq/epub-reader.vi).

**PDF** hiển thị từng trang trong một trình đọc PDF riêng, với bố cục giống bản in, nhưng bạn không đổi được cỡ chữ hay chuyển giữa chữ dọc và chữ ngang. Nếu PDF có lớp văn bản (xuất trực tiếp từ văn bản), chạm vào chữ sẽ tra từ và tạo thẻ; **PDF quét ảnh** (mỗi trang là một ảnh) không chứa văn bản nên không có gì để chạm — hãy nhấn giữ cuốn sách trong Sách và chọn "Chuyển thành truyện tranh" để biến nó thành manga từng trang, và khi OCR manga nhận dạng xong thì chữ chạm được; để quay lại PDF, chọn "Chuyển lại thành sách". EPUB dạng ảnh cũng chuyển được theo cách tương tự.

**TXT và các văn bản thuần khác** được chuyển thành EPUB đơn giản: đoạn văn được tách ở dòng trống và cứ khoảng 30.000 ký tự lại bắt đầu một chương mới (các chương đặt tên "Chương 1", "Chương 2"… — tiêu đề như 「第一章」 trong bản gốc không được nhận diện); tiêu đề Markdown `#` trở thành tiêu đề trong văn bản. Sau khi nhập, bố cục hoàn toàn do thiết lập trình đọc của bạn quyết định — xem [Thiết lập dàn chữ](/faq/reader-typography.vi).

Bạn không cần chọn bảng mã: ngoài UTF-8 / UTF-16, **các bảng mã cũ như Shift-JIS, EUC-JP, GBK, Big5 và EUC-KR được tự động nhận diện trên cả năm nền tảng** (Android và iOS thử nhận diện bộ ký tự của hệ thống trước, nếu không phân biệt được thì quay về nhận diện tích hợp sẵn của Fushi như bản máy tính). Tệp hiếm hoi vẫn không nhận diện được sẽ bị giải mã là UTF-8 và hiện ra ký tự rối; hãy lưu lại thành UTF-8 trong trình soạn thảo văn bản rồi nhập lại.

## Những tình huống thường gặp

- **"Định dạng tệp không được hỗ trợ"**: phần mở rộng không có trong bảng trên — ví dụ MOBI, AZW3 hoặc DOCX.
- **Sách đã nhập không mở được**: nhiều khả năng sách có DRM, hoặc chính tệp EPUB bị hỏng.
- **TXT đã nhập bị lỗi font chữ rối**: bảng mã không được nhận diện; hãy lưu lại thành UTF-8 trong trình soạn thảo văn bản rồi nhập lại.
- **Tệp TXT trong thư mục không được nhận**: quét thư mục chỉ nhận EPUB và PDF; với TXT hãy dùng "Nhập sách".
- **Thêm sách nói vào cuốn sách đã nhập**: nhấn giữ cuốn sách trong Sách và chọn "Nhập sách nói" — xem [Làm sao dùng sách nói?](/faq/audiobook.vi).
- **Sách và dữ liệu được lưu ở đâu**: khi nhập, nội dung sách được sao chép vào thư mục riêng của Fushi, nên sách nhập riêng lẻ vẫn dùng được kể cả khi bạn xóa tệp gốc; chi tiết ở [Dữ liệu của tôi được lưu ở đâu?](/faq/data.vi).

Chưa cài Fushi? Hãy chọn nền tảng của bạn trên [trang tải xuống](/vi/download).
