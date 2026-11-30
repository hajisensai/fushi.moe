---
title: "Làm thế nào để sao lưu Fushi? Chuyển sang điện thoại hoặc máy tính mới như thế nào?"
description: "Fushi lưu sách, từ điển, tiến độ đọc, lịch sử ôn tập và thống kê học tập của bạn ngay trên thiết bị. Có ba cách sao lưu: xuất tệp sao lưu .fushi.zip, đồng bộ với Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, hoặc dùng Fushi Interconnect để giữ dữ liệu trên máy tính hay máy chủ của riêng bạn. Trang này hướng dẫn từng bước cách chuyển sang thiết bị mới."
category: "Khắc phục sự cố"
order: 305
date: 2026-11-30
lang: vi
---

Fushi không cần tài khoản, và theo mặc định mọi dữ liệu của bạn nằm trên chính thiết bị của bạn (xem [Dữ liệu của tôi được lưu ở đâu?](/faq/data.vi)). Điều đó tốt cho quyền riêng tư, nhưng cũng có nghĩa là nếu điện thoại bị mất hoặc máy tính bị cài lại mà bạn chưa thiết lập gì, giá sách, tiến độ đọc và thống kê học tập sẽ mất theo. Dành năm phút để thiết lập một kênh sao lưu là hoàn toàn xứng đáng.

Mọi thứ về sao lưu nằm trong **Cài đặt → Đồng bộ & Sao lưu** (phụ đề "Đám mây, LAN P2P & sao lưu cục bộ"), cùng với mục riêng **Cài đặt → Fushi Interconnect**. Các phần dưới đây đi qua từng mục theo mục đích sử dụng.

## Ba cách sao lưu: nên dùng cách nào

| Cách | Phù hợp cho | Là gì |
|---|---|---|
| **Tệp sao lưu cục bộ** (Xuất bản sao lưu) | Chuyển thiết bị một lần, bản dự phòng thỉnh thoảng | Gói mọi thứ vào một tệp `fushi-backup-<ngày>.fushi.zip` do bạn tự giữ; không cần mạng |
| **Đồng bộ đám mây** (chọn một phương thức lưu trữ trong "Phương thức đồng bộ") | Sao lưu tự động, liên tục | Chọn một trong Google Drive, OneDrive, Dropbox, WebDAV, FTP, SFTP; thông tin đăng nhập nằm lại trên thiết bị |
| **Fushi Interconnect** | Bạn có máy tính hoặc NAS luôn bật ở nhà | Dữ liệu đi thẳng đến máy tính của bạn hoặc một [máy chủ Fushi](/faq/server.vi), không qua ổ đám mây nào |

Chúng không xung đột: bạn có thể bật đồng bộ đám mây hằng ngày và vẫn xuất một tệp sao lưu trước khi đổi thiết bị, cho chắc ăn.

## Cách 1: xuất / nhập tệp sao lưu

### Xuất

**Cài đặt → Đồng bộ & Sao lưu → Sao lưu cục bộ → Xuất bản sao lưu**.

Trước tiên bạn sẽ thấy "Chọn nội dung để xuất", trong đó mỗi mục có thể bật hoặc tắt:

- **Từ điển** (các từ điển đã nhập và tệp của chúng)
- **Nội dung sách** (EPUB và nội dung đã giải nén) — "Chọn sách" cho phép chỉ đóng gói một số cuốn
- **Âm thanh sách nói** (âm thanh sách nói và dữ liệu căn khớp)
- **Phông tùy chỉnh**
- **Video** (tệp video cục bộ) — cũng có "Chọn video"
- **Cơ sở dữ liệu âm thanh cục bộ** (cơ sở dữ liệu âm thanh phát âm cục bộ)
- **Trò chơi** (thư viện trò chơi, nguồn siêu dữ liệu và ảnh bìa)
- **Âm nhạc** (danh sách phát, nguồn lời bài hát chọn thủ công, liên kết MV và lịch sử phát)
- **Ôn tập** (ghi chú [ôn tập của Fushi](/faq/srs.vi), lịch sử ôn tập, cùng hình ảnh và âm thanh của thẻ)
- **Tiến độ đọc**, **Thống kê**, **Cài đặt**, **Hồ sơ**

