---
title: "Máy chủ Fushi (fushi_server) là gì và triển khai nó trên NAS hoặc máy chủ Linux như thế nào?"
description: "fushi_server là một máy chủ Fushi không có giao diện đồ họa, kèm giao diện quản trị web (WebUI), dành cho NAS, máy chủ gia đình hoặc VPS. Sau khi điện thoại và máy tính được ghép nối với nó qua Fushi Interconnect, chúng có thể phát trực tuyến anime, sách và manga của nó, tra từ trong các từ điển của nó, và giao cho nó OCR manga, nhận dạng phụ đề (ASR), tải anime và ôn tập Fushi. Có sẵn image Docker chính thức; đã bao gồm các bước triển khai trên Linux và systemd."
category: "Cài đặt và thiết lập"
order: 56
date: 2026-11-30
lang: vi
---

Cách dùng thông thường của [Fushi Interconnect](/faq/interconnect.vi) là "máy tính làm máy chủ, điện thoại làm máy khách". Vấn đề là máy tính phải luôn bật: bạn đang ở ngoài, muốn xem anime trên máy tính ở nhà thì nó đã chuyển sang chế độ ngủ. **fushi_server** được tạo ra chính cho tình huống đó — một tiến trình máy chủ Fushi không có giao diện đồ họa, chạy trên NAS, máy chủ gia đình hoặc VPS và luôn trực tuyến suốt ngày đêm.

Nó chạy **cùng** mã máy chủ liên thiết bị mà Fushi trên máy tính dùng khi đóng vai trò máy chủ, nên Fushi trên điện thoại hoặc máy tính của bạn không cần thiết lập thêm gì: chỉ cần ghép nối một lần, và trong danh sách nguồn nó trông giống hệt một máy tính đã bật dịch vụ máy chủ.

## Nó làm được gì

| Tính năng | Mô tả |
|---|---|
| **Máy chủ thư viện phương tiện** | Quét các thư mục video, sách, manga và sách nói trên máy chủ; máy khách duyệt, phát trực tuyến và đồng bộ tiến độ. Cũng có thể lưu các gói từ điển |
| **OCR manga theo từng tập** | Máy khách giao một tập manga; máy chủ thực hiện phát hiện + nhận dạng rồi gửi lại kết quả mokuro, nên điện thoại không phải tải mô hình nào |
| **Nhận dạng phụ đề (ASR)** | Chuyển một rãnh âm thanh, hoặc một video trên máy chủ, thành phụ đề SRT (kèm thời gian từng từ); xem [giọng nói thành phụ đề](/faq/asr-subtitles.vi) |
| **Tải xuống trên máy chủ** | Công cụ BitTorrent tích hợp (hoặc qBittorrent bên ngoài); anime, tiểu thuyết, manga và sách nói được lưu trên máy chủ và tự động thêm vào thư viện |
| **Đăng ký nội dung** | Các đăng ký phim đang chiếu nằm trên máy chủ và do máy chủ kiểm tra (qua các trang BT / Torznab mà bạn tự thêm — Fushi không có trang BT tích hợp), nên tập mới vẫn tiếp tục về khi điện thoại tắt |
| **OCR màn hình** | Máy khách gửi một ảnh chụp màn hình và nhận lại văn bản đã nhận dạng theo từng dòng |
| **Tra từ từ xa** | Khi có kèm công cụ từ điển, những từ máy khách không tìm thấy cục bộ có thể được tra trên máy chủ |
| **Ôn tập Fushi** | Giữ bộ sưu tập ôn tập Fushi cho các thiết bị đã ghép nối của bạn: điện thoại có thể dùng "ôn tập từ xa", và các bộ thẻ RWKV cũng được lên lịch bằng RWKV trên máy chủ. Một điểm cuối tùy chọn tương thích AnkiConnect cho phép Yomitan và các công cụ khác thêm thẻ vào thư viện ôn tập (mặc định tắt). Chọn các hồ sơ cần phục vụ trong trang ôn tập của WebUI |
| **Chuyển thẻ sang Anki** | Thẻ tạo trên điện thoại không có Anki có thể được máy chủ ghi vào Anki và đồng bộ lên máy chủ đồng bộ Anki (cần thành phần đồng bộ Anki đi kèm) |
| **WebUI** | Được làm lại bằng M3E từ bản 3.4.0. Trong trình duyệt: trạng thái, mã PIN ghép nối, thư mục thư viện, tải lên, tác vụ và tải xuống, mô hình, cài đặt, nhật ký |

