---
title: "Jellyfin, Emby và Plex là gì, và chúng liên quan thế nào đến Fushi?"
description: "Jellyfin, Emby và Plex là các «máy chủ phương tiện»: cài trên NAS hoặc một máy tính bật liên tục, chúng sắp xếp video trong ổ đĩa của bạn thành một thư viện có poster để điện thoại, TV và các máy tính khác phát trực tuyến. Fushi hoạt động như ứng dụng khách cho cả ba (phụ đề vẫn chạm được để tra từ và tạo thẻ, tiến độ đồng bộ với máy chủ), đồng thời kết nối với SFTP / WebDAV / AList, Kavita, Audiobookshelf và OPDS, hoặc với một Fushi khác qua kết nối liên thông."
category: "Phụ đề và video cơ bản"
order: 250
date: 2026-11-30
lang: vi
---

## Máy chủ phương tiện là gì

Khi đã tích lũy đủ nhiều anime, bạn sẽ gặp một vấn đề: các tệp nằm trên máy tính học tập (hoặc NAS), còn bạn muốn xem trên TV ở phòng khách, điện thoại trên giường, laptop ở chỗ làm, mà không phải sao chép đi lại mỗi lần.

**Máy chủ phương tiện** giải quyết việc đó: một chương trình chạy trên máy chứa các tệp và làm ba việc:

1. **quét** các thư mục video của bạn, nhận diện phim qua tên tệp, [thu thập](/faq/scraping.vi) poster, tóm tắt và danh sách tập từ web rồi sắp xếp tất cả thành một bức tường bìa;
2. **phân phối** chúng: các thiết bị khác kết nối qua mạng, duyệt bức tường, chạm vào một bộ phim và nó phát ngay, không cần sao chép, phát trực tuyến ngay khi xem;
3. **ghi nhớ tiến độ theo từng thiết bị**: xem nửa tập trên điện thoại, tiếp tục trên TV.

Máy chạy máy chủ là **phía máy chủ**; các thiết bị kết nối vào là **máy khách**: ứng dụng riêng của dự án, một trang web, một hộp TV hoặc Fushi.

## Ba cái tên

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Giá | Hoàn toàn miễn phí, mã nguồn mở | Tính năng cơ bản miễn phí, tính năng cao cấp cần Emby Premiere | Tính năng cơ bản miễn phí, nhiều tính năng cần Plex Pass |
| Tài khoản | Chỉ tài khoản cục bộ, không bao giờ liên lạc ra ngoài | Tài khoản cục bộ + Emby Connect tùy chọn | Bắt buộc có tài khoản Plex, đăng nhập đi qua máy chủ của Plex |
| Phạm vi ứng dụng khách | Tất cả nền tảng lớn, nhiều ứng dụng khách của bên thứ ba | Tất cả nền tảng lớn | Rộng nhất, hỗ trợ TV / set-top box tốt nhất |
| Anime / bản phát hành fansub | Qua plugin (AniDB / AniList) và trình thu thập của cộng đồng | Có plugin anime | Không thân thiện với cách đặt tên của fansub |
| Cổng mặc định | 8096 | 8096 | 32400 |

**Jellyfin** tách ra từ mã nguồn mở của Emby vào năm 2018, sau đó Emby chuyển sang mã nguồn đóng. API của hai bên đến nay vẫn phần lớn tương thích, vì vậy nhiều ứng dụng khách (kể cả Fushi) hỗ trợ cả hai bằng một mã nguồn. **Plex** là một dòng riêng, mang tính thương mại hơn và ít phải tự cấu hình hơn, nhưng tài khoản và một số tính năng phụ thuộc vào dịch vụ của chính Plex, và API cũng khác.

Để xem anime học tiếng Nhật, **Jellyfin** thường là lựa chọn hợp nhất: miễn phí, không cần tài khoản, xử lý tốt luồng phụ đề và phụ đề ngoài, lại có nhiều plugin thu thập dữ liệu anime.

## Các thuật ngữ bạn sẽ gặp

