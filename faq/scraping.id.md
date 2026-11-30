---
title: "Apa itu scraping, dan bagaimana scraping Fushi bekerja?"
description: "Scraping = mengenali dari nama file bahwa file itu berasal dari serial mana, lalu mengambil poster, sinopsis, rating, dan daftar episode dari database online. Sumber video yang diatur ke \"Berdasarkan serial\" melakukan scraping otomatis — AniDB sebagai sumber utama secara default (mengikuti pendekatan Shoko) dengan TMDB sebagai pelengkap, atau MAL / TMDB sebagai sumber utama jika Anda mau — dan apa pun yang belum pasti menunggu di \"Menunggu konfirmasi\" agar Anda yang memilih; buku, manga, dan game juga bisa mengambil sampul dan detail dari Bangumi, MangaBaka, VNDB, DLsite, dan lainnya."
category: "Video"
order: 85
date: 2026-11-30
lang: id
---

## Apa itu scraping

Anda punya sebuah file di disk bernama

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Bagi komputer, itu hanyalah string. **Scraping** adalah: pertama mengenali dari nama file bahwa ini adalah *Frieren: Beyond Journey's End*, episode 1, lalu mengambil **poster, sinopsis, rating, daftar musim dan episode, serta tanggal tayang** serial itu dari database online dan menyimpannya secara lokal. Setelah itu pustaka video Anda berubah dari tumpukan nama file menjadi dinding sampul, dan membuka sebuah serial menampilkan judul serta thumbnail setiap episode.

