---
title: "Bagaimana cara menghubungkan galgame ke Fushi untuk mencari kata dan membuat kartu (Windows)?"
description: "Di Windows, seret exe game ke pustaka game lalu tekan \"Luncurkan dan tangkap\": Fushi menarik dialog dari game dan menampilkannya di jendela mengambang — ketuk karakter untuk mencari, ketuk tanda tambah untuk membuat kartu, dan kartu otomatis membawa suara baris itu beserta tangkapan layar. Game yang tidak terjangkau hook bisa memakai mode OCR untuk membaca dialog dari layar. Fushi juga bisa mengganti locale secara otomatis dan memperbesar jendela game lama dengan Magpie; Anda juga bisa mencoba secara eksperimental men-stream game ke ponsel atau perangkat lain untuk bermain dan mencari kata."
category: "Game"
order: 86
date: 2026-11-30
lang: id
---

Galgame hampir menjadi materi imersi yang sempurna: ada suara, gambar, dan teks, dengan teks yang disajikan satu baris demi satu. Dulu perlu merangkai Textractor + Yomitan + ShareX / GSM; Fushi menyatukan rangkaian itu dalam satu modul (**khusus Windows**).

## Langkah 1: tambahkan game

Bilah bawah **Game** → **Tambah game**, pilih exe game — atau seret exe langsung ke pustaka game. Game yang ditambahkan otomatis mendapat sampul (dari folder game atau ikon program), dan Anda bisa **Ambil metadata** untuk menarik sinopsis dan sampul dari VNDB, Bangumi, atau DLsite, atau menempelkan tautan halaman karya dari salah satu situs itu untuk memilih entri yang tepat (lihat [scraping](/faq/scraping.id)).

## Langkah 2: luncurkan dan tangkap

Tekan **Luncurkan dan tangkap**: Fushi menjalankan game, menyuntikkan komponen hook-nya, dan mulai mengumpulkan dialog. Jika game sudah berjalan, gunakan **Lampirkan dan tangkap**.

Saat peluncuran, Fushi menangani dua hal sekaligus:

- **Locale Jepang**: ia menilai apakah game perlu pergantian locale (ada bukti Shift-JIS di folder / file eksekusi) dan jika perlu, menjalankannya dengan locale Jepang lewat Locale Emulator bawaan — hanya game 32-bit. Teks rusak atau error skrip? Di pengaturan game tersebut, ubah "Locale Jepang" dari "Otomatis" menjadi "Selalu aktif" atau "Mati"; versi dengan patch bahasa Mandarin / Inggris harus memakai "Mati", kalau tidak game akan crash saat dijalankan.
- **Pembesaran jendela**: game lama beresolusi asli rendah; setel "Upscaling jendela game" ke **Otomatis** di pengaturan game, dan Fushi memakai Magpie bawaannya untuk memperbesar jendela ke layar penuh (jika Magpie sudah berjalan di komputer Anda, milik Anda yang dipakai; untuk memakai hanya Magpie Anda sendiri, pilih "Hanya yang terinstal"). Jika tidak aktif sendiri, tekan **Win+Shift+A**. Memakai GPU dan diatur per game.

## Langkah 3: pilih thread dialog

Kebanyakan engine menghasilkan beberapa **thread teks** saat pertama kali terhubung (dialog, nama karakter, pesan sistem, sisa pengulangan karakter demi karakter…); pilih **thread dialog yang bersih** di panel sesi dan penangkapan baru benar-benar dimulai. Yang bertanda "N baris dengan audio" biasanya adalah dialog; abaikan yang bertanda "artefak".

Untuk game yang tidak dikenali engine (sudah disuntikkan tetapi tidak ada teks sebelum batas waktu), Anda bisa menempelkan **kode khusus** (H-code gaya Textractor seperti `/HQN4@4CE90:game.exe`, biasanya bisa ditemukan di komunitas; terikat ke exe itu dan dipakai ulang lain kali). Tidak ada kode juga? Engine belum didukung — tunggu pembaruan, atau gunakan mode OCR di bawah.

## Langkah 4: baca, cari, dan buat kartu di jendela mengambang

Dialog muncul di **overlay dialog** yang melayang di atas jendela game:

- **ketuk karakter untuk mencarinya**, dengan popup yang sama seperti di pembaca;
- **tanda tambah untuk membuat kartu**: kartu membawa barisnya, **suaranya**, dan tangkapan layar saat itu, langsung masuk ke ulasan Fushi (atau Anki, jika Anda memakai Anki);
- tombol overlay: ikuti baris baru / kunci posisi / selalu di atas / klik menembus ke game / alihkan latar (transparan, gaya lirik desktop) / putar ulang suara baris ini / rekam ulang suara (terlewat? putar ulang barisnya di game) / buka **meja kerja tangkapan** (tinjau setiap baris sesi ini dan buat kartu dari sana);
- font, ukuran, warna, kontur, dan opasitas latar ada di grup "Overlay teks" pada **Pengaturan → Game**;
- untuk mendengar baris saat ini dibacakan sintesis suara (berguna untuk baris tanpa pengisi suara), kaitkan pintasan global "Galgame: bacakan baris saat ini", yang bekerja saat game berada di depan (di **Pengaturan → Pintasan → Global (eksternal aplikasi)**).

