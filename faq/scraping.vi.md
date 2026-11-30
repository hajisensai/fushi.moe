---
title: "Scraping là gì và scraping của Fushi hoạt động thế nào?"
description: "Scraping = từ tên tệp suy ra nó thuộc phim nào, rồi lấy áp phích, tóm tắt, điểm đánh giá và danh sách tập từ một cơ sở dữ liệu trực tuyến. Nguồn video đặt ở chế độ \"Theo bộ phim\" sẽ tự động scraping — mặc định lấy AniDB làm nguồn chính (theo cách làm của Shoko) và TMDB bổ sung, hoặc bạn có thể chọn MAL / TMDB làm nguồn chính — còn mọi thứ chưa chắc chắn sẽ chờ trong \"Chờ xác nhận\" để bạn chọn; sách, manga và game cũng có thể lấy bìa và thông tin chi tiết từ Bangumi, MangaBaka, VNDB, DLsite và các nguồn khác."
category: "Video"
order: 85
date: 2026-11-30
lang: vi
---

## Scraping là gì

Bạn có một tệp trên ổ đĩa tên là

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Với máy tính, đó chỉ là một chuỗi ký tự. **Scraping** là: trước hết nhận ra từ tên tệp rằng đây là *Frieren: Beyond Journey's End*, tập 1, rồi lấy **áp phích, tóm tắt, điểm đánh giá, danh sách mùa và tập, ngày phát sóng** của bộ phim từ một cơ sở dữ liệu trực tuyến và lưu cục bộ. Sau đó thư viện video của bạn không còn là một đống tên tệp mà trở thành một bức tường bìa, và mở một bộ phim ra là thấy tiêu đề cùng ảnh thu nhỏ của từng tập.

