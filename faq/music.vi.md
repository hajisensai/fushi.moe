---
title: "Tôi có thể học tiếng Nhật qua bài hát với Fushi không? Thư viện nhạc, tra lời bài hát và lời bài hát động hoạt động thế nào?"
description: "Có. Mô-đun Âm nhạc của Fushi là trình phát lấy lời bài hát làm trung tâm. Bạn có thể thêm thư mục nhạc cục bộ, kết nối máy chủ Jellyfin / Emby / OpenSubsonic, hoặc phát thư viện trên thiết bị khác của bạn qua Fushi Interconnect. Trên trang lời bài hát, bạn có thể chạm vào từ để tra, lặp một dòng và tạo thẻ chứa chính dòng đó của bài hát. Bài hát không có lời có thể được tạo phụ đề tiếng Nhật bằng nhận dạng giọng nói ngay trên thiết bị. Phiên bản 3.4 bổ sung 18 kiểu lời bài hát động toàn màn hình, bản MV, hàng đợi phát, hiệu ứng âm thanh (EQ và hơn thế nữa) và nhập / xuất danh sách phát .m3u. Có trên Windows, macOS, Linux, Android và iOS."
category: "Phương pháp học"
order: 405
date: 2026-11-30
lang: vi
---

Có. Lời bài hát ngắn và lặp đi lặp lại, mà bạn lại nghe cùng những bài hát hết lần này đến lần khác, nên rất hợp để thu nhận từ vựng khẩu ngữ và cảm giác ngôn ngữ. Fushi có mô-đun **Âm nhạc** trên thanh dưới. Điểm khiến nó khác một trình phát thông thường là nó được **xây dựng xoay quanh lời bài hát**: mọi từ trong lời đều có thể tra, một dòng bạn đã tra có thể thành thẻ kèm đoạn nhạc của bài (trong phần ôn tập của Fushi hoặc Anki), và thời gian nghe cùng số ký tự lời bài hát được tính vào thống kê học tập của bạn.

Mô-đun Âm nhạc có trên Windows, macOS, Linux, Android và iOS. Nếu thanh dưới không có, hãy bật "Âm nhạc" trong **Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng**.

## Nhạc đến từ đâu

- **Tệp cục bộ**: trên trang Âm nhạc, dùng "Thêm thư mục nhạc" và Fushi sẽ quét toàn bộ thư mục vào thư viện. Các định dạng không mất dữ liệu như FLAC, ALAC và APE đều dùng được, cũng như bản rip CUE + một tệp. Tệp lời nằm cạnh âm thanh và lời nhúng sẵn được nhận tự động.
- **Máy chủ phương tiện**: ở mục "Nguồn nhạc" trên trang Âm nhạc, chọn "Thêm nguồn" → "Máy chủ Jellyfin / Emby / OpenSubsonic". Từ 3.4, thư viện trên máy chủ có album, mục yêu thích, lời bài hát từ máy chủ và **tải xuống ngoại tuyến** (tải về thiết bị và nghe khi không có kết nối). Về cách thiết lập máy chủ anime, xem [phát anime Jellyfin trong Fushi](/faq/jellyfin-setup.vi).
- **Thư viện trên thiết bị khác của bạn**: khi điện thoại và máy tính đã được ghép đôi bằng [Fushi Interconnect](/faq/interconnect.vi), mô-đun Âm nhạc trên điện thoại sẽ tự động có thêm một nguồn tên "Thiết bị Fushi (interconnect)". Nguồn này phát trực tiếp thư viện của máy tính, mang theo lời bài hát, MV và danh sách phát, và có thể tải bài hát về điện thoại.

## Trang lời bài hát: tra từ, lặp, tạo thẻ

Khi đang phát, chạm vào thanh đang phát để mở trang trình phát / lời bài hát:

- **Chạm vào một từ** trong lời để mở cùng cửa sổ tra từ bạn dùng cho sách và anime. Bật "Tạm dừng khi tra từ" để nhạc dừng lại trong lúc bạn tra.
- **Lặp dòng này** khi bạn nghe chưa rõ, và dùng "Thêm dòng tiếp theo vào vòng lặp" để kéo dài đoạn lặp.
- **Tạo thẻ** bằng dấu cộng trong cửa sổ tra. Câu của thẻ là dòng lời bạn đã tra, âm thanh là đoạn của dòng đó trong bài hát (có chừa một chút đệm hai bên), còn hình ảnh là ảnh bìa album.
- **Hiển thị bản dịch / Hiển thị Latin hóa / Hiển thị furigana** chỉ hoạt động khi nguồn lời có sẵn. Furigana luôn đến từ nguồn lời; Fushi không bao giờ tự tạo.
- **Tìm lời bài hát** tìm một từ trong lời của bài đang phát, và chạm vào kết quả sẽ nhảy tới dòng đó.
- **Nguồn lời**: khi không có lời cục bộ, Fushi tìm kết quả khớp chính xác trên "Lời bài hát trực tuyến (LRCLIB)" theo tên bài, nghệ sĩ, album và thời lượng. Nếu không được (bản cover, hoặc tiêu đề thực ra là tiêu đề video), hãy mở "Chọn nguồn lời bài hát" và tìm bằng tên bài hát thật. Nếu thời gian bị lệch, chỉnh bằng "Lời sớm hơn / Lời muộn hơn".

Khi bật "Tính thời gian nghe là thời gian học" trong **Cài đặt → Chung → Bộ đếm giờ học**, thời gian nghe và số ký tự lời (mỗi dòng chỉ tính một lần) sẽ vào [thống kê học tập](/faq/stats.vi) của bạn. Khi tắt, chỉ những đoạn bạn đã tra từ, tạo thẻ hoặc lặp một dòng trên trang lời mới được tính.

