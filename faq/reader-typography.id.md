---
title: "Bagaimana cara mengatur teks vertikal / horizontal, font, ukuran font, jarak baris, dan furigana di pembaca Fushi?"
description: "Semua tata letak untuk membaca light novel Jepang ada di Pengaturan pembaca: ganti teks vertikal dan horizontal dengan satu ketukan, impor font Mincho atau Gothic favorit sebagai font isi, lalu atur ukuran, tinggi baris, margin, dan halaman tunggal / ganda dengan pratinjau langsung; furigana bisa ditampilkan apa adanya, dimunculkan dengan ketukan, diredupkan, atau disembunyikan sepenuhnya untuk melatih bacaan."
category: "Buku"
order: 63
date: 2026-11-30
lang: id
---

Dengan EPUB yang sama, font yang berbeda atau jarak baris yang sedikit lebih lebar sangat memengaruhi seberapa melelahkan membaca. Setiap opsi tata letak di pembaca Fushi bisa diubah saat membaca; teks langsung disusun ulang dengan gaya baru tanpa keluar dari buku. Artikel ini membahas arah → font → jarak → furigana → tema dan gaya buku, dengan nama pengaturan yang sama seperti di aplikasi.

## Di mana mengubahnya

- **Saat membaca**: ketuk area kosong untuk memunculkan bilah kontrol, lalu ketuk **Pengaturan pembaca**. Panel ini punya beberapa halaman: **Tema & font** (kertas baca, font isi, ukuran font, ketebalan font, tampilan furigana), **Tata letak** (mode, arah, tinggi baris, margin, opsi lanjutan), **Pembalikan & gestur**, **Buku audio**, dan **Pencarian**. Teks contoh Jepang singkat di panel menampilkan pratinjau perubahan Anda saat Anda mengaturnya.
- **Di luar buku**: **Pengaturan → Membaca** memiliki pengaturan yang sama, dalam grup seperti "Mode & orientasi", "Halaman dan bentangan", "Tipografi", dan "Margin".

Ini adalah pengaturan pembaca global, satu set yang dipakai bersama oleh semua buku.

## Vertikal atau horizontal

**Pengaturan pembaca → Tata letak → Sering digunakan → Arah Penulisan**: "Vertikal" atau "Horizontal". Bawaannya vertikal, dibaca dari kanan ke kiri seperti bunkobon Jepang; ganti ke horizontal untuk web novel horizontal, buku berbahasa Inggris, atau jika teks vertikal memang kurang cocok untuk Anda. Penggantian tidak menghilangkan posisi baca Anda.

Teks vertikal punya beberapa opsi penyetelan tambahan di **Tata letak → Lanjutan** (disembunyikan saat beralih ke horizontal):

- **Orientasi Teks**: cara huruf Latin dan angka diatur di dalam teks vertikal. "Campuran" (bawaan) merebahkan huruf setengah lebar agar mengikuti garis baris; "Tegak" menegakkan setiap huruf sehingga bertumpuk ke bawah seperti kanji.
- **Kerning Font (Vertikal)**: mengaktifkan kerning vertikal bawaan font, sehingga tanda baca dan kana kecil terletak lebih rapat.
- **VPAL (Alt Vertikal)**: mengaktifkan glif vertikal proporsional milik font, memberikan jarak kana yang lebih alami. Anda hanya akan melihat perbedaannya jika font tersebut memang menyertakan fitur OpenType ini.

Ketiga mode — berhalaman, gulir, visual novel — bisa dikombinasikan dengan arah mana pun; lihat [Mode baca mana yang sebaiknya saya pakai?](/faq/reader-modes.id).

## Font, ukuran, dan ketebalan

**Font isi** membuka **Pustaka font** untuk seluruh aplikasi, tempat Anda bisa:

- **Impor File Font**: memilih file font TTF / OTF atau sejenisnya dari perangkat;
- **Impor dari URL**: menempelkan alamat unduhan file font;
- **Tambah Font Sistem**: memakai font yang sudah terpasang di komputer Anda;
- **Font Rekomendasi**: beberapa font Mandarin / Jepang yang umum, diunduh dengan satu ketukan.

Untuk setiap font Anda bisa mencentang "Peran font" — "Font Teks Novel", "Font Kamus", "Video Subtitle Font", dan seterusnya bersifat independen satu sama lain; seret font untuk menentukan prioritas, sehingga yang di atas dipakai lebih dulu dan yang di bawah hanya mengisi karakter yang hilang. Bawaannya "Default (font buku / sistem)": tidak ada yang dipaksakan, font yang dideklarasikan EPUB itu sendiri dipakai, dan font sistem jika tidak ada.

Rantai font juga bergantung pada **bahasa konten**: kanji yang sama punya bentuk standar yang berbeda dalam bahasa Jepang, Mandarin Sederhana, dan Mandarin Tradisional, dan Fushi memilih font berdasarkan bahasa buku. Jika EPUB mendeklarasikan bahasanya, itu dipakai otomatis; jika salah atau tidak ada, tekan lama buku di Buku dan pilih "Bahasa konten" untuk mengaturnya manual. Bawaan global ada di **Pengaturan → Umum → Bahasa konten default**.

**Ukuran font**: 8–128, bawaan 22. Di ponsel, 18–24 biasanya nyaman; tablet dan komputer bisa lebih besar. **Ketebalan font**: 100–900, bawaan 400 (normal); naikkan ke 500–600 jika layar terlihat pudar atau font terlalu tipis.

## Tinggi baris, paragraf, dan margin

