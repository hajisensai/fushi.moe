---
title: "Fushi stabil vs. beta vs. debug: mana yang mendapat fitur terbaru?"
description: "Rilis stabil sudah diuji dan terbit setiap beberapa minggu — pilihan yang disarankan untuk penggunaan sehari-hari. Build debug dibuat otomatis setelah setiap penggabungan kode, sehingga fitur baru dan perbaikan tiba di sana lebih dulu, tetapi belum diuji sepenuhnya. Beta adalah pra-rilis yang diterbitkan manual sebelum rilis stabil. Halaman unduhan menawarkan Stabil dan Debug; setelah terpasang, Anda dapat berpindah di antara ketiganya di Pengaturan → Sistem dan tentang → Pembaruan aplikasi → «Saluran Pembaruan»."
category: "Instalasi & pengaturan"
order: 42
date: 2026-11-30
lang: id
---

Untuk penggunaan sehari-hari, pasang **Stabil**. Jika Anda ingin fitur baru begitu tersedia dan tidak keberatan melaporkan bug, pasang **Debug**. Bagian atas [halaman unduhan](/id/download) dapat dipakai untuk berpindah di antara dua saluran ini.

| | Stabil | Beta | Debug |
|---|---|---|---|
| Asal | Sekumpulan perubahan yang sudah diuji, diterbitkan manual setiap beberapa minggu | Pra-rilis yang diterbitkan manual sebelum rilis stabil berikutnya | Dibangun otomatis setelah setiap penggabungan, hampir setiap hari |
| Fitur baru | Menunggu rilis stabil berikutnya | Satu langkah di depan stabil | **Tiba di sini lebih dulu** |
| Stabilitas | Sudah melalui satu putaran pengujian | Hampir final, dalam masa uji coba | Belum diuji sepenuhnya; Anda mungkin menemui bug yang baru muncul kemarin |
| Cara mendapatkan | Halaman unduhan, «Stabil» | Beralih ke «Beta» di dalam aplikasi | Halaman unduhan, «Debug», atau beralih ke «Debug» di dalam aplikasi |
| Untuk siapa | Orang yang hanya ingin menonton dan membaca dengan tenang | Orang yang ingin rilis berikutnya lebih awal tanpa memperbarui setiap hari | Orang yang ingin hal baru segera dan akan melaporkan bug |

Nomor versi debug mengandung `debug` (misalnya `3.4.2-debug.33327`); nomor versi beta mengandung `beta`.

## Berpindah saluran

- **Sebelum memasang**: pilih «Stabil» atau «Debug» di bagian atas [halaman unduhan](/id/download), lalu unduh paket untuk platform Anda. Debug hanya punya satu paket arm64 di Android, lihat [Bagaimana cara memasang Fushi di Android?](/faq/android-install.id); di iOS kedua saluran melalui TestFlight.
- **Setelah memasang**: buka **Pengaturan → Sistem dan tentang → Pembaruan aplikasi** dan pilih «Stabil», «Beta», atau «Debug» di bawah «Saluran Pembaruan»; «Periksa pembaruan» lalu mencari versi baru di saluran itu. Flatpak Linux mengikuti branch yang Anda pasang — untuk mengganti saluran, pasang branch lainnya, lihat [Apakah Fushi bisa berjalan di Linux?](/faq/linux.id).

Ekspor cadangan di **Pengaturan → Sinkronisasi & Cadangan** sebelum berpindah. Biasanya data Anda ikut terbawa, tetapi build debug mungkin sudah meningkatkan format basis data; build stabil yang lebih lama tidak dapat membuka basis data yang sudah ditingkatkan, dan pembaruan di dalam aplikasi tidak pernah membawa Anda kembali ke versi seperti itu. Jadi setelah kembali dari Debug ke Stabil, Anda sering tidak mendapat pembaruan sampai rilis stabil berikutnya; di Android Anda juga tidak bisa memasang versi lama di atas versi yang lebih baru — untuk kembali, buat cadangan, copot pemasangan, pasang versi lama, lalu impor cadangan.

## Tips untuk pengguna debug

- Jika FAQ menyebut sebuah fitur «khusus debug», fitur itu belum sampai ke stabil; rilis stabil berikutnya akan memuatnya secara otomatis.
- Mengalami masalah? Periksa dulu apakah Anda memakai build terbaru — bug debug sering diperbaiki keesokan harinya, jadi perbarui lalu coba lagi.
- Saat melapor, sertakan versi (Pengaturan → Sistem dan tentang → Tentang) dan langkah untuk mereproduksi; cara termudah adalah «Masukan» di dalam aplikasi, lihat [Di mana saya melaporkan bug?](/faq/feedback.id).
- Cadangan tidak pernah merugikan: ekspor satu di Pengaturan → Sinkronisasi & Cadangan, atau aktifkan sinkronisasi cloud / [Fushi Interconnect](/faq/interconnect.id).
