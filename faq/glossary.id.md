---
title: "Glosarium: apa arti SRS, mining, raw, furigana, pitch accent, dan hook?"
description: "Immersion, SRS, mining, raw, furigana, pitch accent, frekuensi, kamus monolingual, OCR, transkripsi, hook, scraping, seeding, ekstensi / sumber / repositori, interkoneksi, build debug… dikelompokkan per topik, satu baris untuk tiap istilah. Kembalilah ke sini setiap kali artikel lain memakai kata yang belum Anda kenal."
category: "Tentang Fushi"
order: 35
date: 2026-11-30
lang: id
---

Dikelompokkan per topik, satu atau dua kalimat untuk tiap istilah. Istilah yang bertaut punya artikel tersendiri.

## Metode belajar

- **Immersion (imersi)**: menguasai bahasa dengan menonton, mendengarkan, dan membaca konten dalam jumlah besar yang Anda sukai dalam bahasa itu, alih-alih menghafal aturan dan mengerjakan latihan. Seluruh aplikasi dibuat untuk ini; teorinya ada di [panduan immersion](/id/immersion).
- **Input yang dapat dipahami / i+1**: konten yang sedikit di atas level Anda saat ini — sebagian besar dipahami, beberapa belum — adalah input paling efektif. Ini tolok ukur untuk memilih materi.
- **Belajar aktif / immersion pasif**: aktif = mencari kata, mining, mengulang; pasif = anime yang diputar sebagai latar. Anda butuh keduanya: yang pertama sedikit dan tepat, yang kedua banyak.
- **SRS (spaced repetition)**: mengulang sesuatu tepat sebelum Anda lupa; [Ulasan Fushi](/faq/srs.id) bawaan dan Anki sama-sama perangkat lunak jenis ini.
- **Anki**: perangkat lunak SRS gratis dan alternatif untuk Ulasan Fushi: kartu yang dibuat Fushi secara default masuk ke Ulasan Fushi, atau dapat dikirim ke Anki untuk diulas di sana. [Apa itu, mana yang dipasang](/faq/anki-intro.id).
- **FSRS**: algoritma penjadwalan Anki yang lebih baru, nonaktif secara default — [aktifkan secara manual](/faq/anki-basics.id); Ulasan Fushi juga bisa memakai FSRS-7.
- **RWKV**: penjadwal default Ulasan Fushi; jaringan saraf yang memperkirakan dari seluruh riwayat ulasan Anda seberapa baik Anda masih mengingat tiap kartu saat ini.
- **Mining**: mengubah kata yang belum dikenal dari tontonan Anda menjadi kartu untuk Ulasan Fushi atau Anki. Di Fushi, itu tombol plus di popup pencarian. [Apa itu sentence mining](/faq/sentence-mining.id).
- **Dek**: sekelompok kartu, baik di Ulasan Fushi maupun Anki; **tipe catatan / templat**: kolom apa yang dimiliki kartu dan bagaimana kedua sisinya ditampilkan. Ulasan Fushi memakai "Fushi card" secara default; kartu yang dikirim ke Anki memakai templat **Lapis** secara default.
- **Kaishi 1.5k**: dek pemula berisi 1.500 kata untuk pemula mutlak; begitu Anda bisa membaca kalimat sederhana, mulailah immersion.

## Bahasa Jepang

- **Kana / gojūon**: hiragana dan katakana, masing-masing 46 bunyi dasar, fondasi tulisan Jepang dan satu-satunya hal yang harus Anda hafalkan lebih dulu.
- **Furigana**: bacaan kana kecil yang dicetak di atas kanji. Pembaca dan kamus Fushi dapat menampilkannya.
- **Pitch accent**: naik turunnya nada dalam sebuah kata — はし dengan nada berbeda berarti 箸 atau 橋. Tanda aksen di popup pencarian dan kamus pitch accent merujuk pada hal ini.
- **Frekuensi**: seberapa sering sebuah kata muncul dalam korpus; angka lebih kecil = lebih umum. Dipakai untuk menilai apakah sebuah kata layak dijadikan kartu dan untuk [mengurutkan kartu baru](/faq/anki-basics.id).
- **Monolingual / bilingual**: kamus yang digolongkan menurut bahasa definisinya. Monolingual (J–J) menjelaskan bahasa Jepang dalam bahasa Jepang; bilingual menambahkan terjemahan. Mulai tahap menengah, kamus monolingual sebaiknya jadi yang utama.
- **Kamus kokugo**: kamus bahasa Jepang yang dibuat untuk penutur Jepang (Meikyō, Daijisen, Shinmeikai, dan sejenisnya).
- **Romaji**: bahasa Jepang yang ditulis dengan huruf Latin, `Sousou no Frieren`. [Pakai saat mencari rilisan](/faq/search-tips.id).
- **Raw / subbed**: versi asli tanpa subtitle terjemahan / versi dengan subtitle; untuk bahasa Jepang, Anda butuh raw. [Istilah nama rilisan lainnya](/faq/release-names.id).

