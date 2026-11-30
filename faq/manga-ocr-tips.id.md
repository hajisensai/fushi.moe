---
title: "OCR manga Fushi salah membaca atau melewatkan teks — apa yang bisa saya lakukan? Bagaimana cara kerja teks vertikal/horizontal, model, dan mesin?"
description: "Saat OCR manga tidak akurat, tentukan dulu jenis masalahnya: Fushi menangani teks vertikal dan horizontal secara otomatis untuk setiap kotak teks; ganti model lokal (Manga CTC, Charspot, dan lainnya, atau impor model PaddleOCR Anda sendiri) atau mesinnya (lokal / perangkat / Google Lens / mokuro eksternal / server interkoneksi), biarkan “Pengenalan AI” membaca ulang teks yang meragukan, lalu jalankan ulang OCR untuk volume tersebut."
category: "Manga"
order: 73
date: 2026-11-30
lang: id
---

OCR manga menebak teks dari gambar: balon dialog yang tidak beraturan, teks vertikal dan horizontal bercampur, furigana yang terselip di samping, tulisan tangan dan efek suara di seluruh halaman — tidak ada pengenal yang 100% benar. Artikel ini membahas apa saja yang bisa Anda atur di Fushi saat pengenalan salah, dan hanya mencantumkan opsi yang benar-benar ada di aplikasi. Jika Anda belum pernah memakai OCR manga, mulailah dari [mengimpor manga lokal](/faq/manga-local.id) atau [membaca manga online](/faq/manga-online.id).

## Pertama: terlewat, atau salah baca?

Buka **Pengaturan Pembaca → OCR** (bilah alat juga punya tombol dengan nama yang sama) dan aktifkan **Tampilkan wilayah teks yang dikenali**. Setiap kotak teks yang dikenali akan diberi garis tepi:

- **Tidak ada kotak di atas balon**: teks itu tidak terdeteksi (kotak terlewat). Umum terjadi pada teks yang sangat kecil, teks yang menempel di tepi halaman, dan huruf judul yang sangat berhias;
- **Ada kotak, tetapi pencarian menampilkan kata yang salah**: teks terdeteksi, tetapi karakternya salah dibaca;
- **Ada kotak dengan teks yang benar, tetapi ketukan tidak mengenainya**: kemungkinan besar Anda mengetuk di luar kotak, atau di desktop Anda mencoba mencari saat diarahkan tanpa menahan Shift (atau aktifkan “Cari teks OCR saat diarahkan”).

Jika satu halaman penuh tidak punya kotak, berarti halaman itu belum dikenali. Dengan “Pemicu OCR” disetel ke **Manual**, tekan **Kenali volume ini** di bilah alat; dengan **Saat dibuka**, pengenalan berjalan di latar belakang mulai dari halaman saat ini, dengan progres di pojok kanan atas.

## Apakah saya perlu beralih antara teks vertikal dan horizontal?

Tidak — dan memang tidak ada pengalihnya. Fushi menentukan arah **untuk setiap kotak teks** secara otomatis:

- kotak yang lebih tinggi daripada lebarnya (balon dialog vertikal yang umum) dikirim utuh ke pengenal utama;
- kotak yang lebarnya setidaknya sama dengan tingginya (paragraf horizontal seperti sinopsis halaman judul, perkenalan karakter, catatan penulis) lebih dulu dipecah menjadi baris-baris, setiap baris dikenali sendiri-sendiri, dan furigana disaring;
- balon lebar yang sebenarnya berisi dua atau tiga kolom dialog vertikal ditentukan lewat pemungutan suara dari baris-baris yang terdeteksi; jika baris vertikal menang, balon tetap dikenali utuh sebagai teks vertikal, bukan dicacah.

Jadi masalah seperti “paragraf horizontal keluar jadi sampah” atau “satu baris vertikal terpotong dua” biasanya diatasi dengan mengganti pengenal, bukan dengan mencari pengaturan arah.

## Mengganti model lokal: Manga CTC, Charspot, dan lainnya

**Pengaturan → Manga → OCR Manga** (halaman yang sama dengan **Pengaturan → Model → OCR**) menawarkan pilihan berikut di bawah “Model OCR lokal”:

