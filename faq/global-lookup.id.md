---
title: "Bisakah saya mencari kata di aplikasi apa pun di komputer? Pencarian global, bola mengambang, dan pencarian papan klip Fushi"
description: "Bisa. Di Windows, macOS, dan Linux, pilih sebuah kata di program apa pun lalu tekan Ctrl+Alt+D (⌘⌥D di macOS): kartu pencarian Fushi terbuka di samping penunjuk, dengan pencarian bersarang, audio kata, dan pembuatan kartu satu ketukan ke ulasan Fushi (atau Anki), serta bisa membawa serta seluruh kalimat dan baris suara terakhir sebelum pencarian. Bola mengambang menambahkan pencarian papan klip dan OCR layar di luar aplikasi. Android memakai menu teks sistem, dan halaman web punya ekstensi peramban."
category: "Pencarian & kamus"
order: 124
date: 2026-11-30
lang: id
---

Bisa. Kamus Fushi tidak terbatas pada pembaca dan pemutarnya sendiri: selama Fushi berjalan, Anda bisa mencari kata di peramban, penampil PDF, aplikasi obrolan, game — program apa pun yang teksnya bisa dipilih — dan yang muncul adalah kartu pencarian yang sama persis dengan di dalam aplikasi: kamus yang sama, pitch accent dan frekuensi yang sama, tombol plus yang sama untuk membuat kartu.

Pertama, platformnya:

| Platform | Yang Anda dapatkan |
|---|---|
| **Windows** | Pintasan pencarian global, bola mengambang di luar aplikasi (pencarian papan klip / OCR layar), ekstensi peramban |
| **macOS** | Sama seperti Windows (berikan izin "Aksesibilitas" saat pertama kali) |
| **Linux** | Sama seperti Windows (sejak 3.4.0; perlu sesi X11 — Flatpak berjalan lewat XWayland di desktop Wayland secara otomatis); OCR layar juga berfungsi di Game Mode Steam Deck |
| **Android** | Pencarian lewat menu teks sistem / Bagikan, bola mengambang di luar aplikasi, ekstensi peramban (Vivaldi) |
| **iOS** | Sistem tidak mengizinkan aplikasi muncul di atas aplikasi lain, jadi tidak ada pencarian di luar aplikasi; tempel teks ke halaman pencarian Fushi |

## Windows / macOS / Linux: pilih teks, tekan pintasan

1. **Sorot sebuah kata** di program apa pun dan biarkan tetap terpilih.
2. Tekan **Ctrl+Alt+D** (**⌘⌥D** di macOS).
3. Fushi mengambil pilihan tersebut dan membuka kartu pencarian **di samping penunjuk**.

Hal-hal penting:

- **Kartu tidak merebut fokus**: kartu melayang di atas program saat ini, tetapi program itu tetap di latar depan, sehingga pengetikan dan input game tidak terpengaruh. Tekan Esc atau klik di luar kartu untuk menutupnya.
- **Menekan lagi mencari pilihan yang baru**: pilih kata lain lalu tekan pintasan; kartu beralih ke kata baru tanpa perlu ditutup dulu.
- **Anda bisa terus mencari di dalam kartu**: ketuk kata di dalam definisi dan kartu berikutnya terbuka di sebelahnya; telusuri lapis demi lapis (pencarian bersarang), seperti popup di dalam aplikasi — lihat [Bagaimana cara kerja popup pencarian?](/faq/lookup-popup.id)
- **Audio dan pembuatan kartu berfungsi**: ikon speaker memutar audio kata, tombol plus membuat kartu yang masuk ke [ulasan Fushi](/faq/srs.id) (bawaan) atau Anki sesuai **Tujuan mining** di **Pengaturan → Pembuatan Kartu**; jika kata sudah dibuat kartunya, tanda ✓ memungkinkan Anda menimpa kartu, melihat / membukanya di ulasan Fushi (membukanya di Anki jika Anda memakai Anki), atau menambahkan duplikat.
- **Fushi harus berjalan**: pencarian memakai kamus di proses utama Fushi; jika Fushi ditutup, pintasan juga hilang. Diminimalkan atau berjalan di latar belakang tidak masalah.

### Mengubah pintasan, memakai tombol samping mouse atau gamepad

**Pengaturan → Umum → Keyboard dan gamepad → Pintasan → Global (eksternal aplikasi)** memiliki tiga entri:

- **Pintasan pencarian di luar aplikasi** (App-external lookup shortcut): aksi di atas, bawaannya Ctrl+Alt+D. Ubah ke kombinasi lain, atau tetapkan **tombol samping mouse** (mundur / maju) — pemicu mouse hanya menerima tombol samping, karena tombol lain tetap berfungsi normal di aplikasi lain dan akan ditolak. Tombol gamepad juga bisa ditetapkan (tidak ada secara bawaan, karena penetapan ini lebih diprioritaskan daripada kontrol gamepad di dalam halaman).
- **Bawa ke depan dan buka halaman pencarian**: bawaannya Ctrl+Alt+F. Tidak mengambil pilihan; hanya membawa jendela utama Fushi ke depan di halaman pencarian agar Anda bisa mengetik atau menempel.
- **OCR layar (di mana saja)**: bawaannya Ctrl+Alt+O — sama dengan "OCR layar" di bola mengambang (lihat di bawah), tanpa perlu mengklik bola terlebih dahulu.