- **Tinggi baris**: 1–3×, bawaan 1,65. Pada teks vertikal ini adalah jarak antar kolom; dengan furigana, tinggi baris yang terlalu kecil menghimpit bacaan, jadi kami sarankan tidak di bawah 1,6.
- **Jarak paragraf**: ruang tambahan antar paragraf, 0–3em, bawaan 0.
- **Indentasi Paragraf**: berapa karakter setiap paragraf menjorok, bawaan 0 (memakai indentasi buku itu sendiri).
- **Perataan Teks**: meratakan setiap baris ke kedua tepi (atas dan bawah pada teks vertikal).
- **Margin atas / bawah / kiri / kanan**: dalam persentase layar, bawaan 2% kiri dan kanan dan 0 atas dan bawah. Turunkan agar lebih banyak teks muat di ponsel, naikkan untuk ruang kosong lebih banyak di tablet.
- **Tampilan halaman** (di **Tata letak → Sering digunakan**): hanya mode berhalaman, dengan "Tunggal", "Dua halaman", dan "Otomatis"; bawaan "Otomatis" menata dua halaman berdampingan pada perangkat lipat yang terbuka dan jendela lanskap yang lebar.

## Furigana (bacaan ruby)

Cara bacaan kecil di atas kanji pada buku Jepang ditampilkan diatur di **Pengaturan pembaca → Tema & font → Tampilan furigana** (juga di **Pengaturan → Membaca → Mode & orientasi**), dengan empat opsi:

- **Mati** (bawaan): tidak ada yang disembunyikan, furigana ditampilkan apa adanya;
- **Alihkan**: furigana disembunyikan secara bawaan tetapi tetap menyisakan ruangnya (jarak baris tidak melompat); mengetuk sebuah kata hanya memunculkan bacaan kata itu, dan ketukan tersebut tidak memicu pencarian — cocok untuk menebak bacaan dulu lalu memeriksanya;
- **Tersembunyi**: furigana tidak ditampilkan sama sekali;
- **Diredupkan**: ditampilkan seperti biasa tetapi dipudarkan agar tidak bersaing dengan teks; berfungsi di tema terang maupun gelap.

Ada juga pintasan "Alihkan furigana" (secara bawaan terikat pada penekanan stik kanan, R3, pada gamepad; tidak ada tombol keyboard bawaan, tetapi Anda bisa mengikatkannya — lihat [Pintasan dan gamepad](/faq/shortcuts-gamepad.id)): pada "Alihkan" ia memunculkan / menyembunyikan lagi semua bacaan di halaman sekaligus, pada "Diredupkan" ia sementara mengembalikan kecerahan penuh; pada "Mati" dan "Tersembunyi" tidak berpengaruh. Pencarian tidak bergantung pada furigana — meski bacaan disembunyikan, mengetuk sebuah kata tetap menampilkan bacaannya.

## Tema, gaya buku, dan ilustrasi

- **Kertas baca**: halaman **Tema & font** (atau **Pengaturan → Tampilan**) memiliki dua baris, "Kertas baca terang" dan "Kertas baca gelap", keduanya bawaan "Ikuti tema", yang mengambil warna dari tema terang atau gelap aplikasi saat ini. Anda juga bisa memilih manual — Krem, Biru Air, atau Eye Care pada mode terang, Abu-abu, Gelap, atau Hitam pada mode gelap (Hitam lebih hemat daya pada layar OLED). Saat aplikasi beralih antara terang dan gelap, pembaca beralih ke kertas yang sesuai.
- **Prioritaskan Gaya Buku**: aktif secara bawaan, menghormati CSS bawaan EPUB (gaya judul, tata letak khusus). Saat gaya buku bertentangan dengan pengaturan Anda (misalnya ukuran font yang dikunci di buku), matikan agar pengaturan Anda yang menang. Masih belum puas? Tekan lama buku di Buku dan pilih "Edit CSS Buku" untuk mengedit lembar gaya buku itu langsung; jika ada yang rusak, "Reset semua" memulihkannya.
- **Buramkan gambar (pelindung spoiler)**: ilustrasi ditampilkan buram sampai Anda mengetuk untuk memunculkannya, sehingga halaman berwarna tidak membocorkan apa pun saat Anda membalik halaman.
- **Gabung halaman ilustrasi ke dalam teks**: aktif secara bawaan; bab terpisah yang hanya berisi satu gambar digabung ke teks di dekatnya dan ditampilkan berkesinambungan, bukan memakan satu halaman sendiri.

## Situasi umum

- **Sudah ganti font tetapi tidak ada perubahan**: periksa dulu apakah "Prioritaskan Gaya Buku" aktif dan apakah CSS buku mengunci font; lalu pastikan font dicentang sebagai "Font Teks Novel" di pustaka font dan berada di dekat bagian atas.
- **Angka pada teks vertikal rebah dan tampak aneh**: atur "Orientasi Teks" ke "Tegak".
- **Furigana menumpuk dengan baris sebelumnya**: naikkan tinggi baris.
- **Kanji pada teks Jepang tampak seperti glif Mandarin Sederhana**: bahasa konten buku terdeteksi salah; tekan lama buku, pilih "Bahasa konten", dan atur ke Jepang.

Untuk bagian pembaca lainnya (ketuk untuk mencari, pembuatan kartu, progres), lihat [Bagaimana cara membaca light novel EPUB di Fushi?](/faq/epub-reader.id); belum punya Fushi? Kunjungi [halaman unduhan](/id/download).