- **Manga CTC (cepat)**: model default. Model PP-OCRv6 yang disetel untuk manga (ditingkatkan ke Kellenok v0.3 di 3.4.0) yang membaca setiap kolom teks secara terpisah; unduhan kecil, cepat, dan **akurat bahkan di halaman yang penuh furigana**;
- **Charspot small (Jepang, akurat)**: membaca satu blok sekaligus dan jauh lebih akurat daripada default pada manga Jepang, tetapi sekitar sepertiga lebih lambat dan lebih lemah pada teks horizontal dan blok yang sangat panjang;
- **Charspot nano (Jepang, tercepat)**: Charspot small versi mini — unduhan 7 MB, sekitar empat kali lebih cepat, sedikit kurang akurat;
- **NAR small (Jepang, unduhan besar)**: sama akuratnya dengan Charspot small tetapi lebih lambat dan unduhannya 213 MB; mengetuk kata kurang presisi dibanding model lain;
- **PP-OCRv6 medium (Mandarin)** dan **PP-OCRv5 Korea**: untuk manga Mandarin dan Korea; lebih buruk daripada default pada manga Jepang;
- **Model kustom**: “Tambah model…” mengimpor model pengenalan teks PaddleOCR berformat ONNX yang Anda unduh, bersama kamusnya (.yml atau .txt); Fushi lebih dulu memeriksa apakah keduanya cocok.

Model Charspot dan NAR berlisensi nonkomersial (CC BY-NC-SA 4.0). Jika furigana terus bocor ke dalam teks, aktifkan **Abaikan furigana** (hanya memengaruhi model berbasis PaddleOCR seperti Manga CTC; Charspot melewati furigana dengan sendirinya). Perubahan berlaku untuk tugas OCR yang baru dimulai.

Volume yang sama bisa menghasilkan hasil berbeda pada model yang berbeda, jadi layak mencoba beberapa. Volume yang sudah dikenali tidak dijalankan ulang otomatis setelah model diganti; gunakan **Jalankan ulang OCR untuk volume ini…** di pembaca untuk mengulanginya dengan model baru.

Jika model tidak mau terunduh, ada **Impor model lokal**: tekan “Salin tautan unduhan”, unduh sendiri berkasnya di peramban (atau kemas dalam zip), lalu “Pilih berkas” / “Pilih folder” untuk mengimpornya; berkas dengan ukuran yang salah akan dilaporkan secara eksplisit beserta ukuran yang diharapkan dan ukuran sebenarnya. Model yang tidak dipakai dapat dihapus dengan **Hapus model** untuk mengosongkan ruang.

## Mengganti mesin: untung rugi masing-masing

**Mesin OCR default** menentukan siapa yang melakukan pengenalan:

- **ONNX lokal** (tampil sebagai “Lokal · nama model”): default bawaan. Sepenuhnya offline, memakai model lokal yang dipilih di atas — andalan untuk manga vertikal;
- **Otomatis (tidak pernah mengunggah ke Lens)**: memilih mesin offline yang sudah Anda siapkan dan tidak pernah mengunggah ke Lens dengan sendirinya;
- **OCR perangkat**: pengenalan teks bawaan sistem (ML Kit di Android, Apple Vision di iOS / macOS, OCR sistem di Windows). Tanpa unduhan, sepenuhnya offline, tidak ada yang diunggah — tetapi jauh lebih lemah daripada model lokal pada balon dialog vertikal dan tulisan tangan, jadi anggap sebagai cadangan. Di Android bergantung pada layanan Google Play dan tidak akan berfungsi jika layanan itu tidak ada atau dinonaktifkan;
- **Google Lens**: butuh internet dan mengunggah gambar halaman yang diperkecil ke Google; sebelum mengenali, aplikasi meminta persetujuan Anda, dan tidak ada yang diunggah tanpa persetujuan. Cepat dan tanpa unduhan, tetapi kualitasnya di bawah model lokal, dan ini bukan API publik resmi sehingga bisa berhenti berfungsi kapan saja. Ada pengaturan “Bahasa pengenalan”;
- **mokuro eksternal**: menjalankan baris perintah mokuro yang Anda pasang sendiri, hanya di desktop, lihat [Apa itu mokuro?](/faq/mokuro.id);
- **Host berpasangan**: jika host [Fushi Interconnect](/faq/interconnect.id) sudah disiapkan, server yang berpasangan yang bekerja dan perangkat ini sama sekali tidak mengunduh model — selama server sudah mengunduh modelnya; jika belum, Anda diminta mengunduhnya di server terlebih dahulu.

