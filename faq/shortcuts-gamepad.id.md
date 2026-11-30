---
title: "Apakah Fushi mendukung pintasan keyboard dan gamepad? Bagaimana cara memetakan ulang tombol dan mencari kata dengan kontroler?"
description: "Ya. Pembaca, manga, video, layar beranda, dan popup kamus semuanya punya pengaturan tombol keyboard dan gamepad bawaan, dan semuanya bisa dipetakan ulang, dicari berdasarkan tombol, dan dibebaskan dari konflik di Pengaturan → Umum → Keyboard dan gamepad → Pintasan. Tahan L1 di kontroler untuk \"Mode pencarian kontroler\" guna menggerakkan kursor pencarian dan tekan X untuk membuat kartu; aktifkan navigasi fokus keyboard & gamepad dan Anda bisa melewatkan mouse dan layar sentuh sepenuhnya — tonton anime dan baca light novel dari sofa. Dilengkapi tabel tombol bawaan dan perbedaan antarplatform."
category: "Instalasi & pengaturan"
order: 57.9
date: 2026-11-30
lang: id
---

Ya. Pintasan Fushi adalah satu registri terpadu: keyboard, gamepad, tombol mouse, dan roda mouse bisa dipetakan ke aksi yang sama, dan hampir semua aksi bisa dipetakan ulang. Penggunaan umumnya adalah membalik halaman dan mencari kata dengan keyboard di meja, atau menyambungkan komputer ke TV lalu menonton anime dan membaca dari sofa dengan kontroler.

## Tempat mengubah pemetaan tombol

**Pengaturan → Umum → Keyboard dan gamepad → Pintasan**.

Halaman ini dikelompokkan menurut cakupan: **Global**, **Kembali / Keluar**, **Global (eksternal aplikasi)**, **Beranda**, **Pembaca**, **Buku Audio**, **Manga**, **Video**, peramban bawaan, **Musik**, **Pemutar musik**, **Ulasan SRS**, **Navigasi fokus**, **Mode pencarian kontroler**, **Popup kamus**. Setiap aksi menampilkan pemetaan keyboard, gamepad, dan mouse saat ini; ketuk salah satunya untuk merekam pemetaan baru (Esc membatalkan).

Beberapa fitur yang berguna:

- **Pencarian**: kotak pencarian di bagian atas mencocokkan nama aksi atau tombol.
- **Cari dengan menekan tombol**: tekan sebuah tombol atau tombol kontroler dan halaman akan mencantumkan aksi yang dipetakan padanya — hal pertama yang perlu dicoba saat sebuah tombol tampak tidak berfungsi.
- **Konflik**: jika tombol baru sudah dipakai, Anda diberi tahu aksi mana yang memegangnya dan bisa memilih **Ganti** (memindahkannya ke aksi saat ini), **Tukar**, atau **Pertahankan keduanya** (jika keduanya aktif, urutan cakupan menentukan mana yang dijalankan).
- **Tata letak kontroler**: selain tampilan daftar, Anda bisa beralih ke diagram kontroler yang menunjukkan fungsi tiap tombol; "Gaya tombol gamepad" memilih label tombol Xbox, PlayStation, atau Nintendo Switch.
- **Pulihkan default**: per grup, atau "Pulihkan semua default". Aksi yang Anda ubah ditandai sebagai disesuaikan.

Di **macOS**, Ctrl pada pemetaan bawaan otomatis menjadi Cmd, dan beberapa tombol yang ditangkap sistem diganti dengan padanan yang bebas: putar / jeda buku audio adalah Option+Spasi, dan layar penuh jendela adalah Ctrl+Cmd+F.

## Pemetaan bawaan yang umum (desktop)

### Pembaca (EPUB / light novel)

| Aksi | Keyboard | Gamepad |
|---|---|---|
| Halaman berikutnya | PageDown / → / ↓ / Spasi | RB, D-pad kanan |
| Halaman sebelumnya | PageUp / ← / ↑ / Shift+Spasi | LB, D-pad kiri |
| Tampilkan / sembunyikan kontrol | M | Y |
| Masuk ke kursor pencarian / cari kata | Enter | Gunakan mode pencarian kontroler (di bawah) |
| Buat kartu dari popup | Ctrl+Enter | — |
| Buka menu pengaturan | T | — |
| Buka navigasi (daftar isi) | Ctrl+F | — |
| Buka galeri ilustrasi | G | — |
| Buka statistik membaca | I | — |
| Buka panel buku audio | B | — |
| Jeda / lanjutkan timer membaca | P | — |
| Aktifkan / nonaktifkan furigana | — | R3 (tekan stik kanan) |

Pada buku vertikal kanan-ke-kiri (default bahasa Jepang), ← adalah halaman berikutnya dan → halaman sebelumnya, sesuai arah buku dibalik.

