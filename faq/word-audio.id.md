---
title: "Bagaimana cara memasang audio kata di Fushi? Bagaimana mendengarnya saat pencarian dan memasukkannya ke kartu?"
description: "Pelafalan kata berasal dari sumber audio: pustaka pelafalan lokal dalam paket rekomendasi (Jepang + Inggris), basis data audio dengan format yang sama seperti Local Audio Server milik Yomitan, tautan online kustom, atau pustaka di komputer Anda lewat Fushi Interconnect. Setelah disiapkan, ketuk ikon speaker di popup pencarian untuk mendengarkan, dan kartu yang dibuat (ulasan Fushi atau Anki) otomatis mendapat audio kata."
category: "Pencarian & kamus"
order: 123
date: 2026-11-30
lang: id
---

Setiap entri di popup pencarian punya **ikon speaker** di sebelahnya: ketuk untuk mendengar pelafalan standar kata tersebut. Untuk bahasa Jepang ini sangat penting: cara baca kata kanji, pitch, vokal panjang, dan konsonan rangkap mudah salah jika hanya melihat kana, tetapi langsung jelas setelah sekali mendengar. Saat Anda membuat kartu, klip itu juga masuk ke kartu sehingga bisa didengar ketika mengulas di ulasan Fushi (atau Anki).

Namun speaker tidak mengeluarkan suara sendiri; ia mencari audio di **sumber audio** Anda. Halaman ini membahas jenis-jenisnya, cara memasangnya, dan cara memakainya.

Pertama, pisahkan dua hal: **audio kata** adalah tingkat kamus, "bagaimana kata ini diucapkan", satu klip pendek per kata; **audio kalimat** adalah dialog asli dari anime atau buku audio yang sedang Anda konsumsi, dipotong langsung dari medianya. Halaman ini hanya membahas yang pertama. Audio kalimat tidak perlu disiapkan: Fushi memotongnya dari apa pun yang sedang diputar saat Anda membuat kartu.

## Cara mudah: pustaka lokal di paket rekomendasi

Setelah memasang [paket rekomendasi](/faq/pack.id) di wizard pengenalan, Anda memiliki **pustaka audio pelafalan lokal** yang mencakup bahasa Jepang dan Inggris. Pustaka ini ada di perangkat Anda, jadi pencarian tidak memakai jaringan dan tidak menunggu: ketuk speaker lalu audio diputar. Jika Anda hanya belajar bahasa Jepang atau Inggris, paket ini sudah cukup.

Jika Anda belajar bahasa lain, atau tidak ingin memakai paket (ukurannya besar), lanjutkan membaca untuk menyiapkannya sendiri.

## Jenis sumber audio

Semuanya ada di **Pengaturan → Pencarian → Pengucapan & umpan balik → Kelola sumber audio** ("Atur audio pelafalan" di wizard pengenalan membuka dialog yang sama). Anda bisa menambahkan beberapa sumber; sumber dicoba sesuai urutan daftar:

| Sumber | Apa itu | Cocok untuk |
|---|---|---|
| **Audio lokal** | File basis data audio di perangkat ini | Offline, cepat, pencarian yang sering |
| **Audio jarak jauh** | Templat tautan http(s) yang mengembalikan file audio | Layanan pelafalan online yang sudah ada |
| **Fushi Interconnect** | Pustaka pelafalan di perangkat lain yang dipasangkan (biasanya komputer Anda) | Ponsel yang tidak ingin menyimpan file besar |

### Basis data audio lokal

Ketuk "**Tambah Database Audio Lokal**" dan pilih file basis data audio. Formatnya **sama** dengan yang dipakai Local Audio Server milik Yomitan: jika Anda sudah mengunduh data itu untuk Yomitan (rekaman dari NHK, kamus, jpod, forvo, dan lainnya), cukup pilih file basis datanya (`entries.db`; build Android biasanya memakai `android.db`) dan langsung bisa dipakai tanpa konversi.

