---
title: "Làm sao đặt chữ dọc / ngang, phông chữ, cỡ chữ, giãn dòng và furigana trong trình đọc của Fushi?"
description: "Toàn bộ bố cục để đọc light novel tiếng Nhật nằm trong Cài đặt trình đọc: chuyển giữa chữ dọc và ngang chỉ bằng một chạm, nhập phông Mincho hoặc Gothic yêu thích làm phông nội dung, và chỉnh cỡ chữ, chiều cao dòng, lề cùng trang đơn / trang đôi với bản xem trước trực tiếp; furigana có thể hiện nguyên trạng, chạm để hiện, làm mờ hoặc ẩn hoàn toàn để luyện cách đọc."
category: "Giá sách"
order: 63
date: 2026-11-30
lang: vi
---

Với cùng một EPUB, đổi phông chữ hoặc giãn dòng thêm một chút cũng làm khác hẳn mức độ mỏi mắt khi đọc. Mọi tùy chọn bố cục trong trình đọc của Fushi đều có thể thay đổi ngay khi đọc; văn bản được dàn lại tức thì theo kiểu mới mà không cần thoát khỏi sách. Bài này đi lần lượt qua hướng chữ → phông chữ → khoảng cách → furigana → giao diện và kiểu sách, dùng đúng tên cài đặt như trong ứng dụng.

## Chỉnh ở đâu

- **Khi đang đọc**: chạm vào chỗ trống để hiện các thanh điều khiển rồi chạm **Cài đặt trình đọc**. Bảng có nhiều trang: **Giao diện & phông chữ** (giấy đọc, phông nội dung, cỡ chữ, độ đậm phông chữ, hiển thị furigana), **Bố cục** (chế độ, hướng, chiều cao dòng, lề, tùy chọn nâng cao), **Lật trang & cử chỉ**, **Sách nói** và **Tra từ**. Một đoạn tiếng Nhật mẫu ngắn trong bảng cho bạn xem trước thay đổi ngay khi chỉnh.
- **Ngoài sách**: **Cài đặt → Đọc sách** có các cài đặt tương tự, chia theo nhóm như "Chế độ & hướng", "Trang và trang đôi", "Kiểu chữ" và "Lề".

Đây là cài đặt trình đọc chung, một bộ dùng cho mọi sách.

## Dọc hay ngang

**Cài đặt trình đọc → Bố cục → Thường dùng → Hướng viết**: "Dọc" hoặc "Ngang". Mặc định là dọc, đọc từ phải sang trái như bunkobon của Nhật; hãy chuyển sang ngang cho web novel ngang, sách tiếng Anh, hoặc nếu bạn không quen chữ dọc. Chuyển đổi không làm mất vị trí đọc.

Chữ dọc có thêm vài tùy chọn tinh chỉnh trong **Bố cục → Nâng cao** (bị ẩn khi chuyển sang ngang):

- **Hướng văn bản**: cách đặt chữ cái Latin và chữ số trong văn bản dọc. "Hỗn hợp" (mặc định) xoay các chữ nửa chiều rộng nằm ngang chạy dọc theo dòng; "Thẳng đứng" dựng từng chữ đứng lên và xếp xuống dưới như kanji.
- **Khoảng cách chữ (dọc)**: bật kerning dọc của chính phông chữ, giúp dấu câu và kana nhỏ sát nhau hơn.
- **VPAL (thay thế dọc)**: bật các glyph dọc tỷ lệ của phông chữ, cho khoảng cách kana tự nhiên hơn. Bạn chỉ thấy khác biệt nếu phông chữ thực sự có các tính năng OpenType này.

Cả ba chế độ — phân trang, cuộn, visual novel — đều kết hợp được với mỗi hướng; xem [Tôi nên dùng chế độ đọc nào?](/faq/reader-modes.vi).

## Phông chữ, cỡ chữ và độ đậm

**Phông nội dung** mở **Thư viện phông** dùng chung cho toàn ứng dụng, nơi bạn có thể:

