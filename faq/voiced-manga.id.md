---
title: "Apa itu manga bersuara? Bagaimana mengubah satu volume manga menjadi versi audio multi-suara di Fushi dan mendengarkannya sambil membaca?"
description: "Manga bersuara adalah fitur baru di Fushi 3.4: tekan lama volume manga lokal di rak dan buka “Meja kerja manga audio”. Fitur ini menjalankan OCR pada dialog, meminta AI membaca halaman untuk menandai siapa yang mengucapkan tiap baris, memungkinkan Anda menetapkan suara TTS untuk setiap karakter, lalu membuat seluruh volume, yang kemudian dapat Anda tinjau dan ulangi baris demi baris. Baris juga dapat memakai ulang audiobook yang cocok dari karya yang sama atau dipotong dari drama CD / trek audio anime. Lalu tekan “Bacakan” di pembaca manga untuk mendengarkan sambil membaca, dan kartu yang Anda buat membawa baris bersuara tersebut. Berfungsi di kelima platform; penandaan AI memerlukan penyedia AI milik Anda sendiri dengan model yang mendukung gambar."
category: "Manga"
order: 74
date: 2026-11-30
lang: id
---

Manga bersuara mengubah satu volume manga menjadi **versi audio**. Pemutaran berjalan halaman demi halaman dan menyorot tiap balon dialog saat dibacakan. Karakter yang berbeda mendapat suara yang berbeda, dan halaman tanpa dialog tetap tampil sejenak agar Anda bisa menikmati gambarnya. Setelah selesai dibuat, Anda bisa mendengarkan sambil membaca. Kata-kata dalam dialog tetap bisa dicari dengan mengetuknya dan bisa dijadikan kartu, dan kartu tersebut membawa audio suara dari baris itu.

Fitur ini baru di versi 3.4. Untuk membukanya, buka rak lalu **tekan lama (atau klik kanan) sebuah volume manga → “Meja kerja manga audio”**. Di desktop, tampilan cepat di bilah samping manga juga menampilkan tombol “Tambah Audio” untuk volume yang belum punya audio, dan tombol itu membuka meja kerja yang sama.

## Yang dibutuhkan terlebih dahulu

| Apa | Catatan |
|---|---|
| **Volume manga lokal** | Hanya **volume lokal** yang bisa dipakai (lihat [mengimpor manga lokal](/faq/manga-local.id)). Bab daring yang belum diunduh tidak bisa diberi suara. |
| **Teks dialog (OCR)** | Langkah pertama meja kerja menjalankan OCR pada seluruh volume dan melewati halaman yang sudah selesai. Jika pengenalan buruk, lihat [saat OCR manga salah membaca](/faq/manga-ocr-tips.id). |
| **Penyedia AI** (hanya untuk jalur “penandaan AI + sintesis”) | Siapkan penyedia di **Pengaturan → AI** dan tetapkan ke fitur “Arahan audio manga”. Model harus menerima gambar. Saat menandai satu volume, Fushi mengirim setiap halaman yang berisi teks ke penyedia itu sebagai JPEG yang diperkecil, beserta teks OCR, dan penyedia menagih Anda sesuai tarifnya sendiri. Fushi meminta persetujuan Anda pada kali pertama dan menampilkan perkiraan jumlah permintaan sebelum setiap proses. Jika Anda menolak, tidak ada yang diunggah. |
| **Suara TTS** (hanya untuk sintesis) | Suara yang sama dengan yang dipakai pembacaan audiobook: suara sistem, layanan daring seperti Microsoft Edge, dan layanan yang berjalan di mesin Anda atau di LAN seperti VOICEVOX, GPT-SoVITS, atau Irodori-TTS. Di komputer, Fushi juga bisa memasang Irodori-TTS untuk Anda dalam satu langkah (Windows 64-bit, Mac Apple silicon, atau Linux 64-bit). Perbedaan antar mesin dan cara memasangnya: [suara pembaca dan mesin TTS lokal](/faq/tts-voices.id). |

Meja kerjanya sendiri berjalan di Windows, macOS, Linux, Android, dan iOS. Suara yang bisa dipakai bergantung pada platform. Irodori-TTS lokal hanya tersedia di desktop, jadi ponsel biasanya mengandalkan suara sistem, suara daring, atau layanan yang berjalan di mesin lain di LAN.

## Tiga cara memberi suara pada satu volume

Anda dapat memilih jalur yang berbeda untuk setiap karya:

1. **Penandaan AI + sintesis**: jalur umum, dibahas rinci di bagian berikutnya.
2. **Pakai ulang audiobook**: jika audiobook dari novel aslinya ada di pustaka Anda dan sudah diselaraskan, tambahkan di “Sumber audiobook” → “Tambah audiobook”. Fushi mencari setiap baris manga di dalam novel dan memakai potongan rekaman itu untuk setiap baris yang ditemukan. “Kebijakan sumber audio” punya tiga pilihan: **Utamakan audiobook** (pakai rekaman bila ditemukan dan sintesis sisanya), **Hanya audiobook** (baris yang tidak ditemukan tetap senyap), dan **Hanya sintesis**. Dengan mesin Irodori lokal terpasang, baris hasil sintesis memakai suara narator audiobook. Jalur ini juga memerlukan naskah pertunjukan, jadi tandai volume terlebih dahulu.
3. **Trek audio drama / anime**: di “Trek audio drama / anime”, tambahkan trek drama CD atau video anime sesuai urutan putar lalu tekan “Transkripsi dan cocokkan”. Fushi mentranskripsi ucapan di perangkat Anda dan mencocokkannya dengan volume halaman demi halaman, sehingga halaman berganti sendiri saat pemutaran. Bagian yang tidak cocok tetap diputar, hanya tanpa sorotan. Jalur ini memerlukan model pengenalan ucapan di perangkat (diunduh di Pengaturan pada kali pertama) dan FFmpeg, tetapi **tidak memerlukan penyedia AI**.

