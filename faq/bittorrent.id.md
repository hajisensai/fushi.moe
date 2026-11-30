---
title: "Apa itu BitTorrent, dan bagaimana Fushi memakainya untuk mengunduh anime? Apakah saya perlu klien terpisah?"
description: "BT adalah pengunduhan tanpa server pusat — semua orang yang mengunduh suatu berkas saling membagikannya; torrent / tautan magnet adalah kartu identitas berkas, dan makin banyak seeder makin cepat unduhannya. Fushi punya mesin libtorrent bawaan di Windows, macOS, Linux, dan Android, jadi tidak perlu klien terpisah, dan juga bisa mengendalikan qBittorrent eksternal; pencarian lewat situs BT dan indexer Torznab yang Anda tambahkan sendiri (Fushi tidak menyertakan situs BT), dan unduhan yang selesai otomatis mendapat subtitle, scraping, dan ditata ke rak."
category: "Unduhan"
order: 95
date: 2026-11-30
lang: id
---

## Apa itu BT

Unduhan biasa adalah "satu server mengirim, Anda menerima". **BT** (BitTorrent) membalikkannya: **tidak ada server — semua orang yang sedang mengunduh berkas mengirim ke semua orang lain.** Setiap potongan yang Anda terima bisa langsung diteruskan; Anda mengambil sedikit-sedikit dari puluhan orang lalu merakit berkas utuh.

Beberapa istilah:

- **Torrent (.torrent) / tautan magnet (magnet:)**: bukan berkasnya, melainkan "kartu identitas"-nya — nama berkas, ukuran, checksum tiap potongan. Dengannya Anda bisa menemukan orang yang memiliki berkas. Tautan magnet memadatkan informasi itu menjadi satu baris teks, lebih mudah dibagikan daripada berkas .torrent.
- **Seeding**: tetap online setelah selesai dan terus mengirim. Makin banyak **seeder** = makin cepat; rilis lama dengan 0 seeder tidak akan bergerak.
- **Leeching / rasio berbagi**: mengunduh tanpa mengunggah disebut leeching; rasio berbagi = diunggah ÷ diunduh. BT hanya hidup dari saling mengunggah.
- **Tracker**: server "buku telepon" yang membantu menemukan peer; **DHT** adalah cara tanpa tracker saat sesama peer saling bertanya — dengan keduanya aktif, Anda menemukan paling banyak orang.
- **Situs indeks / situs BT**: situs web yang mendaftar torrent apa saja yang ada tanpa menyimpan berkasnya. **Torznab** adalah API indeks terpadu yang dipakai alat seperti Jackett / Prowlarr untuk menerjemahkan ratusan situs indeks.
- **Pemetaan port (UPnP / NAT-PMP)**: membuat router meneruskan koneksi masuk ke Anda sehingga orang lain bisa terhubung langsung; mengunduh tetap bisa tanpanya, hanya lebih lambat.
- **IPv6**: skema pengalamatan yang lebih baru. Di IPv4 kebanyakan orang berada di belakang router dan tidak bisa saling terhubung tanpa pemetaan port; di IPv6 setiap perangkat punya alamat publik dan seeder terhubung langsung — mengaktifkan IPv6 biasanya menemukan sekelompok seeder tambahan.

BT hanyalah protokol pengangkutan; apa yang diangkut itu urusan lain — sama saja entah Anda mengambil image Linux atau satu episode anime.

## Apa yang diintegrasikan Fushi

Anda tidak perlu klien unduhan terpisah; seluruh rantainya ada di dalam aplikasi:

| Tahap | Di Fushi |
|---|---|
| Mesin unduh | **libtorrent bawaan** (Windows / macOS / Linux / Android); atau **qBittorrent eksternal** (lewat WebUI) |
| Sumber pencarian | **Situs BT** dan **indexer Torznab** (Jackett / Prowlarr) yang Anda tambahkan sendiri; Fushi tidak menyertakan situs BT |
| Identifikasi judul | AniList untuk mencari judul, AniDB untuk memastikan identitas; kata kunci pencarian diisi dari judul asli / alias |
| Subtitle | Pilih "Sertakan subtitle" untuk mencocokkan subtitle Jepang di **Jimaku**; OpenSubtitles dan SubDL juga terhubung |
| Penataan ke rak | Unduhan selesai → rapikan dan ganti nama → subtitle → [scraping](/faq/scraping.id) → pustaka video, semuanya otomatis |
| Episode baru | **Langganan**: dicek tiap 15 menit, episode baru terunduh sendiri |
| Buku audio | Unduhan katalog buku audio memakai mesin yang sama, lalu dipasangkan dengan berkas penyelarasan dari pustaka materi |
| Interkoneksi | Langganan dan unduhan bisa "dijalankan di host" — diserahkan ke PC atau NAS yang menjalankan fushi_server |

## Cara memakai

### Mesin bawaan: tambahkan satu sumber lalu jalan

Mesinnya sendiri tidak perlu pengaturan; Anda hanya perlu menambahkan sumber pencarian lebih dulu, seperti dijelaskan di bagian "Indexer Torznab dan situs BT" di bawah. Lalu di bilah bawah buka **Jelajah → Jelajahi**, temukan judulnya, tekan **Cari sumber daya** di halamannya dan unduh satu rilis — rilis itu masuk antrean (progres ada di **Jelajah → Unduhan**). Pertama kali Anda akan ditanya apakah ingin **mengaktifkan unggah / seeding** — nonaktif secara bawaan; jika aktif, bandwidth unggah Anda terpakai tetapi lebih ramah bagi swarm.

