---
title: "Làm sao kết nối điện thoại và máy tính bằng Fushi Interconnect và dùng thư viện trên máy tính từ điện thoại?"
description: "Bật \"Dịch vụ máy chủ\" trên máy tính, trên điện thoại chạm vào máy tính được tìm thấy trong \"Ghép nối & thiết bị\" (hoặc quét mã QR ghép nối của máy tính), bấm Cho phép trên máy tính — xong, và vẫn hoạt động khi bạn ở xa nhà. Khi đó điện thoại có thể xem trực tuyến anime, sách và manga trên máy tính, tra từ bằng từ điển và thư viện phát âm của máy tính, gửi thẻ vào phần ôn tập Fushi (hoặc Anki) của máy tính, và tiến độ được đồng bộ hai chiều."
category: "Cài đặt và thiết lập"
order: 55
date: 2026-11-30
lang: vi
---

Fushi Interconnect là **kết nối trực tiếp giữa các thiết bị của chính bạn** (qua mạng LAN ở nhà, và vẫn kết nối được khi bạn ra ngoài): một thiết bị đóng vai trò **máy chủ** (chia sẻ thư viện), các thiết bị khác kết nối đến như **máy khách**. Cách dùng phổ biến nhất là máy tính làm máy chủ — anime, sách, manga, gói từ điển 9,5 GB và thư viện ôn tập đều nằm ở đó — còn điện thoại làm máy khách: xem phim trên giường, tra từ khi đang di chuyển, thẻ đổ vào phần ôn tập Fushi của máy tính (hoặc Anki của máy tính nếu bạn dùng Anki), tiến độ và thống kê đi cùng nhau.

Một thiết bị tại một thời điểm chỉ có thể là máy chủ hoặc máy khách, không thể cả hai. Interconnect và sao lưu đám mây (Google Drive / WebDAV…) là hai kênh riêng và có thể chạy cùng lúc.

## Trước khi bắt đầu

- Với lần ghép nối đầu tiên, tốt nhất điện thoại và máy tính ở **cùng Wi-Fi / mạng LAN** (ghép nối giữa các mạng khác nhau cũng được, xem "Không cùng mạng LAN" bên dưới).
- Cả hai chạy Fushi cùng phiên bản chính; phiên bản cũ sẽ nhận thông báo "Thiết bị kia quá cũ".
- Máy chủ thường là máy tính luôn bật (Windows / macOS / Linux) hoặc một [máy chủ Fushi](/faq/server.vi); điện thoại và máy tính bảng (Android / iOS) kết nối như máy khách.

## Bước 1: bật dịch vụ máy chủ trên máy tính

Trên máy tính: **Cài đặt → Fushi Interconnect**

1. Bật **Bật kết nối liên thiết bị**.
2. Mở **Dịch vụ máy chủ** và bật **Bật máy chủ đồng bộ**. Cổng mặc định là **38765**, và thiết bị lần đầu làm máy chủ sẽ bật **Mã hóa Interconnect (HTTPS/TLS)** theo mặc định — hãy để bật; các tính năng như "gửi thẻ đến máy chủ" và "đồng bộ cấu hình dịch vụ máy chủ" cần đến nó.
3. Khi trạng thái hiện "Đang chạy · cổng 38765" là xong. Windows sẽ hiện hộp thoại tường lửa ở lần đầu — hãy cho phép trên mạng riêng tư.

Máy chủ là bên thụ động: nó không bao giờ phải bấm "đồng bộ"; máy khách điều khiển mọi thứ.

## Bước 2: ghép nối điện thoại

Trên điện thoại: **Cài đặt → Fushi Interconnect → Bật kết nối liên thiết bị → Ghép nối & thiết bị**

- Danh sách **Thiết bị trong mạng LAN** ở dưới cùng sẽ tìm các máy tính cùng mạng đang làm máy chủ — **chạm vào máy tính của bạn**;
- trên máy tính hiện "Yêu cầu ghép nối", bấm **Cho phép**;
- điện thoại hiện "Đã ghép nối, token được điền tự động". Xong.

Giờ máy tính xuất hiện trong "Các peer đã thêm" trên điện thoại, và điện thoại xuất hiện trong "Thiết bị đã ghép nối" trên máy tính. Ghép nối chỉ làm một lần; từ đó trở đi chúng tự kết nối.

**Ghép nối bằng mã QR / liên kết / NFC**: trong dịch vụ máy chủ của máy tính bấm **Hiện mã QR ghép nối**, rồi trên điện thoại bấm **Quét mã QR** — ghép nối xong mà không cần bấm Cho phép trên máy tính hay nhập địa chỉ (mã có hiệu lực 5 phút và ghép nối một thiết bị). Thiết bị không quét được dùng "Sao chép liên kết ghép nối" + "Dán liên kết ghép nối". Điện thoại Android đã ghép nối còn có thể **Ghi thẻ NFC**; các điện thoại khác chạm vào thẻ để bắt đầu ghép nối (máy chủ vẫn phải xác nhận).

