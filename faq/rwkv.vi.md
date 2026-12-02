---
title: "Lập lịch RWKV tốt hơn ở điểm nào? Vì sao thẻ cứ quay lại và lượt ôn tập chất đống?"
description: "RWKV là bộ lập lịch mặc định của chức năng ôn tập trong Fushi. Nó dự đoán khả năng nhớ tốt hơn rõ rệt so với FSRS và SM-2, và không cần huấn luyện tham số. Thẻ cứ lặp cả ngày, không còn chỗ cho thẻ mới, vừa chuyển đã có hàng nghìn lượt ôn tập: gần như luôn là do tỷ lệ ghi nhớ mục tiêu đặt quá cao (ví dụ sao chép mức 90% mặc định của Anki). Bài viết này giải thích lý do và cần đổi gì."
category: "Ôn tập và tạo thẻ"
order: 55.6
date: 2026-11-30
lang: vi
---

Các bộ thẻ trong [Ôn tập Fushi](/faq/srs.vi) được lập lịch bằng **RWKV** theo mặc định. Bài này trước hết giải thích vì sao chúng tôi khuyên dùng nó cho mọi người, sau đó trả lời những câu hỏi thường gặp nhất sau khi chuyển sang.

## Vì sao là RWKV chứ không phải FSRS hay SM-2?

**RWKV đi theo bộ não của bạn**: nó học từ toàn bộ lịch sử ôn tập của bạn xem bạn nhớ thế nào và quên thế nào, còn FSRS và SM-2 tính khoảng cách bằng một công thức viết sẵn.

Bộ lập lịch chỉ có một việc: **đoán đúng liệu bạn có còn nhớ một thẻ ngay lúc này không**. Đoán tốt thì thẻ bạn cần không bị bỏ sót, còn thẻ bạn đã thuộc thì không bị học đi học lại vô ích. Bộ đánh giá công khai [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) so sánh các thuật toán trên lịch sử ôn tập của mười nghìn người dùng Anki thật. Trong bảng có tính cả các lượt ôn tập trong cùng ngày (tổng cộng 519 triệu lượt ôn tập):

| Thuật toán | Log Loss (càng thấp càng tốt) | AUC (càng cao càng tốt) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (tối ưu theo dữ liệu của bạn) | 0.3206 | 0.7475 |
| FSRS-7 (tham số mặc định) | 0.3399 | 0.7283 |
| FSRS-6 (tối ưu theo dữ liệu của bạn; FSRS của Anki, tắt theo mặc định và được bật ở sâu trong tùy chọn bộ thẻ) | 0.3842 | 0.6830 |
| SM-2 (thuật toán Anki dùng theo mặc định)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Các bảng trong README của srs-benchmark không liệt kê SM-2. Dòng này được tính từ kết quả theo từng người dùng trong kho mã của nó (<code>result/SM2-short-secs.jsonl</code>), có trọng số theo số lượt ôn tập. Phương pháp khác đôi chút so với các dòng trên, nhưng chênh lệch quá lớn nên không làm thay đổi kết luận.</p>

> Nếu bạn không tự bật FSRS, Anki vẫn lập lịch bằng SM-2: một công thức cố định từ hơn 30 năm trước, hoàn toàn không học gì từ lịch sử của bạn.

**Không hề ngang tầm.** Từ thế hệ thứ 6 lên thứ 7, FSRS tăng 0,065 AUC; RWKV bỏ xa FSRS-7 tới 0,098, gấp rưỡi cả một thế hệ FSRS, và chênh lệch Log Loss cũng gần bằng một thế hệ. FSRS cứ thế hệ này đến thế hệ khác tinh chỉnh tham số của một công thức; RWKV đi một con đường hoàn toàn khác: thay vì khớp một đường cong quên cho từng thẻ, một mạng nơ-ron đọc trực tiếp toàn bộ lịch sử ôn tập của bạn.

Khoảng cách đến từ đâu:

