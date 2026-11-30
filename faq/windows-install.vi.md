---
title: "Cài Fushi trên Windows thế nào? Bản cài đặt hay bản portable?"
description: "Trên Windows, hãy tải trình cài đặt fushi-…-windows-setup.exe. Nó không cần quyền quản trị, cài cho người dùng hiện tại, bao gồm tạo thẻ từ giọng đọc Galgame và tra từ trên màn hình desktop, và tự cập nhật ngay trong ứng dụng. Dưới đây là các bước cài đặt, nơi dữ liệu của bạn được lưu, cách xử lý SmartScreen và chuyện gì đã xảy ra với bản portable."
category: "Cài đặt và thiết lập"
order: 41.1
date: 2026-11-30
lang: vi
---

Chỉ có một cách được khuyến nghị để cài Fushi trên Windows: trên [trang tải xuống](/vi/download), bấm "Tải xuống" ở dòng Windows, lấy tệp `fushi-<phiên bản>-windows-setup.exe` rồi bấm đúp để chạy. Trang tải xuống mô tả dòng đó là "Bao gồm tạo thẻ từ giọng đọc Galgame và tra từ trên màn hình desktop" — việc bắt văn bản / giọng đọc Galgame chỉ có trên Windows.

## Bản cài đặt hay file zip portable?

**Hiện chỉ phát hành bản cài đặt.** Trước đây trang tải xuống có dòng "Windows (portable)" dành cho tệp `-windows-x64.zip` chỉ cần giải nén là chạy (không có lối tắt, không gắn kết loại tệp, không tự cập nhật). Dòng đó đã bị gỡ, và các phiên bản hiện tại trên GitHub Releases chỉ có `-windows-setup.exe`. Vì vậy không có gì để chọn: hãy dùng trình cài đặt.

Trình cài đặt vốn đã nhẹ và tránh được những điều mà mọi người hay lo:

- **Không cần quyền quản trị.** Nó cài theo từng người dùng (không hiện hộp thoại UAC), mặc định đặt chương trình vào `%LOCALAPPDATA%\Fushi` và chỉ ghi vào phần registry của người dùng hiện tại.
- **Nó không chiếm quyền trình phát mặc định của bạn.** Bước "gắn kết loại tệp" có hai ô tùy chọn: thêm Fushi vào danh sách "Mở bằng" khi bấm chuột phải cho video mkv / mp4 và các loại khác, và cho các tệp sách và manga như epub / pdf / txt / cbz. Theo lời của chính trình cài đặt, "các tùy chọn này sẽ không thay đổi trình phát mặc định của bạn".
- **Lối tắt trên desktop là tùy chọn.** "Tạo lối tắt trên desktop" được chọn sẵn; bỏ chọn nếu bạn không muốn. Các lần tự cập nhật sau sẽ không tạo lại nó, cũng không di chuyển biểu tượng bạn đã sắp xếp.

Nếu bạn nâng cấp từ Hibiki (tên của Fushi trước khi đổi tên), chỉ cần chạy trình cài đặt mới — nó nâng cấp tại chỗ và tự động di chuyển dữ liệu của bạn.

## Các bước cài đặt

1. Trên [trang tải xuống](/vi/download), chọn "Ổn định" (khuyến nghị dùng hằng ngày) hoặc "Debug" (tính năng mới nhất sẽ xuất hiện ở đây trước; xem [Bản ổn định, beta và debug](/faq/channels.vi)), rồi bấm "Tải xuống" ở dòng Windows. Trang sẽ tải tệp theo các phần song song từ nhiều nguồn ngay trong trình duyệt của bạn và kiểm tra SHA-256 sau đó; "Đã xác minh SHA-256" nghĩa là tệp đầy đủ. Nếu tải chậm hoặc thất bại, xem [Tải xuống chậm hoặc không mở được](/faq/download.vi).
2. Bấm đúp `setup.exe`. Trình hướng dẫn cài đặt theo ngôn ngữ hiển thị của Windows; các trang theo thứ tự là: vị trí cài đặt → (chỉ khi cài mới) **vị trí lưu trữ dữ liệu** → lối tắt và gắn kết loại tệp → cài đặt.
3. Ở trang cuối, để nguyên chọn "Chạy Fushi". Lần chạy đầu tiên sẽ mở trình hướng dẫn làm quen: chọn các tính năng, cài gói khuyến nghị, chọn "Cách ôn tập" là xong (mặc định là **Ôn tập Fushi**, không cần cài thêm gì; để tiếp tục dùng Anki, bấm "Dùng Anki thay thế…" rồi kết nối Anki, xem [Kết nối Anki thế nào?](/faq/anki.vi)). Xem [Tôi đã đóng trình hướng dẫn làm quen giữa chừng. Mở lại thế nào?](/faq/onboarding.vi)

## Chương trình được cài ở đâu, và dữ liệu của tôi nằm ở đâu?

Đây là hai thứ khác nhau, và trình cài đặt hỏi riêng từng thứ:

- **Vị trí cài đặt** chứa chính chương trình, dung lượng nhỏ.
- **Vị trí lưu trữ dữ liệu** chứa sách, manga, ảnh bìa, phụ đề, từ điển và cơ sở dữ liệu. Trình cài đặt cảnh báo rằng "dữ liệu này có thể lớn hơn nhiều so với chính chương trình — hãy chọn vị trí còn nhiều dung lượng". Mặc định là thư mục `Fushi` trong Documents. Riêng gói khuyến nghị (từ điển tiếng Nhật + thư viện âm thanh phát âm) đã chiếm khoảng 9,5 GB, nên nếu ổ C: của bạn chật, hãy chọn ổ khác ngay tại đây.

