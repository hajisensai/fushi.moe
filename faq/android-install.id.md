---
title: "Bagaimana cara memasang Fushi di Android? Arsitektur APK mana yang harus dipilih?"
description: "Di Android, unduh APK Android (arm64) — yang cocok untuk hampir semua ponsel — pada Android 8.0 atau lebih baru. Perangkat 32-bit lama memakai arm32, emulator dan tablet x86 memakai x86_64, dan saluran debug hanya punya satu paket arm64. Setelah itu aplikasi memeriksa pembaruan sendiri dan memilih paket yang tepat untuk perangkat Anda, sehingga Anda bisa langsung menonton anime, membaca light novel, mencari kata, membuat kartu, dan mengulasnya."
category: "Instalasi & pengaturan"
order: 41.2
date: 2026-11-30
lang: id
---

Fushi untuk Android tidak tersedia di toko aplikasi mana pun; Anda mengunduh APK dari [halaman unduhan](/id/download) lalu memasangnya. Syarat minimumnya **Android 8.0 (API 26)** — sistem yang lebih lama tidak bisa memasangnya (versi 3.4.1 menaikkan syaratnya dari Android 7.0; perangkat Android 7.x tertahan di versi sebelumnya).

## APK mana yang harus saya unduh?

Di bawah "Stabil", halaman unduhan punya tiga baris Android. Perbedaannya hanya pada arsitektur CPU:

| Baris di halaman unduhan | Nama file berakhir dengan | Untuk siapa |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | Sebagian besar ponsel |
| Android (arm32) | `-armeabi-v7a.apk` | Perangkat 32-bit lama |
| Android (x86_64) | `-x86_64.apk` | Emulator / tablet x86 |

Jika tidak yakin, pilih **arm64**: ponsel, tablet, dan sebagian besar pembaca e-ink dalam beberapa tahun terakhir adalah ARM 64-bit. Hanya jika tidak bisa dipasang (sistem menyatakan tidak kompatibel dengan perangkat, gagal mengurai paket, dan sebagainya) coba arm32. Jika Anda menjalankan Fushi di emulator Android pada PC, pilih x86_64.

Beralih ke "Debug" dan Android hanya punya **satu paket arm64** (nama file berakhir dengan `-debug.apk`), jadi tidak ada yang perlu dipilih; perangkat 32-bit lama dan emulator x86 tidak bisa memasang build debug dan sebaiknya memakai paket stabil yang sesuai. Untuk perbedaan antarsaluran, lihat [Build stabil, beta, dan debug](/faq/channels.id).

## Langkah pemasangan

1. Buka [halaman unduhan](/id/download) di peramban ponsel Anda dan klik "Unduh" pada baris yang tepat. Halaman ini mengunduh dalam potongan paralel dan memeriksa SHA-256; "SHA-256 terverifikasi" berarti file lengkap. Jika koneksi lambat, gunakan "tautan langsung GitHub" di sebelahnya; lihat [Unduhan lambat atau tidak bisa dibuka](/faq/download.id). Anda juga bisa mengunduh di komputer lalu menyalinnya ke ponsel.
2. Buka APK yang diunduh. Saat pertama kali memasang aplikasi dari peramban atau pengelola file, sistem meminta Anda mengizinkan "pasang aplikasi tidak dikenal"; ikuti petunjuk untuk mengaktifkannya, kembali lalu ketuk Pasang. Redaksinya berbeda antarprodusen, dan sebagian menjalankan pemindaian keamanan tambahan — pilih untuk melanjutkan pemasangan.
3. Buka Fushi. Peluncuran pertama memulai panduan awal: pilih bahasa antarmuka dan tema, pilih fitur yang Anda inginkan, unduh paket yang direkomendasikan, dan pilih "Cara mengulas" (bawaannya **Ulasan Fushi**: tidak perlu memasang apa pun lagi, dan kartu yang Anda buat langsung masuk ke ulasan; untuk tetap memakai Anki, ketuk "Pakai Anki saja…" dan hubungkan AnkiDroid). Lihat [Saya menutup panduan awal di tengah jalan. Bagaimana membukanya lagi?](/faq/onboarding.id)

Paket yang direkomendasikan (kamus bahasa Jepang + pustaka audio pelafalan bahasa Jepang / Inggris) berukuran sekitar 9,5 GB. Sebelum mengunduhnya di ponsel, pastikan ruang penyimpanan cukup dan sebaiknya gunakan Wi-Fi. Jika Anda belajar bahasa lain, Anda bisa melewatkannya dan mengimpor kamus Anda sendiri; lihat [Apakah hanya untuk bahasa Jepang?](/faq/languages.id)

## Bagaimana pembaruan bekerja di Android?

Anda tidak perlu kembali ke halaman unduhan setiap kali. Fushi memeriksa versi baru sendiri; di **Pengaturan → Sistem dan tentang → Pembaruan aplikasi** ada:

- **Saluran Pembaruan**: Stabil / Beta / Debug.
- **Sumber unduhan pilihan**: Otomatis (disarankan) / Mirror Cloudflare / GitHub langsung; jika yang Anda pilih tidak tersedia, aplikasi beralih otomatis.
- **Periksa pembaruan**: periksa sekarang; "Lihat catatan perubahan" menunjukkan apa yang berubah di tiap versi.
- **Pasang pembaruan otomatis**: jika aktif, versi baru diunduh dan pemasang diluncurkan otomatis.