- **Nó đọc toàn bộ lịch sử của bạn, không chỉ riêng thẻ này.** FSRS giữ hai ba con số cho mỗi thẻ (độ ổn định, độ khó) và chỉ nhìn vào các lượt ôn của chính thẻ đó. RWKV là mạng nơ-ron đọc lần lượt mọi lượt ôn tập bạn đã làm và theo dõi thẻ, các thẻ anh em cùng ghi chú, bộ thẻ, cùng với tình hình chung của bạn gần đây. Một đợt sa sút chung gần đây, một bộ thẻ nhìn chung khó, một thẻ anh em của cùng từ đó vừa bị bạn trả lời sai: tất cả đều được tính.
- **Không cần huấn luyện, chính xác ngay từ ngày đầu.** FSRS cần đủ lượt ôn của bạn mới tối ưu được tham số, và cho đến lúc đó nó chạy bằng giá trị mặc định. Trọng số của RWKV được huấn luyện trên hàng nghìn người dùng khác; trong bộ đánh giá ở trên, **nó chưa từng thấy những người dùng dùng để đánh giá nó**, vậy mà vẫn chính xác hơn FSRS được tối ưu theo chính dữ liệu của những người dùng đó.
- **Các lượt ôn trong cùng ngày cũng được dự đoán tốt.** RWKV dẫn trước nhiều nhất ở bảng có lượt ôn cùng ngày: lúc một thẻ trả lời sai quay lại được tính từ ước lượng khả năng nhớ của nó, không phải từ các bước học cố định.
- **Nó thích ứng với trạng thái hôm nay của bạn.** Mỗi câu trả lời đều cập nhật nó, và cách bạn trả lời các thẻ khác làm thay đổi lúc một thẻ quay lại; ngày đến hạn không bị cố định ngay lúc bạn trả lời.
- **Nó còn xem bạn mất bao lâu.** Một cái “Tốt” chậm chạp, do dự và một cái “Tốt” tức thì không giống nhau đối với nó.

Mặc định của Fushi là một mô hình nhỏ hơn cùng dòng, được chọn cỡ để tiết kiệm bộ nhớ trên điện thoại (các tác giả đo được Log Loss khoảng 0,277 trên những người dùng chưa từng thấy khi huấn luyện, cùng mức với bảng; bộ kiểm tra khác nhau nên các con số không so sánh trực tiếp được). Nó cho kết quả giống hệt từng bit trên cả năm nền tảng, nên các thiết bị đồng bộ cùng một lịch sử ôn tập sẽ dựng ra cùng một hàng đợi.

Cái giá phải trả, nói thẳng:

- Thẻ ôn tập **không có ngày đến hạn cố định**; lúc xuất hiện thay đổi theo trạng thái chung của bạn, nên “ngày mai bao nhiêu thẻ” khó thấy trước hơn so với FSRS.
- **Tỷ lệ ghi nhớ mục tiêu mang nghĩa khác so với trong FSRS, và sao chép thiết lập FSRS của bạn có thể khiến lượt ôn tập bùng nổ chỉ trong thời gian rất ngắn** — phần lớn các câu hỏi dưới đây xuất phát từ đây.
- **Dự đoán chính xác không có nghĩa là ít lượt ôn tập hơn.** Bộ đánh giá chỉ đo mỗi thuật toán đoán giỏi đến đâu, nên RWKV không thể nâng điểm bằng cách xếp thêm lượt ôn. Nó cũng không hứa sẽ ít lượt ôn hơn FSRS, và không có phép quy đổi kiểu “RWKV ở 80% bằng FSRS ở 80%”.

## RWKV quyết định hiển thị thẻ nào như thế nào?

Hiểu điều này thì phần còn lại của trang sẽ rõ:

1. Mỗi lần dựng hàng đợi, RWKV tính cho từng thẻ ôn tập **xác suất bạn trả lời đúng ngay lúc này** (khả năng nhớ).
2. Các thẻ có khả năng nhớ **bằng hoặc thấp hơn tỷ lệ ghi nhớ mục tiêu** được hiển thị, từ thấp nhất trở lên; các thẻ còn lại thì không. **Nó bỏ qua ngày đến hạn.**
3. Thẻ bạn đã trả lời hôm nay chỉ quay lại sau **5 câu trả lời khác trong cùng nhóm bộ thẻ và 30 giây** (giá trị mặc định của “Lặp lại trong ngày”).
4. Theo mặc định là **ôn tập trước, thẻ mới sau**: thẻ mới chỉ đến khi hết lượt ôn tập.
5. “Lượt ôn tập mỗi ngày” là điểm dừng của hôm nay, mặc định tính theo số câu trả lời.

Mấu chốt là điểm 1: ước lượng khả năng nhớ của RWKV **không bắt đầu từ 100% rồi giảm dần**. Ngay cả sau khi bạn vừa trả lời đúng, nó vẫn ước lượng khả năng nhớ gần với tỷ lệ đạt thực tế của bạn trên những thẻ như vậy.

## Cùng một chục thẻ cứ quay lại cả ngày và tôi không bao giờ tới được thẻ mới. Vì sao?

