---
title: "Suara mana yang sebaiknya membacakan? Bagaimana cara memasang mesin TTS di perangkat seperti GPT-SoVITS, Irodori-TTS, dan VOICEVOX?"
description: "Pembacaan buku, manga bersuara, dan suara cadangan pelafalan kartu di Fushi memakai satu daftar “Suara pembaca” yang sama: suara sistem (kelima platform, berfungsi offline), layanan online dari Microsoft dan Google, serta layanan eksternal yang berjalan di komputer atau LAN Anda. Di komputer, Fushi juga dapat menyiapkan GPT-SoVITS lokal (hanya Windows, paket sekitar 11 GB), Irodori-TTS (Windows / Mac Apple silicon / Linux, lingkungan 2–6 GB ditambah model sekitar 3,5 GB), VOICEVOX (sekitar 1,8 GB), dan AivisSpeech (sekitar 200–330 MB) dalam satu langkah."
category: "Buku"
order: 60.5
date: 2026-11-30
lang: id
---

Saat Anda punya buku tetapi tidak punya buku audio yang dibacakan manusia, Fushi dapat membacakannya dengan sintesis suara (TTS): di pembaca ketuk **Dengarkan** → **Bacakan dari sini**. Kalimat saat ini disorot dan halaman mengikuti, dan seperti buku audio rekaman, Anda bisa mengetuk kata untuk mencarinya dan membuat kartu. “Suara” yang membacakan adalah satu daftar untuk seluruh aplikasi, dan suara yang sama dipakai oleh **Buat buku audio**, [manga bersuara](/faq/voiced-manga.id), dan [suara cadangan untuk kartu](/faq/word-audio.id) ketika sebuah kata tidak punya audio rekaman.

Anda mengelola daftar ini di **Pengaturan → Model → Sintesis suara (TTS) → Suara pembaca** (entri **Suara pembaca** di menu **Dengarkan** pada pembaca membuka halaman yang sama). Ketuk **Tambah suara** dan pilih jenisnya di “Pilih layanan suara”; setelah suara dibuat, ketuk **Putar uji coba** di halaman sunting suara tersebut, dan setelah cocok ketuk **Gunakan untuk membaca nyaring**.

## Tiga jenis suara

| Jenis | Apa itu | Cocok untuk |
|---|---|---|
| **Suara sistem** | Suara bawaan perangkat ini, berfungsi offline. Tersedia di kelima platform; suara apa yang Anda dapat dan seberapa bagus kualitasnya bergantung pada suara yang terpasang di sistem | Memulai tanpa memasang apa pun |
| **Layanan online** | **Microsoft Edge**, **Microsoft Translator**, dan **Google Terjemahan** tidak memerlukan kunci; **Microsoft Azure** dan **Google Cloud** memerlukan kunci Anda sendiri. Semuanya butuh koneksi, dan teks yang dibacakan dikirim ke layanan itu | Suara yang lebih natural daripada suara sistem di ponsel |
| **Layanan eksternal** | Layanan suara yang berjalan di komputer ini atau LAN Anda; cukup masukkan alamatnya | Anda sudah menjalankan layanan suara sendiri, atau ingin mengkloning suara tertentu |

Setelah membuat suara layanan eksternal, pilih yang mana di bawah **Layanan** pada halaman suntingnya. Fushi memiliki bawaan berikut:

