---
title: "Unduhan Fushi lambat, terus gagal, atau halaman unduhan tidak terbuka — bagaimana?"
description: "Halaman unduhan Fushi otomatis memilih sumber yang berfungsi antara mirror Cloudflare dan GitHub, dan \"Unduh\" mengambil berkas dalam potongan paralel lalu memeriksa SHA-256-nya. Masih lambat? Gunakan tautan \"GitHub langsung\" dengan IDM / aria2, atau unduh langsung dari GitHub Releases. Setelah terpasang, pembaruan di dalam aplikasi memungkinkan Anda memilih \"Sumber unduhan pilihan\"."
category: "Pemecahan masalah"
order: 310
date: 2026-11-30
lang: id
---

Coba dulu apa yang sudah disediakan [halaman unduhan](/id/download), lalu ganti sumber:

1. **Halaman memilihkan sumber untuk Anda**: saat dimuat, halaman menguji mirror Cloudflare dan GitHub lalu memakai yang merespons (Anda juga bisa memilih sendiri "Mirror Cloudflare" atau "GitHub langsung").
2. **"Unduh" mengambil berkas dalam potongan paralel**: peramban membagi berkas menjadi beberapa bagian, mengunduhnya bersamaan, menggabungkannya, dan memeriksa SHA-256 dari manifes rilis — "SHA-256 terverifikasi" berarti berkas lengkap. Peramban yang tidak mendukung hal ini akan beralih ke unduhan biasa.
3. **Masih lambat atau sering terputus**: gunakan tautan "GitHub langsung" di samping tombol dan berikan ke pengelola unduhan multi-thread seperti IDM atau aria2.
4. **Halaman unduhan sama sekali tidak terbuka**: langsung ke [GitHub Releases](https://github.com/hajisensai/Fushi/releases) dan pilih berkas untuk platform Anda (nama berkas tercantum di artikel [Android](/faq/android-install.id), [Windows](/faq/windows-install.id), [macOS](/faq/macos-install.id), dan [Linux](/faq/linux.id)). iOS tidak punya berkas untuk diunduh — dipasang lewat TestFlight, lihat [Bagaimana cara memasang versi iOS?](/faq/ios-limits.id).

Setelah Fushi terpasang, Anda tidak lagi memerlukan halaman unduhan: Fushi memeriksa pembaruan sendiri, dan di **Pengaturan → Sistem dan tentang → Pembaruan aplikasi**, "Sumber unduhan pilihan" bisa berupa "Otomatis (disarankan)", "Mirror Cloudflare", atau "GitHub langsung"; jika sumber itu tidak tersedia, Fushi otomatis beralih ke yang lain.

Paket rekomendasi 9,5 GB punya tautan bagian berkas dan unduhan paket penuh tersendiri, lihat [Apa itu paket rekomendasi?](/faq/pack.id).
