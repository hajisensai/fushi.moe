---
title: "Bagaimana statistik belajar Fushi bekerja? Bagaimana waktu baca, karakter yang dibaca, pencarian kata, dan kartu dihitung?"
description: "Buka “Pusat statistik” (ikon grafik batang) di bilah alat atas layar beranda: tab Ikhtisar / Baca / Tonton / Game menampilkan waktu belajar, karakter yang dibaca, kecepatan membaca (karakter/jam), pencarian kata, kartu yang dibuat, dan favorit, ditambah kalender belajar dan setiap sesi imersi; tab Ulasan muncul saat ulasan Fushi aktif. Membaca berhenti dihitung setelah 10 menit tanpa input (dapat diatur) dan video hanya dihitung pada tontonan pertama; jam mulainya hari baru, penghapusan catatan yang salah, dan sinkronisasi multi-perangkat semuanya dapat dikonfigurasi. Semua statistik tetap ada di perangkat Anda."
category: "Metode belajar"
order: 404.5
date: 2026-11-30
lang: id
---

Hal yang paling sering membuat orang menyerah dalam imersi adalah tidak merasakan kemajuan. Fushi mencatatnya untuk Anda di latar belakang: berapa menit anime yang Anda tonton, berapa karakter light novel yang Anda baca, berapa kata yang Anda cari, berapa kartu yang Anda buat. Angka-angka ini bukan untuk pamer; angka-angka ini memungkinkan Anda melihat hal seperti “minggu ini saya membaca dua puluh ribu karakter lebih banyak daripada minggu lalu” atau “kecepatan baca saya naik dari tiga ribu menjadi empat ribu karakter per jam” — kemajuan yang tidak akan pernah Anda sadari hanya dari perasaan.

Semua statistik tetap berada di perangkat Anda sendiri: tanpa akun, tidak ada yang diunggah (lihat [Di mana data saya disimpan?](/faq/data.id)).

## Di mana menemukan statistik Anda

- **Bilah alat atas layar beranda → Pusat statistik** (ikon grafik batang). Ini adalah pintu masuk utama.
- **Di pembaca**: tekan `I` atau buka “Statistik buku” dari menu untuk melihat sesi ini, sisa waktu bab / buku, serta total waktu, karakter, pencarian, dan kartu buku tersebut; “Buka catatan lengkap” membawa ke tab Baca di Pusat statistik.
- Jika Anda mematikan layar beranda di modul fitur: **Pengaturan → Sistem dan tentang → Akses cepat → Pusat statistik**.

Pusat statistik memiliki empat tab di bagian atas: **Ikhtisar**, **Baca**, **Tonton**, dan **Game**. Ikhtisar menjumlahkan ketiga ranah; tiga tab lainnya masing-masing mencakup satu jenis media. Dengan [ulasan Fushi](/faq/srs.id) aktif, ada tab kelima **Ulasan** yang menampilkan jumlah ulasan, retensi, kalibrasi model, dan grafik UM+; tab ini memakai rentang waktunya sendiri (1 bulan / 3 bulan / 1 tahun / semua), dan bilah rentang serta aturan penghitungan di bawah tidak berlaku untuknya.

## Apa saja di Pusat statistik

Keempat tab memakai tata letak yang sama, dari atas ke bawah:

1. **Kalender belajar**: kalender yang diarsir per hari — makin gelap, makin banyak Anda belajar; ketuk sebuah hari untuk beralih ke data hari itu. Baris “Seminggu terakhir” di atasnya memakai api untuk menunjukkan hari mana dari 7 hari terakhir yang ada belajarnya.
2. **Bilah rentang**: pilih **Hari / Minggu / Bulan / Tahun / Semua / Kustom**, lalu geser dengan “Periode sebelumnya / Periode berikutnya”; setelah mundur ke masa lalu, tombol “Hari ini / Minggu ini / Bulan Ini / Tahun ini” membawa Anda kembali. Minggu dimulai pada hari Senin; “Kustom” memungkinkan Anda memilih tanggal mulai dan akhir mana pun.
3. **Grafik waktu rentang**: grafik batang waktu belajar untuk setiap hari dalam rentang (per minggu atau bulan bila rentangnya panjang).
4. Kartu **Rentang terpilih**: **karakter**, **waktu**, **hari aktif**, **pencarian**, **kartu yang dibuat**, kata **favorit**, dan kalimat **favorit** pada rentang itu; tab Tonton juga menampilkan episode yang selesai, dan tab Game menampilkan sesi bermain. Di mana pun ada kegiatan membaca, Anda akan melihat **kecepatan membaca** dalam karakter/jam.
5. **Analisis** (bagian yang dapat dilipat di tab Baca dan Tonton): tab Baca memiliki tren, ringkasan kecepatan (kecepatan rata-rata berbobot, hari tercepat / terlambat, hari tipikal), dan rincian per sumber (novel / manga / PDF); tab Tonton memiliki distribusi per jam.
6. **Sesi terbaru**: sesi belajar terbaru Anda; “Semua sesi” menampilkan seluruh riwayat.
7. **Rincian per judul**: berapa lama dan berapa karakter untuk setiap buku, serial, dan game, dapat diurutkan menurut waktu, karakter, atau kecepatan; ketuk sebuah baris untuk melihat daftar sesi judul itu sendiri.