Gần như luôn là vì **tỷ lệ ghi nhớ mục tiêu của bạn cao hơn tỷ lệ đạt thực tế của bạn trên những thẻ đó**.

Cần làm gì:

1. **Đặt tỷ lệ ghi nhớ mục tiêu ở mức 60–80%.** Lợi ích của 90% chủ yếu là tâm lý: bạn hiếm khi gặp thẻ không nhớ nổi, nên ít tự hỏi trí nhớ hay ứng dụng có vấn đề gì không. Nhưng việc không nhớ được hai đến bốn thẻ trong mười thẻ lúc ôn tập là bình thường, và nên như thế — đó chính là thời điểm đúng để ôn. Nếu bạn nhớ mọi thẻ, nghĩa là bạn đang ôn quá sớm và tốn nhiều thời gian hơn mức cần thiết.
2. **Đặt “Thẻ mới và ôn tập” thành “Trộn lẫn” hoặc “Thẻ mới trước”** (cài đặt bộ thẻ) để thẻ mới vẫn xuất hiện vào những ngày nhiều lượt ôn. Các bộ thẻ RWKV không cắt thẻ mới vì khối lượng ôn tập; chúng luôn hiển thị đủ “Thẻ mới mỗi ngày”.
3. **Coi “Lượt ôn tập mỗi ngày” là điểm dừng của hôm nay**: chạm mức đó thì dừng, phần còn lại để mai.
4. Với những thẻ lẻ tẻ bạn không tài nào nhớ nổi, hãy **Tạm ngưng** hoặc **Xóa**. Bộ thẻ nào cũng có vài thẻ không bao giờ thấm; điều đó bình thường và ai cũng gặp.

## Có phải vì tôi chỉ bấm “Tốt” mà không bao giờ bấm “Dễ”?

**Về cơ bản là không.** RWKV học từ thói quen bấm nút của chính bạn: nếu bạn chỉ dùng “Lại” và “Tốt”, nó đọc bạn qua hai nút đó. Đó là lý do Fushi có tùy chọn “Ẩn nút ‘Khó’ và ‘Dễ’” — chỉ dùng hai nút là hoàn toàn ổn. Quy tắc là: **nhớ được thì bấm “Tốt”, không nhớ thì bấm “Lại”**. Đừng bấm “Dễ” chỉ để thẻ biến mất; làm vậy khiến nó đánh giá bạn quá cao. Tương tự, **đừng dùng “Khó” thay cho “Lại”**: “Khó” nghĩa là bạn nhớ được nhưng phải cố gắng. Nếu bạn bấm “Khó” khi thực ra bạn không nhớ được thẻ, mô hình sẽ nghĩ rằng bạn đã nhớ.

Nguyên nhân thật sự khiến thẻ quay lại nằm ở phần trước.

## Tôi bấm “Lại” rất nhiều. RWKV có cho rằng tôi kém rồi dìm tôi trong lượt ôn tập không?

Đúng một nửa. Ngoài từng thẻ, RWKV còn theo dõi cả bộ thẻ và thành tích chung gần đây của bạn. Nhiều “Lại” trong một bộ thẻ cho nó biết bộ thẻ này nhìn chung khó, nên **khả năng nhớ của các thẻ khác trong bộ thẻ đó cũng được ước lượng thấp hơn**, nhiều thẻ rơi xuống dưới mục tiêu hơn, và lượt ôn tập tăng lên.

Nó không trừng phạt bạn; nó đang ước lượng trung thực rằng lúc này khả năng bạn trả lời đúng những thẻ đó là thấp. Hãy bấm “Lại” khi bạn không nhớ. Bấm “Tốt” để giảm khối lượng sẽ làm ước lượng của nó sai, và bạn sẽ bỏ lỡ thẻ đúng lúc chúng cần được ôn. Về khối lượng ôn tập, xem phần trước.

## Với FSRS, hai lần “Tốt” là xong một thẻ trong ngày. Vì sao RWKV vẫn hiển thị sau bốn năm lần?

Với FSRS, một thẻ xong trong ngày là nhờ **các bước học**: vài lần “Tốt” đưa nó qua các bước, nó “tốt nghiệp” và được xếp lịch sau nhiều ngày. Đó là quy tắc cố định, không liên quan đến việc bạn thật sự biết thẻ hay chưa.

Ngay lúc tốt nghiệp, đường cong quên của FSRS bắt đầu từ 100%: nó không xét thẻ có khó không hay bạn đã thật sự học xong chưa. Vài ngày sau bạn vẫn rất có thể trả lời sai; chỉ là hôm nay bạn không thấy.

