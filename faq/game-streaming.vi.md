---
title: "Tôi có thể chơi galgame trên PC từ điện thoại hoặc iPad, vừa chơi vừa tra từ và tạo thẻ không?"
description: "Có, với tính năng phát trực tiếp game của Fushi (thử nghiệm): game và hook văn bản vẫn nằm trên PC Windows, còn hình ảnh, âm thanh và lời thoại được phát tới điện thoại hoặc máy tính bảng đã ghép nối. Chạm vào lời thoại để tra từ (dùng từ điển của PC) và tạo thẻ (PC tạo thẻ và ghi vào phần ôn tập riêng của Fushi hoặc Anki); thao tác chạm và tay cầm được gửi ngược về game, và bạn thậm chí có thể khởi chạy game trên PC từ xa bằng điện thoại."
category: "Trò chơi"
order: 87.5
date: 2026-11-30
lang: vi
---

Hook văn bản galgame chỉ hoạt động trên Windows (xem [Làm sao để hook một galgame vào Fushi?](/faq/galgame.vi)), nhưng nhiều người lại thích chơi khi nằm với điện thoại hoặc iPad. **Phát trực tiếp game** của Fushi được làm đúng cho nhu cầu đó: game vẫn chạy trên PC và hook vẫn thu lời thoại trên PC, còn Fushi đẩy hình ảnh và âm thanh của cửa sổ game, cùng với lời thoại đã hook, sang một thiết bị khác. Ở đó bạn xem, nghe, chạm vào từ để tra và tạo thẻ, còn thao tác chạm và tay cầm của bạn được gửi ngược về game trên PC.

Tính năng hiện đang ở mức **thử nghiệm**: âm thanh/video, đồng bộ lời thoại và tra từ đã được chạy thử trên game thật với thiết bị Android, nhưng các bước kiểm tra đầu cuối về việc đầu vào thực sự có tác dụng, khởi chạy từ xa và ghi thẻ thật vẫn chưa hoàn tất hết. Rất hoan nghênh báo cáo sự cố qua [phản hồi](/faq/feedback.vi).

## Nó hoạt động thế nào, mỗi bên làm gì?

Hiểu cách phân chia sẽ giúp tránh nhiều nhầm lẫn:

- **PC Windows (máy chủ)**: chạy game, chèn hook, thu hình ảnh của cửa sổ game và âm thanh của game, giữ các từ điển — và tạo thẻ, ghi vào đích tạo thẻ của PC (mặc định là phần ôn tập của Fushi, hoặc Anki kết nối với PC nếu bạn dùng Anki);
- **Điện thoại / máy tính bảng (máy nhận)**: chỉ hiển thị hình ảnh, phát âm thanh, hiện lời thoại và gửi đầu vào. Máy nhận **không cần cài từ điển nào** — từ bạn chạm vào được gửi tới PC, tra bằng từ điển của PC rồi kết quả được gửi lại;
- **Kết nối**: hai thiết bị được ghép nối bằng [Fushi Interconnect](/faq/interconnect.vi), thương lượng qua kết nối mã hóa, rồi phát âm thanh và video trực tiếp qua **mạng cục bộ**. Hiện chưa hỗ trợ phát qua internet (không có máy chủ chuyển tiếp), nên điện thoại và PC phải cùng một mạng LAN.

Thứ được phát là **đúng cửa sổ game đó**, không phải toàn bộ màn hình nền: luồng vẫn tiếp tục khi các cửa sổ khác che game (thu nhỏ cửa sổ sẽ dừng luồng). Một luồng chỉ phục vụ một thiết bị nhận tại một thời điểm.

## Thiết bị nào có thể làm máy nhận?

Mô-đun Trò chơi có hai dạng tùy theo nền tảng:

- **Windows**: thư viện game cục bộ cùng không gian làm việc của hook văn bản; trang game cũng có mục **Truyền phát**, nên một PC Windows có thể làm máy nhận cho một PC Windows khác;
- **Android, iOS / iPadOS, macOS** (và bản Linux): mô-đun Trò chơi là ứng dụng khách phát trực tiếp, với phụ đề “Khởi chạy game trên PC của bạn và phát trực tiếp về đây”.

