---
title: "Làm sao tìm phụ đề tiếng Nhật cho anime? Fushi có thể tìm và tải phụ đề không?"
description: "Có. Nhấn \"Tìm phụ đề trực tuyến\" trong menu phụ đề của trình phát, Fushi sẽ tìm cùng lúc trên Jimaku, OpenSubtitles, SubDL và thư viện phụ đề AJATT, ghép tệp với từng tập và có thể tải hàng loạt cả một mùa; phụ đề tải về được tự động căn theo track phụ đề nhúng của video, sẵn sàng để tra từ và tạo thẻ vào phần ôn tập của Fushi hoặc Anki."
category: "Video"
order: 84
date: 2026-11-30
lang: vi
---

Khi học tiếng Nhật qua anime, phụ đề là thứ đặt lên hàng đầu: chỉ khi có phụ đề tiếng Nhật bạn mới nhấn vào từ để tra và tạo thẻ từng dòng. Video gốc thường không có phụ đề tiếng Nhật nên bạn cần một phụ đề ngoài. Fushi tích hợp cả chuỗi — tìm → tải → ghép với từng tập → căn thời gian — vào trình phát, để bạn không phải tự lục tìm trên các trang web, tải về, giải nén và đổi tên tệp.

Bài này giới thiệu cách dùng, có những nguồn nào và mỗi nguồn cần gì, cũng như cách xử lý khi phụ đề tải về bị lệch thời gian. Nếu không đâu có phụ đề tiếng Nhật, phương án cuối cùng là [tạo phụ đề bằng nhận dạng giọng nói](/faq/asr-subtitles.vi).

## Thiết lập nguồn phụ đề trước

Các nguồn phụ đề được cấu hình ở một nơi duy nhất: **Cài đặt → Dịch vụ trực tuyến → Nguồn phụ đề**. Có bốn nguồn:

| Nguồn | Phù hợp với | Cần gì |
|---|---|---|
| **Jimaku** | Phụ đề tiếng Nhật cho anime và phim người đóng của Nhật — lựa chọn đầu tiên cho người học | Một khóa API miễn phí: đăng ký hoặc đăng nhập Jimaku, tạo khóa ở trang tài khoản (jimaku.cc/account) rồi dán vào |
| **OpenSubtitles** | Phụ đề đa ngôn ngữ cho phim lẻ và phim bộ | Ứng dụng đã tích hợp sẵn khóa API nên dùng được ngay; tùy chọn đăng nhập tài khoản của bạn để dùng hạn mức tải cá nhân, hoặc nhập khóa riêng; bạn có thể liệt kê các ngôn ngữ muốn dùng dưới dạng mã cách nhau bằng dấu phẩy, ví dụ `ja,en` |
| **SubDL** | Phụ đề tiếng Anh và đa ngôn ngữ cho phim lẻ và phim bộ, ghép theo id IMDb / TMDB | Một khóa API miễn phí (subdl.com/panel/api); tải xuống dùng hạn mức hằng ngày ẩn danh theo IP |
| **AJATT** | Thư viện phụ đề tiếng Nhật miễn phí (bản sao của kitsunekko) | Không cần gì — bật sẵn theo mặc định; tệp phụ đề được tải từ GitHub |

Mỗi nguồn có công tắc riêng; khi tắt thì sẽ không được tìm dù bạn đã điền khóa. Ngoài ra, trong **Cài đặt → Video → Phụ đề → Lấy và căn chỉnh** có mục "**Ngôn ngữ tìm phụ đề**": mặc định theo ngôn ngữ của chính video (track âm thanh / siêu dữ liệu đã quét); chọn một ngôn ngữ để luôn ưu tiên nó — hãy đặt là tiếng Nhật nếu bạn đang học tiếng Nhật, kết quả tiếng Nhật sẽ được xếp lên đầu.

Thông tin xác thực API không bao giờ được xuất cùng bản sao lưu; nếu bạn dùng [Fushi Interconnect](/faq/interconnect.vi), chúng có thể được đồng bộ sang các thiết bị đã ghép đôi để bạn không phải nhập lại trên thiết bị kia.

