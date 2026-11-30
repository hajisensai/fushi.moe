---
title: "Apa itu unduhan AI di Fushi? Bagaimana membuat AI mengunduh anime untuk saya, dan apakah saya perlu AI sendiri?"
description: "Sebutkan judul kepada AI: AI mencari karya, memilih rilis, lalu mengunduh atau berlangganan, dengan subtitle dicocokkan otomatis. Pertama-tama Anda menyiapkan penyedia AI sendiri di «Pengaturan → AI» (ditagih sesuai harga penyedia tersebut; model lokal juga bisa). Tanpa penyedia, semua fitur lain tetap berfungsi. Tidak tersedia di iOS."
category: "Unduhan"
order: 92
date: 2026-11-30
lang: id
---

**Unduhan AI** menyerahkan alur «cari karya → pilih rilis → unduh / berlangganan → cocokkan subtitle» kepada AI: ucapkan «Spy x Family musim 2», lalu AI menemukan karya, memilih rilis yang cocok, dan setelah Anda konfirmasi, mengunduh atau berlangganan, dengan subtitle dicocokkan otomatis. Serial utuh juga bisa: AI mendaftar semua musim dan film, «Seluruh serial» mengambil semuanya sekaligus, dan berlangganan yang masih tayang.

Fushi tidak menyediakan layanan AI; Fushi memakai **penyedia AI yang Anda siapkan sendiri**, jadi Anda perlu menyiapkannya satu kali. Versi iOS tidak memiliki fitur unduhan sesuai aturan App Store, sehingga tidak ada unduhan AI juga.

## Langkah 1: siapkan penyedia AI

**Pengaturan → AI** (jika baris ini tidak ada, aktifkan dulu «AI» di **Pengaturan → Navigasi dan beranda → Modul fitur**; menonaktifkannya menyembunyikan semua pintu masuk AI dan menghentikan semua permintaan AI):

1. **Konfigurasi penyedia** → **Tambah penyedia**: tersedia beberapa preset bawaan, atau masukkan endpoint API apa pun yang kompatibel dengan Chat Completions. Isi kunci API, ketuk «Ambil model», pilih model, lalu jalankan «Uji koneksi». Untuk server model di komputer Anda sendiri (`http://localhost`), aktifkan «Izinkan HTTP biasa».
2. **Penyedia fitur** → jadikan sebagai **Penyedia default**. Semua fitur AI memakainya kecuali ditetapkan lain; untuk memakai penyedia berbeda pada satu fitur, atau tanpa AI sama sekali, ubah fitur itu saja.

Penyedia yang Anda pilih menagih Anda sesuai harganya sendiri; Fushi tidak terlibat. Jika belum ada penyedia yang disiapkan, mengetuk pintu masuk AI akan lebih dulu membawa Anda ke sini.

## Langkah 2: beri tahu AI apa yang Anda mau

AI memilih rilis dari sumber sumber daya yang Anda siapkan sendiri: Fushi tidak menyertakan situs BT, jadi sebelum mengunduh video, tambahkan situs BT atau pengindeks Torznab di **Pengaturan → Layanan daring → Pengindeks sumber daya** (lihat [artikel BitTorrent](/faq/bittorrent.id)); jika tidak, AI dapat menemukan karya tetapi tidak punya rilis untuk dipilih.


- **Video**: tombol ✨ di samping kotak pencarian pada **Jelajah → Jelajahi** (tab «Jelajahi» di pustaka video bekerja sama) atau **Minta AI mengunduh sebuah karya** di menu «⋯» pada halaman detail karya.
- **Novel, manga, game**: tombol ✨ **Unduhan AI** di ujung baris pencarian pada halaman Jelajahi masing-masing. Tombol ini merekomendasikan hingga tiga hasil dan Anda mengonfirmasi tiap hasil dengan «Unduh».

Percakapan untuk video berjalan kira-kira begini:

1. Sebutkan judulnya. Jika hanya satu yang cocok, langsung dipilih; jika ada beberapa, AI memilih satu bila yakin dan memberi tahu Anda, kalau tidak, AI mendaftar kandidat untuk Anda ketuk.
2. AI hanya menanyakan yang kurang: untuk serial yang masih tayang, «Unduh sekarang» atau «Langganan»; serial yang sudah tamat langsung diunduh. Kualitas dan bahasa subtitle ditanyakan pada kali pertama; centang «Gunakan sebagai default mulai sekarang» dan Anda tidak akan ditanya lagi.
3. AI menampilkan ringkasan rilis yang dipilih; «Gunakan ini» memulainya, «Versi lain» menampilkan rilis berikutnya.

Untuk mengenali karya, Fushi sendiri mengambil artikel dari sumber «pengetahuan web» seperti Wikipedia, Moegirlpedia, dan Anime News Network lalu menyerahkannya kepada AI (penyedia tidak memerlukan akses web), dan setiap karya yang didaftar diperiksa terhadap sumber metadata.

## Kualitas, sumber, dan subtitle default

Semuanya di **Pengaturan → AI → Unduhan video AI**: kualitas default («tertinggi yang tersedia» atau «tanya setiap kali» juga pilihan), sumber pilihan (mis. Blu-ray lebih dulu), bitrate, bahasa subtitle (default bahasa asli karya), dan lewati ekstra (PV, CM, NCOP/NCED, dan sejenisnya tidak diunduh).

## Biarkan komputer Anda yang mengunduh

Setelah ponsel Anda dipasangkan melalui [Interkoneksi Fushi](/faq/interconnect.id), pilih komputer berpasangan atau server Fushi di «Jalankan di komputer berpasangan» pada **Pengaturan → AI** (pengaturan yang sama dengan «Unduh di perangkat» di pengaturan unduhan) dan unduhan AI akan berjalan di sana: memakai penetapan AI dan unduhan perangkat itu, berkasnya tersimpan di sana, dan ponsel hanya menyimpan percakapan.

## Fitur AI lainnya

Penyedia yang sama juga dapat: memilih entri kamus yang tepat untuk kalimat saat pencarian (✨ di bilah atas pop-up), membaca ulang teks balon manga dengan model visi, membantu memilih karya saat scraping tidak yakin, mengurutkan ulang hasil pencarian subtitle untuk pengisian subtitle di latar belakang, membuat gaya pop-up kamus / gaya kartu Lapis / tema kustom dari deskripsi, dan menulis aturan pembersihan untuk teks hook galgame. Masing-masing dapat dimatikan sendiri di «Penyedia fitur».
