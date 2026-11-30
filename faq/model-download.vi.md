---
title: "Mô hình nhận dạng giọng nói, MOSS hoặc engine TTS cục bộ không tải được — phải làm sao?"
description: "Chạm tải lại là nó tiếp tục từ chỗ đã dừng; không có gì bị bắt đầu lại. Nguyên nhân thật nằm trong nội dung lỗi (mô hình nhận dạng giọng nói, MOSS) hoặc nhật ký cài đặt (Irodori-TTS, VOICEVOX, AivisSpeech cục bộ). Nếu lỗi nhắc đến chứng chỉ, handshake hoặc CERTIFICATE_VERIFY_FAILED, nguyên nhân thường gặp là tính năng quét HTTPS / bảo vệ web của phần mềm diệt virus hoặc đồng hồ hệ thống bị sai."
category: "Khắc phục sự cố"
order: 312
date: 2026-11-30
lang: vi
---

Một số thứ trong Fushi phải được tải về thiết bị trước khi dùng được: các [mô hình nhận dạng giọng nói](/faq/asr-subtitles.vi) cho phụ đề video và phiên âm sách nói, MOSS (mô hình phân đoạn cho phụ đề video tiếng Nhật), và các [engine TTS cục bộ có thể thiết lập chỉ trong một bước](/faq/tts-voices.vi) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Dung lượng từ vài trăm MB đến hơn 10 GB, nên việc tải bị đứt giữa chừng là sự cố phổ biến nhất.

## Thử lại trước: nó sẽ tiếp tục

- **Mô hình nhận dạng giọng nói và MOSS**: phần đã tải được giữ lại, và chạm lại **Tải mô hình** hoặc **Tải MOSS** sẽ tiếp tục từ chỗ đã dừng. Trong lúc tải, Fushi cũng tự ngắt và mở lại kết nối khi nó bị đứng hoặc chậm, rồi chạy tiếp. Trong **Cài đặt → Mô hình → Mô hình nhận dạng giọng nói**, ngôn ngữ nào chưa tải xong được đánh dấu **Tải xuống một phần**.
- **Engine TTS cục bộ**: dưới **Tải xuống và cài đặt** trên trang thiết lập có dòng “Bản tải bị gián đoạn sẽ tiếp tục từ chỗ đã dừng”; điều này cũng đúng nếu bạn đã chạm **Hủy** — lần cài đặt sau sẽ tiếp tục.

Vì vậy, với kết nối chập chờn, bạn không cần xóa gì rồi làm lại từ đầu; chạm lại vài lần thường là xong.

## Nguyên nhân thật được hiển thị ở đâu

Câu hiển thị trên màn hình không phải lúc nào cũng nói hết. Lỗi gốc nằm ở đây:

- **Mô hình nhận dạng giọng nói**: khi bạn tải trong bảng tạo phụ đề hoặc bảng Phiên âm trên thiết bị, nội dung lỗi hiện ngay dưới nút tải; khi bạn tải trong **Cài đặt → Mô hình → Mô hình nhận dạng giọng nói**, nếu thất bại sẽ bật lên “Tải xuống thất bại:” kèm theo lý do.
- **MOSS**: hiển thị màu đỏ bên dưới **Phân đoạn** trong bảng tạo phụ đề, hoặc trên trang **Cài đặt → Mô hình → Phụ đề video tiếng Nhật**.
- **Irodori-TTS, VOICEVOX, AivisSpeech cục bộ**: một thông báo màu đỏ hiện trên trang thiết lập, và lỗi gốc nằm trong **Nhật ký cài đặt** bên dưới **Tải xuống và cài đặt** trên cùng trang — nó mở một cửa sổ nhật ký mà bạn có thể chọn và sao chép, với các dòng mới nhất ở dưới cùng.
- **GPT-SoVITS cục bộ**: trang thiết lập chỉ hiện thông báo màu đỏ và không có nhật ký cài đặt. Ý nghĩa của từng thông báo được liệt kê trong [bài về các engine TTS cục bộ](/faq/tts-voices.vi).

Khi báo cho chúng tôi một sự cố tải xuống, hãy dán kèm nội dung lỗi gốc đó — dễ truy tìm hơn nhiều so với “tải xuống thất bại”.

## Lỗi nhắc đến chứng chỉ hoặc handshake

Nếu lỗi hoặc nhật ký chứa các từ như `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, chứng chỉ hoặc handshake, thì kết nối HTTPS đã thất bại khi kiểm tra chứng chỉ, trước khi có bất kỳ dữ liệu nào được truyền. Các nguyên nhân thường gặp:

- **Quét HTTPS hoặc bảo vệ web trong phần mềm diệt virus / bảo mật**: các tính năng này chặn các kết nối được mã hóa và đưa ra chứng chỉ của riêng chúng để kiểm tra nội dung; khi trình tải không chấp nhận chứng chỉ đó, handshake thất bại. Hãy tạm tắt các tùy chọn như “quét HTTPS”, “quét kết nối được mã hóa” hoặc “bảo vệ web” trong phần mềm bảo mật, hoặc thêm Fushi vào danh sách loại trừ, rồi bật lại sau khi tải xong.
- **Đồng hồ hệ thống sai**: chứng chỉ có ngày bắt đầu và ngày hết hạn, và khi ngày của máy tính lệch nhiều, một chứng chỉ hoàn toàn hợp lệ cũng bị coi là “chưa có hiệu lực” hoặc “đã hết hạn”. Hãy đặt giờ hệ thống tự động đồng bộ, kiểm tra múi giờ rồi thử lại.
- **Mạng công ty hoặc trường học**: một số mạng kiểm tra lưu lượng HTTPS, gây ra hiệu quả giống việc quét ở trên. Hãy thử mạng khác (ví dụ mạng nhà bạn hoặc điểm phát sóng từ điện thoại).

Nếu lỗi báo tệp không qua được kiểm tra (“Tệp đã tải không qua được kiểm tra và đã bị xóa. Vui lòng thử lại.”), nghĩa là tệp đã tải xong nhưng nội dung sai, cũng thường do có thứ gì đó đã sửa đổi nó trên đường truyền; hãy kiểm tra những điều tương tự. Fushi đã xóa tệp hỏng, nên chỉ cần tải lại.

## Các tình huống thường gặp khác

- **Không đủ dung lượng đĩa**: GPT-SoVITS cần trống khoảng 30 GB và Irodori-TTS khoảng 6–12 GB; dung lượng của các mô hình nhận dạng giọng nói và MOSS được hiển thị trên nút tải hoặc trong Cài đặt. Việc tải hoặc giải nén thất bại khi hết dung lượng.
- **Tệp mô hình bị hỏng**: khi không đọc được một mô hình nhận dạng giọng nói, Fushi tự động xóa nó và yêu cầu bạn tải lại.
- **Chỉ là chậm**: một mô hình vài GB đơn giản là mất thời gian; nếu thanh tiến độ vẫn đang chạy thì hãy kiên nhẫn. Đóng bảng không làm dừng việc tải, và mở lại sẽ thấy tiến độ tiếp tục.
