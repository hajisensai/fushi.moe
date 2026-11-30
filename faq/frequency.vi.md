---
title: "Từ điển tần suất là gì, và nó cho tôi biết một từ có đáng học hay không bằng cách nào?"
description: "Từ điển tần suất cho biết một từ phổ biến đến đâu trong tiểu thuyết, anime và văn bản trên web. Cài một bộ, cửa sổ tra từ của Fushi sẽ hiện thứ hạng tần suất, thẻ đã tạo mang theo giá trị đó trong một trường, và các thẻ mới trong phần ôn tập Fushi (hoặc Anki) có thể ra theo tần suất, từ thông dụng trước — dù bạn học tiếng Nhật qua anime hay qua flashcard, bạn đều bắt đầu từ những từ hữu ích nhất."
category: "Tra từ và từ điển"
order: 122
date: 2026-11-30
lang: vi
---

Thứ khan hiếm nhất khi học một ngôn ngữ là thời gian. Một bộ anime hay một light novel chứa hàng trăm, hàng nghìn từ chưa biết; biến tất cả thành thẻ thì bạn sẽ chìm trong các lượt ôn tập, còn không làm thẻ nào thì bạn không bao giờ nhớ được chúng. **Từ điển tần suất** trả lời câu hỏi "từ nào trước": nó cho biết một từ đứng ở vị trí nào trong một khối văn bản thực khổng lồ — thứ hạng càng cao thì từ càng phổ biến và càng đáng học trước.

## Từ điển tần suất là gì

Từ điển tần suất không phải từ điển giải nghĩa. Nó không giải thích gì cả; nó chỉ gán cho mỗi từ một **thứ hạng** (hoặc số lần xuất hiện): lấy một kho ngữ liệu lớn — tiểu thuyết, phụ đề anime, tin tức, bài viết trên web, Wikipedia, v.v. — đếm mỗi từ xuất hiện bao nhiêu lần rồi sắp xếp từ nhiều đến ít. する, ある và こと nằm ở tận đỉnh; những từ văn chương hiếm gặp xếp thấp hơn hàng trăm nghìn bậc.

Với người học, thứ hạng ở một số mặt còn hữu ích hơn nghĩa của từ:

- **Những từ gần đỉnh là những từ bạn sẽ liên tục gặp.** Vài nghìn từ đầu tiên bao phủ phần lớn văn bản thường ngày; nắm chắc chúng thì mật độ từ lạ sẽ giảm rất nhanh.
- **Những từ ở xa phía dưới có thể để sau.** Một từ xếp quá 100.000 có thể cả năm không xuất hiện lại; làm thẻ cho nó chỉ tăng thêm khối lượng ôn tập.
- **Các kho ngữ liệu khác nhau cho tần suất khác nhau.** Kho tiểu thuyết, anime và tin tức mỗi loại nghiêng về một hướng: nếu bạn chủ yếu xem anime, hãy xem tần suất theo anime / phụ đề; nếu đọc light novel, hãy xem tần suất theo tiểu thuyết. So sánh hai từ điển tần suất từ các kho khác nhau chính xác hơn là chỉ dựa vào một.

Fushi dùng các từ điển tần suất **định dạng Yomitan** (một file zip chứa các bản ghi `freq` trong `term_meta_bank`). Cộng đồng Yomitan duy trì nhiều danh sách tần suất miễn phí được xây từ tiểu thuyết, anime, Wikipedia, văn bản web và các kho khác. Nhập chúng như mọi từ điển khác — xem [Làm sao để nhập từ điển](/faq/dictionaries.vi) — và chúng sẽ xuất hiện trong nhóm "Tần suất" tại **Cài đặt → Tra cứu → Từ điển**. [Gói đề xuất](/faq/pack.vi) đã bao gồm sẵn các từ điển tần suất.

## Đọc tần suất trong cửa sổ tra từ

Khi đã cài từ điển tần suất, mỗi mục trong cửa sổ đều có thêm một dòng tần suất:

- **Mặc định chỉ có một thẻ "avg"** kèm một con số. Đó là "**Tổng hợp tần suất từ**": Fushi gộp thứ hạng từ các từ điển tần suất của bạn thành một con số bằng **trung bình điều hòa**. Trung bình điều hòa nghiêng về các số nhỏ — nếu một từ điển cho rằng từ này rất phổ biến, con số lớn từ từ điển khác sẽ không kéo giá trị gộp đi quá xa.
- **Chạm vào thẻ** để mở ra giá trị riêng của từng từ điển tần suất (mỗi giá trị có tên từ điển đứng trước); chạm lần nữa để thu gọn.
- Nếu không muốn giá trị gộp, hãy tắt "**Tổng hợp tần suất từ**" (mặc định bật) trong **Cài đặt → Tra cứu → Nội dung mục từ** và cửa sổ sẽ liệt kê trực tiếp giá trị của từng từ điển.