- **Putar sambil mengunduh**: begitu tugas dimulai, tugas itu bisa ditata ke rak dan dibuka dari pustaka video.
- Punya tautan magnet atau berkas .torrent? Gunakan **Tambah tugas** di kanan atas **Jelajah → Unduhan** — tempel tautan magnet atau "Pilih file torrent"; di desktop Anda juga bisa menyeret `.torrent` ke jendela.
- Detail tugas menampilkan peer, status tracker, dan waktu seeding.

Rincian pemakaian (filter raw, hanya tepercaya, batch, langganan): [Streaming anime atau mengunduhnya?](/faq/anime-download.id)

### qBittorrent eksternal

Jika Anda sudah punya mesin yang selalu menyala dan menjalankan qBittorrent (umum pada NAS) dan ingin mesin itu yang mengunduh:

Di **Pengaturan → Unduhan → Mesin dan seeding**, setel mesin unduh ke **qBittorrent eksternal**, isi **URL WebUI qBittorrent** (mis. `http://192.168.1.10:8080`), nama pengguna dan kata sandi, serta opsional **Kategori qBittorrent** (tugas Fushi diberi kategori itu agar mudah dibedakan di qB).

Bila qBittorrent berjalan di mesin lain, path yang dilihatnya berbeda dari perangkat ini, jadi atur **Pemetaan path qBittorrent**: petakan root unduhan qB (misalnya `/downloads`) ke lokasi yang bisa dijangkau perangkat ini (`\\nas\downloads` atau drive yang di-mount) agar Fushi bisa menemukan berkasnya dan menatanya ke rak setelah selesai.

Hasil pencarian juga menawarkan **Kirim unduhan** untuk menyerahkan tugas langsung ke qB; alur selebihnya identik.

### Pengaturan mesin dan seeding

Semuanya ada di **Pengaturan → Unduhan → Mesin dan seeding**:

- **Unggah / seeding**: sakelar, batas unggah, batas rasio berbagi, batas waktu seeding — aktifkan untuk membalas budi; berhenti sendiri saat mencapai batas.
- **Batas kecepatan**: unduh / unggah dalam KB/s; secara bawaan **tidak berlaku di LAN** (peer interkoneksi berjalan penuh).
- **Port mendengarkan** (bawaan 6881), pemetaan port **UPnP / NAT-PMP**, **DHT**, **Penemuan peer lokal (LSD)**: bawaannya sudah masuk akal; jika koneksi sedikit, periksa apakah router memblokir port.
- **Anti-leech**: memblokir klien yang hanya mengunduh atau memalsukan progresnya.
- **Langganan tracker**: berikan URL daftar tracker dan tugas baru akan ditambahi tracker tersebut — membantu rilis lama yang seedernya sedikit.
- **Batas memori**, **maks unduhan / seed aktif**: turunkan di ponsel.

### Indexer Torznab dan situs BT

Fushi tidak menyertakan situs BT; Anda menambahkan setiap sumber pencarian sendiri di **Pengaturan → Layanan daring → Pengindeks sumber daya**:

- **Situs BT**: tekan "Tambah situs BT" dan masukkan alamat situs; Fushi mencari tahu cara menelusurinya saat Anda menambahkan. Di "Gunakan untuk", centang cakupan situs (anime, film, serial, manga, novel, buku audio, game) dan coba "Uji pencarian". Situs yang butuh login bisa memakai cookie login; untuk situs yang tidak dikenali Fushi, tempel "Aturan parser" ("Cara menulis aturan" menyediakan templat).
- **Indexer Torznab**: "Tambah indexer", lalu isi endpoint dan kunci API dari Jackett / Prowlarr, opsional ID kategori dan prioritas. Kunci tidak pernah ikut diekspor dalam cadangan dan disinkronkan ke perangkat yang dipasangkan lewat interkoneksi (bisa dimatikan).

Jika Anda memperbarui dari versi lama, sumber bawaan sebelumnya telah dikonversi sekali menjadi situs BT milik Anda (status aktif/nonaktifnya dipertahankan), dan langganan tetap berjalan. Tanpa sumber sama sekali, halaman judul menampilkan "Belum ada sumber BT untuk judul ini. Tambahkan sumber BT untuk mencari sumber daya."

## Situasi umum

- **Tidak mau mengunduh / kecepatan 0**: periksa seeder dulu — 0 berarti cari rilis lain; lalu apakah router memblokir port mendengarkan dan apakah UPnP aktif; coba aktifkan langganan tracker. Satu hal yang mudah terlewat: **IPv6 mati**. Banyak seeder kini hanya terjangkau lewat IPv6; begitu IPv6 diaktifkan di router dan sistem (kebanyakan ISP menyediakannya), jumlah seeder yang bisa Anda hubungi sering melonjak beberapa kali lipat — dan peer IPv6 bisa menjangkau Anda tanpa pemetaan port apa pun.
- **Tidak ada hasil**: periksa dulu bahwa Anda sudah menambahkan situs BT / indexer Torznab dan "Gunakan untuk" pada situs mencakup kategori yang tepat (situs yang hanya dicentang untuk anime tidak ikut pencarian film); cara menulis kueri, lihat [Anime tidak ketemu?](/faq/search-tips.id).
- **Kirim ke qBittorrent gagal**: alamat WebUI, kredensial, dan apakah qB mengaktifkan "Web user interface"; tanpa pemetaan path antarmesin, berkas yang selesai tidak akan ditemukan.
- **Berhenti seeding setelah ganti nama**: mengganti nama / memindahkan di dalam Fushi lewat mesin dan seeding tetap berjalan; mengganti nama di pengelola berkas merusaknya.
- **iOS**: tidak ada pencarian maupun unduhan sesuai aturan App Store (seluruh modul Jelajah tidak ada).
- **"This install is missing the built-in engine runtime"**: paket tidak lengkap — pasang ulang dengan penginstal lengkap atau beralih ke qB eksternal.
