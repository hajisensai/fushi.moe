---
title: "Tôi có thể tra từ trong bất kỳ ứng dụng nào trên máy tính không? Tra từ toàn cục, bóng nổi và tra từ clipboard của Fushi"
description: "Có. Trên Windows, macOS và Linux, hãy chọn một từ trong bất kỳ chương trình nào rồi nhấn Ctrl+Alt+D (⌘⌥D trên macOS): thẻ tra từ của Fushi mở ngay cạnh con trỏ, có tra từ lồng nhau, âm thanh của từ và tạo thẻ bằng một chạm vào phần ôn tập của Fushi (hoặc Anki), đồng thời có thể mang theo cả câu và dòng thoại cuối cùng trước lúc tra. Bóng nổi bổ sung tra từ clipboard và OCR màn hình bên ngoài ứng dụng. Android dùng menu văn bản của hệ thống, còn trang web có tiện ích trình duyệt."
category: "Tra từ và từ điển"
order: 124
date: 2026-11-30
lang: vi
---

Có. Từ điển của Fushi không bị giới hạn trong trình đọc và trình phát của riêng nó: khi Fushi đang chạy, bạn có thể tra từ trong trình duyệt, trình xem PDF, ứng dụng nhắn tin, trò chơi — bất kỳ chương trình nào cho phép chọn văn bản — và thứ hiện ra chính là thẻ tra từ giống hệt bên trong ứng dụng: cùng từ điển, cùng thông tin trọng âm (pitch accent) và tần suất, cùng nút dấu cộng để tạo thẻ.

Trước hết là các nền tảng:

| Nền tảng | Bạn có gì |
|---|---|
| **Windows** | Phím tắt tra từ toàn cục, bóng nổi bên ngoài ứng dụng (tra từ clipboard / OCR màn hình), tiện ích trình duyệt |
| **macOS** | Giống Windows (cấp quyền "Trợ năng" ở lần đầu tiên) |
| **Linux** | Giống Windows (từ bản 3.4.0; cần phiên X11 — Flatpak tự động chạy qua XWayland trên desktop Wayland); OCR màn hình cũng hoạt động trong Chế độ Game của Steam Deck |
| **Android** | Tra từ qua menu văn bản của hệ thống / Chia sẻ, bóng nổi bên ngoài ứng dụng, tiện ích trình duyệt (Vivaldi) |
| **iOS** | Hệ thống không cho ứng dụng hiện lên trên các ứng dụng khác, nên không có tra từ ngoài ứng dụng; hãy dán văn bản vào trang tra từ của Fushi |

## Windows / macOS / Linux: chọn văn bản rồi nhấn phím tắt

1. **Bôi đen một từ** trong bất kỳ chương trình nào và giữ nguyên vùng chọn.
2. Nhấn **Ctrl+Alt+D** (**⌘⌥D** trên macOS).
3. Fushi lấy vùng chọn và mở một thẻ tra từ **ngay cạnh con trỏ**.

Những điểm quan trọng:

- **Thẻ không chiếm tiêu điểm**: thẻ nổi phía trên chương trình hiện tại, nhưng chương trình đó vẫn ở nền trước, nên việc gõ phím và thao tác trong game không bị ảnh hưởng. Nhấn Esc hoặc bấm ra ngoài thẻ để đóng.
- **Nhấn lại sẽ tra vùng chọn mới**: chọn một từ khác rồi nhấn phím tắt; thẻ chuyển sang từ mới mà không cần đóng trước.
- **Có thể tiếp tục tra ngay trong thẻ**: chạm vào một từ trong phần định nghĩa và thẻ kế tiếp mở ngay bên cạnh; đào sâu từng lớp (tra từ lồng nhau), giống cửa sổ popup trong ứng dụng — xem [Cửa sổ popup tra từ hoạt động thế nào?](/faq/lookup-popup.vi)
- **Âm thanh và tạo thẻ đều dùng được**: biểu tượng loa phát âm thanh của từ, dấu cộng tạo một thẻ gửi vào [phần ôn tập của Fushi](/faq/srs.vi) (mặc định) hoặc Anki tùy theo **Đích tạo thẻ** trong **Cài đặt → Tạo thẻ**; nếu từ đã được tạo thẻ, dấu ✓ cho phép bạn ghi đè thẻ, xem / mở thẻ trong phần ôn tập của Fushi (mở trong Anki nếu bạn dùng Anki) hoặc thêm một thẻ trùng.
- **Fushi phải đang chạy**: việc tra từ dùng các từ điển trong tiến trình chính của Fushi; thoát Fushi thì phím tắt cũng mất tác dụng. Thu nhỏ hoặc chạy nền thì không sao.

