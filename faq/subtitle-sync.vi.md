---
title: "Phụ đề không khớp với hình (sớm hoặc trễ) — phải làm sao?"
description: "Nếu phụ đề lệch một số giây cố định từ đầu đến cuối, phụ đề và video là hai phiên bản khác nhau (BD so với WEB, có hoặc không có OP); nếu độ lệch tăng dần theo tập, tốc độ khung hình khác nhau. Trình phát của Fushi có “Đồng bộ phụ đề” với thanh trượt, căn tự động và căn theo sóng âm, được nhớ theo từng tập; menu phụ đề còn cho phép căn theo phụ đề nhúng hoặc căn lại thời gian từng dòng bằng mô hình giọng nói."
category: "Phụ đề và video cơ bản"
order: 240
date: 2026-11-30
lang: vi
---

Phụ đề ngoài không được làm riêng cho đúng tệp video của bạn, nên lệch là chuyện bình thường. Trước hết hãy xác định đó là kiểu lệch nào, rồi sửa cho phù hợp.

## Hai kiểu lệch

**Lệch cố định**: từ đầu đến cuối, phụ đề sớm hơn (hoặc trễ hơn) âm thanh đúng vài giây như nhau. Nguyên nhân là phụ đề và video là **các phiên bản khác nhau**:

- bản Blu-ray và bản TV / WEB khác nhau — bản BD có thể thêm vài giây màn hình đen, bỏ các đoạn chuyển quảng cáo, hoặc mở đầu có hay không có cảnh dẫn trước OP;
- một phiên bản đã cắt OP / ED trong khi phụ đề được làm cho bản đầy đủ.

**Lệch tăng dần**: lúc đầu đúng, hai mươi phút sau trễ hai ba giây. Đó là **tốc độ khung hình** — phụ đề được làm cho bản PAL 25 fps còn video là 23,976 fps, hoặc ngược lại; vài khung hình mỗi phút cộng dồn thành vài giây ở cuối. Độ lệch cố định không sửa được; cần kéo giãn phụ đề.

Còn một trường hợp thứ ba: **chỉ một số dòng bị lệch** — bản thân phụ đề được canh thời gian tệ, hãy tìm bản khác.

## Chỉnh trong Fushi

Cài đặt nhanh của trình phát có “Đồng bộ phụ đề”:

- **Thanh trượt / bước**: kéo, hoặc nhích theo bước ±100 ms và tương tự. Phụ đề sớm → dịch sang dương (làm trễ); trễ → âm. Cho thời điểm một câu thoại bắt đầu khớp với thời điểm phụ đề hiện ra là xong.
- **Tự động căn chỉnh phụ đề**: để Fushi tính độ lệch.
- **Căn chỉnh sóng âm** (video cục bộ): mở toàn bộ sóng âm với điểm bắt đầu của từng dòng được vẽ thành một vạch; kéo ngang và đặt các vạch lên đỉnh giọng nói. Căn bằng mắt một lần còn hơn thử đi thử lại bằng thanh trượt; trên điện thoại có thể không dựng được sóng âm — khi đó hãy dùng thanh trượt.

Độ lệch được **nhớ theo từng tập**: đổi tập hoặc mở lại vẫn giữ. Khi tạo thẻ, âm thanh và hình ảnh cũng được cắt với độ lệch đã áp dụng, nên thẻ không bao giờ lấy nhầm dòng bên cạnh.

**Bàn làm việc phụ đề** trong menu phụ đề của trình phát (là một trang toàn màn hình từ bản 3.4.0) có thêm hai công cụ căn chỉnh:

- **Căn theo phụ đề nhúng** (video cục bộ): khi video có sẵn một luồng phụ đề văn bản (kể cả tiếng Anh), thời điểm bắt đầu các dòng của nó được dùng làm chuẩn để canh thời gian phụ đề ngoài của bạn. Nếu không khớp (sai tập, bản cắt khác) thì không có gì thay đổi. Khi mục tải anime ghép phụ đề cho video có luồng nhúng, chúng đã được căn theo cách này một lần rồi.
- **Căn lại thời gian bằng mô hình giọng nói**: nhận dạng giọng nói trên thiết bị nghe tập phim và canh lại thời gian từng dòng, tạo ra một tệp phụ đề mới — sửa được cả độ lệch cố định lẫn lệch do tốc độ khung hình và lệch theo đoạn nêu dưới đây, mà không đổi một ký tự nào của văn bản hay thứ tự của nó. Bạn cần tải một mô hình giọng nói và chọn đúng ngôn ngữ nói trước, và một tập đầy đủ sẽ mất một lúc.

## Căn xong vẫn bị trôi

Vậy là do tốc độ khung hình và độ lệch cố định không cứu được. Các lựa chọn:

- thử **Căn lại thời gian bằng mô hình giọng nói** trong bàn làm việc phụ đề trước — nó canh thời gian từng dòng thay vì dựa vào một độ lệch duy nhất;
- tìm phụ đề trên [Jimaku](https://jimaku.cc) **đúng phiên bản video của bạn** — các mục thường ghi cả bản BD lẫn WEB và tên tệp cho biết là bản nào;
- hoặc tìm phiên bản video khớp với phụ đề;
- muốn tự sửa, dùng [Aegisub](https://aegisub.org/) hoặc [Subtitle Edit](https://www.nikse.dk/subtitleedit): “chuyển đổi tốc độ khung hình” hoặc “đồng bộ hai điểm” sẽ kéo giãn phụ đề đến độ dài đúng; sau đó nhập lại.

## Chọn đúng phiên bản ngay từ đầu đỡ rắc rối

Nếu phụ đề mà mục tải anime của Fushi ghép bằng “Bao gồm phụ đề” không khớp, hãy thêm một bản thủ công: xem tên bản phát hành ghi **BDRip** hay **WEB-DL** ([cách đọc tên bản phát hành](/faq/release-names.vi)) và nhập đúng phiên bản từ Jimaku.