Widget **Target harian** di layar beranda memungkinkan Anda “Atur target”: target harian, mingguan, atau bulanan dalam karakter (atau kata), yang menggabungkan membaca, subtitle video, dan dialog galgame. Sejak 3.4, target dapat diatur per bahasa dan hanya menghitung konten dalam bahasa itu, dan di Android target juga dapat ditempatkan di layar utama sebagai widget.

## Bagaimana setiap angka dihitung

Mengetahui aturannya adalah cara membaca angka dengan benar.

**Waktu baca (novel / PDF / manga)**

- Pengatur waktu hanya berjalan saat Anda benar-benar membaca. Setelah beberapa saat tanpa membalik halaman, menggulir, dan sebagainya, ia berhenti menghitung — atur di **Pengaturan → Umum → Pengatur waktu belajar → Batas waktu idle**; bawaannya 10 menit.
- Berpindah ke aplikasi lain atau membuka menu atau panel layar penuh menghentikan pengatur waktu; popup pencarian kata dan dialog kartu tidak, karena keduanya bagian dari membaca.
- **Mulai timer membaca** (grup yang sama): **Saat dibuka** (bawaan), **Setelah membalik halaman** (membuka buku belum dihitung; baru mulai setelah Anda membalik melewati halaman pertama atau audiobook mulai diputar), atau **Manual**. Anda dapat menjeda / melanjutkan kapan saja dengan tombol pengatur waktu di pembaca atau tombol `P`.

**Karakter / halaman yang dibaca**

- Sebuah halaman dihitung “terbaca” pada saat Anda **beranjak** darinya. Membuka buku, melihat sekilas, lalu menutupnya tidak menambah karakter.
- Kembali ke halaman sebelumnya menarik kembali hitungan; maju lagi memulihkannya sebagai gabungan — membaca halaman yang sama bolak-balik dihitung sekali, dan bagian yang Anda lewati tidak dihitung.
- Jadi “kecepatan membaca (karakter/jam)” mencerminkan seberapa banyak yang benar-benar Anda baca. Kecepatan hanya ditampilkan setelah ada data minimal 1 menit.

**Waktu menonton (video / anime)**

- Mengikuti status pemutaran: sedang diputar dihitung, dijeda tidak; jika Anda berpindah ke jendela lain sementara video terus diputar, tetap dihitung.
- **Hanya kali pertama Anda melihat suatu bagian yang dihitung**: memutar ulang dialog sebelumnya, menyeret mundur untuk menonton ulang, atau menonton episode yang sama lagi esok harinya tidak menambah waktu; bagian yang Anda lewati dengan memajukan juga tidak dihitung. Jadi untuk episode 24 menit, sebanyak apa pun Anda mendengarkannya, waktu menonton maksimal 24 menit. Memutar ulang dialog untuk latihan menyimak intensif adalah kebiasaan yang baik — hanya saja tidak dihitung dua kali.
- Video dari server media seperti Jellyfin / Emby dan dari perangkat Interconnect yang terhubung juga dihitung.

**Game**

- Dialog galgame yang ditangkap oleh text hook di Windows dihitung sebagai karakter; waktu bermain dicatat per sesi bermain, dan sesi di bawah 60 detik tidak disimpan.

**Musik**

- Dengan “Hitung mendengarkan sebagai waktu belajar” aktif di **Pengaturan → Umum → Pengatur waktu belajar**, waktu mendengarkan dan karakter lirik dari [musik](/faq/music.id) juga dihitung (tiap baris sekali); bila nonaktif, hanya bagian saat Anda mencari kata, membuat kartu, atau mengulang di halaman lirik yang dihitung.

