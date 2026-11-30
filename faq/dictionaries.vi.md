---
title: "Làm sao nhập từ điển (Yomitan / MDX)? Học tiếng Nhật cần những loại nào?"
description: "Fushi đọc được file zip từ điển Yomitan, MDict .mdx / .mdd, Lingvo .dsl và StarDict; gói khuyến nghị đã cài sẵn từ điển từ vựng, từ điển trọng âm (pitch accent), từ điển tần suất và một thư viện phát âm. Khi tự thêm: một hai từ điển đơn ngữ, một từ điển song ngữ, một trọng âm, một tần suất, một ngữ pháp — nhiều quá chỉ làm tra từ chậm đi. Thư viện phát âm dùng cùng cơ sở dữ liệu với máy chủ âm thanh cục bộ của Yomitan."
category: "Cài đặt và thiết lập"
order: 52
date: 2026-11-30
lang: vi
---

Fushi chấp nhận các định dạng từ điển sau, tất cả đều được nhập nguyên trạng, không cần chuyển đổi:

- **File zip từ điển Yomitan (Yomichan)** — định dạng phổ biến của hệ sinh thái tra từ trên trình duyệt; mọi bộ từ điển chuẩn bị cho Yomitan đều dùng được trong Fushi;
- **MDict `.mdx`** — định dạng của kho từ điển khổng lồ trên GoldenDict / Eudic / DictTango; những từ điển có hình ảnh hoặc âm thanh đi kèm một file `.mdd` cùng tên, hãy chọn luôn file đó;
- **Lingvo `.dsl`**;
- **StarDict**.

Từ điển Yomitan có các trường có cấu trúc phong phú nhất (trọng âm, tần suất, biến cách); MDX thắng ở số lượng — nhiều từ điển đơn ngữ và song ngữ chỉ có dưới dạng MDX.

## Gói khuyến nghị đã có sẵn những gì

Sau khi cài [gói khuyến nghị](/faq/pack.vi) (khoảng 9,5 GB) trong phần hướng dẫn ban đầu, bạn có:

- **Từ điển từ vựng tiếng Nhật** (Nhật–Nhật / Nhật–Trung);
- **một từ điển trọng âm** (các dấu trọng âm trong cửa sổ tra từ);
- **từ điển tần suất** (huy hiệu tần suất bên cạnh mục từ; việc [sắp xếp lại thẻ mới theo tần suất](/faq/anki-basics.vi) dựa vào chúng);
- **thư viện phát âm cục bộ** (tiếng Nhật + tiếng Anh) — nút loa khi tra từ và âm thanh của từ trên thẻ.

Nếu bạn chỉ xem anime và đọc tiếng Nhật, gói này dùng được rất lâu; không cần vội thêm nữa.

## Tự thêm từ điển

**Cài đặt → Tra cứu → Từ điển**, nhập từ file (chọn nhiều file cũng được, việc nhập chạy nền), hoặc kéo thả trực tiếp file `.zip` / `.mdx` / `.dsl` vào trang từ điển (từ 3.4.0 cũng thả được gói từ điển `.7z` / `.rar`; gói có mật khẩu sẽ hỏi mật khẩu, còn rar cần 7-Zip, đã được đóng kèm trong trình cài đặt Windows); CSS đi kèm từ điển MDX phải được nhập cùng với gói từ điển. Các từ điển đã nhập được nhóm theo danh mục — đơn ngữ / Nhật–Anh / song ngữ / ngữ pháp / tần suất / Hán tự / tên riêng / bổ trợ — và mỗi từ điển có thể:

- **sắp xếp lại thứ tự**: định nghĩa hiện trong cửa sổ theo thứ tự này, nên hãy đặt những từ điển bạn đọc nhiều nhất lên đầu;
- **ẩn**: những từ điển chưa cần dùng sẽ không được tải và không tốn thời gian tra;
- **thu gọn**: mặc định gập lại, chạm để mở ra.

Không muốn đi tìm file? **Tải từ điển** trong phần quản lý từ điển cho phép bạn chọn các từ điển có sẵn theo «Ngôn ngữ đang học» và «Ngôn ngữ» của bạn rồi tải về một lượt. Những từ điển khai báo địa chỉ cập nhật trực tuyến (phần lớn từ điển Yomitan) đều có thể làm mới bằng **Cập nhật tất cả từ điển**.

Bao nhiêu là đủ? Người dùng Yomitan nặng đô chạy bảy tám chục từ điển, nhưng mỗi từ điển thêm vào làm tra từ chậm hơn một chút và cửa sổ dài hơn một chút. Một bộ đủ để đi xa:

| Danh mục | Số lượng | Dùng để làm gì |
|---|---|---|
| Đơn ngữ (Nhật–Nhật) | 1–2 | Con ngựa thồ. Từ điển nhỏ cho người học có định nghĩa đơn giản và furigana; cỡ vừa bao phủ nhiều từ hơn |
| Song ngữ | 1 | Phương án dự phòng khi mục từ đơn ngữ làm bạn lạc hướng; càng về sau càng ít dùng |
| Trọng âm | 1 | Dấu cao/thấp trong cửa sổ, cần cho shadowing |
| Tần suất | 1–2 | Quyết định từ nào đáng làm thẻ, sắp xếp lại thẻ mới |
| Ngữ pháp | 1 | Tra các mẫu như 〜てならない mà không cần mở sách ngữ pháp |
| Hán tự | 0–1 | Thêm khi bạn muốn có thứ tự nét và cách đọc on/kun |

Từ điển song ngữ và từ điển thương mại (物書堂 và các loại tương tự) có bản quyền nên mình không liệt kê nơi lấy; các từ điển cộng đồng Yomitan được duy trì tự do (họ JMdict, danh sách tần suất, từ điển ngữ pháp, tóm tắt Wikipedia, v.v.) là đủ để dựng bộ khung này. Đã có từ điển MDX từ thời dùng GoldenDict hay Eudic? Cứ kéo vào — không cần đi tìm bản Yomitan.

## Phát âm lấy từ đâu

**Cài đặt → Tra cứu → Quản lý nguồn âm thanh**: có thể cấu hình nhiều nguồn, được thử theo thứ tự:

- **Cơ sở dữ liệu âm thanh cục bộ**: thư viện phát âm trong gói khuyến nghị là một trong số đó; nó có **cùng định dạng cơ sở dữ liệu** với «máy chủ âm thanh cục bộ» của Yomitan (bộ NHK / Shinmeikai / JPod / Forvo). Nếu bạn đã tải dữ liệu đó cho Yomitan, chọn «Thêm cơ sở dữ liệu âm thanh cục bộ» trỏ tới `entries.db` của nó là dùng được ngay, có thể tham chiếu file gốc mà không cần sao chép.
- **URL tùy chỉnh**: bất kỳ địa chỉ http(s) nào trả về âm thanh, với các ký hiệu giữ chỗ `{term}` / `{reading}`.
- **Kết nối Fushi**: dùng thư viện phát âm của máy tính từ điện thoại mà không phải cài 9,5 GB, xem [kết nối](/faq/interconnect.vi).

Khi bật «Tự động phát âm thanh khi tra từ», cửa sổ sẽ phát âm của nguồn đầu tiên ngay khi mở.

## Các tình huống thường gặp

- **Không nhận ra định dạng từ điển**: từ điển Yomitan phải là file zip (bên trong có `index.json`; từ điển Yomichan cũ cũng được chấp nhận); với MDX chỉ chọn `.mdx` (cùng `.mdd` bên cạnh) — đừng giải nén gì trước.
- **Từ điển MDX không có hình ảnh / âm thanh**: file `.mdd` cùng tên bị bỏ sót; hãy nhập lại.
- **«Nâng cấp định dạng từ điển?» sau khi cập nhật**: từ 3.4.0 từ điển dùng chỉ mục nhanh hơn, và các từ điển hiện có được nâng cấp tại chỗ sau khi hỏi (chỉ mục nhỏ hơn nhiều, khớp chính xác theo từng khóa). Các phiên bản Fushi cũ hơn không đọc được từ điển đã nâng cấp, nên muốn quay lại phải nhập lại; nếu chọn «Để sau», một thông báo sẽ còn trên trang từ điển.
- **Cụm từ dài không khớp / tra từ thấy chậm**: «Độ dài cửa sổ quét» trong **Cài đặt → Tra cứu** đặt số ký tự tính từ con trỏ được thử làm ứng viên dài nhất (8–32, mặc định 16). Giá trị lớn hơn khớp được cụm dài hơn nhưng làm mọi lần tra chậm hơn.
- **Tra từ chậm đi / cửa sổ quá dài**: ẩn các từ điển bạn không dùng, hoặc thu gọn chúng.
- **Một từ lặp lại trong nhiều từ điển**: chuyển từ điển song ngữ xuống cuối và thu gọn; đọc mục từ đơn ngữ trước.
- **Phông chữ, màu sắc, bố cục trong cửa sổ**: «Kiểu dáng từ điển» trong Cài đặt → Tra cứu, đặt riêng được cho từng từ điển; «Thống nhất kiểu từ điển» (bật theo mặc định) tô lại thẻ, phần nhấn mạnh và đường viền mà từ điển đã nhập mang theo bằng màu nhấn của chủ đề hiện tại — tắt đi để giữ nguyên diện mạo riêng của từng từ điển.
