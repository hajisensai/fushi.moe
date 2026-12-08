---
title: "Manga có lồng tiếng là gì? Làm thế nào để biến một tập manga thành bản âm thanh nhiều giọng trong Fushi và vừa đọc vừa nghe?"
description: "Manga có lồng tiếng là tính năng mới của Fushi 3.4: nhấn giữ một tập manga cục bộ trên giá sách và mở “Bàn làm việc manga âm thanh”. Tính năng này chạy OCR cho lời thoại, nhờ AI đọc các trang để gắn nhãn ai nói từng câu, cho phép bạn gán giọng TTS cho từng nhân vật và tạo âm thanh cho cả tập; sau đó bạn có thể rà soát và làm lại từng câu. Các câu thoại cũng có thể dùng lại sách nói tương ứng của cùng tác phẩm hoặc được cắt từ drama CD / track âm thanh anime. Rồi nhấn “Đọc to” trong trình đọc manga để vừa đọc vừa nghe, và các thẻ bạn tạo sẽ mang theo câu thoại có giọng. Hoạt động trên cả năm nền tảng; việc gắn nhãn bằng AI cần nhà cung cấp AI của riêng bạn với một mô hình hỗ trợ hình ảnh."
category: "Manga"
order: 74
date: 2026-11-30
lang: vi
---

Manga có lồng tiếng biến một tập manga thành **phiên bản âm thanh**. Việc phát đi lần lượt từng trang và làm nổi bật từng bong bóng thoại khi được đọc. Các nhân vật khác nhau có giọng khác nhau, còn những trang không có lời thoại sẽ ở lại trên màn hình một lúc để bạn ngắm tranh. Khi đã tạo xong, bạn có thể vừa đọc vừa nghe. Các từ trong lời thoại vẫn tra được khi chạm vào và có thể dùng để tạo thẻ, và thẻ sẽ kèm âm thanh giọng của câu thoại đó.

Tính năng này mới có từ bản 3.4. Để mở, hãy vào giá sách rồi **nhấn giữ (hoặc nhấp chuột phải) một tập manga → “Bàn làm việc manga âm thanh”**. Trên máy tính, phần xem nhanh ở thanh bên của manga cũng hiển thị nút “Thêm âm thanh” cho các tập chưa có âm thanh, và nút này mở cùng bàn làm việc đó.

## Bạn cần chuẩn bị gì trước

| Cần gì | Ghi chú |
|---|---|
| **Một tập manga cục bộ** | Chỉ **tập cục bộ** mới dùng được (xem [nhập manga cục bộ](/faq/manga-local.vi)). Các chương trực tuyến chưa tải về thì không lồng tiếng được. |
| **Văn bản lời thoại (OCR)** | Bước đầu tiên của bàn làm việc chạy OCR cho cả tập và bỏ qua những trang đã làm xong. Nếu nhận dạng kém, xem [khi OCR manga đọc sai](/faq/manga-ocr-tips.vi). |
| **Một nhà cung cấp AI** (chỉ cho lộ trình “gắn nhãn bằng AI + tổng hợp”) | Thiết lập nhà cung cấp trong **Cài đặt → AI** và gán cho tính năng “Đạo diễn âm thanh manga”. Mô hình phải nhận được hình ảnh. Khi gắn nhãn một tập, Fushi gửi mọi trang có chữ đến nhà cung cấp đó dưới dạng JPEG đã thu nhỏ, kèm văn bản OCR, và nhà cung cấp tính phí bạn theo biểu giá riêng. Fushi xin sự đồng ý của bạn ở lần đầu và hiển thị số yêu cầu ước tính trước mỗi lần chạy. Nếu bạn từ chối, sẽ không có gì được tải lên. |
| **Giọng TTS** (chỉ cho việc tổng hợp) | Là các giọng giống như khi đọc to sách nói: giọng hệ thống, các dịch vụ trực tuyến như Microsoft Edge, và các dịch vụ chạy trên máy của bạn hoặc trong mạng LAN như VOICEVOX, GPT-SoVITS hay Irodori-TTS. Trên máy tính, Fushi còn có thể cài Irodori-TTS cho bạn chỉ trong một bước (Windows 64 bit, Mac chip Apple silicon hoặc Linux 64 bit). Sự khác nhau giữa các engine và cách cài đặt: [giọng đọc to và engine TTS cục bộ](/faq/tts-voices.vi). |