Pemilih file punya opsi "**Referensi file asli (jangan salin)**": basis data tetap di tempatnya dan dibaca dari jalur aslinya; sumber akan rusak jika file dipindahkan atau dihapus. Basis data ini sering berukuran beberapa GB, jadi referensi menghemat salinan kedua. Di Android, jika sistem hanya memberi Fushi salinan sementara (tanpa jalur asli), Anda akan melihat pesan bahwa file yang dipilih adalah salinan sementara dan salinan permanen akan diimpor sebagai gantinya; dalam kasus itu menyalin adalah satu-satunya pilihan.

Sebuah basis data biasanya berisi beberapa sumber rekaman (kamus berbeda, pengisi suara berbeda). Setelah menambahkannya, gunakan "**Edit sumber**" pada sumber itu untuk mencentang sub-sumber yang dipakai dan mengatur "**Prioritas sumber**", misalnya taruh NHK sebelum forvo agar bacaan standar sang penyiar diutamakan.

Jika Anda melihat "Basis data audio tidak tersedia. Pilih kembali file DB asli.", kemungkinan besar Anda memindahkan atau menghapus file yang direferensikan; gunakan "Pilih kembali basis data audio" untuk mengarahkannya lagi, pengaturan sub-sumber Anda tetap tersimpan.

### Audio jarak jauh (tautan kustom)

Masukkan alamat http(s) dengan `{term}` (kata kepala) dan `{reading}` sebagai penampung; keduanya diganti dengan kata saat ini ketika pencarian. Tautan harus http(s) dan memuat penampung term atau reading, jika tidak tidak dapat disimpan. Tautan boleh mengembalikan file audio itu sendiri atau JSON daftar sumber audio bergaya Yomitan (jenis yang dikembalikan server audio lokal Yomitan); keduanya berfungsi.

Tautan yang menunjuk ke perangkat ini (`127.0.0.1`, `localhost`, dan sebagainya) akan diberi peringatan: arahkan ulang setelah berganti mesin. Anda bisa, misalnya, menyambungkan Yomitan Local Audio Server yang Anda jalankan sendiri dengan cara ini, tetapi karena Fushi bisa membaca basis data itu langsung, "Audio lokal" di atas lebih sederhana.

### Fushi Interconnect

Tidak ingin audio berukuran beberapa GB di ponsel? Setelah komputer menjalankan host [Fushi Interconnect](/faq/interconnect.id) dan ponsel dipasangkan, tambahkan sumber "**Fushi Interconnect**" di ponsel, lalu pencarian akan mengambil audio dari pustaka komputer. Saat komputer mati, sumber itu tidak bisa menjawab, jadi sebaiknya taruh sumber jarak jauh setelahnya sebagai cadangan.

## Mendengarkan saat pencarian

- **Ketuk speaker**: memutar sumber default, yaitu sumber pertama di daftar Anda yang memiliki kata tersebut.
- **Tekan lama speaker (layar sentuh) / klik kanan (desktop)**: membuka menu "pilih sumber audio" yang mendaftar setiap rekaman yang ditemukan tiap sumber aktif untuk kata ini (nama sumber + pengisi suara / varian); ketuk salah satu untuk memutar. Dengan fokus keyboard pada speaker, Shift+F10 atau tombol menu juga membukanya. Pilihan ini **hanya memengaruhi pemutaran itu**.
- **Pintasan**: "Putar audio kata" di grup "Popup kamus" berfungsi saat penunjuk berada di atas popup; ubah di Pengaturan → Umum → Keyboard dan gamepad → Pintasan.
- **Baca kata otomatis saat pencarian** (Pengaturan → Pencarian → Pengucapan & umpan balik, aktif secara default): memutar audio sumber pertama begitu popup terbuka. Matikan jika terlalu berisik.
- **Volume audio pencarian kata**: penggeser di grup yang sama yang mengatur volume audio kata saja, terpisah dari video dan buku audio.

Jika tidak ditemukan apa pun, "Tidak ada audio tersedia" muncul di sebelah speaker. Itu bukan kerusakan: basis data tidak memuat kata tersebut, atau kata kepala / bacaan tidak cocok (umum pada nama diri, kata baru, dan bacaan yang tidak lazim).

