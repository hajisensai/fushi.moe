---
title: "Làm sao tra từ trong trình duyệt? Tra từ bằng Shift là gì?"
description: "Khi đã cài tiện ích trình duyệt của Fushi, chỉ cần giữ Shift và di chuột lên một từ trên bất kỳ trang web nào là từ điển của Fushi hiện ra, kèm tạo thẻ chỉ một cú nhấp vào phần ôn tập của Fushi (hoặc Anki) — cùng thói quen như Yomitan. Tiện ích chạy trên các trình duyệt Chromium như Chrome / Edge trên Windows, macOS và Linux, và trên Vivaldi cho Android; hoặc dùng Trình duyệt tích hợp sẵn của Fushi, nơi bạn chạm vào từ trên trang web để tra. Có kèm các bước cài đặt."
category: "Tiện ích trình duyệt"
order: 110
date: 2026-11-30
lang: vi
---

## Trước hết, "tra từ bằng Shift"

Trong trình đọc và trình phát video của Fushi, bạn tra một từ bằng cách **chạm** vào nó. Nhưng trên trang web, nhấp chuột dùng để mở liên kết, bấm nút và chọn văn bản, nên không thể làm cử chỉ tra từ. Các công cụ tra từ cho trình duyệt ([Yomitan](https://yomitan.wiki/), trước đây là Yomichan) đã chọn một thói quen khác:

> **Giữ Shift và di chuột lên một từ** — từ điển hiện ra; thả Shift hoặc di chuột đi chỗ khác thì nó đóng. Không cần nhấp, không cần chọn.

Người dùng Yomitan đã quen tay; người mới thì tưởng tiện ích bị hỏng — thật ra nó đang chờ Shift.

Ba nơi trong Fushi, ba cách kích hoạt:

| Ở đâu | Cách làm |
|---|---|
| Trình đọc trong ứng dụng, phụ đề video / anime, manga | **Chạm** vào từ (trên máy tính bạn cũng có thể bật "Tra cứu khi di chuột" trong Cài đặt → Tra từ — để chuột dừng trên một từ là tra từ đó) |
| Trang web trong mô-đun "Trình duyệt" tích hợp của Fushi | **Chạm** vào từ (công tắc "Chạm để tra" trên thanh công cụ) |
| **Phụ đề Fushi** mà tiện ích phủ lên video ở các trang phát trực tuyến | **Chạm** và **di chuột kèm Shift** đều dùng được (bật tra tự động cho phụ đề phủ trong phần cài đặt của tiện ích thì không cần Shift) |
| Tiện ích trình duyệt (văn bản trên bất kỳ trang web nào) | **Di chuột kèm Shift** |

## Tiện ích trình duyệt: tra từ trên mọi trang web

Fushi có tiện ích trình duyệt riêng, cho phép bạn tra từ và tạo thẻ trên bất kỳ trang web nào bằng các từ điển của ứng dụng. Trên máy tính (Windows / macOS / Linux), tiện ích được cài vào các trình duyệt Chromium như Chrome / Edge; trên Android thì cài vào Vivaldi (Chrome cho Android không hỗ trợ tiện ích); iOS không có tiện ích — hãy dùng Trình duyệt tích hợp của ứng dụng.

### Cài đặt

**Cài đặt → Dịch vụ cục bộ → Tiện ích mở rộng**, làm theo hướng dẫn cài đặt trên trang (các bước dưới đây dành cho máy tính):

1. Bấm **Chuẩn bị tệp tiện ích mở rộng**. Fushi bật dịch vụ tra từ (máy chủ Fushi API), giải nén tiện ích tại máy và sao chép đường dẫn thư mục vào bảng nhớ tạm.
2. Mở `chrome://extensions` trên thanh địa chỉ (với Edge là `edge://extensions`).
3. Bật **Chế độ nhà phát triển** ở góc trên bên phải.
4. Bấm **Tải tiện ích đã giải nén**, dán đường dẫn vừa sao chép và chọn thư mục đó.
5. Quay lại Fushi và bấm **Kiểm tra kết nối**; thấy "Tiện ích mở rộng đã kết nối" là xong. Không cần cấu hình gì thêm — thông tin kết nối được ghi tự động.

**Android**: hai bước đầu trở thành "Cài Vivaldi" và "Trong Vivaldi, chạm nút Tiện ích trên thanh địa chỉ, chọn Quản lý tiện ích, rồi bật Chế độ nhà phát triển"; các tệp tiện ích nằm ở Download › Fushi (Fushi cần quyền truy cập mọi tệp). Tiện ích trao đổi với Fushi trên chính điện thoại đó, nên hãy để Fushi chạy nền trong khi tra từ.

Để chắc chắn, bấm **Mở trang thử**: một trang do chính Fushi phục vụ; biểu tượng tiện ích ở góc trên bên phải sẽ mở một bảng, và giữ Shift trên một từ trong câu mẫu thì từ điển sẽ hiện ra.

### Cách dùng

- **Giữ Shift, di chuột lên một từ** → hiện cùng cửa sổ từ điển như trong ứng dụng (cùng từ điển, cùng bố cục).
- Bấm dấu **cộng** trong cửa sổ để tạo thẻ; cả câu được ghi lại và thẻ đi vào [phần ôn tập của Fushi](/faq/srs.vi) (mặc định) hoặc Anki mà bạn đã kết nối, tùy theo **Đích tạo thẻ** trong **Cài đặt → Tạo thẻ**.
- Trong phần định nghĩa còn từ lạ khác? Giữ Shift trên nó — các lần tra lồng nhau được.
- Kích thước cửa sổ nằm ở **Cài đặt → Tra từ** ("Chiều rộng tối đa popup tiện ích" / "Chiều cao tối đa popup tiện ích") và có thể khác với cửa sổ trong ứng dụng.

### Không cài được / không phản hồi

- **"Máy chủ tra cứu tắt"**: bật "Máy chủ Fushi API" trên trang tiện ích, hoặc bấm lại "Chuẩn bị tệp tiện ích mở rộng".
- **Cổng 19633 đang được dùng**: nhiều khả năng là thành phần yomitan-api (một tiến trình Python) do một bản Yomitan bạn cài trước đó khởi chạy. Fushi sẽ báo cho bạn; hãy kết thúc tiến trình đó trực tiếp, hoặc tắt Yomitan API trong cài đặt nâng cao của Yomitan rồi khởi động lại máy chủ của Fushi.
- **"Tiện ích đã tải trong trình duyệt không phải phiên bản mới nhất"**: một bản cập nhật Fushi đã làm mới các tệp tiện ích; bấm "Tải lại" ở tiện ích tại `chrome://extensions`.
- **Một số trang không lấy được từ**: văn bản vẽ trên canvas hoặc nằm trong ảnh (một số trang manga, bản xem trước PDF) thì tiện ích không đọc được — đó là điều bình thường.
- Đóng Fushi sẽ ngắt kết nối của tiện ích — nó truy vấn các từ điển trong Fushi cục bộ của bạn.

## Video trên web: phụ đề Fushi của tiện ích

Trên các trang phát trực tuyến, YouTube và tương tự, tiện ích cho phép bạn xem và tra từ ngay trong trình duyệt:

- **Hiện phụ đề Fushi trên video**: đường phụ đề hiện tại được phủ lên video; chạm hoặc di chuột kèm Shift lên một từ để tra. Kéo phụ đề đến bất cứ đâu và đổi kích thước; với phụ đề từng chữ như phụ đề tự động của YouTube, "thay phụ đề gốc của trang" sẽ hiển thị cả câu. Giao diện phụ đề (phông chữ, màu, nền) đặt trong phần cài đặt của tiện ích, gồm cả các phông trong thư viện phông của Fushi.
- **Thanh bên phụ đề**: trên Netflix, YouTube, TVer, Bilibili.tv, Hulu (Nhật Bản) và Prime Video, phụ đề của cả tập được tự động lấy vào danh sách phụ đề — mở từ menu thanh công cụ và nhấp một dòng để nhảy tới đó; các trang khác dùng cách lấy chung. Trong các nút điều khiển của trình phát trên trang cũng có một nút Fushi.
- **Trang không có phụ đề tiếng Nhật?** Tìm phụ đề trực tuyến (Jimaku / OpenSubtitles / AJATT) trong bảng phụ đề của tiện ích, hoặc kéo tệp SRT / ASS / VTT thả lên video.
- **Tạo thẻ**: tạo thẻ từ cửa sổ tra từ và thẻ sẽ vào hàng đợi; sau đó hãy tạo các thẻ trong hàng đợi từ menu tiện ích (kèm ảnh và âm thanh của dòng đó).
- Xem video trên web được tính vào thời gian đắm mình của bạn trong Fushi.

Nếu không muốn cài tiện ích, hãy mở trang video trong **Trình duyệt** riêng của Fushi (thanh dưới): trang xem được chuyển cho trình phát của Fushi cùng phụ đề Fushi, tra từ và tiến độ xem; xem [có thể học tiếng Nhật từ YouTube với Fushi không](/faq/youtube.vi).

## Đã dùng Yomitan?

Hai bên có thể cùng tồn tại, hoặc bạn giữ một:

- **Cứ giữ Yomitan cho trang web** nếu muốn — tiện ích của Fushi chỉ là một lựa chọn thay thế; cả hai đều dùng Shift, nên nếu cài cả hai bạn sẽ thấy hai cửa sổ; hãy giữ một cái để tra từ trên web.
- Để **các công cụ nói giao thức yomitan-api** (GameSentenceMiner và tương tự) truy vấn từ điển của Fushi: bật máy chủ Fushi API trong **Cài đặt → Dịch vụ cục bộ** (cổng 19633, khóa tùy chọn) và trỏ công cụ tới đó.
- Các công cụ lấy văn bản như Textractor / LunaTranslator / mpv có thể đẩy văn bản thẳng vào "Texthooker (nhận văn bản)" của Fushi (kết nối tới WebSocket của chúng trong nhóm "Tích hợp bên ngoài" của Cài đặt → Tra từ) để tra từng từ và tạo thẻ ngay trong Fushi — không cần trang texthooker + Yomitan.

## Ngoài trình duyệt

- **Tra từ toàn cục trên Windows / macOS / Linux**: chọn một từ trong bất kỳ ứng dụng nào và nhấn "App-external lookup hotkey" (**Cài đặt → Chung → Bàn phím và tay cầm → Phím tắt → Toàn cục (ngoài ứng dụng)**); thẻ tra từ mở ngay cạnh con chuột. Trên macOS, lần đầu hãy cấp cho Fushi quyền Trợ năng. Cùng nhóm đó còn có "Đưa lên trước và mở trang tra từ".
- **Tra từ toàn cục trên Android**: nhấn giữ để chọn văn bản trong ứng dụng khác, chọn Fushi trong menu văn bản (hoặc qua Chia sẻ); cửa sổ hiện nằm trên ứng dụng gốc. Quả cầu nổi toàn hệ thống cũng dùng được.
