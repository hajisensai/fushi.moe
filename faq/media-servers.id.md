---
title: "Apa itu Jellyfin, Emby, dan Plex, dan apa hubungannya dengan Fushi?"
description: "Jellyfin, Emby, dan Plex adalah «server media»: dipasang di NAS atau PC yang menyala terus, mereka menata video di drive Anda menjadi pustaka berposter yang bisa di-streaming oleh ponsel, TV, dan komputer lain. Fushi bekerja sebagai klien untuk ketiganya (subtitle tetap bisa diketuk untuk mencari kata dan membuat kartu, progres disinkronkan dengan server), dan juga terhubung ke SFTP / WebDAV / AList, Kavita, Audiobookshelf, dan OPDS, atau ke Fushi lain lewat interkoneksi."
category: "Dasar subtitle & video"
order: 250
date: 2026-11-30
lang: id
---

## Apa itu server media

Begitu koleksi anime Anda cukup banyak, muncul masalah: file ada di PC belajar (atau NAS), sementara Anda ingin menonton di TV ruang tamu, ponsel di tempat tidur, atau laptop di kantor, tanpa menyalin file ke sana kemari setiap kali.

**Server media** menyelesaikannya: program yang berjalan di mesin yang menyimpan file, dan melakukan tiga hal:

1. **memindai** folder video Anda, mengenali serial dari nama file, [mengambil](/faq/scraping.id) poster, sinopsis, dan daftar episode dari web, lalu menata semuanya menjadi dinding sampul;
2. **menyajikannya**: perangkat lain terhubung lewat jaringan, menelusuri dinding, mengetuk sebuah serial, lalu diputar, tanpa menyalin, di-streaming saat diputar;
3. **mengingat progres per perangkat**: setengah episode di ponsel, lanjutkan di TV.

Mesin yang menjalankan server adalah **sisi server**; perangkat yang terhubung adalah **klien**: aplikasi bawaan proyek, halaman web, kotak TV, atau Fushi.

## Tiga nama itu

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Harga | Sepenuhnya gratis, sumber terbuka | Dasar gratis, fitur premium memerlukan Emby Premiere | Dasar gratis, banyak fitur memerlukan Plex Pass |
| Akun | Hanya akun lokal, tidak pernah menghubungi pihak luar | Akun lokal + Emby Connect opsional | Wajib akun Plex, proses masuk melalui server Plex |
| Cakupan klien | Semua platform utama, banyak klien pihak ketiga | Semua platform utama | Paling luas, dukungan TV / set-top box terbaik |
| Anime / rilisan fansub | Lewat plugin (AniDB / AniList) dan scraper komunitas | Punya plugin anime | Kurang ramah terhadap penamaan fansub |
| Port bawaan | 8096 | 8096 | 32400 |

**Jellyfin** dipecah dari kode sumber terbuka Emby pada 2018, setelah itu Emby menjadi sumber tertutup. API keduanya sampai sekarang sebagian besar masih kompatibel, itulah mengapa banyak klien (termasuk Fushi) mendukung keduanya dengan satu basis kode. **Plex** adalah garis tersendiri: lebih komersial dan tidak merepotkan, tetapi akun dan sebagian fitur bergantung pada layanan Plex sendiri, dan API-nya berbeda.

Untuk menonton anime demi belajar bahasa Jepang, **Jellyfin** biasanya paling cocok: gratis, tanpa akun, penanganan trek subtitle dan subtitle eksternal yang baik, serta banyak plugin scraping anime.

## Istilah yang akan Anda temui

