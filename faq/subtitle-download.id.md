---
title: "Bagaimana cara menemukan subtitle bahasa Jepang untuk anime? Bisakah Fushi mencari dan mengunduh subtitle?"
description: "Bisa. Ketuk \"Cari subtitle daring\" di menu subtitle pemutar, lalu Fushi mencari sekaligus di Jimaku, OpenSubtitles, SubDL, dan pustaka subtitle AJATT, mencocokkan file dengan episode, dan dapat mengunduh satu musim penuh sekaligus; subtitle yang diunduh otomatis diselaraskan dengan trek subtitle tertanam di video, siap untuk mencari kata dan dijadikan kartu di ulasan Fushi atau Anki."
category: "Video"
order: 84
date: 2026-11-30
lang: id
---

Saat belajar bahasa Jepang lewat anime, subtitle adalah yang utama: hanya dengan subtitle bahasa Jepang kamu bisa mengetuk kata untuk mencarinya dan membuat kartu baris demi baris. Video mentah biasanya tidak menyertakan subtitle bahasa Jepang, jadi kamu perlu subtitle eksternal terpisah. Fushi membangun seluruh rantainya — cari → unduh → cocokkan ke episode → selaraskan waktu — di dalam pemutar, sehingga kamu tidak perlu menjelajahi situs web, mengunduh, mengekstrak, dan mengganti nama file sendiri.

Artikel ini membahas cara memakainya, sumber apa saja yang ada dan apa yang dibutuhkan masing-masing, serta apa yang harus dilakukan jika waktu subtitle hasil unduhan meleset. Jika tidak ada subtitle bahasa Jepang di mana pun, sebagai jalan terakhir kamu bisa [membuatnya dengan pengenalan suara](/faq/asr-subtitles.id).

## Atur sumber subtitle terlebih dahulu

Sumber subtitle diatur di satu tempat: **Pengaturan → Layanan daring → Sumber subtitle**. Ada empat:

| Sumber | Cocok untuk | Yang dibutuhkan |
|---|---|---|
| **Jimaku** | Subtitle bahasa Jepang untuk anime dan drama/film live action Jepang — pilihan pertama bagi pelajar | Kunci API gratis: daftar atau masuk ke Jimaku, buat satu di halaman akun (jimaku.cc/account), lalu tempel |
| **OpenSubtitles** | Subtitle multibahasa untuk film dan serial | Kunci API sudah tertanam di aplikasi, jadi langsung bisa dipakai; opsional, masuk dengan akunmu sendiri untuk kuota unduhan pribadi, atau masukkan kunci milikmu sendiri; kamu bisa mendaftar bahasa yang diinginkan sebagai kode yang dipisah koma, mis. `ja,en` |
| **SubDL** | Subtitle bahasa Inggris dan multibahasa untuk film dan serial, dicocokkan lewat id IMDb / TMDB | Kunci API gratis (subdl.com/panel/api); unduhan memakai kuota harian anonim per IP |
| **AJATT** | Pustaka subtitle bahasa Jepang gratis (mirror kitsunekko) | Tidak ada — aktif secara default; file subtitle diunduh dari GitHub |

Masing-masing punya sakelarnya sendiri; saat dimatikan, sumber itu tidak dicari meskipun kunci sudah diisi. Selain itu, **Pengaturan → Video → Subtitle → Pengambilan dan penyelarasan** memiliki "**Bahasa untuk pencarian subtitle**": secara default mengikuti bahasa video itu sendiri (trek audio / metadata hasil scraping); pilih satu bahasa untuk selalu memprioritaskannya — atur ke bahasa Jepang jika itu yang kamu pelajari, dan hasil bahasa Jepang akan diurutkan lebih dulu.

Kredensial API tidak pernah diekspor bersama cadangan; jika kamu memakai [Fushi Interconnect](/faq/interconnect.id), kredensial itu dapat disinkronkan ke perangkat yang dipasangkan sehingga kamu tidak perlu memasukkannya lagi di perangkat lain.

