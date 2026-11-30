---
title: "Popup tra cứu của Fushi hoạt động thế nào? Chạm để tra, tra khi di chuột, tra ngay trong popup, tạo thẻ bằng nút cộng"
description: "Chạm vào một từ khi xem anime, đọc light novel hay manga là popup tra cứu mở ra: nhiều từ điển theo thứ tự của bạn, động từ và tính từ được đưa về dạng từ điển, các từ trong phần định nghĩa có thể chạm để tra tiếp, biểu tượng loa để nghe âm thanh của từ và nút cộng để tạo thẻ vào Ôn tập Fushi (hoặc Anki). Trang này giải thích từng nút và từng thiết lập."
category: "Tra từ và từ điển"
order: 120
date: 2026-11-30
lang: vi
---

Mọi lượt tra cứu trong Fushi đều kết thúc ở cùng một nơi: **popup tra cứu**. Trình đọc, phụ đề video, văn bản OCR của manga, lớp phủ galgame, trang tra cứu trên màn hình chính, tra cứu toàn cục trên máy tính và tiện ích trình duyệt đều mở cùng một popup — cùng thứ tự từ điển, cùng bố cục, cùng nút cộng để tạo thẻ. Học một lần là dùng được ở mọi nơi.

Nếu bạn chưa cài từ điển, hãy đọc [Làm sao để nhập từ điển](/faq/dictionaries.vi) trước, hoặc cứ cài [gói khuyến nghị](/faq/pack.vi); popup trống gần như luôn có nghĩa là chưa nạp từ điển nào.

## Cách kích hoạt tra cứu: chạm, di chuột, Shift

| Ở đâu | Cách làm |
|---|---|
| Văn bản trong trình đọc, phụ đề video / anime, văn bản OCR manga, lớp phủ hội thoại galgame | **Chạm** vào từ |
| Máy tính (Windows / macOS / Linux) khi bật “Tra cứu khi di chuột” | **Dừng** chuột trên một ký tự — không cần bấm |
| Tiện ích trình duyệt (mọi trang web) | **Giữ Shift** và rê chuột qua từ; xem [Làm sao để tra từ trong trình duyệt](/faq/browser-lookup.vi) |
| Trang web trong mô-đun “Trình duyệt” tích hợp của Fushi | **Chạm** vào từ |
| Trang tra cứu trên màn hình chính | Nhập hoặc dán văn bản, rồi chạm vào một từ trong đó |

Thứ bạn chạm là một **vị trí**, không phải một từ: Fushi lấy một đoạn văn bản bắt đầu từ ký tự bạn chạm và đưa cho bộ máy từ điển để khớp dài nhất — mục khớp dài nhất được xếp lên đầu. Chạm vào 食 trong 食べられなかった sẽ ra 食べる; chạm vào べ thì việc khớp bắt đầu từ べ. Chạm vào ký tự đầu tiên của từ cho kết quả tốt nhất.

Các thiết lập kích hoạt nằm ở **Cài đặt → Tra cứu → Nút tra từ**:

- **Tra cứu khi di chuột**: tự động tra khi chuột dừng trên một ký tự; không cần bấm hay giữ Shift. Chỉ kích hoạt tối đa một lớp popup. Chỉ có trên máy tính. Mặc định tắt.
- **Tiếp tục khi rời khỏi tra từ**: sau khi tra bằng cách di chuột trong video, rê con trỏ ra khỏi phụ đề thì popup đóng và phát lại tiếp tục. Mặc định bật; chỉ áp dụng cho lượt tra bắt đầu bằng di chuột.
- **Quét văn bản không phải tiếng Nhật**: khi tắt, vùng chọn dừng ở các ký tự không phải tiếng Nhật thay vì nuốt luôn chữ Latinh hay chữ số bên cạnh. Mặc định bật. Hãy giữ bật nếu bạn học ngôn ngữ khác tiếng Nhật.
- **Số từ đầu tối đa trong kết quả từ điển**: một lượt tra liệt kê bao nhiêu từ đầu mục. Ít hơn thì popup ngắn hơn; nhiều hơn thì hiện thêm các ứng viên kiểu “cũng có thể là từ này”.

