---
title: "Bisakah saya mencari kata di subtitle gambar seperti PGS Blu-ray atau VobSub DVD?"
description: "Bisa. Setelah “Kenali teks di layar saat dijeda” diaktifkan, Fushi menjalankan OCR saat Anda menjeda pada gambar subtitle di layar dan menaruh teksnya kembali di tempat yang sama, sehingga Anda bisa mengetuk kata untuk mencarinya dan membuat kartu Anki yang tetap membawa audio dan klip dari kalimat itu. “Ubah ke subtitle teks (OCR)” mengenali seluruh trek sekaligus agar Anda bisa mencari kata saat memutar. PGS, VobSub, dan DVB didukung, baik untuk pemutaran lokal maupun jarak jauh."
category: "Video"
order: 87
date: 2026-11-30
lang: id
---

Subtitle pada cakram Blu-ray, BDRip, dan DVD sering kali bukan teks, melainkan **gambar**: Blu-ray memakai PGS (`.sup`), DVD memakai VobSub (`dvd_subtitle`), dan siaran TV Eropa memakai subtitle DVB. Pemutar menggambar gambar-gambar itu langsung di atas video sehingga terlihat seperti subtitle teks, tetapi trek tersebut sama sekali tidak berisi data teks — pemutar biasa bisa menampilkannya, tetapi tidak bisa memilih atau mencari apa pun darinya.

Pendekatan Fushi adalah **OCR (pengenalan karakter optik)**: membaca karakter dari gambar subtitle dan mengubahnya menjadi teks yang bisa diketuk. Ada dua cara memakainya; pilih yang cocok untuk Anda. Untuk perbedaan antarformatnya, lihat [format subtitle](/faq/subtitle-formats.id) dan [subtitle tertanam, eksternal, dan hardsub](/faq/subtitle-types.id).

## Cara mengetahui bahwa itu subtitle gambar

Di menu subtitle pemutar, trek subtitle gambar memiliki ikon gambar, dan keterangannya berbunyi “Subtitle grafis · ditampilkan di video · jeda untuk cari kata (OCR)” atau “Subtitle gambar dikenali dengan OCR saat dijeda; ketuk kata untuk mencarinya. Gunakan "Ubah ke subtitle teks" di bawah untuk mencari kata saat diputar.” Setelah dipilih, pemutar tetap menggambar subtitle di atas video seperti biasa.

Subtitle teks (SRT / ASS / WebVTT, trek teks di dalam mkv) tidak membutuhkan semua ini — Anda bisa langsung mengetuk katanya.

## Opsi 1: jeda lalu ketuk kata

Pengenalan saat jeda nonaktif secara default (setiap jeda menjalankan OCR, dan dengan mesin Google Lens bingkainya diunggah), jadi aktifkan sekali saja: pertama kali Anda menjeda pada subtitle gambar, Fushi menampilkan “Subtitle gambar memerlukan OCR untuk ketuk-untuk-mencari” — ketuk **Aktifkan**. Atau atur “**Kenali teks di layar saat dijeda**” ke “Hanya subtitle gambar” di grup “Subtitle tertanam” pada **Pengaturan → Video → Subtitle** (“Semua video” juga memungkinkan Anda mencari teks yang tertanam di gambar dan papan tulisan dengan cara ini). Lalu:

1. Pilih trek subtitle gambar dan tonton seperti biasa;
2. Saat ingin mencari sesuatu, **jeda**. Fushi menangkap bingkai saat ini beserta gambar subtitle dan menjalankan OCR padanya; “Membaca subtitle…” muncul di bawah bilah atas;
3. Setelah selesai, muncul “Subtitle dikenali · ketuk sebuah kata”, dan teks hasil pengenalan ditaruh di atas gambar subtitle pada posisi aslinya. **Ketuk karakter mana pun untuk memulai pencarian dari situ**, dan popup pencarian yang sama seperti pada subtitle biasa akan muncul;
4. Ketuk tanda plus di popup untuk [membuat kartu](/faq/first-card.id). Kartunya sama dengan yang dibuat dari subtitle teks: **audio kalimat**, klip video / gambar animasi yang sinkron, dan tangkapan layar semuanya diambil dari waktu mulai dan selesai sebenarnya subtitle itu di layar.

