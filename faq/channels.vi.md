---
title: "Fushi bản ổn định, beta và debug: bản nào có tính năng mới nhất?"
description: "Bản ổn định đã được kiểm thử và phát hành vài tuần một lần — lựa chọn được khuyên dùng hằng ngày. Bản debug được tạo tự động sau mỗi lần gộp mã, nên tính năng mới và bản sửa lỗi đến đó đầu tiên, nhưng chưa được kiểm thử đầy đủ. Beta là bản phát hành trước do người phát triển đăng thủ công trước khi ra bản ổn định. Trang tải xuống có Ổn định và Gỡ lỗi; sau khi cài, bạn chuyển giữa cả ba trong Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng → «Kênh cập nhật»."
category: "Cài đặt và thiết lập"
order: 42
date: 2026-11-30
lang: vi
---

Để dùng hằng ngày, hãy cài bản **Ổn định**. Nếu bạn muốn có tính năng mới ngay khi chúng xuất hiện và không ngại báo lỗi, hãy cài bản **Gỡ lỗi (Debug)**. Phần đầu [trang tải xuống](/vi/download) cho phép chuyển giữa hai kênh này.

| | Ổn định | Beta | Debug |
|---|---|---|---|
| Nguồn gốc | Một loạt thay đổi đã kiểm thử, đăng thủ công vài tuần một lần | Bản phát hành trước, đăng thủ công trước bản ổn định kế tiếp | Tự động tạo sau mỗi lần gộp mã, gần như mỗi ngày |
| Tính năng mới | Chờ bản ổn định kế tiếp | Đi trước bản ổn định một bước | **Xuất hiện ở đây đầu tiên** |
| Độ ổn định | Đã qua một đợt kiểm thử | Gần như hoàn thiện, đang chạy thử | Chưa kiểm thử đầy đủ; bạn có thể gặp lỗi mới xuất hiện hôm qua |
| Nơi tải | Trang tải xuống, «Ổn định» | Chuyển sang «Beta» trong ứng dụng | Trang tải xuống, «Gỡ lỗi», hoặc chuyển sang «Gỡ lỗi» trong ứng dụng |
| Dành cho ai | Người chỉ muốn xem và đọc thoải mái | Người muốn có bản kế tiếp sớm mà không phải cập nhật mỗi ngày | Người muốn có cái mới ngay và sẽ báo lỗi |

Số phiên bản debug có chứa `debug` (ví dụ `3.4.2-debug.33327`); số phiên bản beta có chứa `beta`.

## Cách chuyển kênh

- **Trước khi cài**: chọn «Ổn định» hoặc «Gỡ lỗi» ở đầu [trang tải xuống](/vi/download), rồi tải gói cho nền tảng của bạn. Bản Debug trên Android chỉ có một gói arm64, xem [Cài Fushi trên Android như thế nào?](/faq/android-install.vi); trên iOS cả hai kênh đều đi qua TestFlight.
- **Sau khi cài**: vào **Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng** và chọn «Ổn định», «Beta» hoặc «Gỡ lỗi» trong «Kênh cập nhật»; sau đó «Kiểm tra cập nhật» sẽ tìm phiên bản mới trên kênh đó. Flatpak trên Linux đi theo nhánh bạn đã cài — muốn đổi kênh, hãy cài nhánh còn lại, xem [Fushi có chạy trên Linux không?](/faq/linux.vi).

Hãy xuất bản sao lưu trong **Cài đặt → Đồng bộ & Sao lưu** trước khi chuyển. Thông thường dữ liệu của bạn được giữ nguyên, nhưng bản debug có thể đã nâng cấp định dạng cơ sở dữ liệu; các bản ổn định cũ hơn không mở được cơ sở dữ liệu đã nâng cấp, và cập nhật trong ứng dụng không bao giờ đưa bạn quay lại một phiên bản như vậy. Vì thế, sau khi chuyển từ Debug về Ổn định, bạn thường sẽ không nhận được cập nhật cho đến bản ổn định kế tiếp; trên Android bạn cũng không thể cài đè bản cũ lên bản mới — muốn quay lại phải sao lưu, gỡ cài đặt, cài bản cũ rồi nhập lại bản sao lưu.

## Mẹo cho người dùng debug

- Khi FAQ nói một tính năng «chỉ có ở debug», nghĩa là nó chưa đến bản ổn định; bản ổn định kế tiếp sẽ tự động có nó.
- Gặp sự cố? Trước hết hãy kiểm tra bạn đang dùng bản mới nhất — lỗi ở bản debug thường được sửa vào hôm sau, nên hãy cập nhật rồi thử lại.
- Khi báo lỗi, hãy kèm phiên bản (Cài đặt → Hệ thống và giới thiệu → Giới thiệu) và các bước tái hiện; cách dễ nhất là dùng «Phản hồi» trong ứng dụng, xem [Tôi báo lỗi ở đâu?](/faq/feedback.vi).
- Sao lưu không bao giờ thừa: hãy xuất một bản trong Cài đặt → Đồng bộ & Sao lưu, hoặc bật đồng bộ đám mây / [Fushi Interconnect](/faq/interconnect.vi).
