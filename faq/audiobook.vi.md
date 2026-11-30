---
title: "Dùng sách nói trong Fushi như thế nào? Làm sao đồng bộ sách nói tiếng Nhật với văn bản EPUB để vừa đọc vừa nghe?"
description: "Trong Fushi, sách nói = văn bản sách (EPUB / TXT / PDF) + âm thanh đọc + một tệp phụ đề (SRT / VTT / ASS / LRC, v.v.) căn chỉnh hai thứ với nhau. Có đủ ba thứ là bạn có thể đọc theo: câu hiện tại được tô sáng, chạm vào một câu sẽ tua âm thanh tới đó, và thẻ tạo ra mang theo giọng đọc của câu ấy. Chưa có phụ đề? Hãy tạo bằng phiên âm trên thiết bị. Không có sách? Chỉ cần phụ đề + âm thanh."
category: "Giá sách"
order: 60
date: 2026-11-30
lang: vi
---

## Mỗi phần làm gì

Một "sách nói" trong Fushi là ba thứ ghép lại:

| | Là gì | Làm gì |
|---|---|---|
| **Sách** | EPUB (hoặc TXT và các định dạng khác chuyển được sang văn bản; từ 3.4.0 còn có PDF có lớp văn bản) | Văn bản: bố cục, furigana, chương; tra từ dựa vào đây |
| **Âm thanh** | Giọng đọc MP3 / M4B / M4A, mỗi chương một tệp hoặc cả cuốn một tệp | Âm thanh |
| **Phụ đề** (tệp căn chỉnh) | SRT / VTT / ASS / SSA / LRC — cùng loại tệp với phụ đề video và lời bài hát | **Nối âm thanh với văn bản**: từ giây X đến giây Y là đang đọc câu này |

Sách và âm thanh không biết nhau — sách chỉ là văn bản, âm thanh chỉ là tiếng. Phụ đề là cây cầu: mỗi dòng có một mốc thời gian và một câu; Fushi tìm câu đó trong EPUB và biết được **câu này nằm ở giây nào của âm thanh**.

Phụ đề lấy từ đâu? Khác với video, sách nói hiếm khi có sẵn. Hoặc gói bạn tải đã kèm một tệp SRT đã căn chỉnh cạnh âm thanh (cộng đồng thường chia sẻ chúng cùng nhau), hoặc bạn tạo bằng tính năng phiên âm của Fushi (xem mục "Chưa có phụ đề: hãy phiên âm một bản" bên dưới).

## Chế độ sách nói: vừa đọc vừa nghe

Khi đã có đủ ba thứ, mở bảng sách nói trong trình đọc (phím tắt / thanh dưới) là bạn đang "vừa nghe vừa đọc":

- **câu hiện tại được tô sáng** khi phát và trang tự lật;
- **chạm vào bất kỳ câu nào** để âm thanh nhảy tới đó; các nút câu trước / câu sau, phím tắt và phím âm lượng của điện thoại chuyển từng câu một;
- các từ trong câu vẫn **chạm để tra và nhấn dấu cộng để tạo thẻ**; thẻ mang theo **âm thanh của câu đó**;
- chọn một đoạn để **xuất video clip** (âm thanh + văn bản của đoạn đó, tối đa 5 phút);
- nếu giọng đọc và phần tô sáng luôn lệch nhau (luôn hơi sớm hoặc hơi muộn), **Đồng bộ A/V** chỉnh độ lệch chung của cuốn sách này (bước ±50 ms / ±1 giây), áp dụng ngay cho việc tô sáng, nhảy khi chạm và các đoạn clip tạo thẻ;
- **Chế độ lời bài hát** (chế độ riêng từ 3.4.0): văn bản được dàn theo từng câu và cuộn theo giọng đọc, vị trí đọc và thống kê được tính theo câu — tiện để liếc dòng hiện tại khi chủ yếu là nghe; xem [bài về các chế độ đọc](/faq/reader-modes.vi);
- **Sách PDF** cũng có thể có sách nói: khi phát, câu hiện tại được tô sáng trên trang PDF, câu trải qua hai trang được vẽ ở cả hai, và trang tự lật;
- khi bật **Tiếp tục phát sau khi thoát**, việc phát vẫn tiếp tục ở nền khi bạn rời trình đọc; cùng với **phụ đề nổi** (câu hiện tại lơ lửng trên các ứng dụng khác, chạm để tra từ, bật trong cài đặt "Nghe") và thông báo phương tiện, nó hoạt động như tài liệu nghe thuần túy.

