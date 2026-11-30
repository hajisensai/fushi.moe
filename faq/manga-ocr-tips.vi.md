---
title: "OCR manga của Fushi nhận sai hoặc bỏ sót chữ — tôi có thể làm gì? Chữ dọc/ngang, mô hình và engine hoạt động thế nào?"
description: "Khi OCR manga không chính xác, trước hết hãy xác định đó là loại vấn đề nào: Fushi tự động xử lý chữ dọc và chữ ngang cho từng khung văn bản; hãy đổi mô hình cục bộ (Manga CTC, Charspot và các mô hình khác, hoặc nhập mô hình PaddleOCR của riêng bạn) hoặc đổi engine (cục bộ / thiết bị / Google Lens / mokuro bên ngoài / máy chủ liên kết), để “Nhận dạng bằng AI” đọc lại phần chữ không chắc chắn, rồi chạy lại OCR cho tập."
category: "Manga"
order: 73
date: 2026-11-30
lang: vi
---

OCR manga là việc đoán chữ từ hình ảnh: bong bóng thoại méo mó, chữ dọc và chữ ngang lẫn lộn, furigana bị ép sát bên cạnh, chữ viết tay và hiệu ứng âm thanh rải khắp trang — không bộ nhận dạng nào đúng 100%. Bài này nêu những gì bạn có thể điều chỉnh trong Fushi khi nhận dạng sai, và chỉ liệt kê các tùy chọn thật sự có trong ứng dụng. Nếu bạn chưa dùng OCR manga, hãy bắt đầu với [nhập manga cục bộ](/faq/manga-local.vi) hoặc [đọc manga trực tuyến](/faq/manga-online.vi).

## Trước tiên: bị bỏ sót hay đọc sai?

Mở **Cài đặt trình đọc → OCR** (thanh công cụ cũng có nút cùng tên) và bật **Hiện vùng văn bản đã nhận dạng**. Mỗi khung văn bản được nhận dạng sẽ có một đường viền:

- **Không có khung trên bong bóng**: chữ đó không được phát hiện (khung bị sót). Thường gặp với chữ rất nhỏ, chữ sát mép trang và chữ tiêu đề cách điệu mạnh;
- **Có khung nhưng khi tra từ lại ra từ sai**: chữ đã được phát hiện nhưng ký tự bị đọc sai;
- **Có khung với chữ đúng nhưng chạm không trúng**: nhiều khả năng bạn đang chạm ngoài khung, hoặc trên máy tính bạn đang cố tra khi di chuột mà không giữ Shift (hoặc hãy bật “Tra văn bản OCR khi di chuột”).

Nếu cả trang không có khung nào, nghĩa là trang đó chưa được nhận dạng. Khi “Cách kích hoạt OCR” đặt là **Thủ công**, hãy nhấn **Nhận dạng tập này** trên thanh công cụ; với **Khi mở**, việc nhận dạng chạy nền từ trang hiện tại, tiến độ hiển thị ở góc trên bên phải.

## Tôi có cần chuyển giữa chữ dọc và chữ ngang không?

Không — và cũng không có công tắc như vậy. Fushi tự quyết định hướng **cho từng khung văn bản**:

- khung cao hơn rộng (bong bóng thoại dọc điển hình) được đưa nguyên khung vào bộ nhận dạng chính;
- khung có chiều rộng ít nhất bằng chiều cao (các đoạn văn ngang như lời giới thiệu ở trang bìa, giới thiệu nhân vật, ghi chú của tác giả) trước hết được tách thành từng dòng, mỗi dòng được nhận dạng riêng và furigana bị lọc bỏ;
- bong bóng rộng thực chất là hai ba cột thoại dọc sẽ được quyết định bằng bỏ phiếu theo các dòng đã phát hiện; nếu các dòng dọc thắng, nó vẫn được nhận dạng nguyên khung như chữ dọc thay vì bị cắt vụn.

Vì vậy những vấn đề như “đoạn ngang ra toàn ký tự rác” hay “một dòng dọc bị cắt làm đôi” thường được khắc phục bằng cách đổi bộ nhận dạng, chứ không phải đi tìm cài đặt hướng chữ.

## Đổi mô hình cục bộ: Manga CTC, Charspot và các mô hình khác

**Cài đặt → Manga → OCR truyện tranh** (cùng trang với **Cài đặt → Mô hình → OCR**) cung cấp các lựa chọn sau trong “Mô hình OCR cục bộ”:

- **Manga CTC (nhanh)**: mô hình mặc định. Một mô hình PP-OCRv6 được tinh chỉnh cho manga (nâng lên Kellenok v0.3 trong bản 3.4.0), đọc riêng từng cột chữ; dung lượng tải nhỏ, nhanh, và **chính xác ngay cả ở những trang đầy furigana**;
- **Charspot small (tiếng Nhật, chính xác)**: đọc cả khối cùng lúc và chính xác hơn nhiều so với mặc định trên manga tiếng Nhật, nhưng chậm hơn khoảng một phần ba và yếu hơn với chữ ngang và các khối rất dài;
- **Charspot nano (tiếng Nhật, nhanh nhất)**: bản thu nhỏ của Charspot small — tải 7 MB, nhanh hơn khoảng bốn lần, độ chính xác thấp hơn một chút;
- **NAR small (tiếng Nhật, dung lượng lớn)**: chính xác tương đương Charspot small nhưng chậm hơn và phải tải 213 MB; việc chạm vào từ kém chính xác hơn so với các mô hình khác;
- **PP-OCRv6 medium (tiếng Trung)** và **PP-OCRv5 tiếng Hàn**: dành cho manga tiếng Trung và tiếng Hàn; kém hơn mặc định trên manga tiếng Nhật;
- **Mô hình tùy chỉnh**: “Thêm mô hình…” nhập một mô hình nhận dạng văn bản PaddleOCR định dạng ONNX mà bạn đã tải, cùng với từ điển của nó (.yml hoặc .txt); Fushi sẽ kiểm tra hai thứ này có khớp nhau không trước.

Các mô hình Charspot và NAR thuộc giấy phép phi thương mại (CC BY-NC-SA 4.0). Nếu furigana cứ lọt vào văn bản, hãy bật **Bỏ qua furigana** (chỉ ảnh hưởng đến các mô hình dựa trên PaddleOCR như Manga CTC; Charspot tự bỏ qua furigana). Thay đổi áp dụng cho các tác vụ OCR mới bắt đầu.

Cùng một tập có thể cho kết quả khác nhau trên các mô hình khác nhau, nên đáng để thử vài cái. Các tập đã nhận dạng sẽ không tự chạy lại sau khi đổi mô hình; hãy dùng **Chạy lại OCR cho tập này…** trong trình đọc để làm lại bằng mô hình mới.

Nếu mô hình không tải được, có **Nhập mô hình cục bộ**: nhấn “Sao chép liên kết tải”, tự tải các tệp bằng trình duyệt (hoặc nén thành zip), rồi dùng “Chọn tệp” / “Chọn thư mục” để nhập; tệp sai kích thước sẽ được báo rõ cùng kích thước mong đợi và kích thước thực tế. Các mô hình không dùng có thể xóa bằng **Xóa mô hình** để giải phóng dung lượng.

## Đổi engine: ưu và nhược điểm của từng loại

**Engine OCR mặc định** quyết định ai thực hiện nhận dạng:

- **ONNX cục bộ** (hiển thị là “Cục bộ · tên mô hình”): mặc định từ nhà sản xuất. Hoàn toàn ngoại tuyến, dùng mô hình cục bộ đã chọn ở trên — công cụ chủ lực cho manga chữ dọc;
- **Tự động (không gửi lên Lens)**: ưu tiên engine ngoại tuyến mà bạn đã thiết lập và không bao giờ tự gửi lên Lens;
- **OCR của thiết bị**: nhận dạng văn bản có sẵn trong hệ thống (ML Kit trên Android, Apple Vision trên iOS / macOS, OCR của hệ thống trên Windows). Không cần tải, hoàn toàn ngoại tuyến, không gửi gì đi — nhưng kém hơn rõ rệt so với mô hình cục bộ ở bong bóng thoại dọc và chữ viết tay, nên hãy coi đây là phương án dự phòng. Trên Android phụ thuộc vào dịch vụ Google Play và không dùng được nếu thiếu hoặc bị tắt;
- **Google Lens**: cần internet và tải lên Google ảnh trang đã thu nhỏ; trước khi nhận dạng sẽ hỏi sự đồng ý của bạn, và không gì được gửi nếu bạn không đồng ý. Nhanh, không cần tải, nhưng chất lượng thấp hơn mô hình cục bộ, và đây không phải API công khai chính thức nên có thể ngừng hoạt động bất cứ lúc nào. Có cài đặt “Ngôn ngữ nhận dạng”;
- **mokuro bên ngoài**: chạy dòng lệnh mokuro do bạn tự cài, chỉ trên máy tính, xem [mokuro là gì?](/faq/mokuro.vi);
- **Máy chủ đã ghép nối**: khi đã thiết lập máy chủ [Fushi Interconnect](/faq/interconnect.vi), máy chủ được ghép nối sẽ làm việc và thiết bị này không phải tải mô hình nào — miễn là máy chủ đã tải mô hình; nếu chưa, bạn sẽ được nhắc tải trên máy chủ trước.