- **NAS**: penyimpanan yang terhubung ke jaringan; pada dasarnya komputer kecil yang menyala terus dan penuh drive (Synology, QNAP, rakitan sendiri). Tempat tinggal biasa bagi server media.
- **Direct play vs. transcoding**: jika klien bisa mendekode file, server cukup men-streaming-nya apa adanya (direct play) dengan beban CPU hampir nol; jika tidak bisa (TV yang tidak mendukung HEVC 10-bit), server meng-encode ulang secara real time ke format yang dipahami, yang membebani CPU / GPU. Fushi memakai libmpv, mendekode semuanya, dan biasanya direct play dari Jellyfin / Emby / Plex.
- **Scraper / metadata**: bagian yang mengenali serial dan mengambil poster, lihat [apa itu scraping](/faq/scraping.id).
- **SMB / WebDAV / SFTP**: bukan server media, melainkan protokol **berbagi file jaringan**: mereka membuka sebuah folder tanpa dinding poster atau progres, tetapi sederhana. Server seperti Jellyfin sering membaca file-nya sendiri dari berbagi SMB. Sumber jaringan Fushi mendukung **SFTP, WebDAV, dan AList / OpenList** (video dan musik di-streaming langsung; buku dan manga juga mendukung FTP dan diunduh lalu diimpor). Berbagi SMB tidak bisa ditambahkan langsung.
- **OPDS**: standar yang setara untuk buku. Server pustaka seperti Calibre-Web, Komga, dan Kavita menerbitkan katalognya lewat OPDS dan pembaca terhubung untuk mengunduh.
- **DLNA**: protokol cast LAN yang lebih lama, didukung TV dan speaker; fiturnya sedikit, kebanyakan dipertahankan demi kompatibilitas.

## Hubungannya dengan Fushi

Fushi bukan server media; ia adalah pemutar sekaligus alat belajar — **mengetuk kata di subtitle untuk mencari dan membuat kartu** adalah intinya. Namun ia bisa mengambil video dari semua hal di atas:

- **Jellyfin / Emby / Plex**: masuk ke server Anda di dalam Fushi dan telusuri foldernya di bagian «Server media» pada pustaka video; video di-streaming saat diketuk, trek subtitle tetap bisa diketuk, dan progres menonton disinkronkan dua arah dengan server. Pengaturan: [Bagaimana cara memutar anime dari server Jellyfin / Emby / Plex di Fushi?](/faq/jellyfin-setup.id) Pustaka musik di server juga bisa diputar di modul musik Fushi, lihat [musik](/faq/music.id).
- **SFTP / WebDAV / AList**: tambahkan sumber jaringan dari halaman impor video, musik, buku, atau manga («Tambah sumber › Jaringan»); video dan musik di-streaming langsung, buku dan manga diunduh lalu diimpor (keduanya juga mendukung FTP).
- **AList / OpenList**: Anda juga bisa menambahkan situs di **Pengaturan → Layanan daring → Situs AList / OpenList** untuk menelusuri dan mengunduh file mereka di halaman «Jelajahi».
- **Kavita**: tambahkan di **Pengaturan → Layanan daring → Server Kavita** untuk membaca manga dan buku di server secara daring, mengunduhnya, dan menyinkronkan progres membaca dua arah.
- **Audiobookshelf**: server buku audio yang di-host sendiri, ditambahkan di **Pengaturan → Layanan daring → Server Audiobookshelf**; streaming buku audio dan podcast-nya di tab Audiobookshelf pada pustaka.
- **OPDS**: tambahkan Calibre-Web, Komga, Kavita, dan server serupa di **Pengaturan → Layanan daring → Katalog OPDS**, lalu telusuri dan unduh buku serta manga di halaman «Jelajahi».
- **Interkoneksi Fushi**: sama sekali tanpa server — Fushi di PC Anda menjadi «host» dengan satu sakelar, dan Fushi di ponsel terhubung ke sana untuk menonton anime, buku, dan manga milik PC serta memakai kamus dan Anki-nya; server yang sudah dimasuki host (Jellyfin, Plex, Kavita, dan sebagainya) juga bisa dibagikan ke perangkat Anda yang lain sehingga tidak perlu masuk lagi. Lihat [Interkoneksi Fushi](/faq/interconnect.id).

Plex masuk dengan cara berbeda dari dua lainnya: beri otorisasi dengan akun Plex Anda di peramban, atau masukkan alamat server dan X-Plex-Token secara manual — lihat [artikel pengaturan](/faq/jellyfin-setup.id).