- **GPT-SoVITS** (alamat default `http://127.0.0.1:9880`), **Studio Irodori**, **Irodori-TTS (server resmi)** (default `:8088`);
- Mesin yang kompatibel dengan VOICEVOX: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (mesin kompatibel lainnya bisa dipakai dengan mengganti alamat);
- **Unsloth Studio**: Unsloth Studio lokal dengan model text-to-speech dan suara kloning tersimpan (default `http://127.0.0.1:8888`);
- **API suara yang kompatibel dengan OpenAI**: server lokal atau self-hosted dengan `/v1/audio/speech`, seperti VPTTS (default `http://127.0.0.1:8000`);
- **API HTTP kustom**: TTS self-hosted apa pun yang tidak cocok dengan pilihan di atas (fork GPT-SoVITS dan sejenisnya), dengan placeholder `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: perangkat lunak berbayar, hanya komputer. Fushi tidak dapat mengunduhkannya untuk Anda: beli dan pasang dari situs resmi, lalu ketuk **Cari VOICEPEAK yang terpasang**, atau pilih voicepeak.exe sendiri.

## Menyiapkan mesin lokal di komputer dalam satu langkah

Jika Anda tidak ingin menyiapkan layanan sendiri, Fushi dapat memasang empat mesin lokal di komputer dalam satu langkah: ia mengunduh dari sumber resmi, mengekstrak, dan mengonfigurasi semuanya, tanpa baris perintah. Setelah terpasang, mesin dimulai otomatis saat membaca dan berhenti saat Fushi ditutup. Ada dua jalan masuk:

- Di bagian atas “Pilih layanan suara” (dialog yang dibuka oleh **Tambah suara**) terdapat “Siapkan GPT-SoVITS di komputer ini”, “Siapkan Irodori-TTS di komputer ini”, “Siapkan VOICEVOX di komputer ini”, dan “Siapkan AivisSpeech di komputer ini” (entri yang tidak bisa dijalankan komputer ini tidak muncul);
- **Pengaturan → Model → Sintesis suara (TTS)** juga memiliki baris **GPT-SoVITS lokal** dan **Irodori-TTS lokal** yang menunjukkan apakah sudah terpasang dan apakah layanannya berjalan.

Android dan iOS tidak memilikinya. Di ponsel, gunakan suara sistem, layanan online, atau layanan yang Anda jalankan sendiri di mesin lain pada LAN.

| Mesin | Platform | Unduhan dan ruang | Perangkat keras |
|---|---|---|---|
| **GPT-SoVITS lokal** | Hanya Windows | Paket resmi sekitar 11 GB, sekitar 19 GB setelah diekstrak; butuh sekitar 30 GB ruang kosong, hasil unduhan dihapus setelah ekstraksi | Kartu grafis NVIDIA; tanpa itu berjalan di CPU, yang jauh lebih lambat |
| **Irodori-TTS lokal** | Windows 64-bit, Mac Apple silicon, Linux 64-bit | Python dan PyTorch sendiri (2–6 GB) ditambah model v4.1 (sekitar 3,5 GB); butuh sekitar 6–12 GB ruang kosong | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, hanya Linux), Apple silicon (Metal), atau CPU |
| **VOICEVOX lokal** | Windows 64-bit, Mac Apple silicon, Linux (x64 / ARM64) | Mesin resmi 0.26.0, sekitar 1,8 GB; versi NVIDIA sekitar 3,3 GB | Berjalan di CPU; DirectML (kartu grafis apa pun) di Windows, kartu grafis NVIDIA (CUDA) di Windows dan Linux x64 |
| **AivisSpeech lokal** | Windows 64-bit, Mac Apple silicon, Linux (x64 / ARM64) | Mesin resmi 1.2.0, sekitar 200–330 MB tergantung platform; startup pertama juga mengunduh model suara bawaan | CPU |

Seperti apa masing-masing:

- **GPT-SoVITS**: setelah terpasang, cukup contoh suara 3–10 detik untuk membaca dengan suara itu. Halaman penyiapan mendeteksi **Kartu grafis** Anda dan memilih **Edisi paket** yang sesuai (**Standar** atau **Seri RTX 50**); di **Sumber unduhan** Anda bisa beralih antara **Hugging Face (resmi)** dan **ModelScope (mirror di Tiongkok daratan)**. Jika Anda sudah mengunduh dan mengekstrak paketnya sendiri, ketuk **Gunakan paket yang sudah diekstrak** dan pilih folder itu (harus berisi runtime dan api_v2.py) untuk melewati unduhan.
- **Irodori-TTS**: unggah klip bersih satu pembicara (beberapa detik hingga dua menit) dan ia membaca dengan suara itu, atau deskripsikan suara dengan kata-kata; tanpa unggahan, suara bawaan “none” juga bisa membaca. **Backend komputasi** secara bawaan CUDA bila kartu NVIDIA terdeteksi dan CPU bila tidak (tampil sebagai Apple silicon (Metal) di Mac). Ada tiga pilihan **Model**: **v4.1 Small (kualitas terbaik)**, **v4.1 Small MF (beberapa kali lebih cepat, cocok untuk CPU)**, dan **v4 Large (paket suara dan produksi offline; sekitar 13 GB, memerlukan GPU dengan VRAM besar)**. **Sumber unduhan** bisa **Hugging Face (resmi)** atau **hf-mirror.com (mirror di Tiongkok daratan)**.
- **VOICEVOX**: suara karakter Jepang gratis; setelah penyiapan, pilih karakter dan gaya lalu putar uji coba. Setiap karakter punya ketentuan penggunaannya sendiri, dan saat Anda mempublikasikan audio hasil buatan, Anda harus mencantumkan kredit “VOICEVOX:nama karakter”.
- **AivisSpeech**: juga suara Jepang gratis; setiap model suara punya lisensinya sendiri, jadi periksa dahulu sebelum mempublikasikan audio hasil buatan.

Setelah terpasang, ketuk **Buat suara dengan layanan ini** di halaman penyiapan dan sebuah suara yang mengarah ke layanan lokal muncul di suara pembaca Anda. Startup pertama memuat model dan bisa memakan waktu satu atau dua menit. Untuk menyingkirkan sebuah mesin, ketuk **Hapus GPT-SoVITS lokal** di halaman penyiapannya (yang lain “Hapus Irodori-TTS lokal” dan seterusnya): ia menghentikan layanan dan menghapus seluruh folder instalasi. Jika Anda mengarahkan GPT-SoVITS ke paket yang Anda ekstrak sendiri, **Berhenti gunakan paket ini** hanya membuat Fushi melupakannya dan tidak menghapus berkas apa pun.

## Di mana menemukan log instalasi

Tombol di halaman penyiapan adalah **Unduh dan pasang**. Anda bisa **Batal** saat mengunduh, dan mengetuk **Unduh dan pasang** lagi setelah terputus akan melanjutkan dari titik berhenti.

- **Irodori-TTS / VOICEVOX / AivisSpeech lokal**: tepat di bawah **Unduh dan pasang** ada baris **Log instalasi**. Ia membuka jendela log yang bisa dipilih dan disalin, dengan keluaran terbaru di bagian bawah. Saat instalasi gagal, pesan merah muncul di halaman dan teks kesalahan sebenarnya ada di log instalasi.
- **GPT-SoVITS lokal**: halaman penyiapannya tidak punya log instalasi; kegagalan hanya menampilkan pesan merah (lihat tabel di bawah).
- Jika layanan tidak mau mulai setelah instalasi (“Layanan berhenti saat dimulai. Periksa log.” atau “Layanan tidak siap tepat waktu. Periksa log.”), lihat **Log layanan** di halaman yang sudah terpasang; keempat mesin memilikinya.

## Arti pesan kegagalan instalasi

| Pesan | Artinya dan apa yang harus dilakukan |
|---|---|
| Unduhan gagal. Periksa jaringan Anda atau ganti sumber unduhan lalu coba lagi; unduhan dilanjutkan dari titik berhentinya. | Koneksi putus, waktu habis, atau koneksi HTTPS yang tidak bisa dibuat semuanya berakhir di sini. Mencoba lagi melanjutkan unduhan; GPT-SoVITS dan Irodori-TTS juga bisa beralih ke **Sumber unduhan** lain. VOICEVOX dan AivisSpeech hanya mengunduh dari GitHub releases resmi, jadi tidak ada sumber yang bisa diganti. |
| File yang diunduh gagal verifikasi dan telah dihapus. Silakan coba lagi. | Berkas selesai diunduh tetapi checksum-nya tidak cocok (rusak atau diubah di tengah jalan). Berkas sudah dihapus; unduh saja lagi. |
| Tidak dapat menulis ke lokasi instalasi | Folder instalasi tidak dapat ditulisi atau sedang dipakai; pilih **Lokasi instalasi** lain. |
| Ekstraksi gagal. Pastikan disk memiliki cukup ruang kosong. | Biasanya ruang tidak cukup; kosongkan sebanyak yang tercantum di tabel di atas lalu coba lagi. |
| Versi Windows ini tidak dapat mengekstrak arsip 7z… | GPT-SoVITS mengekstrak dengan alat bawaan Windows, dan versi lama tidak memilikinya: perbarui Windows, atau ekstrak paketnya sendiri lalu pilih **Gunakan paket yang sudah diekstrak**. |
| Tidak ditemukan alat untuk membongkar paket… | VOICEVOX / AivisSpeech: di Linux pasang unzip (VOICEVOX) atau p7zip (AivisSpeech); di Windows, perbarui sistem. |
| Penyiapan lingkungan Python gagal. Periksa log instalasi dan coba lagi. | Irodori-TTS mengalami kesalahan saat memasang Python dan PyTorch miliknya sendiri; penyebabnya ada di **Log instalasi**. |
| Komputer ini tidak didukung / Tidak ada paket resmi untuk platform ini | Sistem atau arsitektur komputer ini tidak ada di tabel di atas (misalnya Windows di ARM). |

Jika unduhan terus gagal dan kesalahannya menyebut sertifikat atau handshake, lihat [model atau mesin TTS lokal tidak mau diunduh](/faq/model-download.id).

## Mana yang dipilih

- **Langsung mendengarkan saja**: suara sistem atau **Microsoft Edge**, tanpa penyiapan;
- **Suara karakter Jepang di komputer biasa**: VOICEVOX atau AivisSpeech — unduhan kecil yang berjalan di CPU;
- **Membaca dengan satu suara tertentu**: GPT-SoVITS (Windows + kartu NVIDIA) atau Irodori-TTS — contoh suara cukup untuk mengkloningnya;
- **Memproduksi satu buku atau satu volume manga secara offline dengan kualitas terbaik**: v4 Large dari Irodori-TTS dengan paket suara, tetapi butuh GPU diskret dengan VRAM besar, dan satu volume penuh bisa memakan waktu berjam-jam.

Fushi tidak menyertakan suara karakter; setiap suara berasal dari mesin yang Anda siapkan atau sambungkan sendiri. Jika Anda belum punya Fushi, dapatkan di [halaman unduhan](/id/download).
