---
title: "Mẫu thẻ Lapis là gì? Mỗi trường nhận nội dung gì khi Fushi tạo thẻ, và tôi đổi nó như thế nào?"
description: "Lapis là loại ghi chú Anki mà Fushi tạo chỉ bằng một lần chạm trong Cài đặt → Tạo thẻ khi đích tạo thẻ của bạn là Anki (đi kèm Lapis 1.7.0; phần ôn tập mặc định của Fushi dùng phiên bản mới hơn của nó, loại ghi chú Fushi Card): từ vựng, cách đọc, âm thanh của từ, câu nguồn, âm thanh của câu, ảnh chụp màn hình hoặc ảnh động, trọng âm (pitch accent), tần suất và nguồn mỗi thứ có một trường riêng, và loại thẻ mặc định là “từ + câu”. Đổi cách ánh xạ trường tại Cài đặt → Tạo thẻ → Ánh xạ trường, và đổi giao diện thẻ trong “Kiểu thẻ Lapis” mà không cần viết CSS."
category: "Ôn tập và tạo thẻ"
order: 59.5
date: 2026-11-30
lang: vi
---

Khi bạn nhấn nút dấu cộng trong Fushi, thẻ không chỉ là một khối văn bản: Fushi điền vào một tập hợp các trường riêng biệt do một loại ghi chú Anki (mẫu thẻ) tên là **Lapis** định nghĩa. Khi biết thứ gì vào trường nào, bạn sẽ hiểu vì sao thẻ trông như vậy và cần đến đâu khi muốn thay đổi. Theo mặc định Fushi dùng [phần ôn tập Fushi](/faq/srs.vi) tích hợp sẵn, với các thẻ dùng Fushi Card, phiên bản mới hơn của Lapis (xem phần cuối bài này); bài này chủ yếu dành cho những ai chọn Anki. Về các bước thiết lập (cài Anki và kết nối với Fushi), xem [Làm sao để kết nối Anki?](/faq/anki.vi); về cách tạo thẻ đầu tiên, xem [Làm sao để tạo thẻ khi xem anime?](/faq/first-card.vi).

## Lapis là gì?

Lapis là một loại ghi chú Anki mã nguồn mở của Ruri, itokatsu và kuri (donkuri/lapis trên GitHub), phát hành theo giấy phép GPL-3.0. Nó được thiết kế cho quy trình tra từ rồi tạo thẻ: một thẻ chứa từ, cách đọc, định nghĩa, câu ví dụ, âm thanh của câu và một hình ảnh, còn mặt trước hiển thị càng ít càng tốt — bức tranh đầy đủ nằm ở mặt sau.

Fushi đóng gói nguyên văn mặt trước, mặt sau và bảng định dạng của Lapis **1.7.0**, cộng thêm một khối CSS nhỏ sửa các lỗi hiển thị (như khung nhãn trọng âm quá rộng, hoặc danh sách định nghĩa trên thẻ cũ bị thụt vào quá nhiều). Nó không thay đổi cấu trúc gốc.

Để tạo: trong **Cài đặt → Tạo thẻ**, nhấn **“Tạo bộ thẻ Lapis”**. Thao tác này thêm vào Anki một loại ghi chú tên Lapis và một bộ thẻ tên Lapis, đồng thời chọn chúng làm đích tạo thẻ; bước Anki trong trình hướng dẫn ban đầu cũng dẫn bạn qua đúng việc này. Nếu Anki đã có Lapis, Fushi báo “Loại ghi chú và bộ thẻ Lapis đã có sẵn — đã chọn chúng.” và không tạo bản sao thứ hai.

Lapis do bạn tự cài cũng dùng được: nếu tên loại ghi chú chứa “lapis”, hoặc nó có đủ ba trường `Expression`, `MainDefinition` và `Sentence`, Fushi coi đó là Lapis và áp dụng ánh xạ mặc định cho **các trường chưa được ánh xạ**. Những trường bạn đã ánh xạ thủ công sẽ được giữ nguyên.

## Fushi đưa gì vào mỗi trường?

Đây là ánh xạ trường có sẵn của Fushi cho Lapis. Cột bên trái là tên trường Anki, cột giữa là phần giữ chỗ của Fushi (viết hoàn toàn giống nhau trong **Cài đặt → Tạo thẻ → Ánh xạ trường**):