## Pencarian kata dan kamus

- **Popup pencarian**: jendela kamus yang terbuka saat Anda mengetuk sebuah kata — definisi, pitch accent, frekuensi, audio, dan tombol plus semuanya ada di dalamnya.
- **Yomitan**: ekstensi pencarian kata untuk peramban (dulu Yomichan); format kamusnya menjadi standar de facto dan Fushi membacanya langsung. [Apa itu pencarian dengan Shift](/faq/browser-lookup.id).
- **Kamus Yomitan / MDX / DSL / StarDict**: format kamus yang diterima Fushi, [cara mengimpornya](/faq/dictionaries.id).
- **Paket yang direkomendasikan**: unduhan 9,5 GB sekali ketuk di onboarding — kamus, pitch accent, frekuensi, pustaka pelafalan. [Boleh dilewati](/faq/pack.id).
- **Pustaka pelafalan / sumber audio**: asal audio kata di balik tombol speaker; pustaka lokal maupun sumber daring dapat dikonfigurasi.
- **Pencarian global**: pilih teks di aplikasi lain lalu panggil pencarian Fushi dengan pintasan (Windows / macOS / Linux) atau lewat menu teks sistem / bola mengambang (Android). [Cara memakainya](/faq/global-lookup.id).
- **Deinflection**: mengembalikan 食べなかった ke 食べる sebelum dicari. Kamus mencantumkan bentuk dasar; karena itu bentuk terkonjugasi apa pun tetap menemukan entrinya.

## Subtitle dan video

- **Eksternal / tertanam / hardsub**: berkas subtitle di samping video / trek yang dikemas di dalam mkv / teks yang dilukis ke dalam gambar. [Mana yang bisa dicari katanya](/faq/subtitle-types.id).
- **SRT / ASS / VTT**: tiga format subtitle teks. [Perbedaannya](/faq/subtitle-formats.id).
- **Subtitle utama / kedua**: dua trek subtitle yang ditampilkan Fushi sekaligus — yang utama untuk pencarian kata, yang kedua sebagai acuan terjemahan. [Memakai subtitle kedua untuk transisi](/faq/secondary-subtitle.id).
- **Sinkronisasi / offset**: menggeser seluruh subtitle lebih awal atau lebih lambat agar cocok dengan suara. [Saat tidak sinkron](/faq/subtitle-sync.id).
- **Jimaku**: situs subtitle Jepang yang dikelola komunitas; unduhan anime Fushi dapat mencocokkan subtitle dari sana secara otomatis.
- **mkv / mp4, H.264 / HEVC, 1080p, bitrate**: kontainer, codec, resolusi, ketajaman. [Istilah video](/faq/video-basics.id).
- **BDRip / WEB-DL / TVRip, grup rilis, batch**: dari mana sebuah rilisan berasal dan bagaimana dipublikasikan. [Membaca nama rilisan](/faq/release-names.id).
- **Scraping**: mengenali sebuah serial dari nama berkasnya dan mengambil poster, sinopsis, dan daftar episode dari web. [Apa itu dan cara memakainya](/faq/scraping.id).
- **Metadata**: data yang dibawa scraping. **NFO**: format berkas yang menyimpannya di samping video; Jellyfin / Kodi juga membacanya.
- **Jellyfin / Emby / Plex**: server media yang berjalan di NAS dan menyiarkan video ke perangkat Anda; Fushi terhubung langsung ke ketiganya. [Apa itu](/faq/media-servers.id), [cara menghubungkan](/faq/jellyfin-setup.id).
- **Streaming / transcoding**: memutar sambil mentransfer / server mengubah video secara real time menjadi format yang dapat diputar klien.

## Manga dan buku

- **OCR**: mengenali teks dalam gambar. Manga harus di-OCR sebelum katanya bisa diketuk; model bawaan Fushi berjalan di perangkat. [Membaca manga daring](/faq/manga-online.id).
- **mokuro / .mokuro**: format manga yang membawa hasil OCR (posisi dan isi setiap baris di tiap halaman) yang menjadi dasar fitur ketuk kata manga Fushi; katalog Mokuro bawaan menyertakan judul yang sudah selesai diproses.
- **EPUB / TXT**: format ebook yang dibaca Fushi; konversikan format lain (mobi, azw3) dengan Calibre.
- **Buku audio / berkas penyelarasan**: audio narasi plus subtitle yang menyelaraskan audio dengan teks. [Bagaimana ketiganya berpadu](/faq/audiobook.id).
- **Transkripsi (ASR)**: membuat mesin mendengarkan audio lalu menuliskan teksnya. Fushi memakainya untuk membuat berkas penyelarasan buku audio tanpa subtitle, sepenuhnya di perangkat.
- **Tingkat kecocokan**: persentase baris buku audio yang menemukan tempatnya dalam teks; sesuaikan jendela pencarian bila rendah.