Một số từ điển tần suất hiển thị nhiều hơn một con số trần — một hậu tố hoặc định dạng đặc biệt, chẳng hạn các dấu hiệu theo cách đọc. Với giá trị gộp, Fushi chỉ dùng các chữ số đứng đầu.

### Cách đọc con số

Con số là một **thứ hạng**: càng nhỏ càng phổ biến. Cảm nhận tương đối (thay đổi theo kho ngữ liệu và từ điển):

| Thứ hạng | Ý nghĩa đại khái |
|---|---|
| Top 1.000–2.000 | Từ cốt lõi tần suất cao, gần như ngày nào cũng gặp; thấy là học ngay |
| Top 5.000–10.000 | Vốn từ làm việc của tiểu thuyết và anime; tạo thẻ những từ này trước |
| 10.000–30.000 | Tần suất trung bình, thường gắn với từng thể loại; đợi gặp hai, ba lần rồi hãy học cũng không sao |
| Trên 30.000 | Tần suất thấp, từ chuyên ngành, cách viết hiếm; tra rồi thôi, đừng học trừ khi bạn thật sự muốn |

Đây là quy tắc kinh nghiệm, không phải quy định cứng. Một từ xếp hạng 40.000 mà tập nào của bộ phim bạn đang xem cũng có thì với bạn là từ tần suất cao — danh sách tần suất mô tả trường hợp trung bình, còn nguồn đầu vào của chính bạn mới có tiếng nói cuối cùng.

## Dùng tần suất để quyết định có tạo thẻ cho một từ hay không

Một quy trình thực tế:

1. Cứ tra từ như bình thường khi xem và đọc — **không phải từ nào tra cũng thành thẻ**.
2. Liếc con số avg trong cửa sổ: nếu hạng cao mà bạn chưa biết, hãy chạm dấu cộng để tạo thẻ.
3. Tạm bỏ qua các từ hạng thấp. Nếu cứ gặp mãi một từ nào đó, lúc ấy hãy tạo thẻ — việc lặp lại trong nguồn bạn tiếp nhận tự nó là bằng chứng từ đó quan trọng với bạn.
4. Để kiểm soát số thẻ mới mỗi ngày, xem [Mỗi ngày nên tạo bao nhiêu thẻ?](/faq/cards-per-day.vi)

Thẻ câu nhớ lâu hơn thẻ từ đơn lẻ vì bạn nhớ được "mình thấy nó ở cảnh này"; dấu cộng của Fushi mặc định mang theo câu gốc và âm thanh — xem [Làm sao để tạo thẻ đầu tiên?](/faq/first-card.vi)

## Tần suất trên thẻ: hai trình giữ chỗ

Khi tạo thẻ bằng dấu cộng, tần suất tạo ra hai giá trị trường:

| Trình giữ chỗ | Nội dung |
|---|---|
| `{frequencies}` | Giá trị của từng từ điển tần suất (HTML, phù hợp cho mặt sau thẻ) |
| `{frequency-harmonic-rank}` | **Một thứ hạng duy nhất** sau khi lấy trung bình điều hòa; 9999999 khi không tìm thấy tần suất |

Với ôn tập Fushi, loại ghi chú "Fushi Card" mặc định đã được ánh xạ sẵn: trường `Frequency` nhận `{frequencies}` và `FrequencyRank` nhận `{frequency-harmonic-rank}`, không cần thiết lập gì.

Nếu bạn dùng Anki: trong **bộ thẻ Lapis** mà Fushi tạo chỉ bằng một lần chạm, trường `Frequency` được ánh xạ tới `{frequencies}` và `FreqSort` tới `{frequency-harmonic-rank}`. `FreqSort` dùng để sắp xếp: một con số thuần mà tính năng "Sắp xếp thẻ mới theo tần suất" bên dưới có thể đọc trực tiếp, không cần tra lại. Dù cách nào, với loại ghi chú riêng của bạn, hãy ánh xạ các trường tới những trình giữ chỗ này trong **Cài đặt → Tạo thẻ → Ánh xạ trường**.

## Thẻ mới theo tần suất: từ thông dụng trước

Sau một phiên tạo thẻ, thẻ mới ra theo thứ tự được thêm vào — một từ hiếm bạn tạo hôm nay từ anime có thể ra trước một từ phổ biến bạn tạo ngày mai từ một cuốn sách. Fushi có thể xếp hàng chúng theo tần suất.

Với **ôn tập Fushi** thì đơn giản nhất: đặt "**Thứ tự thẻ mới**" của bộ thẻ ôn tập thành "**Theo tần suất**", thẻ mới sẽ ra theo thứ hạng tần suất lưu trên mỗi thẻ lúc tạo (FreqSort), từ thông dụng trước, không cần sắp xếp lại thủ công; "Theo vị trí" dùng các vị trí do "Sắp xếp thẻ mới theo tần suất" bên dưới ghi vào.

### Sắp xếp lại thủ công: "Sắp xếp thẻ mới theo tần suất" (thứ người dùng Anki dựa vào)