## Mencari subtitle untuk satu episode di pemutar

1. Buka episode, masuk ke menu **subtitle** pemutar, ketuk **Cari subtitle daring** untuk membuka halaman pencarian subtitle layar penuh, lalu pilih cakupan **Episode ini**.
2. Nama seri dan episode terisi otomatis dari judul dan metadata hasil scraping; perbaiki jika perlu: masukkan nama karya di **Nama seri** (coba bahasa Jepang, Inggris, atau romaji), dan biarkan **Episode (opsional)** kosong untuk menampilkan semua episode.
3. Jimaku lebih dulu mengonfirmasi **Serial** di AniList agar musim berbeda dengan nama yang sama tidak tercampur; jika tidak bisa dikonfirmasi, ia memperingatkan bahwa hasil dicari langsung dari judul dan mungkin mencakup musim lain dari seri tersebut.
4. Ketuk **Cari subtitle**, pilih satu entri sumber di bawahnya, lalu pilih file dari hasil untuk diunduh. Hasil dapat disaring menurut **Bahasa** dan jenis, dan kamu bisa mengetik kata kunci di **Saring hasil (mis. WEBRip, BD)** untuk menyaring menurut versi.
5. Setelah unduhan selesai, subtitle dilampirkan ke episode dan dipilih; subtitle eksternal muncul di daftar trek subtitle, dan kamu bisa mengetuk kata untuk mencarinya.

Tips: situs subtitle sering punya timing **BD** dan **WEB** untuk tayangan yang sama; memilih yang sesuai dengan versi videomu menghemat sebagian besar pekerjaan penyelarasan ([cara membaca nama rilis](/faq/release-names.id)). **Paket musim** yang diterbitkan grup fansub juga bisa dipakai: Fushi mengekstrak episode ini dari paket berdasarkan nomor episode. Paket ZIP langsung diekstrak; paket RAR / 7z belum bisa diekstrak — unduh dari situs, ekstrak secara manual, lalu lampirkan file dengan **Impor file subtitle…**.

## Unduh satu musim penuh sekaligus

Tidak perlu mencari episode demi episode saat kamu menonton satu serial utuh. Di halaman pencarian subtitle, ganti cakupan ke **Seluruh koleksi** (menu klik kanan pada koleksi di pustaka dan halaman detail koleksi juga memiliki entri **Ambil subtitle untuk koleksi**):

- Ikat seri dan pilih sumber subtitle; Fushi mencocokkan tiap episode dengan file subtitle berdasarkan nomor episode pada nama file, dan memecah subtitle paket musim secara otomatis;
- Ketuk **Unduh semua** untuk mengunduh dan melampirkan tiap episode; setelah selesai, ia melaporkan berapa yang berhasil diambil;
- **Pengaturan subtitle koleksi** memungkinkan kamu menetapkan **Bahasa subtitle default** khusus untuk karya ini (kosong = ikuti bahasa video itu sendiri) dan **Versi pilihan** — unduhan massal memilih versi itu lebih dulu sehingga seluruh musim memakai timing yang sama, bukan satu episode BD dan episode berikutnya WEB.

## Tak mau mencari manual: subtitle otomatis

Dua jalur otomatis, keduanya hanya aktif setelah sumber subtitle diatur:

- **Subtitle bersama unduhan anime**: saat kamu [mengunduh anime](/faq/anime-download.id) dengan Fushi dan memilih menyertakan subtitle, subtitle bahasa Jepang dicocokkan dari Jimaku setelah unduhan selesai dan dipasangkan episode demi episode.
- **Ambil subtitle otomatis setelah scraping**: dengan "Ambil subtitle otomatis setelah scraping" aktif di **Pengaturan → Video → Subtitle → Pengambilan dan penyelarasan**, video yang masih belum punya subtitle setelah [scraping](/faq/scraping.id) otomatis mendapatkannya dari sumber subtitle daring yang sudah kamu atur. Fitur ini **tidak pernah menimpa subtitle yang sudah ada**.

