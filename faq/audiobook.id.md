---
title: "Bagaimana cara memakai buku audio di Fushi? Bagaimana menyinkronkan buku audio bahasa Jepang dengan teks EPUB dan membaca sambil mendengarkan?"
description: "Di Fushi, buku audio = teks buku (EPUB / TXT / PDF) + audio narasi + file subtitle (SRT / VTT / ASS / LRC dan sebagainya) yang menyelaraskan keduanya. Dengan ketiganya Anda bisa membaca sambil mengikuti: kalimat saat ini disorot, mengetuk kalimat akan memindahkan audio ke sana, dan kartu yang dibuat membawa narasi kalimat itu. Tidak punya subtitle? Buat dengan transkripsi di perangkat. Tidak punya buku? Cukup subtitle + audio."
category: "Buku"
order: 60
date: 2026-11-30
lang: id
---

## Fungsi tiap bagian

"Buku audio" di Fushi adalah tiga hal yang digabungkan:

| | Apa itu | Fungsinya |
|---|---|---|
| **Buku** | EPUB (atau TXT dan format lain yang bisa diubah jadi teks; sejak 3.4.0 juga PDF dengan lapisan teks) | Teks: tata letak, furigana, bab; pencarian kata bergantung padanya |
| **Audio** | Narasi MP3 / M4B / M4A, satu file per bab atau satu untuk seluruh buku | Suaranya |
| **Subtitle** (file penyelarasan) | SRT / VTT / ASS / SSA / LRC — jenis file yang sama dengan subtitle video dan lirik lagu | **Menghubungkan suara dengan teks**: dari detik X sampai detik Y, kalimat ini sedang dibacakan |

Buku dan audio tidak saling mengenal — buku hanya teks, audio hanya suara. Subtitle adalah jembatannya: tiap baris punya waktu dan satu kalimat; Fushi menemukan kalimat itu di EPUB dan jadi tahu **kalimat ini ada di detik berapa pada audio**.

Dari mana subtitle didapat? Tidak seperti video, buku audio jarang menyertakannya. Bisa jadi paket yang Anda dapat sudah menyertakan SRT yang selaras di samping audio (komunitas sering membagikannya bersama), atau Anda membuatnya dengan transkripsi Fushi (lihat bagian "Tanpa subtitle: transkripsikan satu" di bawah).

## Mode buku audio: membaca dan mendengar sekaligus

Setelah ketiganya siap, buka panel buku audio di pembaca (pintasan / bilah bawah) dan Anda "mendengarkan sambil membaca":

- **kalimat saat ini disorot** selama pemutaran dan halaman berganti sendiri;
- **ketuk kalimat mana pun** dan audio melompat ke sana; tombol kalimat sebelumnya / berikutnya, pintasan, dan tombol volume ponsel berpindah kalimat demi kalimat;
- kata-kata dalam kalimat tetap bisa **dicari dengan mengetuk dan dibuat kartunya dengan tombol plus**; kartu membawa **audio kalimat itu**;
- pilih satu bagian untuk **mengekspor video klip** (audio + teks bagian itu, maksimal 5 menit);
- jika suara dan sorotan selalu meleset (selalu agak terlalu cepat atau lambat), **Sinkronisasi A/V** menyesuaikan offset keseluruhan buku ini (langkah ±50 ms / ±1 dtk), langsung diterapkan pada sorotan, lompat dengan ketukan, dan klip pembuatan kartu;
- **Mode Lirik** (mode tersendiri sejak 3.4.0): teks ditata kalimat demi kalimat dan bergulir mengikuti narasi, dengan posisi baca dan statistik dihitung per kalimat — berguna untuk melirik baris saat ini ketika Anda lebih banyak mendengarkan; lihat [artikel tentang mode membaca](/faq/reader-modes.id);
- **Buku PDF** juga bisa punya buku audio: saat diputar, kalimat saat ini disorot di halaman PDF, kalimat yang melintasi dua halaman digambar di keduanya, dan halaman berganti otomatis;
- dengan **Terus putar setelah keluar** aktif, pemutaran berlanjut di latar belakang saat Anda meninggalkan pembaca; bersama **subtitle melayang** (kalimat saat ini melayang di atas aplikasi lain, bisa diketuk untuk pencarian, diaktifkan di pengaturan "Mendengarkan") dan notifikasi media, ini berfungsi sebagai materi mendengarkan murni.