Kursor pencarian ditujukan bagi pengguna keyboard tanpa mouse: tekan Enter untuk memunculkan kursor, gerakkan ke kata dengan tombol panah, lalu konfirmasi untuk mencarinya — tanpa perlu mengetuk. Saat kursor berada di popup kamus, `]` / `[` melompat ke kamus berikutnya / sebelumnya dan `.` / `,` ke entri berikutnya / sebelumnya.

### Mode pencarian kontroler (pembaca, manga, video, lirik, dan lainnya)

Pencarian dengan kontroler bekerja sama di mana-mana melalui "Mode pencarian kontroler": secara default Anda **menahan L1** untuk masuk ke mode ini (atau ubah ke "Select untuk beralih" atau "Mati" di **Pengaturan → Umum → Keyboard dan gamepad**). Tombol default di dalam mode ini:

| Aksi | Gamepad |
|---|---|
| Gerakkan kursor satu kata ke kiri / kanan (mencari begitu berhenti) | D-pad ← / → |
| Baris sebelumnya / berikutnya (baris subtitle, baris teks, baris lirik, blok OCR) | D-pad ↑ / ↓ |
| Beralih antara bergerak per kata dan per karakter | L3 |
| Perpendek / perpanjang ujung seleksi satu karakter | Stik kanan ← / → |
| Buat kartu | X |
| Putar pelafalan | Y |
| Entri berikutnya / sebelumnya | RT / LT |
| Masuk ke hasil (pilih kata di popup, pencarian bersarang) | A |
| Tutup hasil / keluar dari mode | B |

Semuanya bisa dipetakan ulang di grup "Mode pencarian kontroler" pada halaman pintasan. Dengan "Tahan L1", ketukan singkat pada L1 di halaman yang memiliki sesuatu untuk dicari hanya menjalankan aksi normalnya saat dilepas (misalnya membalik halaman dengan LB di pembaca); jika ini mengganggu, ubah ke "Select untuk beralih".

### Buku audio (mendengarkan di dalam pembaca)

| Aksi | Keyboard | Gamepad |
|---|---|---|
| Putar / jeda | Ctrl+Spasi (Option+Spasi di macOS) | L3 (tekan stik kiri) |
| Kalimat berikutnya | Ctrl+→ | X |
| Kalimat sebelumnya | Ctrl+← | B |

Saat buku audio aktif, Spasi biasa juga beralih dari "balik halaman" ke "putar / jeda", seperti di kebanyakan pemutar. Perhatikan bahwa tombol B gamepad kemudian dipakai untuk "kalimat sebelumnya" alih-alih kembali — untuk keluar dari buku saat mendengarkan, gunakan Esc di keyboard atau tombol kembali di layar.

### Manga

| Aksi | Keyboard | Gamepad |
|---|---|---|
| Halaman berikutnya / sebelumnya | PageDown, →, ↓, Spasi / PageUp, ←, ↑ | RB, D-pad kanan / LB, D-pad kiri |
| Tampilkan / sembunyikan antarmuka manga | M | Y |
| Geser (saat diperbesar) | Ctrl+tombol panah | — |

Kiri dan kanan dikoreksi otomatis sesuai arah baca manga (default kanan-ke-kiri untuk manga Jepang).

### Video

Halaman video memiliki banyak pemetaan dan sebagian besar mengikuti konvensi asbplayer: Spasi / P putar-jeda, ← / → maju-mundur, Ctrl+← / Ctrl+→ subtitle sebelumnya / berikutnya, R putar ulang baris saat ini, F layar penuh, L daftar subtitle, B buramkan subtitle, S tangkapan layar. Di gamepad: A putar-jeda, X / Y baris sebelumnya / berikutnya, LB / RB maju-mundur, D-pad atas / bawah volume, RT layar penuh, Start membuka daftar subtitle, LT memutar ulang baris saat ini; untuk pencarian gunakan mode pencarian kontroler (tahan L1). Daftar lengkapnya ada di [Apa saja pintasan video?](/faq/video-shortcuts.id)

### Beranda dan global

| Aksi | Keyboard | Gamepad |
|---|---|---|
| Kembali / keluar satu tingkat | Esc / Alt+← | B |
| Tab Rak buku / Kamus / Pengaturan | Ctrl+1 / Ctrl+2 / Ctrl+3 | — |
| Tab sebelumnya / berikutnya | — | LT / RT |
| Fokus ke pencarian beranda | Ctrl+K | Y |
| Cari di dalam halaman pustaka | Ctrl+F atau / | — |
| Gulir satu layar ke bawah / atas | PageDown / PageUp | RB / LB |
| Gulir satu baris ke bawah / atas | ↓ / ↑ | — |
| Gulir ke atas / bawah | Home / End | — |
| Aktifkan / nonaktifkan layar penuh | F11 (Ctrl+Cmd+F di macOS) | — |