“Impor audio manga”, di meja kerja dan di menu kartu buku, mendaftarkan manifes audio jadi yang sudah Anda miliki.

## Penandaan AI + sintesis, langkah demi langkah

Meja kerja menampilkan empat langkah, di rel samping pada layar lebar atau di bagian atas pada layar sempit, masing-masing dengan progres terkininya:

1. **Kenali baris**: OCR untuk seluruh volume. Tetap berjalan di latar belakang jika Anda meninggalkan halaman.
2. **Naskah pertunjukan**: tekan “Anotasi volume ini”. AI melihat gambar halaman dan menandai **pembicara**, **jenis** (narasi, pikiran, ucapan, teriakan, gumaman, lewati…), **nada**, dan **urutan baca** setiap baris. OCR sering mengembalikan blok teks yang tidak berurutan sesuai urutan baca, dan langkah ini mengembalikannya ke urutan yang benar. Efek suara dan catatan tulisan tangan ditandai sebagai lewati. Untuk serial dengan banyak volume, “Anotasi seluruh serial” membawa karakter dari satu volume ke volume berikutnya. Lalu gunakan “Tinjau baris di halaman”, yang menampilkan pembicara “tidak dikenal” dan baris yang ditandai AI “Keyakinan rendah” lebih dulu, dan perbaiki pembicara dengan mencocokkan ke halaman aslinya. **Baris yang Anda edit tetap dipertahankan saat volume dianotasi ulang.**
3. **Karakter & suara**: tekan “Tetapkan suara” dan pilih suara untuk setiap karakter, termasuk narasi. Pilihan disimpan untuk **seluruh serial** secara default, sehingga volume berikutnya memakainya secara otomatis. Aktifkan “Hanya volume ini” untuk mengubah volume yang sedang dibuka saja.
4. **Pratinjau & ekspor**: tekan “Buat audio volume ini” untuk mensintesis semuanya, atau “Jalankan seluruh serial”. Setelah itu, putar baris satu per satu di studio.

### Meninjau dan mengulang satu baris

- **Sebuah baris terdengar salah**: buka “Edit suara baris ini” untuk mengubah pembicara, jenis, nada, dan intensitas. Anda juga bisa menulis “Catatan penyampaian” (misalnya 「おずおずと」), yang akan diperankan oleh suara yang menerima instruksi, atau memakai “Ketik teks yang akan dibaca” untuk memperbaiki salah ketik OCR. Hanya baris itu yang dibuat ulang, bukan seluruh volume.
- **Anda ingin versi lain**: “Seed baru” membuat versi baru, yang lalu bisa Anda “Simpan” atau “Kembalikan”.
- **Baris yang gagal disintesis** tercantum di “Baris tanpa suara” dan untuk sementara senyap di audio jadi. Gunakan “Coba lagi dengan suara lain” (yang menelusuri “Suara percobaan ulang” Anda secara berurutan), “Pilih suara”, atau “Ketik teksnya”.

Emosi juga dipakai saat sintesis. Suara dengan kontrol emosi memakainya langsung, sedangkan suara lain mengungkapkannya dengan mengubah kecepatan, nada, dan volume.

## Mendengarkan dan membuat kartu

- Saat audio siap, buka volumenya dan tekan “**Bacakan**” di bilah alat pembaca. Audio jadi diputar mulai dari halaman yang sedang Anda buka. Bilah pemutaran memiliki penggeser dan sakelar “Ikuti halaman”: matikan untuk membalik halaman sendiri tanpa audio ikut melompat.
- Audio jadi memakai kanal pemutaran yang sama dengan audiobook, sehingga tetap diputar di latar belakang.
- Cari kata dan buat kartu seperti biasa saat diputar. Audio kalimat pada kartu berasal dari baris bersuara itu bila tersedia.

Tanpa audio jadi, “Bacakan” bekerja seperti sebelumnya: sintesis satu suara secara langsung, tanpa perlu meja kerja.

## Pindah ke perangkat lain: paket audio manga

“Ekspor paket audio manga” di meja kerja menggabungkan gambar halaman, OCR, naskah pertunjukan, audio jadi, dan pemeranan serial ke dalam satu berkas. Jalankan “Impor paket audio manga” di perangkat lain (dari meja kerja atau dialog impor manga) dan paket langsung bisa diputar, tanpa perlu membuat ulang apa pun. Paket ini hanya dimaksudkan untuk memindahkan audio antar **perangkat Anda sendiri**.

## Situasi umum

- **“Tetapkan penyedia AI ke arahan audio manga di Pengaturan › AI terlebih dahulu”**: fitur belum diberi AI. Lihat tabel di atas.
- **“OCR dijalankan ulang; naskah harus dianotasi ulang”**: naskah terikat pada blok teks OCR. Setelah Anda menjalankan ulang pengenalan, nomor blok berubah, jadi anotasi ulang lalu buat ulang (baris yang Anda edit sendiri tetap dipertahankan).
- **Pembuatan lambat**: kecepatan sepenuhnya bergantung pada mesin TTS. Suara daring dan suara sistem cepat. Model besar Irodori lokal terdengar paling bagus tetapi memerlukan GPU diskret dengan VRAM besar, dan satu volume penuh bisa memakan waktu berjam-jam. Pembuatan berjalan dalam antrean latar belakang, sehingga Anda bisa mengerjakan hal lain sementara itu.
- **Fushi tidak menyertakan suara karakter**: semua suara berasal dari mesin TTS atau paket suara yang Anda siapkan sendiri.
