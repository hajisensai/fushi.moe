---
title: "Format buku apa saja yang bisa diimpor Fushi? Bagaimana memasukkan EPUB, PDF, dan TXT ke rak buku?"
description: "Buku bisa mengimpor EPUB, PDF, dan teks biasa seperti TXT, HTML, dan Markdown (otomatis dikonversi ke EPUB); Anda juga bisa membaca teks yang ditempelkan langsung, mengimpor seluruh arsip 7z / zip / rar (termasuk yang terenkripsi dan multi-bagian), membuat buku audio hanya dari subtitle + audio, memindai seluruh folder, dan bermigrasi dari cadangan Hoshi Reader. MOBI / AZW3 dan e-book berproteksi DRM tidak didukung."
category: "Buku"
order: 65
date: 2026-11-30
lang: id
---

Langkah pertama untuk membaca light novel di Fushi dan mencari kata dengan satu ketukan adalah memasukkan buku ke rak buku Anda. Artikel ini membahas **apa yang bisa diimpor, apa yang tidak, titik masuk mana yang dipakai**, dan seberapa jauh tiap format bisa dipakai setelah diimpor.

## Format yang didukung

| Format | Menjadi apa | Ketuk untuk cari kata | Catatan |
|---|---|---|---|
| **EPUB** | EPUB apa adanya | Ya | Format yang diutamakan: mempertahankan tata letak asli, furigana, daftar isi, dan ilustrasi |
| **PDF** | Buku PDF yang ditampilkan halaman demi halaman | Ya, untuk PDF dengan lapisan teks | Progres berdasarkan nomor halaman, penanda didukung; PDF hasil pindai tidak punya teks — lihat di bawah |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, serta RST, Org, CSV, TSV, LOG, JSON, XML | Otomatis dikonversi ke EPUB | Ya | Hanya teks, tanpa tata letak asli |
| **Subtitle (SRT / VTT / ASS / SSA / LRC) + audio** | Buku audio yang disusun ulang dari teks subtitle | Ya | Alternatif saat Anda tidak punya bukunya — lihat [Bagaimana cara memakai buku audio?](/faq/audiobook.id) |

**Tidak didukung**: format Kindle seperti MOBI, AZW3, dan KFX, FB2, dokumen Word (DOCX), dan file apa pun yang memakai **DRM** (proteksi salin). Format Kindle harus dikonversi dulu ke EPUB dengan alat lain; buku berproteksi DRM tidak bisa dibuka Fushi, dan Fushi tidak menyediakan cara menghapus DRM — saat membeli, pilih toko yang menjual EPUB tanpa DRM.

Bila buku yang sama tersedia dalam beberapa format, **pilih EPUB**: ini satu-satunya format yang mempertahankan tata letak vertikal asli, furigana, dan daftar isi sekaligus tetap memungkinkan Anda mengubah ukuran dan jenis font dengan bebas. PDF cocok untuk buku yang tata letak halamannya adalah isinya (buku pelajaran, buku penuh grafik); TXT cocok untuk arsip web novel berupa teks polos — paling sederhana dibaca, tetapi pencarian kata dan pembuatan kartu berfungsi sama saja.

Manga tidak lewat jalur ini: jika di "Impor Buku" Anda memilih file manga seperti arsip gambar CBZ / ZIP atau file `.mokuro`, Fushi akan menampilkan "Ini sepertinya manga" dan, setelah Anda mengonfirmasi, menyerahkannya ke pengimpor manga.

## Titik masuk 1: Impor Buku (satu per satu)

Di bilah bawah, buka **Buku → Impor** lalu ketuk **Impor Buku** (saat rak buku kosong, "Ke halaman impor" juga membawa Anda ke sini; langkah "Impor buku dan buku audio" pada orientasi awal adalah dialog yang sama):

1. **Pilih EPUB** (pilih file buku): pilih file EPUB, PDF, atau teks; judul diisi dari nama file;
2. **Judul buku** dan **Penulis (opsional)** bisa diedit;
3. Untuk memakai sampul lain, ketuk **Pilih Gambar Sampul**;
4. Jika hanya ingin membaca, Anda bisa langsung mengimpor. Untuk buku audio, pilih juga **Pilih file subtitle** dan **Pilih File Audio**, lalu Fushi menyelaraskan subtitle dengan teks.

