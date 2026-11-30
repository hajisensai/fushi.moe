---
title: "Cài âm thanh từ vựng trong Fushi thế nào? Làm sao nghe khi tra từ và đưa vào thẻ?"
description: "Cách phát âm của từ đến từ các nguồn âm thanh: thư viện phát âm cục bộ trong gói khuyến nghị (tiếng Nhật + tiếng Anh), cơ sở dữ liệu âm thanh cùng định dạng với Local Audio Server của Yomitan, một liên kết trực tuyến tùy chỉnh, hoặc thư viện trên máy tính của bạn qua Fushi Interconnect. Sau khi thiết lập, chạm vào biểu tượng loa trong cửa sổ tra từ để nghe, và các thẻ bạn tạo (ôn tập của Fushi hoặc Anki) sẽ tự động có âm thanh của từ."
category: "Tra từ và từ điển"
order: 123
date: 2026-11-30
lang: vi
---

Mỗi mục trong cửa sổ tra từ đều có một **biểu tượng loa** bên cạnh: chạm vào để nghe cách phát âm chuẩn của từ. Với tiếng Nhật, điều này rất quan trọng: cách đọc của từ kanji, cao độ (pitch), nguyên âm dài và phụ âm đôi rất dễ đọc sai nếu chỉ nhìn kana, nhưng nghe một lần là thấy rõ. Khi tạo thẻ, đoạn âm thanh đó cũng được đưa vào thẻ để bạn nghe lại khi ôn tập trong Fushi (hoặc Anki).

Tuy nhiên, biểu tượng loa tự nó không phát ra tiếng; nó tìm âm thanh trong **các nguồn âm thanh** của bạn. Trang này nói về các loại nguồn, cách cài đặt và cách sử dụng chúng.

Trước hết, hãy phân biệt hai thứ: **âm thanh từ vựng** là cấp độ từ điển, "từ này được đọc thế nào", mỗi từ một đoạn ngắn; **âm thanh câu** là câu thoại gốc trong anime hoặc sách nói bạn đang xem, được cắt trực tiếp từ nội dung phương tiện. Trang này chỉ nói về loại đầu tiên. Âm thanh câu không cần thiết lập: Fushi tự cắt từ nội dung đang phát khi bạn tạo thẻ.

## Cách dễ: thư viện cục bộ trong gói khuyến nghị

Sau khi cài [gói khuyến nghị](/faq/pack.vi) trong trình hướng dẫn làm quen, bạn có một **thư viện âm thanh phát âm cục bộ** bao gồm tiếng Nhật và tiếng Anh. Thư viện nằm trên thiết bị của bạn nên khi tra từ không cần dùng mạng hay chờ đợi: chạm vào loa là phát. Nếu bạn chỉ học tiếng Nhật hoặc tiếng Anh, gói này là đủ.

Nếu bạn học ngôn ngữ khác, hoặc không muốn dùng gói (nó khá nặng), hãy đọc tiếp để tự thiết lập.

## Các loại nguồn âm thanh

Mọi thứ nằm trong **Cài đặt → Tra cứu → Phát âm & phản hồi → Quản lý nguồn âm thanh** (mục "Thiết lập âm thanh phát âm" của trình hướng dẫn mở cùng hộp thoại này). Bạn có thể thêm nhiều nguồn; chúng được thử theo thứ tự trong danh sách:

| Nguồn | Là gì | Phù hợp cho |
|---|---|---|
| **Âm thanh cục bộ** | Một tệp cơ sở dữ liệu âm thanh trên thiết bị này | Dùng ngoại tuyến, nhanh, tra từ thường xuyên |
| **Âm thanh từ xa** | Mẫu liên kết http(s) trả về một tệp âm thanh | Dịch vụ phát âm trực tuyến có sẵn |
| **Fushi Interconnect** | Thư viện phát âm trên thiết bị khác đã ghép nối (thường là máy tính) | Điện thoại không muốn chứa tệp lớn |

### Cơ sở dữ liệu âm thanh cục bộ

Chạm "**Thêm cơ sở dữ liệu âm thanh cục bộ**" và chọn một tệp cơ sở dữ liệu âm thanh. Định dạng **giống hệt** định dạng Local Audio Server của Yomitan dùng: nếu bạn đã tải dữ liệu này cho Yomitan (bản ghi từ NHK, các từ điển, jpod, forvo và các nguồn khác), chỉ cần chọn tệp cơ sở dữ liệu của nó (`entries.db`; bản Android thường dùng `android.db`) là dùng được, không cần chuyển đổi.

