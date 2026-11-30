---
title: "Ôn tập Fushi là gì? Tôi có thể ôn tập mà không cần Anki không?"
description: "Tính năng lặp lại ngắt quãng tích hợp của Fushi (tab “Ôn tập”) là cách ôn tập mặc định được khuyên dùng: bộ thẻ, lập lịch bằng RWKV / FSRS-7 và đồng bộ giữa các thiết bị. Thẻ bạn tạo đi thẳng vào phần ôn tập mà không cần cài Anki, và bạn có thể nhập gói Anki .apkg / .colpkg cùng tệp CSV / TSV / TXT. Có trong bản ổn định từ 3.4.0; Anki vẫn dùng được như một lựa chọn thay thế."
category: "Ôn tập và tạo thẻ"
order: 55.5
date: 2026-11-30
lang: vi
---

Có. Fushi có tính năng lặp lại ngắt quãng riêng, là tab **Ôn tập** trên thanh điều hướng: thẻ bạn tạo khi tra từ đi thẳng vào các bộ thẻ của nó và được lập lịch bằng RWKV theo mặc định (bạn có thể chuyển một bộ thẻ sang FSRS-7 trong phần cài đặt của bộ thẻ). Không cần cài Anki và không cần thiết lập gì.

**Ôn tập Fushi là mặc định được khuyên dùng.** Anki vẫn hoạt động, dành cho những ai đã dùng sẵn hoặc muốn ôn tập riêng trên AnkiDroid / AnkiMobile / Anki máy tính — xem “Nếu bạn muốn tiếp tục dùng Anki” ở cuối bài.

## Những bản nào có tính năng này?

**Bản ổn định có từ 3.4.0**, trên cả năm nền tảng (kể cả iOS).

- **Cài mới**: phần hướng dẫn ban đầu có bước “Cách ôn tập”, và **Ôn tập Fushi** là lựa chọn đầu tiên. Chọn nó sẽ bật mô-đun và đặt làm đích tạo thẻ của bạn; chỉ “Dùng Anki thay thế…” mới chuyển sang Anki, và bước tiếp theo sẽ kết nối Anki rồi chọn bộ thẻ và loại ghi chú (xem [Làm sao để kết nối Anki?](/faq/anki.vi)).
- **Nâng cấp từ bản cũ**: mô-đun Ôn tập ban đầu ở trạng thái tắt; hãy bật “Ôn tập” trong **Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng**.

## Nâng cấp từ 3.3 lên 3.4 thì có gì thay đổi?

- **Nâng cấp thư viện ôn tập (giao thức 4)**: ở lần khởi chạy đầu tiên, thư viện ôn tập của bạn được chuyển đổi một lần sang định dạng mới; thẻ, lịch sử và cài đặt đều được giữ nguyên. Khi bất kỳ thiết bị 3.4 nào đồng bộ với một vị trí đồng bộ, các phiên bản cũ hơn sẽ không còn đồng bộ ở đó nữa và không thể mở thư viện đã chuyển đổi — **hãy cập nhật tất cả thiết bị và máy chủ Fushi cùng lúc**.
- **Cử chỉ ôn tập thay đổi**: vuốt xuống để hoàn tác; ở mặt đáp án, vuốt trái là Tốt và vuốt phải là Lại; chạm không còn lật thẻ nữa. Các phím gán tùy chỉnh được giữ nguyên.
- **Giới hạn hằng ngày giờ mặc định tính theo lượt ôn**: các bộ thẻ trước đây tính theo thẻ sẽ nhận một lời nhắc một lần, trong đó “Giữ tính theo số thẻ” giữ lại cách hoạt động cũ.
- **Đổi mô hình RWKV**: mô hình mặc định giờ là sm98; các bộ thẻ RWKV tải trọng số mới và phát lại lịch sử của bạn một lần.

## Nó làm được gì?

