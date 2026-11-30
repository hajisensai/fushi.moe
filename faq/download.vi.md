---
title: "Tải Fushi chậm, liên tục thất bại hoặc trang tải xuống không mở được — phải làm sao?"
description: "Trang tải xuống của Fushi tự động chọn nguồn hoạt động được giữa máy chủ gương Cloudflare và GitHub, còn \"Tải xuống\" sẽ lấy tệp theo từng phần song song rồi kiểm tra SHA-256. Vẫn chậm? Hãy dùng liên kết \"GitHub trực tiếp\" với IDM / aria2, hoặc tải thẳng từ GitHub Releases. Sau khi cài đặt, phần cập nhật trong ứng dụng cho phép chọn \"Nguồn tải xuống ưu tiên\"."
category: "Khắc phục sự cố"
order: 310
date: 2026-11-30
lang: vi
---

Hãy thử những gì [trang tải xuống](/vi/download) đã có sẵn trước, rồi mới đổi nguồn:

1. **Trang tự chọn nguồn cho bạn**: khi tải trang, nó thử máy chủ gương Cloudflare và GitHub rồi dùng nguồn nào phản hồi (bạn cũng có thể tự chọn "Máy chủ gương Cloudflare" hoặc "GitHub trực tiếp").
2. **"Tải xuống" lấy tệp theo từng phần song song**: trình duyệt chia tệp thành nhiều phần, tải cùng lúc, ghép lại và kiểm tra SHA-256 trong bản kê khai của bản phát hành — "Đã xác minh SHA-256" nghĩa là tệp đầy đủ. Trình duyệt không hỗ trợ cách này sẽ chuyển sang tải xuống thông thường.
3. **Vẫn chậm hoặc hay bị ngắt**: dùng liên kết "GitHub trực tiếp" bên cạnh nút và đưa cho một trình quản lý tải xuống đa luồng như IDM hoặc aria2.
4. **Trang tải xuống hoàn toàn không mở được**: vào thẳng [GitHub Releases](https://github.com/hajisensai/Fushi/releases) và chọn tệp cho nền tảng của bạn (tên tệp được liệt kê trong các bài về [Android](/faq/android-install.vi), [Windows](/faq/windows-install.vi), [macOS](/faq/macos-install.vi) và [Linux](/faq/linux.vi)). iOS không có tệp để tải — cài qua TestFlight, xem [Làm sao để cài đặt phiên bản iOS?](/faq/ios-limits.vi).

Khi đã cài Fushi, bạn không cần đến trang tải xuống nữa: Fushi tự kiểm tra cập nhật, và trong **Cài đặt → Hệ thống và giới thiệu → Cập nhật ứng dụng**, "Nguồn tải xuống ưu tiên" có thể là "Tự động (khuyến nghị)", "Máy chủ gương Cloudflare" hoặc "GitHub trực tiếp"; nếu nguồn đó không khả dụng, Fushi tự chuyển sang các nguồn còn lại.

Gói khuyến nghị 9,5 GB có liên kết các phần tệp và liên kết tải trọn gói riêng, xem [Gói khuyến nghị là gì?](/faq/pack.vi).