Thuật ngữ này đến từ các phần mềm thư viện media như Jellyfin / Plex / Kodi ("scraper" là công cụ cào thông tin từ trang web); các cơ sở dữ liệu là những trang như [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) và [VNDB](https://vndb.org/).

## Fushi scraping những gì

| Loại | Nguồn dữ liệu | Bạn nhận được |
|---|---|---|
| **Video** (anime, phim bộ, phim lẻ) | Mặc định ưu tiên AniDB (tiêu đề cùng nhận diện bằng mã băm tệp tùy chọn), TMDB bổ sung áp phích và tóm tắt; có thể đặt MAL hoặc TMDB làm nguồn chính | áp phích, tóm tắt, điểm đánh giá, danh sách mùa / tập, thông tin phát sóng |
| **Sách, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (cần application ID của riêng bạn) | bìa (manga có bìa theo từng tập) |
| **Game** (galgame) | VNDB, Bangumi, DLsite | bìa, tóm tắt, ngày phát hành và hơn thế nữa |

Scraping quan trọng nhất với video; phần còn lại của bài chủ yếu nói về video.

## Video: mặc định tự động

Khi nhập một thư mục cục bộ, có hai cách tổ chức:

- **Theo bộ phim** (mặc định): nhận diện bộ phim và tập từ tên tệp, rồi ghép dữ liệu của bộ phim — **đây là bước scraping**.
- **Theo thư mục**: mỗi thư mục con cấp cao nhất là một bộ sưu tập, chỉ để sắp xếp. Dùng cho các thư mục chia theo độ khó, khóa học hoặc chủ đề.

Với "Theo bộ phim", Fushi bắt đầu scraping ngay khi quét xong (tùy chọn "Quét sau khi duyệt" của nguồn và tùy chọn chung tự động lấy chi tiết mục đều bật mặc định); video từ các lượt tải anime cũng được scraping trước khi vào thư viện (`tải xuống → sắp xếp → phụ đề → scraping → thư viện`). Còn một bước nữa: **Tự động tải phụ đề sau khi quét** sẽ lấy phụ đề từ các nguồn trực tuyến bạn đã cấu hình cho những video chưa có phụ đề.

Scraping hoạt động theo **độ tin cậy**: chỉ khi có **đúng một kết quả khớp chính xác** với tiêu đề đã phân tích thì mới tự động áp dụng; nếu có nhiều ứng viên trùng tên, hoặc không khớp ở cả hai phía, Fushi sẽ không đoán — mục đó được chuyển sang **Chờ xác nhận** để bạn quyết định. Thư viện video hiển thị một biểu ngữ "N bộ phim chưa được xác nhận danh tính" cùng nút "Đi xác nhận".

## Chờ xác nhận: tự chọn bộ phim

Bảng **Tác vụ nền** trên trang nguồn video có ba tab: **Tác vụ hiện tại / Chờ xác nhận / Tác vụ gần đây**. Trong "Chờ xác nhận", hãy mở một bộ phim:

- **Theo tên**: kết quả kèm bìa và năm; chọn một kết quả để gán;
- **Theo ID**: chọn MAL, phim TMDB hoặc phim bộ TMDB, nhập ID, hoặc đơn giản là dán URL trang chính thức của tác phẩm.

Bộ phim bị scraping sai cũng sửa được: menu bộ sưu tập → **Quét lại chi tiết và bìa** → chọn mục đúng. Việc gán thủ công được bảo vệ — các lần chạy tự động sau này sẽ không thay đổi; bìa do chính bạn đặt (ảnh cục bộ bạn chọn, áp phích đi kèm thư mục) cũng không bao giờ bị ghi đè.

Nếu một tập rơi nhầm mùa / tập, hãy dùng **Ghim vào mùa/tập…** trong menu của tập đó; ghim được giữ nguyên ở mọi lần scraping sau. Nhiều mùa bị trộn vào một bộ sưu tập? Menu bộ sưu tập có **Tách theo phần**.

## Đặt tên tệp để được nhận diện

Bộ phân tích tên tệp của Fushi theo hướng của Jellyfin / anitomy: loại bỏ thẻ nhóm fansub, chất lượng và codec, đồng thời hiểu `S01E01`, `第2季`, `2nd Season`, `Season 2`. Một cách bố trí đáng tin cậy:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Vài quy tắc kinh nghiệm:

- **mỗi bộ phim một thư mục**; số mùa có thể chỉ nằm ở thư mục con (`Season 2` / `S02` / `第2季`);
- **thêm số 0 đứng đầu cho số tập** (`01`, không phải `1`) — `Show 2.mkv` là mùa 2 hay tập 2 thì chỉ có thể đoán mò, tuy nhiên với một loạt như `Show 1 … Show 12` trong cùng thư mục, Fushi tự suy ra số tập bằng cách so sánh các tệp cạnh nhau;
- **dùng tên gốc hoặc tên tiếng Anh chính thức** thay vì biệt danh bạn tự đặt;
- nếu tên tệp không phân tích được mà bạn không muốn đổi tên, hãy dùng **Quy tắc nhận dạng** (bên dưới) hoặc bật nhận diện tệp qua AniDB.

## Cài đặt nâng cao

Nguồn chính, từ nhận dạng và ngôn ngữ metadata nằm ở **Cài đặt → Video → Thư viện**; tài khoản AniDB và khóa API TMDB nằm ở **Cài đặt → Dịch vụ trực tuyến → Thu thập siêu dữ liệu**; mỗi nguồn còn có **Cài đặt quét nguồn** riêng:

- **Nguồn siêu dữ liệu chính**: mặc định là AniDB (nhận diện bằng mã băm + XML anime), mùa và tập được sắp xếp theo kiểu AniDB và TMDB luôn bổ sung; có thể chọn MAL (qua Jikan) hoặc TMDB thay thế. Khi nguồn chính không có đúng một kết quả khớp hoặc không khả dụng, một nguồn khác sẽ tự động bổ sung. Đổi nguồn chính không nhận diện lại các tác phẩm đã được nhận diện. Ngôn ngữ metadata (tóm tắt, ngôn ngữ áp phích TMDB) có thể đặt riêng cho từng nguồn.
- **Quy tắc nhận dạng**: viết lại tên tệp trước khi nhận diện, mỗi dòng một quy tắc — chặn là một regex thuần; thay thế `A => B`; dịch tập `trước <> sau >> EP+1` (ví dụ đưa mùa hai đánh số từ 13 về lại 1).
- **Nhận diện tệp qua AniDB ED2K**: xác định bộ phim và tập từ mã băm của tệp trên AniDB — dù tên tệp lộn xộn đến đâu cũng được. Công tắc này bật mặc định, nhưng chỉ chạy khi bạn đã điền tên người dùng, mật khẩu AniDB và **UDP API key của AniDB** (tự đặt trong hồ sơ AniDB → Settings → Account). Chỉ gửi kích thước tệp và mã băm, đăng nhập UDP được mã hóa đầu cuối, và bản thân khóa không bao giờ rời khỏi thiết bị của bạn. "Kiểm tra đăng nhập AniDB" sẽ kiểm tra thiết lập.
- **Khóa API TMDB**: đã có sẵn một khóa; chỉ nhập khóa của bạn nếu scraping bị lỗi hoặc bạn muốn hạn mức riêng.
- **Chính sách ghi NFO và ảnh**: dữ liệu đã lấy có thể được ghi thành tệp `.nfo` và `poster.jpg` cạnh video — Jellyfin / Kodi đọc cùng định dạng này. Mặc định "Chỉ ghi khi còn thiếu"; tệp của bên thứ ba và tệp bạn đã chỉnh sửa được bảo vệ, không bao giờ bị ghi đè.
- **Trường bị khóa**: khóa tiêu đề, bìa và các trường khác trong chi tiết tác phẩm để lần scraping lại giữ nguyên giá trị của bạn.
- **Xóa tất cả bản ghi quét**: xóa chi tiết, các liên kết gán và NFO / bìa do Fushi tạo; tệp video, tiến độ xem và phụ đề vẫn được giữ.

## Sách, manga, game

- **Sách / manga**: **Tìm bìa trực tuyến** trong hộp thoại chỉnh sửa: chọn nguồn và tìm theo tiêu đề / tác giả (openBD cần ISBN), rồi "Sử dụng" kết quả đúng; với manga, MangaBaka còn cung cấp bìa theo từng tập.
- **Game**: **Lấy siêu dữ liệu** trong menu thẻ sẽ tìm trên VNDB / Bangumi / DLsite theo tên hiện tại ngay khi mở; ô tìm kiếm cũng nhận ID của nguồn (như mã RJ của DLsite) để chốt đúng mục, và game có tên thư mục chứa mã RJ sẽ được lấy thẳng theo mã đó. Các ứng viên hiển thị kèm bìa, và "Sử dụng" ghi bìa cùng tóm tắt cùng lúc.
- **Trình sắp xếp thư viện** (từ 3.4.0): "Sắp xếp toàn bộ thư viện ngay" bổ sung metadata và bìa còn thiếu, dọn dẹp bộ sưu tập và liên kết cùng một tác phẩm giữa các loại media, gom các kết quả khớp chưa chắc chắn vào một danh sách chờ duy nhất. Một số bước dùng nhà cung cấp bạn đã chỉ định trong "Cài đặt › AI" và gửi cho nó tiêu đề, tác giả, năm và các thông tin tương tự; không có AI thì chỉ chạy các bước không dùng AI.
- **Quét tất cả** trong menu thư viện chạy hàng loạt: video được chấm điểm theo tiêu đề, năm, v.v.; sách và game cần một kết quả khớp tiêu đề duy nhất, chính xác mới tự động áp dụng; phần còn lại chuyển sang chờ xác nhận.

## Với kết nối liên thiết bị

Khi điện thoại xem video từ xa trên máy chủ PC, dữ liệu đã scraping của máy chủ là bản chuẩn và tự động đồng bộ sang điện thoại; với bộ phim chưa được scraping, điện thoại có thể chọn **Quét thông tin trên máy chủ** hoặc **Quét cục bộ rồi ghi ngược lên máy chủ**. Xem [Kết nối liên thiết bị Fushi](/faq/interconnect.vi).

## Các tình huống thường gặp

- **Nhận nhầm phim**: chọn thủ công trong chờ xác nhận / quét lại; với tên tệp cứ liên tục lỗi, hãy thêm quy tắc nhận dạng.
- **Một phim bị tách thành nhiều**: thường do cách ghi mùa / tập trong tên tệp không nhất quán (chỗ này `S02E01`, chỗ kia `- 13`) — hãy thống nhất chúng hoặc dùng quy tắc dịch tập; ghim từng tập riêng lẻ bằng "Ghim vào mùa/tập…".
- **Áp phích sai ngôn ngữ**: đổi "Ngôn ngữ siêu dữ liệu" của nguồn.
- **Tìm kiếm lỗi / bị giới hạn tốc độ**: AniDB và MAL (qua Jikan) đều giới hạn tốc độ, và AniDB tạm khóa các máy khách yêu cầu quá dày, nên scraping hàng loạt hơi chậm là bình thường; nếu hiện chưa kết nối được, hãy thử lại sau một lúc.
- **Scraping và "đồng bộ Bangumi"**: scraping kéo dữ liệu về; đồng bộ Bangumi đẩy tiến độ xem / đọc của bạn lên tài khoản Bangumi.