**Máy tính không có trong danh sách?** Thường là do router bật cách ly AP, hoặc tường lửa của máy tính chặn mDNS. Hãy thêm địa chỉ peer thủ công: xem IP LAN của máy tính (Windows: `ipconfig`; macOS: Cài đặt hệ thống → Wi-Fi → Chi tiết) và nhập trên điện thoại

```
https://192.168.1.23:38765
```

Dùng `https://` nếu máy chủ bật TLS, `http://` nếu không (một `IP:cổng` trần được coi là http) — nếu nhập sai, Fushi sẽ cho bạn biết nên dùng loại nào.

### Không cùng mạng LAN (khi ra ngoài, Tailscale, mạng công cộng…)

Sau khi ghép nối, điện thoại tự học mọi địa chỉ của máy tính (LAN, IPv6, các bộ điều hợp ảo như Tailscale và bất kỳ địa chỉ công khai nào bạn nhập), mỗi lần kết nối đều thử tất cả cùng lúc và dùng địa chỉ nào hoạt động — không cần chuyển đổi thủ công:

- nếu máy tính có địa chỉ công khai hoặc tên miền reverse proxy, hãy nhập vào **Địa chỉ công khai / reverse proxy** trong dịch vụ máy chủ và các thiết bị đã ghép nối sẽ nhận được;
- nếu cả hai bên đều không có IP công khai, hãy bật **Cho phép kết nối từ xa qua đường hầm P2P**: khi không có tuyến trực tiếp nào dùng được, lưu lượng đi qua đường hầm P2P (dùng máy chủ relay và khám phá của iroh; video qua relay có thể chậm hơn; bạn cũng có thể nhập relay tự dựng).

