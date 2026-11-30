---
title: "Hook văn bản galgame của Fushi hỗ trợ những engine nào? Nó hoạt động ra sao và thẻ tra từ hiện trên màn hình game như thế nào?"
description: "Trên Windows, Fushi bắt thoại galgame bằng một helper tiêm cô lập và LunaHook đi kèm, rồi dùng bộ điều hợp riêng cho từng engine để có giọng đọc theo từng câu và thẻ tra từ ngay trong game. Trạng thái hỗ trợ theo bảng kê hỗ trợ engine: SiglusEngine và Unity IL2CPP đã được xác minh, KiriKiri, TyranoScript và một số engine khác là một phần, còn lại đã triển khai nhưng chưa xác minh."
category: "Trò chơi"
order: 87.6
date: 2026-11-30
lang: vi
---

[Làm thế nào để hook một galgame vào Fushi?](/faq/galgame.vi) hướng dẫn cách dùng; bài này trả lời các câu hỏi ở tầng thấp hơn: Fushi lấy thoại ra khỏi game bằng cách nào, vì sao chỉ chạy trên Windows, những engine nào được hỗ trợ và ở mức độ nào, và “chạm vào chữ ngay trên màn hình game để tra từ” hoạt động ra sao.

Tóm tắt: **hook văn bản chỉ dành cho Windows**, và “được hỗ trợ” có nhiều mức — danh sách engine bên dưới được sao từ bảng kê hỗ trợ engine trong kho mã Fushi (`native/galgame_hook/engine-support.yaml`), và những gì chưa được xác minh trên game thật đều được ghi là “chưa xác minh”.

## Cách hoạt động: helper tiêm + LunaHook + bộ điều hợp engine

Khi bạn bấm **Khởi chạy và thu thập** (hoặc **Gắn và bắt đầu thu** với game đang chạy), Fushi đại khái làm như sau:

1. **Khởi động một trình tiêm cô lập**: các thành phần tiêm là helper x86 và x64 được biên dịch riêng (một exe tiêm và một DLL hook) và **không được liên kết vào chương trình Fushi** — chương trình chính chỉ chạy trình tiêm như một tiến trình con. Cả hai helper được trình cài đặt Windows đặt vào thư mục chương trình lúc build, và không có gì được tải về khi chạy. Game 32 bit dùng bộ x86, game 64 bit dùng bộ x64; Fushi chọn theo từng game.
2. **Tiêm hook vào tiến trình game**: helper đi kèm LunaHook mã nguồn mở (lấy từ một bản phát hành của [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 giống Fushi) để bắt văn bản chung. Nó biết các hàm văn bản của rất nhiều engine và tách những gì bắt được thành các “luồng văn bản”, vì thế lần đầu bạn chọn luồng thoại sạch trong bảng phiên.
3. **Bổ sung phần còn lại bằng bộ điều hợp engine**: LunaHook chỉ xử lý văn bản. Giọng đọc theo từng câu và tra từ trong game phụ thuộc vào các bộ điều hợp mà Fushi viết cho từng engine: lấy giọng gốc của **câu này** từ kho giọng của game hoặc bộ giải mã của nó, hoặc bắt PCM ở đầu ra âm thanh của engine (XAudio2 / DirectSound). Chỉ khi không cách nào dùng được, Fushi mới quay về ghi bản trộn hệ thống (loopback, gồm cả nhạc nền và hiệu ứng).
4. **Trả mọi thứ về qua bộ nhớ dùng chung**: helper ghi thoại, giọng đọc và trạng thái vào bộ nhớ dùng chung; chương trình chính Fushi đọc ra, ghép “câu này + giọng của câu này + ảnh chụp khoảnh khắc đó”, và cho phép bạn chạm vào từ và tạo thẻ trong lớp phủ thoại.

Engine được nhận diện bằng **đặc điểm cấu trúc riêng của chúng** (hàm xuất, giao diện plugin, module runtime, định dạng kho nén, v.v.), chứ không phải tên tệp hay tiêu đề game. Nghĩa là các game khác cùng engine thường cũng được hưởng lợi — và ngược lại, một bản mới hơn hoặc bản đóng gói của cùng engine làm thay đổi cấu trúc có thể cần được điều chỉnh riêng.

## Vì sao chỉ có Windows?

Phần lớn galgame là chương trình Windows, và hook văn bản về bản chất là tiêm mã vào tiến trình game và chặn các lời gọi hàm của nó — việc này chỉ làm được trên máy Windows nơi game chạy. Hook, helper và bộ điều hợp engine của Fushi chỉ dành cho Windows (x86 / x64); Android, iOS, macOS và Linux không có hook văn bản và không tuyên bố hỗ trợ.

Để chơi trên điện thoại hoặc iPad, hãy để game và hook trên máy Windows và dùng **phát trực tuyến game** để đẩy hình, tiếng và thoại sang điện thoại để tra từ và tạo thẻ — xem [Tôi có thể chơi galgame trên máy tính từ điện thoại hoặc iPad không?](/faq/game-streaming.vi).

## Những engine nào được hỗ trợ? Trạng thái thực trong bảng kê

Bảng kê chia mỗi engine thành bốn mức:

- **Đã xác minh**: các khả năng được liệt kê đã được xác minh trên đường khởi chạy gốc của một game thật; chỉ áp dụng cho các phiên bản và khả năng đã ghi lại;
- **Một phần**: ít nhất một đường bắt đã được xác minh trên game thật, nhưng các khả năng then chốt vẫn bị hạn chế hoặc chưa xác minh;
- **Đã triển khai, chưa xác minh**: có mã nhưng chưa đủ bằng chứng trên game thật, nên **không tính là được hỗ trợ**;
- **Không khả dụng**: chưa triển khai gì.

**Đã xác minh** (“verified” trong bảng kê):

- **SiglusEngine**: trên anemoi (bản đầy đủ, x86), đã xác minh giọng đọc theo từng câu (các mục Ogg gốc trong kho giọng OVK dưới koe, giống hệt nguồn từng byte) và bắt DirectSound; bản thân việc bắt văn bản và tra từ trong game vẫn được đánh dấu chưa xác minh.
- **Unity IL2CPP**: trên manosaba (x64), đã xác minh việc bắt văn bản chung của LunaHook, sự kiện văn bản TextMeshPro và ghép tài nguyên giọng AudioClip. Unity Mono là mục riêng, xem bên dưới.
- **Bắt chung XAudio2 / DirectSound**: không phải engine mà là lớp bắt âm thanh chung; nó đã bắt được PCM không im lặng trên các mẫu KiriKiriZ và Siglus. Lưu ý thứ bắt được có thể là toàn bộ đầu ra đã trộn bằng phần mềm, chưa chắc là giọng sạch.

**Một phần** (“partial”):

- **KiriKiri2 / KiriKiri Z**: bắt chung đã lấy được PCM, nhưng mẫu đã xác minh trộn giọng, nhạc nền và hiệu ứng vào một đầu ra; hook kho nén và bộ giải mã đã cài được trên bản dùng thử chính thức, nhưng chưa phát câu có giọng nào, nên **không tuyên bố có giọng sạch theo từng câu**.
- **TyranoScript / NW.js**: trên game miễn phí có giọng toàn bộ “かえりみち” (x64), giọng xuất theo từng câu khớp từng byte với tài nguyên của game; chỉ nhận quy ước `data/sound/v_*` với tệp OGG / M4A, không nhận thư mục giọng tùy biến hay kho nén mã hóa.
- **Artemis Engine (PF8)**: trên bản dùng thử “アマナツ” (x64), đã xác minh giọng Ogg trong `sound/vo` của kho PF8; phân tích PF6 đã triển khai nhưng chưa chạy trên mẫu thật.
- **CatSystem2 (KIF / INT)**: đã xác minh với Ogg trong `pcm_*.int` không mã hóa, dùng “CatSystem2 入門セット” chính thức và một giọng tạo cục bộ; kho thương mại mã hóa có `__key__.dat` bị từ chối có chủ ý, và không tuyên bố có giọng cho các tựa thương mại.
- **QLIE (FilePack)**: trên bản dùng thử “美少女万華鏡 -理と迷宮の少女-” (x86), đã xác minh PCM đã giải mã tách theo từng nguồn âm; chỉ bao gồm đúng phiên bản đã đo.

**Đã triển khai, chưa xác minh** (“implemented_unverified” — có mã nhưng chưa có bằng chứng, nên không phải là hỗ trợ): elf AI6, RealLive / VisualArt's cũ, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (chỉ một hồ sơ WHITE ALBUM2 chính xác, không phải cả thương hiệu), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, engine Hy của Kogado, SoftPal ADV System, AliceSoft System 4 (mới ở 3.4.0; chỉ thế hệ SACT2 32 bit, không ghép giọng), Nitroplus N2System (mới ở 3.4.0; mới chỉ đo Kikokugai 2011, không tra từ trong game), LucaSystem, knife (bản PC của Tsukihime -A piece of blue glass moon-), EntisGLS (chỉ văn bản). Bộ điều hợp TyranoScript cũng đã vào các bản phát hành ổn định từ 3.4.0 (trạng thái ở mục “Một phần” phía trên).

**Khi hook không vào được**: game trực tuyến, trình giả lập và các game ngoài bảng kê không sinh văn bản có thể dùng **chế độ OCR** (từ 3.4.0) — không tiêm, nó liên tục nhận dạng vùng thoại bạn đã đánh dấu trên màn hình; xem [Làm thế nào để hook một galgame vào Fushi?](/faq/galgame.vi).

**Engine không có trong bảng kê**: bắt văn bản chung của LunaHook vẫn sẽ thử, và nhiều game sinh văn bản theo cách đó — chỉ là chúng không có bộ điều hợp giọng hay tra từ riêng, nên giọng quay về bắt chung hoặc bản trộn hệ thống. Nếu không ra văn bản, hãy thử một **mã đặc biệt** (H-code); xem [Làm thế nào để hook một galgame vào Fushi?](/faq/galgame.vi).

## Thẻ tra từ hiện trên màn hình game như thế nào?

Ngoài lớp phủ thoại, Fushi đang phát triển **tra từ trong game**: thay vì nhìn lớp phủ, bạn chạm vào chữ ngay trong game và thẻ tra từ bật lên trên game. Có hai phần khó:

1. **Biết từng ký tự nằm ở đâu trên màn hình** (hình học). Có ba nguồn: thông tin bố cục lúc chạy của engine, bố cục văn bản nội bộ chính xác của engine, và **hiệu chỉnh thủ công** — trong mục “Tra từ trong trò chơi” của bảng phiên, bấm **Hiệu chỉnh** rồi làm theo hướng dẫn để bấm vào ký tự đầu, một ký tự ở giữa và ký tự cuối trong game; Fushi ghi lại khung văn bản và lưới ký tự. Tra từ trong game **không dùng OCR** và hiện chỉ xử lý văn bản thân bài nằm ngang. Các chế độ là “Tự động / Chỉ lớp đã hiệu chỉnh / Chỉ native / Tắt”.
2. **Không làm game chạy tiếp khi bạn chạm để tra**. Bấm vào màn hình game thường nghĩa là “câu tiếp theo”, nên “lá chắn nhập liệu” của Fushi phải nuốt cú bấm đó khi bạn đang tra từ; ở những game nó không bắt hết được, một cú bấm chuột trái đơn thuần có thể đồng thời làm thoại chạy tiếp hoặc kích hoạt một lựa chọn, và bảng sẽ cảnh báo rủi ro khi bấm.

Bản thân thẻ do Fushi vẽ: với một số engine (như KiriKiri), hook vẽ thẻ vào lớp riêng của game; còn lại là một cửa sổ Fushi đặt trên cửa sổ game và không giành tiêu điểm của game. Chạm, nhấn giữ và vuốt cũng không được làm game chạy tiếp hay cướp tiêu điểm — đây là phần bắt buộc của kiểm thử điều chỉnh.

**Trạng thái trung thực**: với mọi engine trong bảng kê, tra từ trong game (hình học, lá chắn nhập liệu, rủi ro khi bấm) vẫn là “đã triển khai, chưa xác minh”. Bạn có thể thử, nhưng không engine nào được đảm bảo là không bao giờ làm cốt truyện chạy tiếp khi bạn chạm vào một từ. Lựa chọn an toàn vẫn là tra trong lớp phủ thoại, hoặc lưu game trước khi thử.

## Thế nào là điều chỉnh thành công?

Fushi có định nghĩa rõ ràng cho một game “được điều chỉnh thành công”: **cả bốn điều sau đều đúng cùng lúc** trên đường khởi chạy thật của người dùng, thiếu một điều thì chỉ là điều chỉnh một phần:

1. **Văn bản**: bắt được văn bản của câu hiện tại, và luồng đã chọn là thoại sạch;
2. **Âm thanh**: lấy được giọng ứng với câu đó (từ tài nguyên engine hoặc PCM của engine; chỉ bản trộn hệ thống thì không tính);
3. **Tra từ trong game**: một thẻ tra từ của Fushi hiện lên trong màn hình game;
4. **Chạm để tra không làm game chạy tiếp**: chạm vào một từ bằng chuột hoặc cảm ứng Windows không làm game chạy tiếp.

Việc điều chỉnh cũng chỉ làm ở **cấp engine**: khi một game có vấn đề, bản sửa nằm trong tiêu chí chung của engine đó, không bao giờ là một trường hợp đặc biệt viết cứng cho riêng game ấy. Vì vậy khi game của bạn không chạy, thông tin hữu ích nhất là **tên engine, phiên bản game, 32/64 bit và cách bạn khởi chạy** — hãy gửi qua [phản hồi trong ứng dụng](/faq/feedback.vi).

Với các vấn đề thường gặp (phần mềm diệt virus chặn tiêm, quyền truy cập, lệch số bit, văn bản lỗi phông), xem mục “Các tình huống thường gặp” của [Làm thế nào để hook một galgame vào Fushi?](/faq/galgame.vi); bản Windows có ở [trang tải xuống](/vi/download).
