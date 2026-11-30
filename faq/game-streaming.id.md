---
title: "Bisakah saya memainkan galgame di PC dari ponsel atau iPad, sambil mencari kata dan membuat kartu saat bermain?"
description: "Bisa, dengan streaming game Fushi (eksperimental): game dan text hook tetap berada di PC Windows, sedangkan gambar, suara, dan dialog di-stream ke ponsel atau tablet yang sudah dipasangkan. Ketuk dialog untuk mencari kata (memakai kamus di PC) dan membuat kartu (PC yang membuatnya lalu menuliskannya ke ulasan Fushi miliknya sendiri atau Anki); input sentuh dan gamepad dikirim balik ke game, dan Anda bahkan bisa meluncurkan game PC dari jarak jauh lewat ponsel."
category: "Game"
order: 87.5
date: 2026-11-30
lang: id
---

Text hook galgame hanya bekerja di Windows (lihat [Bagaimana cara menghubungkan galgame ke Fushi dengan hook?](/faq/galgame.id)), tetapi banyak orang lebih suka bermain sambil rebahan dengan ponsel atau iPad. **Streaming game** Fushi dibuat tepat untuk itu: game tetap berjalan di PC dan hook tetap menangkap dialog di PC, sementara Fushi mengirim gambar dan suara jendela game, bersama dialog yang di-hook, ke perangkat lain. Di sana Anda menonton, mendengarkan, mengetuk kata untuk mencarinya dan membuat kartu, dan input sentuh serta gamepad Anda dikirim balik ke game di PC.

Fitur ini saat ini **eksperimental**: audio/video, sinkronisasi dialog, dan pencarian kata sudah dijalankan pada game sungguhan dengan perangkat Android, tetapi pemeriksaan ujung ke ujung untuk input yang benar-benar berefek, peluncuran jarak jauh, dan penulisan kartu yang sesungguhnya belum semuanya selesai. Laporan masalah sangat disambut lewat [masukan](/faq/feedback.id).

## Bagaimana cara kerjanya, dan siapa mengerjakan apa?

Mengetahui pembagian tugasnya akan menghindarkan banyak kebingungan:

- **PC Windows (host)**: menjalankan game, menyuntikkan hook, menangkap gambar jendela game dan suara game, menyimpan kamus — dan membuat kartu, lalu menuliskannya ke tujuan pembuatan kartu di PC (secara default ulasan Fushi, atau Anki yang terhubung ke PC jika Anda memakai Anki);
- **Ponsel / tablet (penerima)**: hanya menampilkan gambar, memutar suara, menampilkan dialog, dan mengirim input. Penerima **tidak perlu memasang kamus apa pun** — kata yang Anda ketuk dikirim ke PC, dicari dengan kamus PC, lalu hasilnya dikirim kembali;
- **Koneksi**: kedua perangkat dipasangkan dengan [Fushi Interconnect](/faq/interconnect.id), bernegosiasi lewat koneksi terenkripsi, lalu men-stream audio dan video langsung melalui **jaringan lokal**. Streaming lewat internet saat ini tidak didukung (tidak ada server relay), jadi ponsel dan PC harus berada di LAN yang sama.

Yang di-stream adalah **satu jendela game itu**, bukan seluruh desktop: stream tetap berjalan meski jendela lain menutupi game (meminimalkannya menghentikan stream). Satu stream melayani satu perangkat penerima dalam satu waktu.

## Perangkat apa yang bisa menjadi penerima?

Modul Game hadir dalam dua bentuk tergantung platform:

- **Windows**: pustaka game lokal plus ruang kerja text hook; halaman game juga punya bagian **Stream**, sehingga PC Windows bisa menjadi penerima untuk PC Windows lain;
- **Android, iOS / iPadOS, macOS** (dan build Linux): modul Game adalah klien streaming, dengan subjudul “Jalankan game di PC Anda dan streaming ke sini”.

