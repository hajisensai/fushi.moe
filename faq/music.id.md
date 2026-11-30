---
title: "Bisakah saya belajar bahasa Jepang dari lagu dengan Fushi? Bagaimana cara kerja pustaka musik, pencarian kata di lirik, dan lirik animasi?"
description: "Bisa. Modul Musik Fushi adalah pemutar yang berpusat pada lirik. Tambahkan folder musik lokal, hubungkan server Jellyfin / Emby / OpenSubsonic, atau putar pustaka di perangkat Anda yang lain lewat Fushi Interconnect. Di halaman lirik Anda bisa mengetuk kata untuk mencarinya, mengulang satu baris, dan membuat kartu yang memuat baris lagu tersebut. Lagu tanpa lirik bisa mendapat subtitle bahasa Jepang dari pengenalan suara di perangkat. Versi 3.4 menambahkan 18 gaya lirik animasi layar penuh, trek MV, antrean putar, efek audio (EQ dan lainnya), serta impor / ekspor playlist .m3u. Tersedia di Windows, macOS, Linux, Android, dan iOS."
category: "Metode belajar"
order: 405
date: 2026-11-30
lang: id
---

Bisa. Lirik lagu pendek dan berulang, dan Anda mendengarkan lagu yang sama berkali-kali, sehingga cocok untuk menyerap kosakata lisan dan merasakan bahasanya. Fushi punya modul **Musik** di bilah bawah. Yang membedakannya dari pemutar biasa adalah modul ini **dibangun di sekitar lirik**: setiap kata di liriknya bisa dicari, baris yang Anda cari bisa menjadi kartu dengan klip lagu terlampir (di ulasan Fushi atau Anki), dan waktu mendengarkan serta karakter lirik dihitung ke statistik belajar Anda.

Modul Musik tersedia di Windows, macOS, Linux, Android, dan iOS. Jika belum ada di bilah bawah, aktifkan "Musik" di **Pengaturan → Navigasi dan beranda → Modul fitur**.

## Dari mana musiknya

- **File lokal**: di halaman Musik, gunakan "Tambah folder musik" dan Fushi akan memindai seluruh folder ke pustaka. Format lossless seperti FLAC, ALAC, dan APE didukung, begitu juga hasil rip CUE + satu file. File lirik di samping audio dan lirik yang tertanam dikenali otomatis.
- **Server media**: di bawah "Sumber musik" pada halaman Musik, pilih "Tambah sumber" → "Server Jellyfin / Emby / OpenSubsonic". Sejak 3.4, pustaka server memiliki album, favorit, lirik dari server, dan **unduhan offline** (unduh ke perangkat dan dengarkan tanpa koneksi). Untuk menyiapkan server anime, lihat [memutar anime Jellyfin di Fushi](/faq/jellyfin-setup.id).
- **Pustaka di perangkat Anda yang lain**: setelah ponsel dan komputer dipasangkan dengan [Fushi Interconnect](/faq/interconnect.id), modul Musik di ponsel otomatis mendapat sumber berlabel "Perangkat Fushi (interconnect)". Sumber ini memutar pustaka komputer secara langsung, membawa lirik, MV, dan playlist-nya, serta bisa mengunduh trek ke ponsel.

## Halaman lirik: pencarian, pengulangan, pembuatan kartu

Saat ada yang diputar, ketuk bilah sedang diputar untuk membuka halaman pemutar / lirik:

- **Ketuk sebuah kata** di lirik untuk membuka popup pencarian yang sama dengan yang Anda pakai untuk buku dan anime. Aktifkan "Jeda saat mencari kata" agar musik berhenti selama Anda mencari.
- **Ulangi baris ini** saat Anda tidak menangkapnya, dan gunakan "Tambahkan baris berikutnya ke loop" untuk memperpanjang pengulangan.
- **Buat kartu** dengan tanda plus di popup. Kalimat kartu adalah baris lirik tempat Anda mencari, audionya adalah klip baris itu dari lagu (dengan sedikit jarak di tiap sisi), dan gambarnya adalah sampul album.
- **Tampilkan terjemahan / Tampilkan romanisasi / Tampilkan furigana** hanya berfungsi bila sumber lirik menyertakannya. Furigana selalu berasal dari sumber lirik; Fushi tidak pernah membuatnya.
- **Cari lirik** menemukan sebuah kata di lirik lagu saat ini, dan mengetuk hasilnya melompat ke baris tersebut.
- **Sumber lirik**: bila tidak ada lirik lokal, Fushi mencari kecocokan tepat di "Lirik online (LRCLIB)" berdasarkan judul, artis, album, dan durasi. Jika gagal (lagu cover, atau judul yang sebenarnya judul video), buka "Pilih sumber lirik" dan cari dengan judul lagu yang sebenarnya. Jika waktunya meleset, geser dengan "Lirik lebih awal / Lirik lebih lambat".

Dengan "Hitung mendengarkan sebagai waktu belajar" aktif di **Pengaturan → Umum → Timer belajar**, waktu mendengarkan dan karakter lirik (tiap baris dihitung sekali) masuk ke [statistik belajar](/faq/stats.id) Anda. Jika nonaktif, hanya bagian ketika Anda mencari kata, membuat kartu, atau mengulang baris di halaman lirik yang dihitung.