### Impor

Dialog **Impor Buku** di pustaka (langkah "Impor buku beserta audio" saat orientasi adalah dialog yang sama) menerima ketiganya sekaligus: **Pilih EPUB**, **Pilih file subtitle**, **Pilih File Audio** / **Pilih Direktori Audio** (pilih banyak, dicocokkan ke bab menurut urutan nama file). Untuk menambahkan audio ke buku yang sudah ada di pustaka, **tekan lama buku di rak → Impor Buku Audio** lalu pilih audio dan file penyelarasan.

- Secara default audio disalin ke folder Fushi sendiri; centang **Referensi file asli** untuk memutar dari jalur asli tanpa menyalin — hemat ruang, tetapi jika file dipindahkan buku akan rusak (bisa diperbaiki dengan "Pindahkan file").
- Segera setelah impor, Fushi menjalankan **pencocokan**: mencari di mana tiap baris jatuh dalam teks dan menampilkan tingkat kecocokan di panel. Di atas 80% berarti lancar; lebih rendah, lihat di bawah.

### Tingkat kecocokan rendah

Tab **Sumber daya** pada panel buku audio punya "Cocokkan ulang":

- **Jendela Pencarian**: berapa karakter ke depan dalam teks yang boleh dilihat tiap baris. Default sudah cukup jika subtitle dan teks berurutan sama; jika narasi melewati prolog atau subtitle kehilangan satu bagian, lebarkan; terlalu lebar dan baris derau pendek ("はい", "ええ") akan menyeret kursor keluar jalur.
- **Ambang Kemiripan**: kemiripan minimum untuk kecocokan kabur. Turunkan jika narasi menyimpang dari teks (angka, varian kanji, suntingan gaya percakapan); terlalu rendah akan salah cocok.
- **Pencocokan Otomatis**: mencoba beberapa jendela dan mempertahankan yang tingkat keberhasilannya terbaik.

"Semua jendela bernilai 0" biasanya berarti **subtitle dan buku tidak saling cocok** — edisi berbeda, atau EPUB tanpa teks bab (gambar hasil pindai).

## Tanpa subtitle: transkripsikan satu

Hanya punya buku dan audio, tanpa file penyelarasan? Biarkan Fushi **mendengarkan audio dan menulis subtitle**. Pilih **Dibuat oleh transkripsi di perangkat** sebagai sumber subtitle saat impor, atau tekan **Buat subtitel di perangkat** di panel:

1. Pilih **bahasa ucapan** (ja untuk bahasa Jepang); pertama kali Anda **mengunduh model**: model ringan berjalan di ponsel maupun desktop; model besar lebih akurat — disarankan di desktop, lebih baik lagi dengan GPU terpisah. GPU dipakai otomatis, CPU bisa dipaksa; di Mac / iOS Anda juga bisa memilih **Ucapan sistem (Apple)** dan melewati model Fushi.
2. **Mulai transkripsi**. Satu buku utuh butuh waktu — beberapa kali lebih cepat dari waktu nyata di GPU desktop, bisa lebih lambat dari waktu nyata di ponsel. Anda bisa **Jeda**; progres tersimpan, dan memilih file audio yang sama nanti akan melanjutkan.
3. Setelah selesai, **Gunakan subtitel** untuk langsung mencocokkannya dengan teks; **Ekspor file subtitel** menyimpan salinan atau membagikannya. Untuk buku audio yang sudah disiapkan, Anda juga bisa mengekspor subtitle yang sedang dipakainya sebagai file di kemudian hari.

Transkripsi berjalan sepenuhnya di perangkat; tidak ada yang diunggah. Dengan host [Interkoneksi Fushi](/faq/interconnect.id) yang sudah disiapkan, **Jalankan di** bisa diarahkan ke host sehingga PC (atau fushi_server di NAS) mengerjakannya untuk ponsel.

