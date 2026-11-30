---
title: "Dùng Anki thế nào? FSRS, bốn nút và âm thanh ở mặt trước"
description: "Dành cho người ôn tập bằng Anki (mặc định của Fushi là chế độ ôn tập Fushi tích hợp, với lịch ôn đã được thiết lập sẵn). Ba việc cần làm một lần sau khi kết nối Anki: chuyển bộ lập lịch sang FSRS (mặc định đang tắt; trình hướng dẫn ban đầu có các bước), khi ôn chỉ dùng «Again» và «Good», và chỉ để từ cùng câu chứa nó ở mặt trước của thẻ, không bao giờ để âm thanh. Fushi cũng có thể sắp xếp lại các thẻ mới của Anki theo tần suất (AnkiConnect) và gộp nhiều dòng phụ đề thành một thẻ."
category: "Ôn tập và tạo thẻ"
order: 59
date: 2026-11-30
lang: vi
---

Mặc định Fushi dùng [chế độ ôn tập Fushi](/faq/srs.vi) tích hợp sẵn, trong đó lịch ôn mặc định dùng RWKV, FSRS-7 là tùy chọn, và không cần thiết lập thêm; bài này dành cho những ai đã chọn Anki. Sau khi [kết nối Anki](/faq/anki.vi) và [tạo thẻ đầu tiên](/faq/first-card.vi), có vài điều trong chính Anki đáng thiết lập đúng ngay từ đầu. Đây là cài đặt của Anki, không phải của Fushi.

## 1. Chuyển thuật toán sang FSRS

Anki có sẵn **FSRS**, một trong những thuật toán lặp lại ngắt quãng tốt nhất hiện nay, nhưng nó **bị tắt theo mặc định**; cho đến khi bạn bật, lịch ôn của bạn do SM-2 quyết định, một thuật toán từ hơn ba mươi năm trước. FSRS dự đoán khi nào bạn sẽ quên dựa trên lịch sử ôn tập thực tế và đạt cùng mức ghi nhớ với ít lượt ôn hơn.

Trình hướng dẫn ban đầu của Fushi có đúng một bước cho việc này (**Cài đặt → Chung → Hướng dẫn bắt đầu**, bước «Thiết lập Anki» sau khi bạn chọn Anki ở mục «Cách ôn tập»):

1. Trong Anki trên máy tính, bấm biểu tượng bánh răng cạnh bộ thẻ → **Tùy chọn** (AnkiDroid 2.17+ / AnkiMobile: nhấn giữ bộ thẻ → Tùy chọn);
2. cuộn xuống khối **FSRS** ở cuối cùng và bật lên; nó áp dụng cho toàn bộ bộ sưu tập, chỉ cần làm một lần;
3. bấm **Tối ưu hóa**, rồi lưu. Khi có chưa tới khoảng một nghìn lượt ôn, tham số mặc định đã tốt hơn SM-2; hãy tối ưu hóa lại khi bạn có nhiều lượt ôn hơn.

Khi đã bật FSRS, **đừng can thiệp vào lịch ôn**: một thẻ bị đẩy ra vài tuần là kết quả thuật toán đã tính; nếu bạn không tin nó thì đừng dùng. Nếu thời gian «lần ôn tiếp theo» trên các nút ảnh hưởng đến câu trả lời của bạn, hãy ẩn chúng trong cài đặt của Anki.

## 2. Chỉ dùng hai trong bốn nút

Nhớ lại mặt sau khi nhìn mặt trước, lật thẻ để kiểm tra, rồi bấm:

| Mức nhớ | Bấm |
|---|---|
| Không nhớ, hoặc nhớ sai | **Again** (nút 1) |
| Nhớ đúng, nhưng rất vất vả | Hard (nút 2) — tuyệt đối không bấm nếu bạn nhớ sai |
| Nhớ khá dễ dàng | **Good** (nút 3), nút bạn dùng nhiều nhất |
| Biết rất rõ | Easy (nút 4), hiếm khi dùng |

