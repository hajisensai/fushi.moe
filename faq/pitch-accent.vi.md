---
title: "Fushi hiển thị trọng âm cao thấp (pitch accent) của tiếng Nhật như thế nào? Tôi cần từ điển nào?"
description: "Trọng âm cao thấp đến từ từ điển thanh điệu: cài một từ điển thanh điệu định dạng Yomitan, cửa sổ tra từ sẽ vẽ các đường cao/thấp lên phần phiên âm cùng vị trí trọng âm như [0] hoặc [1]. Khi tạo thẻ, thanh điệu và loại của nó (heiban / atamadaka / nakadaka / odaka) được đưa vào thẻ, và thẻ Lapis tô màu từ theo loại."
category: "Tra từ và từ điển"
order: 121
date: 2026-11-30
lang: vi
---

Tiếng Nhật là ngôn ngữ có **trọng âm cao thấp (pitch accent)**: cùng một chuỗi kana có thể là những từ khác nhau tùy vị trí giọng lên và xuống — はし đọc thấp-cao là "cây cầu", cao-thấp là "đôi đũa". Sách giáo khoa hiếm khi dạy điều này một cách hệ thống, và khi học từ anime và light novel, bạn chỉ có đôi tai của mình — đó là lý do nhiều người học sau nhiều năm vẫn nghe "như người nước ngoài".

Fushi có thể vẽ trọng âm của từng từ ngay trong cửa sổ tra từ và đưa nó vào thẻ khi bạn tạo thẻ ([ôn tập của Fushi](/faq/srs.vi) hoặc Anki). Chỉ có một điều kiện: **cài một từ điển thanh điệu**.

## Vài thuật ngữ trước: hạt nhân trọng âm, heiban, atamadaka, nakadaka, odaka

Trọng âm của tiếng Nhật Tokyo (ngôn ngữ chuẩn) có thể mô tả bằng một con số: **âm tiết (mora) mà sau đó giọng hạ xuống** (hạt nhân trọng âm).

| Số | Tên | Dạng | Ví dụ |
|---|---|---|---|
| `[0]` | Heiban (phẳng) | Mora đầu thấp, rồi cao đến hết; trợ từ theo sau vẫn cao | さくら [0] |
| `[1]` | Atamadaka (đầu cao) | Mora đầu cao, hạ từ mora thứ hai | いのち [1] |
| `[2]` trở lên, nhỏ hơn số mora | Nakadaka (giữa cao) | Mora đầu thấp, lên cao, rồi hạ sau một mora ở giữa | おかし [2] |
| Bằng số mora | Odaka (đuôi cao) | Lên như heiban, nhưng trợ từ theo sau thì hạ | はな (hoa) [2] |

Động từ và tính từ thường không chia thành bốn loại này; chúng chỉ có trọng âm hoặc không có trọng âm. Loại có trọng âm gọi là **kifuku**, loại không có là heiban.

Mora được đếm theo kana: ゃゅょ nhỏ không tự đếm mà gộp vào kana đứng trước (きょ là một mora), còn dấu kéo dài ー, っ nhỏ và ん mỗi cái đếm là một mora.

Bạn không cần học thuộc bảng này — Fushi biến các con số thành đường nét và phân loại nhìn thấy được. Nhưng biết `[0]` là heiban và `[1]` là atamadaka giúp bạn đọc cửa sổ tra từ chỉ trong một cái nhìn.

## Bạn cần từ điển nào

Dữ liệu thanh điệu đến từ **từ điển thanh điệu định dạng Yomitan**: chúng lưu các bản ghi `pitch` trong `term_meta_bank` của Yomitan (từ đầu mục + phiên âm + vị trí trọng âm), chứ không phải một khối văn bản định nghĩa. Sau khi nhập, Fushi xếp chúng vào nhóm "Từ điển thanh điệu" trong **Cài đặt → Tra cứu → Từ điển**.