Bản thân Anki chỉ hiển thị thẻ mới theo thứ tự được thêm vào, nên với Anki đây là tính năng cần dùng. Tìm "**Sắp xếp thẻ mới theo tần suất**" trong **Cài đặt → Tạo thẻ**:

1. Chọn một bộ thẻ (gồm cả bộ thẻ con; thẻ trong bộ thẻ lọc sẽ bị bỏ qua).
2. Chọn "**Nguồn tần suất**":
   - **Từ điển tần suất**: tra từ của từng thẻ trong các từ điển tần suất của bạn. Bạn có thể đánh dấu những từ điển muốn dùng; từ điển tần suất đang ẩn sẽ không được tải, nên hãy bỏ ẩn trong phần quản lý từ điển trước. Không chọn gì nghĩa là dùng mọi từ điển đã tải.
   - **Trường ghi chú**: đọc trực tiếp trường được ánh xạ tới `{frequency-harmonic-rank}` (FreqSort trong Lapis) — không cần tra từ điển, là lựa chọn nhanh nhất.
3. Với nhiều từ điển, chọn cách "**Kết hợp nhiều từ điển**": "Trung bình điều hòa" hoặc "Hạng thấp nhất" (thứ hạng tốt nhất trong số đó).
4. Để đảo ngược sao cho từ hiếm ra trước, hãy đánh dấu "**Từ hiếm trước**".
5. Hãy bấm "**Xem trước**" trước: nó cho biết có bao nhiêu thẻ mới, bao nhiêu thẻ có tần suất, bao nhiêu thẻ không (những thẻ này nằm cuối) và bao nhiêu vị trí sẽ thay đổi. Sau đó bấm "**Áp dụng**".

Một vài quy tắc:

- **Chỉ thẻ mới bị tác động; thẻ ôn tập thì không bao giờ.** Thẻ không còn là thẻ mới trong lúc sắp xếp sẽ bị bỏ qua.
- **Có thể hoàn tác khi nhầm**: "Hoàn tác lần sắp xếp gần nhất" khôi phục các vị trí đã lưu trước lần sắp xếp gần nhất; thẻ bạn đã học từ đó đến giờ giữ nguyên chỗ.
- **Thứ tự thẻ mới của bộ thẻ phải là tuần tự**: nếu tùy chọn bộ thẻ gom / sắp xếp thẻ mới ngẫu nhiên, các vị trí đã ghi sẽ bị bỏ qua. Hãy đặt thứ tự gom / sắp xếp thẻ mới thành tuần tự trong tùy chọn bộ thẻ của Anki.
- Bật "**Tự động sắp xếp lại sau khi tạo thẻ**" thì thẻ mới của bộ thẻ sẽ được sắp xếp lại theo tần suất khoảng 30 giây sau khi thẻ cuối cùng được tạo, bạn không phải chạy thủ công.
- **Backend được hỗ trợ**: AnkiConnect trên máy tính kết nối với Anki desktop (phiên bản AnkiConnect phải có API gốc `scheduling.repositionNewCards`; bản cũ hơn báo "Phiên bản AnkiConnect này không thể sắp xếp lại thẻ mới" — hãy cập nhật AnkiConnect), và [ôn tập Fushi](/faq/srs.vi) khi nó là đích tạo thẻ của bạn. Không dùng được khi kết nối AnkiDroid / AnkiMobile; hãy sắp xếp trên máy tính sau khi thẻ đã đồng bộ.

Bản thân các thiết lập ôn tập nằm trong [Ôn tập Fushi là gì?](/faq/srs.vi); với Anki, các thiết lập khuyến nghị (FSRS, cách dùng các nút) nằm trong [Nên thiết lập gì trong Anki sau khi kết nối?](/faq/anki-basics.vi)

## Các vấn đề thường gặp

- **Cửa sổ không hiện tần suất**: chưa cài từ điển tần suất, hoặc nó đang bị ẩn; kiểm tra nhóm "Tần suất" trong phần quản lý từ điển.
- **Một số từ không có tần suất**: danh sách không có từ đó, hoặc ghi một cách viết / cách đọc khác với cái bạn tìm thấy (thường gặp với cách viết bằng kana và kanji biến thể). Thẻ không có tần suất sẽ được đưa về cuối khi sắp xếp lại.
- **Số avg lệch xa giá trị của một từ điển**: trung bình điều hòa nghiêng về thứ hạng nhỏ hơn (phổ biến hơn); chạm vào thẻ để xem từng từ điển, hoặc tắt "Tổng hợp tần suất từ".
- **Thứ tự trong Anki không đổi sau khi sắp xếp lại**: kiểm tra xem tùy chọn bộ thẻ có dùng thứ tự thẻ mới ngẫu nhiên hay không.
- **"Chỉ dùng được với AnkiConnect."**: bạn đang kết nối AnkiDroid / AnkiMobile; hãy làm trên máy tính kết nối với Anki desktop, hoặc với ôn tập Fushi hãy dùng "Thứ tự thẻ mới → Theo tần suất".
