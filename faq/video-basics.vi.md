---
title: "MKV, MP4, H.264, HEVC, 1080p… những thuật ngữ video này nghĩa là gì?"
description: "Container (mkv / mp4) là chiếc hộp đóng gói mọi thứ, codec (H.264 / HEVC / AV1) là cách nén hình ảnh, 1080p là độ phân giải, còn bitrate quyết định độ nét và dung lượng tệp. Biết những điều này là đủ để chọn bản phát hành."
category: "Phụ đề và video cơ bản"
order: 220
date: 2026-09-20
lang: vi
---

Một tệp video thực chất gồm nhiều thứ được đóng gói cùng nhau: **hình ảnh**, **âm thanh**, **phụ đề** và **chiếc hộp** chứa chúng. Chuỗi viết tắt trong tên một bản phát hành cho biết mỗi thứ dùng loại nào.

## Container: mkv và mp4 là những chiếc hộp

Phần đuôi tệp nêu tên **container**, tức định dạng gộp các luồng video, track âm thanh, track phụ đề và chương. Nó không nói gì về chất lượng hình ảnh.

- **MKV** (Matroska): chứa được mọi thứ, số track âm thanh và phụ đề bất kỳ, phông chữ đính kèm, chương. BDRip anime và các bản của nhóm fansub hầu hết là mkv.
- **MP4**: tương thích nhất (điện thoại, trình duyệt và TV phát trực tiếp được), nhưng hỗ trợ phụ đề yếu và chỉ vài định dạng phụ đề nhét vừa bên trong. Video phát trực tuyến và video trên các trang web chủ yếu là mp4.
- **WebM**: một bản mkv gọn nhẹ cho web, chỉ chứa các codec mở như VP9 / AV1.

Bản mkv và mp4 của cùng một bộ phim có thể có hình ảnh giống hệt nhau, chỉ khác chiếc hộp.

## Codec: H.264, HEVC, AV1 là các phương pháp nén

Video thô quá lớn để lưu trữ; **codec** là thuật toán làm nó nhỏ lại. Codec mới hơn cho tệp nhỏ hơn ở cùng chất lượng nhưng cần nhiều CPU / GPU hơn để giải mã.

| Codec | Còn gọi là | Ghi chú |
|---|---|---|
| H.264 | AVC, x264 | Cũ và phổ biến; thiết bị nào cũng giải mã bằng phần cứng |
| H.265 | HEVC, x265 | Nhỏ hơn H.264 30–40% ở cùng chất lượng; chuẩn chủ đạo của BDRip |
| AV1 | — | Còn nhỏ hơn nữa, mở và miễn phí bản quyền; thiết bị cũ không giải mã được |

**x264 / x265** trong tên bản phát hành là tên của các bộ mã hóa và có nghĩa là H.264 / HEVC. **Hi10P / 10-bit** nghĩa là mỗi thành phần màu được lưu bằng 10 bit, nên các dải chuyển màu (bầu trời, vùng bóng tối) không bị sọc; người mã hóa anime rất chuộng, còn điện thoại cũ có thể không có giải mã phần cứng cho H.264 10-bit và bị giật.

## Độ phân giải: 1080p, 720p, 4K

Kích thước điểm ảnh của hình. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; chữ p là quét liên tục (progressive), chữ i trong **1080i** là quét xen kẽ (interlaced), thường gặp ở các bản thu từ TV.

Lưu ý rằng phần lớn anime Nhật thực ra được sản xuất ở khoảng 720p đến 900p và «Blu-ray 1080p» là bản được phóng to. Một bản BDRip 720p thường là quá đủ để xem; 1080p chủ yếu mang lại hình ảnh ổn định hơn và phụ đề sắc nét hơn.

## Bitrate: độ nét và dung lượng

**Bitrate** là lượng dữ liệu mỗi giây dành cho hình ảnh, tính bằng Mbps. Cùng là 1080p, luồng 2 Mbps và BDRip 15 Mbps nhìn khác nhau rõ rệt: cảnh tối bị nhòe thành mảng và chuyển động nhanh vỡ thành các khối đều là dấu hiệu bitrate quá thấp.

Dung lượng tệp ≈ bitrate × thời lượng: một tập 24 phút nặng vài trăm MB nếu là WEB rip phát trực tuyến và một đến hai GB nếu là BDRip, và toàn bộ chênh lệch nằm ở bitrate.

## Tốc độ khung hình: 23,976 và 24

Số khung hình mỗi giây. Anime hầu như luôn là **23,976 fps** (di sản của chuẩn TV); một số bản ghi 24. Chênh lệch chỉ 0,1%, nhưng nếu phụ đề được làm cho tốc độ khung hình kia thì nó sẽ **lệch dần vài giây trong một tập**, một trong những nguyên nhân thường gặp khiến [phụ đề bị lệch thời gian](/faq/subtitle-sync.vi).

## Âm thanh: FLAC, AAC, 2.0 / 5.1

- **FLAC**: không mất dữ liệu, phổ biến trong BDRip, dung lượng lớn; **AAC / Opus**: có mất dữ liệu, dùng cho phát trực tuyến và các bản mã hóa nhỏ; **AC3 / DTS**: các định dạng âm thanh vòm cũ hơn.
- **2.0** là âm thanh nổi (stereo), **5.1** là âm thanh vòm. Một tệp mkv có thể chứa cả track tiếng Nhật và track lồng tiếng Anh, chuyển đổi ngay trong trình phát.

Để học tiếng Nhật chỉ cần track tiếng Nhật gốc; định dạng không quan trọng.

## Một ví dụ

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Container mkv, 1080p, 10-bit (Ma10p), HEVC (x265), âm thanh FLAC không mất dữ liệu. Xem thêm về các phần khác của tên bản phát hành trong [cách đọc tên bản phát hành](/faq/release-names.vi).

## Điều quan trọng với Fushi

Trình phát của Fushi được xây dựng trên libmpv và phát được hầu như mọi container và codec nêu trên. Khi chọn bản phát hành, điều cần quan tâm là **phụ đề**: trong mkv có track văn bản tiếng Nhật không, bên cạnh có tệp `.srt` / `.ass` không; xem [phụ đề ngoài, phụ đề nhúng và phụ đề cứng](/faq/subtitle-types.vi).