## Subtitle hasil unduhan tidak sinkron: selaraskan ke trek tertanam

Subtitle eksternal tidak dibuat khusus untuk file videomu, jadi lebih cepat atau lambat beberapa detik itu wajar. Banyak video membawa trek subtitle teks sendiri (bahkan yang berbahasa Inggris atau Mandarin) yang awal tiap barisnya selaras tepat dengan video ini, dan Fushi memakainya sebagai acuan:

- **Otomatis**: **Selaraskan otomatis subtitel yang diunduh** di bawah **Pengambilan dan penyelarasan** (aktif secara default) menyelaraskan subtitle hasil unduhan ke trek subtitle milik video — hanya mengubah bila buktinya kuat, selain itu subtitle dibiarkan apa adanya;
- **Manual**: saat pemutaran, buka **Meja kerja subtitle** dari menu subtitle dan ketuk **Selaraskan ke subtitel tertanam** di bawah alatnya. Jika cocok, subtitle baru yang telah diselaraskan disimpan (yang asli tidak disentuh); bila hasilnya tidak pasti, dialog menampilkan pergeseran yang disarankan dan membiarkanmu memutuskan; jika tidak cocok (episode salah, versi potongan berbeda), ia memberi tahu dan membiarkan semuanya seperti semula;
- Jika subtitle ini diselaraskan otomatis saat diunduh, tombol yang sama menawarkan **Pulihkan asli**, yang memulihkan timing asli sebagai subtitle baru.

Jika video tidak memiliki trek subtitle teks sebagai acuan, gunakan penggeser sinkronisasi, **Sejajarkan subtitle otomatis**, **Penyelarasan waveform**, atau **Atur ulang waktu dengan model suara** untuk memperbaikinya baris demi baris — lihat [subtitle tidak sinkron dengan gambar](/faq/subtitle-sync.id).

## Situasi umum

- **Pencarian bilang tidak ada sumber subtitle yang diatur, atau semua sumber subtitle daring mati**: buka **Pengaturan → Layanan daring → Sumber subtitle** dan aktifkan setidaknya satu. Untuk sekadar mencoba, AJATT dan OpenSubtitles tidak perlu diisi apa pun.
- **Sebuah sumber "menolak kunci API"**: kunci salah atau kedaluwarsa; buat yang baru di layanan itu dan tempel lagi.
- **"Subtitle untuk episode N tidak ditemukan"**: kosongkan kolom episode untuk melihat semua hasil — beberapa file subtitle tidak punya nomor episode dan Fushi memberi tahu ada file tanpa label yang bisa dicoba; atau coba penulisan judul lain (asli Jepang / Inggris) atau sumber lain.
- **Hasilnya untuk musim yang berbeda**: pilih musim yang benar di kolom seri, atau tambahkan musim ke nama seri.
- **Ingin bahasa Mandarin / Inggris berdampingan sebagai acuan**: unduh satu sebagai subtitle sekunder — lihat [memakai subtitle sekunder (dwibahasa) sebagai jembatan](/faq/secondary-subtitle.id).
- **Kamu sudah punya file subtitle di perangkat**: subtitle eksternal dengan nama yang sama di folder yang sama akan terdeteksi otomatis; untuk file dengan nama berbeda, gunakan **Impor file subtitle…** di menu subtitle. Untuk perbedaan antarformat subtitle, lihat [format subtitle](/faq/subtitle-formats.id).
- **Subtitle Mandarin yang tertanam di gambar mengganggu subtitle Jepang**: aktifkan "Masker subtitle" di grup "Subtitle tertanam" pada **Pengaturan → Video → Subtitle** dan atur penempatannya ke **Pintar**; fitur ini memakai OCR di perangkat untuk menutupi teks tertanam hanya saat ada teks di layar.

Jika kamu belum memiliki Fushi, dapatkan dari [halaman unduhan](/id/download).
