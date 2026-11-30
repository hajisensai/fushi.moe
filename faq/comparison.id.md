---
title: "Apa bedanya Fushi dengan asbplayer, Language Reactor, Migaku, Yomitan, dan Anki? Bisakah dipakai bersamaan?"
description: "Yomitan adalah ekstensi pencarian kata untuk peramban, asbplayer dan Language Reactor terutama menambahkan subtitle yang bisa dicari katanya ke video di peramban, Migaku adalah langganan berbayar serba ada, dan Anki melakukan ulasan dengan pengulangan berjarak. Fushi adalah aplikasi mandiri yang gratis dan open source, yang menyatukan menonton anime, membaca light novel, OCR manga, pencarian kata galgame, pembuatan kartu, dan ulasan (bawaan atau lewat Anki) — dan bisa bekerja berdampingan dengan semua alat ini."
category: "Tentang Fushi"
order: 25
date: 2026-11-30
lang: id
---

Jika Anda belajar bahasa lewat imersi (lihat [Apa itu belajar dengan imersi?](/id/immersion)), kotak perkakas Anda mungkin sudah berisi beberapa hal: Yomitan di peramban, Language Reactor atau asbplayer untuk Netflix, dan Anki untuk kartu Anda. Fushi tidak meminta Anda mengganti semuanya; ia mengisi apa yang tidak mereka cakup. Halaman ini membahas tiap alat, apa bedanya, dan cara menggabungkannya.

Pertama, apa itu Fushi: **aplikasi mandiri yang Anda instal** (Windows, macOS, Android, iOS, dan Linux — lihat [Platform apa saja yang didukung?](/faq/platforms.id)), bukan ekstensi peramban. Fushi menyatukan pemutar video lokal, pembaca EPUB, pembaca manga, buku audio, musik, hook teks galgame, dan pencarian kamus dalam satu program, lalu mengubah kata yang dicari menjadi kartu dengan satu ketukan, untuk ulasan Fushi bawaan atau untuk Anki. Fushi bersifat open source di bawah GPLv3 dan sepenuhnya gratis (lihat [Apakah Fushi gratis?](/faq/free.id)).

Penjelasan tentang alat-alat lain di bawah ini didasarkan pada materi publik mereka. Fitur dan harga bisa berubah, jadi periksa situs masing-masing alat.

## Perbedaan sekilas

| | Bentuk | Kegunaan utama | Biaya | Ulasan (SRS) |
|---|---|---|---|---|
| **Fushi** | Aplikasi mandiri (desktop + seluler), plus ekstensi peramban | Anime / video lokal, light novel EPUB, manga, buku audio, galgame, halaman web | Gratis, open source | Ulasan Fushi bawaan, atau serahkan ke Anki |
| **Yomitan** | Ekstensi peramban | Pencarian kata dengan mengarahkan kursor di halaman web | Gratis, open source | Diserahkan ke Anki |
| **asbplayer** | Ekstensi peramban + pemutar web | Subtitle dan pembuatan kartu dari kalimat di situs streaming dan video lokal | Gratis, open source | Diserahkan ke Anki |
| **Language Reactor** | Ekstensi peramban | Subtitle ganda dan pencarian kata di Netflix dan YouTube | Paket gratis plus Pro berbayar | Lihat situsnya |
| **Migaku** | Ekstensi peramban + aplikasi | Pencarian kata dan pembuatan kartu di web dan video, pelacakan kosakata | Langganan berbayar | Bawaan |
| **Anki** | Aplikasi mandiri | Ulasan dengan pengulangan berjarak | Desktop dan AnkiDroid gratis, AnkiMobile berbayar | Dialah SRS-nya |

## Fushi dan Yomitan

