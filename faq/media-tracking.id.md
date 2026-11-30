---
title: "Bisakah Fushi menyinkronkan apa yang saya tonton dan baca ke AniList, MangaBaka, dan Bangumi? Bagaimana mengaktifkan pelacakan media, dan apa saja yang diunggah?"
description: "Bisa. «Pelacakan media» adalah modul opsional yang ditambahkan di Fushi 3.4 dan nonaktif secara default. Aktifkan di Pengaturan → Navigasi dan beranda → Modul fitur, lalu masuk ke Bangumi, AniList, atau MangaBaka di Pengaturan → Pelacakan media. Sejak itu, episode yang Anda tonton serta chapter / volume manga dan novel yang Anda baca di Fushi dikirim otomatis ke daftar Anda di situs-situs tersebut. Perangkat Anda berkomunikasi langsung dengan situs, data login disimpan terenkripsi di perangkat, dan karya yang ditandai pribadi tidak pernah diunggah. Ketiga situs berfungsi di Windows, macOS, Linux, dan Android; di iOS hanya Bangumi yang tersedia."
category: "Instalasi & pengaturan"
order: 57.95
date: 2026-11-30
lang: id
---

Bisa. Jika Anda mencatat anime yang ditonton dan buku yang dibaca di Bangumi, AniList, atau MangaBaka, modul **Pelacakan media** yang ditambahkan di versi 3.4 dapat memperbarui daftar itu untuk Anda. Selesaikan satu episode, satu chapter, atau satu volume di Fushi, dan progresnya otomatis masuk ke daftar Anda di situs-situs tersebut, sehingga Anda tidak perlu memperbaruinya secara manual.

Ini adalah **modul opsional dan nonaktif secara default**. Selama nonaktif, tidak ada yang dikirim ke satu pun situs ini.

## Situs mana saja dan apa yang dicatat

| Situs | Dapat melacak | Jenis yang aktif secara default | Login |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, novel, game | Semua | Token akses pribadi |
| **AniList** | Anime, manga, light novel | Anime | Daftarkan klien API AniList Anda sendiri satu kali, lalu tempel token dari halaman otorisasi |
| **MangaBaka** | Manga, novel | Manga, novel | Token akses pribadi |

Di «Situs per jenis media», Anda memilih untuk setiap jenis media situs mana yang sudah login yang menerima progres Anda. Misalnya, anime bisa dikirim hanya ke AniList sementara manga dikirim ke Bangumi dan MangaBaka.

Yang dikirim adalah **sejauh mana Anda sudah sampai**: episode untuk anime, chapter atau volume untuk manga dan novel, ditambah status daftar (sedang ditonton, selesai, dan seterusnya). Fushi selalu mengikuti beberapa aturan:

- **Progres tidak pernah turun**: jika sebuah situs sudah menampilkan progres lebih banyak daripada Fushi, progres itu tidak diturunkan.
- **Hati-hati dengan «selesai»**: sebuah entri hanya ditandai selesai ketika Anda sudah menamatkannya di Fushi dan jumlah total episode atau volume di situs sudah tercapai. Entri yang sudah ditandai selesai atau sedang diulang di situs tetap mempertahankan statusnya.

## Cara mengaktifkan

1. Buka **Pengaturan → Navigasi dan beranda → Modul fitur** dan aktifkan «Pelacakan media».
2. Di **Pengaturan → Pelacakan media** (pada grup «Koneksi»), masuklah:
   - **Bangumi**: ikuti tautan ke bgm.tv, buat token akses pribadi dengan izin tulis, lalu tempelkan.
   - **AniList**: AniList hanya menerbitkan token untuk klien API yang terdaftar, dan Fushi tidak menyertakan klien sendiri. Pertama kali, daftarkan sebuah klien di AniList (nama bebas, dengan URL pengalihan `https://anilist.co/api/v2/oauth/pin`) dan masukkan client ID-nya di Fushi. Fushi lalu membuka halaman otorisasi AniList; setujui dan tempelkan kembali token yang ditampilkan halaman itu. Client ID diingat, jadi login ulang nanti hanya memerlukan token baru.
   - **MangaBaka**: masuk ke mangabaka.org, buka Settings › API and apps, buat token akses pribadi (diawali `mb-` dan hanya ditampilkan sekali), lalu tempelkan.
3. Setelah itu tonton dan baca seperti biasa.

Bangumi tampil sebagai «Bawaan Fushi: bisa dimatikan, tetapi tidak bisa dihapus». AniList dan MangaBaka tampil sebagai «Disertakan dengan Fushi: bisa dimatikan atau dihapus», jadi pilih «Hapus» jika tidak menginginkannya dan «Tambahkan kembali» jika Anda berubah pikiran nanti. Setelah terpasang tetapi sebelum login, keduanya menampilkan «Tidak digunakan sampai Anda masuk», dan tidak ada yang dikirim selama itu.

