---
title: "BitTorrent là gì và Fushi dùng nó để tải anime như thế nào? Tôi có cần một ứng dụng tải riêng không?"
description: "BT là cách tải không cần máy chủ trung tâm — mọi người đang tải một tệp đều chia sẻ nó cho nhau; torrent / liên kết magnet là \"căn cước\" của tệp, và càng nhiều seeder thì tải càng nhanh. Fushi có sẵn engine libtorrent trên Windows, macOS, Linux và Android nên không cần ứng dụng tải riêng, và cũng có thể điều khiển qBittorrent bên ngoài; việc tìm kiếm đi qua các trang BT và trình chỉ mục Torznab do bạn tự thêm (Fushi không kèm sẵn trang BT nào), và các bản tải xong được tự động thêm phụ đề, lấy thông tin (scrape) và xếp lên giá."
category: "Tải xuống"
order: 95
date: 2026-11-30
lang: vi
---

## BT là gì

Một lượt tải thông thường là "máy chủ gửi, bạn nhận". **BT** (BitTorrent) đảo ngược điều đó: **không có máy chủ — mọi người đang tải tệp đều gửi cho nhau.** Mỗi mảnh bạn nhận được có thể chuyển tiếp ngay; bạn lấy một ít từ hàng chục người rồi ghép thành tệp hoàn chỉnh.

Một vài thuật ngữ:

- **Torrent (.torrent) / liên kết magnet (magnet:)**: không phải bản thân tệp mà là "căn cước" của nó — tên tệp, kích thước, mã kiểm tra của từng mảnh. Có nó là bạn tìm được những người đang giữ tệp. Liên kết magnet nén thông tin đó vào một dòng văn bản, dễ chia sẻ hơn tệp .torrent.
- **Seeding (chia sẻ lại)**: tiếp tục online và gửi sau khi tải xong. Càng nhiều **seeder** càng nhanh; bản cũ có 0 seeder thì không nhúc nhích.
- **Leeching / tỉ lệ chia sẻ**: chỉ tải mà không gửi là leeching; tỉ lệ chia sẻ = đã tải lên ÷ đã tải xuống. BT chỉ sống nhờ gửi qua lại.
- **Tracker**: máy chủ "danh bạ" giúp tìm peer; **DHT** là cách không cần tracker, các peer hỏi nhau — bật cả hai thì tìm được nhiều người nhất.
- **Trang chỉ mục / trang BT**: trang web liệt kê các torrent hiện có mà không lưu tệp. **Torznab** là API chỉ mục thống nhất mà các công cụ như Jackett / Prowlarr dùng để chuyển đổi hàng trăm trang chỉ mục.
- **Ánh xạ cổng (UPnP / NAT-PMP)**: cho phép router chuyển các kết nối đến tới bạn để người khác kết nối trực tiếp; không có nó vẫn tải được, chỉ chậm hơn.
- **IPv6**: lược đồ địa chỉ mới hơn. Với IPv4, đa số người dùng nằm sau router và không thể kết nối tới nhau nếu không ánh xạ cổng; với IPv6, mỗi thiết bị có địa chỉ công khai và seeder kết nối trực tiếp — bật IPv6 thường tìm thêm được cả một nhóm seeder nữa.

Bản thân BT chỉ là giao thức vận chuyển; thứ được vận chuyển là chuyện khác — tải ảnh đĩa Linux hay một tập anime thì cũng như nhau.

## Fushi tích hợp những gì

Bạn không cần ứng dụng tải riêng; cả chuỗi nằm ngay trong app:

| Khâu | Trong Fushi |
|---|---|
| Engine tải | **libtorrent tích hợp** (Windows / macOS / Linux / Android); hoặc **qBittorrent bên ngoài** (qua WebUI) |
| Nguồn tìm kiếm | Các **trang BT** và **trình chỉ mục Torznab** (Jackett / Prowlarr) do bạn tự thêm; Fushi không kèm sẵn trang BT nào |
| Nhận diện tác phẩm | AniList để tìm tác phẩm, AniDB để xác nhận; từ khóa tìm kiếm được điền từ tên gốc / tên khác |
| Phụ đề | Chọn "Bao gồm phụ đề" để ghép phụ đề tiếng Nhật trên **Jimaku**; OpenSubtitles và SubDL cũng đã được nối vào |
| Xếp lên giá | Tải xong → sắp xếp và đổi tên → phụ đề → [scrape](/faq/scraping.vi) → thư viện video, hoàn toàn tự động |
| Tập mới | **Đăng ký**: kiểm tra mỗi 15 phút, tập mới tự tải |
| Sách nói | Các bản tải từ danh mục sách nói dùng cùng engine, sau đó ghép với tệp căn chỉnh từ thư viện tài liệu |
| Liên kết thiết bị | Đăng ký và tải xuống có thể "chạy trên máy chủ" — giao cho PC hoặc NAS đang chạy fushi_server |

## Cách dùng

### Engine tích hợp: thêm một nguồn là dùng được

Bản thân engine không cần thiết lập; bạn chỉ cần thêm trước một nguồn tìm kiếm, như mô tả ở mục "Trình chỉ mục Torznab và trang BT" bên dưới. Sau đó ở thanh dưới, vào **Duyệt → Khám phá**, tìm tác phẩm, nhấn **Tìm tài nguyên** trên trang của nó rồi tải một bản — nó được xếp hàng (tiến độ ở **Duyệt → Tải xuống**). Lần đầu sẽ hỏi bạn có muốn **bật tải lên / seed** không — mặc định tắt; bật thì tốn băng thông tải lên của bạn nhưng tử tế hơn với cộng đồng.

- **Xem trong lúc tải**: khi một tác vụ bắt đầu, nó có thể được xếp lên giá và mở từ thư viện video.
- Có liên kết magnet hoặc tệp .torrent? Dùng **Thêm tác vụ** ở góc trên bên phải của **Duyệt → Tải xuống** — dán liên kết magnet hoặc "Chọn tệp torrent"; trên máy tính còn có thể kéo thả tệp `.torrent` vào cửa sổ.
- Chi tiết tác vụ hiển thị peer, trạng thái tracker và thời gian seed.

Chi tiết cách dùng (bộ lọc raw, chỉ nguồn tin cậy, tải hàng loạt, đăng ký): [Xem anime trực tuyến hay tải về?](/faq/anime-download.vi)

### qBittorrent bên ngoài

Nếu bạn đã có một máy luôn bật chạy qBittorrent (điển hình là NAS) và muốn nó làm nhiệm vụ tải:

Trong **Cài đặt → Tải xuống → Bộ máy và chia sẻ torrent**, đặt engine tải là **qBittorrent bên ngoài**, nhập **URL WebUI qBittorrent** (ví dụ `http://192.168.1.10:8080`), tên người dùng và mật khẩu, và tùy chọn thêm **Danh mục qBittorrent** (các tác vụ của Fushi được gắn danh mục này để bạn phân biệt trong qB).

Khi qBittorrent chạy trên máy khác, đường dẫn nó thấy sẽ khác với thiết bị này, nên hãy cấu hình **Ánh xạ đường dẫn qBittorrent**: ánh xạ thư mục gốc tải xuống của qB (giả sử `/downloads`) tới một vị trí thiết bị này truy cập được (`\\nas\downloads` hoặc ổ đĩa đã gắn) để Fushi tìm thấy tệp và xếp lên giá khi xong.

Kết quả tìm kiếm cũng có **Đẩy tải xuống** để giao thẳng tác vụ cho qB; phần còn lại của quy trình giống hệt.

### Cài đặt engine và chia sẻ

Tất cả nằm trong **Cài đặt → Tải xuống → Bộ máy và chia sẻ torrent**:

- **Tải lên / seed**: công tắc, giới hạn tải lên, giới hạn tỉ lệ chia sẻ, giới hạn thời gian seed — bật để đóng góp lại; đến giới hạn là tự dừng.
- **Giới hạn tốc độ**: tải xuống / tải lên tính bằng KB/s; mặc định **không áp dụng trong mạng LAN** (peer liên kết thiết bị chạy hết tốc độ).
- **Cổng lắng nghe** (mặc định 6881), ánh xạ cổng **UPnP / NAT-PMP**, **DHT**, **Khám phá peer cục bộ (LSD)**: mặc định là hợp lý; nếu thấy ít kết nối, hãy kiểm tra router có chặn cổng không.
- **Chống leech**: cấm các ứng dụng chỉ tải hoặc giả mạo tiến độ.
- **Đăng ký tracker**: đưa một URL danh sách tracker, tác vụ mới sẽ được thêm các tracker đó — giúp ích cho bản cũ ít seeder.
- **Giới hạn bộ nhớ**, **số tác vụ tải / seed hoạt động tối đa**: hạ xuống trên điện thoại.

### Trình chỉ mục Torznab và trang BT

Fushi không kèm sẵn trang BT; bạn tự thêm mọi nguồn tìm kiếm ở **Cài đặt → Dịch vụ trực tuyến → Trình lập chỉ mục tài nguyên**:

- **Trang BT**: nhấn "Thêm trang BT" và nhập địa chỉ trang; Fushi tự tìm cách tìm kiếm khi bạn thêm. Ở "Dùng cho", đánh dấu những gì trang đó bao phủ (anime, phim, series, manga, tiểu thuyết, sách nói, game) và thử "Thử tìm kiếm". Trang cần đăng nhập có thể nhận cookie đăng nhập; với trang Fushi không nhận ra, hãy dán một "Quy tắc phân tích" ("Cách viết quy tắc" có mẫu).
- **Trình chỉ mục Torznab**: "Thêm trình chỉ mục", rồi nhập endpoint và khóa API từ Jackett / Prowlarr, tùy chọn thêm ID danh mục và độ ưu tiên. Khóa không bao giờ được xuất cùng bản sao lưu và được đồng bộ sang các thiết bị đã ghép qua liên kết thiết bị (có thể tắt).

Nếu bạn nâng cấp từ phiên bản cũ, các nguồn tích hợp trước đây đã được chuyển một lần thành trang BT của riêng bạn (giữ nguyên trạng thái bật/tắt), và các đăng ký vẫn tiếp tục. Khi không có nguồn nào, trang của tác phẩm hiện "Chưa có nguồn BT nào cho tựa này. Hãy thêm một nguồn BT để tìm tài nguyên."

## Các tình huống thường gặp

- **Không tải được / tốc độ 0**: kiểm tra seeder trước — 0 nghĩa là tìm bản khác; sau đó xem router có chặn cổng lắng nghe không và UPnP đã bật chưa; thử bật đăng ký tracker. Một điều dễ bỏ sót: **IPv6 đang tắt**. Nhiều seeder ngày nay chỉ truy cập được qua IPv6; khi IPv6 được bật trên cả router và hệ thống (đa số nhà mạng đều cung cấp), số seeder bạn kết nối được thường tăng gấp nhiều lần — và peer IPv6 có thể kết nối tới bạn mà không cần ánh xạ cổng.
- **Không tìm thấy gì**: trước hết kiểm tra bạn đã thêm trang BT / trình chỉ mục Torznab chưa và mục "Dùng cho" của trang có bao gồm đúng thể loại không (trang chỉ đánh dấu anime sẽ không tham gia tìm phim); cách viết truy vấn xem [Không tìm thấy một bộ anime?](/faq/search-tips.vi).
- **Đẩy sang qBittorrent thất bại**: địa chỉ WebUI, thông tin đăng nhập, và qB đã bật "Web user interface" chưa; không có ánh xạ đường dẫn giữa các máy thì không tìm thấy tệp đã tải xong.
- **Ngừng seed sau khi đổi tên**: đổi tên / di chuyển bên trong Fushi đi qua engine và vẫn giữ seed; đổi tên trong trình quản lý tệp sẽ làm hỏng nó.
- **iOS**: không có tìm kiếm hay tải xuống theo quy định App Store (toàn bộ mô-đun Duyệt không có).
- **"This install is missing the built-in engine runtime"**: gói cài đặt không đầy đủ — hãy cài lại bằng bộ cài đầy đủ hoặc chuyển sang qB bên ngoài.
