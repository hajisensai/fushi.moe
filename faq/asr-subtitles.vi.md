---
title: "Anime / video của tôi không có phụ đề tiếng Nhật — nhận dạng giọng nói có thể tạo chúng không?"
description: "Có. Trong trình phát của Fushi, menu phụ đề → “Bàn làm việc phụ đề” → “Tạo phụ đề” chạy một mô hình giọng nói ngay trên thiết bị cho cả tập phim và tạo ra phụ đề văn bản mà bạn có thể chạm để tra từ và tạo thẻ Anki. Không có gì được tải lên; lần chạy đầu tiên sẽ tải một mô hình (khoảng 625 MB cho mô hình video tiếng Nhật), và nó hoạt động trên cả năm nền tảng — không chỉ với video cục bộ mà cả luồng trực tuyến, video web, DVD / Blu-ray và tệp ngoài thư viện."
category: "Video"
order: 83
date: 2026-11-30
lang: vi
---

Sự kết hợp lý tưởng để học tiếng Nhật qua anime là “video gốc + phụ đề tiếng Nhật”: phụ đề mà bạn có thể chạm để tra từ và biến thành thẻ kèm âm thanh và hình ảnh gốc của câu thoại. Nhưng rất nhiều video không có phụ đề tiếng Nhật ở bất kỳ đâu — các bộ cũ ít người biết, phim truyền hình, chương trình tạp kỹ, phỏng vấn lưu từ YouTube, bài giảng do chính bạn ghi lại. Cách Fushi giải quyết là để thiết bị tự “nghe”: một mô hình nhận dạng giọng nói (ASR) trên thiết bị biến toàn bộ lời thoại của tập thành một phụ đề văn bản có mốc thời gian, rồi bạn dùng nó như bất kỳ phụ đề ngoài nào.

Câu trả lời ngắn: **được, chạy hoàn toàn trên thiết bị của bạn và không có âm thanh nào được tải lên**; cái giá là phải tải mô hình lần đầu, chờ một chút cho mỗi tập, và độ chính xác thấp hơn phụ đề do con người làm. Nếu đã có phụ đề sẵn, [hãy tìm nó trước](/faq/subtitle-download.vi) — nhanh hơn và chính xác hơn; chỉ phiên âm khi không có gì để tìm.

## Tạo phụ đề từ trình phát

1. Mở video, vào menu **phụ đề** của trình phát (nhóm các track phụ đề) và chạm **Bàn làm việc phụ đề**. Từ bản 3.4.0, đây là trang toàn màn hình trên cả năm nền tảng: một bên là tài liệu tham chiếu (khung hình hiện tại, bảng từng dòng của toàn bộ phụ đề, phụ đề ngôn ngữ khác tại cùng thời điểm), bên kia là các công cụ.
2. Trong phần công cụ, chạm **Tạo phụ đề** (phụ đề phụ của nó cho biết dùng nhận dạng giọng nói để tạo phụ đề phục vụ tra từ và tạo thẻ, có hiệu đính bằng AI tùy chọn và lưu cạnh video).
3. Trong bảng tạo phụ đề vừa mở:
   - **Ngôn ngữ giọng nói**: ngôn ngữ được nói trong video — với anime là tiếng Nhật. Chọn sai ngôn ngữ sẽ ra văn bản vô nghĩa và là nguyên nhân thất bại phổ biến nhất;
   - **Mô hình**: mỗi ngôn ngữ có một mô hình mặc định; danh sách thả xuống cho biết đó là “Chuyên biệt — chính xác nhất cho ngôn ngữ này” hay đa ngôn ngữ, phù hợp điện thoại hay máy tính để bàn, và dung lượng tải về;
   - **Tăng tốc**: mặc định là “Tự động (GPU nếu có)”, hoặc “Chỉ CPU”.
4. Nếu chưa tải mô hình, chạm **Tải mô hình**, rồi **Bắt đầu phiên âm**. Bảng hiển thị tiến độ, thời gian đã trôi qua, thời gian còn lại ước tính và tốc độ so với thời gian thực.
5. Khi xong, phụ đề được gắn vào và chọn làm phụ đề ngoài, một mục mới xuất hiện trong danh sách track phụ đề. Chạm vào một từ trên phụ đề để tra, chạm dấu cộng để [tạo thẻ](/faq/first-card.vi).

Bạn có thể **Tạm dừng** giữa chừng; tiến độ được lưu tại các điểm kiểm tra, và **Tiếp tục phiên âm** về sau sẽ chạy tiếp từ chỗ đã dừng thay vì bắt đầu lại. Phụ đề đã tạo được lưu theo từng tập, nên lần sau mở vẫn còn.