Jadi host selalu PC Windows, sedangkan penerima bisa berupa ponsel, tablet, atau Mac. Perangkat Android dengan layar kedua (konsol genggam layar ganda seperti AYN Thor, atau ponsel yang tersambung ke monitor eksternal) juga bisa mengatur “Layar kedua” ke “Otomatis” di “Konfigurasikan kontrol”: game memenuhi layar ini, sedangkan baris saat ini dan kamus pindah ke layar lainnya. Build iOS tidak memiliki beberapa fitur online demi kepatuhan App Store (lihat [Apa saja yang tidak ada di versi iOS?](/faq/ios-limits.id)), tetapi klien streaming game tetap dipertahankan.

## Bagaimana cara terhubung pertama kali?

1. **Pasangkan**: pasangkan ponsel dan PC seperti dijelaskan di [Fushi Interconnect](/faq/interconnect.id). Jika halaman game di penerima menyatakan belum ada host Windows yang dipasangkan, tekan **Buka pengaturan Interconnect** untuk melakukannya.
2. **Aktifkan enkripsi di host**: di pengaturan interconnect pada Windows, aktifkan **Enkripsi interconnect (HTTPS/TLS)**. Tanpa itu, penerima akan memberi tahu bahwa HTTPS di host dimatikan.
3. **Biarkan modul Game tetap aktif di host**: sisi Windows memerlukan modul “Game” yang aktif; jika tidak, penerima melaporkan bahwa host tidak memiliki pustaka game.
4. **Mulai streaming di PC**: **Luncurkan dan tangkap** sebuah game seperti biasa (streaming baru bisa dilakukan setelah hook terhubung — jika belum, Anda diminta menjalankan game dengan sesi Hook aktif terlebih dahulu), lalu tekan **Mulai streaming** di ruang kerja penangkapan; status berubah menjadi “Streaming diaktifkan. Menunggu perangkat terpasang.”
5. **Bergabung di ponsel**: buka halaman **Game** di penerima. Halaman itu menampilkan setiap host (“Online · N game”) dan sesi yang **Sedang streaming** — tekan **Gabung**.

Di pengaturan interconnect Fushi juga ada entri “Gabung ke stream game”.

## Meluncurkan game PC langsung dari ponsel

Jika Anda tidak mau berjalan ke PC dan menekan “Luncurkan dan tangkap” setiap kali, aktifkan **Izinkan peluncuran jarak jauh** di pengaturan interconnect pada Windows (default-nya mati): perangkat yang dipasangkan kemudian bisa memilih game dari pustaka host, lalu meluncurkan dan men-stream-nya langsung. Ponsel akan menampilkan “Memulai game…”, “Menunggu jendela game…”, dan “Menyambung ke stream…” secara berurutan.

Beberapa pesan yang umum:

- “Peluncuran jarak jauh mati di host ini”: aktifkan sakelar di atas pada PC; meski tanpa itu, Anda tetap bisa bergabung ke stream yang dimulai di PC;
- “Host sudah menjalankan game lain”: hanya satu game yang berjalan dalam satu waktu — tutup di PC, atau langsung gabung ke stream-nya;
- “Host tidak memiliki helper penangkapan”: Fushi di PC perlu dipasang ulang atau diperbarui;
- “Game dimulai, tetapi jendelanya tidak muncul tepat waktu”: game dengan launcher, pemberitahuan pembaruan, atau pemuatan lambat bisa begini; lihat langsung ke PC.

Sesi yang diluncurkan dari jauh dicadangkan untuk perangkat yang meluncurkannya.

## Bagaimana cara bermain, mencari kata, dan membuat kartu di ponsel?

