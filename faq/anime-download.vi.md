---
title: "Xem anime trực tuyến hay tải về trong Fushi? Nên chọn cách nào và làm sao có phụ đề tiếng Nhật?"
description: "Xem trực tuyến: cài một tiện ích nguồn video rồi bấm phát. Tải về: trước tiên thêm trang BT hoặc trình chỉ mục Torznab của riêng bạn, sau đó tìm tác phẩm trong Duyệt → Khám phá, bấm \"Tìm tài nguyên\" và chọn một bản phát hành (hoặc cứ nhờ AI tải giúp); vừa tải vừa xem, tự động ghép phụ đề tiếng Nhật từ Jimaku, đăng ký để nhận tập mới. Để tra từ và tạo thẻ thì tải về tốt hơn. Dùng được trên Windows, macOS, Linux và Android, không dùng được trên iOS."
category: "Tải xuống"
order: 90
date: 2026-11-30
lang: vi
---

Trong Fushi có hai cách xem anime, mỗi cách có công dụng riêng:

| | Xem trực tuyến (tiện ích nguồn video) | Tải về |
|---|---|---|
| Cách làm | Cài tiện ích nguồn video của Aniyomi rồi bấm phát | Tìm tác phẩm → chọn một bản phát hành (BitTorrent) → tải về → được thêm vào thư viện |
| Phụ đề | Phụ đề đi kèm luồng phát, không nhất thiết là tiếng Nhật | Phụ đề tiếng Nhật từ [Jimaku](https://jimaku.cc) được ghép tự động, từng tập một |
| Thư viện / ngoại tuyến | Có thể thêm vào thư viện hoặc tải về | Nằm trong thư viện, nhóm theo bộ phim, siêu dữ liệu được lấy tự động |
| Tập mới | Tự kiểm tra bằng tay | Đăng ký: tập mới tự tải về và tự lên kệ |
| Phù hợp nhất để | Xem lướt qua một thứ gì đó | Học đắm chìm nghiêm túc + tạo thẻ |

Nếu bạn đang học tiếng Nhật và muốn chạm vào từ để tra và tạo thẻ, hãy **tải về trước**: video gốc + phụ đề Jimaku là sự kết hợp mượt mà nhất cho việc tra từ và tạo thẻ. Phần xem trực tuyến được nói trong [Làm sao xem anime trực tuyến qua nguồn video?](/faq/anime-online.vi); phần còn lại nói về tải về.

**Windows, macOS, Linux và Android; bản iOS không có tìm kiếm và tải về do quy định của App Store.**

## Trước tiên, thêm một nguồn tài nguyên

Fushi **không kèm sẵn trang BT nào**, nên trước khi tải bạn cần cho nó biết nơi để tìm: **Cài đặt → Dịch vụ trực tuyến → Trình lập chỉ mục tài nguyên**, rồi ở mục "Trang BT" bấm "Thêm trang BT" cùng địa chỉ của một trang bạn đang dùng (Fushi tự tìm cách tìm kiếm trang đó khi bạn thêm; với trang nó không nhận ra, bạn có thể dán một quy tắc phân tích), hoặc kết nối Jackett / Prowlarr ở "Trình chỉ mục Torznab". Nếu bạn nâng cấp từ bản cũ, các nguồn tích hợp trước đây đã được tự động chuyển thành trang BT của riêng bạn. Chi tiết xem [bài về BitTorrent](/faq/bittorrent.vi).

## Tìm tác phẩm

Thanh dưới **Duyệt → Khám phá** (thẻ "Khám phá" trong thư viện video hoạt động giống vậy): tìm phim, series và anime, hoặc chọn từ các tác phẩm phổ biến, anime mùa này hay lịch phát sóng. Trên trang của một tác phẩm:

- **Tìm tài nguyên**: Fushi tìm trên các trang BT và trình chỉ mục Torznab bạn đã thêm bằng tên gốc / tên khác của tác phẩm (mỗi trang BT có thể đặt để bao gồm anime, phim, series, v.v.). Kết quả được nhóm thành các "phiên bản" theo nhóm phát hành và độ phân giải; chuyển sang "Tất cả bản phát hành" để xem danh sách thô.
- **Đăng ký**: với bộ phim đang phát sóng, theo dõi tập mới từ nhóm phát hành và độ phân giải bạn chọn.
- **Tìm phụ đề**: tìm riêng phụ đề cho tác phẩm này.
- **⋯ → Nhờ AI tải một tác phẩm**: chỉ một câu là AI tìm tác phẩm và chọn bản phát hành — xem [Tải xuống bằng AI là gì?](/faq/ai-download.vi).

Khi bạn bổ sung các tập còn thiếu của một bộ sưu tập đã có trong thư viện, hoặc đi tải từ "tác phẩm liên quan", hộp thoại **Tải xuống anime** sẽ mở ra: chọn tác phẩm trên AniList và "Từ khóa tìm kiếm BT" sẽ được điền sẵn tên gốc; kết quả có thể lọc theo **Nguyên bản / Dịch tiếng Anh / Không phải tiếng Anh** (chọn nguyên bản cho tiếng Nhật), giới hạn ở **Chỉ nguồn tin cậy** và sắp xếp theo **Người chia sẻ / Ngày đăng / Kích thước**; các gói theo mùa được đánh dấu "Trọn bộ".

Nếu không ra gì, thường là do từ khóa tìm kiếm — xem [Không tìm thấy anime?](/faq/search-tips.vi).

## Tải về

Chọn một bản phát hành rồi tải về; tác vụ vào hàng đợi, tiến độ nằm ở **Duyệt → Tải xuống**. libtorrent được tích hợp sẵn, không cần ứng dụng riêng; bạn cũng có thể kết nối qBittorrent và dùng "Đẩy tải xuống" để giao tác vụ cho nó.

- **Phát trong khi tải**: khi một tác vụ đã bắt đầu, nó có thể được đưa lên kệ và phát từ thư viện video.
- Các bản tải xong được tự động thêm vào, nhóm theo bộ phim / thư mục, kèm siêu dữ liệu đã ghép.
- Tải lên (seeding) mặc định tắt; muốn đóng góp lại cho swarm, hãy bật "Bật tải lên / seeding" trong cài đặt tải xuống.
- Có liên kết magnet hoặc tệp torrent? Bấm **Thêm tác vụ** ở góc trên bên phải của **Duyệt → Tải xuống** — dán liên kết magnet hoặc "Chọn tệp torrent"; trên máy tính bạn cũng có thể kéo tệp `.torrent` vào cửa sổ.
- Khi đã thiết lập [Kết nối liên thiết bị của Fushi](/faq/interconnect.vi), mục "Tải xuống trên" có thể trỏ tới máy chủ kết nối, để máy tính hoặc máy chủ Fushi tải thay cho điện thoại.

## Phụ đề

Chọn **Bao gồm phụ đề** (hoặc "Yêu cầu phụ đề"), Fushi sẽ ghép phụ đề tiếng Nhật của bộ phim trên Jimaku và đối chiếu tệp với từng tập khi tải xong; nếu video đã có sẵn track phụ đề nhúng, thời gian cũng được tự động chỉnh theo đó. Trước tiên bạn cần một khóa API của Jimaku tại **Cài đặt → Dịch vụ trực tuyến → Nguồn phụ đề** (miễn phí trên trang web Jimaku). Những tập chưa khớp có thể bổ sung bằng tay.

Khi đã có phụ đề, hãy chạm vào từ trong lúc phát để tra và chạm dấu cộng để tạo thẻ; thẻ sẽ kèm hình và âm thanh của câu thoại đó.

## Đăng ký

**Đăng ký** từ trang của tác phẩm hoặc từ kết quả tìm kiếm: "Đang tiến hành" kiểm tra định kỳ tập mới và khi thấy sẽ xếp hàng, tải về rồi đưa lên kệ; "Một lần" chỉ lấy loạt hiện có. Trạng thái từng tập nằm ở **Duyệt → Tải xuống → Đăng ký**.

Đã có sẵn tệp video? Không cần tìm kiếm — hãy nhập chúng vào thư viện video từ một thư mục cục bộ hoặc nguồn từ xa như WebDAV.
