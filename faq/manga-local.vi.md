---
title: "Làm thế nào để nhập truyện tranh có sẵn (CBZ / ZIP / PDF / thư mục ảnh) vào Fushi, tra từ và tạo thẻ?"
description: "Trong trang Nhập của thư viện truyện tranh, dùng “Nhập truyện tranh” hoặc “Thư mục nhập”: hỗ trợ CBZ / ZIP / PDF / .mokuro / thư mục ảnh, còn CBR / RAR / CB7 cần 7-Zip. Sau khi nhập, OCR truyện tranh trên thiết bị sẽ đọc các bóng thoại để bạn chạm vào chữ tra từ và tạo thẻ (mặc định vào phần ôn tập của Fushi, hoặc vào Anki) kèm câu và ảnh trang."
category: "Manga"
order: 71
date: 2026-11-30
lang: vi
---

Truyện tranh là một trong những tài liệu dễ theo đuổi nhất khi học tiếng Nhật: hình ảnh giúp bạn đoán nghĩa, lời thoại ngắn và mang tính khẩu ngữ, và vốn từ tăng lên rõ rệt chỉ sau một tập. Vướng mắc là các trang truyện tranh là ảnh nên bạn không thể chọn chữ. Cách của Fushi là chạy **OCR truyện tranh** trước: nó nhận dạng chữ trong các bóng thoại và phủ lên trang một lớp chữ vô hình, sau đó bạn có thể chạm vào từ và tạo thẻ như khi đọc sách điện tử. Bài này nói về những tệp truyện tranh bạn đã có — cách nhập, nhận dạng và tạo thẻ từ chúng. Với truyện bạn đọc trực tuyến, xem [Làm thế nào để đọc truyện tranh trực tuyến và OCR chữ để tạo thẻ?](/faq/manga-online.vi).

Nhập và đọc cục bộ hoạt động trên mọi nền tảng, kể cả iOS (theo quy định của App Store, bản iOS chỉ thiếu các nguồn truyện tranh trực tuyến).

## Fushi hỗ trợ những định dạng truyện tranh nào?

Một “tập” trong thư viện truyện tranh có thể là bất kỳ loại nào dưới đây; Fushi quyết định dựa trên nội dung tệp chứ không chỉ phần mở rộng:

- **Thư mục ảnh**: một thư mục chứa các trang của một tập, ở định dạng JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: ảnh các trang nằm trong một tệp nén. `.zip` cũng là phần mở rộng của từ điển Yomitan, nên Fushi mở tệp nén ra để kiểm tra nó có thực sự chứa ảnh trang không rồi mới nhập thành truyện tranh.
- **CBR / RAR / CB7**: cần 7-Zip để giải nén. Bộ cài Windows đã kèm sẵn; trên macOS / Linux phải cài `7z` hoặc `7za` và có trong PATH. Nếu không nhập được trên điện thoại, hãy chuyển chúng sang CBZ hoặc giải nén thành thư mục ảnh trên máy tính trước.
- **PDF**: truyện tranh quét thường ở dạng một tệp PDF; thư viện truyện tranh sẽ kết xuất từng trang thành ảnh. Lưu ý rằng cùng tệp PDF đó khi nhập từ giá sách sẽ thành sách PDF trong trình đọc PDF — để đọc như truyện tranh, hãy nhập từ thư viện truyện tranh.
- **EPUB (bản quét)**: một EPUB chỉ chứa ảnh trang cũng có thể nhập thành truyện tranh; EPUB thông thường có chữ thật thì thuộc về giá sách, xem [trình đọc sách điện tử](/faq/epub-reader.vi).
- **.mokuro**: tệp kết quả OCR do công cụ mokuro tạo ra. Nhập cùng ảnh các trang thì chữ đã có sẵn, không cần nhận dạng — xem [mokuro là gì?](/faq/mokuro.vi).

Nếu bạn lỡ nhập một tệp nén truyện tranh ở giá sách, Fushi sẽ hiện “Đây có vẻ là truyện tranh”; bấm **Nhập dạng truyện tranh** để chuyển sang quy trình truyện tranh. Trên Android, bạn cũng có thể “Mở bằng” Fushi hoặc “Chia sẻ” tệp CBZ / CBR / CB7 tới Fushi từ trình quản lý tệp hay ứng dụng khác để nhập trực tiếp.

## Cách nhập: một tập, hàng loạt, hoặc thư mục Fushi tiếp tục quét

Vào **Manga** ở thanh dưới → thẻ **Nhập** ở trên cùng. Có ba nút:

1. **Nhập truyện tranh**: mở hộp thoại nhập, nơi bạn có thể “Chọn tệp truyện tranh” hoặc “Chọn thư mục truyện tranh”, hoặc kéo thả tệp vào hộp thoại (máy tính). Với một tập, bạn có thể điền tiêu đề; để trống thì dùng tên tệp.
2. **Thư mục nhập**: sau khi chọn thư mục, bạn được hỏi nên xử lý thế nào — **Thêm làm nguồn thư viện** (tiếp tục quét thư mục này để tìm truyện mới, phù hợp với thư mục bạn thường xuyên thêm tập vào) hoặc **Chỉ nhập một lần**.
3. **Mạng**: thêm một thư viện từ xa SFTP / FTP / WebDAV làm nguồn, dành cho truyện lưu trên NAS.

Quy tắc nhập hàng loạt: nếu thư mục bạn chọn không có ảnh trang nhưng chứa trực tiếp một loạt tệp nguyên tập (CBZ / ZIP / EPUB / .mokuro, v.v.), Fushi sẽ báo đã tìm thấy N tệp tập và sẽ nhập mỗi tệp thành một sách riêng, lấy tên tệp làm tiêu đề, rồi báo có bao nhiêu tệp thành công, bị bỏ qua và thất bại. Thư mục có cả ảnh trang lẫn tệp tập sẽ được coi là thư mục ảnh.

## Nhận dạng khi nhập: trình hướng dẫn nhập bằng OCR

Ở cuối hộp thoại nhập có nút **Nhập truyện tranh bằng OCR** mở trình hướng dẫn OCR: chọn một thư mục ảnh, điền tiêu đề nếu muốn, rồi chọn —

- **Chạy OCR**: nhận dạng cả tập trước rồi mới thêm vào thư viện, tiến độ hiển thị dạng “Trang x / y”;
- **Nhập không dùng OCR**: thêm ngay và nhận dạng sau trong trình đọc.

Trình hướng dẫn có nút **Cài đặt OCR** nhảy thẳng tới cài đặt engine, để mô hình bạn vừa tải có thể chọn được khi quay lại. Nếu thư mục đã có tệp `.mokuro`, trình hướng dẫn sẽ bảo bạn dùng cách nhập thông thường; chạy trình hướng dẫn trên sách đã có trong thư viện gọi là “Nhận dạng văn bản của tập”, và nếu mọi trang đều đã có dữ liệu OCR thì nó báo không cần chạy lại (chạy lại sẽ ghi đè dữ liệu).

## Nhận dạng chữ và chạm để tra

Lần đầu, nhận dạng cục bộ cần một mô hình: **Cài đặt → Manga → OCR truyện tranh** (cùng trang với **Cài đặt → Mô hình → OCR**), chọn một “Mô hình OCR cục bộ” rồi bấm **Tải xuống mô hình**; nếu tải trong ứng dụng không được, hãy dùng **Nhập mô hình cục bộ** để đưa vào các tệp bạn tự tải (hoặc một tệp zip chứa chúng). Cách chọn mô hình và engine được trình bày trong [OCR truyện tranh nhận sai chữ — tôi có thể làm gì?](/faq/manga-ocr-tips.vi). “Engine OCR mặc định” theo thiết lập gốc là mô hình cục bộ — hoàn toàn ngoại tuyến, không tải gì lên; bạn cũng có thể chuyển sang “OCR của thiết bị”, hoặc Google Lens, vốn cần kết nối mạng và tải ảnh trang lên Google (nó hỏi sự đồng ý của bạn trước khi nhận dạng). Việc nhận dạng cả tập được xếp hàng chạy nền; **Tác vụ OCR** ở thanh trên của kệ truyện tranh hiển thị tiến độ và cho phép tạm dừng hoặc tiếp tục.

Có hai cách kích hoạt nhận dạng, trong **Cài đặt trình đọc → OCR** → “Cách kích hoạt OCR”:

- **Khi mở**: mở một tập sẽ bắt đầu nhận dạng cả tập ở nền từ trang hiện tại, tiến độ hiển thị ở góc trên bên phải;
- **Thủ công**: thanh công cụ có thêm nút **Nhận dạng tập này** để dùng khi bạn muốn.

Kết quả được ghi ngược vào dữ liệu truyện tranh (cùng định dạng mà mokuro dùng), nên lần mở sau không cần chạy lại. Khi đã nhận dạng:

- **chạm vào chữ trong bóng thoại** để mở từ điển, giống như trong sách điện tử;
- trên máy tính, giữ **Shift** khi di chuột để tra khi rê chuột; nếu bật “Tra văn bản OCR khi di chuột” thì không cần Shift;
- bật “Hiện vùng văn bản đã nhận dạng” để thấy đường viền của từng khung chữ, giúp phân biệt “chưa nhận dạng” với “chạm trượt”.

## Tạo thẻ: trên thẻ có những gì?