### Đổi phím tắt, dùng nút bên của chuột hoặc tay cầm

**Cài đặt → Chung → Bàn phím và tay cầm → Phím tắt → Toàn cục (ngoài ứng dụng)** có ba mục:

- **Phím tắt tra từ ngoài ứng dụng** (App-external lookup shortcut): thao tác nêu trên, mặc định là Ctrl+Alt+D. Hãy đổi sang tổ hợp khác, hoặc gán một **nút bên của chuột** (lùi / tiến) — phần kích hoạt bằng chuột chỉ chấp nhận nút bên, vì các nút khác vẫn giữ ý nghĩa bình thường trong những ứng dụng khác nên bị từ chối. Cũng có thể gán nút tay cầm (mặc định không có, vì thao tác gán được ưu tiên hơn các điều khiển tay cầm trong trang).
- **Đưa lên trước và mở trang tra từ**: mặc định là Ctrl+Alt+F. Không lấy vùng chọn; chỉ đưa cửa sổ chính của Fushi lên trước ở trang tra từ để bạn gõ hoặc dán văn bản.
- **OCR màn hình (mọi nơi)**: mặc định là Ctrl+Alt+O — giống "OCR màn hình" trên bóng nổi (xem bên dưới), nhưng không cần bấm vào bóng trước.

Trên macOS, Ctrl được thay bằng ⌘ ở cả ba mục.

Trình hướng dẫn làm quen có bước "Tra bên ngoài Fushi" minh họa điều này và hiển thị phím bạn đang gán.

### Mang theo cả câu: Thu thập ngữ cảnh lựa chọn

Theo mặc định, phím tắt chỉ lấy các ký tự bạn đã chọn (Fushi mô phỏng thao tác sao chép để đọc vùng chọn). Bật "**Thu thập ngữ cảnh lựa chọn**" trong **Cài đặt → Tra cứu → Nút tra từ** thì Fushi còn đọc phần văn bản xung quanh vùng chọn từ ứng dụng ở nền trước, hiển thị câu hiện tại trong thẻ tra từ và dùng nó làm câu ví dụ khi tạo thẻ (Windows / macOS / Linux).

Mặc định tắt: tính năng này đọc văn bản từ cửa sổ của các chương trình khác, vốn nhạy cảm về quyền riêng tư, nên chỉ bật nếu bạn muốn. Các chương trình không cung cấp văn bản qua giao diện trợ năng sẽ tự động quay về chỉ tra phần vùng chọn.

### Mang theo cả giọng nói: Thu âm thanh của ứng dụng khác

Khi bạn tra từ lúc xem phát trực tiếp, chơi game di động hoặc nghe radio, thường bạn cũng muốn lấy âm thanh của dòng thoại đó. Hãy bật "**Thu âm thanh của ứng dụng khác**" trong nhóm "Giọng nói trong game" của **Cài đặt → Bóng nổi** (Windows và Android 10+): Fushi giữ 60 giây âm thanh gần nhất trong bộ nhớ, và các thẻ tạo từ việc tra ngoài ứng dụng (phím tắt, bóng nổi, OCR màn hình) sẽ nhận dòng thoại ngay trước lúc tra làm âm thanh câu; trước khi tạo thẻ, bạn có thể chỉnh âm thanh câu bằng cách kéo hai đầu quanh dòng thoại mong muốn. Windows ghi bản trộn của hệ thống; Android yêu cầu bạn chấp thuận chia sẻ màn hình mỗi lần bật. Một số game chặn việc thu âm và chỉ ghi được sự im lặng.

