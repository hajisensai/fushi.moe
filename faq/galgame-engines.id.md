---
title: "Engine apa saja yang didukung hook teks galgame Fushi? Bagaimana cara kerjanya, dan bagaimana kartu pencarian muncul di layar game?"
description: "Di Windows, Fushi menangkap dialog galgame dengan helper injeksi yang terisolasi dan LunaHook bawaan, lalu memakai adaptor per engine untuk suara per baris dan kartu pencarian di dalam game. Status dukungan mengikuti manifes dukungan engine: SiglusEngine dan Unity IL2CPP sudah terverifikasi, KiriKiri, TyranoScript, dan lainnya bersifat sebagian, sisanya sudah diimplementasikan tetapi belum terverifikasi."
category: "Game"
order: 87.6
date: 2026-11-30
lang: id
---

[Bagaimana cara menghubungkan galgame ke Fushi dengan hook?](/faq/galgame.id) menjelaskan cara memakainya; artikel ini menjawab pertanyaan di level yang lebih dalam: bagaimana Fushi mengeluarkan dialog dari game, mengapa hanya berfungsi di Windows, engine apa saja yang didukung dan sampai tingkat apa, dan bagaimana “ketuk teks langsung di layar game untuk mencarinya” bekerja.

Singkatnya: **hook teks hanya untuk Windows**, dan “didukung” punya beberapa tingkat — daftar engine di bawah disalin dari manifes dukungan engine di repositori Fushi (`native/galgame_hook/engine-support.yaml`), dan apa pun yang belum diverifikasi pada game sungguhan diberi label “belum terverifikasi”.

## Cara kerja: helper injeksi + LunaHook + adaptor engine

Saat Anda menekan **Luncurkan dan tangkap** (atau **Lampirkan dan tangkap** untuk game yang sudah berjalan), Fushi kira-kira melakukan ini:

1. **Menjalankan injektor terisolasi**: komponen injeksi adalah helper x86 dan x64 yang dibangun terpisah (sebuah exe injektor dan sebuah DLL hook) yang **tidak ditautkan ke program Fushi** — program utama hanya menjalankan injektor sebagai proses anak. Kedua helper ditempatkan di folder program oleh installer Windows saat build, dan tidak ada yang diunduh saat dijalankan. Game 32-bit memakai set x86 dan game 64-bit memakai set x64; Fushi memilihnya per game.
2. **Menyuntikkan hook ke proses game**: helper menyertakan LunaHook sumber terbuka (diambil dari rilis [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 seperti Fushi) untuk penangkapan teks umum. Ia mengenal fungsi teks dari sangat banyak engine dan memisahkan hasil tangkapan menjadi “thread teks”, itulah sebabnya pada kali pertama Anda memilih thread dialog yang bersih di panel sesi.
3. **Melengkapi sisanya dengan adaptor engine**: LunaHook hanya menangani teks. Suara per baris dan pencarian dalam game bergantung pada adaptor yang ditulis Fushi untuk tiap engine: mengambil suara asli **baris ini** dari arsip suara game atau dekodernya, atau menangkap PCM di output audio engine (XAudio2 / DirectSound). Hanya jika semua itu tidak berhasil, ia kembali merekam campuran sistem (loopback, yang mencakup BGM dan efek suara).
4. **Mengembalikan semuanya lewat memori bersama**: helper menulis dialog, suara, dan status ke memori bersama; program utama Fushi membacanya, memasangkan “baris ini + suara baris ini + tangkapan layar saat itu”, dan memungkinkan Anda mengetuk kata dan membuat kartu di overlay dialog.

Engine dikenali dari **ciri strukturalnya sendiri** (fungsi yang diekspor, antarmuka plugin, modul runtime, format arsip, dan sebagainya), bukan dari nama file atau judul game. Artinya game lain pada engine yang sama biasanya ikut diuntungkan — dan sebaliknya, build yang lebih baru atau terkemas dari engine yang sama yang mengubah strukturnya mungkin memerlukan adaptasi tersendiri.

## Mengapa hanya Windows?

Sebagian besar galgame adalah program Windows, dan hook teks pada dasarnya adalah menyuntikkan kode ke proses game dan mencegat pemanggilan fungsinya — yang hanya bisa terjadi di PC Windows tempat game berjalan. Hook, helper, dan adaptor engine Fushi hanya untuk Windows (x86 / x64); Android, iOS, macOS, dan Linux tidak punya hook teks dan tidak ada klaim dukungan di sana.

Untuk bermain di ponsel atau iPad, biarkan game dan hook di PC Windows dan gunakan **streaming game** untuk mengirim gambar, suara, dan dialog ke ponsel untuk pencarian dan pembuatan kartu — lihat [Bisakah saya memainkan galgame di PC dari ponsel atau iPad?](/faq/game-streaming.id).

## Engine apa yang didukung? Status sebenarnya di manifes

Manifes menilai tiap engine dalam empat tingkat:

- **Terverifikasi**: kemampuan yang tercantum telah diverifikasi pada jalur peluncuran asli game sungguhan; hanya mencakup versi dan kemampuan yang tercatat;
- **Sebagian**: setidaknya satu jalur penangkapan terverifikasi pada game sungguhan, tetapi kemampuan kunci masih terbatas atau belum terverifikasi;
- **Diimplementasikan, belum terverifikasi**: kodenya ada, tetapi bukti dari game sungguhan belum cukup, sehingga **tidak dihitung sebagai didukung**;
- **Tidak tersedia**: belum ada yang diimplementasikan.

**Terverifikasi** (“verified” di manifes):

- **SiglusEngine**: pada anemoi (rilis penuh, x86), suara per baris (entri Ogg asli di arsip suara OVK di bawah koe, identik byte demi byte dengan sumbernya) dan penangkapan DirectSound telah diverifikasi; penangkapan teks dan pencarian dalam game itu sendiri masih ditandai belum terverifikasi.
- **Unity IL2CPP**: pada manosaba (x64), penangkapan teks generik LunaHook, peristiwa teks TextMeshPro, dan pemasangan sumber daya suara AudioClip telah diverifikasi. Unity Mono adalah entri terpisah, lihat di bawah.
- **Penangkapan generik XAudio2 / DirectSound**: bukan engine melainkan lapisan penangkapan audio generik; ia menangkap PCM tidak senyap pada sampel KiriKiriZ dan Siglus. Perhatikan bahwa yang ditangkap bisa berupa seluruh output yang dicampur lewat perangkat lunak, belum tentu suara yang bersih.

**Sebagian** (“partial”):

- **KiriKiri2 / KiriKiri Z**: penangkapan generik memperoleh PCM, tetapi sampel yang diverifikasi mencampur suara, BGM, dan efek suara menjadi satu output; hook arsip dan dekoder terpasang pada versi percobaan resmi, tetapi belum ada baris bersuara yang diputar, jadi **suara bersih per baris tidak diklaim**.
- **TyranoScript / NW.js**: pada game gratis bersuara penuh “かえりみち” (x64), suara per baris yang diekspor cocok byte demi byte dengan sumber daya game; hanya konvensi `data/sound/v_*` dengan file OGG / M4A yang dikenali, bukan folder suara kustom atau arsip terenkripsi.
- **Artemis Engine (PF8)**: pada versi percobaan “アマナツ” (x64), suara Ogg di `sound/vo` arsip PF8 telah diverifikasi; penguraian PF6 sudah diimplementasikan tetapi belum dijalankan pada sampel nyata.
- **CatSystem2 (KIF / INT)**: diverifikasi dengan Ogg di `pcm_*.int` yang tidak terenkripsi memakai “CatSystem2 入門セット” resmi dan suara yang dibuat secara lokal; arsip komersial terenkripsi dengan `__key__.dat` sengaja ditolak, dan tidak ada klaim suara untuk judul komersial.
- **QLIE (FilePack)**: pada versi percobaan “美少女万華鏡 -理と迷宮の少女-” (x86), PCM hasil dekode yang dipisahkan per sumber audio telah diverifikasi; hanya mencakup versi yang diukur itu.

**Diimplementasikan, belum terverifikasi** (“implemented_unverified” — kodenya ada tetapi buktinya tidak, jadi bukan dukungan): elf AI6, RealLive / VisualArt's lama, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (satu profil WHITE ALBUM2 yang spesifik, bukan seluruh merek), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, engine Hy dari Kogado, SoftPal ADV System, AliceSoft System 4 (baru di 3.4.0; hanya generasi SACT2 32-bit, tanpa pemasangan suara), Nitroplus N2System (baru di 3.4.0; hanya Kikokugai 2011 yang telah diukur, tanpa pencarian dalam game), LucaSystem, knife (port PC dari Tsukihime -A piece of blue glass moon-), EntisGLS (hanya teks). Adaptor TyranoScript juga masuk rilis stabil bersama 3.4.0 (statusnya di bawah “Sebagian” di atas).

**Saat hook tidak bisa masuk**: game online, emulator, dan game di luar manifes yang tidak menghasilkan teks dapat memakai **mode OCR** (sejak 3.4.0) — tanpa injeksi, ia terus mengenali area dialog yang Anda tandai di layar; lihat [Bagaimana cara menghubungkan galgame ke Fushi dengan hook?](/faq/galgame.id).

**Engine yang tidak ada di manifes**: penangkapan teks generik LunaHook tetap mencoba, dan banyak game menghasilkan teks dengan cara itu — hanya saja tidak ada adaptor khusus untuk suara atau pencarian, sehingga suara kembali ke penangkapan generik atau campuran sistem. Jika tidak ada teks yang keluar, coba **kode khusus** (H-code); lihat [Bagaimana cara menghubungkan galgame ke Fushi dengan hook?](/faq/galgame.id).

## Bagaimana kartu pencarian muncul di layar game?

Selain overlay dialog, Fushi sedang mengerjakan **pencarian dalam game**: alih-alih melihat overlay, Anda mengetuk teks di dalam game itu sendiri dan kartu pencarian muncul di atas game. Ada dua bagian yang sulit:

1. **Mengetahui posisi tiap karakter di layar** (geometri). Ada tiga sumber: informasi tata letak runtime engine, tata letak teks internal engine yang tepat, dan **kalibrasi manual** — di “Pencarian dalam game” pada panel sesi, tekan **Kalibrasi** dan ikuti petunjuk untuk mengeklik karakter pertama, satu karakter di tengah, dan karakter terakhir di dalam game; Fushi mencatat kotak teks dan grid karakter. Pencarian dalam game **tidak memakai OCR** dan saat ini hanya menangani teks isi horizontal. Modenya adalah “Otomatis / Hanya lapisan terkalibrasi / Hanya native / Nonaktif”.
2. **Tidak memajukan game saat Anda mengetuk untuk mencari**. Mengeklik layar game biasanya berarti “baris berikutnya”, sehingga “perisai input” Fushi harus menelan klik itu saat Anda mencari sesuatu; pada game yang tidak bisa menangkap semuanya, klik kiri biasa bisa memajukan dialog atau memicu pilihan pada saat yang sama, dan panel menandai risiko klik tersebut.

Kartunya sendiri dirender oleh Fushi: pada beberapa engine (seperti KiriKiri) hook menggambar kartu ke lapisan game itu sendiri; selain itu, kartu berupa jendela Fushi yang ditempatkan di atas jendela game dan tidak merebut latar depan dari game. Ketukan sentuh, tekan lama, dan geser juga tidak boleh memajukan game atau merebut latar depan — itu bagian wajib dari pengujian adaptasi.

**Status yang jujur**: untuk setiap engine di manifes, pencarian dalam game (geometri, perisai input, risiko klik) masih “diimplementasikan, belum terverifikasi”. Anda boleh mencobanya, tetapi tidak ada engine yang dijamin tidak pernah memajukan cerita saat Anda mengetuk kata. Pilihan yang aman tetap mencari di overlay dialog, atau menyimpan game sebelum bereksperimen.

## Apa yang dihitung sebagai adaptasi yang berhasil?

Fushi punya definisi yang jelas untuk game yang “berhasil diadaptasi”: **keempat hal ini berlaku sekaligus** pada jalur peluncuran nyata pengguna, dan kekurangan salah satunya membuatnya hanya adaptasi sebagian:

1. **Teks**: teks baris saat ini tertangkap, dan thread yang dipilih adalah dialog yang bersih;
2. **Audio**: suara yang cocok dengan baris itu diperoleh (dari sumber daya engine atau PCM engine; campuran sistem saja tidak dihitung);
3. **Pencarian dalam game**: kartu pencarian Fushi muncul di dalam layar game;
4. **Mengetuk untuk mencari tidak memajukan game**: mengetuk kata dengan mouse atau sentuhan Windows tidak memajukan game.

Adaptasi juga hanya dilakukan **di tingkat engine**: ketika satu game bermasalah, perbaikannya masuk ke kriteria umum engine-nya, tidak pernah berupa kasus khusus yang ditanam untuk satu game itu. Jadi saat game Anda tidak berfungsi, informasi yang paling berguna adalah **nama engine, versi game, 32/64-bit, dan cara Anda meluncurkannya** — kirim lewat [umpan balik dalam aplikasi](/faq/feedback.id).

Untuk masalah umum (injeksi diblokir antivirus, izin, ketidakcocokan bit, teks rusak), lihat bagian “Situasi umum” di [Bagaimana cara menghubungkan galgame ke Fushi dengan hook?](/faq/galgame.id); versi Windows ada di [halaman unduhan](/id/download).