## Tìm phụ đề cho một tập trong trình phát

1. Mở tập phim, vào menu **phụ đề** của trình phát, nhấn **Tìm phụ đề trực tuyến** để mở trang tìm phụ đề toàn màn hình, rồi chọn phạm vi **Tập này**.
2. Tên series và tập được điền sẵn từ tiêu đề và siêu dữ liệu đã quét; sửa lại nếu cần: nhập tên tác phẩm vào **Tên series** (thử tiếng Nhật, tiếng Anh hoặc romaji) và để trống **Tập (tùy chọn)** để liệt kê mọi tập.
3. Jimaku trước tiên xác nhận **Bộ truyện** trên AniList để các mùa khác nhau cùng tên không bị lẫn; khi không xác nhận được, nó cảnh báo rằng kết quả được tìm trực tiếp theo tiêu đề và có thể gồm các mùa khác của series.
4. Nhấn **Tìm phụ đề**, chọn một mục nguồn bên dưới, rồi chọn một tệp trong kết quả để tải. Kết quả có thể lọc theo **Ngôn ngữ** và loại, và bạn có thể nhập từ khóa vào **Lọc kết quả (vd WEBRip, BD)** để lọc theo phiên bản.
5. Tải xong, phụ đề được gắn vào tập và được chọn; phụ đề ngoài hiện trong danh sách track phụ đề, và bạn có thể nhấn vào từ để tra.

Mẹo: các trang phụ đề thường có cả bản timing **BD** và **WEB** cho cùng một bộ phim; chọn bản khớp với phiên bản video của bạn sẽ bớt gần hết công căn chỉnh ([cách đọc tên bản phát hành](/faq/release-names.vi)). **Gói cả mùa** do các nhóm fansub phát hành cũng dùng được: Fushi trích tập này ra khỏi gói theo số tập. Gói ZIP được giải nén trực tiếp; gói RAR / 7z hiện chưa giải nén được — hãy tải từ trang web, giải nén thủ công rồi gắn tệp bằng **Nhập tệp phụ đề…**.

## Tải hàng loạt cả một mùa cùng lúc

Khi xem trọn một bộ, không cần tìm từng tập. Ở trang tìm phụ đề, chuyển phạm vi sang **Toàn bộ bộ sưu tập** (menu chuột phải của một bộ sưu tập trong thư viện và trang chi tiết bộ sưu tập cũng có mục **Tải phụ đề cho bộ sưu tập**):

- Gắn series và chọn một nguồn phụ đề; Fushi ghép từng tập với một tệp phụ đề theo số tập trong tên tệp, và tự động tách phụ đề của gói cả mùa;
- Nhấn **Tải tất cả** để tải và gắn cho từng tập; xong sẽ báo đã lấy được bao nhiêu;
- **Cài đặt phụ đề của bộ sưu tập** cho phép đặt **Ngôn ngữ phụ đề mặc định** chỉ cho tác phẩm này (để trống = theo ngôn ngữ của chính video) và **Phiên bản ưu tiên** — tải hàng loạt sẽ chọn phiên bản đó trước để cả mùa dùng chung một timing, thay vì tập này BD, tập sau WEB.

## Không muốn tìm thủ công: phụ đề tự động

Có hai đường tự động, cả hai chỉ hoạt động sau khi đã cấu hình nguồn phụ đề:

- **Phụ đề kèm theo khi tải anime**: khi bạn [tải anime](/faq/anime-download.vi) bằng Fushi và chọn kèm phụ đề, phụ đề tiếng Nhật sẽ được khớp từ Jimaku sau khi tải xong và ghép từng tập.
- **Tự động tải phụ đề sau khi quét**: khi bật "Tự động tải phụ đề sau khi quét" trong **Cài đặt → Video → Phụ đề → Lấy và căn chỉnh**, những video vẫn chưa có phụ đề sau khi [quét](/faq/scraping.vi) sẽ tự động nhận một phụ đề từ các nguồn phụ đề trực tuyến bạn đã cấu hình. Nó **không bao giờ ghi đè phụ đề đã có**.

