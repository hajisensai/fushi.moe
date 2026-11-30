---
title: "Anki là gì? Nên cài bản nào? Thẻ trông thế nào và ôn tập hằng ngày ra sao?"
description: "Fushi mặc định dùng tính năng ôn tập Fushi tích hợp sẵn; Anki là lựa chọn thay thế. Anki là phần mềm lặp lại ngắt quãng (SRS) miễn phí: khi bạn chọn dùng, Fushi biến các từ bạn tra thành thẻ và Anki lên lịch ôn tập theo đường cong quên của bạn. Trên máy tính hãy cài bản chính thức từ apps.ankiweb.net (bản cũ ở trang bên thứ ba sẽ làm nhập bộ thẻ bị lỗi), trên Android dùng AnkiDroid, trên iOS dùng AnkiMobile trả phí. Có cả nội dung mặt trước và mặt sau của thẻ Lapis và quy trình ôn tập hằng ngày."
category: "Ôn tập và tạo thẻ"
order: 56.7
date: 2026-11-30
lang: vi
---

## Anki là gì

**Anki** (từ tiếng Nhật 暗記, "ghi nhớ thuộc lòng") là phần mềm **lặp lại ngắt quãng** (SRS) miễn phí: bạn biến những điều muốn nhớ thành thẻ, và nó cho bạn xem lại từng thẻ ngay trước khi bạn quên — thẻ bạn thuộc kỹ sẽ xuất hiện thưa dần, thẻ bạn hay sai sẽ quay lại thường xuyên. Nhớ lâu tối đa với thời gian ôn tập tối thiểu: lặp lại ngắt quãng là phần "học chủ động" duy nhất mà cách học đắm mình (immersion) không thể thiếu, và đó chính là việc ôn tập của Fushi (hoặc Anki) đảm nhiệm.

Mối quan hệ với Fushi: khi bạn dùng Anki, **Fushi tạo thẻ còn Anki lo việc ôn tập.** Trong lúc xem hoặc đọc, một từ bạn tra chỉ cần chạm dấu cộng là thành thẻ có câu, âm thanh và ảnh chụp màn hình, rồi gửi sang Anki; mỗi ngày bạn mở Anki và ôn những thẻ đến hạn.

**Mặc định của Fushi không phải Anki mà là tính năng ôn tập Fushi tích hợp sẵn**: từ bản 3.4 nó đi kèm Fushi trên cả năm nền tảng (thẻ "Ôn tập"), và khi "Đích tạo thẻ" đặt là "Ôn tập Fushi" thì bạn không cần Anki chút nào; xem [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi). Anki là lựa chọn thay thế, và bài này dành cho những ai chọn nó: nếu bạn quen dùng Anki, muốn dùng AnkiWeb và các bộ thẻ chia sẻ, hoặc đơn giản muốn ôn trong AnkiDroid / AnkiMobile / Anki máy tính, hãy cài theo hướng dẫn dưới đây.

## Nên cài bản nào