- **Nhập tệp phông chữ**: chọn tệp phông TTF / OTF hoặc tương tự từ thiết bị;
- **Nhập từ URL**: dán địa chỉ tải của một tệp phông;
- **Thêm phông hệ thống**: dùng phông đã cài sẵn trên máy tính;
- **Phông chữ đề xuất**: vài phông Trung / Nhật thông dụng, tải về bằng một chạm.

Với mỗi phông, bạn có thể đánh dấu "Vai trò phông chữ" — "Phông nội dung tiểu thuyết", "Phông từ điển", "Video Subtitle Font", v.v. độc lập với nhau; kéo các phông để đặt thứ tự ưu tiên, phông ở trên được dùng trước còn phông sau chỉ bù các ký tự còn thiếu. Mặc định là "Mặc định (phông của sách / hệ thống)": không ép gì cả, dùng phông do chính EPUB khai báo, nếu không có thì dùng phông hệ thống.

Chuỗi phông còn phụ thuộc vào **ngôn ngữ nội dung**: cùng một chữ kanji có hình dạng chuẩn khác nhau trong tiếng Nhật, Hán giản thể và Hán phồn thể, và Fushi chọn phông theo ngôn ngữ của sách. Nếu EPUB khai báo ngôn ngữ thì dùng tự động; nếu sai hoặc thiếu, hãy nhấn giữ sách trong Sách rồi chọn "Ngôn ngữ nội dung" để đặt thủ công. Mặc định toàn cục nằm ở **Cài đặt → Chung → Ngôn ngữ nội dung mặc định**.

**Cỡ chữ**: 8–128, mặc định 22. Trên điện thoại 18–24 thường dễ chịu; máy tính bảng và máy tính có thể lớn hơn. **Độ đậm phông chữ**: 100–900, mặc định 400 (thường); tăng lên 500–600 nếu màn hình trông nhợt nhạt hoặc phông quá mảnh.

## Chiều cao dòng, đoạn văn và lề

- **Chiều cao dòng**: 1–3×, mặc định 1,65. Trong chữ dọc, đây là khoảng cách giữa các cột; khi có furigana, chiều cao dòng quá nhỏ sẽ làm chèn ép cách đọc, nên chúng tôi khuyên không xuống dưới 1,6.
- **Khoảng cách đoạn văn**: khoảng trống thêm giữa các đoạn, 0–3em, mặc định 0.
- **Thụt đầu đoạn**: thụt vào bao nhiêu ký tự ở mỗi đoạn, mặc định 0 (dùng cách thụt của chính sách).
- **Căn đều văn bản**: căn mỗi dòng đều hai mép (trên và dưới trong chữ dọc).
- **Lề trên / dưới / trái / phải**: tính theo phần trăm màn hình, mặc định 2% trái và phải, 0 trên và dưới. Giảm để chứa được nhiều chữ hơn trên điện thoại, tăng để có nhiều khoảng trắng hơn trên máy tính bảng.
- **Dàn trang** (trong **Bố cục → Thường dùng**): chỉ ở chế độ phân trang, gồm "Một trang", "Hai trang" và "Tự động"; mặc định "Tự động" xếp hai trang cạnh nhau trên điện thoại gập khi mở ra và trong cửa sổ ngang rộng.

## Furigana (cách đọc ruby)

Cách hiển thị các cách đọc nhỏ phía trên kanji trong sách tiếng Nhật được đặt tại **Cài đặt trình đọc → Giao diện & phông chữ → Hiển thị furigana** (cũng có ở **Cài đặt → Đọc sách → Chế độ & hướng**), với bốn lựa chọn:

- **Tắt** (mặc định): không ẩn gì, furigana hiện nguyên trạng;
- **Chuyển đổi**: furigana mặc định bị ẩn nhưng vẫn giữ chỗ (giãn dòng không bị nhảy); chạm vào một từ chỉ hiện cách đọc của từ đó, và cú chạm này không kích hoạt tra từ — rất hợp để đoán cách đọc trước rồi mới kiểm tra;
- **Ẩn**: furigana hoàn toàn không hiển thị;
- **Mờ**: hiện như bình thường nhưng làm nhạt để không lấn át văn bản; hoạt động ở cả giao diện sáng lẫn tối.

Còn có phím tắt "Bật/tắt furigana" (mặc định gán cho việc nhấn cần analog phải, R3, trên tay cầm; không có phím bàn phím mặc định nhưng bạn có thể gán — xem [Phím tắt và tay cầm](/faq/shortcuts-gamepad.vi)): ở "Chuyển đổi" nó hiện / ẩn lại toàn bộ cách đọc trên trang cùng lúc, ở "Mờ" nó tạm khôi phục độ sáng đầy đủ; ở "Tắt" và "Ẩn" thì không có tác dụng. Tra từ không phụ thuộc vào furigana — kể cả khi cách đọc bị ẩn, chạm vào một từ vẫn cho bạn cách đọc của nó.

## Giao diện, kiểu sách và hình minh họa

- **Giấy đọc**: trang **Giao diện & phông chữ** (hoặc **Cài đặt → Giao diện**) có hai hàng "Giấy đọc sáng" và "Giấy đọc tối", đều mặc định "Theo giao diện", lấy màu từ giao diện sáng hoặc tối hiện tại của ứng dụng. Bạn cũng có thể chọn thủ công — Kem, Xanh nước hoặc Eye Care ở chế độ sáng, Xám, Tối hoặc Đen ở chế độ tối (Đen tiết kiệm pin hơn trên màn hình OLED). Khi ứng dụng chuyển giữa sáng và tối, trình đọc chuyển sang loại giấy tương ứng.
- **Ưu tiên kiểu sách**: bật mặc định, tôn trọng CSS của chính EPUB (kiểu tiêu đề, bố cục đặc biệt). Khi kiểu của sách xung đột với cài đặt của bạn (ví dụ sách cố định cỡ chữ), hãy tắt để cài đặt của bạn thắng thế. Vẫn chưa ưng ý? Nhấn giữ sách trong Sách rồi chọn "Sửa CSS sách" để sửa trực tiếp bảng kiểu của cuốn đó; nếu lỡ làm hỏng, "Đặt lại tất cả" sẽ khôi phục.
- **Làm mờ hình ảnh (chống spoiler)**: hình minh họa hiện bị làm mờ cho đến khi bạn chạm để hiện, nên các trang màu không tiết lộ gì khi bạn lật trang.
- **Ghép trang minh họa vào văn bản**: bật mặc định; các chương riêng chỉ chứa một hình được ghép vào đoạn văn bản bên cạnh và hiển thị liền mạch thay vì chiếm riêng một trang.

## Tình huống thường gặp

- **Đổi phông chữ mà không thấy thay đổi**: trước hết kiểm tra "Ưu tiên kiểu sách" có đang bật không và CSS của sách có cố định phông chữ không; rồi kiểm tra phông đã được đánh dấu là "Phông nội dung tiểu thuyết" trong thư viện phông và nằm gần đầu danh sách.
- **Chữ số trong văn bản dọc nằm ngang trông lạ**: đặt "Hướng văn bản" thành "Thẳng đứng".
- **Furigana chồng lên dòng trước**: tăng chiều cao dòng.
- **Kanji trong văn bản tiếng Nhật trông như glyph Hán giản thể**: ngôn ngữ nội dung của sách bị nhận sai; hãy nhấn giữ sách, chọn "Ngôn ngữ nội dung" và đặt là tiếng Nhật.

Về phần còn lại của trình đọc (chạm để tra từ, tạo thẻ, tiến độ), xem [Làm sao đọc light novel EPUB trong Fushi?](/faq/epub-reader.vi); chưa có Fushi? Hãy đến [trang tải xuống](/vi/download).
