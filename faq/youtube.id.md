---
title: "Bisakah belajar bahasa Jepang dari YouTube dengan Fushi? Bisakah mencari kata di video online?"
description: "Bisa. Tempel tautan YouTube ke \"Impor video\" di Fushi dan video diputar di pemutar bawaan, hingga 4K; subtitle bahasa Jepang milik video itu sendiri (termasuk yang dibuat otomatis) bisa diketuk untuk mencari kata dan dijadikan kartu (ulasan Fushi secara default, atau Anki) lengkap dengan audio asli dan klip dari barisnya. Netflix, Bilibili, dan video web lainnya diputar di pemutar Fushi sendiri secara default dan bisa dibuatkan subtitle; siaran ulang live YouTube bisa menampilkan tayangan ulang obrolan."
category: "Video"
order: 89
date: 2026-11-30
lang: id
---

YouTube adalah harta karun untuk belajar bahasa Jepang: vlog keseharian YouTuber Jepang, komentar gameplay, berita, wawancara, kanal pengajar bahasa Jepang — jauh lebih beragam daripada anime, dan banyak video punya subtitle bahasa Jepang, baik yang diunggah kreatornya maupun yang dibuat otomatis oleh YouTube. Fushi bisa memutar video YouTube langsung dan mengubah subtitle itu menjadi subtitle yang bisa diketuk untuk mencari kata dan dijadikan kartu.

Batasannya dulu: Fushi **bukan klien YouTube** — tidak ada pencarian, langganan, rekomendasi, komentar, atau login di dalam aplikasi. Anda menemukan video di YouTube lalu **mengimpornya tautan demi tautan**. Setelah diimpor, cara kerjanya mirip video lokal.

## Mengimpor video YouTube ke Fushi

1. Temukan video di YouTube (web atau aplikasi seluler) dan salin tautannya. `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…`, dan `m.youtube.com/…` semuanya dikenali.
2. Di pustaka video Fushi, ketuk **Impor video**, tempel tautan ke **URL stream video**, lalu ketuk **Impor**.
3. Di desktop, Anda juga bisa **menyeret** tautan dari bilah alamat peramban langsung ke jendela pustaka video Fushi; impor terbuka dan selesai otomatis.
4. Video ditambahkan ke pustaka sebagai entri streaming: Fushi mengambil judul asli dan thumbnail-nya sekali untuk sampul. Bagaimanapun tautannya ditulis, video yang sama dikenali sebagai satu entri, jadi tidak ada duplikat. Saat dibuka lagi dari pustaka, pemutaran dilanjutkan dari posisi terakhir.

Fushi menyelesaikan ulang stream video setiap kali Anda membukanya, jadi Anda memerlukan jaringan yang bisa membuka YouTube dengan normal; video yang dihapus, dijadikan privat, atau dikunci per wilayah tidak akan terbuka.

## Kualitas

Fushi memutar stream video dan audio terpisah milik YouTube, **hingga 4K**. Kualitas default diatur di **Pengaturan → Video → Pemutaran → "Kualitas YouTube"**: "Otomatis" mengutamakan kelancaran (hingga 1080p); pilih 2160p untuk 4K. Saat memutar, Anda juga bisa beralih sementara lewat menu kualitas pemutar. Segelintir video tanpa stream terpisah hanya bisa diputar di 360p — itu keterbatasan di sisi YouTube.

## Subtitle: pilih trek bahasa Jepang dan ketuk kata

Setelah membuka video, buka menu **subtitle** pemutar; setiap trek subtitle yang dimiliki video di YouTube mendapat barisnya sendiri:

- **Subtitle manual** (diunggah kreator) tampil lebih dulu dan hanya menampilkan nama bahasa;
- **Subtitle yang dibuat otomatis** diberi tanda "(dibuat otomatis)" setelah nama bahasa — YouTube membuatnya dengan pengenalan suara;
- **Subtitle terjemahan** diberi tanda "(diterjemahkan)" setelah nama bahasa — terjemahan mesin YouTube.

Saat video dibuka, Fushi otomatis memasang trek yang paling sesuai lebih dulu (subtitle manual diprioritaskan di atas yang dibuat otomatis); kalau bukan bahasa yang Anda inginkan, ganti lewat menu.

Pilih trek bahasa Jepang dan subtitle muncul di layar: **ketuk kata untuk mencarinya, ketuk tanda plus untuk membuat kartu**, sama seperti pada anime. Sebuah trek baru diunduh saat Anda memilihnya, jadi membuka video tidak menarik semua bahasa sekaligus. Jika sebuah trek menyatakan tidak ada teksnya, coba yang lain.

Beberapa tips:

- **Utamakan subtitle bahasa Jepang manual** — paling akurat. Banyak YouTuber Jepang memberi subtitle pada video mereka sendiri, terutama kanal pengajaran;
- **Subtitle yang dibuat otomatis** bisa dipakai tetapi berisi karakter yang salah dan pemenggalan barisnya tidak selalu tepat — cukup baik kalau Anda hanya ingin mencari beberapa kata; cocokkan dengan audio sebelum membuat kartu dan perbaiki kesalahan di editor kartu;
- Subtitle terjemahan hanya cocok untuk sekilas referensi cepat — jangan belajar dari situ;
- Jika video sama sekali tidak punya subtitle bahasa Jepang, Anda tetap bisa memasang file subtitle sendiri lewat **Impor file subtitle…** di menu subtitle.

Saat membuat kartu, audio kalimat dan gambar animasi / klip kartu dipotong langsung dari stream video dan audio asli YouTube menggunakan waktu baris tersebut — bukan rekaman layar — sehingga suara dan gambar tetap berkualitas asli. Selengkapnya tentang pembuatan kartu: [membuat kartu pertama Anda](/faq/first-card.id); tentang popup pencarian: [cara memakai popup pencarian](/faq/lookup-popup.id).