Teks hasil transkripsi sendiri tidak terlalu penting — hanya dipakai untuk **menemukan posisi** kalimat; yang Anda baca tetap asli EPUB. Beberapa kesalahan pengenalan tidak merusak tingkat kecocokan.

Buku audio yang diunduh sering hanya berupa audio. Aktifkan "Transkripsi otomatis buku audio yang diunduh" di **Pengaturan → Mendengarkan**, lalu unduhan seperti itu masuk antrean transkripsi di perangkat dan kemudian ditambahkan ke pustaka secara otomatis (diselaraskan jika ada teks buku, jika tidak dibuat sebagai buku subtitle; model ucapan yang belum ada diunduh otomatis), dengan progres di tugas pada **Jelajah → Unduhan**.

## Tanpa buku: hanya subtitle + audio

Sebaliknya — ada audio dan subtitle tetapi tanpa EPUB — juga bisa dibaca: di "Impor Buku" pilih hanya subtitle dan audio lalu beri judul, dan Fushi akan **membangun ulang buku dari teks subtitle** (disimpan di "Buku Audio Subtitle"). Penomoran halaman, sorotan, pencarian, dan pembuatan kartu semua berfungsi; hanya tata letak asli dan furigana yang hilang, dan salah ketik di subtitle tampil apa adanya. Jika nanti Anda mendapat EPUB-nya, Anda bisa menukar dengan buku aslinya dari menu buku lalu mencocokkan lagi; subtitle baru diterapkan dengan "Impor ulang", yang membangun ulang teksnya.

## Tanpa buku audio: cukup membaca

Buku saja sudah sangat layak dipakai: impor EPUB dan baca seperti biasa — pencarian, pembuatan kartu, dan sinkronisasi progres semua berfungsi, hanya suara dan pengikutan kalimat yang tidak ada. Tambahkan audio dan subtitle nanti, atau tambahkan audio lalu transkripsikan — progres dan kartu yang sudah Anda buat tetap di tempatnya.

## Sampingan: pemasangan massal

Jika Anda menyimpan folder berisi file subtitle / teks, tambahkan di **Pengaturan → Mendengarkan → Pustaka materi buku audio** dengan file bernama sesuai ID karya; sejak itu, setiap kali unduhan buku audio selesai, Fushi mencari subtitle dan teks yang cocok di sana dan memasangkannya, tanpa impor manual untuk tiap buku.

## Di mana mendapatkan materi

Fushi membaca EPUB / TXT **tanpa DRM** dan file audio biasa. Sumber legal terbagi dalam tiga kelompok:

- **Beli**: file dari toko e-book dan buku audio besar (BookWalker, Kindle, honto, Audible…) umumnya memakai DRM yang tidak bisa dibuka Fushi; sebelum membeli, pastikan Anda bisa mengunduh EPUB dan file audio **tanpa DRM** — misalnya karya di BOOTH atau toko milik beberapa penerbit.
- **Domain publik**: [Aozora Bunko](https://www.aozora.gr.jp/) untuk teks ditambah [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) untuk narasi — sebagian besar karya klasik ada di sana, ideal untuk berlatih transkripsi dan penyelarasan.
- **Buat sendiri**: buku apa pun dengan narasi apa pun (bahkan teman yang membacakannya) bisa diselaraskan lewat transkripsi.

## Situasi umum

- **"Hanya audio — masih perlu file penyelarasan (subtitle) untuk dibuka sebagai buku"**: unduhan hanya membawa audio; tekan "Tambah file penyelarasan" dan pilih subtitle, atau transkripsikan satu.
- **File audio hilang**: dalam mode referensi, file asli telah dipindahkan; gunakan "Pindahkan file" untuk menunjuknya kembali.
- **Sorotan melompat ke paragraf lain saat pemutaran**: tingkat kecocokan terlalu rendah — cocokkan ulang dari tab Sumber daya, atau subtitle dan buku berasal dari edisi berbeda.
- **Hapus buku audio** hanya menghapus audio dan subtitle penyelarasan yang disalin Fushi; bukunya sendiri, progres bacanya, dan file asli yang Anda pilih saat impor tetap ada.

Manga juga bisa punya versi bersuara — lihat [Apa itu manga bersuara?](/faq/voiced-manga.id).