Bản thân bàn làm việc chạy được trên Windows, macOS, Linux, Android và iOS. Giọng nào dùng được tùy theo nền tảng. Irodori-TTS cục bộ chỉ có trên máy tính, nên điện thoại thường dựa vào giọng hệ thống, giọng trực tuyến hoặc một dịch vụ chạy trên máy khác trong mạng LAN.

## Ba cách để lồng tiếng cho một tập

Bạn có thể chọn lộ trình khác nhau cho từng tác phẩm:

1. **Gắn nhãn bằng AI + tổng hợp**: lộ trình chung, được trình bày chi tiết ở phần sau.
2. **Dùng lại sách nói**: nếu sách nói của tiểu thuyết gốc có trong thư viện của bạn và đã được căn chỉnh, hãy thêm nó tại “Nguồn sách nói” → “Thêm sách nói”. Fushi tìm từng câu thoại manga trong tiểu thuyết và dùng đoạn ghi âm tương ứng cho mỗi câu tìm được. “Chính sách nguồn âm thanh” có ba lựa chọn: **Ưu tiên sách nói** (dùng bản ghi âm khi tìm thấy và tổng hợp phần còn lại), **Chỉ sách nói** (câu không tìm thấy sẽ im lặng) và **Chỉ tổng hợp**. Khi đã cài công cụ Irodori cục bộ, các câu được tổng hợp sẽ dùng giọng của người đọc sách nói. Lộ trình này cũng cần kịch bản diễn xuất, nên hãy gắn nhãn tập trước.
3. **Track âm thanh drama / anime**: trong “Track âm thanh drama / anime”, thêm các track drama CD hoặc video anime theo thứ tự phát rồi nhấn “Phiên âm và khớp”. Fushi phiên âm giọng nói ngay trên thiết bị của bạn và khớp với tập theo từng trang, nên các trang tự lật khi đang phát. Những đoạn không khớp vẫn được phát, chỉ là không có phần làm nổi bật. Lộ trình này cần mô hình nhận dạng giọng nói trên thiết bị (tải trong Cài đặt ở lần đầu) và FFmpeg, nhưng **không cần nhà cung cấp AI**.

“Nhập âm thanh manga”, trong bàn làm việc và trong menu thẻ sách, dùng để đăng ký một tệp kê khai âm thanh đã hoàn chỉnh mà bạn có sẵn.

## Gắn nhãn bằng AI + tổng hợp, từng bước

Bàn làm việc hiển thị bốn bước, ở thanh bên trên màn hình rộng hoặc phía trên cùng trên màn hình hẹp, mỗi bước kèm tiến độ hiện tại:

1. **Nhận dạng lời thoại**: OCR cho cả tập. Tiếp tục chạy nền nếu bạn rời khỏi trang.
2. **Kịch bản diễn xuất**: nhấn “Chú thích tập này”. AI xem hình ảnh các trang và đánh dấu **người nói**, **loại** (dẫn truyện, suy nghĩ, lời nói, hét, lẩm bẩm, bỏ qua…), **sắc thái** và **thứ tự đọc** của từng câu. OCR thường trả về các khối chữ không theo thứ tự đọc, và bước này sắp chúng lại cho đúng. Hiệu ứng âm thanh và ghi chú viết tay được đánh dấu là bỏ qua. Với bộ truyện nhiều tập, “Chú thích toàn bộ series” sẽ chuyển nhân vật từ tập này sang tập sau. Sau đó dùng “Rà soát từng câu trên trang”, mục này liệt kê trước những người nói “không rõ” và các câu AI đánh dấu “Độ tin cậy thấp”, rồi sửa người nói bằng cách đối chiếu với trang gốc. **Các câu bạn đã sửa sẽ được giữ lại khi tập được chú thích lại.**
3. **Nhân vật & giọng**: nhấn “Phân giọng” và chọn giọng cho từng nhân vật, kể cả phần dẫn truyện. Mặc định lựa chọn được lưu cho **toàn bộ series**, nên các tập sau tự động dùng lại. Bật “Chỉ tập này” để chỉ thay đổi tập hiện tại.
4. **Nghe thử & xuất**: nhấn “Tạo âm thanh tập này” để tổng hợp toàn bộ, hoặc “Chạy cả series”. Sau đó nghe từng câu trong studio.