- Nếu bạn đã cài [gói đề xuất](/faq/pack.vi), một từ điển thanh điệu đã có sẵn.
- Để tự thêm, hãy tìm một từ điển thanh điệu được cộng đồng Yomitan duy trì miễn phí (một tệp zip) và nhập vào phần quản lý từ điển; các bước có trong [Cách nhập từ điển](/faq/dictionaries.vi). Một cái là đủ; hai hoặc ba cái có thể đối chiếu lẫn nhau.
- **Từ điển MDX không cung cấp thanh điệu có cấu trúc**: một số từ điển MDX đơn ngữ ghi "［0］" hay dấu thanh điệu trong phần định nghĩa, nhưng đó chỉ là một phần văn bản định nghĩa. Fushi không nhận ra đó là dữ liệu thanh điệu và phần thanh điệu sẽ không xuất hiện. Để có các đường cao/thấp, hãy cài từ điển thanh điệu định dạng Yomitan.
- **Từ điển IPA** thuộc cùng họ: Yomitan có chế độ `ipa` (phổ biến với tiếng Anh và các ngôn ngữ khác) lưu phiên âm ngữ âm. Fushi hiển thị chúng ở cùng chỗ với trọng âm cao thấp — một thẻ phụ dạng `[ˈwɔːtər]` cạnh phiên âm — nên các ngôn ngữ khác cũng có cách phát âm ở cùng vị trí.

## Trọng âm trông như thế nào trong cửa sổ tra từ

Khi đã cài từ điển thanh điệu, mỗi mục từ có một phần "thanh điệu" dưới phiên âm:

- **Phiên âm được chia thành các mora**, mỗi mora có một đường nét ở trên hoặc dưới: mora cao có đường ở trên, mora thấp có đường ở dưới, và mora nơi giọng hạ xuống có một góc gập xuống. Những gì bạn thấy là đường nét thanh điệu của từ.
- **Tiếp theo là một con số**, ví dụ `[0]` hoặc `[3]` — vị trí trọng âm đã nêu ở trên.
- **Từ có nhiều thanh điệu được chấp nhận** (ví dụ cách đọc cũ và mới) sẽ có nhiều dòng.
- **Mỗi dòng được gắn nhãn từ điển nguồn.** Khi nhiều từ điển thanh điệu cho kết quả hoàn toàn giống nhau, chúng gộp thành một dòng với một thẻ "Thanh điệu · N" (N = số từ điển); rê chuột để xem là những từ điển nào, hoặc chạm trên màn hình cảm ứng để mở rộng tên từng từ điển.

"**Loại bỏ trùng lặp thanh điệu**" trong **Cài đặt → Tra cứu → Nội dung mục từ** (mặc định bật) quyết định cách xử lý các kết quả lặp: khi bật, mỗi dạng thanh điệu chỉ hiện một lần, và từ điển thứ hai cũng nói `[0]` sẽ không vẽ thêm dòng; khi tắt, mỗi từ điển hiện kết quả riêng. Với một từ điển thanh điệu duy nhất, công tắc này không có khác biệt.

Phông chữ và màu của phần thanh điệu có thể đổi riêng trong **Cài đặt → Tra cứu → Kiểu dáng từ điển** (trình chỉnh kiểu có một phần "Trọng âm").

## Thanh điệu đi vào thẻ như thế nào khi tạo thẻ

Khi bạn chạm dấu cộng để tạo thẻ, thanh điệu sinh ra hai giá trị trường mà bạn có thể dùng:

| Trình giữ chỗ | Nội dung |
|---|---|
| `{pitch-accent-positions}` | Danh sách vị trí trọng âm (các số như `[0]`, `[2]`; phiên âm từ từ điển IPA cũng được gộp vào) |
| `{pitch-accent-categories}` | Các loại: heiban, atamadaka, nakadaka, odaka, kifuku |

Ngoài ra còn có `{phonetic-transcriptions}` riêng chỉ chứa IPA.

Với **bộ thẻ Lapis** mà Fushi tạo chỉ bằng một lần chạm, những mục này đã được ánh xạ sẵn: `PitchPosition` ← `{pitch-accent-positions}` và `PitchCategories` ← `{pitch-accent-categories}`; không cần cấu hình gì. Với loại ghi chú riêng của bạn, hãy ánh xạ các trường tương ứng với các trình giữ chỗ này trong **Cài đặt → Tạo thẻ → Ánh xạ trường**.