**Pencarian, kartu, dan favorit**

- Setiap pencarian, kartu, serta kata atau kalimat favorit di pembaca, pemutar video, atau game dicatat pada judul dan tanggal tersebut.

## Kapan “hari ini” dimulai?

Begadang menonton anime sampai jam 2 pagi — itu hari ini atau kemarin? Ketuk **Pengaturan statistik** di ujung kanan bilah rentang pada tab statistik mana pun dan atur **Hari dimulai pukul** (jam bulat dari 0 hingga 23, bawaan 0). Dengan 4, belajar pada jam 2 pagi masuk ke hari sebelumnya.

Perhatikan bahwa hanya catatan yang ditulis setelah perubahan yang memakai batas baru; riwayat yang ada tidak dikelompokkan ulang.

Dialog yang sama memiliki **Hapus statistik**, yang menghapus ranah tab saat ini (ketiganya di Ikhtisar). Menghapus statistik tidak menyentuh kata dan kalimat favorit Anda, kartu Anda (di ulasan Fushi atau Anki), atau pustaka game Anda, tetapi tidak dapat dibatalkan.

## Memperbaiki kesalahan

- **Hapus sesi yang keliru**: temukan di “Sesi terbaru” atau di daftar sesi sebuah judul dan pilih **Hapus sesi** — misalnya ketika Anda membiarkan buku terbuka, pergi makan, dan sudah mengatur batas waktu idle yang sangat panjang.
- **Edit sesi**: ubah tanggal sesi (seluruh sesi dipindahkan; jam dalam sehari tetap sama) dan jumlah karakternya.
- **Hapus statistik satu judul**: “Hapus statistik” menghapus waktu, karakter, serta jumlah pencarian / pembuatan kartu item itu; kata dan kalimat favorit tetap disimpan.
- “Hapus semua sesi” menghapus semua catatan sesi dan meminta Anda mengonfirmasi dua kali.

## Beberapa perangkat dan profil

- **Profil terpisah**: beralih ke profil lain dan Pusat statistik hanya menampilkan angka profil itu (pengaturan statistik menyebutkan “Hanya menampilkan statistik untuk profil …”). Berguna untuk belajar dua bahasa di satu perangkat atau berbagi dengan keluarga.
- **Dengan Fushi Interconnect**: “Bagikan statistik” di bawah “Bagikan dengan perangkat pasangan” (waktu baca dan tonton, jumlah karakter, penghitung pencarian dan pembuatan kartu) aktif secara bawaan, sehingga statistik ponsel dan komputer digabungkan dua arah (lihat [panduan Interconnect](/faq/interconnect.id)).
- **Dengan sinkronisasi cloud**: **Pengaturan → Sinkronisasi & Cadangan → Apa yang disinkronkan → Sinkronkan Statistik**. Kedua sisi harus memiliki profil dengan nama yang sama agar statistik selaras.
- Statistik game tidak pernah meninggalkan perangkat.
- File cadangan juga dapat menyertakan statistik; lihat [Bagaimana cara mencadangkan dan memindahkan data saya?](/faq/backup.id)
- Berasal dari **Hoshi Reader**? “Impor pihak ketiga” ikut membawa statistik bacanya.

## Memanfaatkan angka-angka itu

Beberapa saran praktis:

- **Perhatikan tren, bukan hari tunggal**: satu hari dengan hanya 10 menit tidak apa-apa; lihat apakah batang di tampilan bulanan secara keseluruhan naik.
- **Kecepatan membaca adalah sinyal kemajuan terbaik**: pada light novel dengan tingkat kesulitan serupa, karakter/jam yang naik stabil berarti membaca Anda semakin otomatis.
- **Pencarian ÷ karakter** secara kasar mencerminkan seberapa sulit konten bagi Anda: mencari lebih sedikit seiring Anda makin dalam pada karya yang sama adalah kemajuan normal; jika tetap tinggi, pertimbangkan konten yang lebih mudah — lihat [input yang dapat dipahami](/faq/comprehensible-input.id).
- **Jangan berlebihan membuat kartu**: untuk berapa kartu sehari yang masuk akal, lihat [Berapa banyak kartu yang sebaiknya saya buat per hari?](/faq/cards-per-day.id)
- Jika ingin membandingkan dengan orang lain, coba papan peringkat eksperimental (“Peringkat” di bilah alat beranda); tidak ada yang diunggah sampai Anda mendaftar.