- **NAS**: lưu trữ gắn mạng, về bản chất là một máy tính nhỏ bật liên tục chứa đầy ổ đĩa (Synology, QNAP, tự lắp). Nơi thường trú của máy chủ phương tiện.
- **Phát trực tiếp so với chuyển mã**: nếu máy khách giải mã được tệp, máy chủ chỉ truyền nguyên trạng (phát trực tiếp) gần như không tốn CPU; nếu không giải mã được (TV không hỗ trợ HEVC 10-bit), máy chủ mã hóa lại theo thời gian thực sang định dạng mà máy khách hiểu, rất nặng cho CPU / GPU. Fushi dùng libmpv, giải mã được mọi thứ và thường phát trực tiếp từ Jellyfin / Emby / Plex.
- **Trình thu thập / siêu dữ liệu**: phần nhận diện phim và lấy poster, xem [thu thập dữ liệu là gì](/faq/scraping.vi).
- **SMB / WebDAV / SFTP**: không phải máy chủ phương tiện mà là các giao thức **chia sẻ tệp qua mạng**: chúng mở một thư mục mà không có tường poster hay tiến độ, nhưng đơn giản. Các máy chủ như Jellyfin thường tự đọc tệp từ một thư mục chia sẻ SMB. Nguồn mạng của Fushi hỗ trợ **SFTP, WebDAV và AList / OpenList** (video và nhạc phát trực tiếp tại chỗ; sách và manga còn hỗ trợ FTP, được tải về rồi nhập). Không thể thêm trực tiếp thư mục chia sẻ SMB.
- **OPDS**: tiêu chuẩn tương đương dành cho sách. Các máy chủ thư viện như Calibre-Web, Komga và Kavita công bố danh mục qua OPDS và trình đọc kết nối để tải về.
- **DLNA**: giao thức truyền phát trong mạng LAN cũ hơn mà TV và loa hỗ trợ; ít tính năng, chủ yếu giữ lại để tương thích.

## Mối liên hệ với Fushi

Fushi không phải máy chủ phương tiện; nó là trình phát cộng với công cụ học tập: cốt lõi là **chạm vào từ trong phụ đề để tra và tạo thẻ**. Nhưng nó có thể lấy video từ tất cả những nguồn trên:

- **Jellyfin / Emby / Plex**: đăng nhập vào máy chủ của bạn trong Fushi và duyệt các thư mục của nó ở mục «Máy chủ phương tiện» của thư viện video; video phát trực tuyến khi chạm, luồng phụ đề vẫn chạm được, và tiến độ xem đồng bộ hai chiều với máy chủ. Cách thiết lập: [Làm sao để phát anime từ máy chủ Jellyfin / Emby / Plex trong Fushi?](/faq/jellyfin-setup.vi) Thư viện nhạc trên máy chủ cũng có thể phát trong mô-đun nhạc của Fushi, xem [nhạc](/faq/music.vi).
- **SFTP / WebDAV / AList**: thêm nguồn mạng từ trang nhập của video, nhạc, sách hoặc manga («Thêm nguồn › Mạng»); video và nhạc phát trực tiếp tại chỗ, sách và manga được tải về và nhập (cũng hỗ trợ FTP).
- **AList / OpenList**: bạn cũng có thể thêm trang tại **Cài đặt → Dịch vụ trực tuyến → Trang AList / OpenList** để duyệt và tải tệp của chúng trên trang «Khám phá».
- **Kavita**: thêm tại **Cài đặt → Dịch vụ trực tuyến → Máy chủ Kavita** để đọc manga và sách của máy chủ trực tuyến, tải về và đồng bộ hai chiều tiến độ đọc.
- **Audiobookshelf**: máy chủ sách nói tự lưu trữ, thêm tại **Cài đặt → Dịch vụ trực tuyến → Máy chủ Audiobookshelf**; phát trực tuyến sách nói và podcast của nó trong thẻ Audiobookshelf của thư viện.
- **OPDS**: thêm Calibre-Web, Komga, Kavita và các máy chủ tương tự tại **Cài đặt → Dịch vụ trực tuyến → Danh mục OPDS**, rồi duyệt và tải sách, manga trên trang «Khám phá».
- **Kết nối liên thông Fushi**: hoàn toàn không cần máy chủ; Fushi trên máy tính của bạn trở thành «máy chủ lưu trữ» chỉ với một công tắc, còn Fushi trên điện thoại kết nối vào đó để xem anime, sách và manga của máy tính và dùng từ điển cùng Anki của nó; các máy chủ mà máy lưu trữ đã đăng nhập (Jellyfin, Plex, Kavita, v.v.) cũng có thể chia sẻ cho các thiết bị khác của chính bạn để không phải đăng nhập lại. Xem [Kết nối liên thông Fushi](/faq/interconnect.vi).

Plex đăng nhập khác với hai cái còn lại: cấp quyền bằng tài khoản Plex trong trình duyệt, hoặc nhập thủ công địa chỉ máy chủ và X-Plex-Token; xem [bài hướng dẫn thiết lập](/faq/jellyfin-setup.vi).
