---
title: "Tải bằng AI trong Fushi là gì? Làm sao để AI tải anime giúp tôi và tôi có cần AI riêng không?"
description: "Cho AI biết tên tác phẩm: AI sẽ tìm tác phẩm, chọn một bản phát hành rồi tải xuống hoặc đăng ký, phụ đề được ghép tự động. Trước tiên bạn thiết lập nhà cung cấp AI của riêng mình trong «Cài đặt → AI» (tính phí theo giá của nhà cung cấp đó; dùng mô hình cục bộ cũng được). Không có nhà cung cấp thì mọi thứ khác vẫn hoạt động bình thường. Không có trên iOS."
category: "Tải xuống"
order: 92
date: 2026-11-30
lang: vi
---

**Tải bằng AI** giao cho AI toàn bộ chuỗi «tìm tác phẩm → chọn bản phát hành → tải xuống / đăng ký → ghép phụ đề»: chỉ cần nói «Spy x Family mùa 2», AI sẽ tìm tác phẩm, chọn bản phát hành phù hợp và, sau khi bạn xác nhận, tải xuống hoặc đăng ký, phụ đề được ghép tự động. Cả series cũng được: AI liệt kê mọi mùa và phim điện ảnh, «Toàn bộ series» tải tất cả cùng lúc và đăng ký những phần còn đang phát sóng.

Fushi không cung cấp dịch vụ AI; ứng dụng dùng **nhà cung cấp AI do bạn tự thiết lập**, nên bạn cần thiết lập một lần. Bản iOS không có tính năng tải xuống theo quy định của App Store, nên cũng không có tải bằng AI.

## Bước 1: thiết lập nhà cung cấp AI

**Cài đặt → AI** (nếu không thấy dòng này, hãy bật «AI» trước trong **Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng** — tắt đi sẽ ẩn mọi lối vào AI và dừng mọi yêu cầu AI):

1. **Cấu hình nhà cung cấp** → **Thêm nhà cung cấp**: có sẵn nhiều mẫu cài sẵn, hoặc bạn nhập bất kỳ điểm cuối API nào tương thích Chat Completions. Điền khóa API, chạm «Lấy danh sách mô hình», chọn một mô hình rồi chạy «Kiểm tra kết nối». Với máy chủ mô hình trên máy của bạn (`http://localhost`), hãy bật «Cho phép HTTP thuần».
2. **Nhà cung cấp theo tính năng** → đặt nó làm **Nhà cung cấp mặc định**. Mọi tính năng AI đều dùng nó trừ khi được gán khác; muốn dùng nhà cung cấp khác cho một tính năng, hoặc không dùng AI, chỉ cần đổi riêng tính năng đó.

Nhà cung cấp bạn chọn sẽ tính phí theo giá riêng của họ; Fushi không liên quan. Nếu chưa thiết lập nhà cung cấp nào, khi chạm vào lối vào AI bạn sẽ được đưa tới đây trước.

## Bước 2: cho AI biết bạn muốn gì

AI chọn bản phát hành từ các nguồn tài nguyên do chính bạn thiết lập: Fushi không đi kèm trang BT nào, vì vậy trước khi tải video hãy thêm một trang BT hoặc trình lập chỉ mục Torznab tại **Cài đặt → Dịch vụ trực tuyến → Trình lập chỉ mục tài nguyên** (xem [bài về BitTorrent](/faq/bittorrent.vi)); nếu không, AI tìm được tác phẩm nhưng không có bản phát hành nào để chọn.


- **Video**: nút ✨ cạnh ô tìm kiếm trong **Duyệt → Khám phá** (thẻ «Khám phá» của thư viện video hoạt động tương tự), hoặc **Nhờ AI tải một tác phẩm** trong menu «⋯» của trang chi tiết tác phẩm.
- **Tiểu thuyết, manga, game**: nút ✨ **Tải bằng AI** ở cuối hàng tìm kiếm trên các trang Khám phá của chúng. Nút này đề xuất tối đa ba kết quả và bạn xác nhận từng kết quả bằng «Tải xuống».

Một cuộc trò chuyện về video diễn ra đại khái như sau:

1. Nói tên tác phẩm. Nếu chỉ có một kết quả khớp, nó được chọn thẳng; nếu có nhiều, AI chọn một khi chắc chắn và cho bạn biết, nếu không sẽ liệt kê các ứng viên để bạn chạm chọn.
2. AI chỉ hỏi những gì còn thiếu: với phim đang phát sóng là «Tải ngay» hoặc «Đăng ký»; phim đã kết thúc thì tải luôn. Chất lượng và ngôn ngữ phụ đề được hỏi lần đầu — đánh dấu «Dùng làm mặc định từ giờ» là sẽ không bị hỏi lại.
3. AI hiển thị tóm tắt bản phát hành đã chọn; «Dùng bản này» sẽ bắt đầu, «Phiên bản khác» hiển thị bản phát hành tiếp theo.

Để nhận diện tác phẩm, chính Fushi lấy bài viết từ các nguồn «kiến thức web» như Wikipedia, Moegirlpedia, Anime News Network rồi chuyển cho AI (nhà cung cấp không cần truy cập web), và mọi tác phẩm được liệt kê đều được đối chiếu với các nguồn siêu dữ liệu.

## Chất lượng, nguồn và phụ đề mặc định

Tất cả nằm trong **Cài đặt → AI → Tải video bằng AI**: chất lượng mặc định (cũng có thể chọn «cao nhất có thể» hoặc «hỏi mỗi lần»), nguồn ưu tiên (ví dụ Blu-ray trước), bitrate, ngôn ngữ phụ đề (mặc định là ngôn ngữ gốc của tác phẩm) và bỏ qua nội dung phụ (PV, CM, NCOP/NCED và tương tự sẽ không được tải).

## Để máy tính lo việc tải xuống

Khi điện thoại đã được ghép nối qua [Kết nối liên thiết bị của Fushi](/faq/interconnect.vi), hãy chọn một máy tính đã ghép nối hoặc máy chủ Fushi tại «Chạy trên máy tính đã ghép nối» trong **Cài đặt → AI** (cùng một thiết lập với «Tải xuống trên thiết bị» trong cài đặt tải xuống) và tính năng tải bằng AI sẽ chạy ở đó: dùng cách gán AI và việc tải xuống của thiết bị đó, tệp được lưu ở đó, còn điện thoại chỉ giữ cuộc trò chuyện.

## Các tính năng AI khác

Cùng nhà cung cấp này còn có thể: chọn mục từ điển phù hợp với câu khi tra từ (✨ trên thanh trên cùng của cửa sổ bật lên), đọc lại chữ trong khung thoại manga bằng mô hình thị giác, giúp chọn tác phẩm khi việc thu thập thông tin không chắc chắn, sắp xếp lại kết quả tìm phụ đề cho việc bổ sung phụ đề nền, tạo kiểu cửa sổ từ điển / kiểu thẻ Lapis / giao diện tùy chỉnh từ một mô tả, và viết quy tắc làm sạch cho văn bản hook galgame. Mỗi tính năng có thể tắt riêng trong «Nhà cung cấp theo tính năng».