Bộ chọn có tùy chọn "**Tham chiếu tệp gốc (không sao chép)**": cơ sở dữ liệu giữ nguyên chỗ cũ và được đọc từ đường dẫn gốc; nguồn sẽ hỏng nếu tệp bị di chuyển hoặc xóa. Các cơ sở dữ liệu này thường vài GB, nên tham chiếu giúp bạn không phải có bản sao thứ hai. Trên Android, nếu hệ thống chỉ đưa cho Fushi một bản sao tạm (không có đường dẫn thật), bạn sẽ thấy thông báo rằng tệp đã chọn là bản sao tạm và một bản sao lâu dài sẽ được nhập thay thế; khi đó sao chép là lựa chọn duy nhất.

Một cơ sở dữ liệu thường chứa nhiều nguồn ghi âm (các từ điển, người đọc khác nhau). Sau khi thêm, dùng "**Chỉnh sửa nguồn**" ở nguồn đó để đánh dấu các nguồn con sẽ dùng và đặt "**Ưu tiên nguồn**", ví dụ đặt NHK trước forvo để cách đọc chuẩn của phát thanh viên được ưu tiên.

Nếu bạn thấy "Không thể sử dụng cơ sở dữ liệu âm thanh. Vui lòng chọn lại tệp DB gốc.", nhiều khả năng bạn đã di chuyển hoặc xóa tệp được tham chiếu; dùng "Chọn lại cơ sở dữ liệu âm thanh" để trỏ lại, cài đặt nguồn con của bạn vẫn được giữ.

### Âm thanh từ xa (liên kết tùy chỉnh)

Nhập địa chỉ http(s) dùng `{term}` (từ đầu mục) và `{reading}` làm chỗ giữ chỗ; chúng được thay bằng từ hiện tại lúc tra cứu. Liên kết phải là http(s) và chứa chỗ giữ chỗ của từ hoặc cách đọc, nếu không sẽ không lưu được. Liên kết có thể trả về chính tệp âm thanh hoặc JSON danh sách nguồn âm thanh kiểu Yomitan (loại mà máy chủ âm thanh cục bộ của Yomitan trả về); cả hai đều dùng được.

Các liên kết trỏ đến chính thiết bị này (`127.0.0.1`, `localhost`, v.v.) sẽ có cảnh báo: hãy trỏ lại khi đổi máy. Chẳng hạn, bạn có thể cắm Yomitan Local Audio Server do bạn tự chạy theo cách này, nhưng vì Fushi đọc trực tiếp được cơ sở dữ liệu đó, "Âm thanh cục bộ" ở trên đơn giản hơn.

### Fushi Interconnect

Không muốn chứa vài GB âm thanh trên điện thoại? Khi máy tính chạy máy chủ [Fushi Interconnect](/faq/interconnect.vi) và điện thoại đã ghép nối, hãy thêm nguồn "**Fushi Interconnect**" trên điện thoại, và khi tra từ âm thanh sẽ được lấy từ thư viện của máy tính. Khi máy tính tắt, nguồn đó không phản hồi được, nên bạn có thể đặt thêm một nguồn từ xa phía sau làm dự phòng.

## Nghe khi tra từ

- **Chạm vào loa**: phát nguồn mặc định, tức nguồn đầu tiên trong danh sách có từ đó.
- **Nhấn giữ loa (cảm ứng) / nhấp chuột phải (máy tính)**: mở menu "chọn nguồn âm thanh" liệt kê mọi bản ghi mà từng nguồn đang bật tìm được cho từ này (tên nguồn + người đọc / biến thể); chạm vào một bản để phát. Khi tiêu điểm bàn phím ở loa, Shift+F10 hoặc phím menu cũng mở được. Lựa chọn này **chỉ ảnh hưởng đến lần phát đó**.
- **Phím tắt**: "Phát âm thanh từ" trong nhóm "Popup từ điển" hoạt động khi con trỏ nằm trên cửa sổ; gán lại trong Cài đặt → Chung → Bàn phím và tay cầm → Phím tắt.
- **Tự đọc từ khi tra cứu** (Cài đặt → Tra cứu → Phát âm & phản hồi, mặc định bật): phát âm thanh của nguồn đầu tiên ngay khi cửa sổ mở. Hãy tắt nếu thấy ồn quá.
- **Âm lượng tra từ**: thanh trượt trong cùng nhóm, chỉ đặt âm lượng của âm thanh từ vựng, độc lập với video và sách nói.

Khi không tìm thấy gì, "Không có âm thanh khả dụng" xuất hiện bên cạnh loa. Đó không phải lỗi: cơ sở dữ liệu không có từ đó, hoặc từ đầu mục / cách đọc không khớp (thường gặp với danh từ riêng, từ mới và cách đọc hiếm).

