---
title: "Bagaimana cara mengimpor manga lokal (CBZ / ZIP / PDF / folder gambar) ke Fushi, mencari kata, dan membuat kartu?"
description: "Di halaman Impor perpustakaan manga, gunakan “Impor Manga” atau “Folder impor”: CBZ / ZIP / PDF / .mokuro / folder gambar didukung, sedangkan CBR / RAR / CB7 memerlukan 7-Zip. Setelah diimpor, OCR manga di perangkat membaca balon dialog sehingga Anda bisa mengetuk teks untuk mencari kata dan membuat kartu (secara default ke ulasan Fushi, atau ke Anki) lengkap dengan kalimat dan gambar halamannya."
category: "Manga"
order: 71
date: 2026-11-30
lang: id
---

Manga adalah salah satu materi yang paling mudah ditekuni saat belajar bahasa Jepang: gambarnya membantu menebak makna, dialognya pendek dan kasual, dan kosakata Anda bertambah nyata hanya dalam satu volume. Kendalanya, halaman manga berupa gambar sehingga teksnya tidak bisa dipilih. Solusi Fushi adalah menjalankan **OCR manga** terlebih dahulu: ia mengenali teks di dalam balon dan menaruh lapisan teks tak terlihat di atas halaman, sehingga Anda bisa mengetuk kata dan membuat kartu seperti di e-book. Artikel ini membahas file manga yang sudah Anda miliki — cara mengimpor, mengenali, dan membuat kartu darinya. Untuk manga yang Anda ikuti secara online, lihat [Bagaimana cara membaca manga online dan meng-OCR teksnya untuk membuat kartu?](/faq/manga-online.id).

Impor dan pembacaan lokal berfungsi di semua platform, termasuk iOS (sesuai aturan App Store, build iOS hanya tidak memiliki sumber manga online).

## Format manga apa saja yang didukung Fushi?

Satu “volume” di perpustakaan manga bisa berupa salah satu dari berikut; Fushi menentukannya dari isi file, bukan hanya ekstensinya:

- **Folder gambar**: satu folder berisi halaman-halaman satu volume, dalam format JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: gambar halaman di dalam arsip. `.zip` juga merupakan ekstensi kamus Yomitan, jadi Fushi membuka arsipnya untuk memastikan benar-benar berisi gambar halaman sebelum mengimpornya sebagai manga.
- **CBR / RAR / CB7**: memerlukan 7-Zip untuk diekstrak. Installer Windows sudah menyertakannya; di macOS / Linux, `7z` atau `7za` harus terpasang dan ada di PATH. Jika tidak bisa diimpor di ponsel, konversikan ke CBZ atau ekstrak menjadi folder gambar di komputer terlebih dahulu.
- **PDF**: manga hasil pindai sering berupa satu PDF; perpustakaan manga merendernya halaman demi halaman menjadi gambar. Perhatikan bahwa PDF yang sama bila diimpor dari rak buku akan menjadi buku PDF di pembaca PDF — untuk membacanya sebagai manga, impor dari perpustakaan manga.
- **EPUB (hasil pindai)**: EPUB yang hanya berisi gambar halaman juga bisa diimpor sebagai manga; EPUB biasa dengan teks asli sebaiknya masuk rak buku, lihat [pembaca e-book](/faq/epub-reader.id).
- **.mokuro**: file hasil OCR yang dibuat oleh alat mokuro. Impor bersama gambar halamannya dan teksnya sudah tersedia, tanpa perlu pengenalan — lihat [Apa itu mokuro?](/faq/mokuro.id).

Jika Anda tidak sengaja mengimpor arsip manga lewat rak buku, Fushi menampilkan “Ini sepertinya manga”; tekan **Impor sebagai manga** untuk beralih ke alur manga. Di Android, Anda juga bisa “Buka dengan” Fushi atau “Bagikan” CBZ / CBR / CB7 ke Fushi dari pengelola file atau aplikasi lain untuk mengimpornya langsung.

## Cara impor: satu volume, sekaligus banyak, atau folder yang terus dipindai Fushi

Buka **Manga** di bilah bawah → tab **Impor** di bagian atas. Ada tiga tombol:

1. **Impor Manga**: membuka dialog impor, tempat Anda bisa “Pilih file manga” atau “Pilih folder manga”, atau cukup menyeret file ke dialog (desktop). Untuk satu volume Anda bisa mengisi judul; kosongkan untuk memakai nama file.
2. **Folder impor**: setelah memilih folder, Anda ditanya mau diapakan — **Tambah sebagai sumber perpustakaan** (terus memindai folder ini untuk manga baru, cocok untuk folder yang terus Anda tambahi volume) atau **Impor sekali saja**.
3. **Jaringan**: menambahkan perpustakaan jarak jauh SFTP / FTP / WebDAV sebagai sumber, untuk manga yang tersimpan di NAS.

Aturan impor massal: jika folder yang Anda pilih tidak memiliki gambar halaman sendiri tetapi langsung berisi sejumlah file volume utuh (CBZ / ZIP / EPUB / .mokuro dan sebagainya), Fushi memberi tahu bahwa ia menemukan N file volume dan akan mengimpor masing-masing sebagai buku tersendiri dengan judul dari nama filenya, lalu melaporkan berapa yang berhasil, dilewati, dan gagal. Folder yang berisi gambar halaman sekaligus file volume diperlakukan sebagai folder gambar.

## Mengenali saat impor: wizard impor OCR

Di bagian bawah dialog impor ada tombol **Impor manga dengan OCR** yang membuka wizard OCR: pilih folder gambar, isi judul jika perlu, lalu pilih —

- **Jalankan OCR**: kenali seluruh volume terlebih dahulu baru tambahkan ke perpustakaan, dengan progres ditampilkan sebagai “Halaman x / y”;
- **Impor tanpa OCR**: tambahkan sekarang dan kenali nanti di pembaca.

Wizard memiliki tombol **Pengaturan OCR** yang langsung menuju pengaturan mesin, sehingga model yang baru diunduh bisa dipilih saat Anda kembali. Jika folder sudah memiliki file `.mokuro`, wizard menyuruh Anda memakai impor biasa; menjalankan wizard pada buku yang sudah ada di perpustakaan disebut “Kenali teks volume”, dan jika setiap halaman sudah memiliki data OCR, ia memberi tahu bahwa tidak perlu dijalankan lagi (menjalankan ulang akan menimpa data).

## Mengenali teks dan mengetuk untuk mencari

Pengenalan lokal memerlukan model pada pertama kali: **Pengaturan → Manga → OCR Manga** (halaman yang sama dengan **Pengaturan → Model → OCR**), pilih “Model OCR lokal” lalu tekan **Unduh model**; jika unduhan dalam aplikasi tidak berhasil, gunakan **Impor model lokal** untuk membawa file yang Anda unduh sendiri (atau zip yang berisinya). Cara memilih model dan mesin dibahas di [OCR manga salah membaca teks — apa yang bisa saya lakukan?](/faq/manga-ocr-tips.id). “Mesin OCR default” bawaan adalah model lokal — sepenuhnya offline, tidak ada yang diunggah; Anda juga bisa beralih ke “OCR perangkat”, atau Google Lens, yang memerlukan koneksi jaringan dan mengunggah gambar halaman ke Google (ia meminta persetujuan Anda sebelum mengenali). Pengenalan seluruh volume diantrekan di latar belakang; **Tugas OCR** di bilah atas rak manga menampilkan progres dan memungkinkan Anda menjeda atau melanjutkan.

Ada dua cara memicu pengenalan, di **Pengaturan pembaca → OCR** → “Pemicu OCR”:

- **Saat dibuka**: membuka volume memulai pengenalan seluruh volume di latar belakang dari halaman saat ini, dengan progres di pojok kanan atas;
- **Manual**: bilah alat mendapat tombol **Kenali volume ini** untuk saat Anda membutuhkannya.

Hasilnya ditulis kembali ke data manga (dalam format yang sama dengan yang dipakai mokuro), sehingga saat dibuka lagi tidak ada yang perlu dijalankan ulang. Setelah dikenali:

- **ketuk teks di dalam balon** untuk memunculkan kamus, seperti di e-book;
- di desktop, tahan **Shift** sambil menggerakkan mouse untuk mencari saat diarahkan; jika “Cari teks OCR saat diarahkan” diaktifkan, Shift tidak diperlukan;
- aktifkan “Tampilkan wilayah teks yang dikenali” untuk melihat garis tepi tiap kotak teks, yang membantu membedakan “tidak dikenali” dari “ketukan meleset”.

## Membuat kartu: apa yang masuk ke kartu?