## Không có lời? Tạo ngay trên thiết bị

Bài hát anime, drama CD và ASMR thường không có lời ở bất cứ đâu. Bạn có thể nhờ Fushi **chép phụ đề tiếng Nhật ngay trên thiết bị** từ nhiều nơi: trang lời bài hát (có một nút khi bài hát không có lời, và cũng có trong menu nguồn), chi tiết bài hát, "Tạo phụ đề cho album này" của một album, hoặc "Tạo phụ đề cho nguồn này" của một nguồn nhạc. Kết quả trở thành nguồn "Phụ đề được tạo (ASR trên thiết bị)", và bạn có thể chuyển qua lại giữa nó và lời trực tuyến bất cứ lúc nào. Nó dùng cùng các mô hình với [tạo phụ đề video](/faq/asr-subtitles.vi) và chép lời sách nói, và không có gì được tải lên. Bài hát trên máy chủ Jellyfin / Subsonic cũng có thể được chép lời.

Nếu bạn chỉ có **lời thuần không có mốc thời gian**, hãy dùng "Tự động đồng bộ lời bài hát với âm thanh". Fushi tách giọng hát, chép lời, gán thời gian cho lời thuần từng dòng và lưu kết quả thành tệp LRC cục bộ.

## Lời bài hát động toàn màn hình (mới ở 3.4)

Nhấn "**Lời bài hát động**" trên thanh công cụ của trang lời để chuyển sang lời bài hát động toàn màn hình, với **18 kiểu**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet và nhiều kiểu khác. Chọn một kiểu trong bộ chọn, hoặc bật "Kiểu ngẫu nhiên cho mỗi bài hát". Hiệu ứng bám theo nhịp, trống và giọng hát của bài. Việc phân tích này chạy trên thiết bị của bạn: khi chưa có mô hình phân tích, nó dùng cách phân tích nhẹ, và sẽ chính xác hơn sau khi bạn tải mô hình trong **Cài đặt → Âm nhạc**. "Cường độ hiệu ứng" đi từ Êm dịu qua Bình thường đến Dữ dội, và "Chủ đề AI" có thể tạo màu cho từng bài hát (trước tiên hãy gán một nhà cung cấp AI cho tính năng này trong Cài đặt → AI).

Hai điều cần biết:

- Lời bài hát động **cần lời có đồng bộ thời gian**. Lời thuần sẽ không mở được.
- Hiệu ứng toàn màn hình **chỉ để xem**, nên không thể tra từ ở đó. Chạm, Esc hoặc phím quay lại sẽ đưa bạn về trang lời bình thường, nơi bạn tra từ.

## Bản MV

Từ 3.4, các tệp video trong thư mục nhạc được đưa vào thư viện dưới dạng **bản MV** (đánh dấu "MV" trong danh sách), vì vậy hãy chuyển những video không phải MV ra khỏi các thư mục đó trước. Trong "Video âm nhạc" ở chi tiết bài hát, bạn có thể "Tìm MV cục bộ", "Liên kết" thủ công và "Phát MV". Khi bật "Hiển thị MV phía sau lời", trang lời và lời bài hát động sẽ phát MV của bài ở nền, tắt tiếng, căn khớp với âm thanh trong thư viện.

Trong thư viện video, bạn cũng có thể dùng "Nghe (chỉ âm thanh)" cho video cục bộ. Chúng phát dưới dạng âm thanh trong trình phát nhạc, chạy nền, và được thêm vào thư viện Âm nhạc như các MV. Hãy thêm chúng vào danh sách phát để giữ một danh sách nghe.

## Hàng đợi phát, hiệu ứng âm thanh, danh sách phát

- **Hàng đợi phát**: mở từ thanh đang phát hoặc trang lời để sắp xếp lại những bài sẽ phát tiếp theo.
- **Hiệu ứng âm thanh**: bộ cân bằng (EQ), âm trầm / âm cao, cân bằng kênh, độ rộng âm thanh nổi, mono và bộ giới hạn chống méo tiếng. Khi mọi thứ ở mức không, hoặc khi tắt "Bật hiệu ứng âm thanh", không có bộ lọc nào được chèn vào và việc phát vẫn giữ nguyên bit-perfect.
- **Danh sách phát**: dùng "Danh sách phát mới". "Nhập tệp danh sách phát" chấp nhận .m3u / .m3u8, và "Xuất dạng .m3u8" đưa danh sách phát sang các trình phát khác.

## Không giống "Chế độ lời bài hát" của sách nói

Sách nói trên giá sách có một chế độ đọc gọi là "**Chế độ lời bài hát**" (là chế độ đọc riêng từ 3.4). Nó trình bày văn bản từng câu, giữ câu hiện tại ở giữa và cuộn theo giọng đọc, và bạn cũng có thể chạm vào từ để tra ở đó. Nó thuộc về [sách nói](/faq/audiobook.vi) và tách biệt với trang lời bài hát của mô-đun Âm nhạc.

## Khác biệt giữa các nền tảng

- Phát nhạc, lời bài hát, tra từ, tạo thẻ, lời bài hát động, máy chủ phương tiện và chia sẻ qua interconnect có trên cả năm nền tảng.
- **Plugin nguồn nhạc trực tuyến** (nguồn bên thứ ba cài từ tệp .fushiplug) không có trên iOS. Xem [giới hạn trên iOS](/faq/ios-limits.vi) để biết lý do.
- Tạo lời cần nhận dạng giọng nói trên thiết bị, và các nút của nó chỉ hiện trên thiết bị hỗ trợ.