Hanya ada satu aksi "Kembali / keluar satu tingkat": di pembaca dan manga, aksi ini menutup popup kamus terlebih dahulu jika ada, kalau tidak ia keluar dari buku; di video, ia mundur selangkah demi selangkah (daftar subtitle, panel samping, layar penuh, dan seterusnya lebih dulu, halaman paling akhir). Petakan ulang sekali dan semua halaman mengikuti.

### Popup kamus

| Aksi | Default |
|---|---|
| Entri berikutnya / sebelumnya | Alt+roda ke bawah / Alt+roda ke atas; gamepad D-pad bawah / atas |
| Buat kartu (tombol plus) | Ctrl+Enter; gamepad X |
| Putar audio kata | Gamepad Y |

Semua ini bekerja saat penunjuk berada di atas popup. Roda tanpa tombol pengubah selalu dicadangkan untuk menggulir isi popup, sehingga pemetaan roda memerlukan tombol pengubah.

### Pencarian di luar aplikasi (Windows / macOS / Linux)

Pilih teks di program apa pun lalu tekan "Pintasan pencarian eksternal aplikasi" (default Ctrl+Alt+D), dan kartu pencarian muncul di samping mouse; "Bawa ke depan dan buka halaman pencarian" default-nya Ctrl+Alt+F dan "OCR layar (di mana saja)" Ctrl+Alt+O (di macOS Ctrl kembali menjadi Cmd). Pemicu mouse di grup ini hanya menerima tombol samping. Di ponsel, pencarian dipicu oleh sistem (menu pemilihan teks, bagikan, bola mengambang) dan tidak bisa dipetakan ulang. Lihat [pencarian global](/faq/global-lookup.id).

## Navigasi fokus: tanpa mouse sama sekali

**Pengaturan → Umum → Keyboard dan gamepad → Navigasi fokus keyboard & gamepad**, nonaktif secara default. Saat aktif:

- Tombol panah atau stik gamepad memindahkan fokus, dan kontrol yang dipilih menampilkan cincin fokus;
- **Enter atau A pada gamepad mengonfirmasi** (menekan tombol, mengalihkan sakelar); slider dan kontrol tersegmentasi diatur dengan tombol panah;
- Spasi biasa tidak pernah mengaktifkan tombol — konfirmasi selalu melalui Enter / A, sehingga Anda tidak memicu apa pun secara tidak sengaja saat membaca;
- Atas / bawah di dalam kolom teks akan membawa Anda keluar dari kolom itu;
- Kembali selalu Esc / Alt+← / B pada gamepad.

Saat navigasi fokus nonaktif, ↑ / ↓ tetap menggulir halaman dan PageUp / PageDown tetap menggulir satu layar sekaligus; hanya saja tidak ada cincin fokus.

## Dukungan gamepad menurut platform

- **Windows**: kontroler dibaca melalui komponen GameInput sistem. Jika Pintasan Keyboard menampilkan "Komponen GameInput tidak terdeteksi — dukungan gamepad tidak tersedia", instal Windows Gaming Services.
- **macOS / iOS**: memakai kerangka kontroler sistem; pasangkan lewat Bluetooth dan langsung berfungsi.
- **Android**: sistem menyerahkan tombol kontroler ke aplikasi sebagai event tombol; sambungkan kontroler Bluetooth atau USB dan langsung berfungsi.
- **Linux**: dibaca dari perangkat input sistem.

Di ponsel dan tablet, pintasan keyboard layar beranda nonaktif secara default (hanya pemetaan gamepad yang tersisa), tetapi pemetaan keyboard di halaman pembaca, manga, dan video serta untuk "Kembali / keluar satu tingkat" tetap aktif — sambungkan keyboard Bluetooth untuk membalik halaman dan mengendalikan pemutaran.

## Pertanyaan umum

- **Sebuah tombol tidak berfungsi**: gunakan "Cari dengan menekan tombol" untuk melihat aksi mana yang memilikinya. Sebuah tombol hanya memicu satu aksi di halaman tertentu; cakupan yang lebih awal secara diam-diam menang atas yang lebih akhir.
- **Saya memetakan Esc ke aksi lain dan sekarang tidak bisa keluar dari halaman**: tombol khusus halaman lebih diprioritaskan daripada "Kembali / keluar satu tingkat", dan penimpaan ini tidak memunculkan peringatan konflik. Ubah kembali di Pintasan Keyboard, atau pulihkan default.
- **Bermain galgame**: untuk pencarian dan pembuatan kartu di dalam game, lihat [pencarian dan pembuatan kartu galgame](/faq/galgame.id); untuk bermain di ponsel dengan sentuhan atau kontroler, lihat [streaming game](/faq/game-streaming.id).