Satu langkah lebih jauh adalah **pencarian dalam game**: lewati overlay dan ketuk karakter langsung di layar game. Ini masih **eksperimental dan belum terverifikasi pada engine mana pun**: KiriKiri (krkr), SiglusEngine, dan lainnya punya implementasi, CMVS mendukung pencarian dengan menahan Shift, dan status sebenarnya per engine tercantum di [Engine apa saja yang didukung hook teks galgame Fushi?](/faq/galgame-engines.id). Beberapa game perlu kalibrasi area teks satu kali (ketuk tiga glif uji di dalam game), dan klik kiri biasa juga dapat memajukan dialog atau memicu pilihan, jadi waspadai risiko itu sebelum memakainya. Bagian "Pencarian dalam game" di panel sesi menampilkan status engine saat ini.

## Game yang tidak terjangkau hook: mode OCR

Game online, game yang berjalan di emulator, dan game yang engine-nya tidak didukung serta tidak punya kode khusus bisa memakai **mode OCR** (sejak 3.4.0): alih-alih menyuntik ke game, Fushi terus mengenali area dialog tetap di layar. Di meja kerja tangkapan pilih **Baca baris dengan OCR** dan seret kotak di atas jendela dialog (bisa disesuaikan nanti); baris tetap masuk ke overlay, tempat Anda bisa mengetuk untuk mencari dan membuat kartu. Jika teks berkontur atau berkontras rendah terbaca salah, aktifkan "Binarisasi teks", yang diingat per game.

## Dari mana suara berasal

Audio kalimat pada kartu diambil lebih dulu dari suara game itu sendiri (file sumber dayanya atau buffer pemutaran engine — bersih, tanpa BGM); hanya jika keduanya tidak bisa, barulah beralih merekam campuran suara sistem. Baris tanpa pengisi suara tetap dibuat kartunya seperti biasa, hanya tanpa audio.

## Memainkan game PC di ponsel

**Streaming game** (eksperimental): game dan hook tetap berada di PC Windows; gambar dan suara di-stream ke perangkat lain (Android, iOS / iPadOS, macOS, Linux, atau PC Windows lain) bersama dialognya, yang bisa diketuk untuk dicari (memakai kamus PC) dan dibuatkan kartu (PC membuat kartunya dan memasukkannya ke ulasan Fushi atau Anki miliknya), sementara masukan sentuh dan gamepad dikirim kembali ke game.

1. Pasangkan keduanya dengan [Fushi Interconnect](/faq/interconnect.id) terlebih dahulu, di jaringan lokal yang sama;
2. di PC, "Luncurkan dan tangkap" seperti biasa lalu tekan **Mulai streaming** di ruang kerja tangkapan;
3. di perangkat penerima, buka **Game** (di semua platform selain Windows ini adalah klien streaming; di Windows adalah bagian stream pada halaman game): ia mencantumkan pustaka game tiap host dan stream yang sedang berjalan — ketuk **Gabung**. Jika PC mengaktifkan "Izinkan peluncuran jarak jauh", Anda juga bisa meluncurkan game dari tampilan pustaka di ponsel dan langsung men-stream-nya.

Resolusi, frame rate, bitrate, codec, dan tombol gamepad dapat diatur di pengaturan stream, dan sentuh, mouse, serta gamepad semuanya berfungsi. Untuk langkah lengkap pemasangan dan cara menyetel kualitas serta masukan, lihat [Bisakah saya memainkan galgame di PC dari ponsel atau iPad?](/faq/game-streaming.id).

## Kesehatan

Bagian **Status kesehatan** di panel sesi menunjukkan sekilas mata rantai mana yang hilang: proses game / jendela game / sumber teks / sumber audio / pembantu hook / pembesaran jendela / keluaran Anki. Apa pun yang merah, buka untuk melihat alasannya.

## Situasi umum

- **Injeksi diblokir / komponen tidak merespons**: tambahkan Fushi dan game ke daftar putih antivirus dan periksa karantina.
- **Game berjalan dengan hak akses lebih tinggi**: jalankan Fushi sebagai administrator, lalu luncurkan game.
- **Ketidakcocokan bit / versi**: tutup game sepenuhnya dan luncurkan ulang; jika tidak membantu, jalankan lagi penginstal Fushi (game sedang terbuka saat pembaruan terakhir sehingga file komponen tidak bisa diganti).
- **Sudah disuntikkan tetapi tanpa teks**: engine belum didukung — coba kode khusus (langkah 3), jika tidak beralih ke mode OCR atau tunggu dukungan.
- **Teks rusak**: setel locale Jepang ke "Selalu aktif"; game 64-bit tidak bisa dialihkan — instal locale Jepang untuk seluruh sistem.
- **Sesi penangkapan sebelumnya masih tersisa**: mulai ulang game sekali.
- **"Jendela belum ditemukan, tidak bisa mengambil tangkapan layar"**: normal; akan terikat begitu jendela muncul.
