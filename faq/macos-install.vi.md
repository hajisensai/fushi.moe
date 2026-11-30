---
title: "Cài Fushi trên macOS như thế nào? Có chạy được trên Mac Intel không?"
description: "Fushi cho macOS chỉ hỗ trợ Apple Silicon (dòng M) và cần macOS 13.4 trở lên; Mac Intel không còn được hỗ trợ. Giải nén bản tải về, kéo vào Applications và nếu Gatekeeper chặn lần mở đầu tiên thì bấm “Vẫn mở” trong Quyền riêng tư & Bảo mật. Sau đó ứng dụng tự cập nhật, còn xem anime, đọc sách, tra từ, tạo thẻ và ôn tập đều dùng giống các nền tảng khác."
category: "Cài đặt và thiết lập"
order: 41.3
date: 2026-11-30
lang: vi
---

Hãy kiểm tra chip của bạn trước: Fushi cho macOS **chỉ hỗ trợ Apple Silicon** (M1 / M2 / M3 / M4 và các chip dòng M khác) — **Mac Intel không còn được hỗ trợ**. Cần **macOS 13.4 trở lên**.

Không chắc mình dùng Mac nào? Mở menu Apple ở góc trên bên trái → “Giới thiệu về máy Mac này”. Nếu dòng “Chip” ghi Apple M… thì đó là Apple Silicon; nếu ghi “Bộ xử lý Intel …” thì đó là Mac Intel.

## Tôi còn cài được trên Mac Intel không?

Từ tháng 10/2026, bản thân ứng dụng macOS và mọi thành phần gốc đi kèm (kết nối P2P giữa các thiết bị, bộ máy BitTorrent tích hợp, đồng bộ Anki, ffmpeg bản rút gọn, môi trường chạy tiện ích mở rộng Mihon, v.v.) chỉ được biên dịch cho arm64, và quy trình phát hành có bước kiểm tra để bảo đảm không có kiến trúc nào khác lọt vào ứng dụng. Các bản phát hành trước là gói universal chứa cả mã Intel lẫn Apple Silicon; nhánh đó đã dừng. Phiên bản mới không mở được trên Mac Intel, và các script build sẽ thoát với lỗi trên máy Intel, nên tự build cũng không được.

Cách thay thế cho người dùng Mac Intel là chọn một thiết bị khác làm thiết bị chính: điện thoại và máy tính bảng ([Android](/faq/android-install.vi) hoặc [iOS](/faq/ios-limits.vi)) đều dùng được. Với thư viện lớn, hãy để nó trên một máy tính Windows hoặc trong [máy chủ Fushi](/faq/server.vi) trên NAS, rồi dùng [Fushi Interconnect](/faq/interconnect.vi) để duyệt, phát trực tuyến và đồng bộ tiến độ từ điện thoại hoặc máy tính bảng. Lưu ý tiện ích trình duyệt của Fushi hoạt động cùng ứng dụng Fushi trên máy tính đang chạy trên cùng một máy (việc tra từ dùng từ điển của ứng dụng), nên trên Mac Intel nó cũng không giúp được; xem [Làm sao để tra từ trong trình duyệt?](/faq/browser-lookup.vi)

## Các bước cài đặt

1. Trên [trang tải xuống](/vi/download), chọn “Ổn định” hoặc “Gỡ lỗi” (xem [Bản ổn định, beta và gỡ lỗi khác nhau thế nào](/faq/channels.vi)) rồi bấm “Tải xuống” ở hàng macOS. Hàng đó ghi “Chỉ Apple Silicon (dòng M)”; bạn nhận được một tệp `.zip`, và SHA-256 của nó được kiểm tra khi tải xong.
2. Nhấp đúp vào tệp zip để giải nén `fushi.app`. **Kéo nó vào thư mục Applications** trước khi mở, thay vì chạy từ Downloads — bản cập nhật trong ứng dụng sẽ thay thế ứng dụng ở bất cứ đâu nó nằm, và Applications là nơi đơn giản nhất cho việc đó.
3. Lần mở đầu tiên sẽ hiện trình hướng dẫn làm quen: chọn ngôn ngữ và giao diện, chọn tính năng, cài gói khuyến nghị và chọn “Cách ôn tập”. Mặc định là **Ôn tập Fushi**: không cần cài thêm gì, và các thẻ bạn tạo đi thẳng vào phần ôn tập; xem [Tôi có thể ôn tập mà không dùng Anki không?](/faq/srs.vi)
   - **Nếu bạn muốn tiếp tục dùng Anki**: bấm “Dùng Anki thay thế…” ở bước đó, và bước tiếp theo sẽ kết nối Anki rồi chọn bộ thẻ và loại ghi chú (trên Mac nghĩa là Anki bản máy tính + tiện ích AnkiConnect; xem [Làm sao để kết nối Anki?](/faq/anki.vi)).