Video, sách nói và các cơ sở dữ liệu phát âm cục bộ thường là những mục nặng nhất. Nếu bạn chỉ muốn chuyển bản ghi đọc sách, hãy bỏ chọn chúng và bản sao lưu sẽ nhỏ đi nhiều; bạn có thể tự sao chép các tệp lớn rồi nhập lại sau.

Hãy chú ý ghi chú trong hộp thoại: **bỏ chọn Nội dung sách sẽ gỡ hoàn toàn những cuốn sách đó — nội dung và bản ghi của chúng cũng đi theo**. Nói cách khác, bản sao lưu cũng sẽ không mang theo tiến độ của cuốn sách đó. Muốn giữ tiến độ, hãy đóng gói cả sách.

Khi xuất xong:

- **Android / iOS**: bảng chia sẻ của hệ thống mở ra — lưu vào Tệp, vào ổ đám mây, hoặc gửi cho chính bạn;
- **Windows / macOS**: hộp thoại lưu mở ra; chọn nơi lưu tệp `.zip`.

Nếu tệp nguồn của một số từ điển không còn tìm thấy trên thiết bị này, bạn sẽ thấy "Đã xuất, nhưng bỏ qua N từ điển"; mọi thứ khác vẫn được xuất bình thường.

### Nhập

Cài Fushi trên thiết bị mới ([trang tải xuống](/vi/download)), rồi vào **Cài đặt → Đồng bộ & Sao lưu → Sao lưu cục bộ → Nhập bản sao lưu** và chọn tệp `.zip`. Fushi kiểm tra và xem trước bản sao lưu, sau đó hỏi:

- **Chế độ nhập**:
  - **Hợp nhất vào thư viện hiện tại** — dùng khi thiết bị mới đã có sách; ứng dụng sẽ báo "Hợp nhất sẽ thêm N cuốn sách và cập nhật N vị trí đọc";
  - **Ghi đè toàn bộ thư viện** — thay toàn bộ dữ liệu hiện tại bằng bản sao lưu; dùng cho bản cài mới. Thư viện, tiến độ đọc và thống kê trước khi ghi đè được giữ lại dưới dạng bản chụp nhanh trong 30 ngày rồi tự động xóa; nếu lỡ ghi đè nhầm, hãy dùng "Khôi phục từ bản chụp nhanh" trong "Khôi phục thư viện" ở **Cài đặt → Bộ nhớ** để lấy lại những cuốn sách và tiến độ có trong bản chụp nhưng thư viện hiện tại không có.
- **Bản sao lưu này chứa**: liệt kê mọi mục trong bản sao lưu; bỏ chọn một mục để bỏ qua nó.
- **Nhập cài đặt & hồ sơ**: bật nghĩa là khôi phục đầy đủ (phông chữ, giao diện và hồ sơ lấy từ bản sao lưu); tắt thì giữ phông chữ / giao diện / hồ sơ của thiết bị này và chỉ khôi phục sách cùng dữ liệu đọc.

Sau khi bạn xác nhận, ứng dụng tự khởi động lại. Cài đặt đồng bộ trên thiết bị này (tài khoản và thông tin đăng nhập) được giữ nguyên — bản sao lưu không ghi đè chúng.

Các thông báo bạn có thể gặp:

- **"Tệp sao lưu không hợp lệ"**: sai tệp, hoặc tải xuống chưa đầy đủ. Các bản sao lưu `*.hibiki.zip` cũ từ thời Hibiki vẫn nhập được bình thường.
- **"Bản sao lưu này cần phiên bản ứng dụng mới hơn"**: bản sao lưu được xuất bởi một phiên bản Fushi mới hơn. Hãy cập nhật Fushi trên thiết bị này lên cùng phiên bản hoặc mới hơn trước.
- Trong khi nhập, màn hình hiển thị "Đang khôi phục dữ liệu. Vui lòng không đóng ứng dụng." Bản sao lưu lớn có thể mất vài phút; đừng thoát giữa chừng.

