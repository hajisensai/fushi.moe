---
title: "Làm sao kết nối một galgame với Fushi để tra từ và tạo thẻ (Windows)?"
description: "Trên Windows, kéo file exe của game vào thư viện game rồi bấm \"Khởi chạy và thu thập\": Fushi sẽ móc hội thoại ra khỏi game và hiển thị trong một cửa sổ nổi — chạm vào chữ để tra, chạm dấu cộng để tạo thẻ, và thẻ tự động kèm giọng đọc của câu thoại đó cùng ảnh chụp màn hình. Những game mà hook không với tới có thể dùng chế độ OCR để đọc hội thoại từ màn hình. Fushi còn có thể tự đổi ngôn ngữ hệ thống và phóng to cửa sổ game cũ bằng Magpie; ngoài ra bạn có thể thử nghiệm phát trực tiếp game sang điện thoại hoặc thiết bị khác để chơi và tra từ."
category: "Trò chơi"
order: 86
date: 2026-11-30
lang: vi
---

Galgame gần như là chất liệu đắm chìm hoàn hảo: có âm thanh, hình ảnh và văn bản, mà văn bản lại được đưa ra từng câu một. Trước đây phải nối Textractor + Yomitan + ShareX / GSM thành một chuỗi; Fushi gộp cả chuỗi đó vào một mô-đun (**chỉ Windows**).

## Bước 1: thêm game

Thanh dưới **Trò chơi** → **Thêm trò chơi**, chọn file exe của game — hoặc kéo thẳng exe vào thư viện game. Game được thêm sẽ tự có ảnh bìa (từ thư mục game hoặc biểu tượng chương trình), và bạn có thể **Lấy siêu dữ liệu** để lấy tóm tắt và ảnh bìa từ VNDB, Bangumi hoặc DLsite, hoặc dán liên kết trang tác phẩm của một trong các trang đó để chọn đúng mục (xem [thu thập dữ liệu](/faq/scraping.vi)).

## Bước 2: khởi chạy và thu thập

Bấm **Khởi chạy và thu thập**: Fushi khởi động game, chèn thành phần hook và bắt đầu thu hội thoại. Nếu game đã chạy sẵn, dùng **Gắn và bắt đầu thu**.

Khi khởi chạy, Fushi xử lý song song hai việc:

- **Ngôn ngữ Nhật Bản**: nó đánh giá game có cần đổi locale hay không (có dấu hiệu Shift-JIS trong thư mục / file thực thi) và nếu cần thì khởi động ở locale tiếng Nhật qua Locale Emulator tích hợp — chỉ với game 32 bit. Chữ bị lỗi hoặc lỗi script? Trong cài đặt của game, đổi "Ngôn ngữ Nhật Bản" từ "Tự động" sang "Luôn bật" hoặc "Tắt"; bản Việt hóa / Trung hóa / Anh hóa phải dùng "Tắt", nếu không game sẽ sập khi khởi động.
- **Phóng to cửa sổ**: game cũ có độ phân giải gốc thấp; đặt "Nâng cấp cửa sổ trò chơi" thành **Tự động** trong cài đặt game, và Fushi dùng Magpie đi kèm để phóng cửa sổ ra toàn màn hình (nếu máy bạn đã chạy Magpie thì dùng cái của bạn; muốn chỉ dùng Magpie của riêng mình, chọn "Chỉ đã cài đặt"). Nếu nó không tự bật, nhấn **Win+Shift+A**. Dùng GPU và đặt riêng cho từng game.

## Bước 3: chọn luồng hội thoại

Hầu hết engine khi tiếp xúc lần đầu tạo ra nhiều **luồng văn bản** (hội thoại, tên nhân vật, thông báo hệ thống, rác lặp từng ký tự…); hãy chọn **luồng hội thoại sạch** trong bảng phiên và việc thu thập mới thật sự bắt đầu. Luồng đánh dấu "N câu có âm thanh" thường là hội thoại; bỏ qua những luồng đánh dấu "rác".

Với game mà engine không nhận ra (đã chèn nhưng hết thời gian chờ vẫn không có văn bản), bạn có thể dán một **mã đặc biệt** (H-code kiểu Textractor như `/HQN4@4CE90:game.exe`, thường tìm được trong cộng đồng; nó gắn với exe đó và được dùng lại lần sau). Cũng không có mã? Engine chưa được hỗ trợ — hãy chờ cập nhật hoặc dùng chế độ OCR bên dưới.

## Bước 4: đọc, tra từ và tạo thẻ trong cửa sổ nổi

Hội thoại hiện trong **lớp phủ hội thoại** nổi trên cửa sổ game:

- **chạm vào chữ để tra**, cùng cửa sổ bật lên như trong trình đọc;
- **dấu cộng để tạo thẻ**: thẻ mang câu thoại, **giọng đọc của nó** và ảnh chụp màn hình lúc đó, đi thẳng vào phần ôn tập của Fushi (hoặc Anki, nếu bạn dùng Anki);
- các nút của lớp phủ: theo dõi câu mới / khóa vị trí / luôn ở trên / cho phép nhấp xuyên xuống game / bật tắt nền (trong suốt, kiểu lời bài hát trên màn hình) / phát lại giọng của câu này / ghi lại giọng (lỡ mất? cho câu thoại phát lại trong game) / mở **bàn thu thập** (xem lại mọi câu của phiên này và tạo thẻ từ đó);
- phông chữ, cỡ chữ, màu, viền và độ mờ nền nằm trong các nhóm "Lớp phủ phụ đề" ở **Cài đặt → Trò chơi**;
- để nghe câu hiện tại được đọc bằng giọng tổng hợp (tiện cho câu không có lồng tiếng), hãy gán phím tắt toàn cục "Galgame: đọc to câu thoại hiện tại", dùng được khi game đang ở phía trước (trong **Cài đặt → Phím tắt → Toàn cục (ngoài ứng dụng)**).