## Phụ đề tải về bị lệch: căn theo track nhúng

Phụ đề ngoài không được làm riêng cho đúng tệp video của bạn, nên việc sớm hoặc muộn vài giây là thường gặp. Nhiều video có sẵn một track phụ đề văn bản (kể cả tiếng Anh hay tiếng Trung) mà thời điểm bắt đầu từng dòng khớp chính xác với video này, và Fushi dùng nó làm chuẩn:

- **Tự động**: **Tự động căn phụ đề đã tải** trong **Lấy và căn chỉnh** (bật sẵn theo mặc định) căn phụ đề đã tải theo track phụ đề của chính video — chỉ thay đổi khi bằng chứng đủ mạnh, nếu không thì giữ nguyên phụ đề;
- **Thủ công**: trong khi phát, mở **Bàn làm việc phụ đề** từ menu phụ đề và nhấn **Căn theo phụ đề nhúng** trong phần công cụ. Nếu khớp, một phụ đề mới đã căn sẽ được lưu (bản gốc không bị đụng tới); khi kết quả chưa chắc chắn, một hộp thoại hiện độ lệch đề xuất và để bạn quyết định; nếu không khớp (sai tập, bản cắt khác) nó sẽ báo và để nguyên mọi thứ;
- Nếu phụ đề này đã được tự động căn lúc tải, chính nút đó sẽ có **Khôi phục bản gốc**, khôi phục timing ban đầu thành một phụ đề mới.

Nếu video không có track phụ đề văn bản để làm chuẩn, hãy dùng thanh trượt đồng bộ, **Tự động căn chỉnh phụ đề**, **Căn chỉnh sóng âm** hoặc **Căn lại thời gian bằng mô hình giọng nói** để sửa từng dòng — xem [phụ đề không khớp với hình](/faq/subtitle-sync.vi).

## Các tình huống thường gặp

- **Tìm kiếm báo chưa cấu hình nguồn phụ đề nào, hoặc mọi nguồn phụ đề trực tuyến đều đang tắt**: vào **Cài đặt → Dịch vụ trực tuyến → Nguồn phụ đề** và bật ít nhất một nguồn. Chỉ để thử, AJATT và OpenSubtitles không cần điền gì.
- **Một nguồn "từ chối khóa API"**: khóa sai hoặc đã hết hạn; hãy tạo khóa mới ở dịch vụ đó và dán lại.
- **"Không tìm thấy phụ đề cho tập N"**: xóa trường tập để xem mọi kết quả — một số tệp phụ đề không có số tập và Fushi sẽ báo có các tệp chưa gắn nhãn mà bạn có thể thử; hoặc thử cách viết tiêu đề khác (gốc tiếng Nhật / tiếng Anh) hoặc nguồn khác.
- **Kết quả thuộc mùa khác**: chọn đúng mùa trong trường series, hoặc thêm mùa vào tên series.
- **Muốn có tiếng Trung / tiếng Anh bên cạnh để tham chiếu**: tải một bản làm phụ đề phụ — xem [dùng phụ đề phụ (song ngữ) làm cầu nối](/faq/secondary-subtitle.vi).
- **Bạn đã có sẵn tệp phụ đề trong máy**: phụ đề ngoài cùng thư mục và cùng tên sẽ được tự động nhận; với tệp khác tên hãy dùng **Nhập tệp phụ đề…** trong menu phụ đề. Về sự khác nhau giữa các định dạng phụ đề, xem [định dạng phụ đề](/faq/subtitle-formats.vi).
- **Phụ đề tiếng Trung in cứng trong hình che mất phụ đề tiếng Nhật**: bật "Mặt nạ phụ đề" trong nhóm "Phụ đề cứng" của **Cài đặt → Video → Phụ đề** và đặt cách định vị là **Thông minh**; nó dùng OCR ngay trên thiết bị để chỉ che chữ in cứng khi trên màn hình có chữ.

Nếu bạn chưa có Fushi, hãy tải từ [trang tải xuống](/vi/download).
