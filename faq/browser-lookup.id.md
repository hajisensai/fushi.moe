---
title: "Bagaimana cara mencari kata di peramban? Apa itu pencarian dengan Shift?"
description: "Dengan ekstensi peramban Fushi terpasang, tahan Shift lalu gerakkan mouse ke sebuah kata di halaman web mana pun, dan kamus Fushi akan muncul, dengan pembuatan kartu satu klik ke ulasan Fushi (atau Anki) — kebiasaan yang sama seperti Yomitan. Ekstensi berjalan di peramban Chromium seperti Chrome / Edge di Windows, macOS, dan Linux, serta di Vivaldi pada Android; atau gunakan Peramban bawaan Fushi, tempat kamu mengetuk kata di halaman web untuk mencarinya. Langkah instalasi disertakan."
category: "Ekstensi peramban"
order: 110
date: 2026-11-30
lang: id
---

## Pertama, "pencarian dengan Shift"

Di pembaca dan pemutar video Fushi, kamu mencari kata dengan **mengetuknya**. Namun di halaman web, klik dipakai untuk membuka tautan, menekan tombol, dan memilih teks, jadi tidak bisa menjadi gestur pencarian. Alat pencarian untuk peramban ([Yomitan](https://yomitan.wiki/), sebelumnya Yomichan) memilih kebiasaan yang berbeda:

> **Tahan Shift dan gerakkan mouse ke sebuah kata** — kamus muncul; lepas Shift atau pindahkan mouse dan kamus menutup. Tanpa klik, tanpa memilih teks.

Pengguna Yomitan sudah hafal di tangan; pemula mengira ekstensinya rusak — padahal ia sedang menunggu Shift.

Tiga tempat di Fushi, tiga pemicu:

| Di mana | Cara |
|---|---|
| Pembaca di aplikasi, subtitle video / anime, manga | **Ketuk** kata (di desktop kamu juga bisa mengaktifkan "Cari saat hover" di Pengaturan → Pencarian — mendiamkan mouse di atas kata akan mencarinya) |
| Halaman web di modul "Peramban" bawaan Fushi | **Ketuk** kata (sakelar "Ketuk untuk mencari" di bilah alat) |
| **Subtitle Fushi** yang ditumpangkan ekstensi di atas video pada situs streaming | **Ketuk** dan **hover dengan Shift** sama-sama bisa (aktifkan pencarian otomatis untuk subtitle overlay di pengaturan ekstensi, maka Shift tidak diperlukan) |
| Ekstensi peramban (teks di halaman web mana pun) | **Hover dengan Shift** |

## Ekstensi peramban: mencari di halaman web mana pun

Fushi menyertakan ekstensi peramban sendiri yang memungkinkan kamu mencari kata dan membuat kartu di halaman web mana pun dengan kamus milik aplikasi. Di komputer (Windows / macOS / Linux) ekstensi dipasang di peramban Chromium seperti Chrome / Edge; di Android dipasang di Vivaldi (Chrome untuk Android tidak mendukung ekstensi); iOS tidak punya ekstensi — gunakan Peramban bawaan aplikasi.

### Instalasi

**Pengaturan → Layanan lokal → Ekstensi**, ikuti panduan instalasi di halaman itu (langkah di bawah untuk komputer):

1. Tekan **Siapkan file ekstensi**. Fushi menyalakan layanan pencarian (server Fushi API), mengekstrak ekstensi secara lokal, dan menyalin path folder ke clipboard.
2. Buka `chrome://extensions` di bilah alamat (`edge://extensions` di Edge).
3. Aktifkan **Mode pengembang** di kanan atas.
4. Tekan **Muat yang belum dipaketkan**, tempel path yang disalin, lalu pilih folder itu.
5. Kembali ke Fushi, tekan **Periksa koneksi**; "Ekstensi terhubung" berarti selesai. Tidak ada lagi yang perlu diatur — detail koneksi ditulis otomatis.

**Android**: dua langkah pertama menjadi "Pasang Vivaldi" dan "Di Vivaldi, ketuk tombol Ekstensi di bilah alamat, pilih Kelola ekstensi, lalu aktifkan Mode pengembang"; file ekstensi berada di Download › Fushi (Fushi memerlukan akses ke semua file). Ekstensi berbicara dengan Fushi di ponsel yang sama, jadi biarkan Fushi tetap berjalan di latar belakang saat mencari.

Untuk memastikan, tekan **Buka halaman uji**: halaman yang disajikan Fushi sendiri; ikon ekstensi di kanan atas harus membuka panel, dan menahan Shift di atas kata pada kalimat contoh harus memunculkan kamus.

### Cara memakainya

- **Tahan Shift, gerakkan mouse ke sebuah kata** → popup kamus yang sama seperti di aplikasi (kamus yang sama, tata letak yang sama).
- Tekan **plus** di popup untuk membuat kartu; seluruh kalimat ditangkap dan kartu masuk ke [ulasan Fushi](/faq/srs.id) (default) atau Anki yang kamu hubungkan, sesuai **Tujuan mining** di **Pengaturan → Pembuatan Kartu**.
- Ada kata asing lain di dalam definisi? Shift di atasnya — pencarian bisa bersarang.
- Ukuran popup ada di **Pengaturan → Pencarian** ("Lebar maks popup ekstensi" / "Tinggi maks popup ekstensi") dan bisa berbeda dari popup di aplikasi.

### Tidak bisa dipasang / tidak ada reaksi

- **"Server pencarian mati"**: aktifkan "Server Fushi API" di halaman ekstensi, atau tekan "Siapkan file ekstensi" lagi.
- **Port 19633 sedang dipakai**: kemungkinan besar komponen yomitan-api (proses Python) yang dijalankan Yomitan yang kamu pasang sebelumnya. Fushi akan memberi tahu; akhiri proses itu secara langsung, atau nonaktifkan Yomitan API di pengaturan lanjutan Yomitan lalu mulai ulang server Fushi.
- **"Ekstensi yang dimuat di peramban bukan versi terbaru"**: pembaruan Fushi menyegarkan file ekstensi; tekan "Muat ulang" pada ekstensi di `chrome://extensions`.
- **Beberapa halaman tidak menghasilkan kata**: teks yang digambar di canvas atau tertanam di gambar (sebagian situs manga, pratinjau PDF) tidak bisa dibaca ekstensi — itu wajar.
- Menutup Fushi memutus koneksi ekstensi — ia menanyakan kamus ke Fushi lokal milikmu.

## Video web: subtitle Fushi dari ekstensi

Di situs streaming, YouTube, dan sejenisnya, ekstensi memungkinkan kamu menonton dan mencari kata langsung di peramban:

- **Tampilkan subtitle Fushi di video**: trek subtitle saat ini ditumpangkan di atas video; ketuk atau hover dengan Shift pada sebuah kata untuk mencarinya. Seret subtitle ke mana saja dan ubah ukurannya; untuk subtitle per kata seperti subtitle otomatis YouTube, "ganti subtitle bawaan situs" menampilkan kalimat utuh. Tampilan subtitle (font, warna, latar) diatur di pengaturan ekstensi, termasuk font dari pustaka font Fushi.
- **Sidebar subtitle**: di Netflix, YouTube, TVer, Bilibili.tv, Hulu (Jepang), dan Prime Video, subtitle seluruh episode ditangkap otomatis ke daftar subtitle — buka dari menu bilah alat dan klik sebuah baris untuk melompat ke sana; situs lain memakai penangkapan umum. Ada juga tombol Fushi di kontrol pemutar situs.
- **Situs tidak punya subtitle bahasa Jepang?** Cari subtitle online (Jimaku / OpenSubtitles / AJATT) di panel subtitle ekstensi, atau seret file SRT / ASS / VTT ke video.
- **Membuat kartu**: buat kartu dari popup pencarian dan kartu masuk antrean; setelah itu hasilkan kartu dalam antrean dari menu ekstensi (lengkap dengan gambar dan audio baris itu).
- Menonton video di web dihitung ke waktu imersi kamu di Fushi.

Jika tidak ingin memasang ekstensi, buka situs video di **Peramban** milik Fushi (bilah bawah): halaman tontonan diserahkan ke pemutar Fushi lengkap dengan subtitle Fushi, pencarian kata, dan progres menonton; lihat [bisakah belajar bahasa Jepang dari YouTube dengan Fushi](/faq/youtube.id).

## Sudah memakai Yomitan?

Keduanya bisa berdampingan atau kamu bisa memilih salah satu:

- **Tetap pakai Yomitan untuk halaman web** jika mau — ekstensi Fushi hanyalah alternatif; keduanya memakai Shift, jadi kalau keduanya terpasang akan muncul dua popup; pertahankan satu untuk pencarian di web.
- Agar **alat yang berbicara protokol yomitan-api** (GameSentenceMiner dan sejenisnya) menanyakan kamus Fushi: aktifkan server Fushi API di **Pengaturan → Layanan lokal** (port 19633, kunci opsional) dan arahkan alat itu ke sana.
- Alat penangkap teks seperti Textractor / LunaTranslator / mpv bisa mengirim teks langsung ke "Texthooker (terima teks)" milik Fushi (hubungkan ke WebSocket-nya di grup "Integrasi eksternal" pada Pengaturan → Pencarian) untuk pencarian kata demi kata dan pembuatan kartu di dalam Fushi — tanpa halaman texthooker + Yomitan.

## Di luar peramban

- **Pencarian global di Windows / macOS / Linux**: pilih sebuah kata di aplikasi mana pun lalu tekan "App-external lookup hotkey" (**Pengaturan → Umum → Keyboard dan gamepad → Pintasan → Global (eksternal aplikasi)**); kartu pencarian terbuka di dekat mouse. Di macOS, berikan izin Aksesibilitas kepada Fushi saat pertama kali. Grup yang sama memiliki "Bawa ke depan dan buka halaman pencarian".
- **Pencarian global di Android**: tekan lama untuk memilih teks di aplikasi lain, pilih Fushi di menu teks (atau lewat Bagikan); popup berada di atas aplikasi asal. Bola melayang di seluruh sistem juga berfungsi.