Tiến thêm một bước là **tra từ trong game**: bỏ lớp phủ và chạm vào chữ ngay trên màn hình game. Tính năng này vẫn **đang thử nghiệm và chưa được xác minh trên engine nào**: KiriKiri (krkr), SiglusEngine và một số engine khác đã có cách triển khai, CMVS hỗ trợ tra khi giữ Shift, còn tình trạng thực tế của từng engine được liệt kê trong [Trình hook văn bản galgame của Fushi hỗ trợ những engine nào?](/faq/galgame-engines.vi). Một số game cần hiệu chỉnh vùng văn bản một lần (chạm vào ba ký tự thử trong game), và một cú nhấp trái thông thường cũng có thể làm hội thoại chạy tiếp hoặc kích hoạt một lựa chọn, nên hãy lưu ý rủi ro này trước khi dùng. Mục "Tra từ trong trò chơi" của bảng phiên hiển thị tình trạng của engine hiện tại.

## Game mà hook không với tới: chế độ OCR

Game online, game chạy trong trình giả lập và game có engine chưa được hỗ trợ lại không có mã đặc biệt có thể dùng **chế độ OCR** (từ 3.4.0): thay vì chèn vào game, Fushi liên tục nhận dạng một vùng hội thoại cố định trên màn hình. Trong bàn thu thập, chọn **Đọc lời thoại bằng OCR** và kéo một khung lên cửa sổ hội thoại (có thể chỉnh lại sau); các câu vẫn đến lớp phủ, nơi bạn có thể chạm để tra và tạo thẻ. Nếu chữ có viền hoặc độ tương phản thấp bị đọc sai, hãy bật "Nhị phân hóa chữ", cài đặt này được nhớ theo từng game.

## Giọng đọc đến từ đâu

Âm thanh câu trên thẻ ưu tiên lấy từ giọng của chính game (file tài nguyên hoặc bộ đệm phát của engine — sạch, không có nhạc nền); chỉ khi cả hai đều không được mới chuyển sang ghi âm hỗn hợp của hệ thống. Câu không có lồng tiếng vẫn tạo thẻ bình thường, chỉ là không có âm thanh.

## Chơi game PC trên điện thoại

**Phát trực tiếp game** (thử nghiệm): game và hook vẫn nằm trên PC Windows; hình ảnh và âm thanh được phát sang thiết bị khác (Android, iOS / iPadOS, macOS, Linux hoặc một PC Windows khác) cùng với hội thoại, bạn có thể chạm để tra (dùng từ điển của PC) và tạo thẻ (PC tạo thẻ rồi đưa vào phần ôn tập Fushi hoặc Anki của nó), trong khi thao tác chạm và tay cầm được gửi ngược về game.

1. Trước hết ghép đôi hai thiết bị bằng [Fushi Interconnect](/faq/interconnect.vi), trong cùng mạng cục bộ;
2. trên PC, bấm "Khởi chạy và thu thập" như thường lệ và bấm **Bắt đầu phát trực tiếp** trong không gian thu thập;
3. trên thiết bị nhận, mở **Trò chơi** (trên mọi nền tảng trừ Windows đó là ứng dụng khách phát trực tiếp; trên Windows là phần phát trực tiếp của trang game): nó liệt kê thư viện game của từng máy chủ và các luồng đang chạy — chạm **Tham gia**. Nếu PC bật "Cho phép khởi chạy từ xa", bạn cũng có thể khởi chạy game từ chế độ xem thư viện trên điện thoại và phát ngay.

Độ phân giải, tốc độ khung hình, bitrate, codec và phím tay cầm có thể chỉnh trong cài đặt phát; cảm ứng, chuột và tay cầm đều dùng được. Để biết đầy đủ các bước ghép đôi và cách tinh chỉnh chất lượng và thao tác nhập, xem [Tôi có thể chơi các galgame trên PC bằng điện thoại hoặc iPad không?](/faq/game-streaming.vi).

## Tình trạng hệ thống

Mục **Trạng thái hệ thống** trong bảng phiên cho biết ngay mắt xích nào đang thiếu: tiến trình game / cửa sổ game / nguồn văn bản / nguồn âm thanh / trình hỗ trợ hook / phóng to cửa sổ / đầu ra Anki. Mục nào đỏ thì mở ra xem lý do.

## Các tình huống thường gặp

- **Việc chèn bị chặn / thành phần không phản hồi**: thêm Fushi và game vào danh sách cho phép của phần mềm diệt virus và kiểm tra mục cách ly.
- **Game chạy với quyền cao hơn**: khởi động Fushi bằng quyền quản trị, rồi mới mở game.
- **Lệch số bit / lệch phiên bản**: đóng hẳn game rồi mở lại; nếu vẫn không được, chạy lại trình cài đặt Fushi (lần cập nhật trước game đang mở nên không thay được file thành phần).
- **Đã chèn nhưng không có văn bản**: engine chưa được hỗ trợ — thử mã đặc biệt (bước 3), nếu không thì chuyển sang chế độ OCR hoặc chờ hỗ trợ.
- **Chữ bị lỗi**: đặt ngôn ngữ Nhật Bản thành "Luôn bật"; game 64 bit không đổi được — hãy cài locale tiếng Nhật cho toàn hệ thống.
- **Phiên thu thập trước vẫn còn treo**: khởi động lại game một lần.
- **"Chưa tìm thấy cửa sổ, không thể chụp màn hình"**: bình thường; nó sẽ gắn vào ngay khi cửa sổ xuất hiện.