- **Dialog**: di samping gambar ada panel **Baris saat ini** — panel samping saat lanskap, panel bawah saat potret. Anda bisa menyeret untuk mengubah ukurannya, atau menciutkannya dengan “Tampilkan atau sembunyikan kamus” agar hanya gambar yang terlihat.
- **Pencarian**: ketuk satu karakter di baris itu dan teks mulai dari titik tersebut diserahkan ke kamus PC; popup-nya sama dengan yang dipakai untuk subtitle video. Dengan keyboard terpasang, Anda juga bisa menggerakkan kursor di sepanjang baris dan menekan Enter untuk mencari.
- **Membuat kartu**: tekan tanda plus pada hasil pencarian dan kartu dibuat oleh **PC** lalu ditulis ke **tujuan pembuatan kartu di PC** (ulasan Fushi atau Anki) — Anda akan melihat “Kartu dibuat di host”. Kartu memakai tangkapan layar yang diambil untuk baris itu dan suara baris itu (jika ada); bila tidak ada suara yang cocok, kartu ditulis tanpa audio kalimat, tidak pernah dengan suara baris lain. Jika barisnya sudah lama lewat, Anda diberi tahu bahwa baris itu telah kedaluwarsa di host dan diminta mencari baris saat ini.
- **Sentuh**: ada dua mode, diganti dari menu — **sentuh langsung** (tempat Anda menyentuh adalah tempat klik di game; ketukan dua jari adalah klik kanan, seret dua jari menggulir) dan **trackpad** (gerakkan kursor seperti di trackpad laptop, ketuk untuk klik kiri).
- **Gamepad**: gamepad di layar bisa ditampilkan (“Tampilkan atau sembunyikan kontrol”), dan **Konfigurasikan kontrol** memungkinkan Anda memetakan ulang tombol hanya untuk sesi streaming ini; gamepad fisik dan keyboard perangkat keras juga bisa dipakai, dan ada keyboard layar. Beberapa game tidak menerima klik sentuh, dan dalam hal itu Anda diminta memakai tombol pad. Chip “Game / Pencarian” di layar mengganti fungsi gamepad: dalam mode **Pencarian**, ←→ bergerak di sepanjang baris, A mencari, ↑↓ mengganti entri, Y membuat kartu, X memutar audio, dan B kembali ke game.
- **Suara**: bisukan atau putar audio game kapan saja; pengaturan stream juga punya **Volume stream** (menguatkan audio game yang pelan hanya di perangkat ini) dan **Bisukan PC host** (membisukan speaker PC sementara stream tetap bersuara).

## Gambar patah-patah atau input tidak merespons — apa yang bisa disetel?

**Pengaturan stream** (dengan tombol “Direkomendasikan” untuk mengatur ulang semuanya) memungkinkan Anda menyesuaikan:

- **Batas resolusi**: 360p sampai 4K, default 1080p, tidak pernah diperbesar melebihi ukuran jendela game di host;
- **Laju bingkai**: 30 / 60 / 90 / 120, default 60; layar galgame kebanyakan statis, jadi 30 biasanya sudah cukup;
- **Bitrate**: 0,5–150 Mbps, default 20 Mbps; **Bitrate adaptif** aktif secara default dan dimulai dari setengah bitrate lalu naik bertahap;
- **Saat bandwidth terbatas**: Seimbang / Pertahankan frame rate / Pertahankan resolusi, default Pertahankan resolusi — untuk game yang banyak teks, mempertahankan resolusi menjaga teks tetap tajam;
- **Codec video**: Otomatis / H.264 / VP8 / VP9 / AV1, berlaku mulai koneksi berikutnya dan otomatis beralih ke cadangan jika perangkat tidak bisa mendekodenya;
- **Input jendela game**: default **Hanya jendela** (game boleh tetap di latar belakang dan input langsung ke jendelanya); beberapa mesin mengabaikan input saat di latar belakang, jadi jika sentuhan tidak berefek, beralihlah ke **Bawa ke depan**.

Aktifkan “Tampilkan statistik performa” untuk melihat resolusi, frame rate, bitrate, kehilangan paket, dan frame yang terbuang secara aktual. Saat Anda melihat “Input tidak terkirim”, lihat alasan yang menyertainya: jendela game diminimalkan atau disembunyikan, atau perlu dibawa ke depan. Stream berhenti otomatis ketika jendela diminimalkan di PC, game ditutup, sesi hook berakhir, atau tidak ada penerima yang aktif selama 10 menit.

Belum punya Fushi? Baik host Windows maupun aplikasi ponsel tersedia di [halaman unduhan](/id/download). Jika Anda lebih suka kartu pencarian muncul langsung di layar game di PC, lihat [Engine apa saja yang didukung text hook galgame Fushi?](/faq/galgame-engines.id).