## Tidak ada lirik? Buat di perangkat

Lagu anime, drama CD, dan ASMR sering tidak punya lirik di mana pun. Anda bisa meminta Fushi **mentranskripsi subtitle bahasa Jepang di perangkat** dari beberapa tempat: halaman lirik (ada tombolnya saat lagu tidak punya lirik, dan juga di menu sumber), detail trek, "Buat subtitle untuk album ini" pada album, atau "Buat subtitle untuk sumber ini" pada sumber musik. Hasilnya menjadi sumber "Subtitle yang dibuat (ASR di perangkat)", dan Anda bisa beralih antara sumber ini dan lirik online kapan saja. Fitur ini memakai model yang sama dengan [pembuatan subtitle video](/faq/asr-subtitles.id) dan transkripsi buku audio, dan tidak ada yang diunggah. Lagu di server Jellyfin / Subsonic juga bisa ditranskripsi.

Jika Anda hanya punya **lirik polos tanpa penandaan waktu**, gunakan "Sinkronkan lirik dengan audio secara otomatis". Fushi memisahkan vokal, mentranskripsinya, menentukan waktu lirik polos baris demi baris, dan menyimpan hasilnya sebagai LRC lokal.

## Lirik animasi layar penuh (baru di 3.4)

Tekan "**Lirik animasi**" di bilah alat halaman lirik untuk beralih ke lirik animasi layar penuh, dengan **18 gaya**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet, dan lainnya. Pilih satu di pemilih, atau aktifkan "Gaya acak untuk setiap lagu". Animasi mengikuti ketukan, drum, dan vokal lagu. Analisis itu berjalan di perangkat Anda: tanpa model analisis, ia memakai analisis ringan, dan menjadi lebih akurat setelah Anda mengunduh model di **Pengaturan → Musik**. "Intensitas animasi" berkisar dari Tenang, Normal, hingga Kacau, dan "Tema AI" dapat membuat warna untuk setiap lagu (tetapkan dulu penyedia AI untuk fitur itu di Pengaturan → AI).

Dua hal yang perlu diketahui:

- Lirik animasi **memerlukan lirik yang tersinkron waktu**. Lirik polos tidak bisa membukanya.
- Animasi layar penuh **hanya untuk ditonton**, jadi kata tidak bisa dicari di sana. Ketukan, Esc, atau tombol kembali membawa Anda kembali ke halaman lirik biasa, tempat Anda mencari kata.

## Trek MV

Sejak 3.4, file video di dalam folder musik masuk ke pustaka sebagai **trek MV** (ditandai "MV" di daftar), jadi pindahkan dulu video yang bukan video musik dari folder tersebut. Di bawah "Video musik" pada detail trek, Anda bisa "Cari MV lokal", "Ikat" satu secara manual, dan "Putar MV". Dengan "Tampilkan MV di belakang lirik" aktif, halaman lirik dan lirik animasi memutar MV lagu tanpa suara di latar belakang, selaras dengan audio pustaka.

Di pustaka video, Anda juga bisa memakai "Dengarkan (hanya audio)" pada video lokal. Video itu diputar sebagai audio di pemutar musik, di latar belakang, dan masuk ke pustaka Musik sebagai MV. Tambahkan ke playlist untuk menyimpan daftar dengar.

## Antrean putar, efek audio, playlist

- **Antrean putar**: buka dari bilah sedang diputar atau halaman lirik untuk menyusun ulang apa yang diputar berikutnya.
- **Efek audio**: equalizer (EQ), bass / treble, balans kanal, lebar stereo, mono, dan limiter anti-clipping. Dengan semuanya di nol, atau "Aktifkan efek audio" nonaktif, tidak ada filter yang disisipkan dan pemutaran tetap bit-perfect.
- **Playlist**: gunakan "Playlist baru". "Impor file playlist" menerima .m3u / .m3u8, dan "Ekspor sebagai .m3u8" membawa playlist ke pemutar lain.

## Tidak sama dengan "Mode Lirik" pada buku audio

Buku audio di rak memiliki mode baca bernama "**Mode Lirik**" (mode baca tersendiri sejak 3.4). Mode ini menata teks kalimat demi kalimat, menjaga kalimat saat ini tetap di tengah dan bergulir mengikuti narasi, dan di sana Anda juga bisa mengetuk kata untuk mencarinya. Mode ini milik [buku audio](/faq/audiobook.id) dan terpisah dari halaman lirik modul Musik.

## Perbedaan platform

- Pemutaran, lirik, pencarian kata, pembuatan kartu, lirik animasi, server media, dan berbagi lewat interconnect tersedia di kelima platform.
- **Plugin sumber musik online** (sumber pihak ketiga yang dipasang dari file .fushiplug) tidak tersedia di iOS. Lihat [batasan iOS](/faq/ios-limits.id) untuk alasannya.
- Pembuatan lirik memerlukan pengenalan suara di perangkat, dan tombolnya hanya muncul di perangkat yang mendukungnya.
