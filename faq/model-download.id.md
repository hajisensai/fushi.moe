---
title: "Model pengenalan suara, MOSS, atau mesin TTS lokal tidak mau diunduh — apa yang harus dilakukan?"
description: "Ketuk unduh lagi dan unduhan dilanjutkan dari titik berhentinya; tidak ada yang mulai dari awal. Penyebab sebenarnya ada di teks kesalahan (model pengenalan suara, MOSS) atau log instalasi (Irodori-TTS, VOICEVOX, AivisSpeech lokal). Jika kesalahan menyebut sertifikat, handshake, atau CERTIFICATE_VERIFY_FAILED, penyebab umumnya adalah pemindaian HTTPS / perlindungan web antivirus atau jam sistem yang salah."
category: "Pemecahan masalah"
order: 312
date: 2026-11-30
lang: id
---

Beberapa hal di Fushi harus diunduh ke perangkat Anda sebelum bisa dipakai: [model pengenalan suara](/faq/asr-subtitles.id) untuk subtitle video dan transkripsi buku audio, MOSS (model segmentasi untuk subtitle video bahasa Jepang), dan [mesin TTS lokal yang bisa disiapkan dalam satu langkah](/faq/tts-voices.id) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Ukurannya berkisar dari beberapa ratus MB hingga jauh di atas 10 GB, sehingga unduhan yang terputus di tengah jalan adalah masalah yang paling umum.

## Coba lagi dulu: unduhan dilanjutkan

- **Model pengenalan suara dan MOSS**: bagian yang sudah diunduh disimpan, dan mengetuk **Unduh model** atau **Unduh MOSS** lagi melanjutkan dari titik berhenti. Saat mengunduh, Fushi juga memutus dan membuka kembali koneksi sendiri ketika macet atau melambat, lalu melanjutkan. Di **Pengaturan → Model → Model pengenalan suara**, bahasa yang belum selesai ditandai **Terunduh sebagian**.
- **Mesin TTS lokal**: di bawah **Unduh dan pasang** pada halaman penyiapan tertulis “Unduhan yang terputus dilanjutkan dari titik berhentinya”; hal yang sama berlaku jika Anda mengetuk **Batal** — instalasi berikutnya melanjutkan.

Jadi pada koneksi yang tidak stabil, tidak perlu menghapus apa pun dan mulai dari awal; mengetuk beberapa kali lagi biasanya berhasil.

## Di mana penyebab sebenarnya ditampilkan

Kalimat di layar tidak selalu menceritakan semuanya. Kesalahan mentahnya ada di sini:

- **Model pengenalan suara**: saat mengunduh di panel pembuatan subtitle atau panel Transkripsi di perangkat, teks kesalahan muncul tepat di bawah tombol unduh; saat mengunduh di **Pengaturan → Model → Model pengenalan suara**, kegagalan memunculkan “Unduhan gagal:” diikuti alasannya.
- **MOSS**: ditampilkan dengan warna merah di bawah **Segmentasi** pada panel pembuatan subtitle, atau di halaman **Pengaturan → Model → Subtitle video bahasa Jepang**.
- **Irodori-TTS, VOICEVOX, AivisSpeech lokal**: pesan merah muncul di halaman penyiapan, dan kesalahan mentahnya ada di **Log instalasi** di bawah **Unduh dan pasang** pada halaman yang sama — ia membuka jendela log yang bisa dipilih dan disalin, dengan baris terbaru di bagian bawah.
- **GPT-SoVITS lokal**: halaman penyiapan hanya menampilkan pesan merah dan tidak punya log instalasi. Arti setiap pesan tercantum di [artikel mesin TTS lokal](/faq/tts-voices.id).

Saat Anda melaporkan masalah unduhan kepada kami, sertakan teks kesalahan mentah itu — jauh lebih mudah dilacak daripada “unduhan gagal”.

## Kesalahan menyebut sertifikat atau handshake

Jika kesalahan atau log berisi kata seperti `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, sertifikat, atau handshake, koneksi HTTPS gagal saat memeriksa sertifikat, sebelum ada data yang ditransfer. Penyebab umum:

- **Pemindaian HTTPS atau perlindungan web pada antivirus / perangkat lunak keamanan**: fitur ini mencegat koneksi terenkripsi dan menyodorkan sertifikatnya sendiri agar bisa memeriksa isinya; ketika pengunduh tidak menerima sertifikat itu, handshake gagal. Matikan sementara opsi seperti “pemindaian HTTPS”, “pemindaian koneksi terenkripsi”, atau “perlindungan web” di perangkat lunak keamanan Anda, atau tambahkan Fushi ke daftar pengecualiannya, lalu nyalakan kembali setelah unduhan selesai.
- **Jam sistem yang salah**: sertifikat punya tanggal mulai dan tanggal kedaluwarsa, dan ketika tanggal komputer jauh meleset, sertifikat yang sebenarnya valid dinilai “belum berlaku” atau “kedaluwarsa”. Atur waktu sistem agar tersinkron otomatis, periksa zona waktu, lalu coba lagi.
- **Jaringan kantor atau sekolah**: sebagian jaringan memeriksa lalu lintas HTTPS, dengan efek yang sama seperti pemindaian di atas. Coba jaringan lain (misalnya sambungan rumah atau hotspot ponsel).

Jika kesalahannya menyebut berkas gagal verifikasi (“File yang diunduh gagal verifikasi dan telah dihapus. Silakan coba lagi.”), berkas selesai diunduh tetapi isinya salah, lagi-lagi biasanya karena ada yang mengubahnya di tengah jalan; periksa hal yang sama. Fushi sudah menghapus berkas yang rusak itu, jadi unduh saja lagi.

## Situasi umum lainnya

- **Ruang disk tidak cukup**: GPT-SoVITS butuh sekitar 30 GB ruang kosong dan Irodori-TTS sekitar 6–12 GB; ukuran model pengenalan suara dan MOSS ditampilkan di tombol unduh atau di Pengaturan. Unduhan atau ekstraksi gagal bila ruang habis.
- **Berkas model rusak**: ketika model pengenalan suara tidak bisa dibaca, Fushi menghapusnya otomatis dan meminta Anda mengunduhnya lagi.
- **Memang lambat**: model berukuran beberapa GB memang butuh waktu; jika bilah progres bergerak, bersabarlah. Menutup panel tidak menghentikan unduhan, dan membukanya lagi akan menampilkan progresnya kembali.