[Yomitan](https://yomitan.wiki/) (penerus Yomichan) adalah kamus pop-up untuk peramban: tahan Shift, arahkan kursor ke sebuah kata di halaman web, dan definisinya muncul, siap dijadikan kartu Anki. Ini adalah standar de facto untuk pencarian kata di web, dan format kamusnya telah menjadi format umum komunitas.

Hubungannya dengan Fushi:

- **Kamus yang sama**: Fushi mengimpor zip kamus Yomitan secara langsung (juga MDict `.mdx` / `.mdd`, `.dsl`, dan StarDict), dan memakai tabel transformasi Yomitan untuk mengembalikan kata ke bentuk dasarnya. Kamus yang sudah Anda kumpulkan untuk Yomitan bisa dipakai apa adanya; lihat [Bagaimana cara mengimpor kamus?](/faq/dictionaries.id)
- **Basis data audio yang sama**: basis data di balik "server audio lokal" Yomitan bisa dipakai langsung — arahkan "basis data audio lokal" Fushi ke `entries.db`-nya.
- **Tempat berbeda**: Yomitan hidup di peramban; di Fushi Anda mengetuk kata di dalam aplikasi, mencakup apa yang di luar peramban — subtitle video lokal, EPUB, teks di dalam gambar manga, dialog galgame — dan juga bekerja di ponsel Anda.
- **Bisa bekerja bersama**: Fushi menyertakan ekstensi peramban sendiri, juga dengan Shift untuk mencari, memakai kamus di Fushi. Jika kedua ekstensi terpasang, masing-masing memunculkan jendelanya sendiri, jadi pertahankan satu saja untuk pencarian di web (lihat [Bagaimana cara mencari kata di peramban?](/faq/browser-lookup.id)). Fushi juga bisa menjalankan "Server Fushi API" yang berbicara dengan protokol yomitan-api, sehingga alat yang dibuat untuk Yomitan bisa meminta kamus Fushi.

## Fushi, asbplayer, dan Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) adalah ekstensi peramban dan pemutar web open source yang menampilkan subtitle yang bisa dipilih di situs streaming dan video lokal, bekerja dengan Yomitan untuk pencarian kata, dan mengubah baris saat ini (dengan tangkapan layar dan audio) menjadi kartu Anki. Bagian subtitle streaming pada ekstensi peramban Fushi menjadikannya acuan.

[Language Reactor](https://www.languagereactor.com/) adalah ekstensi peramban untuk Netflix dan YouTube, dikenal dengan subtitle ganda, kamus pop-up, dan jeda otomatis. Ada paket gratis dan Pro berbayar dengan fitur lebih banyak.

Perbedaan terbesar dari Fushi adalah **di mana Anda menonton**:

- Mereka terutama bekerja di peramban desktop, di sekitar situs streaming;
- Pemutar video Fushi adalah pemutar lokal (dibangun di atas mpv). Ia memutar anime dari disk Anda, NAS, server media Jellyfin / Emby / Plex (lihat [server media](/faq/media-servers.id)) atau komputer yang dipasangkan, dan juga bekerja di ponsel. Ketuk kata di subtitle untuk mencarinya; ada [subtitle ganda / sekunder](/faq/secondary-subtitle.id), daftar subtitle, pemutaran ulang baris saat ini, dan penyelarasan waktu subtitle, dan kartu yang dibuat otomatis mendapat tangkapan layar atau klip baris tersebut serta audio aslinya.
- Untuk video web, ekstensi peramban Fushi juga bisa menumpuk subtitle Fushi yang bisa dicari katanya di situs seperti Netflix dan YouTube, dan menarik subtitle ke panel samping.

**Bisakah dipakai bersamaan?** Bisa. Pembagian yang umum: tetap pakai asbplayer atau Language Reactor untuk streaming di peramban, dan pakai Fushi untuk anime yang sudah diunduh dan untuk menonton di ponsel. Hanya perlu diingat bahwa menjalankan dua lapisan subtitle dan dua ekstensi pencarian Shift di halaman yang sama akan saling mengganggu, jadi pilih satu per halaman.

## Fushi dan Migaku

[Migaku](https://migaku.com/) adalah alat belajar komersial serba ada yang dijual sebagai langganan: ekstensi perambannya menangani pencarian kata dan pembuatan kartu di halaman web dan video, punya sistem ulasan kartu sendiri, dan melacak kata mana yang Anda ketahui serta memperkirakan seberapa banyak sebuah konten akan Anda pahami.

Perbedaan Fushi:

- **Biaya dan keterbukaan**: Migaku adalah langganan komersial berbayar; Fushi gratis dengan kode sumber publik dan tanpa pembelian dalam aplikasi.
- **Tempat ulasan berlangsung**: Migaku punya sistem ulasan sendiri; Fushi juga punya [ulasan Fushi](/faq/srs.id) bawaan (penjadwalan RWKV / FSRS-7, impor dan ekspor .apkg Anki), atau setiap kartu bisa dikirim ke Anki, dengan dek, templat, dan FSRS Anda sendiri.
- **Fokus konten**: Fushi condong ke konten lokal — anime lokal, light novel EPUB, OCR manga, buku audio, dan hook teks galgame di Windows.
- **Data**: Fushi tidak memerlukan akun, dan data Anda secara default tetap di perangkat Anda (lihat [Di mana data saya disimpan?](/faq/data.id)).

Jika Anda sudah membangun riwayat ulasan di Migaku, tidak perlu memindahkannya ke Fushi; kedua sistem kartu itu terpisah, dan kartu yang dibuat Fushi masuk ke ulasan Fushi atau Anki.

## Fushi dan Anki itu sendiri

Anki adalah perangkat lunak ulasan dengan pengulangan berjarak. Fushi punya ulasan sendiri yang bawaan ([ulasan Fushi](/faq/srs.id)); ini cara ulasan default dan tidak memerlukan instalasi Anki. Jika Anda lebih suka terus memakai Anki — karena sudah terbiasa, atau karena Anda memang ingin AnkiDroid / AnkiMobile / Anki desktop — Fushi tetap mengirimkan kartu ke sana:

- Di desktop, Fushi terhubung ke Anki lewat add-on AnkiConnect, ke AnkiDroid di Android, dan ke AnkiMobile di iOS; Anda bahkan bisa melewatkan instalasi Anki dan menyinkronkan langsung ke server sinkronisasi Anki (lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)).
- Ketuk tanda plus di pop-up pencarian dan Anda mendapat kartu berisi kalimat asli, tangkapan layar / klip video, audio asli, dan pelafalan kata; templat Lapis bawaan bisa diatur dengan satu ketukan.
- Pencarian mengenali kata yang sudah ada di Anki, sehingga Anda tidak membuat duplikat.
- Dengan Anki sebagai tujuan pembuatan kartu, ulasan, penjadwalan, dan FSRS semuanya berlangsung di Anki; panduan awal Fushi mengingatkan Anda untuk mengaktifkan FSRS di sana.

Jadi "Fushi atau Anki" bukanlah pilihan: Fushi menangani input dan pembuatan kartu, dan ulasan secara default dilakukan di ulasan Fushi, atau di Anki jika Anda lebih suka (Anda memilih salah satu sebagai tujuan pembuatan kartu, dan .apkg memindahkan kartu di antara keduanya).

## Ketika Fushi bukan pilihan terbaik

Jujur saja, beberapa situasi lebih cocok dengan alat lain:

- **Anda hanya membaca artikel di peramban**: Yomitan sudah cukup; tidak perlu memasang satu aplikasi utuh.
- **Anda sebagian besar menonton Netflix di peramban desktop**: kombinasi asbplayer / Language Reactor yang biasa Anda pakai masih bekerja dengan baik; ekstensi peramban Fushi layak dicoba tetapi tidak wajib.

Sebaliknya, jika konten Anda sebagian besar anime lokal, light novel, manga, atau galgame, atau Anda ingin pencarian dan pembuatan kartu yang sama di ponsel seperti di komputer, itulah tepatnya tujuan Fushi dibuat. Instal dari [halaman unduhan](/id/download) dan ikuti [panduan awal](/faq/onboarding.id) — kartu pertama Anda tinggal beberapa menit lagi.
