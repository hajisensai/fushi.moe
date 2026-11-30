---
title: "Anime / video saya tidak punya subtitle bahasa Jepang — bisakah pengenalan suara membuatnya?"
description: "Bisa. Di pemutar Fushi, menu subtitle → “Meja kerja subtitle” → “Buat subtitle” menjalankan model suara di perangkat pada seluruh episode dan menghasilkan subtitle teks yang bisa diketuk untuk mencari kata dan membuat kartu Anki. Tidak ada yang diunggah; proses pertama mengunduh sebuah model (sekitar 625 MB untuk model video Jepang), dan berfungsi di kelima platform — bukan hanya untuk video lokal, tetapi juga streaming online, video web, DVD / Blu-ray, dan berkas di luar pustaka."
category: "Video"
order: 83
date: 2026-11-30
lang: id
---

Kombinasi ideal untuk belajar bahasa Jepang dari anime adalah “video asli + subtitle bahasa Jepang”: subtitle yang bisa Anda ketuk untuk mencari kata dan dijadikan kartu lengkap dengan audio dan gambar asli dari kalimat tersebut. Namun banyak video tidak punya subtitle bahasa Jepang di mana pun — serial lama yang kurang dikenal, drama, acara variety, wawancara yang disimpan dari YouTube, kuliah yang Anda rekam sendiri. Jawaban Fushi adalah membiarkan perangkat “mendengarkan” sendiri: model pengenalan suara (ASR) di perangkat mengubah seluruh dialog episode menjadi subtitle teks berpenanda waktu, yang lalu Anda pakai seperti subtitle eksternal biasa.

Jawaban singkatnya: **bisa, berjalan sepenuhnya di perangkat Anda, dan tidak ada audio yang diunggah**; harganya adalah mengunduh model pada pertama kali, menunggu sebentar per episode, dan akurasi di bawah subtitle buatan manusia. Jika subtitle jadi sudah ada, [cari itu dulu](/faq/subtitle-download.id) — lebih cepat dan lebih akurat; lakukan transkripsi hanya bila tidak ada yang bisa ditemukan.

## Membuat subtitle dari pemutar

1. Buka video, masuk ke menu **subtitle** pemutar (grup trek subtitle) dan ketuk **Meja kerja subtitle**. Sejak 3.4.0 ini adalah halaman layar penuh di kelima platform: satu sisi berisi bahan rujukan (bingkai saat ini, tabel baris demi baris seluruh subtitle, subtitle bahasa lain pada saat yang sama), sisi lainnya berisi alat.
2. Di bagian atas alat terdapat **Buat subtitle**, dengan opsinya tertanam langsung di meja kerja:
   - **Target**: episode saat ini;
   - **Simpan file subtitle**: aktif secara bawaan; ia menulis `<video name>.<language>.srt` di samping video sehingga pemutar lain juga bisa memakainya (untuk streaming online, cakram, dan sumber lain yang tidak bisa ditulisi di sampingnya, berkasnya masuk ke folder subtitle milik Fushi);
   - **Bahasa**: hanya **Bahasa Jepang** dan **Bahasa Mandarin**; Fushi memilihkan salah satunya terlebih dahulu berdasarkan bahasa isi video, tag trek audio, atau metadata hasil scraping;
   - **Model ucapan**: apakah model ucapan video untuk bahasa ini sudah diunduh; jika belum, ketuk **Unduh model**;
   - **Segmentasi**: lihat “Apa fungsi MOSS di bawah “Subtitle video bahasa Jepang”?” di bawah;
   - **Proofreading AI**: lihat di bawah.
3. Ketuk **Mulai**. Panel menampilkan progres tahap demi tahap; Anda bisa **Batal** di tengah jalan, dan **Lanjutkan** kemudian melanjutkan dari langkah yang sudah selesai.
4. Setelah selesai, subtitle dilampirkan dan dipilih sebagai subtitle eksternal, dan entri baru muncul di daftar trek subtitle. Ketuk kata pada subtitle untuk mencarinya, ketuk tanda plus untuk [membuat kartu](/faq/first-card.id).