Các phiên bản mới hơn trên GitHub Releases còn có một tệp `.dmg` cùng tên bên cạnh tệp zip: mở nó và kéo fushi.app vào biểu tượng Applications bên cạnh. Nó cài cùng một ứng dụng.

## Gặp “Apple không thể xác minh…” khi mở lần đầu — phải làm sao?

Bản macOS chưa được Apple công chứng (nó được ký ad hoc), nên Gatekeeper chặn lần mở đầu tiên với thông báo “Apple không thể xác minh “fushi.app” không chứa phần mềm độc hại có thể gây hại cho máy Mac hoặc xâm phạm quyền riêng tư của bạn”. Gói không hỏng; bạn chỉ cần cho phép một lần, theo một trong hai cách:

1. Kéo fushi.app vào Applications và nhấp đúp một lần (nó sẽ bị chặn). Sau đó mở **Cài đặt hệ thống → Quyền riêng tư & Bảo mật**, cuộn xuống, tìm fushi, bấm “Vẫn mở” rồi xác nhận.
2. Hoặc chạy lệnh này trong Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Sau đó nhấp đúp như bình thường.

Bạn chỉ cần làm một lần; các bản cập nhật trong ứng dụng về sau không cần làm lại. Tệp dmg có kèm tệp “打开说明 How to open.txt” với các bước tương tự.

## Cần những quyền hệ thống nào?

Fushi chỉ hỏi khi bạn dùng tính năng cần đến chúng; nếu không dùng, bạn không phải cấp quyền nào:

- **Trợ năng**: tra từ ngoài ứng dụng (chọn văn bản trong một ứng dụng khác rồi nhấn phím tắt để tra) cần đọc văn bản đang chọn trong các ứng dụng khác, nên hãy bật Fushi trong “Quyền riêng tư & Bảo mật → Trợ năng”. Nếu không, phím tắt chỉ tra văn bản trong bộ nhớ tạm. Xem [tra từ toàn cục](/faq/global-lookup.vi) để biết cách dùng.
- **Ghi màn hình**: OCR màn hình của quả cầu nổi cần Fushi được cho phép trong “Cài đặt hệ thống → Quyền riêng tư & Bảo mật → Ghi màn hình”.

Các quyền này được giữ lại qua các bản cập nhật trong ứng dụng, nên bạn không phải tích lại sau mỗi lần cập nhật.

## Cập nhật và các lưu ý khác

- **Cập nhật trong ứng dụng**: **Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng** cho phép bạn đổi “Kênh cập nhật”, chọn “Nguồn tải xuống ưu tiên” và “Kiểm tra cập nhật”. Khi bật “Tự động cài đặt bản cập nhật”, phiên bản mới được tải về, thay thế fushi.app trong `/Applications` rồi mở lại; nếu việc thay thế thất bại, nó quay về phiên bản cũ, nên bạn sẽ không bao giờ gặp ứng dụng cài dở mà không mở được.
- **Nâng cấp từ bản cũ cần một bước thủ công**: khi các bản build chuyển sang chỉ dành cho Apple Silicon, tên gói đổi từ `-macos.zip` thành `-macos-arm64.zip`. Trình cập nhật của các bản cũ chỉ nhận ra tên cũ nên có thể báo “Bạn đang dùng phiên bản mới nhất”. Khi đó, hãy tải bản mới từ trang tải xuống một lần và đặt vào Applications đè lên bản cũ; từ đó cập nhật tự động hoạt động bình thường.
- **Vị trí lưu trữ dữ liệu**: trên máy tính, **Cài đặt → Bộ nhớ → Vị trí lưu trữ dữ liệu** chuyển sách, manga, từ điển và cơ sở dữ liệu sang ổ ngoài hoặc thư mục khác, và Fushi di chuyển cả các đường dẫn lưu trong cơ sở dữ liệu. Gói khuyến nghị nặng khoảng 9,5 GB nên đáng cân nhắc nếu ổ trong của Mac nhỏ.
- **Bắt hình galgame chỉ có trên Windows**: trên Mac, trang “Trò chơi” là một ứng dụng khách phát trực tuyến — nó có thể khởi chạy trò chơi trên máy Windows đã ghép đôi và phát về cho bạn; xem [phát trực tuyến trò chơi](/faq/game-streaming.vi).

Về các nền tảng khác, xem [Cài Fushi trên Windows như thế nào?](/faq/windows-install.vi) và [Cài bản iOS như thế nào, và vì sao thiếu một số tính năng?](/faq/ios-limits.vi); về mọi khác biệt giữa các nền tảng, xem [Fushi hỗ trợ những nền tảng nào?](/faq/platforms.vi)