### Đọc bằng giọng tổng hợp (TTS) là phương án cuối

Khi cả âm thanh cục bộ lẫn trực tuyến đều không có từ đó, Fushi chuyển sang chuyển văn bản thành giọng nói (TTS) để tạo cách phát âm, và thẻ cũng dùng nó. Mặc định dùng **Giọng hệ thống** (bộ máy đọc tích hợp của từng nền tảng); trong nhóm "Phát âm dự phòng" tại **Cài đặt → Mô hình → Tổng hợp giọng nói (TTS)**, bạn có thể chọn giọng khác đã thiết lập trong "Giọng đọc to", hoặc "Không dùng TTS", và đặt riêng "Tốc độ giọng dự phòng". Với giọng trực tuyến, văn bản của mục từ được gửi đến dịch vụ đó. Giọng tổng hợp không thể sánh với bản ghi thật, đặc biệt cao độ (pitch accent) có thể lệch, nên chỉ xem là phương án dự phòng.

## Âm thanh từ vựng vào thẻ như thế nào

Khi bạn tạo thẻ bằng nút dấu cộng, âm thanh từ vựng được đưa vào thẻ tự động. [Ôn tập của Fushi](/faq/srs.vi) mặc định dùng loại ghi chú dựng sẵn "Thẻ Fushi": âm thanh được đưa thẳng vào và lưu trong thư viện ôn tập, không cần cấu hình gì.

### Nếu bạn muốn tiếp tục dùng Anki

Âm thanh từ vựng điền vào trường được ánh xạ tới `{audio}`, và tệp âm thanh được lưu trong bộ sưu tập media của Anki, nên thẻ vẫn phát được ngay cả ngoài Fushi.

- Với **bộ thẻ Lapis** mà Fushi tạo chỉ bằng một chạm, `ExpressionAudio` đã được ánh xạ tới `{audio}`; không cần thiết lập gì.
- Với loại ghi chú của riêng bạn, hãy ánh xạ trường âm thanh tới `{audio}` trong **Cài đặt → Tạo thẻ → Ánh xạ trường**.
- Việc tạo thẻ dùng **nguồn mặc định** (cùng đoạn mà loa phát), không phải nguồn bạn chọn tạm từ menu nhấn giữ. Để thẻ luôn dùng một nguồn ghi âm nhất định, hãy chuyển nó lên đầu trong "Quản lý nguồn âm thanh" / "Chỉnh sửa nguồn".
- Thẻ cũng nhận **âm thanh câu** (`{sentence-audio}`, câu thoại gốc); đừng nhầm hai loại này.

Âm thanh từ vựng có nên nằm ở mặt trước thẻ hay không là vấn đề phương pháp học; chúng tôi khuyên không đặt ở mặt trước và nghe ở mặt sau, lý do xem tại [Tôi nên thiết lập gì trong Anki sau khi kết nối?](/faq/anki-basics.vi) (cùng lập luận cũng áp dụng cho ôn tập của Fushi)

## Nền tảng và các vấn đề thường gặp

- **Điện thoại không đủ bộ nhớ**: dùng "Tham chiếu tệp gốc" để tránh sao chép, hoặc đơn giản dùng nguồn "Fushi Interconnect" và để điện thoại hỏi máy tính.
- **Chọn cơ sở dữ liệu lớn trên Android chậm / thất bại**: hãy chắc rằng bạn chọn đúng tệp cơ sở dữ liệu chứ không phải tệp nén; khi đã đánh dấu "Tham chiếu tệp gốc (không sao chép)" và có đường dẫn tệp thật, Fushi không tạo thêm bản sao nhiều GB.
- **Tệp này không phải cơ sở dữ liệu âm thanh dùng được**: sai tệp (không phải cơ sở dữ liệu Local Audio Server, hoặc không có âm thanh).
- **Nguồn từ xa hết thời gian chờ / không phân giải được máy chủ**: liên kết sai, dịch vụ không chạy hoặc mạng không tới được; hãy xóa các nguồn từ xa không dùng để việc tra từ không phải chờ chúng.
- **Chỉ một số từ có âm thanh**: không thư viện nào bao phủ mọi từ. Thêm nguồn khác (cơ sở dữ liệu khác hoặc nguồn trực tuyến) sẽ lấp một phần khoảng trống, nhưng đừng theo đuổi 100%.
- Cao độ (pitch accent) và âm thanh hiệu quả nhất khi dùng cùng nhau; xem [Làm sao hiển thị cao độ (pitch accent) tiếng Nhật](/faq/pitch-accent.vi). Các nút khác của cửa sổ được giải thích trong [Cửa sổ tra từ hoạt động thế nào?](/faq/lookup-popup.vi)