## Mencocokkan karya Anda dengan entri di situs

Fushi perlu tahu entri mana di situs yang cocok dengan anime yang Anda tonton atau buku yang Anda baca sebelum bisa mengirim apa pun.

- **Tautan otomatis**: ketika sebuah karya sudah [di-scrape](/faq/scraping.id) dan memiliki ID database anime, atau judulnya cukup jelas, Fushi menautkannya saat Anda menonton atau membaca dan menampilkan pemberitahuan yang bisa Anda «Tinjau» atau batalkan. Tidak ada yang dikirim sampai pemberitahuan itu tertutup. Saat Anda menautkan secara manual, mengklik hasil pencarian akan menautkannya, dan lagi-lagi tidak ada yang dikirim selama Anda masih bisa membatalkan.
- **Karya yang tidak cocok** muncul di «Perlu perhatian» pada **Pengaturan → Pelacakan media → «Halaman pelacakan»**, masing-masing dengan alasannya («Tidak ada info hasil scraping untuk dicocokkan», «Beberapa kemungkinan kecocokan», «Pengiriman terakhir gagal», dan seterusnya). Buka salah satunya untuk mencari berdasarkan judul, ID, atau tautan lalu tautkan secara manual.
- **Buku dan manga**: menu kartu buku memiliki «Lacak», yang menampilkan atau mengubah entri tempat sebuah volume tertaut dan dihitung sebagai volume nomor berapa. Halaman serial manga menyimpan tautan untuk seluruh serial, sehingga volume yang Anda tambahkan kemudian juga ikut dihitung.
- **Koleksi dengan beberapa musim**: situs pelacakan mencantumkan setiap musim sebagai entri terpisah, jadi pisahkan dulu koleksi berdasarkan musim di halamannya lalu tautkan tiap musim.

Untuk mengecualikan sebuah karya, gunakan «Jangan lacak» (atau «Jangan lacak serial ini»). Karya itu pindah ke «Diabaikan» dan tidak akan pernah dikirim atau ditautkan otomatis lagi.

Halaman pelacakan memiliki empat tab: **Perlu perhatian**, **Tertaut**, **Aktivitas** (500 pembaruan terakhir yang dikirim, terbaru di atas), dan **Diabaikan**. Pembaruan yang gagal tetap berada di antrean dan dikirim lagi ketika koneksi kembali atau Anda masuk kembali. Anda juga bisa menekan «Sinkronkan sekarang».

## Privasi: ke mana data pergi

- **Hanya ke situs tempat Anda login**: perangkat Anda mengirim permintaan langsung ke API Bangumi / AniList / MangaBaka, dan tidak ada yang melewati server Fushi (Fushi tidak punya server sendiri). Plugin AniList dan MangaBaka berjalan di sandbox pada perangkat Anda dan hanya dapat menjangkau domain situs yang mereka deklarasikan, yang dicantumkan saat plugin dipasang.
- **Data login tetap di perangkat Anda**, disimpan terenkripsi, dan dihapus saat Anda menghapus plugin atau keluar.
- **Hanya progres dan status yang dikirim**: entri mana, episode / chapter / volume mana yang sudah Anda capai, dan status daftar. Catatan, pencarian kata, dan kartu Anda tidak pernah dikirim.
- **Karya pribadi tidak pernah diunggah**: progres karya yang Anda atur sebagai **Pribadi** di «Privasi» karya atau koleksi tidak dikirim ke situs-situs ini, dan karya tersebut tidak dipakai untuk pencarian pencocokan.
- **Berhenti kapan saja**: dengan modul «Pelacakan media» nonaktif, tidak ada yang dicatat atau dikirim. Tautan, pembaruan dalam antrean, dan data login Anda tetap disimpan, jadi saat diaktifkan kembali semuanya berlanjut dari titik terakhir. Ketika Anda melepas tautan sebuah karya atau menghapus plugin, **progres yang sudah terkirim tetap berada di situs**; hapus sendiri di sana jika Anda ingin menghilangkannya.

Untuk mengetahui apa lagi yang disimpan Fushi di perangkat Anda dan apakah ada yang diunggah, lihat [di mana data saya disimpan?](/faq/data.id).

## Perbedaan antarplatform

- **Windows, macOS, Linux, Android**: ketiga situs berfungsi, dan «Pasang dari file» menambahkan plugin pelacakan pihak ketiga untuk situs lain (hanya pasang plugin dari orang yang Anda percaya).
- **iOS**: aturan App Store tidak mengizinkan plugin dijalankan, jadi hanya Bangumi bawaan yang tersedia di sana (masukkan token akses lalu tekan «Hubungkan dan verifikasi»). Di iOS tidak ada AniList, tidak ada MangaBaka, dan tidak ada pemasangan plugin; lihat [batasan di iOS](/faq/ios-limits.id) untuk alasannya.