### Rà soát và làm lại từng câu

- **Một câu nghe chưa đúng**: mở “Chỉnh giọng đọc câu này” để đổi người nói, loại, sắc thái và cường độ. Bạn cũng có thể viết “Ghi chú cách đọc” (ví dụ 「おずおずと」), mà các giọng nhận được chỉ dẫn sẽ diễn theo, hoặc dùng “Nhập nội dung cần đọc” để sửa lỗi OCR. Chỉ câu đó được tạo lại, không phải cả tập.
- **Bạn muốn một bản khác**: “Seed mới” tạo một phiên bản mới, rồi bạn có thể “Giữ” hoặc “Hoàn nguyên”.
- **Các câu tổng hợp thất bại** được liệt kê trong “Câu chưa lồng tiếng” và tạm thời im lặng trong âm thanh hoàn chỉnh. Hãy dùng “Thử lại bằng giọng khác” (lần lượt chạy qua các “Giọng thử lại” của bạn), “Chọn giọng” hoặc “Nhập văn bản”.

Cảm xúc cũng được dùng khi tổng hợp. Các giọng có điều khiển cảm xúc dùng trực tiếp, còn các giọng khác thể hiện bằng cách thay đổi tốc độ, cao độ và âm lượng.

## Nghe và tạo thẻ

- Khi âm thanh đã sẵn sàng, mở tập đó và nhấn “**Đọc to**” trên thanh công cụ của trình đọc. Nó phát âm thanh hoàn chỉnh, bắt đầu từ trang bạn đang xem. Thanh phát có thanh tua và công tắc “Theo trang”: tắt đi để tự lật trang mà âm thanh không nhảy theo.
- Âm thanh hoàn chỉnh dùng cùng kênh phát với sách nói, nên vẫn tiếp tục phát khi chạy nền.
- Tra từ và tạo thẻ như bình thường khi đang phát. Âm thanh câu trên thẻ lấy từ câu thoại có giọng đó nếu có.

Khi chưa có âm thanh hoàn chỉnh, “Đọc to” hoạt động như trước: tổng hợp một giọng ngay lúc đó, không cần bàn làm việc.

## Chuyển sang thiết bị khác: gói âm thanh manga

“Xuất gói âm thanh manga” trong bàn làm việc đóng gói hình ảnh các trang, OCR, kịch bản diễn xuất, âm thanh hoàn chỉnh và phân vai của series vào một tệp. Chạy “Nhập gói âm thanh manga” trên thiết bị khác (từ bàn làm việc hoặc hộp thoại nhập manga) và nó phát ngay, không cần tạo lại gì. Các gói này chỉ dùng để chuyển âm thanh giữa **các thiết bị của chính bạn**.

## Các tình huống thường gặp

- **“Hãy gán nhà cung cấp AI cho đạo diễn âm thanh manga trong Cài đặt › AI trước”**: tính năng chưa được gán AI. Xem bảng ở trên.
- **“OCR đã được chạy lại; cần chú thích lại kịch bản”**: kịch bản được gắn vào các khối chữ của OCR. Sau khi bạn chạy lại nhận dạng, số hiệu khối thay đổi, nên hãy chú thích lại rồi tạo lại (các câu bạn sửa tay vẫn được giữ).
- **Tạo chậm**: tốc độ hoàn toàn phụ thuộc vào công cụ TTS. Giọng trực tuyến và giọng hệ thống rất nhanh. Mô hình lớn của Irodori cục bộ cho giọng hay nhất nhưng cần card đồ họa rời có nhiều VRAM, và một tập đầy đủ có thể mất hàng giờ. Việc tạo chạy trong hàng đợi nền, nên bạn có thể làm việc khác trong lúc đó.
- **Fushi không đi kèm giọng nhân vật**: mọi giọng đều đến từ công cụ TTS hoặc gói giọng do chính bạn thiết lập.