Khi nhiều từ điển cho cùng một thanh điệu, việc tạo thẻ dùng đúng kết quả đã gộp mà cửa sổ tra từ hiển thị, nên năm từ điển thanh điệu sẽ không đặt năm chữ `[0]` giống hệt nhau vào thẻ của bạn.

## Hiển thị trên thẻ: biểu đồ thanh điệu và màu của Lapis

Mẫu thẻ Lapis đọc trường `PitchPosition`, **vẽ phiên âm thành biểu đồ thanh điệu** trên thẻ (cùng các đường cao/thấp và góc gập xuống như trong cửa sổ tra từ) và **tô màu từ theo loại thanh điệu** — cả từ ở đầu thẻ lẫn từ đích được in đậm trong câu ví dụ:

| Loại | Màu |
|---|---|
| Heiban | Xanh dương |
| Atamadaka | Đỏ |
| Nakadaka | Cam |
| Odaka | Xanh lá |
| Kifuku | Tím |

Khi ôn tập bạn không cần con số; chỉ một cái liếc màu là biết từ phát âm ra sao, và dần dần màu với thanh điệu hòa làm một trong đầu bạn. Với nhiều người, đây là cách học thanh điệu ít tốn sức nhất: **đừng học thuộc, chỉ cần nhìn thụ động mỗi ngày khi ôn tập**.

Lapis cũng hiểu cách ghi thanh điệu kiểu kana viết trong trường (phiên âm có dấu hạ "＼") và một số định dạng mà từ điển đặt trong phần định nghĩa; con đường đáng tin cậy nhất vẫn là để Fushi điền `{pitch-accent-positions}`.

## Luyện thanh điệu: kết hợp với âm thanh và shadowing

Chỉ có đường nét thì chưa đủ — thanh điệu được học bằng tai:

- Chạm vào **loa** khi tra từ để nghe từ đó (gói đề xuất có kèm thư viện phát âm cục bộ), và nghe vài lần trong khi nhìn các đường nét; xem [Cách cài âm thanh từ](/faq/word-audio.vi).
- Đặt âm thanh từ và âm thanh câu ở mặt sau thẻ; khi ôn tập, hãy tự đọc trước rồi so với bản gốc.
- Khi một câu thoại trong anime đáng luyện, hãy phát lại và shadowing theo bằng âm thanh câu của Fushi. Tạo thẻ cả câu và âm thanh gốc sẽ được đưa vào thẻ.
- Từ điển thanh điệu mô tả một từ **được nói riêng lẻ**. Trong lời nói liền mạch, trợ từ, từ ghép và ngữ điệu đều làm thay đổi thanh điệu thực tế, nên đừng mong mọi từ trong câu khớp hoàn toàn với từ điển.

## Các vấn đề thường gặp

- **Không có phần thanh điệu trong cửa sổ tra từ**: chưa cài từ điển thanh điệu, hoặc nó đang bị ẩn; kiểm tra nhóm "Từ điển thanh điệu" trong phần quản lý từ điển.
- **Một số từ không có thanh điệu**: từ điển thanh điệu không liệt kê từ đó (thường gặp với từ mượn, danh từ riêng và từ hiếm), hoặc phiên âm không khớp — thanh điệu được ghép theo từ đầu mục + phiên âm, nên nếu từ điển liệt kê cách đọc khác thì sẽ không hiện gì.
- **Thẻ không có màu**: kiểm tra xem trường `PitchPosition` có trống không; với loại ghi chú tùy chỉnh, việc tô màu là tính năng của mẫu Lapis mà các mẫu khác có thể không có.
- **Cùng một thanh điệu hiện hai lần**: bật "Loại bỏ trùng lặp thanh điệu".
- **Tôi chỉ muốn con số, không muốn đường nét**: các đường nét trong cửa sổ tra từ là một phần cách hiển thị của nó; thẻ có hiện biểu đồ hay không tùy mẫu thẻ. Có thể xem trước và đổi kiểu Lapis trong **Cài đặt → Tạo thẻ → Kiểu thẻ Lapis**.