| Thiết bị | Cài đặt | Ghi chú |
|---|---|---|
| Windows / macOS / Linux | **Anki máy tính** | Từ trang chính thức [apps.ankiweb.net](https://apps.ankiweb.net/), miễn phí; sau đó thêm add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159), Fushi dùng nó để gửi thẻ |
| Android | **AnkiDroid** | Google Play hoặc [GitHub](https://github.com/ankidroid/Anki-Android/releases), miễn phí |
| iOS / iPadOS | **AnkiMobile** | App Store, trả phí mua một lần (vài chục đô la) — đó là cách dự án chính thức có kinh phí phát triển |

**Chỉ tải từ trang chính thức và các nơi nêu trên.** Kết quả công cụ tìm kiếm thường dẫn đến các trang sao chép của bên thứ ba chứa bản **cũ nhiều năm** — hậu quả điển hình: bộ thẻ chia sẻ (`.apkg`) không nhập được, bộ thẻ Lapis do Fushi tạo không được nhận diện, không tìm thấy công tắc FSRS. Nếu gặp tình trạng đó, hãy gỡ cài đặt và cài lại từ trang chính thức; dữ liệu của bạn vẫn còn (nằm trong `collection.anki2`, cài lại không xóa — để chắc ăn, hãy xuất bản sao lưu trước qua Tệp → Xuất trong Anki).

Nhiều thiết bị: tạo tài khoản **AnkiWeb** miễn phí, đăng nhập trên máy tính và điện thoại, rồi đồng bộ sau mỗi buổi học. Thẻ Fushi tạo trên PC khi đó có thể ôn trên điện thoại.

Cài xong, hãy kết nối với Fushi: [Làm sao kết nối Anki?](/faq/anki.vi)

## Thẻ trông thế nào

Bộ thẻ Fushi tạo chỉ với một lần chạm dùng loại ghi chú **Lapis** (một trong những mẫu thẻ tiếng Nhật phổ biến nhất trong cộng đồng immersion). Một thẻ có hai mặt:

**Mặt trước**: một từ, bên dưới là câu bạn lấy từ đó làm gợi ý (loại thẻ mặc định của Fushi, "từ + câu").

```
   気配
 （ふと誰かの気配を感じた。）
```

Việc của bạn: nhìn từ và nhớ lại cách đọc và nghĩa; câu chỉ nhắc bạn đã gặp từ ở đâu. **Mặt trước cố ý không có âm thanh và không có định nghĩa** — khi gặp từ trong phụ đề hay sách, bạn cũng chỉ có từ và câu của nó. Muốn mặt trước chỉ có từ, xem các loại thẻ trong [mẫu Lapis](/faq/lapis-template.vi).

**Mặt sau** (sau khi lật, từ trên xuống dưới):

- từ + furigana + ký hiệu **trọng âm cao độ** (pitch accent; chỗ cao độ lên xuống);
- **phát âm**: âm thanh của từ, lấy từ thư viện phát âm của bạn;
- **câu**: dòng thoại hoặc đoạn văn bạn lấy từ đó, từ được tô sáng, cạnh **ảnh chụp màn hình** của khoảnh khắc đó và **âm thanh** của dòng thoại đó;
- **định nghĩa**: mục từ trong từ điển bạn chọn ở cửa sổ tra từ, hoặc từ điển đầu tiên nếu bạn không chọn;
- tần suất và các thông tin hỗ trợ khác.

Vị trí của câu, hình và âm thanh ở mặt sau cũng như cách tô sáng được chỉnh trong **Cài đặt → Tạo thẻ** của Fushi, mục "Kiểu thẻ Lapis" — không cần đụng đến mã mẫu của Anki. Lapis cũng hỗ trợ "thẻ câu" (cả câu ở mặt trước, đoán từ được in đậm); đó là một công tắc trường trong mẫu để dùng sau.

## Ôn tập hằng ngày

1. Mở Anki, chạm vào bộ thẻ Fushi đã tạo.
2. Nó đưa ra **các thẻ đến hạn hôm nay** và **một số thẻ mới cố định** (mặc định 20 thẻ mới mỗi ngày, đổi được trong tùy chọn bộ thẻ; 10–20 là khoảng hợp lý — đều đặn quan trọng hơn số lượng).
3. Với mỗi thẻ: nhìn mặt trước và nhớ lại → lật → bấm "Học lại" hoặc "Tốt" (bấm nút nào khi nào: [Dùng Anki như thế nào?](/faq/anki-basics.vi)).
4. Khi bộ thẻ hiện 0 là bạn xong — thường mất 15–30 phút. Tạo quá nhiều thẻ? Hãy giảm số thẻ mới; chỉ đừng bỏ cuộc.

**Thẻ luôn đến từ những gì chính bạn xem và đọc.** Đừng tải "bộ từ vựng N1" của người khác làm món chính — những từ đó đến mà không có ngữ cảnh của bạn, nên chậm và chán; ngoại lệ duy nhất là bộ thẻ khởi đầu cho người mới hoàn toàn như [Kaishi 1.5k](/vi/immersion).

## Các tình huống thường gặp

- **Lỗi nhập bộ thẻ / "định dạng tệp không được hỗ trợ"**: Anki cũ từ trang bên thứ ba; hãy cài lại bản mới nhất từ trang chính thức.
- **Fushi báo không kết nối được Anki**: trên máy tính, Anki phải đang chạy và đã cài AnkiConnect; với điện thoại xem [kết nối Anki](/faq/anki.vi).
- **Thẻ về trống / trường bị lệch**: ánh xạ lại các trường trong **Cài đặt → Tạo thẻ** của Fushi, hoặc để Fushi tạo lại bộ thẻ Lapis.
- **Thẻ ôn tồn đọng hàng trăm**: giảm thẻ mới, bật [FSRS](/faq/anki-basics.vi), rồi tiếp tục như bình thường — tồn đọng là dáng vẻ của một thói quen bị đứt, không phải lỗi phần mềm.