Dalam beberapa kasus (misalnya ketika audio judul Blu-ray saat ini tidak bisa dibaca), meja kerja tidak menampilkan opsi tertanam, hanya satu baris **Buat subtitle**; mengetuknya akan menjelaskan alasannya, atau langsung membuka panel transkripsi yang dijelaskan di bawah.

### Bukan bahasa Jepang atau Mandarin? Matikan “Simpan file subtitle”

Dengan **Simpan file subtitle** nonaktif, Buat subtitle hanya menyisakan **Target**, **Simpan file subtitle**, dan **Proofreading AI**, dan **Mulai** membuka panel **Transkripsi di perangkat**. Jalur ini dipakai di dalam Fushi dan mendukung lebih banyak bahasa ucapan dan mesin; setelahnya Anda tetap bisa menyimpan file dengan **Ekspor file subtitel** di panel transkripsi:

- **Bahasa ucapan**: bahasa yang diucapkan dalam video. Memilih bahasa yang salah menghasilkan teks ngawur dan merupakan penyebab kegagalan paling umum;
- **Model**: setiap bahasa punya model bawaan; dropdown menyebutkan apakah itu “Khusus — paling akurat untuk bahasa ini” atau multibahasa, cocok untuk ponsel atau desktop, dan berapa ukuran unduhannya;
- **Akselerasi**: bawaannya “Otomatis”, atau “CPU saja”.

Jika model belum diunduh, ketuk **Unduh model**, lalu **Mulai transkripsi**. Panel menampilkan progres, waktu berjalan, perkiraan sisa waktu, dan kecepatan relatif terhadap waktu nyata. Anda bisa **Jeda** di tengah jalan; progres disimpan pada titik pemeriksaan, dan **Lanjutkan transkripsi** kemudian melanjutkan dari tempat berhenti, bukan mulai dari awal. Subtitle yang dibuat disimpan per episode, jadi masih ada saat Anda membukanya lagi.

Daftar model di panel transkripsi juga memiliki **Cloud (Whisper API)**: ia mengunggah audio ke penyedia yang Anda tetapkan untuk “Transkripsi cloud” di “Pengaturan › AI”, dan penyedia itu menagih Anda; jika tidak Anda pilih, tidak ada audio yang diunggah.

**Proofreading AI** bersifat opsional. Dengan Simpan file subtitle aktif, ia lebih dulu menyusun glosarium nama diri dalam karya tersebut, lalu memperbaiki nama dan kata yang salah dengar serta menambahkan tanda baca; dengan penyimpanan nonaktif, AI memperbaiki salah ketik dan tanda baca setelah transkripsi. Keduanya tidak mengubah jumlah baris maupun waktunya; keduanya mengirim teks hasil pengenalan ke penyedia yang Anda tetapkan untuk “Koreksi subtitel” di “Pengaturan › AI”, dan menjelaskan apa yang dikirim saat pertama kali Anda mengaktifkannya; biarkan nonaktif dan tidak ada yang diunggah.

Video yang bisa dipakai: setiap berkas video lokal; sejak 3.4.0 juga streaming online, video yang diputar di halaman web, cakram DVD / Blu-ray, dan berkas yang tidak ada di pustaka — Fushi mengambil audio penuh episode dan membuat subtitle secara lokal.

Saat Anda menonton video dari perangkat lain lewat [Fushi Interconnect](/faq/interconnect.id), ada dua kasus:

- **Simpan file subtitle aktif** (bawaan): seluruh pembuatan berjalan di host yang memiliki video, dan panel menampilkan “Berjalan di `<host>`”. Model ucapan, MOSS, dan proofreading AI adalah milik host (proofreading AI memakai penyedia yang ditetapkan untuk “Koreksi subtitel” di host); subtitle ditulis di samping video pada host, lalu diambil kembali dan dilampirkan sebagai subtitle eksternal di sisi Anda. Jika Fushi di host terlalu lama, panel meminta Anda memperbarui host terlebih dahulu.
- **Simpan file subtitle nonaktif**: host memotong trek audio penuh episode saat ini dan mengirimkannya, lalu ditranskripsikan di panel transkripsi di perangkat ini.

