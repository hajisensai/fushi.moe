---
title: "Bagaimana menghubungkan Fushi ke Anki? Apa yang perlu dipasang di PC, Android, dan iPhone?"
description: "Secara default Fushi memakai Ulasan Fushi bawaan, tanpa perlu Anki. Jika Anda lebih suka tetap memakai Anki: di Windows / macOS / Linux pasang Anki desktop plus add-on AnkiConnect, di Android pasang AnkiDroid, di iOS pasang AnkiMobile, lalu tekan \"Buat dek Lapis\" di Pengaturan → Pembuatan Kartu pada Fushi. Kartu yang dibuat saat Anki tertutup menunggu di Kartu tertunda; Anda juga bisa menyinkronkan langsung ke server Anki tanpa memasang Anki."
category: "Ulasan & pembuatan kartu"
order: 57
date: 2026-11-30
lang: id
---

Secara default Fushi memakai [Ulasan Fushi](/faq/srs.id) bawaan: kartu yang Anda buat langsung masuk ke dek miliknya, tanpa perlu memasang Anki dan tanpa menghubungkan apa pun. Artikel ini untuk Anda yang lebih suka tetap memakai Anki (AnkiDroid, AnkiMobile, atau Anki desktop).

## Jika Anda lebih suka tetap memakai Anki

Fushi mengirim kartu ke tiga klien Anki; pasang yang sesuai dengan perangkat Anda:

- **Windows / macOS / Linux**: pasang Anki, lalu add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (saat Anki berjalan, "Instal AnkiConnect" di pengaturan pembuatan kartu Fushi akan mengunduhnya dan menyerahkannya ke Anki — konfirmasi dan mulai ulang saat Anki memintanya). Biarkan Anki terbuka saat membuat kartu, atau aktifkan "Jalankan Anki saat Fushi dimulai" di pengaturan pembuatan kartu agar tidak perlu melakukannya sendiri.
- **Android**: pasang AnkiDroid.
- **iOS**: pasang AnkiMobile.

Ketuk "Pakai Anki saja…" pada langkah "Cara mengulas" di wizard awal, atau setel "Tujuan mining" ke **Anki** di **Pengaturan → Pembuatan Kartu**; setelah terhubung, "Buat dek Lapis" menyiapkan dek dengan tipe catatan Lapis bawaan hanya dengan satu ketukan.

Setelah itu, setiap kali Anda mencari kata saat menonton, membaca, atau bermain game, tombol plus di samping definisi membuat kartu berisi kalimat asli, tangkapan layar / klip video, dan audio asli.

Kartu dengan klip video membutuhkan tipe catatan yang bisa memutar video: jika Anda memakai templat sendiri (Kiku dan sejenisnya), bukan dek Lapis yang dibuat Fushi, tekan "Aktifkan / perbarui" di "Adaptasi pemutaran video" pada **Pengaturan → Pembuatan Kartu** untuk menyesuaikannya (cadangan dibuat lebih dulu dan templat asli bisa dipulihkan); tipe catatan yang belum disesuaikan akan beralih ke GIF + audio.

## Bagaimana jika Anki tertutup atau tidak terjangkau?

Kartu yang dibuat saat Anki tidak terjangkau tidak hilang: kartu masuk ke **Kartu tertunda** di perangkat dan dikirim otomatis saat Anki terjangkau lagi; Anda juga bisa menekan "Kirim semua" di **Pengaturan → Pembuatan Kartu → Kartu tertunda**. Untuk mengumpulkan sekelompok kartu lalu mengirimnya sekaligus, aktifkan "Mining batch".

Dua cara lain untuk membuat kartu di perangkat tanpa Anki:

- **Menyerahkan kartu ke perangkat lain**: setelah ponsel dipasangkan lewat [Fushi Interconnect](/faq/interconnect.id), aktifkan "Kirim kartu ke server Fushi Interconnect" dan kartu masuk ke Anki di komputer Anda; saat komputer mati, kartu menunggu di ponsel dan dikirim begitu komputer terjangkau. Dengan sinkronisasi cloud (Google Drive, WebDAV, dan sebagainya), Anda bisa mengaktifkan "Terima kartu dari perangkat lain" di perangkat yang memiliki Anki, dan kartu yang dibuat di tempat lain akan diserahkan kepadanya lewat sinkronisasi.
- **Sinkronisasi langsung ke server Anki**: **Pengaturan → Pembuatan Kartu → Sinkronisasi Anki (tanpa Anki)** — aktifkan "Sinkronkan kartu langsung ke Anki", masukkan server sinkronisasi yang Anda host sendiri beserta akunnya, lalu "Masuk dan unduh koleksi". Mengosongkan server berarti AnkiWeb — tetapi ketentuan AnkiWeb hanya mengizinkan klien resmi untuk menyinkronkan; Fushi mengidentifikasi dirinya dengan jujur, sehingga AnkiWeb dapat menolak koneksi atau mengambil tindakan terhadap akun Anda. Server sinkronisasi yang di-host sendiri tidak memiliki batasan semacam itu.

## Bagaimana cara kembali ke Ulasan Fushi?

Fushi punya ulasan dengan pengulangan berjarak sendiri (tab **Ulasan**). Pilih **Ulasan Fushi** sebagai "Tujuan mining" di **Pengaturan → Pembuatan Kartu** dan kartu langsung masuk ke dek milik Fushi. Fitur ini berjalan di kelima platform, mengimpor file Anki `.apkg` / `.colpkg`, dan mengekspor `.apkg`; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id).