Ngoài ra, “Tạm dừng khi tra cứu” trong **Cài đặt → Tra cứu → Phát âm & phản hồi** (mặc định bật) sẽ tạm dừng video / sách nói khi bạn tra và tiếp tục khi bạn đóng popup.

## Trong popup có gì: nhiều từ điển, ghi chú biến cách, âm điệu, tần suất

Một mục đọc đại khái từ trên xuống dưới:

1. **Từ đầu mục và cách đọc**, kèm **biểu tượng loa** (phát âm thanh của từ) và **nút cộng** (tạo thẻ) bên cạnh.
2. **Thẻ trả về dạng gốc**: bạn chạm vào 食べられなかった, mục là 食べる, và các thẻ nhỏ ở giữa cho biết nó đã qua những biến đổi nào (khả năng, phủ định, quá khứ…). Thẻ nào có giải thích thì xem trước khi rê chuột và ghim một ghi chú ngữ pháp ngắn khi bấm.
3. **Trọng âm (pitch accent)**: chỉ khi đã cài từ điển trọng âm — các đường cao/thấp vẽ phía trên cách đọc, theo sau là số như `[0]` hoặc `[2]`; xem [Làm sao để hiển thị trọng âm tiếng Nhật](/faq/pitch-accent.vi).
4. **Tần suất**: chỉ khi đã cài từ điển tần suất — thứ hạng của từ trong từng danh sách tần suất; xem [Từ điển tần suất là gì](/faq/frequency.vi).
5. **Định nghĩa** từ từng từ điển từ vựng, hết từ điển này đến từ điển khác theo thứ tự bạn đặt trong phần quản lý từ điển.

Khi có nhiều từ điển, popup sẽ dài ra. Một vài công tắc trong **Cài đặt → Tra cứu → Nội dung mục từ** sinh ra đúng cho việc này:

- **Thu gọn từ điển** (mặc định bật): mọi từ điển ban đầu đều thu gọn; chạm vào tiêu đề để mở rộng. Kết hợp với “Tự động mở rộng hàng”, bạn có thể để mở một hai hàng đầu và thu gọn phần còn lại.
- **Số cột từ điển tối đa (tự động lấp đầy)**: bố trí các ô từ điển thành nhiều cột trên màn hình rộng; màn hình hẹp tự dùng ít cột hơn.
- **Giải nghĩa thu gọn**: hiện các mục giải nghĩa trên cùng một dòng, ngăn cách bằng “ | ”, thay vì mỗi mục một dòng.
- **Hiển thị thẻ biểu đạt**: hiện thẻ từ loại / cách dùng trên từ đầu mục.

Thứ tự từ điển, ẩn và thu gọn theo từng từ điển nằm ở **Cài đặt → Tra cứu → Từ điển**; phông chữ và màu sắc nằm ở “Kiểu dáng từ điển”, nơi mỗi từ điển có thể có kiểu riêng.

### Trả về dạng gốc: vì sao từ đã biến cách vẫn tìm được dạng từ điển

Động từ và tính từ tiếng Nhật biến cách rất nhiều còn từ điển chỉ liệt kê dạng gốc. Bộ máy từ điển của Fushi có sẵn **quy tắc trả về dạng gốc**: nó đi ngược văn bản bạn chạm từng bước (なかった → ない → thân từ trước phủ định → dạng gốc), tra từng ứng viên, đưa các kết quả khớp vào danh sách và hiển thị đường đi bằng các thẻ nói trên.

Không chỉ tiếng Nhật. Fushi có quy tắc trả về dạng gốc cho hơn một chục ngôn ngữ, gồm tiếng Nhật, Anh, Đức, Pháp, Tây Ban Nha, Hàn, Ả Rập và Latinh; tiếng Anh còn xử lý thêm dạng bất quy tắc và cụm động từ (gave up → give up). Ngôn ngữ chưa có quy tắc vẫn tra được — chỉ là bạn cần trúng dạng gốc. Bạn tra được những ngôn ngữ nào tùy vào các từ điển đã nhập; xem [Chỉ dùng cho tiếng Nhật thôi sao?](/faq/languages.vi).