Để chính xác nhất, hãy ưu tiên mô hình cục bộ; nếu thiết bị là điểm nghẽn, hãy dùng máy chủ liên kết; để xem nhanh, OCR của thiết bị hoặc Google Lens đỡ phiền phức nhất.

## Để mô hình AI đọc lại phần chữ không chắc chắn

Nhóm “Tăng cường bằng AI” có **Nhận dạng bằng AI** với ba tùy chọn:

- **Tắt** (mặc định);
- **Chỉ văn bản không chắc chắn**: các khung văn bản vẫn được phát hiện và nhận dạng ngay trên thiết bị, chỉ những khung có độ tin cậy thấp mới được cắt ra và gửi tới mô hình thị giác để đọc lại. Tùy chọn này cần mô hình cục bộ, vì các engine khác không báo độ tin cậy;
- **Toàn bộ văn bản**: chữ trong mọi khung đều được gửi tới mô hình AI.

Các khung văn bản đã cắt được tải lên nhà cung cấp được gán cho OCR manga trong “Cài đặt › AI”, và nhà cung cấp sẽ tính phí bạn; nếu chưa gán nhà cung cấp thì không gửi gì (nút “Mở cài đặt AI” sẽ đưa bạn tới đó). Phản hồi của mô hình phải qua các bước kiểm tra cục bộ trước khi thay thế chữ gốc; nếu không đạt, kết quả trên thiết bị được giữ nguyên. Các tập đã nhận dạng trước khi bạn bật tính năng này không có bản ghi độ tin cậy, nên “Chỉ văn bản không chắc chắn” sẽ bỏ qua chúng — hãy nhận dạng lại tập đó bằng mô hình cục bộ trước.

## Tốc độ, bộ nhớ và các kiểm tra khác

- **Tác vụ OCR**: **Tác vụ OCR** ở thanh trên của tab Manga liệt kê các tác vụ nhận dạng đang chạy và đang chờ; bạn có thể tạm dừng, tiếp tục hoặc hủy theo từng tác phẩm, hoặc chọn “Tạm dừng tất cả”.
- **Số tác vụ OCR song song**: mặc định là “Tự động (1-2 tác vụ)”; các sách khác nhau được nhận dạng cùng lúc, còn các chương của một sách được xử lý lần lượt. Nhiều tác vụ hơn tốn nhiều bộ nhớ hơn; khi bật “Chế độ tiết kiệm bộ nhớ”, tối đa chỉ chạy một tác vụ.
- **Trạng thái GPU**: trên Windows hiển thị “Tăng tốc OCR: …”, và nếu không dùng được GPU, sẽ cho biết đã chuyển sang phương án nào và vì sao.
- **Chương đọc trực tuyến**: được nhận dạng khi bạn đọc nhưng kết quả không được lưu; để có kết quả ổn định cho cả tập, hãy tải về trước rồi mới nhận dạng.
- **Chất lượng bản quét**: trang độ phân giải thấp hoặc nén nặng đều khó với mọi engine. Nếu có bản rõ nét hơn của cùng tác phẩm, đổi phiên bản hiệu quả hơn là chỉnh cài đặt; những tập đi kèm dữ liệu OCR tốt dạng `.mokuro` cũng có thể nhập trực tiếp.
- **Hiệu ứng âm thanh viết tay, phông chữ trang trí**: điểm yếu chung của mọi bộ nhận dạng, nên một số lần sót ở đây là điều dễ hiểu.

Trình đọc manga hiện **không có cách khoanh một vùng rồi chỉ nhận dạng phần đó**; việc cải thiện nhận dạng quy về các bước trên — đổi mô hình, đổi engine, để AI đọc lại và chạy lại OCR. Khi chữ đã được nhận dạng, phần còn lại là quy trình quen thuộc: chạm để tra từ và tạo thẻ, xem [thẻ đầu tiên của bạn](/faq/first-card.vi).