Bảng này còn có **Hiệu đính bằng AI** tùy chọn: trước hết nó lập bảng thuật ngữ các tên riêng của tác phẩm, rồi sửa các từ nghe sai và thêm dấu câu, giữ nguyên số dòng và thời gian. Nó gửi văn bản đã nhận dạng tới nhà cung cấp bạn đã gán cho “Hiệu đính phụ đề” trong “Cài đặt › AI”, và giải thích những gì được gửi khi bạn bật lần đầu; để tắt thì không có gì được tải lên.

Video nào dùng được: mọi tệp video cục bộ; từ bản 3.4.0 còn có luồng trực tuyến, video đang phát trong trang web, đĩa DVD / Blu-ray và tệp không nằm trong thư viện — Fushi lấy toàn bộ âm thanh của tập và phiên âm cục bộ. Khi bạn xem video từ thiết bị khác qua [Fushi Interconnect](/faq/interconnect.vi), máy chủ đó cắt toàn bộ track âm thanh của tập rồi gửi sang, và việc phiên âm chạy cục bộ.

## Các công cụ khác trong bàn làm việc phụ đề

- **Tách tiếng Nhật từ phụ đề song ngữ**: nếu bạn chỉ có phụ đề song ngữ Trung–Nhật, nó lưu riêng các dòng tiếng Nhật thành một phụ đề mới và chuyển sang đó, không động đến bản gốc;
- **Căn lại thời gian bằng mô hình giọng nói**: căn thời gian từng dòng theo âm thanh của nó, xem “Căn lại thời gian” bên dưới;
- **Căn theo phụ đề nhúng**: căn một phụ đề ngoài theo track phụ đề văn bản có sẵn trong video.

Nếu phụ đề tiếng Trung cứng trong hình gây vướng, “Mặt nạ phụ đề” trong nhóm “Phụ đề cứng” của **Cài đặt → Video → Phụ đề** có thể che chúng; với chế độ định vị **Thông minh**, nó dùng OCR trên thiết bị để tìm chữ cứng và chỉ che khi có chữ trên màn hình, còn phụ đề của chính Fushi vẫn hiển thị phía trên mặt nạ.

## Mô hình nặng bao nhiêu và nằm ở đâu

Mô hình được chia theo ngôn ngữ; bạn chỉ tải những cái mình dùng:

- **Tiếng Nhật** cho video dùng NVIDIA Parakeet TDT-CTC 0.6B ja, một mô hình chuyên biệt cho tiếng Nhật: với anime và âm thanh trộn lẫn nhạc và hiệu ứng, tỷ lệ lỗi cách đọc của nó chỉ bằng khoảng một nửa so với ReazonSpeech. Điện thoại và máy tính không có GPU dùng được sẽ chạy bản lượng tử hóa int8, khoảng 625 MB; trên Windows có GPU với ít nhất 4 GB bộ nhớ video thì dùng bản fp32, khoảng 2,5 GB. k2-v2 của ReazonSpeech (khoảng 160 MB ở dạng int8) là mô hình tiếng Nhật cho giọng nói sạch như sách nói.
- **Tiếng Anh, tiếng Quan Thoại, tiếng Quảng Đông, tiếng Hàn, tiếng Nga, tiếng Việt và tiếng Thái** mỗi thứ có một mô hình chuyên biệt.
- **Tiếng Đức, Tây Ban Nha, Pháp, Ý, Hà Lan, Bồ Đào Nha, Thổ Nhĩ Kỳ, Indonesia và Ả Rập** dùng chung một mô hình đa ngôn ngữ (Omnilingual, cỡ 1 GB) — phủ rộng nhưng kém chính xác hơn từng ngôn ngữ so với mô hình chuyên biệt; bảng đánh dấu nó là “Lớn — tốt nhất trên GPU máy tính”.

Các mô hình đã tải được quản lý tại **Cài đặt → Mô hình → Mô hình nhận dạng giọng nói**: mỗi ngôn ngữ cho biết đã tải chưa và chiếm bao nhiêu dung lượng, cần bao nhiêu, hoặc đã tải một phần. Hãy xóa những cái không dùng để giải phóng dung lượng; lần sau phiên âm ngôn ngữ đó bạn sẽ được nhắc tải lại. Nếu tệp mô hình bị hỏng và không đọc được, Fushi tự động xóa nó và yêu cầu bạn tải lại.

