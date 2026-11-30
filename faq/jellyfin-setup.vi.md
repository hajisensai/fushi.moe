---
title: "Làm sao để phát anime từ máy chủ Jellyfin / Emby / Plex trong Fushi?"
description: "Cài đặt → Dịch vụ trực tuyến → Jellyfin · Emby (hoặc Plex): nhập địa chỉ máy chủ và đăng nhập. Sau đó duyệt các thư mục của chính máy chủ trong mục «Máy chủ phương tiện» của thư viện video; video được phát trực tiếp, các track phụ đề vẫn chạm được để tra từ và tạo thẻ, còn tiến độ xem được đồng bộ hai chiều với máy chủ. Hoạt động trên Windows, macOS, Linux, Android và iOS."
category: "Video"
order: 82
date: 2026-11-30
lang: vi
---

Nếu bạn chạy Jellyfin, Emby hoặc Plex tại nhà thì không cần sao chép lại anime vào Fushi: đăng nhập một lần và video trên máy chủ sẽ phát ngay trong Fushi — chạm vào từ, tạo thẻ như thường lệ. Jellyfin và Emby dùng chung một API nên các bước dưới đây áp dụng cho cả hai; Plex ở cuối bài. (Chưa biết chúng là gì? Hãy bắt đầu với [Jellyfin, Emby và Plex là gì?](/faq/media-servers.vi).)

## Trước khi bắt đầu

- Máy chủ đã được cài đặt, đã quét xong các thư viện và bạn thấy anime của mình trong giao diện web hoặc ứng dụng của chính máy chủ.
- Bạn biết địa chỉ máy chủ: trong mạng LAN thường là `http://192.168.x.x:8096` (Jellyfin và Emby đều mặc định dùng cổng 8096; Jellyfin bật HTTPS dùng 8920; sau reverse proxy thì là tên miền của bạn). Trên điện thoại hãy dùng địa chỉ IP — Android và iOS không phân giải được tên `.local` hay tên máy tính Windows.
- Một tài khoản trên máy chủ (tên người dùng + mật khẩu). Người dùng Emby đăng nhập qua Emby Connect cần có mật khẩu cục bộ được đặt trên máy chủ cho người dùng đó.

## Bước 1: đăng nhập

**Cài đặt → Dịch vụ trực tuyến → Jellyfin · Emby**

1. Nhấn **Thêm máy chủ** và nhập địa chỉ ở trên vào **URL máy chủ**. Lưu ý dấu hai chấm và dấu chấm toàn chiều rộng nếu bạn gõ bằng bộ gõ CJK.
2. Nhập tên người dùng và mật khẩu rồi nhấn **Đăng nhập**. Thành công thì máy chủ xuất hiện trong «Máy chủ đã đăng nhập». Bạn có thể đăng nhập nhiều máy chủ.

Token đăng nhập được lưu trên thiết bị; **Đăng xuất** sẽ xóa nó cùng bộ nhớ đệm của máy chủ đó.

Nếu một máy chủ có nhiều địa chỉ (LAN, công khai, reverse proxy), hãy thêm chúng trong mục **Tuyến** bằng «Thêm tuyến» và chuyển đổi bất cứ lúc nào; đăng nhập có hiệu lực trên mọi tuyến.

## Bước 2: duyệt trong mục «Máy chủ phương tiện»

Thư viện video có mục **Máy chủ phương tiện** ở trên cùng: máy chủ → thư viện → bộ phim → mùa → tập, duyệt cây thư mục của chính máy chủ, cùng với «Tìm trên máy chủ này». Chạm vào một tập:

- **Phát trực tiếp**: không chuyển mã; máy chủ phát tệp gốc và trình phát riêng của Fushi giải mã, nên HEVC / 10-bit / mkv đều ổn.
- **Phụ đề**: phụ đề văn bản của máy chủ cho video đó (`.srt` / `.ass` ngoài, hoặc track văn bản trong mkv) được tự động lấy về và nạp làm phụ đề ngoài — **chạm được và tạo thẻ được**. Các track đồ họa kiểu PGS không chứa văn bản và cần OCR, xem [phụ đề ngoài, nhúng và gắn cứng](/faq/subtitle-types.vi). Máy chủ không có phụ đề tiếng Nhật? Hãy nhập một tệp thủ công hoặc để Jimaku khớp giúp, giống như với video cục bộ.
- **Đồng bộ tiến độ hai chiều**: máy chủ ghi lại vị trí bạn xem đến (mỗi 10 giây, giống ứng dụng web Jellyfin) và Fushi đọc điểm tiếp tục của máy chủ — dừng giữa chừng trong ứng dụng Jellyfin trên điện thoại thì Fushi sẽ tiếp tục từ đó, và ngược lại.
- **Tải về thiết bị này**: để xem ngoại tuyến hoặc xuất đoạn clip, hãy tải toàn bộ tệp từ menu của thẻ; xuất clip chỉ dùng được với tệp cục bộ.
- Tạo thẻ từ luồng phát sẽ chậm hơn; «Cài đặt → Tạo thẻ → Tạo thẻ từ video trực tuyến» cho phép tạo thẻ ở chế độ nền hoặc sau khi xem, xem [bài về phát trực tuyến](/faq/anime-online.vi).

