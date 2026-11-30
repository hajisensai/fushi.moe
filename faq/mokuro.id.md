---
title: "Apa itu mokuro, dan bagaimana Fushi membaca manga berformat .mokuro?"
description: "mokuro adalah alat OCR sumber terbuka untuk manga Jepang yang menghasilkan file .mokuro berisi kotak teks beserta isinya. Fushi mengimpor .mokuro beserta gambar halamannya secara langsung untuk ketuk-untuk-cari-kata dan pembuatan kartu Anki, dan menyimpan hasil OCR manga miliknya sendiri dalam format yang sama; di desktop ia dapat memanggil mokuro yang sudah Anda instal, dan di luar iOS katalog Mokuro bawaan menyediakan volume yang sudah dilengkapi OCR."
category: "Manga"
order: 72
date: 2026-10-12
lang: id
---

Jika Anda pernah mencari di komunitas belajar bahasa Jepang "bagaimana cara mencari kata di manga", Anda mungkin pernah mendengar tentang mokuro. Artikel ini menjelaskan apa itu mokuro, isi file `.mokuro`, dan tiga hal terkait mokuro di Fushi: mengimpor file `.mokuro` yang sudah ada, memanggil alat baris perintah mokuro milik Anda sendiri, dan menjelajahi katalog Mokuro bawaan.

## Apa itu mokuro?