## Cách 2: đồng bộ đám mây (sao lưu tự động)

**Cài đặt → Đồng bộ & Sao lưu → Phương thức đồng bộ**, bật đồng bộ đám mây, rồi chọn một mục trong "Phương thức lưu trữ":

- **Google Drive / OneDrive / Dropbox**: chạm "Đăng nhập" và cấp quyền trong trình duyệt. Trên máy tính, trình duyệt mặc định của bạn sẽ mở; nếu không mở, hoặc trang báo lỗi, hãy dùng "Sao chép liên kết đăng nhập" rồi mở nó trong trình duyệt khác.
- **WebDAV / FTP / SFTP**: mở "Cài đặt máy chủ", điền địa chỉ máy chủ, tên người dùng và mật khẩu (SFTP còn nhận khóa riêng) rồi chạm "Kiểm tra kết nối". Ổ đám mây nào hỗ trợ WebDAV, NAS như Synology, hay máy chủ riêng của bạn đều dùng được.

Sau đó xem các nhóm bên dưới:

**Đồng bộ những gì**

- **Đồng bộ thống kê**: thời gian học, số ký tự và các thống kê khác cũng được đồng bộ.
- **Đồng bộ cài đặt**: các tùy chọn có thể mang theo cũng được đồng bộ giữa các thiết bị (đường dẫn cục bộ, bố cục cửa sổ và những thứ tương tự thì giữ nguyên).
- **Đồng bộ tệp sách**, **Tải lên tệp manga**, **Tải lên tệp video**, **Đồng bộ tệp sách nói**: tải lên chính các tệp. Khi tắt, đám mây chỉ giữ tiến độ và bản ghi, còn bạn tự nhập lại sách trên thiết bị mới; bật lên để giữ cả chính cuốn sách trên đám mây (việc này tốn dung lượng đám mây và băng thông).

**Khi nào đồng bộ**

- **Tự động đồng bộ**: khi bật, Fushi tự đẩy dữ liệu lên khi mở ứng dụng, khi chuyển xuống nền hoặc khi đóng một cuốn sách;
- **Đồng bộ ngay**: chạy thủ công một lần đồng bộ hai chiều đầy đủ;
- **So sánh dữ liệu**: hiển thị "Cục bộ và từ xa" cạnh nhau; với mỗi cuốn sách bạn có thể dùng bản cục bộ, dùng bản từ xa hoặc bỏ qua — tiện khi hai thiết bị bất đồng về tiến độ.

**Chuyển từ điển & âm thanh cục bộ**

Từ điển, cơ sở dữ liệu phát âm cục bộ và phông chữ đều lớn nên **không tự động đồng bộ**. Trong nhóm này, chạm "Chuyển" rồi chọn "Tải lên" (gửi những gì thiết bị này có mà bên từ xa chưa có) hoặc "Tải xuống" (lấy những gì bên từ xa có mà thiết bị này chưa có). Trên thiết bị mới, tải từ điển của bạn xuống tại đây là việc đầu tiên nên làm — nhanh hơn tải lại gói đề xuất.

Một vài lưu ý:

- Thông tin đăng nhập đám mây chỉ nằm trên thiết bị, và việc khôi phục bản sao lưu không bao giờ ghi đè chúng.
- Các bản build do bạn tự biên dịch từ mã nguồn có thể thiếu thông tin xác thực đăng nhập Google tích hợp và báo "Bản build này chưa được cấu hình thông tin xác thực đồng bộ Google"; hãy dùng WebDAV hoặc phương thức khác.
- Nếu ổ đám mây đầy, bạn sẽ thấy "Bộ nhớ đám mây đã đầy (đã đạt giới hạn)"; hãy tắt việc tải lên tệp manga / video / sách nói hoặc dọn dẹp ổ.