Với lần ghép nối đầu tiên giữa các mạng, cách dễ nhất là mã QR ghép nối; bạn cũng có thể nhập một địa chỉ mà điện thoại truy cập được (ví dụ cả hai cùng chạy [Tailscale](https://tailscale.com/)), việc này thêm một bước — **mã PIN**: sau khi máy tính bấm "Cho phép", một mã PIN 6 chữ số hiện trên màn hình của nó; hãy nhập mã đó trên điện thoại. PIN không bao giờ đi qua mạng; nó có mặt để ngăn người khác giả mạo thiết bị của bạn.

Ở lần kết nối đầu tiên, điện thoại ghi nhớ dấu vân tay chứng chỉ của máy tính; nếu sau này chứng chỉ thay đổi (cài lại Fushi trên máy tính), bạn sẽ thấy "Chứng chỉ đã thay đổi" — nếu do chính bạn cài lại, hãy chọn "Xóa dấu vân tay đã lưu và tin cậy lại" rồi ghép nối lại.

## Bước 3: điện thoại giờ làm được gì

Không còn gì để cấu hình thêm trên điện thoại; mọi thứ tự xuất hiện đúng chỗ:

**Dùng những gì trên máy tính**

- Video, sách và manga mỗi mục có thêm một nguồn **Fushi Interconnect** trong danh sách nguồn — đó là thư viện của máy tính: video phát trực tuyến, sách mở được, manga (kể cả mokuro mà máy tính đã OCR) đọc được.
- Muốn dùng ngoại tuyến? **Tải về thiết bị này**.
- Khi kết nối yếu, hãy bật **Chuyển mã video cho đối tác** trong cài đặt interconnect của máy tính: máy tính mã hóa lại theo thời gian thực với bitrate thấp hơn khi điện thoại phát video (cần ffmpeg, dùng CPU của máy tính).
- **Hiển thị mục từ xa** trong cài đặt Đồng bộ (bật mặc định) hiển thị sách và video mà máy tính có còn điện thoại chưa có dưới dạng thẻ giữ chỗ có biểu tượng đám mây ngay trên giá sách — chạm để xem trực tuyến hoặc tải về.

**Dùng từ điển và âm thanh của máy tính**

- **Tra từ → Máy chủ từ điển**: chọn máy tính đã ghép nối, và những từ điện thoại không tra được cục bộ sẽ được tra trên máy tính. Không cần gói 9,5 GB trên điện thoại, nhưng mọi từ điển cài trên máy tính đều dùng được.
- **Quản lý nguồn âm thanh → Fushi Interconnect**: phát âm của từ lấy từ thư viện phát âm cục bộ của máy tính.

**Thẻ được gửi về máy tính**

- Bật **Gửi thẻ đến thiết bị đã ghép nối** trong **Fushi Interconnect → Ủy quyền cho thiết bị đã ghép nối** trên điện thoại (công tắc này cũng có trong cài đặt tạo thẻ) và đặt "Lưu vào" là [ôn tập Fushi](/faq/srs.vi) của máy tính (hoặc Anki của máy tính nếu bạn dùng Anki): thẻ bạn tạo trên điện thoại đi qua máy tính và dùng bộ thẻ cùng cài đặt trường của máy tính. Không cần AnkiDroid / AnkiMobile trên điện thoại; nếu máy tính ngoại tuyến, thẻ xếp hàng chờ trên điện thoại.
- Công cụ OCR manga cũng có thể giao cho **máy chủ Fushi Interconnect đã ghép nối**, nên điện thoại không phải tải mô hình nào.

**Để máy tính làm việc nặng**

- Trỏ "Tải xuống trên" / "Tải xuống trên thiết bị" của một lượt tải về máy tính thì anime, sách… sẽ tải ở đó; [tải xuống bằng AI](/faq/ai-download.vi) cũng có thể giao cho máy tính.
- Galgame trên máy tính có thể được [phát trực tuyến sang điện thoại Android](/faq/galgame.vi) để chơi và tra từ.

**Tiến độ và thống kê tự động đồng bộ**

- Vị trí đọc / xem, thời gian đọc và xem, số lần tra từ và tạo thẻ, từ và câu yêu thích được **gộp hai chiều** ("Tự động đồng bộ" trên trang Fushi Interconnect thực hiện việc gộp; "Chia sẻ thống kê" và "Chia sẻ mục yêu thích" trong "Chia sẻ với thiết bị ghép đôi" được bật mặc định).
- Từ 3.4.0, manga chia theo chương (loại tải từ nguồn trực tuyến) đồng bộ tiến độ theo từng chương, và sách PDF đồng bộ cùng tiến độ đọc; các mục từ nguồn trực tuyến và sách xem trực tuyến cũng đồng bộ giữa các thiết bị.
- Nếu bạn dùng ôn tập Fushi, trang chủ ôn tập hiển thị cây bộ thẻ của các thiết bị đã ghép nối; thư viện ôn tập đi cùng đồng bộ, và sau khi nâng cấp giao thức 4, mọi thiết bị và máy chủ phải dùng bản 3.4 để tiếp tục đồng bộ — xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi).
- **Thư viện nhạc** của bạn cũng có thể chia sẻ với các thiết bị khác qua interconnect, để thiết bị khác phát các bài hát trên máy chủ.

**Từ điện thoại sang máy tính**

- **Tải lên thiết bị ghép nối** có bốn công tắc — tải lên tệp sách / manga / sách nói / video — **tất cả tắt mặc định**: đánh dấu những loại bạn muốn đẩy từ điện thoại lên máy tính; các hàng từ điển, cơ sở dữ liệu âm thanh cục bộ và phông chữ trong cùng nhóm được tải lên hoặc tải xuống thủ công.
- **Dùng interconnect làm nơi sao lưu**: trỏ kênh sao lưu đám mây về máy tính thay vì ổ đám mây.

## Máy tính cũng có thể là máy khách

Vai trò không cố định: máy tính để bàn làm máy chủ, laptop làm máy khách, và laptop xem anime trực tuyến từ máy để bàn và dùng từ điển của nó y như vậy. Quy tắc duy nhất là một thiết bị không thể vừa làm máy chủ vừa kết nối đến máy chủ khác — hãy tắt dịch vụ máy chủ trước khi đổi vai trò.

## Không có máy tính luôn bật? Dùng máy chủ không giao diện

Trên NAS / máy chủ gia đình / VPS bạn có thể chạy [fushi_server](/faq/server.vi): một máy chủ Fushi không có giao diện đồ họa, có WebUI; điện thoại và máy tính đều kết nối đến nó như máy khách. Cách ghép nối giống nhau (Cài đặt → Fushi Interconnect → Ghép nối & thiết bị → thêm thủ công `<host>:38765`; PIN hiện trong terminal của nó và trên trang "Ghép nối" của WebUI), và nó có thể đảm nhận OCR manga theo cả tập, phiên âm phụ đề, tải anime và đăng ký theo dõi, tải tiểu thuyết / manga / sách nói và tải xuống bằng AI, đồng thời lưu trữ thư viện sách nói.

## Các tình huống thường gặp

- **Thiết bị trong mạng LAN cứ báo "Không tìm thấy thiết bị"**: xác nhận cùng Wi-Fi và dịch vụ máy chủ của máy tính thật sự hiện "Đang chạy"; cách ly AP / mạng khách chặn việc tìm thiết bị — hãy nhập địa chỉ thủ công.
- **Địa chỉ nhập thủ công không kết nối được**: cổng 38765 có bị tường lửa của máy tính chặn không; `https://` / `http://` có khớp với công tắc TLS của máy chủ không.
- **Bạn đã bật/tắt công tắc TLS của máy chủ**: các thiết bị đã ghép nối phải ghép nối lại (trang máy chủ có nhắc).
- **Video từ xa không tải được**: peer có trực tuyến không; máy tính ở chế độ ngủ nghĩa là máy chủ đã dừng. Ra ngoài không kết nối được? Kiểm tra máy chủ đã nhập địa chỉ công khai hoặc bật đường hầm P2P chưa.
- **Xóa một thiết bị**: trên máy chủ, **Dịch vụ máy chủ → Thiết bị đã ghép nối → Xóa**; trên máy khách, xóa nó trong "Các peer đã thêm".
- **"Ghép nối lại"**: mọi thiết bị trong danh sách peer đều có nút này; nếu token hỏng, một lần chạm sẽ chạy lại ghép nối.