### Nhập sách

Hộp thoại **Nhập sách** trong thư viện (bước "Nhập sách kèm âm thanh" khi làm quen ban đầu cũng chính là nó) nhận cả ba cùng lúc: **Chọn EPUB**, **Chọn tệp phụ đề**, **Chọn tệp âm thanh** / **Chọn thư mục âm thanh** (chọn nhiều, ghép với các chương theo thứ tự tên tệp). Để gắn âm thanh cho sách đã có trong thư viện, **nhấn giữ sách trên kệ → Nhập sách nói** rồi chọn âm thanh và tệp căn chỉnh.

- Mặc định âm thanh được sao chép vào thư mục riêng của Fushi; hãy tick **Tham chiếu tệp gốc** để phát từ đường dẫn gốc mà không sao chép — tiết kiệm dung lượng, nhưng nếu tệp bị di chuyển thì sách sẽ hỏng (sửa bằng "Di chuyển tệp").
- Ngay sau khi nhập, Fushi chạy **đối khớp**: tìm xem từng dòng rơi vào đâu trong văn bản và hiển thị tỷ lệ khớp trên bảng. Trên 80% là suôn sẻ; thấp hơn thì xem bên dưới.

### Tỷ lệ khớp thấp

Tab **Tài nguyên** của bảng sách nói có "Khớp lại":

- **Cửa sổ tìm kiếm**: mỗi dòng được tìm trước bao nhiêu ký tự trong văn bản. Mặc định ổn khi phụ đề và văn bản cùng thứ tự; nếu giọng đọc bỏ qua phần mở đầu hoặc phụ đề thiếu một đoạn thì hãy nới rộng; quá rộng thì các dòng nhiễu ngắn ("はい", "ええ") sẽ kéo con trỏ đi lạc.
- **Ngưỡng tương đồng**: độ tương đồng tối thiểu cho các khớp gần đúng. Hạ xuống khi giọng đọc lệch khỏi văn bản (số, biến thể kanji, chỉnh sửa theo văn nói); quá thấp thì sẽ khớp sai.
- **Tự động khớp**: thử nhiều cửa sổ và giữ cửa sổ có tỷ lệ trúng tốt nhất.

"Mọi cửa sổ đều được 0" thường có nghĩa là **phụ đề và sách không thuộc về nhau** — khác ấn bản, hoặc EPUB không có văn bản chương (ảnh quét).

## Chưa có phụ đề: hãy phiên âm một bản

Chỉ có sách và âm thanh, không có tệp căn chỉnh? Hãy để Fushi **nghe âm thanh và viết phụ đề**. Khi nhập, chọn **Tạo bởi phiên âm trên thiết bị** làm nguồn phụ đề, hoặc nhấn **Tạo phụ đề trên thiết bị** trong bảng:

1. Chọn **ngôn ngữ nói** (ja cho tiếng Nhật); lần đầu bạn **tải một mô hình**: mô hình nhẹ chạy được cả trên điện thoại lẫn máy tính; mô hình lớn chính xác hơn — nên dùng trên máy tính, có GPU rời thì càng tốt. GPU được dùng tự động, có thể ép dùng CPU; trên Mac / iOS bạn cũng có thể chọn **Giọng nói hệ thống (Apple)** để khỏi dùng mô hình của Fushi.
2. **Bắt đầu phiên âm**. Cả cuốn sách mất một lúc — nhanh gấp nhiều lần thời gian thực trên GPU máy tính, có thể chậm hơn thời gian thực trên điện thoại. Bạn có thể **Tạm dừng**; tiến độ được giữ lại, và chọn lại cùng các tệp âm thanh sau đó sẽ tiếp tục.
3. Xong thì nhấn **Dùng phụ đề** để khớp ngay với văn bản; **Xuất tệp phụ đề** để giữ bản sao hoặc chia sẻ. Với sách nói đã thiết lập, sau này bạn cũng có thể xuất phụ đề nó đang dùng thành tệp.

Phiên âm chạy hoàn toàn trên thiết bị; không có gì được tải lên. Nếu đã thiết lập máy chủ [Kết nối Fushi](/faq/interconnect.vi), mục **Chạy trên** có thể chọn máy chủ, để PC (hoặc fushi_server trên NAS) làm thay điện thoại.

