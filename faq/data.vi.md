---
title: "Fushi lưu dữ liệu của tôi ở đâu? Sách và lịch sử học của tôi có bị tải lên không?"
description: "Theo mặc định, Fushi giữ sách, từ điển, tiến độ đọc, lịch sử ôn tập và thẻ của bạn ngay trên thiết bị: không cần đăng ký, không tải gì lên. Thứ duy nhất bật sẵn là báo cáo mức sử dụng mỗi ngày một lần mà bạn có thể tắt (ID cài đặt, phiên bản, nền tảng và những thông tin tương tự; không có nội dung thư viện hay nội dung đọc; bản iOS không gửi). Các tính năng trực tuyến như đồng bộ đám mây, kết nối liên thiết bị, bảng xếp hạng, AI và theo dõi phương tiện chỉ chạy khi bạn bật."
category: "Khắc phục sự cố"
order: 300
date: 2026-11-30
lang: vi
---

Theo mặc định, mọi thứ nằm trên thiết bị của chính bạn. Fushi không cần đăng ký và không bao giờ tải sách, từ điển, tiến độ đọc, lịch sử ôn tập hay thẻ của bạn lên bất kỳ máy chủ nào. Dữ liệu nằm ở thư mục nào và mỗi loại chiếm bao nhiêu dung lượng được hiển thị trong **Cài đặt → Bộ nhớ**, nơi bạn cũng có thể di chuyển dữ liệu, **Kiểm tra cơ sở dữ liệu** và **Xóa tất cả bộ nhớ đệm**; về sao lưu và chuyển sang thiết bị khác, xem [Làm sao để sao lưu dữ liệu của tôi?](/faq/backup.vi).

Thứ duy nhất bật sẵn là **thống kê sử dụng**: mỗi ngày một lần, các bản Android, Windows, macOS và Linux gửi một báo cáo tới fushi.moe gồm ID cài đặt được tạo trên thiết bị (suy ra một chiều từ mã định danh máy của hệ thống nên vẫn giữ nguyên sau khi cài lại; bản thân mã định danh không bao giờ rời khỏi thiết bị), phiên bản ứng dụng, nền tảng, kênh cập nhật, ngôn ngữ giao diện, kiến trúc CPU, phiên bản chính của hệ điều hành và nguồn cài đặt (như một cửa hàng ứng dụng hoặc trình cài đặt), để chúng tôi đếm được có bao nhiêu người dùng Fushi và bao nhiêu người vẫn dùng bản cũ. Báo cáo không chứa dữ liệu tài khoản, thư viện hay nội dung đọc; máy chủ không lưu địa chỉ IP của bạn, chỉ lưu quốc gia hoặc khu vực suy ra từ đó. Khi tính năng này bật, việc kiểm tra thông báo (vài giờ một lần) cũng được đếm theo ngày, phiên bản, nền tảng và quốc gia hoặc khu vực. Để dừng, hãy tắt **Chia sẻ thống kê sử dụng** trong **Cài đặt → Hệ thống và giới thiệu → Quyền riêng tư**; thông báo vẫn đến, chỉ là không được đếm. Bản iOS không gửi.

Các tính năng có kết nối mạng đều phải do bạn tự bật:

- **Đồng bộ và sao lưu**: thông qua các dịch vụ do chính bạn thiết lập — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP hoặc [Fushi Interconnect](/faq/interconnect.vi) (máy tính của bạn hoặc một máy chủ Fushi); thông tin đăng nhập vẫn ở trên thiết bị.
- **Tài khoản Fushi và bảng xếp hạng** (thử nghiệm): không có gì được tải lên cho đến khi bạn đăng ký bằng mã xác minh qua email. Những gì được tải lên và công khai: biệt danh, ảnh đại diện, tiêu đề, tác giả, bìa và ngày hoàn thành của các tác phẩm bạn đã đọc xong hoặc đang đọc, số ký tự đã đọc và thời gian dành cho từng tác phẩm, cùng số ký tự đã đọc mỗi ngày. Email chỉ dùng để nhận mã; máy chủ giữ một giá trị băm không thể đảo ngược chứ không giữ địa chỉ. Từng tác phẩm có thể được đánh dấu là không công khai.
- **Tính năng AI**: dùng nhà cung cấp do chính bạn thiết lập trong **Cài đặt → AI**; nội dung liên quan (câu của một lượt tra từ, một khung văn bản manga, …) được gửi tới nhà cung cấp đó và họ sẽ tính phí bạn — xem [Tải xuống AI là gì?](/faq/ai-download.vi).
- **Đồng bộ Anki (không cần Anki)**: đồng bộ thẳng tới máy chủ đồng bộ Anki bạn nhập; tên người dùng và mật khẩu vẫn ở trên thiết bị.
- **Theo dõi phương tiện** (mô-đun tùy chọn, mặc định tắt): khi bạn đăng nhập Bangumi / AniList / MangaBaka, tập, chương hoặc tập sách bạn đã đọc tới được gửi từ thiết bị của bạn thẳng tới các trang đó, xem [theo dõi phương tiện](/faq/media-tracking.vi).
- **Phản hồi**: khi bạn gửi phản hồi từ ứng dụng, nội dung bạn viết và những gì bạn chọn đính kèm (ảnh chụp màn hình, video, tệp, nhật ký, thông tin thiết bị) sẽ đến tay các nhà phát triển và chỉ được dùng để điều tra sự cố, xem [báo cáo ở đâu](/faq/feedback.vi). Khi đính kèm thông tin thiết bị và thống kê sử dụng đang bật, ID cài đặt cũng được gửi, để các nhà phát triển biết thiết bị đó đã chạy những phiên bản nào và đã nhận được bản sửa lỗi chưa. Nhật ký sự cố chỉ được gửi sau khi Fushi hỏi bạn, trừ khi bạn bật “Tự động gửi nhật ký sự cố”.

Chi tiết xem trong [chính sách quyền riêng tư](/privacy).
