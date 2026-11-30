---
title: "Bagaimana cara memasang Fushi di macOS? Apakah bisa di Mac Intel?"
description: "Fushi untuk macOS hanya mendukung Apple Silicon (seri M) dan membutuhkan macOS 13.4 atau lebih baru; Mac Intel tidak lagi didukung. Ekstrak unduhan, seret ke Applications, dan jika Gatekeeper memblokir peluncuran pertama, klik “Tetap Buka” di Privasi & Keamanan. Setelah itu aplikasi memperbarui dirinya sendiri, dan menonton anime, membaca, mencari kata, membuat kartu, serta mengulasnya berjalan sama seperti di platform lain."
category: "Instalasi & pengaturan"
order: 41.3
date: 2026-11-30
lang: id
---

Periksa chip Anda dulu: Fushi untuk macOS **hanya mendukung Apple Silicon** (M1 / M2 / M3 / M4 dan chip seri M lainnya) — **Mac Intel tidak lagi didukung**. Dibutuhkan **macOS 13.4 atau lebih baru**.

Tidak yakin Mac Anda yang mana? Buka menu Apple di pojok kiri atas → “Tentang Mac Ini”. Jika baris “Chip” tertulis Apple M…, itu Apple Silicon; jika tertulis “Prosesor Intel …”, itu Mac Intel.

## Apakah saya masih bisa memasangnya di Mac Intel?

Sejak Oktober 2026, aplikasi macOS itu sendiri dan semua komponen native yang disertakan (P2P interkoneksi, mesin BitTorrent bawaan, sinkronisasi Anki, ffmpeg versi ramping, runtime ekstensi Mihon, dan seterusnya) hanya dibuat untuk arm64, dan pipeline rilis memiliki pemeriksaan yang memastikan tidak ada arsitektur lain yang terselip ke dalam aplikasi. Rilis sebelumnya adalah paket universal berisi kode Intel dan Apple Silicon; jalur itu sudah dihentikan. Versi baru tidak akan terbuka di Mac Intel, dan skrip build keluar dengan galat di host Intel, jadi membangunnya sendiri pun tidak bisa.

Alternatif bagi pengguna Mac Intel adalah menjadikan perangkat lain sebagai perangkat utama: ponsel dan tablet ([Android](/faq/android-install.id) atau [iOS](/faq/ios-limits.id)) sama-sama bisa. Untuk pustaka besar, simpan di PC Windows atau di [server Fushi](/faq/server.id) pada NAS, lalu gunakan [Fushi Interconnect](/faq/interconnect.id) untuk menelusuri, streaming, dan menyinkronkan progres dari ponsel atau tablet. Perlu dicatat, ekstensi peramban Fushi bekerja bersama aplikasi Fushi desktop yang berjalan di mesin yang sama (pencarian memakai kamus aplikasi), jadi di Mac Intel pun tidak membantu; lihat [Bagaimana cara mencari kata di peramban?](/faq/browser-lookup.id)

## Langkah instalasi

1. Di [halaman unduhan](/id/download), pilih “Stabil” atau “Debug” (lihat [Build stabil, beta, dan debug](/faq/channels.id)) lalu klik “Unduh” pada baris macOS. Baris itu tertulis “Hanya Apple Silicon (seri M)”; Anda mendapat berkas `.zip` yang SHA-256-nya diperiksa setelah unduhan selesai.
2. Klik dua kali zip untuk mengekstrak `fushi.app`. **Seret ke folder Applications** sebelum membukanya, jangan menjalankannya dari Downloads — pembaruan dalam aplikasi menggantikan aplikasi di mana pun ia berada, dan Applications adalah tempat paling sederhana untuk itu.
3. Peluncuran pertama membuka wizard pengenalan: pilih bahasa dan tema, pilih fitur, pasang paket yang direkomendasikan, dan pilih “Cara mengulas”. Bawaannya adalah **Ulasan Fushi**: tidak ada yang perlu dipasang lagi, dan kartu yang Anda buat langsung masuk ke ulasan; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id)
   - **Jika Anda lebih suka tetap memakai Anki**: klik “Pakai Anki saja…” pada langkah itu, lalu langkah berikutnya menghubungkan Anki dan memilih dek serta tipe catatan (di Mac itu berarti Anki desktop + add-on AnkiConnect; lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)).