Vì vậy máy chủ luôn là PC Windows, còn máy nhận có thể là điện thoại, máy tính bảng hoặc Mac. Thiết bị Android có màn hình thứ hai (máy chơi game cầm tay hai màn hình như AYN Thor, hoặc điện thoại gắn màn hình ngoài) cũng có thể đặt “Màn hình thứ hai” thành “Tự động” trong “Cấu hình điều khiển”: game chiếm màn hình này, còn dòng hiện tại và từ điển chuyển sang màn hình kia. Bản iOS thiếu một vài tính năng trực tuyến để tuân thủ App Store (xem [Bản iOS thiếu những gì?](/faq/ios-limits.vi)), nhưng ứng dụng khách phát trực tiếp game vẫn được giữ lại.

## Kết nối lần đầu như thế nào?

1. **Ghép nối**: ghép nối điện thoại và PC như mô tả trong [Fushi Interconnect](/faq/interconnect.vi). Nếu trang game của máy nhận báo chưa có máy chủ Windows nào được ghép nối, hãy nhấn **Mở cài đặt Interconnect** để thực hiện.
2. **Bật mã hóa trên máy chủ**: trong cài đặt interconnect trên Windows, bật **Mã hóa Interconnect (HTTPS/TLS)**. Nếu không, máy nhận sẽ báo máy chủ đã tắt HTTPS.
3. **Giữ mô-đun Trò chơi luôn bật trên máy chủ**: phía Windows cần bật mô-đun “Trò chơi”; nếu không, máy nhận sẽ báo máy chủ không có thư viện game.
4. **Bắt đầu phát trên PC**: **Khởi chạy và thu thập** một game như bình thường (chỉ phát được khi hook đã kết nối — nếu không, bạn sẽ được nhắc hãy khởi chạy trước một game có phiên Hook đang hoạt động), rồi nhấn **Bắt đầu phát trực tiếp** trong không gian làm việc thu thập; trạng thái chuyển thành “Đã bật phát trực tiếp. Đang chờ thiết bị được ghép nối.”
5. **Tham gia trên điện thoại**: mở trang **Trò chơi** của máy nhận. Trang này liệt kê từng máy chủ (“Trực tuyến · N game”) và các phiên **Đang phát** — nhấn **Tham gia**.

Trong cài đặt interconnect của Fushi cũng có mục “Tham gia luồng game”.

## Khởi chạy game PC trực tiếp từ điện thoại

Nếu bạn không muốn mỗi lần đều đi tới PC để nhấn “Khởi chạy và thu thập”, hãy bật **Cho phép khởi chạy từ xa** trong cài đặt interconnect trên Windows (mặc định tắt): các thiết bị đã ghép nối khi đó có thể chọn một game từ thư viện của máy chủ rồi khởi chạy và phát ngay. Điện thoại lần lượt hiện “Đang khởi động game…”, “Đang chờ cửa sổ game…” và “Đang kết nối tới luồng…”.

Một số thông báo thường gặp:

- “Khởi chạy từ xa đang tắt trên máy chủ này”: bật công tắc nói trên ở PC; kể cả khi không bật, bạn vẫn có thể tham gia các luồng đã bắt đầu trên PC;
- “Máy chủ đang chạy một game khác”: mỗi lúc chỉ chạy một game — hãy đóng nó trên PC, hoặc cứ tham gia luồng của nó;
- “Máy chủ thiếu trình hỗ trợ thu hình”: cần cài lại hoặc cập nhật Fushi trên PC;
- “Game đã khởi động, nhưng cửa sổ của nó không xuất hiện kịp thời”: các game có launcher, thông báo cập nhật hoặc tải chậm sẽ như vậy; hãy ra xem PC.

Phiên khởi chạy từ xa được dành riêng cho thiết bị đã khởi chạy nó.

## Chơi, tra từ và tạo thẻ trên điện thoại như thế nào?