RWKV không dùng các bước. Nó ước lượng trung thực khả năng bạn còn trả lời đúng thẻ ấy một lát sau. Chừng nào ước lượng đó còn dưới mục tiêu, thẻ có thể quay lại ngay trong ngày (mỗi lần cách ít nhất 5 câu trả lời khác và 30 giây). Vẫn thấy thẻ sau bốn năm lần “Tốt” nghĩa là, theo đánh giá của nó, bạn thật sự chưa thuộc.

Vậy gốc rễ không nằm ở thuật toán mà ở vài thẻ đó: quá khó, quá giống thẻ khác, hoặc câu ví dụ yếu. Thay vì hạ tỷ lệ ghi nhớ mục tiêu hết lần này đến lần khác, hãy xử lý thẻ — **Tạm ngưng** hoặc **Xóa** chúng, hoặc làm lại với ví dụ tốt hơn. Giữ tỷ lệ ghi nhớ mục tiêu ở mức 60–80%.

Ngoài ra, với bộ thẻ RWKV nên để trống **Các bước học** và **Các bước học lại** để RWKV quyết định lúc nào thẻ trả lời sai quay lại; những bộ thẻ mang các bước từ một preset của Anki sẽ hiện cảnh báo trong cài đặt.

## Tôi vừa chuyển sang RWKV (hoặc hôm nay mới mở ứng dụng lần đầu) và hiện ra hàng trăm, hàng nghìn lượt ôn tập. Chuyện gì vậy?

RWKV **bỏ qua các ngày đến hạn cũ**. Ngay lúc bạn chuyển, mọi thẻ ôn tập có khả năng nhớ dưới mục tiêu đều đủ điều kiện cùng lúc — kể cả những thẻ FSRS đã xếp lịch sau nhiều ngày hay nhiều tuần. Tỷ lệ ghi nhớ mục tiêu càng cao thì càng nhiều thẻ hiện ra cùng lúc. Đó là lý do những người chuyển ở mức 80% giật mình vì số lượt ôn tập.

Cần làm gì:

- Trước hết hạ tỷ lệ ghi nhớ mục tiêu xuống 60–80%; con số giảm ngay.
- Giữ giới hạn ôn tập hằng ngày (mặc định 200 câu trả lời), và mỗi ngày dừng khi chạm giới hạn. Phần tồn đọng sẽ hết sau vài ngày, và các thẻ ở đầu hàng luôn là những thẻ bạn dễ quên nhất.
- “Lượt ôn tập tối thiểu mỗi ngày” (mặc định 40 cho bộ thẻ mới) bù thêm lượt ôn khi RWKV cho rằng bạn nhớ hết; nó không liên quan đến việc ồ ạt xuất hiện đột ngột.

## Số thẻ đến hạn thay đổi sau mỗi câu trả lời, và đôi khi còn tăng lên. Vì sao?

Điều đó là bình thường. Số thẻ đến hạn là **ảnh chụp tại thời điểm hiện tại**: sau mỗi câu trả lời, RWKV ước tính lại khả năng nhớ của các thẻ khác dựa trên cách bạn vừa trả lời (“Cập nhật hàng đợi RWKV sau mỗi N câu trả lời” trong cài đặt bộ thẻ mặc định là 1, nên nó tính lại ngầm sau mỗi câu trả lời và ước tính mới áp dụng từ thẻ kế tiếp). Trả lời tốt hơn dự kiến thì một số thẻ vượt lên trên mục tiêu và tự rời khỏi hàng đợi; trả lời kém hơn thì nhiều thẻ hơn rơi xuống dưới mục tiêu và vào hàng đợi.

Vì vậy 3.000 thẻ đến hạn không có nghĩa là bạn phải trả lời 3.000 lần mới hết: số này có thể giảm nhanh hơn nhiều so với một thẻ mỗi câu trả lời, hoặc ngược lại tăng lên. Việc nhảy từ 1.000 lên 3.000 cũng không có nghĩa khối lượng thực tế của bạn đã tăng gấp ba.

Hãy xem số thẻ đến hạn là chỉ dẫn, không phải con số bắt buộc phải về 0 trong hôm nay: dừng khi đạt “Lượt ôn tập mỗi ngày” và để phần còn lại sang ngày mai. Ôn ít hơn có thể nghĩa là bạn nhớ được tỷ lệ thẻ nhỏ hơn; cân bằng giữa thời gian ôn và khả năng ghi nhớ là quyết định của bạn.

