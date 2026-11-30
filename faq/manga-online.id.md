---
title: "Bagaimana cara membaca manga Jepang secara online di Fushi dan memakai OCR untuk mencari kata serta membuat kartu?"
description: "Dengan ekstensi sumber manga terpasang, temukan serial di Jelajah lalu ketuk bab untuk membacanya secara online, atau tambahkan ke rak dan unduh bab-babnya. Setelah OCR di perangkat membaca balon kata, ketuk teksnya untuk mencari kata dan membuat kartu Anki. Tersedia di Windows, macOS, Android, dan Linux (iOS tidak punya sumber manga online); kalau tidak mau repot dengan ekstensi, katalog Mokuro bawaan sudah dilengkapi data OCR."
category: "Manga"
order: 70
date: 2026-11-30
lang: id
---

Kamu perlu memasang setidaknya satu ekstensi sumber manga terlebih dahulu (lihat [Apa itu ekstensi Mihon / Aniyomi?](/faq/mihon.id)). Tersedia di Windows, macOS, Android, dan Linux; sesuai aturan App Store, versi iOS tidak punya sumber manga online.

## Temukan → baca online atau tambahkan ke rak

Buka **Jelajah → Sumber** (tab "Sumber" di pustaka manga berfungsi sama), pilih "Manga" lalu buka sebuah sumber: ada **Populer / Terbaru / Cari**; halaman "Jelajahi" juga mencantumkan serial populer, berperingkat tinggi, dan sedang tren, lalu mencocokkannya dengan sumber yang kamu aktifkan.

Buka sebuah serial dan **ketuk bab untuk membacanya secara online**, tanpa perlu mengunduh dulu. Untuk serial yang kamu ikuti, gunakan **Tambah ke rak manga**: serial itu akan berada di rak seperti manga lokal, dengan daftar bab yang mengikuti situs sumbernya.

## Mengunduh bab

Untuk membaca secara offline, atau agar seluruh bab dikenali, unduh bab tersebut: "Unduh" di samping bab, atau "Unduh semua". Dengan "Unduh otomatis bab baru" aktif, bab baru diambil begitu situs menerbitkannya. Progresnya ada di **Jelajah → Unduhan**, dan antrean unduhan bisa dijeda lalu dilanjutkan.

## Mengenali teks (OCR)

Halaman manga berupa gambar, jadi teks di dalam balon harus dikenali dulu sebelum bisa diketuk. Pengenalan berjalan di perangkat; pertama kali, tekan "Unduh model" di pengaturan **OCR Manga** (kalau unduhan gagal, ada juga "impor model lokal").

- **Bab yang sudah diunduh**: tekan **Kenali bab ini**, atau "Kenali semua yang diunduh"; dengan "Kenali setelah unduhan" dicentang, bab dikenali begitu selesai diunduh.
- **Mengenali sambil membaca**: atur "Pemicu OCR" pembaca ke **Saat dibuka**, maka saat sebuah volume atau bab dibuka, pengenalan berjalan di latar belakang mulai dari halaman saat ini, dengan progres di pojok kanan atas. Bab yang dibaca secara online juga dikenali halaman demi halaman dari posisimu, hanya saja hasilnya tidak disimpan; unduh bab tersebut untuk memproses seluruh volume.
- **Mesin lain**: di "Mesin OCR default" kamu juga bisa memilih OCR bawaan perangkat (tidak perlu mengunduh model, tetapi jelas lebih buruk pada balon vertikal dan tulisan tangan; di iOS / macOS, Apple Vision menangani teks vertikal) atau Google Lens (online — gambar halaman diunggah ke Google). Jika host [Interkoneksi Fushi](/faq/interconnect.id) sudah disiapkan, kamu bisa menyerahkan pekerjaan ke server Interkoneksi Fushi yang dipasangkan, sehingga ponsel sama sekali tidak mengunduh model. Di Windows, model lokal dapat memakai GPU.

Setelah dikenali, buka bab dan **ketuk teks di dalam balon untuk mencarinya**; tombol plus membuat kartu yang membawa gambar halaman ini. Membaca panel demi panel, strip teks dialog, zoom balon di tempat, peningkatan resolusi dengan AI, dan baca-nyaring berfungsi sama seperti manga lokal, lihat [artikel manga lokal](/faq/manga-local.id); progres OCR seluruh volume ada di **Tugas OCR** pada bilah atas rak manga.

## Lewati ekstensi: katalog Mokuro bawaan

Di antara sumber manga ada **katalog Mokuro bawaan**: manga yang disiapkan komunitas dan sudah disertai data OCR (`.mokuro`). Pilih volume, unduh, lalu langsung baca dan ketuk — tanpa langkah pengenalan.

## Situasi umum

- **Situs perlu login**: menu sumber punya "Masuk"; masuklah di situs, lalu ketuk "Selesai" untuk menyimpan sesi. Di desktop kamu juga bisa memakai "Impor dari browser", yang membawa sesi dari browser sistem melalui ekstensi browser Fushi.
- **Bab terkunci**: bab yang dijual atau disewakan situs belum bisa dibuka dengan login di dalam aplikasi.
- **Hasil pengenalan berantakan / balon terlewat**: tulisan tangan vertikal dan font dekoratif punya akurasi terbatas; coba sumber dengan hasil pindai yang lebih baik, atau periksa apakah katalog Mokuro punya judul yang sama.
- **Verifikasi situs / tidak ada yang ditemukan**: lihat [situasi umum di artikel ekstensi](/faq/mihon.id).
