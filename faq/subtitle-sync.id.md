---
title: "Subtitle tidak cocok dengan gambar (terlalu cepat atau terlambat) — apa yang harus dilakukan?"
description: "Jika subtitle bergeser beberapa detik yang tetap sepanjang video, subtitle dan video adalah versi yang berbeda (BD vs. WEB, dengan atau tanpa OP); jika pergeserannya bertambah seiring episode, frame rate-nya berbeda. Pemutar Fushi punya “Sinkron subtitle” dengan penggeser, perataan otomatis, dan penyelarasan waveform, diingat per episode; menu subtitle juga bisa menyelaraskan ke subtitel tertanam atau mengatur ulang waktu baris demi baris dengan model suara."
category: "Dasar subtitle & video"
order: 240
date: 2026-11-30
lang: id
---

Subtitle eksternal tidak dibuat untuk berkas video Anda secara persis, jadi ketidakcocokan itu wajar. Pertama, kenali jenis ketidakcocokannya, lalu perbaiki sesuai jenisnya.

## Dua jenis pergeseran

**Pergeseran tetap**: dari awal sampai akhir, subtitle lebih awal (atau lebih lambat) dari suara sebesar beberapa detik yang sama. Penyebabnya adalah subtitle dan video merupakan **versi yang berbeda**:

- edisi Blu-ray dan TV / WEB berbeda — versi BD bisa menambahkan beberapa detik layar hitam, menghilangkan transisi jeda iklan, atau dibuka dengan atau tanpa adegan pembuka sebelum OP;
- satu versi memotong OP / ED sementara subtitle dibuat untuk versi lengkap.

**Pergeseran yang membesar**: tepat di awal, tetapi terlambat dua atau tiga detik setelah dua puluh menit. Itu adalah **frame rate** — subtitle dibuat untuk versi PAL 25 fps sedangkan video 23,976 fps, atau sebaliknya; selisih beberapa frame per menit menumpuk menjadi detik di akhir. Offset tetap tidak bisa memperbaikinya; subtitle perlu diregangkan.

Ada kasus ketiga: **hanya sebagian baris yang meleset** — subtitle itu sendiri waktunya buruk, cari yang lain.

## Menyesuaikan di Fushi

Pengaturan cepat pemutar memiliki “Sinkron subtitle”:

- **Penggeser / langkah**: geser, atau ubah dalam langkah ±100 ms dan sejenisnya. Subtitle terlalu awal → geser ke positif (tunda); terlambat → negatif. Samakan saat sebuah dialog dimulai dengan saat subtitle muncul, selesai.
- **Sejajarkan subtitle otomatis**: biarkan Fushi menghitung offset.
- **Penyelarasan waveform** (video lokal): membuka seluruh waveform audio dengan awal setiap baris digambar sebagai garis; geser ke samping dan letakkan garis pada puncak suara. Melakukannya sekali dengan mata lebih baik daripada coba-coba dengan penggeser; di ponsel waveform mungkin tidak bisa dibuat — gunakan penggeser di sana.

Offset **diingat per episode**: berganti episode atau membuka ulang tetap mempertahankannya. Pembuatan kartu juga memotong audio dan gambar dengan offset yang sudah diterapkan, sehingga kartu tidak pernah mengambil baris di sebelahnya.

**Meja kerja subtitle** di menu subtitle pemutar (halaman layar penuh sejak 3.4.0) punya dua alat penyelarasan lagi:

- **Selaraskan ke subtitel tertanam** (video lokal): ketika video membawa trek subtitle teks sendiri (bahkan yang berbahasa Inggris), awal baris-barisnya dipakai sebagai acuan untuk mengatur waktu subtitle eksternal Anda. Jika tidak cocok (episode salah, potongan berbeda), tidak ada yang berubah. Ketika unduhan anime mencocokkan subtitle untuk video dengan trek tertanam, subtitle itu sudah pernah diselaraskan dengan cara ini.
- **Atur ulang waktu dengan model suara**: pengenalan suara di perangkat mendengarkan episode dan mengatur ulang waktu setiap baris, menghasilkan berkas subtitle baru — memperbaiki offset tetap sekaligus pergeseran frame rate dan pergeseran segmen di bawah, tanpa mengubah satu karakter pun dari teks maupun urutannya. Anda perlu mengunduh model suara dan memilih bahasa ucapan yang benar terlebih dahulu, dan satu episode penuh memakan waktu.

## Masih bergeser setelah diselaraskan

Maka masalahnya frame rate dan offset tetap tidak akan menolong. Pilihan:

- coba **Atur ulang waktu dengan model suara** di meja kerja subtitle dulu — ia mengatur waktu setiap baris alih-alih mengandalkan satu offset;
- ambil subtitle di [Jimaku](https://jimaku.cc) **untuk versi video Anda** — entri sering mencantumkan versi BD dan WEB, dan nama berkas menunjukkan yang mana;
- atau cari versi video yang cocok dengan subtitle;
- untuk memperbaikinya sendiri, gunakan [Aegisub](https://aegisub.org/) atau [Subtitle Edit](https://www.nikse.dk/subtitleedit): “konversi frame rate” atau “sinkronisasi dua titik” meregangkan subtitle ke panjang yang benar; lalu impor kembali.

## Memilih versi yang tepat sejak awal menghemat repot

Jika subtitle yang dicocokkan unduhan anime Fushi dengan “Sertakan subtitle” tidak pas, tambahkan satu secara manual: periksa apakah nama rilisnya menyebut **BDRip** atau **WEB-DL** ([cara membaca nama rilis](/faq/release-names.id)) dan impor versi yang sesuai dari Jimaku.