Di macOS, Ctrl menjadi ⌘ untuk ketiganya.

Panduan awal punya langkah "Mencari di luar Fushi" yang mendemonstrasikan hal ini dan menampilkan tombol yang saat ini Anda tetapkan.

### Membawa seluruh kalimat: Tangkap konteks seleksi

Secara bawaan, pintasan hanya mendapatkan karakter yang Anda pilih (Fushi mensimulasikan salin untuk membaca pilihan). Aktifkan "**Tangkap konteks seleksi**" di **Pengaturan → Pencarian → Pemicu pencarian** dan Fushi juga membaca teks di sekitar pilihan dari aplikasi latar depan, menampilkan kalimat saat ini di kartu pencarian, dan memakainya sebagai kalimat contoh saat membuat kartu (Windows / macOS / Linux).

Nonaktif secara bawaan: fitur ini membaca teks dari jendela program lain, yang sensitif secara privasi, jadi aktifkan hanya jika Anda menginginkannya. Program yang tidak mengekspos teksnya lewat antarmuka aksesibilitas otomatis kembali ke pencarian pilihan saja.

### Membawa suara: Rekam audio aplikasi lain

Saat Anda mencari sesuatu sambil menonton siaran langsung, bermain game seluler, atau mendengarkan radio, sering kali Anda juga menginginkan audio baris tersebut. Aktifkan "**Rekam audio aplikasi lain**" di grup "Suara game" pada **Pengaturan → Bola mengambang** (Windows dan Android 10+): Fushi menyimpan 60 detik suara terakhir di memori, dan kartu yang dibuat dari pencarian di luar aplikasi (pintasan, bola mengambang, OCR layar) mendapatkan baris suara sesaat sebelum pencarian sebagai audio kalimat; sebelum membuat kartu, Anda bisa menyesuaikan audio kalimat dengan menyeret kedua ujung di sekitar baris yang diinginkan. Windows merekam campuran suara sistem; Android meminta Anda menyetujui berbagi layar setiap kali Anda mengaktifkannya. Beberapa game memblokir perekaman dan hanya merekam keheningan.

### macOS: berikan izin "Aksesibilitas" terlebih dahulu

macOS memerlukan akses Aksesibilitas untuk membaca teks yang dipilih di aplikasi lain; tanpanya, pintasan mencari teks papan klip saat ini. Fushi memintanya saat pertama kali Anda menekan pintasan, atau Anda bisa memakai "**Berikan izin Aksesibilitas untuk pencarian di luar aplikasi**" di **Pengaturan → Pencarian → Pemicu pencarian**. Aktifkan Fushi di Privasi & Keamanan > Aksesibilitas pada Pengaturan Sistem, lalu tekan pintasan lagi.

### Menjaga kartu agar tidak muncul di tangkapan layar, rekaman, dan siaran

"**Blokir tangkapan layar**" di **Pengaturan → Pencarian → Jendela popup** mengecualikan jendela popup pencarian dari tangkapan layar, perekaman layar, dan siaran langsung (Windows / macOS). Nonaktif secara bawaan, jadi tangkapan layar menangkap kartu; aktifkan saat Anda menyiarkan atau merekam tutorial dan tidak ingin penonton melihat pencarian Anda.

## Bola mengambang di luar aplikasi: pencarian papan klip, OCR layar

Sebagian teks tidak bisa dipilih, atau Anda lebih suka mengetuk tombol. Aktifkan "**Tampilkan di atas aplikasi lain**" di **Pengaturan → Bola mengambang** dan bola tetap melayang di atas program lain setelah Anda meninggalkan Fushi. Saat diperluas, bola dapat memuat tombol-tombol ini:

- **Pencarian di luar aplikasi**: mencari teks yang sedang dipilih di program latar depan — sama dengan pintasan.
- **Cari papan klip**: membaca teks di papan klip dan membuka kartu pencarian di samping bola. Berguna untuk "salin dulu, baru cari" — misalnya saat alat seperti Textractor menyalin dialog game ke papan klip, satu ketukan pada bola langsung mencarinya.
- **OCR layar**: menangkap layar tempat bola berada, menemukan teks dengan pengenalan teks bawaan sistem, dan menaruh salinan layar yang dibekukan di atasnya sehingga Anda bisa **mengetuk karakter untuk mencarinya**. Teks dalam gambar, layar game, bingkai video, dan teks antarmuka yang tidak bisa dipilih semuanya bekerja dengan cara ini.
- **Cari**: membawa Fushi ke depan dan membuka halaman pencarian.
- **Buka Fushi**, sinkronkan sekarang, dan seterusnya.