## Cách 3: giữ dữ liệu trên máy tính của bạn bằng Fushi Interconnect

Nếu bạn đã ghép đôi điện thoại và máy tính theo [hướng dẫn Interconnect](/faq/interconnect.vi), bạn có thể bỏ qua hoàn toàn các ổ đám mây:

- **Tự động đồng bộ**: khi mở ứng dụng, khi chuyển xuống nền và định kỳ trong lúc chạy, tiến độ đọc / xem, thống kê, mục yêu thích và bộ sưu tập được hợp nhất hai chiều; "Chia sẻ thống kê" và "Chia sẻ mục yêu thích" trong nhóm "Chia sẻ với thiết bị ghép đôi" được bật theo mặc định. Nếu một thiết bị hỏng, thiết bị còn lại vẫn có đầy đủ bản ghi.
- **Tải lên thiết bị ghép nối**: bốn công tắc — tải lên tệp sách / manga / sách nói / video — đều tắt theo mặc định; hãy chọn những mục bạn muốn sao chép từ điện thoại sang máy tính. Các dòng "Từ điển", "Cơ sở dữ liệu âm thanh cục bộ" và "Phông chữ và cài đặt phông chữ" trong cùng nhóm được chuyển thủ công: mở một dòng rồi tải lên hoặc tải xuống.
- **Dùng Interconnect làm nơi sao lưu**: chạm "Đặt làm backend sao lưu" trong cài đặt Interconnect, và việc sao lưu cùng đồng bộ trước đây đi tới ổ đám mây sẽ chuyển sang máy tính hoặc máy chủ đã ghép đôi.
- **Tệp cấu hình**: "Tải cấu hình lên máy chủ" / "Tải cấu hình từ máy chủ" chuyển nguyên một hồ sơ (cài đặt trình đọc, tra từ và tạo thẻ) sang thiết bị khác, nơi nó xuất hiện như một hồ sơ mới mà không ghi đè các hồ sơ hiện có.

Không có máy tính nào luôn bật? Hãy chạy một [máy chủ Fushi](/faq/server.vi) trên NAS làm "máy ở nhà" đó.

## Chuyển sang điện thoại hoặc máy tính mới: các bước khuyến nghị

1. **Trên thiết bị cũ**: nếu bạn dùng đồng bộ đám mây hoặc Interconnect, hãy chạy "Đồng bộ ngay" một lần, rồi "Xuất bản sao lưu" để giữ thêm một tệp.
2. **Trên thiết bị mới**: cài Fushi. Nếu định mang từ điển từ thiết bị cũ sang, hãy chưa cài [gói đề xuất](/faq/pack.vi) cho đến khi khôi phục xong rồi xem còn thiếu gì.
3. Khôi phục bằng cách bạn đang dùng:
   - Tệp sao lưu: **Nhập bản sao lưu → Ghi đè toàn bộ thư viện** (khi thiết bị mới chưa có dữ liệu);
   - Đồng bộ đám mây: chọn cùng phương thức lưu trữ, đăng nhập cùng tài khoản, chạm "Đồng bộ ngay", rồi "Tải xuống" từ điển và cơ sở dữ liệu phát âm của bạn trong "Chuyển từ điển & âm thanh cục bộ";
   - Interconnect: sau khi ghép đôi, nguồn Fushi Interconnect trong giá sách / thư viện video hiển thị những gì có trên máy tính, và tiến độ tự động hợp nhất.