[mokuro](https://github.com/kha-white/mokuro) adalah alat baris perintah sumber terbuka: Anda memberinya folder berisi gambar halaman manga, lalu ia mendeteksi balon dialog halaman demi halaman di komputer Anda, mengenali bahasa Jepang di dalamnya, dan menulis hasilnya. Buka hasilnya di pembaca pendampingnya di peramban, dan Anda bisa memilih teks pada halaman manga lalu mencarinya dengan kamus peramban seperti Yomitan.

Yang dilakukannya adalah menghilangkan hambatan "manga hanyalah gambar, teksnya tidak bisa dipilih". Harganya: harus memasang lingkungan Python dan model di komputer, menjalankan pengenalan pada setiap volume secara utuh, dan pengenalan, pencarian, serta pembuatan kartu tersebar di alat-alat yang terpisah.

mokuro versi baru (mulai v0.2) menulis hasil satu volume ke satu file `.mokuro`, yang pada dasarnya adalah JSON: ukuran tiap halaman, posisi setiap kotak teks, apakah vertikal, dan teks tiap baris di dalam kotak. Gambar halamannya sendiri tidak ada di dalamnya — biasanya berada di folder dengan nama yang sama dengan file `.mokuro`, dan hanya keduanya bersama-sama yang membentuk volume lengkap.

## Bagaimana Fushi membaca .mokuro?

Pembaca manga Fushi memakai format data mokuro secara internal: baik teks dikenali oleh mokuro maupun oleh OCR manga milik Fushi sendiri, hasilnya masuk ke struktur yang sama, dan pembaca memakainya untuk melapisi halaman dengan lapisan teks tak terlihat — **ketuk teks untuk mencarinya**, ketuk tanda plus untuk membuat kartu (kartu membawa seluruh kalimat dari balon itu dan gambar halamannya; lihat [mengimpor manga lokal](/faq/manga-local.id)).

Untuk mengimpor volume mokuro yang sudah ada: bilah bawah **Manga** → **Impor** → **Impor Manga**, lalu salah satu dari berikut:

- **Pilih file `.mokuro`**: Fushi mencari gambar halaman di sebelahnya memakai jalur yang tercatat di `.mokuro`;
- **Pilih folder yang berisi `.mokuro` dan folder gambar halamannya**: jika folder berisi tepat satu `.mokuro`, folder itu diimpor sebagai volume tersebut beserta OCR-nya — tidak akan disangka folder gambar biasa sehingga teksnya hilang;
- **Pilih folder berisi beberapa volume**: jika folder langsung berisi beberapa file `.mokuro`, folder itu diimpor sekaligus sebagai satu buku per volume, masing-masing dengan OCR-nya sendiri;
- **CBZ / ZIP beserta `.mokuro` bernama sama**: `book.cbz` dengan `book.mokuro` di sebelahnya juga dikenali.

**Catatan untuk iOS**: memilih satu file `.mokuro` di iOS tidak bisa ikut membawa gambar halaman di sebelahnya (sistem hanya memberi akses ke satu file itu). Pilih seluruh folder volume (.mokuro dan folder gambar halamannya), atau kemas volume ke dalam .zip / .cbz lalu impor.

Ketika gambar halaman tidak cocok, Fushi tidak mengimpor diam-diam volume tanpa teks atau dengan halaman yang hilang; ia melaporkan persis halaman mana yang tidak punya gambar, sehingga Anda bisa memeriksa struktur folder. Jika setelah impor Anda menjalankan pengenalan pada volume seperti itu, panduan OCR akan mengingatkan bahwa setiap halaman sudah punya data OCR dan tidak perlu dijalankan lagi (menjalankan ulang akan menimpa data yang ada).

## Anda tidak perlu mokuro untuk mendapatkan teks: OCR manga bawaan Fushi

Banyak orang mengira manga harus diproses dengan mokuro dulu sebelum Fushi bisa membacanya. Tidak perlu. Fushi punya **OCR manga** sendiri: unduh model lokal di **Pengaturan → Manga → OCR Manga**, dan CBZ / ZIP / PDF / folder gambar apa pun yang Anda impor bisa dikenali langsung di pembaca, dengan hasil disimpan dalam format mokuro sehingga tidak ada yang perlu dijalankan ulang di lain waktu. Pengenalan berjalan di perangkat, model lokal bawaan berjalan di kelima platform, dan jika ponsel terlalu lambat, Anda bisa menyerahkan pengenalan ke server Fushi Interconnect yang dipasangkan (lihat [Fushi Interconnect](/faq/interconnect.id)). Perbedaan antar mesin dan cara menyetelnya ada di [OCR manga salah mengenali teks — apa yang bisa saya lakukan?](/faq/manga-ocr-tips.id).

Jadi di dalam Fushi, mokuro lebih merupakan "mesin eksternal opsional" dan "sumber data siap pakai": pustaka manga yang dulu Anda proses dengan mokuro bisa dipindahkan apa adanya dan tetap berfungsi.

Cara memilih di antara keduanya:

- **Anda hanya membaca di ponsel atau tablet**: pengenalan bawaan Fushi sudah cukup — tidak perlu komputer, dan tidak perlu menyelesaikan satu volume penuh lebih dulu: "Saat dibuka" mulai mengenali dari halaman yang sedang Anda lihat, sehingga teks muncul seiring Anda membaca;
- **Anda sudah punya satu pustaka penuh yang diproses dengan mokuro**: impor file `.mokuro` langsung; ratusan volume tidak perlu dikenali lagi;
- **Anda lebih suka pengenal tertentu**: di desktop Anda bisa beralih antara model bawaan dan mokuro eksternal untuk membandingkan; mengenali ulang sebuah volume mengganti hasilnya dengan hasil mesin baru;
- **Anda tidak mau mengenali berulang-ulang**: apa pun mesinnya, hasil disimpan dalam data manga itu sendiri (dalam format mokuro), jadi sejak itu ia terbuka dengan teks dan hanya berjalan lagi saat Anda memilih "Jalankan ulang OCR untuk volume ini…".

## Memanggil mokuro yang terinstal dari Fushi (hanya desktop)

Jika mokuro sudah terpasang di komputer Anda dan Anda menyukai hasilnya, Fushi dapat memanggilnya langsung:

1. di **Pengaturan → Manga → OCR Manga**, pada grup "Alat eksternal", isi **Jalur CLI mokuro eksternal**; biarkan kosong untuk deteksi otomatis (pertama variabel lingkungan `FUSHI_MOKURO`, lalu `mokuro` di PATH Anda);
2. tekan **Deteksi** — jika muncul "Terdeteksi: `<versi>`", berarti ditemukan;
3. setel **Mesin OCR default** ke **mokuro eksternal** ("Memanggil baris perintah mokuro yang Anda instal sendiri. Hanya desktop.").

Sejak itu, saat Anda memakai panduan impor OCR atau "Kenali volume ini" di pembaca, Fushi menjalankan mokuro pada folder gambar dan mengimpor `.mokuro` yang dihasilkan. Kegagalan umum masing-masing punya pesan yang jelas — executable mokuro tidak ditemukan, mokuro lama tidak menghasilkan keluaran dan dihentikan, mokuro keluar dengan kode bukan nol, mokuro selesai tetapi keluaran .mokuro tidak ditemukan — jadi periksa jalurnya dan apakah mokuro sendiri bisa berjalan dari baris perintah.

## Katalog Mokuro bawaan: unduh volume yang sudah ber-OCR

Di antara sumber manga ada **Katalog Mokuro bawaan** (secara default katalog di mokuro.moe), berisi manga yang disiapkan komunitas dan sudah dilengkapi data OCR `.mokuro`:

1. **Jelajah → Sumber** (tab "Sumber" di pustaka manga bekerja sama), pilih "Manga" dan buka **Katalog Mokuro bawaan**;
2. temukan judul dengan "Cari seri", centang volume yang Anda inginkan, lalu tekan **Unduh yang dipilih**;
3. setiap volume melewati tiga tahap — mengunduh data OCR, mengunduh arsip volume, mengekstrak — arsip besar dilanjutkan setelah terputus, dan kegagalan server sementara dicoba ulang otomatis; kemajuan ada di "Unduhan katalog manga" pada antrean unduhan, dan volume yang selesai tampil sebagai "Diimpor".

Setelah diunduh, langsung baca dan ketuk — tanpa langkah pengenalan. Entri ini berada di daftar yang sama dengan sumber manga yang disediakan ekstensi; matikan sakelar di kirinya dan ia hilang dari Jelajah. Alamat situs katalog dapat diubah di **Pengaturan → Manga** pada grup "Katalog online" ("URL katalog online"; kosong berarti situs default).

**Batasan platform**: katalog Mokuro bawaan dihitung sebagai sumber manga online, jadi **build iOS tidak memilikinya karena aturan App Store** (sama seperti sumber ekstensi Mihon); katalog ini tersedia di Android, Windows, macOS, dan Linux. Pengguna iOS tetap bisa menyiapkan file `.mokuro` beserta gambar halaman di komputer, mengemasnya sebagai CBZ / ZIP, dan mengimpornya di iPhone / iPad, lihat [Apa yang kurang di versi iOS?](/faq/ios-limits.id).

Untuk sumber manga online lainnya, lihat [Apa itu ekstensi Mihon / Aniyomi?](/faq/mihon.id) dan [membaca manga online](/faq/manga-online.id).
