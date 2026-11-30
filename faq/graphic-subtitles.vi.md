---
title: "Tôi có thể tra từ trong phụ đề dạng ảnh như PGS của Blu-ray hay VobSub của DVD không?"
description: "Có. Khi bật “Nhận dạng chữ trên màn hình khi tạm dừng”, Fushi chạy OCR lúc bạn tạm dừng ở hình ảnh phụ đề trên màn hình rồi đặt văn bản trở lại đúng vị trí, nhờ đó bạn chạm vào một từ để tra và tạo thẻ Anki vẫn kèm âm thanh và đoạn clip của câu. “Chuyển thành phụ đề văn bản (OCR)” nhận dạng cả rãnh một lần để bạn tra từ ngay khi đang phát. Hỗ trợ PGS, VobSub và DVB, cho cả phát cục bộ lẫn phát từ xa."
category: "Video"
order: 87
date: 2026-11-30
lang: vi
---

Phụ đề trên đĩa Blu-ray, BDRip và DVD thường không phải văn bản mà là **hình ảnh**: Blu-ray dùng PGS (`.sup`), DVD dùng VobSub (`dvd_subtitle`), còn truyền hình châu Âu dùng phụ đề DVB. Trình phát vẽ các hình ảnh này thẳng lên khung hình nên trông chúng giống phụ đề văn bản, nhưng rãnh phụ đề hoàn toàn không chứa dữ liệu văn bản — trình phát thông thường chỉ hiển thị được, không thể chọn chữ hay tra từ.

Cách tiếp cận của Fushi là **OCR (nhận dạng ký tự quang học)**: đọc các ký tự từ hình ảnh phụ đề và biến chúng thành văn bản có thể chạm vào. Có hai cách dùng; bạn chọn cách nào hợp với mình. Về sự khác biệt giữa các định dạng, xem [định dạng phụ đề](/faq/subtitle-formats.vi) và [phụ đề nhúng, rời và cứng](/faq/subtitle-types.vi).

## Làm sao biết đó là phụ đề dạng ảnh

Trong menu phụ đề của trình phát, các rãnh phụ đề dạng ảnh có biểu tượng hình ảnh, và dòng mô tả ghi “Phụ đề đồ họa · hiển thị trên hình · tạm dừng để tra từ (OCR)” hoặc “Phụ đề dạng ảnh được nhận dạng bằng OCR khi tạm dừng; chạm vào một từ để tra. Dùng "Chuyển thành phụ đề văn bản" bên dưới để tra từ ngay khi đang phát.” Sau khi chọn, trình phát vẫn tiếp tục vẽ phụ đề lên khung hình như bình thường.

Phụ đề văn bản (SRT / ASS / WebVTT, các rãnh văn bản bên trong mkv) không cần những bước này — bạn chạm thẳng vào từ là được.

## Cách 1: tạm dừng rồi chạm vào từ

Tính năng nhận dạng khi tạm dừng mặc định tắt (mỗi lần tạm dừng đều chạy OCR, và với engine Google Lens thì khung hình sẽ được tải lên), nên hãy bật một lần: lần đầu bạn tạm dừng ở phụ đề dạng ảnh, Fushi hiện “Phụ đề dạng ảnh cần OCR để chạm tra cứu” — chạm **Bật**. Hoặc đặt “**Nhận dạng chữ trên màn hình khi tạm dừng**” thành “Chỉ phụ đề dạng ảnh” trong nhóm “Phụ đề cứng” tại **Cài đặt → Video → Phụ đề** (chọn “Tất cả video” thì cũng tra được chữ đã in cứng vào hình và biển hiệu theo cách này). Sau đó:

1. Chọn rãnh phụ đề dạng ảnh và xem như bình thường;
2. Khi muốn tra, hãy **tạm dừng**. Fushi chụp khung hình hiện tại cùng hình ảnh phụ đề rồi chạy OCR; dòng “Đang đọc phụ đề…” hiện bên dưới thanh trên cùng;
3. Khi xong, nó hiện “Đã nhận dạng phụ đề · chạm vào một từ”, và văn bản nhận dạng được phủ lên hình ảnh phụ đề ở đúng vị trí ban đầu. **Chạm vào bất kỳ ký tự nào để bắt đầu tra từ đó**, và cửa sổ tra cứu giống hệt như với phụ đề thông thường sẽ hiện ra;
4. Chạm dấu cộng trong cửa sổ để [tạo thẻ](/faq/first-card.vi). Thẻ giống hệt thẻ tạo từ phụ đề văn bản: **âm thanh câu**, đoạn clip video / ảnh động đồng bộ và ảnh chụp màn hình đều lấy theo thời điểm bắt đầu và kết thúc thực tế của phụ đề đó trên màn hình.

