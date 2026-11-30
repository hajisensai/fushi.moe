---
title: "Fushi sudah terpasang — bagaimana membuat kartu sambil menonton anime? Dari panduan memulai sampai kartu pertama"
description: "Ikuti panduan memulai untuk memasang kamus (paket rekomendasi) dan memilih cara mengulas (bawaan Fushi secara default, atau Anki jika Anda mau). Impor atau unduh anime ke pustaka video, ketuk kata di subtitle untuk mencarinya, lalu ketuk tanda plus di samping definisi untuk membuat kartu berisi kalimat, tangkapan layar, dan audio asli. Alurnya sama di Windows, macOS, Linux, Android, dan iOS."
category: "Ulasan & pembuatan kartu"
order: 58
date: 2026-11-30
lang: id
---

Banyak orang tersangkut di titik yang sama setelah mengunduh Fushi: sudah terpasang, tetapi bagaimana kamus, ulasan, dan anime saling terhubung? Tulisan ini menunjukkan jalan dari nol sampai kartu pertama, dengan bahasa Jepang sebagai contoh.

## Langkah 0: selesaikan panduan memulai

Panduan terbuka otomatis saat pertama kali dijalankan dan mengatur beberapa hal secara berurutan:

1. **Untuk apa Anda ingin memakai Fushi** — hapus centang modul yang tidak akan dipakai; modul itu hilang dari bilah navigasi. Belajar lewat anime? Video dan Ulasan sudah cukup; bisa diubah kapan saja.
2. **Paket rekomendasi** — kamus kosakata, aksen nada, dan frekuensi bahasa Jepang plus pustaka pelafalan lokal Jepang / Inggris, sekitar 9,5 GB. Pasang jika Anda belajar bahasa Jepang, jadi tidak perlu memilih kamus satu per satu.
3. **Cara Anda mengulas** — ke mana kartu pergi setelah dibuat:
   - **Ulasan Fushi** (direkomendasikan, pilihan pertama): pengulangan berjeda bawaan. Tanpa Anki, tanpa pengaturan; kartu langsung masuk ke tab «Ulasan» dan dijadwalkan dengan RWKV secara default. Lihat [Apa itu ulasan Fushi?](/faq/srs.id).
   - **Jika Anda lebih suka tetap memakai Anki**: ketuk «Pakai Anki saja…» untuk lanjut ke langkah «Siapkan Anki». Di desktop, pasang Anki dengan add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) dan biarkan Anki tetap terbuka; Android memakai AnkiDroid, iOS memakai AnkiMobile. Setelah tersambung, «Buat dek Lapis» menyiapkan dek hanya dengan satu ketukan; lihat [Bagaimana menghubungkan Fushi ke Anki?](/faq/anki.id).

Anda bisa mengubahnya nanti di «Tujuan mining» pada **Pengaturan → Pembuatan Kartu**. Menutup panduan di tengah jalan dan ingin mengulang? **Pengaturan → Umum → Panduan memulai**.

## Langkah 1: masukkan anime ke Fushi

Ada tiga cara:

- **File lokal**: sudah punya file video dan subtitle? Cukup impor ke pustaka video (berfungsi di kelima platform).
- **Server media**: jika Anda menjalankan Jellyfin / Emby / Plex di rumah, sambungkan dan putar dari sana; lihat [server media](/faq/media-servers.id).
- **Unduh di aplikasi** (Windows, macOS, Linux, Android): pertama tambahkan situs BT atau pengindeks Torznab Anda sendiri di **Pengaturan → Layanan daring → Pengindeks sumber daya** (Fushi tidak menyertakan situs BT); lalu cari judulnya di **Jelajah → Jelajahi**, ketuk «Cari sumber daya», dan unduh satu musim penuh sekaligus; otomatis ditambahkan ke pustaka dan bisa diputar saat masih diunduh; berlangganan agar episode baru datang sendiri. libtorrent sudah bawaan, tidak perlu klien unduhan terpisah; lihat [Streaming atau unduh anime?](/faq/anime-download.id). Jika AI sudah diatur, Anda juga bisa langsung menyebutkan judulnya ke [unduhan AI](/faq/ai-download.id).

## Langkah 2: tonton, dan ketuk kata yang belum Anda kenal

Subtitle bisa diketuk saat pemutaran. Ketuk sebuah kata dan entri kamus muncul; ada kata di definisinya yang juga belum Anda tahu? Teruslah mengetuk — pencarian bisa bersarang. Tutup jendela pop-up dan lanjut menonton — pada tahap ini tanpa catatan, dan tidak apa-apa melewatkan yang tidak dipahami. Imersi hanya berhasil jika Anda menonton sesuatu yang benar-benar Anda suka.

## Langkah 3: layak diingat? Ketuk tanda plus

Di samping definisi ada tanda plus. Satu ketukan dan kartu jadi, membawa tempat kata itu lahir:

- **kalimat**: baris dialog tempat kata itu muncul;
- **gambar**: tangkapan layar atau klip video baris tersebut;
- **audio**: baris dialog itu, ditambah pelafalan kata itu sendiri.

Dengan ulasan Fushi, kartu masuk ke dek default (tipe catatan «Fushi Card»); jika Anda beralih ke Anki, kartu memakai tipe catatan Lapis dan masuk ke Anki yang Anda hubungkan di langkah 0. Saat mengulas nanti, Anda tidak melihat kata tunggal, melainkan adegan tempat Anda menemukannya.

## Kata mana yang layak dijadikan kartu?

Aturan kasar tetapi berguna: **hanya satu kata asing dalam kalimat.** Kalimat yang sama sekali tidak Anda pahami juga tidak akan menempel sebagai kartu — lewati saja; kalimat yang kurang tepat satu kata adalah kartu terbaik, karena konteksnya sudah menjelaskan sebagian besar.

Lebih sedikit lebih baik. Belasan kartu baru per hari sambil terus menonton lebih baik daripada seratus kartu dalam sehari lalu malas mengulas keesokan harinya; lihat [Berapa kartu baru per hari?](/faq/cards-per-day.id).

## Selanjutnya

- Mengapa kartu membawa kalimat, gambar, dan audio: [Apa itu sentence mining?](/faq/sentence-mining.id)
- Bagaimana ulasan dijadwalkan dan berapa target retensi yang dipakai: [Apa itu ulasan Fushi?](/faq/srs.id), [Apa yang membuat penjadwalan RWKV lebih baik?](/faq/rwkv.id)
- Jika memakai Anki, isi tiap bidang kartu dan cara mengubah tampilan kartu: [templat Lapis](/faq/lapis-template.id)
- Rute imersi lengkap (mengapa imersi, kana, Kaishi 1.5k): [panduan imersi](/id/immersion)