Jika buku dengan nama sama sudah ada di rak buku, muncul pemberitahuan "Buku duplikat": "Ya, tambahkan akhiran" mengimpor salinan lain dengan akhiran bernomor, "Tidak, batalkan" melewati buku ini. (Sejak 3.4.2, jika file buku yang sudah ada di rak hilang, mengimpor ulang file aslinya akan mengisinya kembali di tempat dan mempertahankan progres baca, statistik, dan koleksi.)

**Arsip utuh**: sejak 3.4.0 Anda bisa memilih arsip 7z / zip / rar di "Pilih EPUB"; Fushi mengekstraknya, mengimpor semua EPUB / PDF / TXT di dalamnya sekaligus, dan menutup dengan satu ringkasan (berapa yang terimpor, sudah ada di rak, gagal). Arsip terenkripsi akan meminta kata sandi (Anda bisa mencentang "Ingat kata sandi"), dan untuk arsip multi-bagian Anda memilih bagian pertama (`.001`) dengan bagian lainnya di folder yang sama. Arsip yang ternyata hanya berisi gambar halaman diserahkan ke impor manga. zip dan 7z diekstrak di kelima platform; rar membutuhkan 7-Zip (disertakan di penginstal Windows; di macOS / Linux, `7z` atau `7za` harus ada di PATH Anda).

Di desktop (Windows, macOS, Linux) Anda juga bisa **menyeret file langsung ke jendela rak buku**, yang membuka dialog impor yang sama dengan file sudah terisi. Ponsel juga punya jalan pintas:

- **Android**: di pengelola file, peramban, aplikasi obrolan, atau aplikasi lain, gunakan "Buka dengan" Fushi atau "Bagikan" ke Fushi pada EPUB / PDF / TXT (atau manga CBZ / CBR / CB7), dan file langsung diimpor dan dibuka;
- **iOS**: taruh buku di app File pada Di iPhone (atau iPad) › Fushi › Books, lalu ketuk "Impor dari app File" di Fushi; lihat [Bagaimana cara memasang Fushi di iOS?](/faq/ios-limits.id).

## Tanpa file sama sekali: baca teks yang ditempel

Saat Anda hanya punya teks (artikel web, log obrolan, lirik lagu), buka **Buku → Impor → Tempel teks**: tempel atau ketik teksnya, beri judul, lalu ketuk "Baca". Teks disimpan di perpustakaan Anda sebagai buku dengan posisi baca yang tersimpan, dan pencarian kata serta pembuatan kartu berfungsi seperti di buku lain.

## Titik masuk 2: Impor folder (massal)

Untuk satu direktori penuh buku, gunakan **Buku → Impor → Impor folder**, pilih direktorinya, lalu pilih salah satu dari dua opsi:

- **Tambah sebagai sumber perpustakaan**: Fushi mengingat direktori itu dan terus memindainya, sehingga buku baru yang Anda masukkan ditambahkan otomatis;
- **Impor sekali saja**: memindai dan mengimpor, tanpa menyimpan lokasi pemindaian.

Pemindaian folder hanya mengambil **EPUB dan PDF** (impor TXT dan file teks lain satu per satu dengan "Impor Buku"). File subtitle dan audio yang bernama sama dengan sebuah buku dipasangkan dengannya sebagai bahan buku audio. Jika Anda menghapus buku dari direktori sumber perpustakaan, Fushi menghapusnya dari rak buku pada pemindaian berikutnya (hanya entri perpustakaan yang disentuh — file sumber Anda tidak pernah dihapus); kembalikan filenya dan pemindaian berikutnya mengimpornya lagi.

Sumber perpustakaan juga bisa berupa direktori jarak jauh: di bawah **Tambah sumber** pilih **Jaringan** (perpustakaan jarak jauh SFTP / FTP / WebDAV), dan Fushi mengunduh buku jarak jauh ke perangkat sebelum mengimpornya — berguna jika Anda menyimpan buku di NAS.

## Titik masuk 3: bermigrasi dari pembaca lain

Jika Anda pernah memakai Hoshi Reader, buku, posisi baca, dan statistik baca Anda bisa dipindahkan sekaligus: di Hoshi Reader, cadangkan perpustakaan Anda di "Settings › Backup" untuk mendapatkan file `Books_….hoshi`; lalu di Fushi buka **Pengaturan → Sinkronisasi & Cadangan → Cadangan lokal → Impor pihak ketiga** dan ketuk **Pilih file cadangan**. Sebelum mengimpor Anda melihat pratinjau berapa buku yang baru dan berapa yang sudah ada di perpustakaan; buku yang sudah ada tidak diimpor dua kali, dan mengimpor cadangan yang sama lagi tidak menggandakan hitungan apa pun.

