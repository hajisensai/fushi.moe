---
title: "mokuro là gì, và Fushi đọc manga định dạng .mokuro như thế nào?"
description: "mokuro là công cụ OCR mã nguồn mở cho manga tiếng Nhật, tạo ra các tệp .mokuro chứa các khung chữ và nội dung của chúng. Fushi nhập trực tiếp .mokuro cùng ảnh trang để chạm tra từ và tạo thẻ Anki, đồng thời lưu kết quả OCR manga của chính nó theo cùng định dạng; trên máy tính, nó có thể gọi mokuro bạn đã cài, và ngoài iOS, danh mục Mokuro tích hợp cung cấp các tập đã có sẵn OCR."
category: "Manga"
order: 72
date: 2026-10-12
lang: vi
---

Nếu bạn từng tìm trong một cộng đồng học tiếng Nhật câu "làm sao tra từ trong manga", chắc hẳn bạn đã nghe đến mokuro. Bài này giải thích nó là gì, tệp `.mokuro` chứa những gì, và ba việc liên quan đến mokuro trong Fushi: nhập các tệp `.mokuro` có sẵn, gọi công cụ dòng lệnh mokuro của riêng bạn, và duyệt danh mục Mokuro tích hợp.

## mokuro là gì?

[mokuro](https://github.com/kha-white/mokuro) là một công cụ dòng lệnh mã nguồn mở: bạn đưa cho nó một thư mục ảnh các trang manga, nó sẽ phát hiện từng khung thoại theo từng trang ngay trên máy tính của bạn, nhận dạng tiếng Nhật bên trong và ghi kết quả ra. Mở chúng bằng trình đọc đi kèm trong trình duyệt, bạn có thể chọn chữ trên các trang manga và tra bằng một từ điển trình duyệt như Yomitan.

Điều nó làm là gỡ bỏ rào cản "manga chỉ là hình ảnh, không chọn được chữ". Cái giá là phải cài môi trường Python và các mô hình trên máy tính, chạy nhận dạng cho cả tập, và việc nhận dạng, tra từ, làm thẻ nằm rải rác ở các công cụ riêng biệt.

mokuro mới hơn (từ v0.2 trở đi) ghi kết quả của một tập vào một tệp `.mokuro` duy nhất, về bản chất là JSON: kích thước từng trang, vị trí của mỗi khung chữ, khung đó có dọc hay không, và nội dung từng dòng trong khung. Bản thân ảnh trang không nằm trong đó — chúng thường ở trong một thư mục cùng tên với tệp `.mokuro`, và chỉ khi có cả hai mới thành một tập hoàn chỉnh.

## Fushi đọc .mokuro như thế nào?

Trình đọc manga của Fushi dùng định dạng dữ liệu của mokuro ở bên trong: dù chữ được nhận dạng bởi mokuro hay bởi OCR manga riêng của Fushi, kết quả đều rơi vào cùng một cấu trúc, và trình đọc dùng nó để phủ một lớp chữ vô hình lên trang — **chạm vào chữ để tra từ**, chạm dấu cộng để tạo thẻ (thẻ mang theo cả câu trong khung thoại đó và ảnh trang; xem [nhập manga cục bộ](/faq/manga-local.vi)).

Để nhập một tập mokuro có sẵn: thanh dưới **Manga** → **Nhập** → **Nhập truyện tranh**, rồi chọn một trong các cách sau:

- **Chọn tệp `.mokuro`**: Fushi tìm ảnh trang bên cạnh nó theo các đường dẫn được ghi trong `.mokuro`;
- **Chọn thư mục chứa `.mokuro` và thư mục ảnh trang**: khi thư mục có đúng một `.mokuro`, nó được nhập thành tập đó cùng OCR — sẽ không bị nhầm là một thư mục ảnh thông thường và làm mất chữ;
- **Chọn một thư mục chứa nhiều tập**: khi nó chứa trực tiếp nhiều tệp `.mokuro`, nó được nhập hàng loạt, mỗi tập thành một sách, mỗi sách có OCR riêng;
- **CBZ / ZIP cùng một `.mokuro` trùng tên**: `book.cbz` có `book.mokuro` bên cạnh cũng được nhận ra.

**Lưu ý cho iOS**: chọn một tệp `.mokuro` đơn lẻ trên iOS không thể kèm theo ảnh trang nằm cạnh nó (hệ thống chỉ cấp quyền truy cập đúng tệp đó). Hãy chọn cả thư mục của tập (tệp .mokuro và thư mục ảnh trang), hoặc đóng gói tập vào một tệp .zip / .cbz rồi nhập.

Khi ảnh trang không khớp, Fushi không lặng lẽ nhập một tập không có chữ hoặc thiếu trang; nó báo chính xác trang nào không có ảnh để bạn kiểm tra cấu trúc thư mục. Nếu sau khi nhập bạn chạy nhận dạng cho một tập như vậy, trình hướng dẫn OCR sẽ nhắc rằng mọi trang đều đã có dữ liệu OCR và không cần chạy lại (chạy lại sẽ ghi đè dữ liệu hiện có).

## Bạn không cần mokuro để có chữ: OCR manga tích hợp của Fushi

Nhiều người nghĩ rằng manga phải được xử lý bằng mokuro thì Fushi mới đọc được. Không phải vậy. Fushi có **OCR manga** riêng: tải một mô hình cục bộ trong **Cài đặt → Manga → OCR truyện tranh**, và mọi CBZ / ZIP / PDF / thư mục ảnh bạn nhập đều có thể được nhận dạng ngay trong trình đọc, kết quả được lưu theo định dạng mokuro nên lần sau không cần chạy lại. Nhận dạng chạy ngay trên thiết bị, mô hình cục bộ mặc định chạy được trên cả năm nền tảng, và nếu điện thoại quá chậm, bạn có thể giao việc nhận dạng cho một máy chủ Fushi Interconnect đã ghép đôi (xem [Fushi Interconnect](/faq/interconnect.vi)). Sự khác biệt giữa các engine và cách tinh chỉnh có trong [OCR manga nhận sai chữ — tôi có thể làm gì?](/faq/manga-ocr-tips.vi).

Vì vậy, trong Fushi, mokuro giống một "engine ngoài tùy chọn" và một "nguồn dữ liệu làm sẵn": thư viện manga bạn từng xử lý bằng mokuro có thể chuyển vào nguyên trạng và tiếp tục dùng được.

Cách chọn giữa hai hướng:

- **Bạn chỉ đọc trên điện thoại hoặc máy tính bảng**: nhận dạng tích hợp của Fushi là đủ — không cần máy tính, cũng không cần xử lý xong cả tập trước: "Khi mở" bắt đầu nhận dạng từ trang bạn đang xem, nên chữ xuất hiện khi bạn đọc;
- **Bạn đã có cả thư viện xử lý bằng mokuro**: nhập thẳng các tệp `.mokuro`; hàng trăm tập không cần nhận dạng lại;
- **Bạn thích một bộ nhận dạng cụ thể**: trên máy tính, bạn có thể chuyển giữa các mô hình tích hợp và mokuro bên ngoài để so sánh; nhận dạng lại một tập sẽ thay kết quả của nó bằng kết quả của engine mới;
- **Bạn không muốn nhận dạng đi nhận dạng lại**: dùng engine nào thì kết quả cũng được lưu trong dữ liệu riêng của bộ manga đó (theo định dạng mokuro), nên từ đó nó mở ra là có chữ, và chỉ chạy lại khi bạn chọn "Chạy lại OCR cho tập này…".

## Gọi mokuro đã cài từ Fushi (chỉ trên máy tính)

Nếu bạn đã cài mokuro trên máy tính và thích kết quả của nó, Fushi có thể gọi trực tiếp:

1. trong **Cài đặt → Manga → OCR truyện tranh**, ở nhóm "Công cụ bên ngoài", điền **Đường dẫn CLI mokuro bên ngoài**; để trống để tự động dò (trước hết là biến môi trường `FUSHI_MOKURO`, sau đó là `mokuro` trong PATH của bạn);
2. nhấn **Phát hiện** — nếu hiện "Đã phát hiện: `<phiên bản>`" là đã tìm thấy;
3. đặt **Engine OCR mặc định** thành **Mokuro bên ngoài** ("Gọi lệnh Mokuro bạn tự cài đặt. Chỉ trên máy tính.").

Từ đó, khi dùng trình hướng dẫn nhập OCR hoặc "Nhận dạng tập này" trong trình đọc, Fushi chạy mokuro trên thư mục ảnh và nhập `.mokuro` kết quả. Các lỗi thường gặp đều có thông báo rõ ràng — không tìm thấy tệp thực thi mokuro, mokuro lâu không có đầu ra nên bị dừng, mokuro thoát với mã khác 0, mokuro chạy xong nhưng không tìm thấy đầu ra .mokuro — vì vậy hãy kiểm tra đường dẫn và xem bản thân mokuro có chạy được từ dòng lệnh không.

## Danh mục Mokuro tích hợp: tải các tập đã có OCR

Trong các nguồn manga có **Danh mục Mokuro tích hợp** (mặc định là danh mục tại mokuro.moe), gồm các bộ manga do cộng đồng chuẩn bị đã đi kèm dữ liệu OCR `.mokuro`:

1. **Duyệt → Nguồn** (thẻ "Nguồn" của thư viện manga hoạt động tương tự), chọn "Manga" và mở **Danh mục Mokuro tích hợp**;
2. tìm một đầu truyện bằng "Tìm kiếm bộ truyện", đánh dấu các tập muốn tải và nhấn **Tải xuống đã chọn**;
3. mỗi tập đi qua ba giai đoạn — tải dữ liệu OCR, tải tệp nén của tập, giải nén — các tệp nén lớn được tiếp tục sau khi bị gián đoạn, và lỗi máy chủ tạm thời được tự động thử lại; tiến trình nằm ở "Tải xuống danh mục truyện tranh" trong hàng đợi tải xuống, và các tập hoàn tất hiện là "Đã nhập".

Tải xong là đọc và chạm được ngay — không có bước nhận dạng. Mục này nằm cùng danh sách với các nguồn manga do tiện ích mở rộng cung cấp; tắt công tắc bên trái nó thì nó biến mất khỏi Duyệt. Địa chỉ trang danh mục có thể đổi trong **Cài đặt → Manga** ở nhóm "Danh mục trực tuyến" ("URL danh mục trực tuyến"; để trống nghĩa là trang mặc định).

**Giới hạn theo nền tảng**: danh mục Mokuro tích hợp được tính là một nguồn manga trực tuyến, nên **bản iOS không có nó theo quy định của App Store** (giống các nguồn tiện ích Mihon); nó có trên Android, Windows, macOS và Linux. Người dùng iOS vẫn có thể chuẩn bị các tệp `.mokuro` cùng ảnh trang trên máy tính, đóng gói thành CBZ / ZIP và nhập vào iPhone / iPad, xem [Bản iOS còn thiếu gì?](/faq/ios-limits.vi).

Để biết thêm các nguồn manga trực tuyến, xem [Tiện ích Mihon / Aniyomi là gì?](/faq/mihon.vi) và [đọc manga trực tuyến](/faq/manga-online.vi).