## Tidak ada subtitle bahasa Jepang? Buat sendiri

Sejak 3.4.0, stream online seperti YouTube juga bisa **Buat subtitle** di **Meja kerja subtitle**: Fushi menarik audio episode ke perangkat Anda, mentranskripsikannya dengan model suara di perangkat, dan menghapus audio sementara begitu subtitle disimpan; lihat [tidak ada subtitle bahasa Jepang — bagaimana?](/faq/asr-subtitles.id). **Selaraskan ke subtitel tertanam** di meja kerja perlu mengekstrak trek referensi dari file video lokal, jadi tidak bisa dipakai di YouTube; setiap kali sebuah alat tidak bisa mendapatkan audio atau file yang dibutuhkan, meja kerja menjelaskan alasannya tepat di bawahnya.

Untuk **siaran ulang live** yang punya tayangan ulang obrolan, pemutar bisa membuka panel **Tayangan ulang obrolan** yang pesannya mengikuti posisi pemutaran, dengan "Kembali ke sekarang" untuk kembali ke saat ini; di **Pengaturan → Video** Anda bisa memilih agar panel obrolan terbuka otomatis saat siaran ulang punya obrolan, serta apakah nama pengguna ditampilkan.

Semua hal lain di pemutar — lompat per baris, mengulang baris saat ini, jeda otomatis, daftar subtitle, kecepatan — berfungsi seperti biasa; lihat [kontrol efisien untuk belajar dari video](/faq/video-shortcuts.id).

## Bagaimana dengan Netflix, Bilibili, dan situs video lain

Situs video selain YouTube (Netflix, Bilibili, niconico, Prime Video, TVer, dan sebagainya) menyajikan halaman pemutar web, bukan file video. Sejak 3.4.0, video web seperti itu **diputar di pemutar Fushi sendiri secara default**: buka situsnya di **Peramban** Fushi (tab "Peramban", di kelima platform) dan halaman tontonnya diserahkan ke pemutar Fushi, lengkap dengan subtitle Fushi, pencarian kata, dan progres menonton, sementara layar penuh dan rotasi dikendalikan Fushi; jika Anda tidak menginginkannya untuk suatu situs, pilih "Berhenti memutar video situs ini di Fushi" di menu situs. Di Windows, menempelkan alamat semacam itu ke "Impor video" juga membukanya di pemutar web bawaan (di platform lain, bukalah dari Peramban). Video web juga bisa dibuatkan subtitle di meja kerja subtitle, dan antrean pembuatan kartu menunjukkan mengapa sebuah kartu gagal dan memungkinkan Anda mencobanya lagi satu per satu.

Anda tetap bisa memakai **ekstensi peramban Fushi**: putar video di peramban komputer seperti biasa, dan ekstensi menumpuk subtitle di atas video sehingga Anda bisa mengetuk kata atau mengarahkan kursor sambil menahan Shift untuk mencarinya, dengan bilah samping subtitle seluruh episode, sementara pembuatan kartu ditangani aplikasi desktop Fushi. Anda juga bisa menonton YouTube di peramban dengan cara ini, cocok untuk video yang lebih ingin Anda tonton di web daripada diimpor. Lihat [mencari kata dengan ekstensi peramban](/faq/browser-lookup.id).

Untuk situs yang alamat file videonya bisa Anda peroleh langsung (tautan langsung mp4, HLS / m3u8), tempel ke **URL stream video** seperti tautan YouTube, dan isi Referer / User-Agent di "Lanjutan (header anti-leech)" jika perlu.

## Situasi umum

- **Terus memuat atau error setelah impor**: pertama periksa di peramban bahwa videonya sendiri masih bisa diputar (tidak dihapus, tidak privat, tanpa pembatasan wilayah atau usia), lalu pastikan jaringan Anda saat ini bisa membuka YouTube dengan normal;
- **Menu subtitle tidak punya trek YouTube sama sekali**: video itu memang tidak punya subtitle di YouTube (bahkan yang dibuat otomatis pun tidak); satu-satunya pilihan adalah mengimpor file subtitle secara manual;
- **Pemutaran tersendat**: di **Pengaturan → Video → Pemutaran → "Kualitas YouTube"** turunkan dari 2160p kembali ke "Otomatis", atau turunkan satu tingkat sementara lewat menu kualitas pemutar — 4K menuntut banyak dari jaringan maupun dekode;
- **Pustaka menampilkan sampul placeholder**: pengunduhan thumbnail gagal saat impor (dicoba ulang sekali, lalu beralih ke placeholder); pemutaran tidak terpengaruh.

## Tips belajar bahasa Jepang dengan YouTube

- **Mulai dari konten yang memang sudah Anda sukai**: gameplay, memasak, vlog perjalanan, kanal pengisi suara atau VTuber favorit — bisa terus menonton lebih penting daripada apa pun;
- **Mulai dari video yang punya subtitle bahasa Jepang manual**, lalu beralih ke video yang hanya punya subtitle otomatis setelah kemampuan menyimak Anda meningkat;
- Untuk pembicara yang cepat, tekan **[** untuk memperlambat satu tingkat dan padukan dengan **Ctrl+Shift+P** "Jeda setelah setiap baris" untuk mendengarkan baris demi baris;
- Membuat beberapa kartu dari baris yang paling berguna per video sudah cukup — jangan membuat kartu untuk setiap kata baru.

Jika Anda belum punya Fushi, unduh dari [halaman unduhan](/id/download); untuk lebih lanjut tentang belajar secara imersi, lihat [imersi](/id/immersion).
