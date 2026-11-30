---
title: "Di mana Fushi menyimpan data saya? Apakah buku dan riwayat belajar saya diunggah?"
description: "Secara default Fushi menyimpan buku, kamus, progres membaca, riwayat ulasan, dan kartu Anda di perangkat: tanpa registrasi, tidak ada yang diunggah. Satu-satunya yang aktif secara default adalah laporan penggunaan sekali sehari yang bisa Anda matikan (ID instalasi, versi, platform, dan sejenisnya; tanpa isi pustaka atau bacaan; versi iOS tidak mengirimkannya). Fitur online seperti sinkronisasi cloud, interkoneksi, papan peringkat, AI, dan pelacakan media hanya berjalan jika Anda mengaktifkannya."
category: "Pemecahan masalah"
order: 300
date: 2026-11-30
lang: id
---

Secara default semuanya berada di perangkat Anda sendiri. Fushi tidak memerlukan registrasi dan tidak pernah mengunggah buku, kamus, progres membaca, riwayat ulasan, atau kartu Anda ke server mana pun. Di folder mana data berada dan berapa ruang yang dipakai tiap jenis ditampilkan di **Pengaturan → Penyimpanan**, tempat Anda juga bisa memindahkannya, **Periksa basis data**, dan **Hapus semua cache**; untuk pencadangan dan pindah perangkat, lihat [Bagaimana cara mencadangkan data saya?](/faq/backup.id).

Satu-satunya yang aktif secara default adalah **statistik penggunaan**: sekali sehari, versi Android, Windows, macOS, dan Linux mengirim laporan ke fushi.moe berisi ID instalasi yang dibuat di perangkat (diturunkan satu arah dari pengenal mesin sistem, sehingga tetap sama setelah instal ulang; pengenal itu sendiri tidak pernah meninggalkan perangkat), versi aplikasi, platform, kanal pembaruan, bahasa antarmuka, arsitektur CPU, versi mayor sistem operasi, dan sumber instalasi (seperti toko aplikasi atau installer), agar kami bisa menghitung berapa banyak orang yang memakai Fushi dan berapa yang masih memakai versi lama. Laporan ini tidak berisi data akun, pustaka, atau bacaan; server tidak menyimpan alamat IP Anda, hanya negara atau wilayah yang diturunkan darinya. Selama aktif, pengecekan pengumuman (setiap beberapa jam) juga dihitung per tanggal, versi, platform, dan negara atau wilayah. Untuk menghentikannya, matikan **Bagikan statistik penggunaan** di **Pengaturan → Sistem dan tentang → Privasi**; pengumuman tetap diterima, hanya tidak dihitung. Versi iOS tidak mengirimkannya.

Fitur yang terhubung ke internet semuanya harus Anda aktifkan sendiri:

- **Sinkronisasi & pencadangan**: lewat layanan yang Anda atur sendiri — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP, atau [Fushi Interconnect](/faq/interconnect.id) (komputer Anda sendiri atau server Fushi); kredensial tetap di perangkat.
- **Akun Fushi & papan peringkat** (eksperimental): tidak ada yang diunggah sampai Anda mendaftar dengan kode verifikasi email. Yang diunggah dan dipublikasikan: nama panggilan, avatar, judul, penulis, sampul, dan tanggal selesai karya yang sudah Anda tamatkan atau sedang dibaca, jumlah karakter yang dibaca dan waktu yang dihabiskan per karya, serta jumlah karakter yang dibaca per hari. Email hanya dipakai untuk menerima kode; server menyimpan hash yang tidak bisa dibalik, bukan alamatnya. Karya tertentu dapat ditandai tidak publik.
- **Fitur AI**: memakai penyedia yang Anda atur sendiri di **Pengaturan → AI**; konten terkait (kalimat dari pencarian, kotak teks manga, …) dikirim ke penyedia tersebut, yang menagih Anda — lihat [Apa itu unduhan AI?](/faq/ai-download.id).
- **Sinkronisasi Anki (tanpa perlu Anki)**: menyinkronkan langsung ke server sinkronisasi Anki yang Anda masukkan; nama pengguna dan kata sandi tetap di perangkat.
- **Pelacakan media** (modul opsional, nonaktif secara default): setelah Anda masuk ke Bangumi / AniList / MangaBaka, episode, bab, atau volume yang sudah Anda capai dikirim dari perangkat Anda langsung ke situs-situs tersebut, lihat [pelacakan media](/faq/media-tracking.id).
- **Masukan**: saat Anda mengirim masukan dari aplikasi, apa yang Anda tulis dan apa pun yang Anda pilih untuk dilampirkan (tangkapan layar, video, berkas, log, info perangkat) dikirim ke pengembang dan hanya dipakai untuk menyelidiki masalah, lihat [ke mana melapor](/faq/feedback.id). Jika info perangkat dilampirkan dan statistik penggunaan aktif, ID instalasi juga dikirim, sehingga pengembang bisa melihat versi apa saja yang pernah dijalankan perangkat itu dan apakah sudah menerima perbaikan. Log crash hanya dikirim setelah Fushi bertanya kepada Anda, kecuali Anda mengaktifkan “Kirim log crash secara otomatis”.

Detail ada di [kebijakan privasi](/privacy).
