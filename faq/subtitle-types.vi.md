---
title: "Phụ đề ngoài, phụ đề nhúng và phụ đề cứng: Fushi tra từ được ở loại nào?"
description: "Phụ đề ngoài = tệp phụ đề riêng nằm cạnh video; phụ đề nhúng = một luồng phụ đề có thể bật/tắt được đóng gói trong mkv / mp4; phụ đề cứng = chữ vẽ thẳng vào hình ảnh. Tệp ngoài và luồng văn bản nhúng có thể chạm vào ngay trong Fushi để tra từ và tạo thẻ; luồng đồ họa và phụ đề cứng chỉ là điểm ảnh, cần bật \"Nhận dạng chữ trên màn hình khi tạm dừng\" (OCR) trước khi chạm vào từ được."
category: "Phụ đề và video cơ bản"
order: 200
date: 2026-11-30
lang: vi
---

Phụ đề nằm ở đâu quyết định nó là "văn bản" hay "hình ảnh", và điều đó quyết định Fushi có tra từ và tạo thẻ từ nó được hay không.

| | Nằm ở đâu | Chuyển đổi được | Có phải văn bản | Tra từ trong Fushi |
|---|---|---|---|---|
| **Ngoài** | Một tệp riêng cạnh video (`.srt` / `.ass`…) | Có | Có | ✅ |
| **Nhúng** | Một luồng phụ đề trong container mkv / mp4 | Có | Thường là có | ✅ (luồng văn bản) / tra bằng OCR khi tạm dừng (luồng đồ họa) |
| **Cứng** | Vẽ vào các khung hình video | Không | Không, chỉ là điểm ảnh | Không trực tiếp; tra bằng OCR khi tạm dừng sau khi bật |

## Phụ đề ngoài

Một **tệp phụ đề riêng** nằm cạnh video, cùng tên nhưng khác phần mở rộng:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Khi mở video, Fushi tự động tìm trong cùng thư mục một tệp `.srt` / `.ass` / `.ssa` / `.vtt` trùng tên. Tệp có gắn nhãn ngôn ngữ được ưu tiên (học tiếng Nhật thì `.ja.srt` trước), sau đó mới đến tệp không có nhãn. Bạn cũng có thể nhập thủ công bất kỳ tệp phụ đề nào trong trình phát, hoặc để [Jimaku tìm giúp một tệp](/faq/anime-download.vi); phụ đề nhập theo cách nào cũng được sao chép vào thư mục riêng của Fushi và được ghi nhớ qua các tập và các lần khởi động lại.

Phụ đề ngoài là loại linh hoạt nhất: đổi, chỉnh thời gian hay sửa phụ đề chỉ động đến tệp nhỏ, không bao giờ động đến video.

## Phụ đề nhúng

Phụ đề là **một luồng được đóng gói trong container**, cùng với các luồng video và âm thanh; trình phát có thể chuyển hoặc tắt nó. Một tệp mkv thường mang nhiều luồng: tiếng Nhật đầy đủ, "Signs & Songs" chỉ cho chữ trên màn hình và lời bài hát, tiếng Anh, tiếng Trung…

Có hai loại luồng nhúng, và sự khác biệt rất lớn:

- **Luồng văn bản** (ASS / SRT / WebVTT / mov_text): bên dưới vẫn là văn bản. Khi mở video, Fushi liệt kê mọi luồng phụ đề trong container; chọn một luồng thì nó được trích xuất bằng ffmpeg và hoạt động y hệt tệp ngoài, bao gồm cả tra từ.
- **Luồng đồ họa** (PGS, VobSub): phụ đề Blu-ray và DVD là **ảnh bitmap**, mỗi dòng một ảnh, không có văn bản. Fushi hiển thị chúng như phụ đề trên màn hình, và menu phụ đề ghi nhãn các luồng này là "Phụ đề đồ họa · hiển thị trên hình · tạm dừng để tra từ (OCR)": **tạm dừng** và Fushi sẽ OCR chữ trên màn hình để bạn chạm vào tra từ. Tính năng nhận dạng này mặc định tắt: lần đầu bạn tạm dừng trên phụ đề đồ họa, Fushi sẽ đề nghị "Bật", hoặc bạn đặt "Nhận dạng chữ trên màn hình khi tạm dừng" thành "Chỉ phụ đề dạng ảnh" trong nhóm "Phụ đề cứng" tại **Cài đặt → Video → Phụ đề**. Để tra từ khi đang phát, "Chuyển thành phụ đề văn bản (OCR)" sẽ nhận dạng cả luồng một lần, sau đó nó hoạt động như luồng văn bản. "Tạo phụ đề" trong "Bàn làm việc phụ đề" của menu phụ đề cũng có thể tạo phụ đề văn bản từ âm thanh.

BDRip tự làm và mkv của nhóm fansub phần lớn mang luồng văn bản; tệp remux thẳng từ Blu-ray thường chỉ có PGS.

## Phụ đề cứng (hardsub)

Phụ đề đã được **vẽ vào các khung hình khi mã hóa** và là một phần của hình ảnh như nhân vật và phông nền: không thể tắt, thay thế hay trích xuất, và không có văn bản nào để lấy. Các bản rip từ dịch vụ phát trực tuyến có phụ đề dịch và video của nhiều trang web trực tuyến là như vậy.

Với Fushi, phụ đề cứng chỉ là một hình ảnh, nên bạn không thể chạm vào như phụ đề văn bản. Với những dòng thỉnh thoảng gặp, hãy đặt **Cài đặt → Video → Phụ đề → "Nhận dạng chữ trên màn hình khi tạm dừng"** thành "Tất cả video": khi tạm dừng, Fushi OCR chữ trong hình và bạn có thể chạm vào để tra từ (nút "Nhận dạng chữ trên màn hình" của trình phát hoặc phím **O** chạy một lần khi cần). Để tra từ khi đang phát, bạn cần một phụ đề văn bản riêng: phụ đề ngoài ([Jimaku](https://jimaku.cc) có phụ đề tiếng Nhật cho hầu hết anime) hoặc phụ đề tạo từ âm thanh bằng "Tạo phụ đề" trong "Bàn làm việc phụ đề" của menu phụ đề. Chữ gốc vẫn nằm trong hình; nếu vướng, "Mặt nạ phụ đề" trong cùng nhóm có thể che nó, và kiểu định vị "Thông minh" của nó chỉ che khi có chữ. Xem thêm tại [phụ đề đồ họa có tra từ được không](/faq/graphic-subtitles.vi).

## Vì sao hai tên gọi hay bị nhầm

"Nhúng" và "cứng" (tiếng Trung là 内封 và 内嵌) bị nhầm lẫn liên tục trên mạng: "phụ đề nhúng" của ai đó thường là loại mkv có thể bật/tắt. Một phép thử là đủ: **nếu trình phát tắt được thì là nhúng; nếu không tắt được thì là phụ đề cứng.**

## Chọn trong Fushi

Menu phụ đề của trình phát liệt kê chung các tệp ngoài trong thư mục và các luồng nhúng trong container; chọn loại nào tùy bạn. Nếu học tiếng Nhật, hãy ưu tiên luồng văn bản tiếng Nhật. Nếu phụ đề và hình không khớp nhau, xem [phụ đề lệch thời gian](/faq/subtitle-sync.vi).
