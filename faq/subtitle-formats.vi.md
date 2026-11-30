---
title: "SRT, ASS, VTT: các định dạng phụ đề khác nhau thế nào?"
description: "SRT chỉ gồm thời gian và văn bản, đơn giản và phổ biến nhất; ASS thêm phông chữ, màu sắc, vị trí và hiệu ứng, là chuẩn của fansub; VTT là phiên bản web của SRT. Fushi đọc được tất cả, còn tra từ và thẻ dùng văn bản thuần đã bỏ định dạng."
category: "Phụ đề và video cơ bản"
order: 210
date: 2026-11-30
lang: vi
---

Mọi phụ đề dạng văn bản về cơ bản là một bảng: **dòng này hiển thị từ giây này đến giây kia.** Các định dạng khác nhau ở chỗ bảng đó còn chứa được thêm bao nhiêu thứ khác.

| Định dạng | Phần mở rộng | Có thể chứa | Nguồn thường gặp |
|---|---|---|---|
| SubRip | `.srt` | thời gian + văn bản, tối đa là in đậm / in nghiêng | bản rip từ streaming, Jimaku, tự động tạo |
| SubStation Alpha | `.ass` / `.ssa` | phông chữ, màu sắc, viền, vị trí, hoạt ảnh, karaoke | nhóm fansub, BDRip |
| WebVTT | `.vtt` | thời gian + văn bản, một chút định dạng | trình phát web, nguồn trực tuyến |

## SRT: đơn giản nhất

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Số thứ tự, thời gian bắt đầu và kết thúc, văn bản: chỉ có vậy. Không phông chữ, không vị trí; giao diện hoàn toàn do trình phát quyết định. Vì không mang gì thừa, nó **chạy được ở mọi nơi và ai cũng chỉnh sửa được**: sửa lỗi chính tả hay dịch toàn bộ sớm/muộn hai giây đều là việc của Notepad.

Phụ đề tiếng Nhật của Jimaku và phụ đề trích xuất từ Netflix cùng các dịch vụ streaming khác phần lớn là SRT.

## ASS: chuẩn của fansub

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Tệp ASS trước tiên định nghĩa các **kiểu** (phông chữ, cỡ chữ, màu, viền, bóng đổ) và mỗi dòng tham chiếu đến một kiểu; trong văn bản còn có thể có **thẻ ghi đè** như `{\an8}`: đặt dòng lên đầu màn hình, đổi màu, mờ dần vào/ra, tô màu karaoke từng ký tự. Việc dịch biển hiệu, tin nhắn và lời bài hát OP/ED đều dựa vào đây, nên gần như mọi bản phát hành của fansub đều là ASS. `.ssa` là phiên bản cũ hơn; trình phát nào đọc được định dạng này cũng đọc được định dạng kia.

Cái giá phải trả là nó đòi hỏi trình phát nhiều hơn: cùng một tệp ASS có thể hiển thị khác nhau ở các trình phát khác nhau, và phông chữ bị thiếu sẽ rơi về phông mặc định.

## VTT: SRT cho web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Gần như giống hệt SRT, được thiết kế cho phần tử `<video>` của trình duyệt (dùng dấu chấm thay vì dấu phẩy trong thời gian, và có tiêu đề `WEBVTT`). Trình phát web và các track phụ đề đi kèm nguồn trực tuyến của Aniyomi hầu như luôn là VTT.

## Trong Fushi có gì khác?

**Không có khác biệt đáng kể**: Fushi đọc được cả bốn (SRT, ASS, SSA, VTT), dù là tệp ngoài hay track nhúng trong mkv. **LRC** (định dạng lời bài hát: chỉ có mốc thời gian và văn bản) cũng được hỗ trợ, dành cho sách nói và nhạc chứ không phải phụ đề video.

Việc đầu tiên Fushi làm với phụ đề là **tách định dạng khỏi văn bản**: tra từ, tạo thẻ và nội dung ghi vào thẻ (trong phần ôn tập của Fushi hoặc trong Anki) đều là văn bản thuần; các thẻ như `{\an8}` không bao giờ lọt vào câu. Một phần định dạng ASS được hiển thị (căn lề `\an`, `\pos`, in nghiêng và in đậm, màu, cỡ chữ, ngắt dòng); karaoke, hoạt ảnh và hình vẽ vector bị lặng lẽ bỏ qua. Phụ đề của Fushi là một lớp ký tự có thể chạm vào và không thể vẽ thẳng lên hình như mpv, nếu không thao tác chạm sẽ không còn hoạt động.

Vì vậy với tiếng Nhật, **đừng chọn theo định dạng** mà hãy chọn theo nội dung: một phụ đề tiếng Nhật có các dòng khớp với lời thoại đáng giá hơn mọi hiệu ứng. Bản ASS tiếng Anh được trình bày đẹp của nhóm fansub chỉ để tham khảo; để tạo thẻ bạn cần bản tiếng Nhật.

## Ngoài lề: phụ đề dạng hình ảnh

PGS (Blu-ray) và VobSub (DVD) không phải văn bản mà là ảnh bitmap, nên không có «định dạng» đúng nghĩa: Fushi hiển thị chúng và khi bạn tạm dừng sẽ nhận dạng bằng OCR để bạn chạm vào tra từ, hoặc chuyển cả track thành phụ đề văn bản bằng OCR; xem [phụ đề ngoài, phụ đề nhúng và phụ đề cứng](/faq/subtitle-types.vi).