Bấm dấu cộng trong cửa sổ tra từ để tạo thẻ. Nó dùng cùng cài đặt tạo thẻ như mọi loại phương tiện khác: thẻ mặc định vào phần [ôn tập của Fushi](/faq/srs.vi); nếu bạn muốn tiếp tục dùng Anki, hãy đặt **Cài đặt → Tạo thẻ → Đích tạo thẻ** thành Anki (nếu chưa kết nối Anki, xem [Làm thế nào để kết nối Anki?](/faq/anki.vi)). Hướng dẫn từ đầu có trong [thẻ đầu tiên của bạn](/faq/first-card.vi):

- **Câu**: cả câu được dựng lại từ hình học OCR — bóng thoại bạn đã chạm, chứ không chỉ riêng từ đó;
- **Ảnh**: trang thật sự chứa chữ bạn đã chạm. Khi hiển thị hai trang cạnh nhau, nó lấy trang có chữ, chứ không đơn giản là trang đầu trong hai trang;
- từ, cách đọc, định nghĩa và các trường khác lấy từ từ điển như thường lệ.

Truyện tranh không có âm thanh, nên thẻ thường không có âm thanh của câu (trừ các tập được làm thành [truyện tranh có lồng tiếng](/faq/voiced-manga.vi), nơi lời thoại có giọng đọc); phát âm của chính từ vẫn có thể thêm như thường, xem [âm thanh của từ](/faq/word-audio.vi).

## Đọc thoải mái hơn: từng khung, phóng to bóng thoại, nâng độ phân giải, đọc to

Các tập đã nhận dạng có những công cụ hỗ trợ đọc sau trong trình đọc (từ phiên bản 3.4.0):

- **Đọc từng khung**: lần lượt đi qua từng bóng thoại trên trang, phần còn lại được làm tối (độ tối có thể chỉnh); kết hợp với **Dải văn bản lời thoại**, hiển thị các dòng đã nhận dạng của trang dưới dạng chữ, chữ nhỏ hoặc chữ viết tay trở nên dễ đọc và dễ chạm. Khi bật **Điều hướng khung truyện bằng AI**, các khung phát hiện được sẽ lần lượt được lấy nét trước khi lật trang.
- **Phóng to bóng thoại tại chỗ**: dừng trên một bóng thoại (trên máy tính, giữ Ctrl hoặc chờ tùy bạn chọn) để phóng to riêng bóng đó mà không phóng cả trang.
- **Nâng độ phân giải bằng AI cho trang độ phân giải thấp**: bản quét độ phân giải thấp được nâng ngay trên thiết bị của bạn, với chế độ nhẹ và nhanh cùng chế độ chất lượng cao cần GPU Windows.
- **Đọc to**: “Đọc to” trên thanh công cụ đọc lần lượt từng dòng đã nhận dạng bằng tổng hợp giọng nói, có nút dòng trước / dòng sau.

## Cài đặt trình đọc và các vấn đề thường gặp

Cài đặt trình đọc chia thành các trang “Chế độ / Bộ lọc / OCR”. Những mục hay dùng: **Hướng đọc** (chọn “Phải sang trái” cho truyện Nhật), **Chế độ đọc** (Trang đôi / Webtoon / Trang dọc, v.v.), **Độ lệch trang đôi** (nếu cặp trang bị sai, chuyển sang “Bìa đứng riêng” hoặc “Ghép từ trang 1”), **Trang rộng đứng riêng**, **Cắt viền**, **Tách trang rộng**, cùng các bộ lọc như độ sáng, độ tương phản, Đảo màu và Thang độ xám. Cài đặt có thể áp dụng chung hoặc chỉ cho bộ truyện hiện tại.

- **Nhập xong không có trang**: kiểm tra ảnh có thuộc một trong các định dạng nêu trên không; chọn nhầm cấp (thư mục cha chứa đầy thư mục con) cũng gây ra lỗi này — hãy chọn thư mục của đúng tập đó, hoặc dùng nhập hàng loạt.
- **CBR / RAR không nhập được**: trên máy tính hãy cài 7-Zip (Windows đã có sẵn), trên điện thoại hãy chuyển sang CBZ.
- **Chọn .mokuro trên iOS không có ảnh trang**: trên iOS, chọn riêng một tệp .mokuro không kéo theo ảnh trang nằm cạnh nó. Hãy chọn cả thư mục của tập (tệp .mokuro cùng thư mục ảnh trang), hoặc đóng gói tập thành .zip / .cbz rồi nhập.
- **Chạm mà không có phản ứng**: trước hết hãy chắc rằng trang đã được nhận dạng (“Hiện vùng văn bản đã nhận dạng” sẽ hiện các khung). Không có khung nghĩa là chưa nhận dạng hoặc engine chưa được thiết lập; nếu có thông báo không có engine OCR khả dụng, hãy tải mô hình hoặc đổi engine trong cài đặt OCR truyện tranh.

Nếu bạn chưa có Fushi, hãy vào [trang tải xuống](/vi/download); để biết thêm cách học, xem [học theo kiểu đắm mình](/vi/immersion).