## Tôi nhớ hết rồi, vậy sao vẫn hiện thẻ?

Hãy kiểm tra **Lượt ôn tập tối thiểu mỗi ngày** trong cài đặt bộ thẻ: cho đến khi bạn ôn đủ số đó trong hôm nay, nó bù thêm từ các thẻ có khả năng nhớ thấp nhất, kể cả khi mọi thẻ đều trên mục tiêu. Bộ thẻ mới mặc định là 40 (một phần năm giới hạn ôn tập hằng ngày); đặt 0 nếu bạn không muốn vậy.

## Khả năng nhớ của thẻ đã thấp hơn tỷ lệ ghi nhớ mục tiêu mà thẻ vẫn không hiện. Như vậy có bình thường không?

Thường là bình thường. Trước hết hãy kiểm tra các trường hợp sau:

- **Con số bạn đang xem không phải của RWKV.** “Tỷ lệ ghi nhớ” trong “Duyệt” được tính theo đường cong quên của FSRS (trạng thái trí nhớ FSRS-7 được cập nhật ngầm), không phải ước tính của RWKV. Bộ thẻ RWKV chỉ xếp hàng theo ước tính của chính RWKV, và hai con số có thể chênh nhau rất xa: FSRS có thể ra 60% trong khi RWKV ước tính 85%. Số liệu của RWKV nằm ở bảng RWKV trên trang chủ, mục “Khả năng nhớ hiện tại” và “Dưới mục tiêu”.
- **Bạn đã trả lời thẻ này hôm nay.** “Lặp lại trong ngày” giữ thẻ lại cho đến khi các bộ thẻ dùng chung thiết lập có thêm 5 lượt trả lời thẻ khác và đã qua 30 giây. Nếu chỉ còn thiếu thời gian, thẻ sẽ tự hiện; nếu còn thiếu lượt trả lời, hãy trả lời các thẻ khác trước.
- **“Lượt ôn tập mỗi ngày” của hôm nay đã dùng hết** (giới hạn của bộ thẻ cha cũng tính). Các thẻ đủ điều kiện ra theo khả năng nhớ từ thấp đến cao, phần vượt giới hạn chờ sang ngày mai.
- **Thẻ đang bị tạm ngưng hoặc hoãn** (“Tạm ngưng” / “Hoãn đến ngày mai”): khả năng nhớ thấp đến đâu cũng không hiện.
- **Bạn đang ôn một bộ thẻ khác.** Phiên ôn bắt đầu từ một bộ thẻ con chỉ hiện thẻ trong bộ thẻ con đó.

## “Dưới mục tiêu” ở trang chủ không khớp với số thẻ đến hạn của bộ thẻ, và hai thiết bị lệch nhau một hai thẻ?

“Dưới mục tiêu” trong bảng RWKV ở trang chủ là **hiện có bao nhiêu thẻ đang dưới mục tiêu** — một phép đo. Số thẻ đến hạn của bộ thẻ là **những gì thực sự nằm trong hàng đợi hôm nay**: cộng thêm các thẻ được bù bởi “Lượt ôn tập tối thiểu mỗi ngày”, trừ đi các thẻ bạn vừa trả lời đang chờ và các thẻ bị giới hạn hằng ngày cắt bớt. Hai con số này vốn được thiết kế để khác nhau.

Khi hai thiết bị lệch nhau một hai thẻ, thường đó là một thẻ nằm ngay trên đường mục tiêu mà chênh lệch thời gian rất nhỏ đẩy sang bên kia. Hãy cũng kiểm tra cả hai thiết bị dùng cùng **Kích thước mô hình** trong cài đặt bộ thẻ.

## RWKV có đọc nội dung trên thẻ của tôi không?

Không. Nó chỉ đọc hồ sơ ôn tập của bạn: bạn bấm nút nào, đã bao lâu kể từ lần ôn trước, bạn mất bao lâu để trả lời, thẻ đang ở giai đoạn học hay ôn tập, và mỗi câu trả lời thuộc thẻ, ghi chú, bộ thẻ và preset nào. Văn bản, hình ảnh và âm thanh trên thẻ không bao giờ được đưa cho nó.

Nó cũng không “huấn luyện” trên thiết bị của bạn. Trọng số của mô hình đã được huấn luyện từ trước; Fushi chỉ đọc lịch sử ôn tập của bạn để cập nhật bức tranh về trí nhớ của bạn. Vì vậy không cần chờ nó thu thập đủ dữ liệu hay “làm quen” với bạn trước.