### macOS: cấp quyền "Trợ năng" trước

macOS cần quyền Trợ năng để đọc văn bản được chọn trong các ứng dụng khác; nếu không có, phím tắt sẽ tra văn bản hiện có trong clipboard. Fushi sẽ xin quyền này ở lần đầu bạn nhấn phím tắt, hoặc bạn có thể dùng mục "**Cấp quyền Trợ năng để tra từ ngoài ứng dụng**" trong **Cài đặt → Tra cứu → Nút tra từ**. Hãy bật Fushi tại Quyền riêng tư & Bảo mật > Trợ năng trong Cài đặt hệ thống, rồi nhấn lại phím tắt.

### Giữ thẻ ra khỏi ảnh chụp màn hình, bản ghi và buổi phát trực tiếp

"**Chặn chụp màn hình**" trong **Cài đặt → Tra cứu → Cửa sổ popup** loại cửa sổ popup tra từ khỏi ảnh chụp màn hình, quay màn hình và phát trực tiếp (Windows / macOS). Mặc định tắt, nên ảnh chụp màn hình sẽ thấy thẻ; hãy bật khi bạn phát trực tiếp hoặc quay hướng dẫn mà không muốn người xem thấy những từ bạn tra.

## Bóng nổi bên ngoài ứng dụng: tra từ clipboard, OCR màn hình

Có những đoạn văn bản không chọn được, hoặc bạn thích bấm một nút hơn. Bật "**Hiện trên các ứng dụng khác**" trong **Cài đặt → Bóng nổi** và bóng sẽ tiếp tục nổi trên các chương trình khác sau khi bạn rời khỏi Fushi. Khi mở rộng, nó có thể chứa các nút sau:

- **Tra từ ngoài ứng dụng**: tra văn bản đang được chọn trong chương trình ở nền trước — giống phím tắt.
- **Tra từ trong bộ nhớ tạm**: đọc văn bản trong clipboard và mở thẻ tra từ cạnh bóng. Tiện cho kiểu "sao chép trước, tra sau" — ví dụ khi một công cụ như Textractor sao chép lời thoại game vào clipboard, chỉ cần chạm bóng một lần là tra được.
- **OCR màn hình**: chụp màn hình chứa quả bóng, tìm văn bản bằng tính năng nhận dạng văn bản tích hợp sẵn của hệ thống và phủ lên trên một bản sao đóng băng của màn hình để bạn **chạm vào từng ký tự để tra**. Văn bản trong hình ảnh, màn hình game, khung hình video và chữ giao diện không chọn được đều tra theo cách này.
- **Tra từ**: đưa Fushi lên trước và mở trang tra từ.
- **Mở Fushi**, đồng bộ ngay, v.v.

Ba nút tra từ đầu tiên cần bật mô-đun "Tra cứu" (**Cài đặt → Điều hướng và trang chủ → Mô-đun tính năng**). Các nút của bóng được chọn riêng cho từng ngữ cảnh (trình đọc sách, trình đọc manga, trình phát video, các trang khác, bên ngoài ứng dụng).

Lưu ý rằng Fushi **không theo dõi clipboard ở chế độ nền**: nó chỉ đọc clipboard một lần, khi bạn chạm "Tra từ trong bộ nhớ tạm". Với cách cài game mà mỗi dòng được sao chép đều tự động hiện ra, hãy dùng text hook được mô tả bên dưới.

## Android: menu văn bản và bóng nổi

Android chuyển văn bản đã chọn cho Fushi qua menu văn bản hoặc bảng Chia sẻ:

1. **Nhấn giữ một từ** trong ứng dụng khác và điều chỉnh các tay nắm để bao trọn từ đó.
2. Chạm **Fushi** trong menu văn bản, hoặc chạm Chia sẻ rồi chọn Fushi.
3. Cửa sổ tra từ mở phía trên ứng dụng kia; đóng nó để quay lại. Tra từ lồng nhau, âm thanh và tạo thẻ cũng đều dùng được ở đó.