- **Lời thoại**: bên cạnh hình ảnh là bảng **Dòng hiện tại** — thanh bên khi để ngang, bảng dưới khi để dọc. Bạn có thể kéo để đổi kích thước, hoặc thu gọn bằng “Hiện hoặc ẩn từ điển” để chỉ thấy hình ảnh.
- **Tra từ**: chạm vào một ký tự trong dòng, đoạn văn bản từ vị trí đó sẽ được chuyển cho các từ điển của PC; cửa sổ bật lên giống với cái dùng cho phụ đề video. Khi có bàn phím gắn kèm, bạn cũng có thể di chuyển con trỏ trong dòng và nhấn Enter để tra.
- **Tạo thẻ**: nhấn dấu cộng trong kết quả tra, thẻ sẽ do **PC** tạo và ghi vào **đích tạo thẻ của PC** (phần ôn tập của Fushi hoặc Anki) — bạn sẽ thấy “Đã tạo thẻ trên máy chủ”. Thẻ dùng ảnh chụp màn hình lấy cho dòng đó và giọng đọc của dòng đó (nếu có); nếu không có giọng khớp, thẻ được ghi không kèm âm thanh câu, tuyệt đối không dùng giọng của dòng khác. Nếu dòng đã trôi qua từ lâu, bạn sẽ được báo rằng nó đã hết hiệu lực trên máy chủ và nên tra dòng hiện tại.
- **Chạm**: có hai chế độ, chuyển từ menu — **chạm trực tiếp** (chạm ở đâu thì nhấp ở đó trong game; chạm hai ngón là nhấp chuột phải, kéo hai ngón là cuộn) và **bàn di chuột (trackpad)** (di chuyển con trỏ như trên bàn di chuột của laptop, chạm để nhấp chuột trái).
- **Tay cầm**: có thể hiện tay cầm ảo trên màn hình (“Hiện hoặc ẩn nút điều khiển”), và **Cấu hình điều khiển** cho phép gán lại nút chỉ cho phiên phát này; tay cầm vật lý và bàn phím rời cũng dùng được, ngoài ra còn có bàn phím ảo. Một số game không nhận thao tác chạm để nhấp, khi đó bạn sẽ được nhắc dùng các nút của tay cầm. Nút “Game / Tra cứu” trên màn hình đổi chức năng của tay cầm: ở chế độ **Tra cứu**, ←→ di chuyển trong dòng, A để tra, ↑↓ chuyển mục từ, Y để tạo thẻ, X phát âm thanh và B quay lại game.
- **Âm thanh**: tắt hoặc bật âm thanh game bất cứ lúc nào; trong cài đặt luồng còn có **Âm lượng luồng truyền** (chỉ khuếch đại âm thanh game nhỏ trên thiết bị này) và **Tắt tiếng máy chủ** (tắt loa của PC trong khi luồng vẫn giữ âm thanh).

## Hình giật hoặc đầu vào không phản hồi — có thể chỉnh gì?

**Cài đặt luồng** (có nút “Khuyến nghị” để đặt lại mọi thứ) cho phép bạn chỉnh:

- **Giới hạn độ phân giải**: từ 360p đến 4K, mặc định 1080p, không bao giờ phóng to vượt quá kích thước cửa sổ game trên máy chủ;
- **Tốc độ khung hình**: 30 / 60 / 90 / 120, mặc định 60; màn hình galgame phần lớn là tĩnh nên 30 thường là đủ;
- **Tốc độ bit**: 0,5–150 Mbps, mặc định 20 Mbps; **Bitrate thích ứng** được bật theo mặc định, bắt đầu từ một nửa tốc độ bit rồi tăng dần;
- **Khi băng thông thiếu**: Cân bằng / Giữ tốc độ khung hình / Giữ độ phân giải, mặc định Giữ độ phân giải — với game nhiều chữ, giữ độ phân giải sẽ giữ chữ sắc nét;
- **Codec video**: Tự động / H.264 / VP8 / VP9 / AV1, áp dụng từ lần kết nối sau và tự động quay về lựa chọn dự phòng nếu thiết bị không giải mã được;
- **Đầu vào cửa sổ game**: mặc định là **Chỉ cửa sổ** (game có thể ở chế độ nền và đầu vào đi thẳng vào cửa sổ của nó); một số engine bỏ qua đầu vào khi ở nền, nên nếu chạm không có tác dụng, hãy chuyển sang **Đưa lên trước**.

Bật “Hiện thống kê hiệu năng” để xem độ phân giải, tốc độ khung hình, tốc độ bit, tỷ lệ mất gói và số khung hình bị bỏ thực tế. Khi thấy “Đầu vào không được gửi tới”, hãy xem lý do đi kèm: cửa sổ game bị thu nhỏ hoặc bị ẩn, hoặc cần đưa lên trước. Luồng tự động dừng khi cửa sổ bị thu nhỏ trên PC, game đóng, phiên hook kết thúc, hoặc không có máy nhận nào hoạt động trong 10 phút.

Chưa có Fushi? Cả máy chủ Windows lẫn ứng dụng trên điện thoại đều có ở [trang tải xuống](/vi/download). Nếu bạn muốn thẻ tra từ hiện ngay trên màn hình game ở PC, xem [Hook văn bản galgame của Fushi hỗ trợ những engine nào?](/faq/galgame-engines.vi).