Không chắc? Cứ dùng **1 và 3**. Bấm nhầm «Hard» hoặc «Easy» tốn kém hơn là không dùng chúng. Chế độ ôn tập Fushi có cùng bốn nút, và trong cài đặt bộ thẻ có thể bật «Ẩn nút ‘Khó’ và ‘Dễ’».

## 3. Không để âm thanh ở mặt trước

Mặt trước chứa **từ** và **câu** mà từ đó xuất hiện, không có âm thanh. Đó là mặc định của bộ thẻ Lapis mà Fushi tạo: từ ở trên, câu ở dưới làm gợi ý (các loại thẻ được giải thích trong [mẫu Lapis](/faq/lapis-template.vi)). Nếu có âm thanh ở mặt trước, bạn sẽ luyện «có nhớ được nghĩa từ âm thanh không», chứ không phải «có nhớ được cách đọc và nghĩa khi nhìn thấy từ không», mà điều sau mới là thứ xảy ra trong phụ đề và sách. Âm thanh đặt ở mặt sau; hãy nghe sau khi lật thẻ.

## 4. Fushi có thể giúp bạn những gì ở đây

- **Sắp xếp lại thẻ mới theo tần suất**: **Cài đặt → Tạo thẻ** có «Sắp xếp thẻ mới theo tần suất», sắp xếp thẻ mới theo mức độ phổ biến của từ dựa trên từ điển tần suất của bạn (hoặc trường FreqSort của Lapis): từ phổ biến trước, từ hiếm sau. Hãy chạy sau mỗi phiên tạo thẻ, và dùng «Hoàn tác lần sắp xếp gần nhất» nếu có sai sót; khi bật «Tự động sắp xếp lại sau khi tạo thẻ», nó tự chạy khoảng 30 giây sau thẻ cuối cùng của bạn. Phía Anki, cả hai đều cần AnkiConnect (Anki trên máy tính); với chế độ ôn tập Fushi, chỉ cần đặt «Thứ tự thẻ mới» của bộ thẻ thành «Theo tần suất».
- **Nhiều dòng, một thẻ**: khi một câu thoại trải dài qua hai hoặc ba dòng phụ đề, hãy **chọn nhiều dòng** trong danh sách phụ đề trước khi tạo thẻ; câu và âm thanh sẽ bao phủ toàn bộ đoạn. Tra từ cũng gộp các dòng phụ đề liền kề.
- **Bao nhiêu thẻ mỗi ngày**: càng ít càng tốt. Khoảng mười thẻ mới mỗi ngày trong khi vẫn tiếp tục xem tốt hơn là một trăm thẻ trong một ngày rồi hôm sau không mở phần ôn tập. Những từ nào xứng đáng có thẻ: [thẻ đầu tiên](/faq/first-card.vi).
- **Mẫu thẻ**: bộ thẻ do Fushi tạo dùng Lapis; ánh xạ trường nằm ở **Cài đặt → Tạo thẻ**, và bạn cũng có thể ánh xạ loại ghi chú của riêng mình.

## Các tình huống thường gặp

- **Lỗi khi nhập bộ thẻ**: nhiều khả năng là bản Anki lỗi thời tải từ trang bên thứ ba; hãy cài bản chính thức từ [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Thẻ vào nhầm bộ thẻ / các trường trống**: kiểm tra ánh xạ bộ thẻ và trường trong **Cài đặt → Tạo thẻ**; đổi loại ghi chú thì phải ánh xạ lại.
- **Thẻ làm trên điện thoại cần chuyển sang Anki trên máy tính**: dùng «Gửi thẻ đến thiết bị đã ghép nối» từ [Fushi Interconnect](/faq/interconnect.vi); với các lựa chọn khác (thẻ đang chờ, đồng bộ khi chưa cài Anki), xem [Kết nối Anki thế nào?](/faq/anki.vi).