4. Kiểm tra ôn tập và tạo thẻ: với [ôn tập của Fushi](/faq/srs.vi) tích hợp, thư viện ôn tập là mục "Ôn tập" trong bản sao lưu và cũng đồng bộ giữa các thiết bị qua vị trí đồng bộ hoặc Interconnect; nếu bạn chọn Anki, thẻ của bạn nằm trong Anki chứ không nằm trong bản sao lưu của Fushi — trên thiết bị mới hãy kết nối lại Anki tại **Cài đặt → Tạo thẻ** (xem [Làm thế nào để kết nối Anki?](/faq/anki.vi)), và chuyển các bộ thẻ Anki bằng chính tính năng đồng bộ của Anki (AnkiWeb hoặc máy chủ đồng bộ tự dựng).
5. Cài đặt nhà cung cấp AI nằm cục bộ trên từng thiết bị và không có trong bản sao lưu hay đồng bộ; hãy nhập lại tại **Cài đặt → AI** trên thiết bị mới.

### Chuyển từ trình đọc khác sang

- **Hoshi Reader**: **Cài đặt → Đồng bộ & Sao lưu → Sao lưu cục bộ → Nhập từ bên thứ ba**, rồi chọn bản sao lưu thư viện `.hoshi` do Hoshi Reader xuất; sách, vị trí đọc và thống kê được nhập, và nhập cùng một bản sao lưu hai lần không bị tính đôi.
- **Ứng dụng Hibiki cũ (Android)**: trên Android, nhóm này có "Nhập từ Hibiki", dùng để nhập dữ liệu do ứng dụng Hibiki cũ xuất ra.

## Câu hỏi thường gặp

- **Tệp sao lưu được lưu ở đâu?** Ở nơi bạn chọn khi xuất; Fushi không giữ bản sao nào cho bạn. Nếu một gói tạm từ lần xuất còn sót lại, nó hiện là "Kho lưu trữ sao lưu còn sót" trong **Cài đặt → Bộ nhớ**, nơi bạn có thể xóa nó.
- **Thư mục dữ liệu có thể nằm ở ổ khác không?** Có — **Cài đặt → Bộ nhớ** (vị trí dữ liệu và mức dùng đĩa). Nếu ổ chứa vị trí dữ liệu tạm thời không truy cập được, Fushi báo "Vị trí dữ liệu không phản hồi"; bạn có thể thử lại hoặc chọn "Bắt đầu với vị trí mặc định" — dữ liệu gốc của bạn không bị sửa đổi.
- **Hai thiết bị hiển thị tiến độ khác nhau**: giải quyết bằng "So sánh dữ liệu", hoặc chạm "Đồng bộ ngay" trên cả hai.
- **Sao lưu có dùng được giữa các nền tảng không?** Có. Bản sao lưu xuất trên Android nhập được trên Windows / macOS / iOS và ngược lại.
- **Nghi ngờ cơ sở dữ liệu có vấn đề (thống kê bị lỗi chữ, ngày càng chậm)?** **Kiểm tra cơ sở dữ liệu** trong nhóm "Bảo trì cơ sở dữ liệu" của **Cài đặt → Bộ nhớ** kiểm tra tính toàn vẹn, sửa các dữ liệu hỏng đã biết và nén cơ sở dữ liệu; trước đó nó ghi một bản sao lưu đầy đủ cạnh cơ sở dữ liệu và hoàn tác nếu bất kỳ bước nào thất bại. Đĩa đầy giờ được báo là thiếu dung lượng thay vì bị nhầm là cơ sở dữ liệu hỏng.
- **Sắp hết dung lượng đĩa**: **Xóa tất cả bộ nhớ đệm** trên cùng trang đó xóa chỉ bằng một lần chạm các bộ nhớ đệm có thể tạo lại hoặc tải lại; không đụng đến sách, từ điển, video, ảnh bìa, bản sao lưu, cài đặt hay dữ liệu học tập.
- **Sách trong thư viện hiện "thiếu tệp"**: từ 3.4.2, nhập lại các tệp gốc (quét nguồn thư viện, nhập thủ công hoặc nhập hàng loạt) sẽ điền chúng lại ngay tại chỗ, giữ nguyên tiến độ đọc, thống kê và bộ sưu tập.