Nếu khung hình hiện tại không có phụ đề, nó hiện “Không có chữ phụ đề ở đây”.

Chế độ này chỉ nhận dạng **đúng dòng bạn cần, vào lúc bạn cần**, nên không phải chờ trước; đổi lại bạn chỉ tra được khi đang tạm dừng, và các tính năng cần một dòng thời gian văn bản đầy đủ — danh sách phụ đề, tự động tạm dừng — không dùng được.

## Cách 2: chuyển cả rãnh thành văn bản và tra khi đang phát

Để có trải nghiệm giống hệt phụ đề văn bản — chạm vào từ trong khi phát, nhảy giữa các dòng trong danh sách phụ đề, tự động tạm dừng sau mỗi dòng — hãy chuyển đổi rãnh một lần:

1. Trong menu phụ đề, bên dưới rãnh phụ đề dạng ảnh có mục **Chuyển thành phụ đề văn bản (OCR)** (“Nhận dạng cả rãnh một lần; sau đó chạm vào từ để tra ngay khi đang phát”);
2. Hộp thoại giải thích rằng mọi dòng của rãnh sẽ được nhận dạng theo cài đặt OCR của bạn (dùng chung với OCR manga) và tệp lớn sẽ mất một lúc để đọc. Chạm **Bắt đầu**; muốn đổi engine nhận dạng trước thì chạm **Cài đặt OCR**;
3. Một thẻ tiến trình hiện ở góc trên bên trái: đầu tiên là “Đang chuẩn bị engine OCR…”, rồi nó nhận dạng song song với việc đọc rãnh phụ đề (“Đang đọc x% · n dòng đã sẵn sàng, đang phát song song”), sau đó là “Đang nhận dạng x/y”. **Các dòng gần vị trí đang phát được nhận dạng trước**, và mỗi dòng nhận dạng xong trở thành phụ đề có thể chạm ngay, nên bạn có thể bắt đầu tra trước khi cả rãnh hoàn tất;
4. Thẻ tiến trình có thể **thu gọn** thành một biểu tượng nhỏ có vòng tiến trình để không che hình; chạm hủy nếu muốn dừng;
5. Khi xong, kết quả được gắn vào và chọn làm phụ đề văn bản rời. Từ đó nó là một phụ đề rời bình thường: chạm vào từ để tra, dùng [danh sách phụ đề](/faq/video-shortcuts.vi), tự động tạm dừng, chỉnh thời gian và phụ đề phụ.

Nhận dạng rất nhanh: mỗi hình ảnh phụ đề vốn đã là một dòng chữ được cắt sẵn, nên Fushi nhận dạng nó như “một dòng chữ” thay vì coi như cả một trang manga, chạy nhiều phiên nhận dạng song song, và mỗi hình ảnh phụ đề khác nhau chỉ nhận dạng một lần. Đọc rãnh phụ đề nghĩa là duyệt qua toàn bộ tệp video một lần, nên với tệp lớn, ổ đĩa chậm hoặc NAS thì bước này mất một lúc.

## Độ chính xác và các engine nhận dạng

Cài đặt OCR dùng chung với OCR manga (**Cài đặt → Mô hình → OCR**, hoặc chạm **Cài đặt OCR** trên thẻ tiến trình / hộp thoại bắt đầu để đến đó). Các lựa chọn:

- **Tự động (không gửi lên Lens)**: ưu tiên engine ngoại tuyến mà bạn đã thiết lập;
- **ONNX cục bộ**: hoàn toàn ngoại tuyến; mô hình đã chọn được tải xuống ở lần dùng đầu, tốc độ và độ chính xác phụ thuộc vào mô hình và phần cứng;
- **OCR của thiết bị**: tính năng nhận dạng chữ có sẵn của hệ thống — không cần tải, hoàn toàn ngoại tuyến, không tải gì lên;
- **Google Lens**: cần kết nối mạng và tải hình ảnh lên Google, không cần tải mô hình;
- Với [Fushi Interconnect](/faq/interconnect.vi), bạn cũng có thể giao việc cho một máy chủ Interconnect đã ghép nối.