## Trộn với video cục bộ

Mặc định, các mục của máy chủ phương tiện chỉ nằm trong mục «Máy chủ phương tiện». Để chúng xuất hiện cạnh video cục bộ ở các chế độ xem trang chủ, loạt phim và tất cả video, hãy bật **Hiện trong thư viện video** trong cài đặt của máy chủ, rồi chỉnh thêm hai tùy chọn nếu cần:

- **Thư viện cần liệt kê**: không chọn gì = tất cả thư viện video. Với máy chủ lớn (hàng chục nghìn mục, hoặc máy chủ công khai), **chỉ chọn một hai thư viện bạn thực sự xem** — trộn nghĩa là phải duyệt danh sách của máy chủ theo từng trang, mà liệt kê cả máy chủ thì chậm và có thể bị máy chủ coi là lạm dụng.
- **Tự động liệt kê mục khi vào Video**: với máy chủ rất lớn, hãy tắt và chỉ liệt kê khi bạn **kéo để làm mới** trong thư viện video.

## Plex

**Cài đặt → Dịch vụ trực tuyến → Plex**: **Đăng nhập bằng Plex** (cấp quyền cho Fushi trong trình duyệt; các máy chủ truy cập được của tài khoản sẽ tự động được thêm) hoặc **Kết nối thủ công** bằng địa chỉ máy chủ và X-Plex-Token. Sau đó duyệt trong cùng mục «Máy chủ phương tiện»; khi phát, tệp gốc được truyền trực tiếp mà không chuyển mã Plex. Tiến độ xem cũng được đồng bộ với máy chủ Plex: vị trí được lưu khi bạn xem và một tập được đánh dấu đã xem khi vượt quá 90%.

## Cả nhạc nữa

Bài này nói về video. Thư viện nhạc trên máy chủ của bạn cũng có thể phát trong mô-đun nhạc của Fushi: các máy chủ Jellyfin / Emby bạn đã đăng nhập ở đây được tự động liệt kê trong cài đặt máy chủ nhạc, nơi một công tắc sẽ thêm album của chúng vào thư viện; các máy chủ OpenSubsonic như Navidrome được thêm riêng ở đó. Từ 3.4.0 đã hỗ trợ album, tải xuống ngoại tuyến, mục yêu thích và lời bài hát từ máy chủ; xem [âm nhạc](/faq/music.vi).

## Các tình huống thường gặp

- **Đăng nhập thất bại**: trước hết hãy mở cùng địa chỉ đó trong trình duyệt trên điện thoại / máy tính để chắc chắn nó tải được; nhớ kèm cổng; sau reverse proxy có HTTPS thì dùng `https://`; với Jellyfin / Emby, tên người dùng và mật khẩu là của tài khoản máy chủ, không phải tài khoản đám mây như Emby Connect.
- **Danh sách trống**: thư viện không thuộc loại video (trong Jellyfin, loại thư viện phải là Phim / Chương trình / Nội dung hỗn hợp); ở chế độ trộn, «tự động liệt kê» cũng có thể đang tắt — hãy kéo để làm mới.
- **Chế độ trộn chỉ liệt kê một phần máy chủ**: máy chủ có hàng trăm nghìn mục sẽ kích hoạt cầu dao phân trang và Fushi báo rằng danh sách chưa đầy đủ; hãy chọn ít thư viện hơn hoặc cứ duyệt trong mục «Máy chủ phương tiện».
- **Máy chủ từ chối ứng dụng**: một số máy chủ chỉ cho phép một số ứng dụng khách nhất định; hãy hỏi quản trị viên máy chủ.
- **Không muốn chạy máy chủ nào cả**: Fushi trên máy tính của bạn có thể tự làm máy chủ, xem [Kết nối Fushi](/faq/interconnect.vi).