Android cũng có bóng nổi bên ngoài ứng dụng: bật "Hiện trên các ứng dụng khác" trong **Cài đặt → Bóng nổi**; cần quyền hiển thị trên các ứng dụng khác để bóng ở lại trên màn hình. Trên Android, bóng cung cấp "Tra từ ngoài ứng dụng" (mở cửa sổ tra từ có thanh tìm kiếm mà không cần vào ứng dụng chính), "Tra từ trong bộ nhớ tạm", "OCR màn hình" và "Tra từ bằng ảnh chụp" (chụp một cuốn sách giấy, một tấm biển hoặc màn hình thiết bị khác rồi chạm vào văn bản).

## Trình duyệt, game và các công cụ khác

- **Trang web**: giữ Shift và di chuột qua một từ trên bất kỳ trang nào bằng tiện ích trình duyệt của Fushi (Chrome, Edge và các trình duyệt Chromium khác trên máy tính, Vivaldi trên Android) — hoặc mở trang trong mô-đun Trình duyệt tích hợp của Fushi rồi chạm vào từ; các bước cài đặt nằm trong [Làm sao tra từ trong trình duyệt?](/faq/browser-lookup.vi) Tiện ích dùng chung từ điển với tra từ toàn cục và trên trang web thì mượt hơn phím tắt.
- **Galgame**: trên Windows, Fushi có thể hook trực tiếp hội thoại của game và cho phép bạn chạm vào từ và tạo thẻ trong một lớp phủ; xem [Làm sao hook một galgame vào Fushi?](/faq/galgame.vi)
- **Công cụ lấy văn bản như Textractor / LunaTranslator / mpv**: "Texthooker (nhận văn bản)" trong nhóm "Tích hợp bên ngoài" của **Cài đặt → Tra cứu** kết nối với WebSocket của chúng; các dòng được đẩy vào Fushi, nơi bạn chạm vào từ để tra.
- **Công cụ dùng giao thức yomitan-api, như GameSentenceMiner**: bật "Máy chủ Fushi API" trong **Cài đặt → Dịch vụ cục bộ** để chúng truy vấn từ điển của Fushi.
- **Tham chiếu chéo từ điển trên thẻ Anki**: khi tạo thẻ, Fushi viết lại các liên kết nội bộ của từ điển trong phần định nghĩa thành liên kết `fushi://lookup`; trên Windows và Android, bấm vào một liên kết sẽ mở Fushi và tra từ đó.

## Các vấn đề thường gặp

- **Phím tắt không có phản ứng**: hãy chắc rằng Fushi đang chạy và mô-đun "Tra cứu" chưa bị tắt; phím tắt có thể xung đột với chương trình khác — hãy chọn tổ hợp khác tại Cài đặt → Chung → Bàn phím và tay cầm → Phím tắt → Toàn cục (ngoài ứng dụng).
- **Nó tra một từ khác / thứ tôi sao chép gần nhất**: một số chương trình không phản hồi thao tác sao chép mô phỏng nên vùng chọn không được lấy. Hãy thử chương trình khác, hoặc sao chép thủ công rồi dùng "Tra từ trong bộ nhớ tạm" của bóng nổi.
- **Trên macOS chỉ tra clipboard**: chưa được cấp quyền Trợ năng; xem phần trên.
- **Không có câu ví dụ trong thẻ**: "Thu thập ngữ cảnh lựa chọn" mặc định tắt; nếu đã bật mà vẫn không có gì, nghĩa là chương trình đó không cung cấp văn bản xung quanh.
- **OCR màn hình không nhận ra văn bản**: tính năng nhận dạng văn bản của hệ thống gặp khó với chữ quá nhỏ, phông chữ cách điệu và độ tương phản thấp; khi văn bản chọn được, hãy ưu tiên dùng phím tắt.
- **Tra từ bằng phím tắt hoặc bóng nổi không hiện trên Linux**: chúng cần phiên X11. Với bản tự biên dịch hoặc tar.gz, hãy khởi chạy Fushi với `GDK_BACKEND=x11` trên desktop Wayland (Flatpak đã làm sẵn việc này); khác biệt giữa các nền tảng nằm trong [Những nền tảng nào được hỗ trợ?](/faq/platforms.vi)