Những gì nó **không** làm: không có thư viện trò chơi và không phát trực tuyến trò chơi; không phát âm thanh phát âm từ (cơ sở dữ liệu âm thanh cục bộ chỉ được lưu ở đó để các thiết bị khác tải về); không có giao diện khám phá — đăng ký được tạo từ trang khám phá của máy khách, hoặc trong WebUI bằng từ khóa tìm kiếm; và chưa có thư viện nhạc (chưa có `kind` là `music`).

## Tải xuống và yêu cầu

Các gói phát hành nằm trong kho GitHub riêng [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Số phiên bản trùng với ứng dụng Fushi, và cả ba kênh đều được phát hành tự động cùng với ứng dụng: bản chính thức được đánh dấu Latest, bản beta là bản tiền phát hành, còn bản gỡ lỗi là bản phát hành luân phiên `debug-rolling`. **Khi chuyển lên 3.4, hãy cập nhật máy chủ cùng lúc với ứng dụng** — thư viện ôn tập đã chuyển sang giao thức 4, và máy chủ cũ không còn đồng bộ được với nó.

Yêu cầu đối với máy đích:

- **Linux x86-64 với glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 trở lên). Công cụ BitTorrent tích hợp và onnxruntime (bản CPU) dùng cho OCR / ASR đã có trong gói, nên không cần cài libtorrent hay libssl.
- **ffmpeg / ffprobe**: dùng để lấy khung hình bìa video, giải mã âm thanh cho ASR và ghép lại (remux) sau khi tải. Nếu không có trong PATH, hãy đặt đường dẫn `ffmpeg:` / `ffprobe:` trong tệp cấu hình.
- **Tùy chọn** `avahi-utils`: khi có `avahi-publish`, máy chủ tự thông báo trên mạng LAN để điện thoại tự tìm thấy; nếu không có, bạn vẫn có thể ghép nối bằng cách nhập địa chỉ.

Có chạy được trên NAS của tôi không? NAS x86-64 chạy được miễn là có thể cung cấp môi trường Linux với glibc ≥ 2.35 — hoặc chính hệ điều hành đó, hoặc một máy ảo / container Debian 12 / Ubuntu 22.04+ bạn dựng trên NAS rồi giải nén gói vào. Bạn cũng có thể dùng image Docker chính thức (xem phần tiếp theo). **NAS ARM và Raspberry Pi không có gói dựng sẵn, và image Docker chỉ dành cho amd64**; hãy tự biên dịch bằng Dart SDK (≥ 3.8) bằng cách chạy `dart pub get` và `dart build cli` trong `packages/fushi_server` của cây mã nguồn (không dùng `dart compile exe` — lệnh đó không đóng gói được sqlite3).

## Triển khai bằng Docker

Mỗi bản phát hành đều đẩy lên image chính thức `ghcr.io/hajisensai/fushi-server` (chỉ linux/amd64, dựa trên Debian, kèm ffmpeg / ffprobe / 7z). Các tag theo kênh: bản chính thức `latest` (cùng `x.y.z` / `x.y` / `x`), bản beta `beta`, bản gỡ lỗi `debug`.

Trong `packages/fushi_server/docker/` của cây mã nguồn có sẵn cấu hình Compose: sao chép `.env.example` thành `.env`, điền `PUID` / `PGID`, các cổng và các thư mục cấu hình, phương tiện, đặt `FUSHI_IMAGE` thành `ghcr.io/hajisensai/fushi-server:latest`, rồi chạy `docker compose up -d`. Các điểm chính:

- Toàn bộ dữ liệu nằm trong volume `/config` (tệp cấu hình và `data/`), nên chỉ cần sao lưu đúng thư mục đó; gắn thư mục phương tiện của bạn vào `/media` và thêm thư viện trong WebUI bằng đường dẫn bên trong container (chẳng hạn `/media/anime`).
- `admin_token` của lần chạy đầu và mã PIN ghép nối được in ra trong `docker compose logs fushi-server`.
- Container không tự thông báo trên mạng LAN; để ghép nối, hãy nhập `<địa chỉ máy chủ>:38765` trong Fushi.
- Để cập nhật, hãy kéo image mới và tạo lại container; cập nhật từ xa trong ứng dụng bị từ chối khi chạy trong container. Khi phiên bản mới hơn đã nâng cấp cơ sở dữ liệu thì không thể quay lại image cũ hơn, vì vậy hãy sao lưu `/config` trước khi đổi phiên bản.

Với Unraid, Synology và TrueNAS SCALE, xem `docker/README.md` trong cây mã nguồn.

## Triển khai trên Linux

### 1. Giải nén và khởi tạo

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Chỉnh sửa tệp cấu hình

Mở `fushi_server.yaml`. Phần quan trọng là `libraries` — nơi chứa anime, sách và manga của bạn:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` là `video`, `book`, `manga` hoặc `audiobook`. Thư mục manga nhận dạng được tập `.mokuro`, tập một tệp (cbz / zip / cbr / rar / cb7; nhóm rar cần 7-Zip) và thư mục ảnh thông thường — chưa hỗ trợ PDF. Thư viện sách nói coi mỗi thư mục chứa âm thanh là một cuốn sách, có thể kèm EPUB / phụ đề.

Việc thu thập thông tin anime (bìa, tóm tắt, thông tin tập) dùng cùng các nguồn siêu dữ liệu như ứng dụng (AniDB là nguồn chính mặc định, TMDB bổ sung), nhưng máy chủ **không có khóa TMDB tích hợp của ứng dụng** — để dùng TMDB, hãy đặt `tmdb_api_key` của riêng bạn vào cấu hình. Về việc thu thập thông tin là gì, xem [thu thập thông tin anime](/faq/scraping.vi).

### 3. Khởi động và quét lần đầu

```bash
bin/fushi_server serve --scan
```

Terminal in ra cổng liên thiết bị, dấu vân tay TLS và địa chỉ WebUI. Mở `https://<địa chỉ máy chủ>:38780/` trong trình duyệt (chứng chỉ tự ký nên trình duyệt sẽ cảnh báo một lần) và đăng nhập WebUI bằng `admin_token` trong tệp cấu hình. Quên token? Chạy `fushi_server admin reset-token`.

### 4. Tự khởi động cùng hệ thống (systemd)

Tạo `/etc/systemd/system/fushi_server.service`:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Sau đó chạy `systemctl enable --now fushi_server`.

## Kết nối điện thoại và máy tính

Trong Fushi trên điện thoại hoặc máy tính: **Cài đặt → Fushi Interconnect → Bật kết nối liên thiết bị → Ghép nối & thiết bị**. Nếu máy chủ xuất hiện trên mạng LAN, hãy chạm vào nó; nếu không, thêm thủ công địa chỉ `https://<địa chỉ máy chủ>:38765`. Máy chủ không có cửa sổ bật lên nào để chạm "Cho phép", nên việc ghép nối dùng mã PIN: mã PIN 6 chữ số hiện trong terminal của máy chủ và trên trang "Ghép nối" của WebUI — nhập nó vào Fushi là xong.

Sau đó, máy khách hoạt động y hệt như với máy chủ là máy tính: các nguồn video / sách / manga có thêm nguồn Fushi Interconnect; đặt "Tải xuống trên thiết bị" trong cài đặt tải xuống thành máy chủ thì anime sẽ được tải về NAS; chọn tùy chọn "Máy chủ interconnect" làm công cụ OCR manga thì máy chủ đã ghép nối sẽ làm việc, điện thoại không phải tải gì.