Jika tidak ada subtitle di bingkai saat ini, muncul “Tidak ada teks subtitle di sini”.

Mode ini mengenali **hanya baris yang Anda butuhkan, saat Anda membutuhkannya**, jadi tidak ada waktu tunggu di awal; kekurangannya, Anda hanya bisa mencari saat dijeda, dan fitur yang bergantung pada lini masa teks lengkap — daftar subtitle, jeda otomatis — tidak tersedia.

## Opsi 2: ubah seluruh trek menjadi teks dan cari saat memutar

Untuk pengalaman yang persis sama dengan subtitle teks — mengetuk kata saat pemutaran, melompat antarbaris di daftar subtitle, jeda otomatis setelah setiap baris — ubah trek itu sekali:

1. Di menu subtitle, di bawah trek subtitle gambar, ada **Ubah ke subtitle teks (OCR)** (“Kenali seluruh trek sekali; lalu ketuk kata untuk mencarinya saat diputar”);
2. Dijelaskan bahwa setiap baris trek akan dikenali dengan pengaturan OCR Anda (sama dengan OCR manga) dan file besar butuh waktu untuk dibaca. Ketuk **Mulai**; untuk mengganti mesin pengenalan terlebih dahulu, ketuk **Pengaturan OCR**;
3. Kartu progres muncul di kiri atas: pertama “Menyiapkan mesin OCR…”, lalu mengenali sambil membaca trek subtitle (“Membaca x% · n baris siap, diputar bersamaan”), kemudian “Mengenali x/y”. **Baris di dekat posisi putar dikenali lebih dulu**, dan setiap baris yang sudah dikenali langsung menjadi subtitle yang bisa diketuk, sehingga Anda bisa mulai mencari sebelum seluruh trek selesai;
4. Kartu progres bisa **diciutkan** menjadi ikon kecil dengan cincin progres agar tidak menutupi gambar; ketuk batal jika ingin menghentikan;
5. Setelah selesai, hasilnya dilampirkan dan dipilih sebagai subtitle eksternal teks. Sejak itu ia menjadi subtitle eksternal biasa: ketuk kata untuk mencarinya, gunakan [daftar subtitle](/faq/video-shortcuts.id), jeda otomatis, penyesuaian waktu, dan subtitle sekunder.

Pengenalannya cepat: setiap gambar subtitle sudah berupa baris teks yang terpotong, jadi Fushi mengenalinya sebagai “satu baris teks” alih-alih memperlakukannya sebagai satu halaman manga utuh, menjalankan beberapa sesi pengenalan secara paralel, dan mengenali setiap gambar subtitle yang berbeda hanya sekali. Membaca trek subtitle berarti menelusuri seluruh file video sekali, jadi pada file besar, disk lambat, atau NAS, langkah itu butuh waktu.

## Akurasi dan mesin pengenalan

Pengaturan OCR sama dengan OCR manga (**Pengaturan → Model → OCR**, atau ketuk **Pengaturan OCR** pada kartu progres / dialog mulai untuk melompat ke sana). Pilihannya:

- **Otomatis (tidak pernah mengunggah ke Lens)**: mengutamakan mesin offline yang sudah Anda siapkan;
- **ONNX lokal**: sepenuhnya offline; model yang dipilih diunduh saat pertama dipakai, dan kecepatan serta akurasinya bergantung pada model dan perangkat keras;
- **OCR perangkat**: pengenalan teks bawaan sistem — tanpa unduhan, sepenuhnya offline, tidak ada yang diunggah;
- **Google Lens**: perlu koneksi dan mengunggah gambar ke Google, tanpa unduhan model;
- Dengan [Fushi Interconnect](/faq/interconnect.id), Anda juga bisa menyerahkan pekerjaan ini ke server Interconnect yang dipasangkan.