## Chạm vào từ ngay trong popup: tra cứu đệ quy (lồng nhau)

Trong định nghĩa có một từ bạn chưa biết? **Chạm ngay vào nó trong popup.** Fushi xếp một popup mới lên trên popup hiện tại và tra từ mới; bạn có thể tiếp tục chạm trong đó và đi sâu từng lớp. Người dùng Yomitan gọi đây là tra cứu đệ quy.

- Khi popup con đang mở, chạm vào bất kỳ đâu trong popup cha (kể cả văn bản định nghĩa) trước hết sẽ **đóng các popup phía trên** và đưa bạn về lớp đó; chỉ sau đó chạm vào một từ trong popup cha mới tra từ mới. Một cú chạm nhầm vào lớp bên dưới không bao giờ làm mất lớp bạn đang đọc.
- Các liên kết tham chiếu chéo mà từ điển MDX đặt trong định nghĩa (“→ xem …”) cũng chạy lại việc tra ngay trong popup thay vì chuyển popup đi nơi khác.
- Ở các màn hình tra cứu độc lập như trang tra cứu trên màn hình chính hay tra cứu từ clipboard, thanh trên của popup còn có nút “Quay lại” và “Tiến tới” để di chuyển giữa các từ đã tra.
- Tra cứu toàn cục trên máy tính (thẻ tra cứu bên ngoài Fushi) cũng hỗ trợ lồng nhau; xem [Tôi có thể tra từ trong bất kỳ ứng dụng nào trên máy tính không?](/faq/global-lookup.vi)

Ngoại lệ duy nhất là “Tra cứu khi di chuột”: di chuột chỉ kích hoạt tối đa một lớp popup, nếu không việc rê chuột qua một định nghĩa sẽ gây ra một chuỗi popup. Muốn đi sâu tiếp thì hãy chạm.

## Tạo thẻ bằng nút cộng: một chạm, một thẻ

**Nút cộng** bên cạnh một mục là nút tạo thẻ. Theo mặc định thẻ vào [Ôn tập Fushi](/faq/srs.vi) tích hợp, không cần Anki; nếu muốn tiếp tục dùng Anki, hãy đặt **Đích tạo thẻ** thành **Anki** trong **Cài đặt → Tạo thẻ** và kết nối nó (xem [Làm sao để kết nối Anki?](/faq/anki.vi)) — thanh trên của popup tra cứu cũng cho phép chuyển tạm thời. Thẻ tự động mang theo từ đầu mục, cách đọc, định nghĩa, âm thanh của từ, trọng âm và tần suất, cộng với **câu** bạn đang ở, ảnh chụp màn hình hoặc đoạn video và âm thanh gốc — cái nào vào trường nào do **Cài đặt → Tạo thẻ → Ánh xạ trường** quyết định. Loại ghi chú “Fushi card” mặc định của Ôn tập Fushi và bộ thẻ Lapis mà Fushi tạo cho Anki không cần cấu hình.

Vài chi tiết dễ bỏ sót:

- **Dùng định nghĩa của một từ điển cụ thể làm định nghĩa chính**: nhấn giữ tiêu đề của từ điển đó; nó chuyển sang chữ đậm màu nhấn để báo là đã chọn. Tạo thẻ lúc này thì trường định nghĩa chính dùng từ điển đó thay vì từ điển đầu tiên.
- **Từ đã có thẻ**: nút cộng chuyển thành ✓. Chạm vào sẽ cho bạn chọn: ghi đè thẻ hiện có nào, xem / mở nó trong Ôn tập Fushi (mở trong Anki nếu bạn dùng Anki), thêm một thẻ trùng mới, hoặc hủy.
- **Sai câu / muốn thêm một câu**: “**Tạo thẻ nâng cao**” trong popup mở một bảng tạo thẻ, ở đó bạn có thể chọn “Thêm câu trước”, “Thêm câu sau” hoặc “Sửa câu” — và nghe thử âm thanh nếu có — rồi bấm “Xác nhận”. Bạn cũng có thể dùng “Thêm câu này vào thẻ” cho nhiều câu trước rồi gộp thành một thẻ duy nhất.
- **Dùng Anki mà nó không chạy**: thẻ không bị mất; nó chờ trong hàng đợi và được gửi vào lần tới khi Anki truy cập được.