Trang đó **chỉ xuất hiện khi cài mới**. Nâng cấp, cài lại và tự cập nhật trong ứng dụng sẽ không hỏi lại và không đụng đến thư viện hiện có của bạn. Để chuyển dữ liệu sau này, dùng **Cài đặt → Bộ nhớ → Vị trí lưu trữ dữ liệu** — Fushi sẽ di chuyển và ghi lại các đường dẫn lưu trong cơ sở dữ liệu. Đừng tự cắt và dán thư mục bằng tay. Dữ liệu của bạn có ở lại trên máy hay không được nêu trong [Dữ liệu của tôi được lưu ở đâu? Có gì được tải lên không?](/faq/data.vi)

Gỡ cài đặt Fushi (từ "Cài đặt → Ứng dụng" của Windows) sẽ xóa thư mục chương trình. Vị trí lưu trữ dữ liệu của bạn không nằm trong đó, nên để xóa hết, bạn phải tự xóa thư mục đó — hãy kiểm tra trước rằng bạn đã có các bản sao lưu cần thiết.

## "Windows đã bảo vệ PC của bạn" (SmartScreen) — làm gì bây giờ?

Trình cài đặt và các tệp chương trình Fushi cho Windows được ký mã bởi quy trình phát hành. Tuy nhiên SmartScreen không chỉ xem chữ ký; nó còn xem có bao nhiêu người đã tải một tệp. Một bản phát hành mới tinh bắt đầu từ số lượt tải bằng không, nên màn hình xanh "Windows đã bảo vệ PC của bạn" thỉnh thoảng vẫn có thể hiện ra. Điều đó không có nghĩa là tệp có vấn đề:

1. Hãy chắc rằng bạn lấy tệp từ trang tải xuống của fushi.moe hoặc [GitHub Releases](https://github.com/hajisensai/Fushi/releases), và trang tải xuống đã hiện "Đã xác minh SHA-256".
2. Bấm "Thông tin thêm" trong hộp thoại, rồi bấm "Vẫn chạy".

Báo động giả của phần mềm diệt virus cũng tương tự: thành phần bắt Galgame (được cài cùng chương trình, nằm trong `voice_hook` của thư mục cài đặt) chèn một DLL vào tiến trình của trò chơi, và phần mềm bảo mật đôi khi gắn cờ hành vi đó. Nó chỉ chạy khi bạn dùng tính năng bắt Galgame; nếu bị chặn, hãy thêm thư mục cài đặt của Fushi vào danh sách cho phép của phần mềm diệt virus.

## Yêu cầu hệ thống và các lỗi thường gặp

- **Windows 64-bit**: trình cài đặt là x64; khuyến nghị Windows 10 / 11. Trình đọc, cửa sổ tra từ và các màn hình tương tự dùng thành phần Edge WebView2 của hệ thống, thứ mà Windows 10 / 11 thường đã có sẵn.
- **Tự động cập nhật**: Fushi tự kiểm tra cập nhật. Trong **Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng**, bạn có thể đổi "Kênh cập nhật", chọn "Nguồn tải xuống ưu tiên" và "Kiểm tra cập nhật" thủ công. Khi bật "Tự động cài đặt bản cập nhật", phiên bản mới được tải, cài đặt âm thầm và Fushi mở lại (máy tính không khởi động lại). Về việc chọn kênh, xem [Bản ổn định, beta và debug](/faq/channels.vi).
- **"Thành phần đang được sử dụng" khi cập nhật**: nếu một trò chơi đang chạy với tính năng bắt Galgame gắn vào, bản cập nhật sẽ báo thành phần bắt Galgame đang được sử dụng — hãy đóng trò chơi rồi cập nhật. Nếu thành phần trình phát `libmpv-2.dll` bị giữ, hãy đóng các tiến trình Fushi còn sót mà nó liệt kê; nếu không được, hãy khởi động lại Windows một lần rồi cài lại.
- **Dữ liệu trên ổ mạng hoặc ổ rời**: bạn có thể đặt vị trí lưu trữ dữ liệu trên ổ ngoài, nhưng nếu ổ đó không được cắm khi khởi động, Fushi sẽ hiện "Vị trí dữ liệu không phản hồi": khi ổ đã sẵn sàng, "Thử lại" sẽ đưa bạn về dữ liệu của mình, hoặc "Bắt đầu với vị trí mặc định" khởi động phiên này ở vị trí mặc định; dữ liệu ở vị trí gốc được giữ nguyên. Chỉ nên dùng ổ luôn được cắm sẵn.
- **Máy tính mới**: trên máy cũ, xuất bản sao lưu trong **Cài đặt → Đồng bộ & Sao lưu**, cài Fushi trên máy mới rồi nhập vào; hoặc bật sao lưu đám mây hoặc [sao lưu liên kết](/faq/interconnect.vi) để không phải sao chép tệp thủ công.
- **Điện thoại và máy tính bảng**: để đọc cùng một thư viện trên điện thoại, hãy biến máy Windows thành máy chủ bằng [Liên kết Fushi](/faq/interconnect.vi) thay vì nhập lại mọi thứ trên từng thiết bị.

Về các nền tảng khác, xem [Cài Fushi trên Android thế nào?](/faq/android-install.vi) và [Cài Fushi trên macOS thế nào?](/faq/macos-install.vi); để có cái nhìn tổng quan về khác biệt giữa các nền tảng, xem [Fushi hỗ trợ những nền tảng nào?](/faq/platforms.vi)
