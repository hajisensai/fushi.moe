---
title: "Streaming anime atau mengunduhnya di Fushi? Mana yang sebaiknya dipilih, dan bagaimana mendapatkan subtitle Jepang?"
description: "Streaming: pasang ekstensi sumber video lalu tekan putar. Unduh: tambahkan dulu situs BT atau indexer Torznab milik Anda sendiri, lalu cari karyanya di Jelajah → Jelajahi, tekan \"Cari sumber daya\" dan pilih rilis (atau cukup minta AI mengunduhnya); putar sambil mengunduh, subtitle Jepang Jimaku dicocokkan otomatis, berlangganan untuk episode baru. Untuk pencarian kata dan membuat kartu, mengunduh lebih unggul. Tersedia di Windows, macOS, Linux, dan Android, tidak di iOS."
category: "Unduhan"
order: 90
date: 2026-11-30
lang: id
---

Ada dua cara menonton anime di Fushi, masing-masing dengan kegunaannya sendiri:

| | Streaming (ekstensi sumber video) | Unduh |
|---|---|---|
| Cara | Pasang ekstensi sumber video Aniyomi lalu tekan putar | Cari karya → pilih rilis (BitTorrent) → unduh → ditambahkan ke pustaka |
| Subtitle | Apa pun yang dibawa stream, belum tentu bahasa Jepang | Subtitle Jepang dari [Jimaku](https://jimaku.cc) dicocokkan otomatis, episode demi episode |
| Pustaka / offline | Bisa ditambahkan ke pustaka atau diunduh | Ada di pustaka, dikelompokkan per serial, metadata diambil otomatis |
| Episode baru | Cek sendiri | Berlangganan: episode baru diunduh dan masuk rak sendiri |
| Paling cocok untuk | Melihat-lihat sebentar | Imersi serius + membuat kartu |

Jika Anda belajar bahasa Jepang dan ingin mengetuk kata untuk mencari dan membuat kartu, **unduh dulu**: video mentah + subtitle Jimaku adalah kombinasi paling mulus untuk pencarian kata dan kartu. Streaming dibahas di [Bagaimana cara streaming anime lewat sumber video?](/faq/anime-online.id); selebihnya tentang mengunduh.

**Windows, macOS, Linux, dan Android; versi iOS tidak memiliki pencarian dan unduhan karena aturan App Store.**

## Pertama, tambahkan sumber sumber daya

Fushi **tidak menyertakan situs BT**, jadi sebelum mengunduh Anda memberi tahu di mana harus mencari: **Pengaturan → Layanan daring → Pengindeks sumber daya**, lalu di bawah "Situs BT" ketuk "Tambah situs BT" dengan alamat situs yang Anda gunakan (Fushi mencari tahu cara menelusurinya saat Anda menambahkan; untuk situs yang tidak dikenalinya Anda bisa menempelkan aturan parser), atau hubungkan Jackett / Prowlarr di "Indexer Torznab". Jika Anda memperbarui dari versi lama, sumber bawaan sebelumnya otomatis diubah menjadi situs BT milik Anda sendiri. Detailnya ada di [artikel BitTorrent](/faq/bittorrent.id).

## Menemukan karya

Bilah bawah **Jelajah → Jelajahi** (tab "Jelajahi" di pustaka video bekerja sama): cari film, serial, dan anime, atau pilih dari yang populer, anime musim ini, atau kalender tayang. Di halaman sebuah karya:

- **Cari sumber daya**: Fushi menelusuri situs BT dan indexer Torznab yang Anda tambahkan dengan judul asli / alias karya (setiap situs BT dapat diatur untuk mencakup anime, film, serial, dan sebagainya). Hasil dikelompokkan menjadi "versi" menurut grup rilis dan resolusi; beralihlah ke "Semua rilis" untuk daftar mentah.
- **Langganan**: untuk serial yang masih tayang, ikuti episode baru dari grup rilis dan resolusi yang Anda pilih.
- **Cari subtitle**: cari subtitle untuk karya ini secara terpisah.
- **⋯ → Minta AI mengunduh sebuah karya**: cukup satu kalimat, AI menemukan karya dan memilih rilis — lihat [Apa itu unduhan AI?](/faq/ai-download.id).

Saat Anda melengkapi episode yang kurang dari koleksi yang sudah ada di pustaka, atau mengunduh dari "karya terkait", dialog **Unduhan anime** terbuka: pilih karya di AniList dan "Kata kunci pencarian BT" terisi dengan judul aslinya; hasil dapat disaring menurut **Mentah / Terjemahan Inggris / Non-Inggris** (pilih mentah untuk bahasa Jepang), dibatasi pada **Hanya terpercaya**, dan diurutkan menurut **Seeder / Diterbitkan / Ukuran**; paket musim ditandai "Massal".

Jika tidak ada hasil, biasanya masalahnya ada pada kata kunci — lihat [Tidak menemukan anime?](/faq/search-tips.id).

## Unduh

Pilih rilis dan unduh; tugas masuk antrean, dengan progres di **Jelajah → Unduhan**. libtorrent sudah tertanam, tidak perlu klien terpisah; Anda juga bisa menghubungkan qBittorrent dan memakai "Kirim unduhan" untuk menyerahkan tugas.

- **Putar sambil mengunduh**: begitu tugas dimulai, tugas itu bisa dimasukkan ke rak dan diputar dari pustaka video.
- Unduhan yang selesai ditambahkan otomatis, dikelompokkan per serial / folder, dengan metadata yang cocok.
- Unggah (seeding) nonaktif secara bawaan; untuk berbagi kembali ke swarm, aktifkan "Aktifkan unggah / seeding" di pengaturan unduhan.
- Punya tautan magnet atau file torrent? Ketuk **Tambah tugas** di kanan atas **Jelajah → Unduhan** — tempel tautan magnet atau "Pilih file torrent"; di desktop Anda juga bisa menyeret file `.torrent` ke jendela.
- Dengan [Interkoneksi Fushi](/faq/interconnect.id) yang sudah disiapkan, "Unduh di" bisa diarahkan ke host interkoneksi, sehingga komputer atau server Fushi Anda mengunduh atas nama ponsel.

## Subtitle

Pilih **Sertakan subtitle** (atau "Subtitle diperlukan") dan Fushi mencocokkan subtitle Jepang serial itu di Jimaku, memasangkan file dengan episode setelah unduhan selesai; jika video sudah membawa trek subtitle tertanam, pewaktuannya juga dikoreksi otomatis berdasarkan trek itu. Anda perlu kunci API Jimaku lebih dulu di **Pengaturan → Layanan daring → Sumber subtitle** (gratis di situs web Jimaku). Episode yang tidak cocok dapat dilengkapi secara manual.

Dengan subtitle terpasang, ketuk kata saat pemutaran untuk mencarinya dan ketuk tanda tambah untuk membuat kartu; kartu membawa gambar dan audio dari baris itu.

## Langganan

**Berlangganan** dari halaman karya atau hasil pencarian: "Berlangsung" memeriksa episode baru secara berkala dan, jika ada, memasukkannya ke antrean, mengunduh, dan menaruhnya di rak; "Sekali saja" hanya mengambil kumpulan saat ini. Status per episode ada di **Jelajah → Unduhan → Langganan**.

Sudah punya file video? Tidak perlu mencari — impor ke pustaka video dari folder lokal atau sumber jarak jauh seperti WebDAV.