Subtitle berupa cetakan dan tata letaknya rapi, sehingga biasanya lebih mudah dibaca daripada balon dialog manga; tetapi huruf bergaya dengan garis tepi dan bayangan tebal, subtitle efek, dan subtitle yang menimpa latar yang ramai bisa menghasilkan karakter yang salah, dan subtitle dengan banyak furigana perlu diperiksa lebih teliti. Anda juga bisa mengaktifkan **Pengenalan AI** (juga di pengaturan OCR, nonaktif secara default): setelah pengenalan lokal, karakter yang tidak diyakininya (atau semuanya) dikirim ke model visi yang ditetapkan di “Pengaturan › AI” untuk dibaca ulang. Pembacaan ulang tidak pernah menahan hasil lokal — teks lokal muncul lebih dulu, lalu digantikan oleh hasil baca ulang saat kembali. Ini mengunggah gambar subtitle yang sudah dipotong ke penyedia yang Anda tetapkan, dan ditagih oleh mereka; tanpa penyedia yang ditetapkan, tidak ada yang dikirim.

Sebelum membuat kartu, periksa bahwa baris hasil pengenalan cocok dengan gambarnya; perbaiki karakter yang salah di editor kartu sebelum menyimpan.

## Pemutaran jarak jauh, menyamarkan subtitle, dan detail lain

- **Format yang didukung**: ketiga format subtitle gambar — PGS, VobSub, dan DVB — berfungsi baik untuk pencarian saat jeda maupun konversi seluruh trek.
- **Pemutaran jarak jauh juga bisa**: saat Anda menonton video di perangkat lain lewat Fushi Interconnect, host tersebut mengekstrak seluruh trek subtitle dan mengirimkannya kembali, sehingga ponsel Anda tidak perlu membaca seluruh film; saat memutar dari [server media](/faq/media-servers.id) atau alamat jaringan, trek diekstrak dari aliran. Setiap baris memiliki waktu mulai dan selesai yang sebenarnya, sehingga kartu tetap membawa audio kalimat. Host Interconnect yang sangat lama tidak bisa mengirim seluruh trek; konversi seluruh trek lalu melaporkan kegagalan, sedangkan pencarian saat jeda tetap berfungsi dengan waktu yang dicatat selama pemutaran.
- **Menyamarkan subtitle**: opsi “Samarkan subtitle” untuk latihan mendengar (buram / sembunyi) mengaburkan subtitle gambar tepat di tempat gambar subtitle berada, bukan mengaburkan seluruh bagian bawah layar — lihat [menggunakan subtitle sekunder sebagai jembatan](/faq/secondary-subtitle.id).
- **Pengenalan berjalan di CPU**: dalam pengujian, akselerasi GPU tidak memberi manfaat untuk gambar subtitle yang lebarnya berbeda di setiap baris, jadi OCR subtitle sengaja berjalan di CPU; baris “Mesin: …” pada kartu progres menunjukkan mesin yang benar-benar dipakai.
- **Konversi lama memiliki baris ganda**: versi awal konversi seluruh trek bisa mengulang baris yang sama beberapa kali dengan serpihan furigana yang tercampur. Ini sudah diperbaiki, tetapi subtitle hasil konversi lama tetap menyimpan hasil lama — cukup jalankan “Ubah ke subtitle teks” lagi.

## Utamakan subtitle teks bila ada

Seakurat apa pun, OCR tetaplah pengenalan. Jika Anda bisa menemukan subtitle teks bahasa Jepang untuk karya yang sama (kebanyakan anime punya di Jimaku), memakainya lebih sederhana — lihat [cara menemukan subtitle bahasa Jepang untuk anime](/faq/subtitle-download.id).

Jika Anda belum punya Fushi, unduh dari [halaman unduhan](/id/download).
