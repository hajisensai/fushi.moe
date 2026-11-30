---
title: "Bagaimana cara mengimpor kamus (Yomitan / MDX)? Kamus apa saja yang dibutuhkan untuk bahasa Jepang?"
description: "Fushi membaca zip kamus Yomitan, MDict .mdx / .mdd, Lingvo .dsl, dan StarDict; paket yang direkomendasikan sudah menyiapkan kamus kosakata, aksen nada, dan frekuensi, plus pustaka pelafalan. Jika menambah sendiri: satu atau dua kamus ekabahasa, satu dwibahasa, satu aksen nada, satu frekuensi, satu tata bahasa — terlalu banyak hanya memperlambat pencarian. Pustaka pelafalan memakai basis data yang sama dengan server audio lokal Yomitan."
category: "Instalasi & pengaturan"
order: 52
date: 2026-11-30
lang: id
---

Fushi menerima format kamus berikut, semuanya diimpor apa adanya tanpa konversi:

- **Zip kamus Yomitan (Yomichan)** — format umum ekosistem pencarian di peramban; setiap koleksi kamus yang disiapkan untuk Yomitan berfungsi di Fushi;
- **MDict `.mdx`** — format pustaka kamus raksasa GoldenDict / Eudic / DictTango; yang memiliki gambar atau audio disertai `.mdd` dengan nama yang sama, pilih juga file itu;
- **Lingvo `.dsl`**;
- **StarDict**.

Kamus Yomitan memiliki bidang terstruktur yang paling kaya (aksen nada, frekuensi, infleksi); MDX unggul dalam jumlah — banyak kamus ekabahasa dan dwibahasa hanya tersedia dalam MDX.

## Apa yang sudah disediakan paket yang direkomendasikan

Setelah memasang [paket yang direkomendasikan](/faq/pack.id) (sekitar 9,5 GB) dari proses awal, Anda memiliki:

- **Kamus kosakata bahasa Jepang** (Jepang–Jepang / Jepang–Mandarin);
- **kamus aksen nada** (tanda aksen di popup pencarian);
- **kamus frekuensi** (lencana frekuensi di samping entri; [pengurutan ulang kartu baru berdasarkan frekuensi](/faq/anki-basics.id) bergantung padanya);
- **pustaka pelafalan lokal** (Jepang + Inggris) — tombol speaker saat mencari dan audio kata pada kartu.

Jika Anda hanya menonton anime dan membaca dalam bahasa Jepang, paket ini cukup untuk waktu yang lama; tidak perlu buru-buru menambah.

## Menambah kamus sendiri

**Pengaturan → Pencarian → Kamus**, impor dari berkas (boleh memilih banyak sekaligus, impor berjalan di latar belakang), atau seret berkas `.zip` / `.mdx` / `.dsl` langsung ke halaman kamus (sejak 3.4.0 paket kamus `.7z` / `.rar` juga bisa dijatuhkan; yang terenkripsi akan meminta kata sandi, dan rar memerlukan 7-Zip, yang sudah disertakan installer Windows); CSS yang menyertai kamus MDX harus diimpor bersama paket kamusnya. Kamus yang diimpor dikelompokkan menurut kategori — ekabahasa / Jepang–Inggris / dwibahasa / tata bahasa / frekuensi / kanji / nama / pelengkap — dan masing-masing dapat:

- **diurutkan ulang**: definisi muncul di popup sesuai urutan ini, jadi taruh yang paling sering Anda baca di depan;
- **disembunyikan**: yang belum Anda perlukan tidak dimuat dan tidak memakan waktu pencarian;
- **dilipat**: terlipat secara default, ketuk untuk membuka.

Tidak mau repot mencari berkas? **Unduh Kamus** di pengelolaan kamus memungkinkan Anda memilih kamus siap pakai berdasarkan «Bahasa yang dipelajari» dan «Bahasa Anda» lalu mengunduhnya sekaligus. Kamus yang mendeklarasikan URL pembaruan daring (sebagian besar kamus Yomitan) semuanya dapat disegarkan dengan **Perbarui semua kamus**.

Berapa banyak yang cukup? Pengguna berat Yomitan menjalankan tujuh puluh atau delapan puluh, tetapi setiap kamus tambahan membuat pencarian sedikit lebih lambat dan popup sedikit lebih panjang. Satu set yang membawa Anda jauh:

| Kategori | Berapa | Untuk apa |
|---|---|---|
| Ekabahasa (J–J) | 1–2 | Andalan utama. Kamus kecil untuk pelajar punya definisi sederhana dan furigana; yang berukuran menengah mencakup lebih banyak kata |
| Dwibahasa | 1 | Cadangan saat entri ekabahasa membuat Anda tersesat; makin lama makin jarang dipakai |
| Aksen nada | 1 | Tanda tinggi/rendah di popup, diperlukan untuk shadowing |
| Frekuensi | 1–2 | Memutuskan apakah sebuah kata layak dijadikan kartu, mengurutkan ulang kartu baru |
| Tata bahasa | 1 | Cari pola seperti 〜てならない tanpa membuka buku tata bahasa |
| Kanji | 0–1 | Tambahkan saat Anda ingin urutan goresan dan bacaan on/kun |

Kamus dwibahasa dan kamus komersial (物書堂 dan sejenisnya) memiliki hak cipta, jadi saya tidak mencantumkan tempat mendapatkannya; kamus komunitas Yomitan yang dikelola secara bebas (keluarga JMdict, daftar frekuensi, kamus tata bahasa, ringkasan Wikipedia, dan sebagainya) sudah cukup untuk membangun kerangka ini. Sudah punya kamus MDX sejak zaman GoldenDict atau Eudic? Seret saja — tidak perlu mencari versi Yomitan-nya.

## Dari mana pelafalan berasal

**Pengaturan → Pencarian → Kelola sumber audio**: beberapa sumber dapat dikonfigurasi dan dicoba berurutan:

- **Basis data audio lokal**: pustaka pelafalan dalam paket yang direkomendasikan adalah salah satunya; formatnya **sama** dengan «server audio lokal» Yomitan (set NHK / Shinmeikai / JPod / Forvo). Jika Anda sudah mengunduh data itu untuk Yomitan, «Tambah Database Audio Lokal» yang menunjuk ke `entries.db`-nya langsung berfungsi, dan bisa juga merujuk ke berkas aslinya tanpa menyalin.
- **URL kustom**: alamat http(s) apa pun yang mengembalikan audio, dengan placeholder `{term}` / `{reading}`.
- **Interkoneksi Fushi**: pakai pustaka pelafalan desktop dari ponsel tanpa memasang 9,5 GB, lihat [interkoneksi](/faq/interconnect.id).

Dengan «Putar audio otomatis saat mencari» aktif, popup memutar pelafalan dari sumber pertama begitu terbuka.

## Situasi umum

- **Format kamus tidak dikenali**: kamus Yomitan harus berupa zip (berisi `index.json`; kamus Yomichan lama juga diterima); untuk MDX pilih hanya `.mdx` (plus `.mdd` di sebelahnya) — jangan mengekstrak apa pun terlebih dahulu.
- **Kamus MDX tidak punya gambar / audio**: `.mdd` dengan nama yang sama terlewat; impor lagi.
- **«Tingkatkan format kamus?» setelah pembaruan**: sejak 3.4.0 kamus memakai indeks yang lebih cepat, dan kamus yang sudah ada ditingkatkan di tempat setelah bertanya (indeks jauh lebih kecil, pencocokan persis per kunci). Fushi versi lama tidak dapat membaca kamus yang sudah ditingkatkan, jadi kembali ke versi lama berarti mengimpor ulang; jika Anda memilih «Nanti», pemberitahuan tetap ada di halaman kamus.
- **Frasa panjang tidak cocok / pencarian terasa lambat**: «Panjang jendela pindai» di **Pengaturan → Pencarian** menentukan berapa karakter dari kursor yang dicoba sebagai kandidat terpanjang (8–32, default 16). Nilai lebih besar mencocokkan frasa lebih panjang tetapi memperlambat setiap pencarian.
- **Pencarian jadi lambat / popup terlalu panjang**: sembunyikan kamus yang tidak dipakai, atau lipat.
- **Kata yang sama berulang di beberapa kamus**: pindahkan yang dwibahasa ke bagian akhir dan lipat; baca entri ekabahasa lebih dulu.
- **Font, warna, tata letak di popup**: «Gaya kamus» di Pengaturan → Pencarian, dapat diatur per kamus; «Seragamkan gaya kamus» (aktif secara default) mewarnai ulang tag, penekanan, dan batas yang dibawa kamus yang diimpor sesuai warna aksen tema saat ini — matikan untuk mempertahankan tampilan asli setiap kamus.