Hướng dẫn đầy đủ về thẻ đầu tiên có ở [Làm sao để tạo thẻ đầu tiên?](/faq/first-card.vi); phần ôn tập nằm ở [Tôi có thể ôn tập mà không cần Anki không?](/faq/srs.vi); nếu dùng Anki, các thiết lập khuyến nghị ở [Sau khi kết nối tôi nên thiết lập gì trong Anki?](/faq/anki-basics.vi).

## Bàn phím, chuột và tay cầm

- **Con lăn chuột** cuộn popup; **Alt + con lăn** nhảy đến mục trước / sau. Tốc độ cuộn là “Tốc độ cuộn popup” trong Cài đặt → Tra cứu.
- Nhóm phím tắt “Popup từ điển” (hoạt động khi con trỏ đang ở trên popup từ điển) gồm “Phát âm thanh của từ”, “Tạo thẻ (thu thập)”, “Mục từ trước” và “Mục từ tiếp theo”; đổi phím trong **Cài đặt → Chung → Bàn phím và tay cầm → Phím tắt**.
- Trên tay cầm, mặc định D-pad lên/xuống chuyển giữa các mục.
- Trên điện thoại bạn có thể vuốt để đóng popup; việc vuốt có đóng hay không, độ nhạy khi vuốt và “Hiệu ứng đóng popup” đều nằm ở Cài đặt → Tra cứu → Cửa sổ popup.

## Popup quá lớn, quá nhỏ hoặc che mất văn bản

**Cài đặt → Tra cứu → Cửa sổ popup**:

- **Chiều rộng tối đa popup / Chiều cao tối đa cửa sổ tra**: kích thước popup; trên máy tính, kéo góc dưới bên phải của popup cũng thay đổi các giá trị này. Tiểu thuyết, manga và video dùng chung.
- **Popup gắn đáy**: thay vì đi theo từ, popup được ghim thành một bảng rộng hết màn hình ở cạnh dưới. Có thể bật theo từng ngữ cảnh (Gắn đáy trong tiểu thuyết / manga / video / game) — rất hợp để đọc tiểu thuyết trên điện thoại khi cầm dọc.
- **Cuộn tức thì cửa sổ tra**: dành cho màn hình e-ink; popup nhảy một khoảng cố định, không có hiệu ứng cuộn.
- Trong tiểu thuyết dọc, popup được đặt ở bên trái hoặc bên phải của cột hiện tại để không che cột bạn đang đọc.

## Các vấn đề thường gặp

- **Chạm không có phản ứng / popup trống**: hãy chắc chắn đã nhập từ điển và chúng không bị ẩn; gõ một từ thông dụng vào trang tra cứu trên màn hình chính — nếu cũng không tìm thấy gì thì đó là vấn đề từ điển.
- **Kết quả luôn chỉ là một ký tự**: có lẽ bạn chạm vào giữa hoặc cuối từ — hãy chạm vào ký tự đầu tiên; hoặc bạn thiếu từ điển cho loại từ đó.
- **Chữ trong popup quá nhỏ**: thanh trên của popup có nút phóng to / thu nhỏ chữ từ điển, và trong Cài đặt có “Cỡ chữ từ điển”.
- **Nhiều từ điển lặp lại cùng nội dung**: đưa những từ điển ít đọc xuống thấp hơn và thu gọn chúng; xem [Làm sao để nhập từ điển](/faq/dictionaries.vi).
