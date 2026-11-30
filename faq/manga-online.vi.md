---
title: "Làm sao để đọc manga Nhật trực tuyến trong Fushi và dùng OCR để tra từ, tạo thẻ?"
description: "Khi đã cài tiện ích nguồn manga, hãy tìm một bộ truyện trong Duyệt rồi chạm vào chương để đọc trực tuyến, hoặc thêm vào kệ và tải các chương về. Sau khi OCR trên thiết bị đã đọc xong các bong bóng thoại, chạm vào chữ để tra từ và tạo thẻ Anki. Dùng được trên Windows, macOS, Android và Linux (iOS không có nguồn manga trực tuyến); nếu không muốn bận tâm đến tiện ích, danh mục Mokuro tích hợp đã đi kèm sẵn dữ liệu OCR."
category: "Manga"
order: 70
date: 2026-11-30
lang: vi
---

Trước hết bạn cần cài ít nhất một tiện ích nguồn manga (xem [Tiện ích Mihon / Aniyomi là gì?](/faq/mihon.vi)). Dùng được trên Windows, macOS, Android và Linux; theo quy định của App Store, bản iOS không có nguồn manga trực tuyến.

## Tìm → đọc trực tuyến hoặc thêm vào kệ

Vào **Duyệt → Nguồn** (thẻ "Nguồn" trong thư viện manga hoạt động y như vậy), chọn "Truyện tranh" và mở một nguồn: có **Phổ biến / Mới nhất / Tìm kiếm**; trang "Khám phá" cũng liệt kê các bộ truyện phổ biến, được đánh giá cao và đang thịnh hành, rồi đối chiếu với các nguồn bạn đã bật.

Mở một bộ truyện và **chạm vào chương để đọc trực tuyến**, không cần tải trước. Với những bộ bạn theo dõi, hãy **Thêm vào kệ truyện tranh**: bộ truyện sẽ nằm trên kệ như manga cục bộ, và danh sách chương đi theo trang nguồn.

## Tải chương về

Để đọc ngoại tuyến, hoặc để nhận dạng cả chương, hãy tải về: "Tải xuống" bên cạnh một chương, hoặc "Tải tất cả". Khi bật "Tự động tải chương mới", chương mới sẽ được lấy về ngay khi trang web đăng. Tiến độ nằm ở **Duyệt → Tải xuống**, và hàng đợi tải có thể tạm dừng rồi tiếp tục.

## Nhận dạng chữ (OCR)

Trang manga là ảnh, nên chữ trong bong bóng thoại phải được nhận dạng trước khi bạn chạm vào được. Việc nhận dạng chạy ngay trên thiết bị; lần đầu hãy nhấn "Tải xuống mô hình" trong cài đặt **OCR truyện tranh** (nếu không tải được, còn có "nhập mô hình cục bộ").

- **Chương đã tải**: nhấn **Nhận dạng chương này**, hoặc "Nhận dạng tất cả chương đã tải"; khi đã đánh dấu "Nhận dạng sau khi tải", các chương được nhận dạng ngay khi tải xong.
- **Nhận dạng khi đang đọc**: đặt "Cách kích hoạt OCR" của trình đọc thành **Khi mở**, thì khi mở một tập hoặc chương, việc nhận dạng sẽ chạy nền từ trang hiện tại, tiến độ hiển thị ở góc trên bên phải. Các chương đọc trực tuyến cũng được nhận dạng từng trang từ vị trí bạn đang đọc, chỉ là kết quả không được lưu; hãy tải chương về nếu muốn chạy trọn cả tập.
- **Engine khác**: trong "Engine OCR mặc định" bạn cũng có thể chọn OCR sẵn có của thiết bị (không cần tải mô hình, nhưng kém hơn rõ rệt với bong bóng thoại dọc và chữ viết tay; trên iOS / macOS, Apple Vision xử lý chữ dọc) hoặc Google Lens (trực tuyến — ảnh trang được tải lên Google). Nếu đã thiết lập máy chủ [Kết nối Fushi](/faq/interconnect.vi), bạn có thể giao việc cho máy chủ Kết nối Fushi đã ghép đôi, nên điện thoại không phải tải mô hình nào cả. Trên Windows, các mô hình cục bộ có thể dùng GPU.

Sau khi nhận dạng xong, mở chương và **chạm vào chữ trong bong bóng để tra từ**; dấu cộng sẽ tạo thẻ kèm ảnh của trang này. Đọc từng khung, thanh văn bản thoại, phóng to bong bóng tại chỗ, nâng cấp độ phân giải bằng AI và đọc to hoạt động giống như với manga cục bộ, xem [bài về manga cục bộ](/faq/manga-local.vi); tiến độ OCR cho cả tập nằm ở **Tác vụ OCR** trên thanh trên cùng của kệ truyện tranh.

## Bỏ qua tiện ích: danh mục Mokuro tích hợp

Trong số các nguồn manga có một **danh mục Mokuro tích hợp**: manga do cộng đồng chuẩn bị, đã đi kèm sẵn dữ liệu OCR (`.mokuro`). Chọn một tập, tải về rồi đọc và chạm ngay, không cần bước nhận dạng.

## Các tình huống thường gặp

- **Trang web yêu cầu đăng nhập**: menu của nguồn có "Đăng nhập"; hãy đăng nhập trên trang web, rồi chạm "Xong" để giữ phiên. Trên máy tính, bạn cũng có thể dùng "Nhập từ trình duyệt", mang phiên từ trình duyệt hệ thống sang thông qua tiện ích trình duyệt Fushi.
- **Chương bị khóa**: các chương mà trang web bán hoặc cho thuê chưa thể mở khóa bằng cách đăng nhập trong ứng dụng.
- **Nhận dạng lộn xộn / sót bong bóng**: chữ viết tay dọc và phông chữ trang trí có độ chính xác hạn chế; hãy thử nguồn có bản quét tốt hơn, hoặc xem danh mục Mokuro có cùng bộ truyện không.
- **Xác minh trang web / không tìm thấy gì**: xem [các tình huống thường gặp trong bài về tiện ích](/faq/mihon.vi).