Untuk akurasi terbaik, pilih model lokal; jika perangkat Anda menjadi hambatan, gunakan server interkoneksi; untuk sekadar melihat sekilas, OCR perangkat atau Google Lens yang paling praktis.

## Biarkan model AI membaca ulang teks yang meragukan

Grup “Peningkatan AI” memiliki **Pengenalan AI** dengan tiga pengaturan:

- **Mati** (default);
- **Hanya teks yang meragukan**: kotak teks tetap dideteksi dan dikenali di perangkat, dan hanya kotak dengan tingkat keyakinan rendah yang dipotong dan dikirim ke model visi untuk dibaca ulang. Pengaturan ini membutuhkan model lokal, karena mesin lain tidak melaporkan tingkat keyakinan;
- **Semua teks**: teks di setiap kotak dikirim ke model AI.

Kotak teks yang dipotong diunggah ke penyedia yang ditetapkan untuk OCR manga di “Pengaturan › AI”, yang menagih Anda untuk itu; jika tidak ada penyedia yang ditetapkan, tidak ada yang dikirim (tombol “Buka pengaturan AI” membawa Anda ke sana). Balasan model harus lolos pemeriksaan lokal sebelum menggantikan teks asli; jika gagal, hasil dari perangkat dipertahankan. Volume yang dikenali sebelum Anda mengaktifkan ini tidak punya catatan tingkat keyakinan, sehingga “Hanya teks yang meragukan” tidak menyentuhnya — kenali ulang volume tersebut dengan model lokal terlebih dahulu.

## Kecepatan, memori, dan pemeriksaan lain

- **Tugas OCR**: **Tugas OCR** di bilah atas tab Manga mendaftar pengenalan yang sedang berjalan dan yang mengantre; Anda dapat menjeda, melanjutkan, atau membatalkan per karya, atau memilih “Jeda semua”.
- **Tugas OCR paralel**: defaultnya “Otomatis (1-2 tugas)”; buku yang berbeda dikenali bersamaan, sedangkan bab dalam satu buku diproses berurutan. Lebih banyak tugas memakai lebih banyak memori; dengan “Mode Memori Rendah” aktif, paling banyak satu tugas berjalan.
- **Status GPU**: di Windows menampilkan “Akselerasi OCR: …”, dan jika GPU tidak dapat dipakai, aplikasi memberi tahu apa yang dipakai sebagai gantinya dan alasannya.
- **Bab yang dibaca online**: dikenali saat Anda membaca, tetapi hasilnya tidak disimpan; untuk hasil satu volume yang stabil, unduh dulu lalu kenali.
- **Kualitas pindaian**: halaman beresolusi rendah atau terkompresi berat sulit bagi semua mesin. Jika ada rilis yang lebih jelas dari judul yang sama, mengganti versi lebih berguna daripada mengutak-atik pengaturan; volume yang menyertakan data OCR bagus dalam bentuk `.mokuro` juga dapat langsung diimpor.
- **Efek suara tulisan tangan, font dekoratif**: titik lemah yang dimiliki semua pengenal, jadi beberapa kegagalan di sini wajar.

Pembaca manga saat ini **tidak punya cara untuk menggambar kotak di suatu area dan hanya mengenali bagian itu**; meningkatkan pengenalan bergantung pada langkah-langkah di atas — mengganti model, mengganti mesin, pembacaan ulang oleh AI, dan menjalankan ulang OCR. Setelah teks dikenali, alurnya adalah ketuk-untuk-cari dan pembuatan kartu seperti biasa, lihat [kartu pertama Anda](/faq/first-card.id).