Pembaruan di dalam aplikasi **memilih paket sesuai arsitektur perangkat Anda**: jika arm64 terpasang, Anda terus mendapat arm64, tidak pernah yang salah. Saat pertama kali memperbarui dari dalam aplikasi, sistem menampilkan "Izinkan menginstal pembaruan" — Android mengharuskan setiap aplikasi yang memasang APK diotorisasi secara terpisah. Izinkan Fushi memasang aplikasi di pengaturan sistem, kembali lalu ketuk "Coba instal lagi".

## Apakah berfungsi di tablet dan pembaca e-ink?

Ya. Tablet Android memakai APK yang sama; tata letak menyesuaikan lebar layar, sehingga menonton anime lanskap maupun membaca dua kolom sama-sama bisa. Dengan keyboard atau gamepad terpasang, Anda bisa berpindah di sebagian besar halaman dengan tombol panah dan mengonfirmasi.

Di pembaca e-ink berbasis Android (Boox, iReader, dan sejenisnya), untuk light novel dan manga buka **Pengaturan → Tampilan → Tema** dan aktifkan "Mode E-ink": tema hitam-putih murni tanpa animasi dengan sorotan berbentuk garis, yang mengurangi bayangan saat layar e-ink menyegarkan. Pengaturan pencarian juga punya "Gulir popup seketika"; keduanya bersama-sama banyak mengurangi penyegaran. Perangkat ini sebagian besar juga ARM 64-bit, jadi ambil paket arm64; beberapa model lama 32-bit — beralihlah ke arm32 jika tidak bisa dipasang.

## Pertanyaan umum dan jebakan

- **Versi stabil dan debug tidak bisa dipasang berdampingan.** Keduanya aplikasi yang sama (nama paket sama): memasang debug menggantikan stabil dan mempertahankan data Anda, dan sebaliknya.
- **Kembali ke versi lama tidak bisa dipasang.** Android tidak mengizinkan memasang paket dengan kode versi lebih rendah di atas yang lebih tinggi, jadi kembali dari build debug yang lebih baru ke versi stabil yang lebih lama ditolak. Satu-satunya cara adalah mengekspor cadangan di **Pengaturan → Sinkronisasi & Cadangan**, mencopot pemasangan, memasang versi lama, lalu mengimpor cadangan. Itulah sebabnya Anda harus mengekspor cadangan sebelum berganti saluran.
- **Mencopot pemasangan menghapus data Anda.** Di Android, basis data Fushi (progres membaca, catatan belajar, pengaturan) serta kamus dan buku yang Anda impor berada di penyimpanan aplikasi sendiri dan terhapus saat dicopot; hanya file asli yang Anda rujuk langsung dari penyimpanan ponsel, seperti video, tetap di tempatnya. Selalu buat cadangan sebelum mencopot, atau siapkan cadangan cloud / [cadangan interkoneksi](/faq/interconnect.id).
- **Lokasi pustaka**: secara bawaan di penyimpanan internal aplikasi, di luar jangkauan pengelola file dan aplikasi pembersih (basis data selalu di internal). Versi 3.4.0 menaruh pustaka pemasangan baru di penyimpanan eksternal `Android/data/…/files/data`, folder yang bisa terhapus tanpa sengaja oleh pengelola file, komputer, dan aplikasi pembersih; sejak 3.4.1 kembali ke internal, dan pemasangan yang pustakanya masih di eksternal mendapat satu kali pemberitahuan di beranda untuk memindahkannya kembali ke penyimpanan internal, atau Anda bisa memindahkannya nanti di **Pengaturan → Penyimpanan**. Untuk buku yang filenya sudah hilang, mengimpor ulang file aslinya memulihkannya di tempat sejak 3.4.2, dengan progres dan statistik tetap utuh.
- **Membuka dari aplikasi lain**: di pengelola file, peramban, atau aplikasi obrolan, "Buka dengan" Fushi atau "Bagikan" EPUB / PDF / TXT / CBZ ke Fushi, dan file langsung diimpor lalu dibuka.
- **Ulasan mana yang dipakai**: bawaannya ulasan bawaan Fushi; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id) **Jika Anda lebih suka tetap memakai Anki**: di Android itu berarti AnkiDroid. Pasang AnkiDroid dari toko aplikasi dulu, lalu ketuk "Pakai Anki saja…" di panduan awal, atau ubah "Tujuan mining" ke Anki di **Pengaturan → Pembuatan Kartu**, dan hubungkan; lihat [Bagaimana menghubungkan Anki?](/faq/anki.id)
- **Fitur khusus desktop**: penangkapan teks / suara Galgame hanya untuk Windows; di ponsel Anda bisa memainkan game PC Anda lewat [streaming game](/faq/game-streaming.id). Jika pustaka Anda besar dan Anda tidak ingin mengimpornya lagi di ponsel, jadikan komputer sebagai host [Interkoneksi Fushi](/faq/interconnect.id) lalu telusuri dan streaming dari ponsel.

Untuk platform lain, lihat [Bagaimana cara memasang Fushi di Windows?](/faq/windows-install.id) dan [Bagaimana memasang versi iOS, dan mengapa beberapa fitur tidak ada?](/faq/ios-limits.id); untuk perbandingan semua platform, lihat [Platform apa saja yang didukung?](/faq/platforms.id)