### Text-to-speech sebagai pilihan terakhir

Jika audio lokal maupun online tidak memiliki kata itu, Fushi beralih ke text-to-speech (TTS) untuk menghasilkan pelafalan kata, dan kartu juga memakainya. Secara default dipakai **Suara sistem** (mesin ucapan bawaan tiap platform); di grup "Pelafalan cadangan" pada **Pengaturan → Model → Sintesis suara (TTS)** Anda dapat memilih suara lain yang disiapkan di "Suara pembaca", atau "Jangan gunakan TTS", dan mengatur "Kecepatan suara cadangan" tersendiri. Dengan suara online, teks entri dikirim ke layanan tersebut. Bacaan sintetis tidak sebanding dengan rekaman asli, terutama pitch accent bisa meleset, jadi anggap hanya sebagai cadangan.

## Bagaimana audio kata masuk ke kartu

Saat Anda membuat kartu dengan tombol plus, audio kata otomatis masuk ke kartu. [Ulasan Fushi](/faq/srs.id) default memakai tipe catatan siap pakai "Kartu Fushi": audio langsung dimasukkan dan disimpan di pustaka ulasan, tidak ada yang perlu diatur.

### Jika Anda lebih suka tetap memakai Anki

Audio kata mengisi bidang yang dipetakan ke `{audio}`, dan file audio disimpan di koleksi media Anki, sehingga kartu memutarnya bahkan di luar Fushi.

- Dengan **dek Lapis** yang dibuat Fushi dalam satu ketukan, `ExpressionAudio` sudah dipetakan ke `{audio}`; tidak ada yang perlu diatur.
- Dengan tipe catatan Anda sendiri, petakan bidang audio ke `{audio}` di **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**.
- Pembuatan kartu memakai **sumber default** (klip yang sama dengan yang diputar speaker), bukan yang Anda pilih sementara dari menu tekan lama. Agar kartu selalu memakai sumber rekaman tertentu, pindahkan ke paling atas di "Kelola sumber audio" / "Edit sumber".
- Kartu juga mendapat **audio kalimat** (`{sentence-audio}`, dialog aslinya); jangan tertukar dengan keduanya.

Apakah audio kata sebaiknya di sisi depan kartu adalah soal metode belajar; kami menyarankan tidak menaruhnya di depan dan mendengarkan di sisi belakang, alasannya ada di [Apa yang perlu saya atur di Anki setelah terhubung?](/faq/anki-basics.id) (alasan yang sama berlaku untuk ulasan Fushi)

## Platform dan masalah umum

- **Penyimpanan ponsel tidak cukup**: gunakan "Referensi file asli" agar tidak menyalin, atau cukup pakai sumber "Fushi Interconnect" dan biarkan ponsel bertanya ke komputer.
- **Memilih basis data besar di Android lambat / gagal**: pastikan Anda memilih file basis datanya sendiri, bukan arsip; dengan "Referensi file asli (jangan salin)" dicentang dan jalur file asli tersedia, Fushi tidak membuat salinan beberapa GB lagi.
- **File ini bukan basis data audio yang dapat dipakai**: file salah (bukan basis data Local Audio Server, atau tidak berisi audio).
- **Sumber jarak jauh timeout / tidak bisa me-resolve host**: tautan salah, layanan tidak berjalan, atau jaringan tidak bisa menjangkaunya; hapus sumber jarak jauh yang tidak dipakai agar pencarian tidak menunggunya.
- **Hanya sebagian kata yang punya audio**: tidak ada pustaka yang mencakup semua kata. Menambah sumber lain (basis data lain atau yang online) menutup sebagian celah, tetapi jangan mengejar 100%.
- Pitch accent dan audio paling bagus dipakai bersama; lihat [Bagaimana menampilkan pitch accent bahasa Jepang](/faq/pitch-accent.id). Tombol lain di popup dibahas di [Bagaimana cara kerja popup pencarian?](/faq/lookup-popup.id)
