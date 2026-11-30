---
title: "Đã cài Fushi — làm sao tạo thẻ khi xem anime? Từ hướng dẫn bắt đầu đến chiếc thẻ đầu tiên"
description: "Làm theo trình hướng dẫn bắt đầu để cài từ điển (gói khuyến nghị) và chọn cách ôn tập (mặc định là ôn tập tích hợp của Fushi, hoặc Anki nếu bạn thích). Nhập hoặc tải anime vào thư viện video, chạm vào từ trong phụ đề để tra, rồi chạm dấu cộng cạnh phần giải nghĩa để tạo thẻ có câu, ảnh chụp màn hình và âm thanh gốc. Quy trình giống nhau trên Windows, macOS, Linux, Android và iOS."
category: "Ôn tập và tạo thẻ"
order: 58
date: 2026-11-30
lang: vi
---

Nhiều người bị kẹt ở cùng một chỗ sau khi tải Fushi: đã cài xong, nhưng từ điển, ôn tập và anime khớp với nhau thế nào? Bài này dẫn bạn đi từ con số không đến chiếc thẻ đầu tiên, lấy tiếng Nhật làm ví dụ.

## Bước 0: hoàn tất trình hướng dẫn bắt đầu

Trình hướng dẫn tự mở ở lần chạy đầu tiên và thiết lập lần lượt một số thứ:

1. **Bạn muốn dùng Fushi để làm gì** — bỏ chọn các mô-đun bạn không dùng; chúng sẽ biến mất khỏi thanh điều hướng. Học bằng anime? Chỉ cần Video và Ôn tập; bạn có thể đổi bất cứ lúc nào.
2. **Gói khuyến nghị** — từ điển từ vựng, trọng âm cao độ và tần suất tiếng Nhật, cùng thư viện phát âm tiếng Nhật / tiếng Anh cục bộ, khoảng 9,5 GB. Hãy cài nếu bạn học tiếng Nhật, đỡ phải chọn từng từ điển một.
3. **Cách bạn ôn tập** — thẻ sau khi tạo sẽ đi đâu:
   - **Ôn tập Fushi** (khuyến nghị, lựa chọn đầu tiên): hệ thống lặp lại ngắt quãng tích hợp sẵn. Không cần Anki, không cần thiết lập; thẻ đi thẳng vào tab «Ôn tập» và mặc định được xếp lịch bằng RWKV. Xem [Ôn tập Fushi là gì?](/faq/srs.vi).
   - **Nếu bạn muốn tiếp tục dùng Anki**: chạm «Dùng Anki thay thế…» để sang bước «Thiết lập Anki». Trên máy tính, cài Anki cùng tiện ích [AnkiConnect](https://ankiweb.net/shared/info/2055492159) và để Anki luôn mở; Android dùng AnkiDroid, iOS dùng AnkiMobile. Khi đã kết nối, «Tạo bộ thẻ Lapis» sẽ thiết lập bộ thẻ chỉ với một lần chạm; xem [Làm sao kết nối Fushi với Anki?](/faq/anki.vi).

Sau này bạn có thể đổi ở mục «Đích tạo thẻ» trong **Cài đặt → Tạo thẻ**. Đóng hướng dẫn giữa chừng và muốn làm lại? Vào **Cài đặt → Chung → Hướng dẫn bắt đầu**.

## Bước 1: đưa anime vào Fushi

Có ba cách:

- **Tệp cục bộ**: đã có tệp video và phụ đề? Chỉ cần nhập chúng vào thư viện video (dùng được trên cả năm nền tảng).
- **Máy chủ phương tiện**: nếu bạn chạy Jellyfin / Emby / Plex ở nhà, hãy kết nối và phát từ đó; xem [máy chủ phương tiện](/faq/media-servers.vi).
- **Tải trong ứng dụng** (Windows, macOS, Linux, Android): trước hết hãy thêm trang BT hoặc trình lập chỉ mục Torznab của riêng bạn trong **Cài đặt → Dịch vụ trực tuyến → Trình lập chỉ mục tài nguyên** (Fushi không kèm sẵn trang BT nào); sau đó tìm tác phẩm trong **Duyệt → Khám phá**, chạm «Tìm tài nguyên» và tải trọn cả một mùa; phim tự được thêm vào thư viện và xem được ngay khi đang tải; đăng ký theo dõi thì tập mới sẽ tự về. libtorrent được tích hợp sẵn, không cần ứng dụng tải riêng; xem [Xem trực tuyến hay tải anime?](/faq/anime-download.vi). Nếu đã thiết lập AI, bạn cũng có thể chỉ cần nói tên phim với [tải bằng AI](/faq/ai-download.vi).

## Bước 2: xem và chạm vào mọi từ bạn chưa biết

Trong lúc phát, phụ đề có thể chạm được. Chạm vào một từ, mục từ điển sẽ hiện ra; trong phần giải nghĩa có từ bạn cũng chưa biết? Cứ chạm tiếp — các lần tra có thể lồng nhau. Đóng cửa sổ bật lên rồi xem tiếp — giai đoạn này không cần ghi chú, và bỏ qua những gì không hiểu cũng không sao. Học bằng cách đắm mình chỉ hiệu quả khi bạn xem thứ mình thật sự thích.

## Bước 3: đáng nhớ chứ? Chạm dấu cộng

Cạnh phần giải nghĩa có một dấu cộng. Chạm một lần là thẻ được tạo, mang theo nơi nó ra đời:

- **câu**: dòng thoại mà từ đó xuất hiện;
- **hình ảnh**: ảnh chụp màn hình hoặc đoạn video của dòng thoại;
- **âm thanh**: chính dòng thoại đó, cùng cách phát âm của từ.

Với ôn tập Fushi, thẻ vào bộ thẻ mặc định (loại ghi chú «Fushi Card»); nếu bạn đã chuyển sang Anki, thẻ dùng loại ghi chú Lapis và vào Anki bạn đã kết nối ở bước 0. Khi ôn tập sau này, bạn không thấy một từ đơn lẻ mà thấy cảnh phim nơi bạn đã gặp nó.

## Từ nào đáng tạo thẻ?

Một quy tắc đại khái nhưng hữu ích: **chỉ có một từ chưa biết trong câu.** Câu bạn hoàn toàn không hiểu thì làm thẻ cũng không nhớ được — bỏ qua; câu chỉ lệch đúng một từ là thẻ tốt nhất, vì ngữ cảnh đã giải thích gần hết.

Càng ít càng tốt. Mười mấy thẻ mới mỗi ngày trong khi vẫn tiếp tục xem còn hơn một trăm thẻ trong một ngày rồi ngày hôm sau không muốn ôn nữa; xem [Mỗi ngày bao nhiêu thẻ mới?](/faq/cards-per-day.vi).

## Tiếp theo

- Vì sao thẻ mang theo câu, hình ảnh và âm thanh: [Sentence mining là gì?](/faq/sentence-mining.vi)
- Việc ôn tập được xếp lịch thế nào và nên dùng mức ghi nhớ mục tiêu nào: [Ôn tập Fushi là gì?](/faq/srs.vi), [Xếp lịch bằng RWKV tốt hơn ở điểm nào?](/faq/rwkv.vi)
- Nếu dùng Anki, từng trường của thẻ chứa gì và cách đổi kiểu dáng thẻ: [mẫu Lapis](/faq/lapis-template.vi)
- Lộ trình đắm mình đầy đủ (vì sao nên đắm mình, kana, Kaishi 1.5k): [hướng dẫn đắm mình](/vi/immersion)