- **Dùng được ngay**: có sẵn một bộ thẻ mặc định và loại ghi chú “Fushi Card”; câu, ảnh chụp màn hình và âm thanh từ lúc tạo thẻ vẫn vào thẻ như thường lệ.
- **Lập lịch bằng RWKV (mặc định)**: một mạng nơ-ron ước tính từ toàn bộ lịch sử ôn tập của bạn xem hiện giờ bạn còn nhớ từng thẻ tốt đến đâu; một mô hình nhỏ được tải về ở lần dùng đầu tiên. **Thuật toán lập lịch** của bộ thẻ có thể chuyển sang **FSRS-7**, thuật toán này tối ưu tham số từ chính lịch sử ôn tập của bạn. Nếu không muốn có bốn nút, hãy bật “Ẩn nút ‘Khó’ và ‘Dễ’”.
- **Thứ tự hiển thị và giới hạn hằng ngày**: **Thứ tự hiển thị** của bộ thẻ có thể tùy chỉnh, trộn lẫn thẻ ôn tập và thẻ mới; **Đơn vị giới hạn** của **Lượt ôn tập mỗi ngày** có thể là Lượt ôn, Thẻ hoặc Phút.
- **Thẻ mới theo tần suất**: đặt **Thứ tự thẻ mới** của bộ thẻ là “Theo tần suất” thì các từ thông dụng sẽ ra trước (dùng thứ hạng tần suất được lưu trên thẻ khi tạo).
- **“Tạo bằng TTS” cho trường âm thanh**: khi thẻ chưa có âm thanh, bạn có thể tổng hợp ngay khi chỉnh sửa ghi chú.
- **Tra từ ngay trên thẻ ôn tập**; thẻ theo hệ thống thiết kế hiện tại của bạn.
- **Đồng bộ giữa các thiết bị**: bộ thẻ và tiến độ ôn tập đi cùng quá trình đồng bộ, nên bạn có thể ôn tập trên điện thoại và tạo thẻ trên máy tính; nếu cả hai bên cùng sửa một thẻ, trang xung đột sẽ cho bạn chọn. Trang chủ ôn tập cũng liệt kê cây bộ thẻ của các thiết bị đã ghép nối, và [máy chủ Fushi](/faq/server.vi) cũng có thể chạy ôn tập Fushi (ôn tập từ xa, lập lịch RWKV).
- **Thống kê**: trung tâm thống kê có tab “Ôn tập”, gồm cả hiệu chuẩn mô hình và biểu đồ UM+.
- **Sao lưu**: dữ liệu ôn tập được **sao lưu tự động** sau khi có thay đổi, và bạn có thể “Khôi phục về điểm này”. Bản sao lưu nằm trên thiết bị, nên hãy lưu một bản của những bản quan trọng ở nơi khác.

## Thẻ đã tạo đi đâu?

**Cài đặt → Tạo thẻ → Đích tạo thẻ** là chọn một trong hai: **Ôn tập Fushi** (khuyên dùng) hoặc **Anki**. Mỗi thẻ chỉ đi vào một nơi; thanh trên cùng của cửa sổ tra từ cho phép chuyển ngay tại chỗ.

## Tôi đã có nhiều thẻ trong Anki, hoặc có danh sách từ

Dùng **Nhập** ở danh sách bộ thẻ của tab Ôn tập rồi chọn tệp `.apkg` xuất từ Anki, hoặc cả bộ sưu tập `.colpkg`:

- chọn có nhập lịch học (lịch sử ôn tập, ngày đến hạn) và cấu hình thiết lập sẵn của bộ thẻ hay không;
- Anki sẽ thay toàn bộ bộ sưu tập của nó bằng `.colpkg`; **Fushi thì gộp vào** và không bao giờ xóa hay thay thế những thẻ bạn đã có;
- lịch sử ôn tập của những thẻ bạn đã xóa trong Anki cũng được giữ lại;
- danh sách từ của riêng bạn có thể nhập từ **CSV / TSV / TXT**, ánh xạ từng cột vào một trường của ghi chú;
- theo chiều ngược lại, **Xuất (.apkg)** đưa thẻ của bạn trở lại Anki.

## Nếu bạn muốn tiếp tục dùng Anki

Được; Anki giờ là lựa chọn thay thế. Hãy đặt (hoặc giữ) đích tạo thẻ là **Anki**, hoặc đơn giản là không bật mô-đun Ôn tập, và mọi thứ vẫn hoạt động như trước. Bạn cũng có thể nhập thẻ vào ôn tập Fushi bất cứ lúc nào, như ở phần trước. Xem [Làm sao để kết nối Anki?](/faq/anki.vi) và [Làm sao để dùng Anki?](/faq/anki-basics.vi).