## Các lượt ôn tập ở một bộ thẻ có ảnh hưởng đến các bộ thẻ khác không?

Có. RWKV đọc mọi lượt ôn tập ở mọi bộ thẻ trong cùng một hồ sơ, và biết mỗi lượt đến từ bộ thẻ và preset nào. Nhờ vậy nó dùng được trạng thái chung của bạn (ví dụ một đợt sa sút gần đây trên mọi mặt trận) mà vẫn phân biệt được bộ thẻ khó với bộ thẻ dễ. Đó cũng là lý do bấm “Lại” nhiều làm giảm khả năng nhớ của các thẻ khác trong cùng bộ thẻ, như đã nói ở trên.

Đây là một phần lý do nó chính xác, và thông thường bạn không cần tách riêng gì cả. Nếu bạn thực sự muốn hai nhóm thẻ hoàn toàn không ảnh hưởng nhau, hãy đặt chúng vào các hồ sơ khác nhau: mỗi hồ sơ có thẻ, lịch sử ôn tập và trạng thái RWKV riêng.

## Nếu tạm thời quay lại FSRS-7, tôi có mất gì không?

Không. Các bộ thẻ RWKV luôn giữ trạng thái trí nhớ FSRS-7 và ngày đến hạn của từng thẻ được cập nhật trong nền, nên sau khi đổi **Thuật toán lập lịch** của bộ thẻ sang FSRS-7, nó lập lịch từ các ngày đến hạn đó. Lịch sử ôn tập của bạn được giữ nguyên vẹn, và nếu quay lại RWKV, nó sẽ tính lại từ toàn bộ lịch sử.

## Các thiết lập khuyến nghị trong một bảng

| Thiết lập (cài đặt bộ thẻ) | Khuyến nghị | Vì sao |
|---|---|---|
| Tỷ lệ ghi nhớ mục tiêu | 60–80%; đừng dùng mức 90% mặc định của Anki | Khả năng nhớ của RWKV không bắt đầu từ 100% rồi giảm dần; ngay sau khi trả lời đúng, nó cũng chỉ nằm gần tỷ lệ đạt thực tế của bạn. Đặt mục tiêu cao hơn mức đó thì thẻ vừa trả lời vẫn dưới mục tiêu, cùng một nhóm thẻ cứ quay lại và lượng ôn tập bùng nổ. Quên hai đến bốn phần mười khi ôn là nhịp bình thường |
| Lượt ôn tập mỗi ngày | Mặc định 200 câu trả lời, gấp 10 lần số thẻ mới mỗi ngày mặc định (20); nếu đổi giới hạn thẻ mới, hãy điều chỉnh mục này theo cùng tỷ lệ | Số thẻ đến hạn của RWKV thay đổi theo từng câu trả lời và luôn có thẻ tụt xuống dưới mục tiêu, nên không có giới hạn thì bạn có thể cứ ôn mãi không dừng. Giới hạn là điểm dừng của hôm nay: thẻ ra theo tỷ lệ nhớ từ thấp đến cao; chạm giới hạn thì dừng, phần còn lại để mai |
| Các bước học / Các bước học lại | Để trống | Các bước là quy tắc cố định: trả lời đủ số lần là thẻ tốt nghiệp. Thường chỉ các bộ lập lịch theo ngày đến hạn như FSRS mới dùng. RWKV tự ước tính khi nào thẻ trả lời sai nên quay lại; để trống các bước là giao hoàn toàn thời điểm đó cho nó |
| Lượt ôn tập tối thiểu mỗi ngày | Mặc định 40, bằng một phần năm giới hạn ôn tập hằng ngày. Cho đến khi hôm nay bạn ôn đủ số này, hệ thống sẽ bù từ những thẻ có tỷ lệ nhớ thấp nhất dù mọi thẻ đều trên mục tiêu; đặt `0` nếu bạn không muốn vậy | RWKV chỉ cập nhật đánh giá dựa trên các câu trả lời mới. Chẳng hạn, ngay sau khi dọn xong lượng tồn đọng, nó có thể chỉ đưa ra mười mấy hai chục thẻ mỗi ngày; trả lời quá ít thì nó không có thông tin mới, nên các thẻ sau cũng không xuất hiện. Mỗi ngày trả lời ít nhất 25–50 thẻ có tỷ lệ nhớ thấp nhất sẽ cho nó một mẫu mới, và những thẻ cần ôn sẽ dần hiện ra |