Dua jalur lagi yang tidak melibatkan impor file:

- **Web novel online**: baca secara online dengan plugin LNReader, atau unduh rentang bab sebagai EPUB langsung ke rak buku — lihat [Bagaimana cara membaca web novel online dengan plugin LNReader?](/faq/novel-online.id) (tidak tersedia di iOS);
- **Buku di perangkat lain**: setelah [Interkoneksi Fushi](/faq/interconnect.id) disiapkan, buku di perpustakaan komputer atau server bisa dibaca langsung di ponsel Anda.

## Perbedaan format setelah diimpor

**EPUB** memberikan pengalaman paling lengkap: teks vertikal, furigana, CSS buku, ilustrasi, dan daftar isi semuanya dipertahankan, dan ketiga mode baca serta setiap pengaturan tipografi tersedia — lihat [Bagaimana cara membaca light novel EPUB di Fushi?](/faq/epub-reader.id).

**PDF** ditampilkan halaman demi halaman di pembaca PDF terpisah, dengan tata letak yang sama seperti edisi cetaknya, tetapi Anda tidak bisa mengubah ukuran font atau beralih antara teks vertikal dan horizontal. Jika PDF punya lapisan teks (diekspor langsung dari teks), mengetuk teks akan mencari kata dan membuat kartu; **PDF hasil pindai** (setiap halaman berupa gambar) tidak berisi teks, jadi tidak ada yang bisa diketuk — tekan lama bukunya di Buku dan pilih "Konversi ke manga" untuk mengubahnya menjadi manga halaman demi halaman, dan setelah OCR manga mengenali teksnya, teks itu bisa diketuk; untuk kembali ke PDF, pilih "Konversi kembali ke buku". EPUB berbasis gambar bisa dikonversi dengan cara yang sama.

**TXT dan teks biasa lainnya** diubah menjadi EPUB sederhana: paragraf dipisah di baris kosong dan bab baru dimulai kira-kira setiap 30.000 karakter (bab dinamai "Bab 1", "Bab 2"… — judul seperti 「第一章」 di teks asli tidak dideteksi); judul Markdown `#` menjadi judul di dalam teks. Setelah diimpor, tampilan sepenuhnya bergantung pada pengaturan pembaca Anda — lihat [Pengaturan tipografi](/faq/reader-typography.id).

Anda tidak perlu memilih encoding: selain UTF-8 / UTF-16, **encoding lawas seperti Shift-JIS, EUC-JP, GBK, Big5, dan EUC-KR dideteksi otomatis di kelima platform** (Android dan iOS mencoba deteksi charset sistem lebih dulu dan, jika tidak bisa memastikan, beralih ke deteksi bawaan Fushi seperti di versi desktop). File langka yang tetap tidak bisa dikenali akan didekode sebagai UTF-8 dan tampil acak; simpan ulang sebagai UTF-8 di editor teks lalu impor lagi.

## Situasi umum

- **"Format file tidak didukung"**: ekstensinya tidak ada di tabel di atas — misalnya MOBI, AZW3, atau DOCX.
- **Buku yang diimpor tidak bisa dibuka**: kemungkinan besar memakai DRM, atau EPUB-nya sendiri rusak.
- **TXT yang diimpor tampil acak**: encoding-nya tidak dikenali; simpan ulang sebagai UTF-8 di editor teks lalu impor lagi.
- **File TXT di folder tidak terambil**: pemindaian folder hanya mengenali EPUB dan PDF; gunakan "Impor Buku" untuk TXT.
- **Menambahkan buku audio ke buku yang sudah diimpor**: tekan lama bukunya di Buku dan pilih "Impor Buku Audio" — lihat [Bagaimana cara memakai buku audio?](/faq/audiobook.id).
- **Di mana buku dan data disimpan**: saat impor, isi buku disalin ke folder Fushi sendiri, sehingga buku yang diimpor sendiri tetap berfungsi meskipun Anda menghapus file aslinya; detailnya di [Di mana data saya disimpan?](/faq/data.id).

Belum memasang Fushi? Pilih platform Anda di [halaman unduhan](/id/download).