| Trường Lapis | Phần giữ chỗ | Nội dung |
|---|---|---|
| Expression | `{expression}` | Chính từ đầu mục (dạng từ điển, ví dụ 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Từ đầu mục kèm furigana |
| ExpressionReading | `{reading}` | Cách đọc |
| ExpressionAudio | `{audio}` | **Âm thanh của từ**, lấy từ thư viện âm thanh từ vựng bạn đã cài |
| SelectionText | `{popup-selection-html}` | Phần định nghĩa bạn đã bôi đậm trong cửa sổ tra từ, giữ nguyên màu sắc và bố cục của từ điển |
| MainDefinition | `{glossary-first}` | **Định nghĩa chính**: từ điển bạn nhấn giữ trong cửa sổ, hoặc từ điển đầu tiên nếu bạn không chọn |
| Sentence | `{sentence}` | **Câu nguồn**: dòng chứa từ đó, với từ mục tiêu in đậm |
| SentenceAudio | `{sentence-audio}` | **Âm thanh của câu**: âm thanh gốc của dòng đó trong video, hoặc câu đó trong sách nói |
| Picture | `{card-image}` | **Hình ảnh thẻ**: ảnh chụp màn hình hoặc ảnh động với video, ảnh bìa với sách |
| Glossary | `{glossary}` | Định nghĩa từ tất cả từ điển |
| PitchPosition | `{pitch-accent-positions}` | Vị trí trọng âm (cần từ điển trọng âm) |
| PitchCategories | `{pitch-accent-categories}` | Kiểu trọng âm (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Tần suất do từng từ điển tần suất báo cáo |
| FreqSort | `{frequency-harmonic-rank}` | Thứ hạng tần suất tổng hợp, dùng cho “Sắp xếp thẻ mới theo tần suất” |
| MiscInfo | `{source-link} {clip-timestamp}` | **Nguồn**: tên tác phẩm (liên kết quay lại đúng vị trí trong Fushi) + thời điểm đoạn clip |
| IsWordAndSentenceCard | `x` | Công tắc loại thẻ, xem phần tiếp theo |

**Các trường cố ý để trống**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard và IsAudioCard. Để trống SentenceFurigana là điều chính Lapis khuyến nghị (furigana của câu sẽ hiện cách đọc ngay ở mặt trước); ba trường `Is…` còn lại là công tắc loại thẻ và mỗi lần chỉ nên điền một.

Thêm vài chi tiết:

- **Ảnh chụp màn hình hoặc ảnh động**: chọn tại “Hình ảnh thẻ video” trong **Cài đặt → Tạo thẻ → Nội dung đa phương tiện của thẻ**: “Ảnh chụp tại thời điểm tạo thẻ”, “Chụp màn hình tại đầu phụ đề”, “GIF động (đoạn phụ đề)” hoặc “Clip video có âm thanh”. Định dạng ảnh động có thể là AVIF, WebP hoặc GIF; “Chất lượng hình ảnh / GIF” và “Chất lượng âm thanh” nằm trên cùng trang.
- **Clip video có âm thanh** cần loại ghi chú phát được video: điều chỉnh Lapis tại “Điều chỉnh phát video” trên cùng trang. Nếu chưa điều chỉnh, Fushi quay về GIF + âm thanh và báo “Loại ghi chú này chưa được điều chỉnh cho video”. Nếu bạn ôn tập bằng AnkiMobile trên iPhone, hãy đặt “Định dạng clip video” là MP4 (AnkiMobile không phát được WebM).
- **Âm thanh của câu bị cắt ở đầu hoặc cuối**: chỉnh “Đệm âm thanh trước câu” và “Đệm âm thanh sau câu”. Phần đệm không bao giờ lấn sang dòng trước hoặc dòng sau.
- **Một câu thoại trải qua nhiều phụ đề**: chọn nhiều phụ đề trong danh sách phụ đề trước khi tạo thẻ, và câu cùng âm thanh sẽ bao trọn cả đoạn.
- **Trường trọng âm hoặc tần suất bị trống**: thường là do chưa cài từ điển tương ứng. [Gói đề xuất](/faq/pack.vi) trong trình hướng dẫn ban đầu có các từ điển trọng âm và tần suất tiếng Nhật.

## Làm sao để chuyển giữa năm loại thẻ của Lapis?

Lapis dùng một vài trường công tắc để quyết định mặt trước hiển thị gì. Quy tắc: **điền bất kỳ thứ gì (theo quy ước là `x`) vào nhiều nhất một trường trong số đó và để các trường còn lại trống.**

| Công tắc được điền | Mặt trước hiển thị |
|---|---|
| Không có | **Thẻ từ**: chỉ có từ |
| IsWordAndSentenceCard (mặc định của Fushi) | **Thẻ từ + câu**: từ, bên dưới là câu nguồn làm gợi ý |
| IsSentenceCard | **Thẻ câu**: cả câu — bạn có hiểu được không? |
| IsClickCard | **Thẻ nhấn**: từ hiện trước; nhấn vào nó (hoặc phím C) để chuyển sang câu |
| IsAudioCard | **Thẻ âm thanh**: câu kèm âm thanh, từ mục tiêu in đậm được thay bằng [...] |

Mặc định của Fushi là từ + câu: mặt trước không có âm thanh, chỉ có từ và câu chứa từ đó, nên mỗi lần ôn tập là kiểm tra “thấy từ này trong ngữ cảnh thực, mình có nhớ được cách đọc và nghĩa không?”. Lý do âm thanh không nằm ở mặt trước được giải thích trong [Làm sao để dùng Anki?](/faq/anki-basics.vi)

Để đổi loại thẻ, vào **Cài đặt → Tạo thẻ → Ánh xạ trường**, nhấn vào trường rồi nhập `x` vào ô nhập hoặc xoá trống. (Hộp thoại đó cho phép chọn một phần giữ chỗ trong danh sách hoặc gõ văn bản trực tiếp — các tổ hợp như hai phần giữ chỗ của MiscInfo cũng được viết ở đó.) Ánh xạ trường chỉ ảnh hưởng đến các thẻ bạn tạo **từ nay về sau**; các thẻ đã có trong Anki phải sửa trong trình duyệt của Anki.

## Làm sao để đổi giao diện thẻ Lapis trong Fushi?

**Cài đặt → Tạo thẻ → Kiểu thẻ Lapis** là một trình chỉnh sửa không đòi hỏi viết CSS. (Nó chỉ xuất hiện với AnkiConnect và AnkiDroid; AnkiMobile không cho sửa loại ghi chú, nên trên iPhone không có mục này.)

- **Trình chỉnh sửa trực quan**: ở trên cùng có bản xem trước trực tiếp của thẻ Lapis, chuyển đổi được giữa Mặt trước và Mặt sau. Nhấn vào bất kỳ phần nào của bản xem trước (từ, cách đọc, câu, khung định nghĩa, định nghĩa chính, …) để chọn, rồi chỉnh bên dưới cỡ chữ, màu chữ, màu nền nổi bật, chữ đậm, căn lề, chiều cao dòng, lề ngoài và lề trong, viền và độ bo góc.
- **Bố cục**: dùng các công tắc bố cục của chính Lapis, nên cả Anki máy tính lẫn di động đều tuân theo — “Vị trí hình ảnh” (bên trái từ / bên phải từ / trong câu), “Vị trí câu ví dụ” (phía trên / phía dưới các định nghĩa) và “Nút phát âm thanh” (cạnh cách đọc / trong câu / ghim ở cuối).
- **Vùng tùy chỉnh**: hiển thị các trường sẵn có ở vị trí khác trên thẻ (đầu thẻ, dưới từ, dưới câu, dưới các định nghĩa, cuối thẻ). Chỉ để hiển thị: không có trường Anki nào được thêm hay xoá.
- **Tỷ lệ chữ trên thẻ**, **CSS tùy chỉnh**, **CSS nâng cao**: phóng to hoặc thu nhỏ mọi cỡ chữ cùng lúc, hoặc thêm CSS của riêng bạn (nó được đặt vào một phần người dùng được bảo vệ của bảng định dạng).

Không có gì đến được Anki cho tới khi bạn nhấn **“Áp dụng kiểu lên Anki”**, và Fushi sao lưu trước. Nếu Fushi nhận ra mẫu Lapis trong Anki đã bị sửa thủ công, nó sẽ hỏi trước (“Mẫu đã thay đổi trong Anki”) khi ghi đè. Nếu có gì hỏng, có ba cách quay lại: **“Sao lưu mẫu Lapis”** để tự lưu một bản, **“Khôi phục từ bản sao lưu”** và **“Khôi phục Lapis mặc định”** (ghi đè định dạng và các mẫu mặt trước/sau bằng phiên bản tích hợp và đặt lại tỷ lệ chữ, CSS tùy chỉnh và vùng tùy chỉnh; dữ liệu thẻ của bạn không bị đụng đến).

## Tôi có bắt buộc phải dùng Lapis không?

Không. Hãy chọn bộ thẻ và loại ghi chú khác trong **Cài đặt → Tạo thẻ**, rồi gán cho mỗi trường một phần giữ chỗ trong “Ánh xạ trường”. Mọi phần giữ chỗ trong bảng ở trên đều dùng được với bất kỳ loại ghi chú nào, và còn nhiều phần khác, như “Tiêu đề tài liệu” và “Câu phụ đề”. Cần lưu ý:

- **Trường đầu tiên** của loại ghi chú phải được ánh xạ, nếu không Anki sẽ từ chối thẻ (“The first field of the selected note type is empty…”);
- sau khi đổi loại ghi chú, nếu không có ánh xạ cũ nào thuộc về loại mới, Anki cũng từ chối thẻ — hãy ánh xạ lại;
- trình chỉnh sửa “Kiểu thẻ Lapis” chỉ hiểu Lapis; với các mẫu khác, hãy tự chỉnh giao diện trong Anki.

Nếu phân vân với Anki, hãy dùng Lapis: đây là mẫu mặc định của Fushi cho Anki, ánh xạ có sẵn dùng được ngay, “Sắp xếp thẻ mới theo tần suất” có thể dùng trực tiếp trường FreqSort của nó, còn trình chỉnh kiểu và sao lưu/khôi phục chỉ có cho nó.

## Còn phần ôn tập Fushi thì sao?

Với mặc định là phần ôn tập tích hợp của Fushi ([Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi)), các thẻ dùng loại ghi chú **Fushi Card** — phiên bản mới hơn của mẫu Lapis, với các trường tương ứng với Lapis theo ý nghĩa và lịch sử ôn tập đi theo thẻ. Khi chuyển một bộ thẻ Lapis cũ từ Anki sang phần ôn tập Fushi, bạn có thể đánh dấu “Chuyển ghi chú Lapis cũ sang thẻ Fushi”.