Phụ đề là chữ in và bố cục gọn gàng nên thường dễ đọc hơn bong bóng thoại của manga; nhưng kiểu chữ cách điệu với viền và bóng đậm, phụ đề hiệu ứng và phụ đề chồng lên nền rối mắt có thể ra ký tự sai, còn phụ đề có nhiều furigana thì nên kiểm tra kỹ hơn. Bạn cũng có thể bật **Nhận dạng bằng AI** (cũng nằm trong cài đặt OCR, mặc định tắt): sau khi nhận dạng cục bộ, những ký tự chưa chắc chắn (hoặc tất cả) được gửi đến mô hình thị giác đã chỉ định tại “Cài đặt › AI” để đọc lại. Việc đọc lại không bao giờ làm chậm kết quả cục bộ — văn bản cục bộ hiện trước, và kết quả đọc lại sẽ thay thế khi nó trả về. Việc này tải các hình ảnh phụ đề đã cắt lên nhà cung cấp bạn đã chỉ định và do họ tính phí; nếu chưa chỉ định nhà cung cấp thì không có gì được gửi đi.

Trước khi tạo thẻ, hãy kiểm tra dòng nhận dạng được có khớp với hình không; sửa các ký tự sai trong trình soạn thẻ trước khi lưu.

## Phát từ xa, che phụ đề và các chi tiết khác

- **Định dạng được hỗ trợ**: cả ba định dạng phụ đề dạng ảnh — PGS, VobSub và DVB — đều dùng được cho cả tra khi tạm dừng lẫn chuyển đổi cả rãnh.
- **Phát từ xa cũng dùng được**: khi bạn xem video trên thiết bị khác qua Fushi Interconnect, máy chủ đó trích xuất toàn bộ rãnh phụ đề và gửi lại, nên điện thoại của bạn không phải đọc cả bộ phim; khi phát từ [máy chủ phương tiện](/faq/media-servers.vi) hoặc địa chỉ mạng, rãnh được trích xuất từ luồng. Mỗi dòng đều có thời điểm bắt đầu và kết thúc thực, nên thẻ vẫn kèm âm thanh câu. Máy chủ Interconnect quá cũ không gửi được cả rãnh; khi đó việc chuyển đổi cả rãnh báo lỗi, còn tra khi tạm dừng vẫn hoạt động với thời điểm đã ghi trong lúc phát.
- **Che phụ đề**: tùy chọn “Che phụ đề” cho luyện nghe (làm mờ / ẩn) làm mờ phụ đề dạng ảnh đúng chỗ hình ảnh phụ đề nằm, thay vì làm mờ cả phần dưới của khung hình — xem [dùng phụ đề phụ làm cầu nối](/faq/secondary-subtitle.vi).
- **Nhận dạng chạy trên CPU**: khi thử nghiệm, tăng tốc GPU không mang lại lợi ích với hình ảnh phụ đề có độ rộng thay đổi theo từng dòng, nên OCR phụ đề cố ý chạy trên CPU; dòng “Engine: …” trên thẻ tiến trình cho biết engine thực sự đang dùng.
- **Các lần chuyển đổi trước đây có dòng bị lặp**: các phiên bản đầu của chuyển đổi cả rãnh có thể lặp cùng một dòng nhiều lần, lẫn cả mảnh furigana. Lỗi này đã được sửa, nhưng phụ đề đã chuyển đổi từ trước vẫn giữ kết quả cũ — chỉ cần chạy lại “Chuyển thành phụ đề văn bản”.

## Nếu có phụ đề văn bản thì nên dùng nó

Dù chính xác đến đâu, OCR vẫn là nhận dạng. Nếu bạn tìm được phụ đề văn bản tiếng Nhật cho cùng tác phẩm (hầu hết anime đều có một bản trên Jimaku), dùng nó sẽ đơn giản hơn — xem [cách tìm phụ đề tiếng Nhật cho anime](/faq/subtitle-download.vi).

Nếu chưa có Fushi, hãy tải từ [trang tải xuống](/vi/download).