Selain itu, di mana pun videonya berada, ketika host Interconnect yang dipasangkan menawarkan transkripsi, panel transkripsi mendapat pilihan **Jalankan di**: **Perangkat ini** atau “`<host>` (host interconnect)”, yang menyerahkan audio ke host itu untuk ditranskripsikan.

## Alat lain di meja kerja subtitle

- **Ekstrak bahasa Jepang dari subtitle dwibahasa**: jika Anda hanya punya subtitle dwibahasa Mandarin–Jepang, alat ini menyimpan hanya baris bahasa Jepang sebagai subtitle baru dan beralih ke sana, tanpa menyentuh aslinya;
- **Atur ulang waktu dengan model suara**: menyesuaikan waktu setiap baris dengan audionya, lihat “Atur ulang waktu” di bawah;
- **Selaraskan ke subtitel tertanam**: menyelaraskan subtitle eksternal dengan trek subtitle teks bawaan video.

Jika subtitle Mandarin yang tertanam di gambar mengganggu, “Masker subtitle” di grup “Subtitle tertanam” pada **Pengaturan → Video → Subtitle** dapat menutupinya; dengan mode penempatan **Pintar**, ia memakai OCR di perangkat untuk menemukan teks tertanam dan menutupinya hanya saat ada teks di layar, sementara subtitle milik Fushi tetap tampil di atas masker.

## Seberapa besar modelnya dan di mana disimpan

Model dibagi menurut bahasa; Anda hanya mengunduh yang Anda pakai:

- **Bahasa Jepang** untuk video memakai NVIDIA Parakeet TDT-CTC 0.6B ja, model khusus bahasa Jepang: pada anime dan audio lain yang bercampur musik dan efek suara, tingkat kesalahan pembacaannya kira-kira separuh dari ReazonSpeech. Ponsel dan komputer tanpa GPU yang dapat dipakai menjalankan versi terkuantisasi int8, sekitar 625 MB; di Windows dengan GPU bermemori video minimal 4 GB digunakan versi fp32, sekitar 2,5 GB. k2-v2 dari ReazonSpeech (sekitar 160 MB dalam int8) adalah model Jepang untuk ucapan yang bersih, seperti buku audio.
- **Inggris, Mandarin, Kanton, Korea, Rusia, Vietnam, dan Thai** masing-masing punya model khusus.
- **Jerman, Spanyol, Prancis, Italia, Belanda, Portugis, Turki, Indonesia, dan Arab** berbagi satu model multibahasa (Omnilingual, sekitar 1 GB) — cakupan luas, tetapi kurang akurat per bahasa dibanding model khusus; panel transkripsi menandainya “Besar — terbaik di GPU desktop”.

Model yang sudah diunduh dikelola di **Pengaturan → Model → Model pengenalan suara**: tiap bahasa menunjukkan apakah sudah diunduh dan berapa ruang yang dipakai, berapa yang dibutuhkan, atau bahwa unduhannya sebagian. Hapus yang tidak dipakai untuk mengosongkan ruang; Anda akan diminta mengunduh lagi saat berikutnya mentranskripsikan bahasa itu. Jika berkas model rusak dan tidak bisa dibaca, Fushi menghapusnya otomatis dan meminta Anda mengunduhnya lagi. Jika unduhan gagal atau tidak pernah selesai, lihat [model tidak mau diunduh](/faq/model-download.id).

Jika Anda suka bereksperimen dengan model, panel transkripsi ini juga menawarkan **Tambah model lokal…**: pilih folder berisi ekspor sherpa-onnx (tiga serangkai encoder / decoder / joiner, atau satu model CTC, plus tokens.txt). Berkas tetap di tempatnya dan tidak disalin.

## Berapa lama satu episode

Tergantung perangkat dan akselerasi. Kira-kira:

- **Windows dengan GPU khusus**: Otomatis menjalankan model fp32 di GPU (DirectML), kombinasi tercepat. Panel transkripsi menampilkan “Berjalan di …” sehingga Anda bisa melihat apakah GPU atau CPU yang dipakai, dan memberi tahu bila GPU tidak tersedia lalu beralih ke CPU;
- **macOS / Windows tanpa GPU / Linux**: Otomatis memakai int8 di CPU, yang cukup cepat. macOS juga menyediakan opsi akselerasi **CoreML (FP32)**, tetapi dalam pengujian tidak selalu lebih cepat daripada CPU pada model Jepang, sehingga bukan bawaan;
- **Android / iOS**: model Jepang yang ringan juga berjalan di ponsel, tetapi jauh lebih lambat dan lebih boros baterai serta panas — colokkan pengisi daya dan biarkan berjalan. Model multibahasa besar ditandai “Besar — berjalan di ponsel, tetapi lambat”.

Angka “kecepatan ×N” di panel transkripsi adalah kecepatan saat ini relatif terhadap durasi audio; sekali lihat Anda tahu berapa lama harus menunggu.

Di iOS 26 / macOS 26 daftar model juga memuat **Ucapan sistem (Apple)**: memakai model suara bawaan sistem alih-alih mengunduh model Fushi, meski pada pertama kali memakai suatu bahasa, sistem tetap mengunduh aset bahasanya sendiri (disimpan oleh sistem dan dibagi antaraplikasi). Mesin ini tidak bisa dijeda di tengah berkas; menghentikannya membuang progres berkas yang sedang berjalan.

## Seberapa akurat, dan kapan memburuk

Pengenalan suara bukan transkripsi manusia — sesuaikan ekspektasi Anda:

- Adegan dengan **dialog jelas dan musik tenang** (anime keseharian, drama, wawancara, konten ala podcast) hasilnya akurat; kosakata sehari-hari pada dasarnya benar dan lebih dari cukup untuk mencari kata dan membuat kartu;
- Adegan dengan **musik dan efek suara yang berat** (pertarungan, OP / ED, lagu sisipan) cenderung melewatkan baris atau salah karakter;
- **Ucapan yang tumpang tindih, teriakan, dialek, dan gumaman** juga menurunkan hasil;
- Nama, nama diri, dan kata rekaan sering ditulis sebagai homofon — toh Anda tidak bisa mencarinya, jadi tidak terlalu berpengaruh;
- Jangan berharap banyak dari lagu.

Tips praktis:

- **Pilih bahasa yang benar** — bahasa yang salah adalah alasan umum “hasilnya jadi ngawur”;
- Pada Blu-ray / film dengan beberapa trek audio, alihkan pemutar ke trek bahasa Jepang lebih dulu; Fushi mentranskripsikan trek audio yang sedang dipilih;
- Sebelum membuat kartu, periksa apakah barisnya sesuai dengan yang Anda dengar; jika ada karakter yang salah, perbaiki di editor kartu sebelum menyimpan daripada menghafal kesalahan pengenalan;
- Baris pada subtitle yang dihasilkan dipotong berdasarkan jeda ucapan, sehingga panjangnya berbeda dari subtitle buatan manusia — itu normal.

## Apa fungsi MOSS di bawah “Subtitle video bahasa Jepang”?

Sebelum model suara dapat mentranskripsikan sebuah episode, audio harus dipotong menjadi potongan-potongan pendek. Langkah ini disebut **segmentasi**. Anda memilih caranya di **Pengaturan → Model → Subtitle video bahasa Jepang**, dan panel pembuatan punya pilihan **Segmentasi** yang sama:

- **Jendela geser**: memotong audio menjadi jendela tetap 15 detik. Berjalan di semua perangkat, tetapi potongannya tidak peduli siapa yang bicara dan di mana kalimat berakhir;
- **MOSS**: model terpisah, MOSS-Transcribe-Diarize (dijalankan lewat audio.cpp), lebih dulu mendengarkan seluruh episode lalu membaginya menjadi kalimat berlabel pembicara; setelah itu model video Jepang, Parakeet, mentranskripsikannya satu per satu. Teks yang didengar MOSS sendiri disimpan sebagai draf kedua yang dibandingkan oleh koreksi AI saat diaktifkan;
- **Otomatis** (bawaan): memakai MOSS jika komputer ini dapat menjalankannya dan berkas MOSS sudah diunduh, jika tidak memakai jendela geser, dan panel menjelaskan mengapa MOSS tidak dipakai (misalnya “MOSS tidak tersedia: model MOSS belum diunduh”). Jika Anda memilih **MOSS** secara eksplisit dan tidak bisa berjalan, pembuatan berhenti dengan galat alih-alih diam-diam beralih ke cara lain.

MOSS tidak terbatas pada bahasa Jepang: ia menyegmentasi kedua pilihan di **Bahasa** pada panel pembuatan, **Bahasa Jepang** dan **Bahasa Mandarin**. Untuk bahasa Mandarin, kalimat yang dipotong MOSS ditranskripsikan oleh model X-ASR zipformer, bukan Parakeet.

Mengapa layak: dalam pengujian pada 12 episode anime, beralih dari jendela geser ke segmentasi MOSS adalah peningkatan akurasi tunggal terbesar (tingkat kesalahan pembacaan sebelum koreksi AI turun dari sekitar 14% menjadi sekitar 11%), dan baris terpotong tepat di tempat dialog terpotong.

Perangkat yang bisa memakainya:

- **Windows dengan kartu grafis NVIDIA**: seri RTX 20 atau lebih baru dengan driver R580 atau lebih baru; Otomatis menjalankannya di CUDA;
- **Linux (x64)**: saat GPU terdeteksi, Otomatis menjalankannya di Vulkan;
- Di Windows dengan kartu grafis AMD atau Intel, Anda bisa memilih Vulkan secara manual di **Backend MOSS** (belum diuji), atau CPU;
- **macOS, Android, dan iOS** tidak memiliki MOSS dan selalu memakai jendela geser. Saat pembuatan berjalan di host yang dipasangkan (panel menulis “Berjalan di …”), pemakaian MOSS bergantung pada kartu grafis host tersebut.

MOSS diunduh terpisah dan tidak termasuk dalam model pengenalan suara: ketuk **Unduh MOSS** di **Pengaturan → Model → Subtitle video bahasa Jepang**, atau di **Segmentasi** pada panel pembuatan. Di Windows dengan CUDA ukurannya sekitar 2 GB termasuk runtime CUDA; dengan Vulkan atau CPU sekitar 1,2 GB. Jika tidak dipakai lagi, **Hapus file MOSS** mengosongkan ruangnya.

## Sudah punya subtitle yang hanya tidak sinkron? Gunakan “Atur ulang waktu”

Jika Anda punya subtitle bahasa Jepang yang waktunya tidak cocok dengan versi video ini (potongan BD vs. WEB, atau selisih frame rate yang makin menyimpang seiring waktu), Anda tidak perlu mentranskripsi dari nol. **Atur ulang waktu dengan model suara** di meja kerja subtitle mendengarkan episode dan memakai hasil pengenalan sebagai acuan untuk mengoreksi waktu tiap baris — **tanpa mengubah satu karakter pun dari teks atau urutannya** — dan menyimpan hasilnya sebagai subtitle baru, tanpa menyentuh berkas asli. Jika hanya beberapa baris yang cocok, ia menyuruh Anda memeriksa bahasa ucapan dan apakah subtitle ini milik episode ini. Cara lain memperbaiki waktu: [subtitle tidak cocok dengan gambar](/faq/subtitle-sync.id).

## Buku audio memakai transkripsi yang sama

Transkripsi di perangkat yang sama juga menggerakkan buku audio: saat mengimpor buku audio Anda bisa membuat subtitle di perangkat, yang kemudian diselaraskan dengan teks untuk sorotan baris demi baris — lihat [cara kerja buku audio](/faq/audiobook.id).

Jika Anda belum punya Fushi, dapatkan dari [halaman unduhan](/id/download); transkripsi di perangkat berfungsi di Android, iOS, Windows, macOS (Apple Silicon), dan Linux.