Tekan tanda plus di popup pencarian untuk membuat kartu. Pengaturannya sama dengan jenis media lain: secara default kartu masuk ke [ulasan Fushi](/faq/srs.id); jika Anda ingin tetap memakai Anki, atur **Pengaturan → Pembuatan Kartu → Tujuan mining** ke Anki (jika Anki belum terhubung, baca [Bagaimana cara menghubungkan Anki?](/faq/anki.id)). Untuk panduan dari awal, lihat [kartu pertama Anda](/faq/first-card.id):

- **Kalimat**: seluruh kalimat yang disusun ulang dari geometri OCR — balon yang Anda ketuk, bukan hanya satu kata;
- **Gambar**: halaman tempat teks yang Anda ketuk berada. Jika dua halaman ditampilkan berdampingan, yang diambil adalah halaman tempat teks berada, bukan sekadar yang pertama dari keduanya;
- kata, bacaan, definisi, dan kolom lain berasal dari kamus seperti biasa.

Manga tidak memiliki trek suara, jadi kartu biasanya tanpa audio kalimat (kecuali volume yang dijadikan [manga bersuara](/faq/voiced-manga.id), yang dialognya memiliki suara); pelafalan kata itu sendiri tetap bisa ditambahkan seperti biasa, lihat [audio kata](/faq/word-audio.id).

## Membaca lebih nyaman: panel demi panel, zoom balon, peningkatan resolusi, bacakan

Volume yang sudah dikenali mendapat bantuan membaca berikut di pembaca (sejak 3.4.0):

- **Baca panel demi panel**: menelusuri halaman satu balon dialog demi satu dengan sisanya digelapkan (tingkat gelapnya bisa diatur); bersama **Strip teks ucapan**, yang menata baris-baris hasil pengenalan halaman sebagai teks, huruf kecil atau tulisan tangan menjadi mudah dibaca dan diketuk. Dengan **Navigasi panel AI** aktif, panel yang terdeteksi difokuskan satu per satu sebelum halaman berganti.
- **Perbesar balon dialog di tempat**: diamlah di atas sebuah balon (di desktop, tahan Ctrl atau diam sejenak, sesuai pilihan Anda) untuk memperbesar balon itu saja, tanpa memperbesar seluruh halaman.
- **Peningkatan resolusi AI untuk halaman beresolusi rendah**: hasil pindai beresolusi rendah ditingkatkan di perangkat Anda, dengan mode ringan yang cepat dan mode kualitas tinggi yang memerlukan GPU Windows.
- **Bacakan**: “Bacakan” di bilah alat membacakan baris-baris hasil pengenalan satu per satu dengan sintesis suara, dengan kontrol baris sebelumnya / berikutnya.

## Pengaturan pembaca dan masalah umum

Pengaturan pembaca dibagi menjadi halaman “Mode / Filter / OCR”. Yang sering dipakai: **Arah baca** (pilih “Kanan ke kiri” untuk manga Jepang), **Mode membaca** (Halaman ganda / Webtoon / Halaman vertikal dan sebagainya), **Offset spread** (jika pasangan halaman salah, beralih ke “Sampul sendiri” atau “Pasangkan dari halaman 1”), **Halaman lebar sendiri**, **Pangkas tepi**, **Pisahkan halaman lebar**, serta filter seperti kecerahan, kontras, Balik warna, dan Skala abu-abu. Pengaturan bisa global atau hanya untuk judul saat ini.

- **Tidak ada halaman setelah impor**: pastikan gambarnya dalam salah satu format yang tercantum di atas; memilih level yang salah (folder induk yang penuh subfolder) juga menyebabkan hal ini — pilih folder volume yang spesifik, atau gunakan impor massal.
- **CBR / RAR tidak bisa diimpor**: pasang 7-Zip di desktop (Windows sudah memilikinya), konversikan ke CBZ di ponsel.
- **Tidak ada gambar halaman saat memilih .mokuro di iOS**: memilih satu file .mokuro di iOS tidak membawa gambar halaman di sebelahnya. Pilih seluruh folder volume (.mokuro beserta folder gambar halamannya), atau kemas volume menjadi .zip / .cbz lalu impor.
- **Mengetuk tidak berefek**: pastikan dulu halaman sudah dikenali (“Tampilkan wilayah teks yang dikenali” menampilkan kotak-kotaknya). Tanpa kotak berarti belum dikenali atau mesin belum disiapkan; jika muncul pesan tidak ada mesin OCR yang tersedia, unduh model atau ganti mesin di pengaturan OCR Manga.

Jika Anda belum memiliki Fushi, kunjungi [halaman unduhan](/id/download); untuk cara belajar lainnya, lihat [imersi](/id/immersion).