Nếu bạn thích mày mò với mô hình, bảng còn có **Thêm mô hình cục bộ…**: chọn một thư mục chứa bản xuất sherpa-onnx (bộ ba encoder / decoder / joiner, hoặc một mô hình CTC đơn, cộng tokens.txt). Các tệp ở nguyên chỗ cũ và không bị sao chép.

## Một tập mất bao lâu

Tùy thiết bị và cách tăng tốc. Đại khái:

- **Windows có GPU rời**: Tự động chạy mô hình fp32 trên GPU (DirectML), là tổ hợp nhanh nhất. Bảng hiển thị “Đang chạy trên …” để bạn thấy đang dùng GPU hay CPU, và báo khi GPU không có sẵn nên đã chuyển sang CPU;
- **macOS / Windows không có GPU / Linux**: Tự động dùng int8 trên CPU, đủ nhanh. macOS còn có tùy chọn tăng tốc **CoreML (FP32)**, nhưng khi thử nghiệm nó không nhất thiết nhanh hơn CPU với mô hình tiếng Nhật nên không phải mặc định;
- **Android / iOS**: mô hình tiếng Nhật nhẹ cũng chạy được trên điện thoại, nhưng chậm hơn rõ rệt, tốn pin và nóng hơn — hãy cắm sạc và để nó chạy. Mô hình đa ngôn ngữ lớn được đánh dấu “Lớn — chạy được trên điện thoại nhưng chậm”.

Con số “tốc độ ×N” trên bảng là tốc độ hiện tại so với độ dài âm thanh; nhìn một cái là biết bạn phải chờ bao lâu.

Trên iOS 26 / macOS 26, danh sách mô hình còn có **Giọng nói hệ thống (Apple)**: nó dùng mô hình giọng nói của chính hệ thống thay vì tải mô hình của Fushi, dù lần đầu dùng một ngôn ngữ hệ thống vẫn tải tài nguyên ngôn ngữ của nó (do hệ thống lưu giữ và dùng chung giữa các ứng dụng). Công cụ này không thể tạm dừng giữa tệp; dừng sẽ bỏ tiến độ của tệp hiện tại.

## Độ chính xác ra sao và khi nào kém đi

Nhận dạng giọng nói không phải phiên âm của con người — hãy điều chỉnh kỳ vọng:

- Các cảnh có **lời thoại rõ và nhạc nhỏ** (anime đời thường, phim truyền hình, phỏng vấn, nội dung kiểu podcast) cho kết quả chính xác; từ vựng hằng ngày về cơ bản đúng và quá đủ để tra từ và tạo thẻ;
- Các cảnh có **nhạc lớn và hiệu ứng âm thanh** (chiến đấu, OP / ED, bài hát chèn) dễ bỏ sót câu hoặc sai chữ;
- **Nói chồng lên nhau, la hét, phương ngữ và lầm bầm** cũng làm kết quả kém đi;
- Tên người, danh từ riêng và từ tự chế thường bị viết thành một từ đồng âm — dù sao bạn cũng không tra được những từ đó nên ít ảnh hưởng;
- Đừng kỳ vọng nhiều với các bài hát.

Mẹo thực tế:

- **Chọn đúng ngôn ngữ** — sai ngôn ngữ là lý do thường gặp của “ra toàn chữ vô nghĩa”;
- Với Blu-ray / phim có nhiều track âm thanh, hãy chuyển trình phát sang track tiếng Nhật trước; Fushi phiên âm track âm thanh đang được chọn;
- Trước khi tạo thẻ, kiểm tra dòng đó có khớp với những gì bạn nghe không; nếu có chữ sai, hãy sửa trong trình chỉnh sửa thẻ trước khi lưu thay vì học thuộc lỗi nhận dạng;
- Các dòng trong phụ đề được tạo bị cắt theo quãng nghỉ của lời nói, nên độ dài khác với phụ đề do người làm — điều này bình thường.

## MOSS trong “Phụ đề video tiếng Nhật” làm gì?

Trước khi mô hình giọng nói phiên âm một tập, âm thanh phải được cắt thành các đoạn ngắn. Bước này gọi là **phân đoạn**. Bạn chọn cách thực hiện tại **Cài đặt → Mô hình → Phụ đề video tiếng Nhật**, và bảng tạo phụ đề cũng có lựa chọn **Phân đoạn** tương tự:

- **Cửa sổ trượt**: cắt âm thanh thành các cửa sổ cố định 15 giây. Chạy được trên mọi thiết bị, nhưng chỗ cắt không quan tâm ai đang nói và câu kết thúc ở đâu;
- **MOSS**: một mô hình riêng, MOSS-Transcribe-Diarize (chạy qua audio.cpp), nghe trước cả tập rồi chia thành các câu có gắn nhãn người nói; sau đó mô hình video tiếng Nhật Parakeet phiên âm từng câu. Văn bản mà chính MOSS nghe được được giữ lại như bản nháp thứ hai để AI hiệu đính đối chiếu khi bật;
- **Tự động** (mặc định): dùng MOSS khi máy tính này chạy được nó và tệp MOSS đã được tải, nếu không thì dùng cửa sổ trượt, và bảng sẽ cho biết vì sao không dùng MOSS (ví dụ “MOSS không khả dụng: chưa tải mô hình MOSS”). Nếu bạn chọn **MOSS** một cách rõ ràng mà nó không chạy được, việc tạo sẽ dừng với lỗi thay vì âm thầm chuyển sang cách khác.

MOSS không chỉ dành cho tiếng Nhật: nó phân đoạn cả hai lựa chọn trong **Ngôn ngữ** của bảng tạo phụ đề, **Tiếng Nhật** và **Tiếng Quan thoại**. Với tiếng Quan thoại, các câu MOSS cắt ra được mô hình X-ASR zipformer phiên âm thay cho Parakeet.

Vì sao đáng dùng: trong thử nghiệm trên 12 tập anime, chuyển từ cửa sổ trượt sang phân đoạn MOSS là mức cải thiện độ chính xác lớn nhất trong một bước (tỷ lệ lỗi cách đọc trước khi AI hiệu đính giảm từ khoảng 14% xuống khoảng 11%), và các dòng ngắt đúng chỗ hội thoại ngắt.

Thiết bị nào dùng được:

- **Windows có card đồ họa NVIDIA**: dòng RTX 20 trở lên với driver R580 trở lên; Tự động chạy nó trên CUDA;
- **Linux (x64)**: khi phát hiện GPU, Tự động chạy nó trên Vulkan;
- Trên Windows có card AMD hoặc Intel, bạn có thể tự chọn Vulkan trong **Backend MOSS** (chưa kiểm thử), hoặc CPU;
- **macOS, Android và iOS** không có MOSS và luôn dùng cửa sổ trượt. Khi việc tạo chạy trên máy chủ đã ghép đôi (bảng ghi “Chạy trên …”), việc có dùng MOSS hay không phụ thuộc vào card đồ họa của máy chủ đó.

MOSS là bản tải riêng, không đi kèm mô hình nhận dạng giọng nói: chạm **Tải MOSS** tại **Cài đặt → Mô hình → Phụ đề video tiếng Nhật**, hoặc tại **Phân đoạn** trong bảng tạo phụ đề. Trên Windows với CUDA nặng khoảng 2 GB gồm cả runtime CUDA; với Vulkan hoặc CPU khoảng 1,2 GB. Nếu không dùng nữa, **Xóa tệp MOSS** sẽ giải phóng dung lượng.

## Đã có phụ đề nhưng chỉ lệch thời gian? Dùng “Căn lại thời gian”

Nếu bạn có phụ đề tiếng Nhật mà thời gian không khớp với phiên bản video này (bản cắt BD so với WEB, hoặc chênh lệch tốc độ khung hình càng lúc càng lệch), bạn không cần phiên âm lại từ đầu. **Căn lại thời gian bằng mô hình giọng nói** trong bàn làm việc phụ đề sẽ nghe tập phim và dùng kết quả nhận dạng làm tham chiếu để chỉnh thời gian từng dòng — **không đổi dù chỉ một ký tự của văn bản hay thứ tự của nó** — rồi lưu kết quả thành một phụ đề mới, để nguyên tệp gốc. Nếu chỉ khớp được vài dòng, nó sẽ nhắc bạn kiểm tra ngôn ngữ giọng nói và xem phụ đề này có thuộc tập này không. Thêm cách chỉnh thời gian: [phụ đề không khớp với hình](/faq/subtitle-sync.vi).

## Sách nói dùng cùng một cơ chế phiên âm

Cùng cơ chế phiên âm trên thiết bị này cũng vận hành sách nói: khi nhập một sách nói, bạn có thể tạo phụ đề trên thiết bị, sau đó được căn với văn bản để tô sáng từng dòng — xem [sách nói hoạt động thế nào](/faq/audiobook.vi).

Nếu bạn chưa có Fushi, hãy tải từ [trang tải xuống](/vi/download); phiên âm trên thiết bị hoạt động trên Android, iOS, Windows, macOS (Apple Silicon) và Linux.