Versi yang lebih baru di GitHub Releases juga menyertakan `.dmg` dengan nama yang sama di samping zip: buka dan seret fushi.app ke ikon Applications di sebelahnya. Aplikasi yang terpasang sama.

## Muncul “Apple tidak dapat memverifikasi…” saat peluncuran pertama — apa yang harus dilakukan?

Build macOS belum dinotarisasi oleh Apple (ditandatangani secara ad hoc), sehingga Gatekeeper memblokir peluncuran pertama dengan “Apple tidak dapat memverifikasi bahwa “fushi.app” bebas dari malware yang dapat merusak Mac Anda atau membahayakan privasi Anda”. Paketnya tidak rusak; Anda hanya perlu mengizinkannya sekali, dengan salah satu cara berikut:

1. Seret fushi.app ke Applications dan klik dua kali sekali (akan diblokir). Lalu buka **Pengaturan Sistem → Privasi & Keamanan**, gulir ke bawah, temukan fushi, klik “Tetap Buka”, lalu konfirmasi.
2. Atau jalankan ini di Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Setelah itu, klik dua kali seperti biasa.

Anda hanya perlu melakukannya sekali; pembaruan dalam aplikasi berikutnya tidak membutuhkannya lagi. Berkas dmg menyertakan file “打开说明 How to open.txt” dengan langkah yang sama.

## Izin sistem apa yang dibutuhkan?

Fushi hanya meminta izin saat Anda memakai fitur yang membutuhkannya; jika tidak dipakai, Anda tidak perlu memberi izin apa pun:

- **Aksesibilitas**: pencarian di luar aplikasi (memilih teks di aplikasi lain lalu menekan pintasan untuk mencarinya) harus membaca teks yang dipilih di aplikasi lain, jadi aktifkan Fushi di “Privasi & Keamanan → Aksesibilitas”. Tanpanya, pintasan hanya mencari teks di papan klip. Lihat [pencarian global](/faq/global-lookup.id) untuk cara pemakaiannya.
- **Perekaman Layar**: OCR layar pada bola melayang membutuhkan Fushi diizinkan di “Pengaturan Sistem → Privasi & Keamanan → Perekaman Layar”.

Izin ini bertahan setelah pembaruan dalam aplikasi, jadi Anda tidak perlu mencentangnya lagi setiap kali memperbarui.

## Pembaruan dan catatan lain

- **Pembaruan dalam aplikasi**: **Pengaturan → Sistem dan tentang → Pembaruan aplikasi** memungkinkan Anda berganti “Saluran Pembaruan”, memilih “Sumber unduhan pilihan”, dan “Periksa pembaruan”. Dengan “Pasang pembaruan otomatis” aktif, versi baru diunduh, menggantikan fushi.app di `/Applications`, lalu dibuka kembali; jika penggantian gagal, aplikasi dikembalikan ke versi lama, sehingga Anda tidak pernah berakhir dengan aplikasi setengah terpasang yang tidak bisa dibuka.
- **Memperbarui dari versi lama butuh satu langkah manual**: saat build menjadi khusus Apple Silicon, nama paket berubah dari `-macos.zip` menjadi `-macos-arm64.zip`. Pembaru di versi lama hanya mengenali nama lama, sehingga bisa menampilkan “Anda memakai versi terbaru”. Dalam kasus itu, unduh versi baru dari halaman unduhan sekali dan letakkan di Applications menimpa yang lama; setelah itu pembaruan otomatis bekerja normal.
- **Lokasi penyimpanan data**: di desktop, **Pengaturan → Penyimpanan → Lokasi penyimpanan data** memindahkan buku, manga, kamus, dan basis data ke drive eksternal atau folder lain, dan Fushi ikut memigrasikan path yang tersimpan di basis data. Paket yang direkomendasikan sekitar 9,5 GB, jadi layak dipertimbangkan jika drive internal Mac Anda kecil.
- **Penangkapan galgame hanya untuk Windows**: di Mac, halaman “Game” adalah klien streaming — ia dapat menjalankan game di PC Windows yang dipasangkan dan men-streaming-nya ke Mac; lihat [streaming game](/faq/game-streaming.id).

Untuk platform lain, lihat [Bagaimana cara memasang Fushi di Windows?](/faq/windows-install.id) dan [Bagaimana cara memasang versi iOS, dan mengapa beberapa fitur tidak ada?](/faq/ios-limits.id); untuk semua perbedaan antarplatform, lihat [Platform apa saja yang didukung?](/faq/platforms.id)