Tiga tombol pencarian pertama memerlukan modul "Pencarian" diaktifkan (**Pengaturan → Navigasi dan beranda → Modul fitur**). Tombol bola dipilih terpisah untuk tiap konteks (pembaca buku, pembaca manga, pemutar video, halaman lain, di luar aplikasi).

Perlu diingat bahwa Fushi **tidak memantau papan klip di latar belakang**: ia membaca papan klip sekali saja, hanya saat Anda mengetuk "Cari papan klip". Untuk pengaturan game di mana setiap baris yang disalin muncul otomatis, gunakan text hook yang dijelaskan di bawah.

## Android: menu teks dan bola mengambang

Android menyerahkan teks yang dipilih ke Fushi lewat menu teks atau lembar Bagikan:

1. **Tekan lama sebuah kata** di aplikasi lain dan atur gagangnya agar mencakup kata tersebut.
2. Ketuk **Fushi** di menu teks, atau ketuk Bagikan lalu pilih Fushi.
3. Pencarian terbuka di atas aplikasi lain; tutup untuk kembali. Pencarian bersarang, audio, dan pembuatan kartu juga berfungsi di sana.

Android juga punya bola mengambang di luar aplikasi: aktifkan "Tampilkan di atas aplikasi lain" di **Pengaturan → Bola mengambang**; diperlukan izin tampil di atas aplikasi lain agar bola tetap di layar. Di Android, bola menawarkan "Pencarian di luar aplikasi" (membuka jendela pencarian dengan bilah cari tanpa masuk ke aplikasi utama), "Cari papan klip", "OCR layar", dan "Pencarian foto" (foto buku cetak, papan tanda, atau layar perangkat lain, lalu ketuk teksnya).

## Peramban, game, dan alat lain

- **Halaman web**: tahan Shift dan arahkan kursor ke sebuah kata di halaman mana pun dengan ekstensi peramban Fushi (Chrome, Edge, dan peramban Chromium lainnya di komputer, Vivaldi di Android) — atau buka halaman di modul Peramban bawaan Fushi dan cukup ketuk kata; langkah pemasangan ada di [Bagaimana cara mencari kata di peramban?](/faq/browser-lookup.id) Ekstensi ini berbagi kamus dengan pencarian global, dan di halaman web terasa lebih mulus daripada pintasan.
- **Galgame**: di Windows, Fushi dapat melakukan hook langsung ke dialog game dan memungkinkan Anda mengetuk kata serta membuat kartu di overlay; lihat [Bagaimana cara melakukan hook galgame ke Fushi?](/faq/galgame.id)
- **Alat pengambil teks seperti Textractor / LunaTranslator / mpv**: "Texthooker (terima teks)" di grup "Integrasi eksternal" pada **Pengaturan → Pencarian** terhubung ke WebSocket mereka; baris-baris teks didorong ke Fushi, tempat Anda mengetuk kata untuk mencarinya.
- **Alat yang berbicara dengan protokol yomitan-api, seperti GameSentenceMiner**: aktifkan "Server Fushi API" di **Pengaturan → Layanan lokal** agar mereka menanyakan kamus Fushi.
- **Referensi silang kamus pada kartu Anki**: saat membuat kartu, Fushi menulis ulang tautan internal kamus di dalam definisi menjadi tautan `fushi://lookup`; di Windows dan Android, mengklik salah satunya membuka Fushi dan mencari kata itu.

## Masalah umum

- **Pintasan tidak berbuat apa-apa**: pastikan Fushi berjalan dan modul "Pencarian" tidak dinonaktifkan; pintasan mungkin bentrok dengan program lain — pilih kombinasi lain di Pengaturan → Umum → Keyboard dan gamepad → Pintasan → Global (eksternal aplikasi).
- **Yang dicari kata lain / apa pun yang terakhir saya salin**: beberapa program tidak merespons salin yang disimulasikan, sehingga pilihan tidak tertangkap. Coba program lain, atau salin secara manual dan gunakan "Cari papan klip" pada bola mengambang.
- **Di macOS hanya mencari papan klip**: izin Aksesibilitas belum diberikan; lihat di atas.
- **Tidak ada kalimat contoh di kartu**: "Tangkap konteks seleksi" nonaktif secara bawaan; jika sudah aktif dan tetap kosong, program tersebut tidak mengekspos teks di sekitarnya.
- **OCR layar tidak mengenali teks**: pengenalan teks sistem kesulitan dengan teks yang sangat kecil, font bergaya, dan kontras rendah; jika teks bisa dipilih, utamakan pintasan.
- **Pencarian pintasan atau bola mengambang tidak muncul di Linux**: keduanya memerlukan sesi X11. Untuk build buatan sendiri atau tar.gz, jalankan Fushi dengan `GDK_BACKEND=x11` di desktop Wayland (Flatpak sudah melakukannya); perbedaan antarplatform ada di [Platform apa saja yang didukung?](/faq/platforms.id)
