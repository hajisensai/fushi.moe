---
title: "Nên dùng giọng nào để đọc to? Cài các engine TTS chạy trên thiết bị như GPT-SoVITS, Irodori-TTS và VOICEVOX thế nào?"
description: "Tính năng đọc to sách, manga có lồng tiếng và phát âm dự phòng cho thẻ của Fushi dùng chung một danh sách “Giọng đọc to”: giọng hệ thống (cả năm nền tảng, hoạt động ngoại tuyến), các dịch vụ trực tuyến của Microsoft và Google, và các dịch vụ bên ngoài chạy trên máy tính hoặc mạng LAN của bạn. Trên máy tính, Fushi còn có thể thiết lập chỉ trong một bước GPT-SoVITS cục bộ (chỉ Windows, gói khoảng 11 GB), Irodori-TTS (Windows / Mac Apple silicon / Linux, môi trường 2–6 GB cộng mô hình khoảng 3,5 GB), VOICEVOX (khoảng 1,8 GB) và AivisSpeech (khoảng 200–330 MB)."
category: "Giá sách"
order: 60.5
date: 2026-11-30
lang: vi
---

Khi bạn có sách nhưng không có sách nói do người đọc, Fushi có thể đọc sách cho bạn bằng tổng hợp giọng nói (TTS): trong trình đọc, chạm **Nghe** → **Đọc to từ đây**. Câu hiện tại được tô sáng và các trang chạy theo, và cũng như sách nói thu sẵn, bạn có thể chạm vào từ để tra và tạo thẻ. Các “giọng” đọc to là một danh sách dùng chung cho toàn ứng dụng, và cùng những giọng đó được dùng cho **Tạo sách nói**, [manga có lồng tiếng](/faq/voiced-manga.vi), và [phát âm dự phòng cho thẻ](/faq/word-audio.vi) khi một từ không có âm thanh thu sẵn.

Bạn quản lý danh sách này tại **Cài đặt → Mô hình → Tổng hợp giọng nói (TTS) → Giọng đọc to** (mục **Giọng đọc to** trong menu **Nghe** của trình đọc mở cùng trang này). Chạm **Thêm giọng** rồi chọn một loại trong “Chọn dịch vụ giọng nói”; sau khi tạo giọng, chạm **Phát thử** trên trang chỉnh sửa của nó, và khi ưng ý thì chạm **Dùng để đọc to**.

## Ba loại giọng

| Loại | Là gì | Phù hợp khi |
|---|---|---|
| **Giọng hệ thống** | Giọng tích hợp trong thiết bị, hoạt động ngoại tuyến. Có trên cả năm nền tảng; bạn có những giọng nào và chất lượng ra sao tùy vào các giọng được cài trong hệ thống | Bắt đầu ngay mà không cần cài gì |
| **Dịch vụ trực tuyến** | **Microsoft Edge**, **Microsoft Translator** và **Google Dịch** không cần khóa; **Microsoft Azure** và **Google Cloud** cần khóa của riêng bạn. Cần có kết nối, và văn bản đang đọc được gửi tới dịch vụ đó | Muốn giọng tự nhiên hơn giọng hệ thống trên điện thoại |
| **Dịch vụ bên ngoài** | Một dịch vụ giọng nói chạy trên máy tính này hoặc mạng LAN của bạn; chỉ cần nhập địa chỉ của nó | Bạn đã tự chạy dịch vụ giọng nói, hoặc muốn nhân bản một giọng cụ thể |

Sau khi tạo giọng dịch vụ bên ngoài, hãy chọn đó là dịch vụ nào ở mục **Dịch vụ** trên trang chỉnh sửa. Fushi tích hợp sẵn:

- **GPT-SoVITS** (địa chỉ mặc định `http://127.0.0.1:9880`), **Irodori studio**, **Irodori-TTS (máy chủ chính thức)** (mặc định `:8088`);
- Các engine tương thích VOICEVOX: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (các engine tương thích khác dùng được bằng cách đổi địa chỉ);
- **Unsloth Studio**: một Unsloth Studio cục bộ với mô hình chuyển văn bản thành giọng nói và các giọng nhân bản đã lưu của bạn (mặc định `http://127.0.0.1:8888`);
- **API giọng nói tương thích OpenAI**: máy chủ cục bộ hoặc tự lưu trữ có `/v1/audio/speech`, như VPTTS (mặc định `http://127.0.0.1:8000`);
- **API HTTP tùy chỉnh**: bất kỳ TTS tự lưu trữ nào mà các mục trên không phù hợp (các bản fork GPT-SoVITS và tương tự), với các placeholder `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: phần mềm trả phí, chỉ trên máy tính. Fushi không thể tải giúp bạn: hãy mua và cài từ trang chính thức, rồi chạm **Tìm VOICEPEAK đã cài**, hoặc tự chọn voicepeak.exe.

## Thiết lập engine cục bộ trên máy tính chỉ trong một bước

Nếu bạn không muốn tự dựng dịch vụ, Fushi có thể cài bốn engine cục bộ trên máy tính chỉ trong một bước: nó tải từ nguồn chính thức, giải nén và cấu hình mọi thứ, không cần dòng lệnh. Sau khi cài, engine tự khởi động khi đọc to và dừng khi Fushi thoát. Có hai cách vào:

- Ở đầu “Chọn dịch vụ giọng nói” (hộp thoại mà **Thêm giọng** mở ra) bạn sẽ thấy “Thiết lập GPT-SoVITS trên máy tính này”, “Thiết lập Irodori-TTS trên máy tính này”, “Thiết lập VOICEVOX trên máy tính này” và “Thiết lập AivisSpeech trên máy tính này” (những mục máy tính này không chạy được sẽ không xuất hiện);
- **Cài đặt → Mô hình → Tổng hợp giọng nói (TTS)** cũng có các dòng **GPT-SoVITS cục bộ** và **Irodori-TTS cục bộ**, cho biết đã cài chưa và dịch vụ có đang chạy không.

Android và iOS không có các mục này. Trên điện thoại, hãy dùng giọng hệ thống, dịch vụ trực tuyến, hoặc một dịch vụ bạn tự chạy trên máy khác trong mạng LAN.

| Engine | Nền tảng | Tải xuống và dung lượng | Phần cứng |
|---|---|---|---|
| **GPT-SoVITS cục bộ** | Chỉ Windows | Gói chính thức khoảng 11 GB, khoảng 19 GB sau khi giải nén; cần trống khoảng 30 GB, bản tải được xóa sau khi giải nén | Card đồ họa NVIDIA; nếu không có thì chạy trên CPU, chậm hơn nhiều |
| **Irodori-TTS cục bộ** | Windows 64 bit, Mac Apple silicon, Linux 64 bit | Python và PyTorch riêng (2–6 GB) cộng mô hình v4.1 (khoảng 3,5 GB); cần trống khoảng 6–12 GB | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, chỉ Linux), Apple silicon (Metal) hoặc CPU |
| **VOICEVOX cục bộ** | Windows 64 bit, Mac Apple silicon, Linux (x64 / ARM64) | Engine chính thức 0.26.0, khoảng 1,8 GB; bản NVIDIA khoảng 3,3 GB | Chạy trên CPU; DirectML (mọi card đồ họa) trên Windows, card đồ họa NVIDIA (CUDA) trên Windows và Linux x64 |
| **AivisSpeech cục bộ** | Windows 64 bit, Mac Apple silicon, Linux (x64 / ARM64) | Engine chính thức 1.2.0, khoảng 200–330 MB tùy nền tảng; lần khởi động đầu tiên còn tải mô hình giọng mặc định | CPU |

Mỗi engine có đặc điểm riêng:

- **GPT-SoVITS**: sau khi cài, chỉ cần một mẫu giọng 3–10 giây là nó đọc được bằng giọng đó. Trang thiết lập phát hiện **Card đồ họa** của bạn và chọn **Phiên bản gói** phù hợp (**Tiêu chuẩn** hoặc **RTX 50 series**); ở **Nguồn tải** bạn có thể chuyển giữa **Hugging Face (chính thức)** và **ModelScope (máy chủ phản chiếu ở Trung Quốc đại lục)**. Nếu bạn đã tự tải và giải nén gói, chạm **Dùng gói đã giải nén** rồi chọn thư mục đó (phải chứa runtime và api_v2.py) để bỏ qua bước tải.
- **Irodori-TTS**: tải lên một đoạn ghi âm sạch của một người nói (từ vài giây đến hai phút) và nó đọc bằng giọng đó, hoặc mô tả một giọng bằng lời; nếu không tải lên, giọng tích hợp “none” cũng đọc được. **Backend tính toán** mặc định là CUDA khi phát hiện card NVIDIA và là CPU nếu không (trên Mac hiển thị là Apple silicon (Metal)). Có ba lựa chọn **Mô hình**: **v4.1 Small (chất lượng tốt nhất)**, **v4.1 Small MF (nhanh hơn vài lần, phù hợp CPU)** và **v4 Large (gói giọng và sản xuất ngoại tuyến; khoảng 13 GB, cần GPU có nhiều VRAM)**. **Nguồn tải** có thể là **Hugging Face (chính thức)** hoặc **hf-mirror.com (máy chủ phản chiếu ở Trung Quốc đại lục)**.
- **VOICEVOX**: các giọng nhân vật tiếng Nhật miễn phí; sau khi thiết lập, chọn nhân vật và phong cách rồi phát thử. Mỗi nhân vật có điều khoản sử dụng riêng, và khi công bố âm thanh đã tạo bạn phải ghi nguồn là “VOICEVOX:tên nhân vật”.
- **AivisSpeech**: cũng là các giọng tiếng Nhật miễn phí; mỗi mô hình giọng có giấy phép riêng, hãy kiểm tra trước khi công bố âm thanh đã tạo.

Sau khi cài, chạm **Tạo giọng với dịch vụ này** trên trang thiết lập và một giọng trỏ tới dịch vụ cục bộ sẽ xuất hiện trong các giọng đọc to của bạn. Lần khởi động đầu tiên cần nạp mô hình và có thể mất một hai phút. Để gỡ một engine, chạm **Xóa GPT-SoVITS cục bộ** trên trang thiết lập của nó (các engine khác là “Xóa Irodori-TTS cục bộ” v.v.): nó dừng dịch vụ và xóa toàn bộ thư mục cài đặt. Nếu bạn đã trỏ GPT-SoVITS tới một gói tự giải nén, **Ngừng dùng gói này** chỉ khiến Fushi quên gói đó và không xóa tệp nào.

## Nhật ký cài đặt nằm ở đâu

Nút trên trang thiết lập là **Tải xuống và cài đặt**. Bạn có thể **Hủy** một lượt tải, và chạm **Tải xuống và cài đặt** lại sau khi bị gián đoạn sẽ tiếp tục từ chỗ đã dừng.

- **Irodori-TTS / VOICEVOX / AivisSpeech cục bộ**: ngay dưới **Tải xuống và cài đặt** có một dòng **Nhật ký cài đặt**. Nó mở một cửa sổ nhật ký mà bạn có thể chọn và sao chép, với đầu ra mới nhất ở dưới cùng. Khi cài đặt thất bại, một thông báo màu đỏ xuất hiện trên trang và nội dung lỗi thực sự nằm trong nhật ký cài đặt.
- **GPT-SoVITS cục bộ**: trang thiết lập của nó không có nhật ký cài đặt; khi thất bại chỉ hiện thông báo màu đỏ (xem bảng bên dưới).
- Nếu dịch vụ không khởi động sau khi cài (“Dịch vụ đã dừng trong lúc khởi động. Hãy xem nhật ký.” hoặc “Dịch vụ không sẵn sàng kịp thời. Hãy xem nhật ký.”), hãy xem **Nhật ký dịch vụ** trên trang đã cài; cả bốn engine đều có.

## Các thông báo cài đặt thất bại nghĩa là gì

| Thông báo | Ý nghĩa và cách xử lý |
|---|---|
| Tải xuống thất bại. Hãy kiểm tra mạng hoặc đổi nguồn tải rồi thử lại; quá trình sẽ tiếp tục từ chỗ đã dừng. | Mất kết nối, hết thời gian chờ hoặc không thiết lập được kết nối HTTPS đều dẫn tới thông báo này. Thử lại sẽ tải tiếp; GPT-SoVITS và Irodori-TTS còn có thể chuyển sang **Nguồn tải** khác. VOICEVOX và AivisSpeech chỉ tải từ các bản phát hành GitHub chính thức nên không có nguồn nào để chuyển. |
| Tệp đã tải không qua được kiểm tra và đã bị xóa. Vui lòng thử lại. | Tệp đã tải xong nhưng checksum không khớp (bị hỏng hoặc bị sửa đổi trên đường truyền). Tệp đã bị xóa; chỉ cần tải lại. |
| Không ghi được vào vị trí cài đặt | Thư mục cài đặt không ghi được hoặc đang được sử dụng; hãy chọn **Vị trí cài đặt** khác. |
| Giải nén thất bại. Hãy đảm bảo ổ đĩa còn đủ dung lượng trống. | Thường là không đủ dung lượng; hãy giải phóng đúng mức bảng ở trên nêu rồi thử lại. |
| Phiên bản Windows này không giải nén được tệp 7z… | GPT-SoVITS giải nén bằng công cụ có sẵn trong Windows, và các bản cũ không có: hãy cập nhật Windows, hoặc tự giải nén gói rồi chọn **Dùng gói đã giải nén**. |
| Không tìm thấy công cụ giải nén gói… | VOICEVOX / AivisSpeech: trên Linux hãy cài unzip (VOICEVOX) hoặc p7zip (AivisSpeech); trên Windows, hãy cập nhật hệ thống. |
| Thiết lập môi trường Python thất bại. Hãy xem nhật ký cài đặt và thử lại. | Irodori-TTS gặp lỗi khi cài Python và PyTorch riêng của nó; nguyên nhân nằm trong **Nhật ký cài đặt**. |
| Máy tính này không được hỗ trợ / Không có gói chính thức cho nền tảng này | Hệ điều hành hoặc kiến trúc của máy tính này không có trong bảng ở trên (ví dụ Windows trên ARM). |

Nếu việc tải cứ thất bại và lỗi nhắc đến chứng chỉ hoặc handshake, hãy xem [mô hình hoặc engine TTS cục bộ không tải được](/faq/model-download.vi).

## Nên chọn cái nào

- **Chỉ cần nghe ngay**: giọng hệ thống hoặc **Microsoft Edge**, không phải thiết lập gì;
- **Giọng nhân vật tiếng Nhật trên máy tính cấu hình khiêm tốn**: VOICEVOX hoặc AivisSpeech — bản tải nhỏ, chạy trên CPU;
- **Đọc bằng một giọng cụ thể**: GPT-SoVITS (Windows + card NVIDIA) hoặc Irodori-TTS — chỉ cần một mẫu giọng là nhân bản được;
- **Sản xuất cả một cuốn sách hoặc một tập manga ngoại tuyến với chất lượng tốt nhất**: v4 Large của Irodori-TTS cùng các gói giọng, nhưng cần GPU rời có nhiều VRAM, và một tập đầy đủ có thể mất hàng giờ.

Fushi không kèm giọng nhân vật nào; mọi giọng đều đến từ engine do bạn tự thiết lập hoặc kết nối. Nếu bạn chưa có Fushi, hãy tải từ [trang tải xuống](/vi/download).