## Sumber daring dan unduhan

- **Ekstensi / sumber / repositori**: ekstensi adalah APK berisi satu atau lebih sumber daring (adaptor untuk sebuah situs); repositori adalah alamat yang mendaftar ekstensi yang dapat dipasang. Fushi kompatibel dengan ekstensi **Mihon** (manga) dan **Aniyomi** (video), dan memakai plugin **LNReader** untuk novel. [Cara memasangnya](/faq/mihon.id).
- **Stream (hoster)**: berbagai asal pemutaran untuk episode yang sama dalam sumber video, berbeda kualitas dan ketersediaannya.
- **BT / torrent / tautan magnet / seeding / tracker / DHT**: semuanya dijelaskan di [artikel BT](/faq/bittorrent.id).
- **Situs BT**: situs indeks yang mendaftar torrent. Fushi tidak menyertakan situs BT; Anda menambahkan sendiri di Pengaturan → Layanan daring → Pengindeks sumber daya. **Torznab**: API situs indeks terpadu yang disediakan Jackett / Prowlarr, ditambahkan di tempat yang sama.
- **Jelajahi**: modul di bilah bawah yang memuat Temukan, sumber daring, ekstensi, dan tugas unduhan (tidak ada di iOS).
- **Unduhan AI**: sebutkan judulnya kepada AI dan ia menemukan karyanya, memilih rilisan, lalu mengunduh atau berlangganan, memakai penyedia AI yang Anda konfigurasi. [Cara kerjanya](/faq/ai-download.id).
- **qBittorrent**: klien BT umum yang dapat dikendalikan Fushi dari luar.
- **Langganan**: meminta Fushi memeriksa episode baru secara berkala dan mengunduhnya otomatis.
- **AniList / MAL / AniDB / VNDB / Bangumi**: basis data karya yang dipakai Fushi untuk mengenali serial, mengambil detail, dan mencatat progres.

## Galgame

- **Galgame / visual novel (VN)**: game yang berjalan lewat teks, gambar karakter, dan pengisi suara — materi immersion terkaya yang ada. [Menghubungkan satu ke Fushi dengan hook](/faq/galgame.id).
- **Hook / texthooker**: menarik dialog yang sedang tampil dari proses game. **Kode khusus (H-code)**: aturan penangkapan yang ditulis manual untuk game tertentu, dipakai bila engine tidak dikenali.
- **Thread teks**: beberapa aliran teks yang ditangkap hook; Anda memilih yang berisi dialog bersih.
- **Pengalihan locale / Locale Emulator**: menjalankan game lama dalam locale Jepang tanpa mengubah bahasa sistem, agar teks tidak rusak.
- **Upscaling / Magpie**: alat yang memperbesar jendela game beresolusi rendah ke layar penuh.

## Fitur khas Fushi

- **Interkoneksi**: koneksi langsung antarperangkat Fushi, satu sebagai **host** yang membagikan pustakanya, lainnya sebagai **klien**; LAN di rumah, dan dari luar ia otomatis memilih rute yang berfungsi atau lewat terowongan P2P. [Cara menyiapkannya](/faq/interconnect.id).
- **fushi_server / server Fushi**: host Fushi tanpa GUI, dijalankan di NAS atau server, yang mengunduh, mentranskripsi, melakukan OCR, dan menjalankan Ulasan Fushi untuk perangkat Anda. [Cara menerapkannya](/faq/server.id).
- **Stabil / debug**: dua kanal unduhan; debug mendapat fitur baru lebih dulu. [Perbedaannya](/faq/channels.id).
- **Onboarding**: panduan penyiapan saat pertama kali dibuka; jalankan ulang dari Pengaturan → Umum → Panduan memulai. [Langkah-langkahnya](/faq/onboarding.id).
- **Manga bersuara**: mengubah satu volume manga menjadi versi audio multisuara yang bisa didengarkan sambil membaca. [Cara membuatnya](/faq/voiced-manga.id).
- **Pelacakan media**: modul opsional yang menyinkronkan apa yang Anda tonton dan baca di Fushi ke AniList, MangaBaka, dan Bangumi. [Cara mengaktifkannya](/faq/media-tracking.id).
- **Ekstensi peramban**: ekstensi milik Fushi untuk pencarian kata di halaman web mana pun. [Pencarian dengan Shift](/faq/browser-lookup.id).
- **Cadangan cloud / Sinkronisasi & cadangan**: mencadangkan data ke Google Drive / WebDAV atau berkas lokal, [di mana data Anda disimpan](/faq/data.id).