Istilah ini berasal dari perangkat lunak pustaka media seperti Jellyfin / Plex / Kodi ("scraper" mengambil informasi dari halaman web); database-nya adalah situs seperti [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/), dan [VNDB](https://vndb.org/).

## Apa yang di-scrape Fushi

| Jenis | Sumber data | Yang Anda dapatkan |
|---|---|---|
| **Video** (anime, serial, film) | Secara default AniDB lebih dulu (judul plus pengenalan hash file opsional), TMDB menambah poster dan sinopsis; MAL atau TMDB bisa dijadikan sumber utama | poster, sinopsis, rating, daftar musim / episode, info tayang |
| **Buku, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (perlu application ID Anda sendiri) | sampul (manga punya sampul per volume) |
| **Game** (galgame) | VNDB, Bangumi, DLsite | sampul, sinopsis, tanggal rilis, dan lainnya |

Video adalah bagian yang paling bergantung pada scraping; sisa artikel ini terutama membahasnya.

## Video: otomatis secara default

Saat mengimpor folder lokal, ada dua cara pengorganisasian:

- **Berdasarkan serial** (default): mengenali serial dan episode dari nama file, lalu mencocokkan data serialnya — **inilah yang melakukan scraping**.
- **Berdasarkan folder**: satu koleksi per subfolder tingkat atas, hanya mengorganisasi. Untuk folder yang disusun menurut tingkat kesulitan, kursus, atau topik.

Dengan "Berdasarkan serial", Fushi mulai scraping begitu pemindaian selesai (opsi "Scrape setelah pemindaian" pada sumber dan opsi global pengambilan otomatis detail item sama-sama aktif secara default); video dari unduhan anime juga di-scrape sebelum masuk pustaka (`unduh → rapikan → subtitle → scraping → pustaka`). Masih ada satu langkah lagi: **Ambil subtitle otomatis setelah scraping** mengambil subtitle dari sumber online yang Anda atur untuk video yang belum punya subtitle.

Scraping bekerja berdasarkan **tingkat keyakinan**: hanya **satu hasil yang persis cocok** untuk judul yang diurai yang diterapkan otomatis; jika ada beberapa kandidat bernama sama, atau tidak ada yang cocok sama sekali, Fushi tidak menebak — item itu masuk ke **Menunggu konfirmasi** agar Anda yang memutuskan. Pustaka video menampilkan spanduk "N serial belum dikonfirmasi identitasnya" dengan tombol "Konfirmasi".

## Menunggu konfirmasi: pilih sendiri serialnya

Panel **Tugas latar belakang** di halaman sumber video punya tiga tab: **Tugas saat ini / Menunggu konfirmasi / Tugas terbaru**. Di "Menunggu konfirmasi", buka sebuah serial:

- **Berdasarkan judul**: hasil tampil dengan sampul dan tahun; pilih salah satu untuk mengikatnya;
- **Berdasarkan ID**: pilih MAL, film TMDB, atau TV TMDB, masukkan ID, atau cukup tempel URL halaman resmi karyanya.

Serial yang salah di-scrape juga bisa diperbaiki: menu koleksi → **Scrape ulang detail dan sampul** → pilih entri yang benar. Pengikatan manual dilindungi — proses otomatis berikutnya tidak akan mengubahnya; sampul yang Anda atur sendiri (gambar lokal pilihan Anda, poster bawaan folder) juga tidak pernah ditimpa.

Jika satu episode salah masuk musim / episode, gunakan **Sematkan ke musim/episode…** di menu episode itu; sematan tersebut dipertahankan pada setiap scraping berikutnya. Beberapa musim tercampur dalam satu koleksi? Menu koleksi punya **Pisah berdasarkan musim**.

## Menamai file agar dikenali

Pengurai nama file Fushi mengikuti garis Jellyfin / anitomy: ia membuang tag fansub, kualitas, dan codec, serta memahami `S01E01`, `第2季`, `2nd Season`, `Season 2`. Susunan yang andal:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Beberapa aturan praktis:

- **satu folder per serial**; nomor musim boleh hanya ada di subfolder (`Season 2` / `S02` / `第2季`);
- **beri nol di depan nomor episode** (`01`, bukan `1`) — apakah `Show 2.mkv` itu musim 2 atau episode 2 hanya bisa ditebak, meski untuk satu rangkaian seperti `Show 1 … Show 12` dalam satu folder, Fushi menentukan nomor episode dengan membandingkan file-file di sekitarnya;
- **gunakan judul asli atau judul Inggris resmi**, bukan julukan karangan Anda sendiri;
- jika nama file tidak bisa diurai dan Anda tidak ingin mengganti namanya, gunakan **Aturan pengenal** (di bawah) atau aktifkan pengenalan file AniDB.

## Pengaturan lanjutan

Sumber utama, kata pengenal, dan bahasa metadata ada di **Pengaturan → Video → Pustaka**; akun AniDB dan kunci API TMDB ada di **Pengaturan → Layanan daring → Pengambilan metadata**; dan setiap sumber punya **Pengaturan scrape sumber** sendiri:

- **Sumber metadata utama**: secara default AniDB (identitas hash + XML anime), dengan musim dan episode disusun ala AniDB dan TMDB selalu melengkapi; MAL (lewat Jikan) atau TMDB bisa dipilih sebagai gantinya. Jika sumber utama tidak punya satu hasil yang persis cocok atau tidak tersedia, sumber lain otomatis melengkapi. Mengganti sumber utama tidak mengidentifikasi ulang karya yang sudah dikenali. Bahasa metadata (sinopsis, bahasa poster TMDB) bisa diatur per sumber.
- **Aturan pengenal**: menulis ulang nama file sebelum pengenalan, satu aturan per baris — pemblokiran berupa regex biasa; penggantian `A => B`; offset episode `sebelum <> sesudah >> EP+1` (misalnya menggeser musim kedua yang bernomor mulai 13 kembali ke 1).
- **Kenali file lewat AniDB ED2K**: mengidentifikasi serial dan episode dari hash file di AniDB — berfungsi seberantakan apa pun nama filenya. Saklarnya aktif secara default, tetapi baru berjalan setelah nama pengguna, kata sandi, dan **kunci API UDP AniDB** (atur sendiri di profil AniDB → Settings → Account) terisi. Hanya ukuran dan hash file yang dikirim, login UDP dienkripsi end-to-end, dan kuncinya sendiri tidak pernah meninggalkan perangkat Anda. "Uji login AniDB" memeriksa pengaturannya.
- **Kunci API TMDB**: sudah ada satu bawaan; masukkan milik Anda sendiri hanya jika scraping bermasalah atau Anda ingin kuota sendiri.
- **Kebijakan penulisan NFO dan gambar**: data hasil scrape bisa ditulis sebagai file `.nfo` dan `poster.jpg` di samping video — Jellyfin / Kodi membaca format yang sama. Defaultnya "Tulis hanya jika belum ada"; file pihak ketiga dan file yang Anda edit dilindungi dan tidak pernah ditimpa.
- **Kolom terkunci**: kunci judul, sampul, dan kolom lain di detail karya agar scrape ulang mempertahankan nilai Anda.
- **Hapus semua catatan scrape**: menghapus detail, pengikatan, serta NFO / sampul yang dibuat Fushi; file video, progres menonton, dan subtitle tetap ada.

## Buku, manga, game

- **Buku / manga**: **Cocokkan sampul online** di dialog edit: pilih sumber dan cari berdasarkan judul / penulis (openBD perlu ISBN), lalu "Gunakan" hasil yang benar; untuk manga, MangaBaka juga menyediakan sampul per volume.
- **Game**: **Ambil metadata** dari menu kartu langsung mencari di VNDB / Bangumi / DLsite berdasarkan nama saat ini begitu dibuka; kotak pencarian juga menerima ID sumber (seperti nomor RJ DLsite) untuk menetapkan entri yang tepat, dan game yang nama foldernya mengandung nomor RJ diambil langsung dengan nomor itu. Kandidat tampil dengan sampul, dan "Gunakan" menulis sampul dan sinopsis sekaligus.
- **Kurator pustaka** (sejak 3.4.0): "Kurasi seluruh pustaka sekarang" melengkapi metadata dan sampul yang kurang, merapikan koleksi, dan menautkan karya yang sama lintas media, mengumpulkan kecocokan yang belum pasti dalam satu daftar tertunda. Beberapa langkah memakai penyedia yang Anda tetapkan di "Pengaturan › AI" dan mengirimkan judul, penulis, tahun, dan sejenisnya kepadanya; tanpa AI hanya langkah non-AI yang dijalankan.
- **Scrape semua** di menu pustaka berjalan secara massal: video diberi skor berdasarkan judul, tahun, dan lainnya; buku dan game memerlukan kecocokan judul yang unik dan persis agar diterapkan otomatis; sisanya masuk ke menunggu konfirmasi.

## Dengan interkoneksi

Saat ponsel menonton video jarak jauh dari host PC, data hasil scrape host menjadi acuan dan disinkronkan ke ponsel secara otomatis; untuk serial yang belum di-scrape, ponsel bisa memilih **Scrape di host** atau **Scrape secara lokal lalu tulis balik ke host**. Lihat [Interkoneksi Fushi](/faq/interconnect.id).

## Situasi umum

- **Serial salah dikenali**: pilih manual di menunggu konfirmasi / scrape ulang; untuk nama file yang terus gagal, tambahkan aturan pengenal.
- **Satu serial terpecah jadi beberapa**: biasanya penulisan musim / episode pada nama file tidak konsisten (`S02E01` di sini, `- 13` di sana) — samakan atau gunakan aturan offset episode; sematkan episode tertentu dengan "Sematkan ke musim/episode…".
- **Poster berbahasa salah**: ubah "Bahasa metadata" pada sumber.
- **Pencarian gagal / terkena pembatasan laju**: AniDB dan MAL (lewat Jikan) sama-sama dibatasi lajunya, dan AniDB memblokir sementara klien yang terlalu sering meminta, jadi scraping massal yang agak lambat itu wajar; jika belum bisa terhubung, coba lagi beberapa saat kemudian.
- **Scraping vs. "sinkronisasi Bangumi"**: scraping menarik data masuk; sinkronisasi Bangumi mengirim progres menonton / membaca Anda ke akun Bangumi.