Bản thân văn bản phiên âm không quá quan trọng — nó chỉ dùng để **định vị** câu; thứ bạn đọc vẫn là bản gốc EPUB. Vài lỗi nhận dạng không làm giảm tỷ lệ khớp.

Sách nói tải về thường chỉ có âm thanh. Bật "Tự động phiên âm sách nói đã tải xuống" trong **Cài đặt → Nghe**, các bản tải đó sẽ được xếp hàng phiên âm trên thiết bị rồi tự động thêm vào thư viện (căn chỉnh nếu có văn bản sách, nếu không thì dựng thành sách phụ đề; mô hình giọng nói còn thiếu sẽ được tải tự động), tiến độ nằm trong các tác vụ ở **Duyệt → Tải xuống**.

## Không có sách: chỉ phụ đề + âm thanh

Ngược lại — có âm thanh và phụ đề nhưng không có EPUB — cũng đọc được: trong "Nhập sách" chỉ chọn phụ đề và âm thanh rồi đặt tiêu đề, Fushi sẽ **dựng lại một cuốn sách từ văn bản phụ đề** (xếp vào "Sách nói phụ đề"). Phân trang, tô sáng, tra từ và tạo thẻ đều dùng được; chỉ mất bố cục gốc và furigana, và lỗi chính tả trong phụ đề hiện nguyên như vậy. Sau này có EPUB, bạn có thể thay bằng sách thật từ menu sách và khớp lại; phụ đề mới được áp dụng bằng "Nhập lại", việc này dựng lại văn bản.

## Không có sách nói: cứ đọc

Chỉ có sách vẫn dùng tốt: nhập EPUB và đọc bình thường — tra từ, tạo thẻ và đồng bộ tiến độ đều hoạt động, chỉ thiếu âm thanh và việc bám theo câu. Có thể thêm âm thanh và phụ đề sau, hoặc thêm âm thanh rồi phiên âm — tiến độ và các thẻ bạn đã tạo vẫn được giữ nguyên.

## Bên lề: ghép hàng loạt

Nếu bạn có một thư mục tệp phụ đề / văn bản, hãy thêm nó vào **Cài đặt → Nghe → Thư viện tài liệu sách nói** với tên tệp theo mã tác phẩm; từ đó, mỗi khi tải xong một sách nói, Fushi sẽ tìm ở đó phụ đề và văn bản tương ứng rồi ghép lại, không cần nhập thủ công từng cuốn.

## Tìm tài liệu ở đâu

Fushi đọc EPUB / TXT **không DRM** và các tệp âm thanh thông thường. Nguồn hợp pháp chia làm ba nhóm:

- **Mua**: tệp từ các cửa hàng sách điện tử và sách nói lớn (BookWalker, Kindle, honto, Audible…) hầu hết có DRM, Fushi không mở được; trước khi mua, hãy chắc chắn bạn tải được EPUB và âm thanh **không DRM** — ví dụ các tác phẩm trên BOOTH hoặc cửa hàng riêng của một số nhà xuất bản.
- **Phạm vi công cộng**: [Aozora Bunko](https://www.aozora.gr.jp/) cho văn bản cùng [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) cho giọng đọc — hầu hết tác phẩm kinh điển đều có ở đó, rất hợp để tập phiên âm và căn chỉnh.
- **Tự làm**: bất kỳ cuốn sách nào kèm bất kỳ giọng đọc nào (kể cả bạn bè đọc) đều có thể căn chỉnh bằng phiên âm.

## Các tình huống thường gặp

- **"Chỉ có âm thanh — vẫn cần một tệp căn chỉnh (phụ đề) để mở như sách"**: bản tải chỉ có âm thanh; nhấn "Thêm tệp căn chỉnh" và chọn một phụ đề, hoặc phiên âm một bản.
- **Thiếu tệp âm thanh**: ở chế độ tham chiếu, các tệp gốc đã bị di chuyển; dùng "Di chuyển tệp" để trỏ lại.
- **Phần tô sáng nhảy sang đoạn khác khi phát**: tỷ lệ khớp quá thấp — khớp lại từ tab Tài nguyên, hoặc phụ đề và sách là hai ấn bản khác nhau.
- **Xóa sách nói** chỉ xóa âm thanh và phụ đề căn chỉnh mà Fushi đã sao chép; bản thân cuốn sách, tiến độ đọc và các tệp gốc bạn đã chọn khi nhập đều được giữ nguyên.

Manga cũng có thể có bản lồng tiếng — xem [Manga lồng tiếng là gì?](/faq/voiced-manga.vi).