Để truy cập nhà khi bạn ở ngoài: trong thẻ "Truy cập từ xa" ở trang Cài đặt của WebUI, nhập địa chỉ công khai / reverse proxy / DDNS (`public_urls`) hoặc bật đường hầm P2P (`p2p`). Các thiết bị đã ghép nối tự biết các địa chỉ này; lưu xong có hiệu lực ngay, không cần khởi động lại.

## Quản lý hằng ngày

- **WebUI**: trạng thái, ghép nối, thư mục gốc của thư viện, tải lên (chia nhỏ và có thể tiếp tục, với hạn mức cộng dồn mặc định 50 GB để không bị lạm dụng làm kho lưu trữ đám mây), tác vụ, tải xuống, đăng ký, mô hình, cài đặt và nhật ký đều ở đây. Thay đổi cổng, TLS, địa chỉ bind hoặc cài đặt torrent cần khởi động lại `serve`.
- **Dòng lệnh**: `fushi_server status` tóm tắt thư viện và các ghép nối, `fushi_server pair ls` / `pair revoke <peerId>` quản lý thiết bị đã ghép nối, còn `fushi_server models pull <language|ocr>` tải trước mô hình ASR / OCR. Để điều khiển máy chủ đang chạy, dùng `fushi_server ctl …` (ví dụ `ctl scan` để quét lại, `ctl dl` cho hàng đợi tải xuống, `ctl logs -f` để theo dõi nhật ký); các lệnh ngoại tuyến mở trực tiếp cơ sở dữ liệu bị từ chối khi `serve` đang chạy, để các lần ghi đồng thời không làm hỏng dữ liệu.
- **Sao lưu và khôi phục**: khi dịch vụ đã dừng, `fushi_server backup create -o <tệp>` ghi một tệp zip sao lưu toàn bộ máy chủ (cơ sở dữ liệu, thư viện ôn tập, cấu hình, các ghép nối và danh tính TLS; mặc định có cả sách và tệp tải xuống, `--no-documents` chỉ giữ cài đặt và trạng thái); khi đang chạy, dùng `fushi_server ctl backup create`. Để khôi phục, hãy dừng dịch vụ và chạy `fushi_server backup restore <tệp> --yes`; dữ liệu hiện tại được chuyển sang một bên chứ không bị xóa. Bản sao lưu chứa thông tin xác thực như `admin_token`, nên hãy bảo quản nó cẩn thận như một chiếc chìa khóa.
- **Tăng tốc GPU**: gói đi kèm bản CPU của onnxruntime. Với card NVIDIA, bạn có thể chuyển sang bản GPU (≥ 1.22, với CUDA 12.x + cuDNN 9), trỏ `onnxruntime_library` tới nó trong cấu hình, và sau khi khởi động lại `fushi_server models status` hiển thị `cuda`; nếu phát hiện thất bại, nó tự động quay về CPU.

## Câu hỏi thường gặp

- **Điện thoại không tìm thấy máy chủ**: thường là chưa cài avahi, hoặc bộ định tuyến bật cô lập AP / mạng khách. Chỉ cần nhập thủ công `https://<IP>:38765`.
- **TMDB luôn không dùng được**: máy chủ không có khóa tích hợp; hãy tự đặt `tmdb_api_key` trong cấu hình rồi khởi động lại.
- **Có chạy trên Windows không?** Có, có gói `windows-x64`; nhưng máy chủ gia đình chạy liên tục thường là Linux / NAS, nên trang này dùng Linux.
- **Khác gì so với Fushi trên máy tính làm máy chủ?** Các khả năng của máy chủ — thư viện phương tiện, liên thiết bị, tải xuống — là cùng một đoạn mã; máy chủ này thêm WebUI và dòng lệnh và được thiết kế để chạy liên tục, nhưng không có giao diện đồ họa, thư viện trò chơi hay phát trực tuyến trò chơi.
- Danh sách đầy đủ các tùy chọn cấu hình và lệnh có trong [README của fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) trong cây mã nguồn. Về việc di chuyển và sao lưu dữ liệu, xem [Làm thế nào để sao lưu và chuyển dữ liệu của tôi?](/faq/backup.vi)
