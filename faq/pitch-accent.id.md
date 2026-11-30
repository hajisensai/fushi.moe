---
title: "Bagaimana Fushi menampilkan aksen nada (pitch accent) bahasa Jepang? Kamus apa yang saya butuhkan?"
description: "Aksen nada berasal dari kamus nada: pasang kamus nada berformat Yomitan dan popup pencarian akan menggambar garis tinggi/rendah di atas bacaan beserta posisi aksen seperti [0] atau [1]. Saat membuat kartu, nada dan kategorinya (heiban / atamadaka / nakadaka / odaka) masuk ke kartu, dan kartu Lapis mewarnai kata sesuai tipenya."
category: "Pencarian & kamus"
order: 121
date: 2026-11-30
lang: id
---

Bahasa Jepang adalah bahasa dengan **aksen nada (pitch accent)**: rangkaian kana yang sama bisa menjadi kata yang berbeda tergantung di mana nada naik dan turun — はし dibaca rendah-tinggi berarti "jembatan", tinggi-rendah berarti "sumpit". Buku pelajaran jarang mengajarkannya secara sistematis, dan saat belajar dari anime dan light novel Anda hanya punya telinga, itulah sebabnya banyak pembelajar masih terdengar "asing" setelah bertahun-tahun.

Fushi dapat menggambar aksen nada setiap kata langsung di popup pencarian dan membawanya ke kartu saat Anda membuat kartu ([ulasan Fushi](/faq/srs.id) atau Anki). Hanya ada satu prasyarat: **pasang kamus nada**.

## Beberapa istilah dulu: inti aksen, heiban, atamadaka, nakadaka, odaka

Aksen nada dalam bahasa Jepang Tokyo (bahasa standar) dapat dijelaskan dengan satu angka: **mora setelah mana nada turun** (inti aksen).

| Angka | Nama | Pola | Contoh |
|---|---|---|---|
| `[0]` | Heiban (datar) | Mora pertama rendah, lalu tinggi sampai akhir; partikel setelahnya tetap tinggi | さくら [0] |
| `[1]` | Atamadaka (kepala tinggi) | Mora pertama tinggi, turun mulai mora kedua | いのち [1] |
| `[2]` atau lebih, di bawah jumlah mora | Nakadaka (tengah tinggi) | Mora pertama rendah, naik, lalu turun setelah satu mora di tengah | おかし [2] |
| Sama dengan jumlah mora | Odaka (ekor tinggi) | Naik seperti heiban, tetapi partikel setelahnya turun | はな (bunga) [2] |

Kata kerja dan kata sifat biasanya tidak dibagi menjadi empat tipe itu; mereka hanya beraksen atau tidak beraksen. Yang beraksen disebut **kifuku**, yang tidak beraksen adalah heiban.

Mora dihitung dalam kana: ゃゅょ kecil tidak dihitung sendiri dan menyatu dengan kana sebelumnya (きょ adalah satu mora), sedangkan tanda vokal panjang ー, っ kecil, dan ん masing-masing dihitung satu mora.

Anda tidak perlu menghafal tabel ini — Fushi mengubah angka menjadi garis dan kategori yang terlihat. Tetapi mengetahui bahwa `[0]` adalah heiban dan `[1]` adalah atamadaka memungkinkan Anda membaca popup sekilas.

## Kamus mana yang Anda butuhkan

Data nada berasal dari **kamus nada berformat Yomitan**: kamus ini menyimpan catatan `pitch` di `term_meta_bank` Yomitan (kata kepala + bacaan + posisi aksen), bukan blok teks definisi. Setelah diimpor, Fushi menaruhnya di grup "Kamus Nada" pada **Pengaturan → Pencarian → Kamus**.

- Jika Anda memasang [paket yang direkomendasikan](/faq/pack.id), sebuah kamus nada sudah termasuk di dalamnya.
- Untuk menambahkan sendiri, cari kamus nada yang dikelola gratis oleh komunitas Yomitan (berkas zip) dan impor di pengelolaan kamus; langkahnya ada di [Cara mengimpor kamus](/faq/dictionaries.id). Satu sudah cukup; dua atau tiga dapat saling memeriksa.
- **Kamus MDX tidak dapat menyediakan nada terstruktur**: beberapa kamus MDX satu bahasa menuliskan "［0］" atau tanda nada di dalam definisinya, tetapi itu hanya bagian dari teks definisi. Fushi tidak mengenalinya sebagai data nada dan bagian nada tidak muncul. Untuk mendapatkan garis tinggi/rendah, pasang kamus nada berformat Yomitan.
- **Kamus IPA** termasuk dalam keluarga yang sama: Yomitan memiliki mode `ipa` (umum untuk bahasa Inggris dan bahasa lain) yang menyimpan transkripsi fonetik. Fushi menampilkannya di tempat yang sama dengan aksen nada — label tambahan bergaya `[ˈwɔːtər]` di samping bacaan — sehingga bahasa lain mendapat pelafalannya di tempat yang sama.

## Tampilan aksen nada di popup

Dengan kamus nada terpasang, setiap entri mendapat bagian "nada" di bawah bacaannya:

- **Bacaan dipecah menjadi mora**, masing-masing dengan garis di atas atau di bawah: mora tinggi garisnya di atas, mora rendah di bawah, dan mora tempat nada turun mendapat sudut yang mengarah ke bawah. Yang Anda lihat adalah kontur nada kata tersebut.
- **Angka menyusul**, misalnya `[0]` atau `[3]` — posisi aksen seperti dijelaskan di atas.
- **Kata dengan beberapa nada yang diterima** (misalnya bacaan lama dan baru) mendapat beberapa baris.
- **Setiap baris diberi label kamus sumbernya.** Ketika beberapa kamus nada memberi hasil yang persis sama, mereka digabung menjadi satu baris dengan satu label "Nada · N" (N = jumlah kamus); arahkan kursor untuk melihat kamus mana saja, atau ketuk pada layar sentuh untuk memperluas nama tiap kamus.

"**Hapus duplikat aksen nada**" di **Pengaturan → Pencarian → Konten entri** (aktif secara default) menentukan penanganan pengulangan: saat aktif, setiap pola nada ditampilkan sekali, dan kamus kedua yang juga menyebut `[0]` tidak menggambar baris lagi; jika dimatikan, setiap kamus menampilkan hasilnya sendiri. Dengan satu kamus nada saja, pengaturan ini tidak berpengaruh.

Font dan warna bagian nada dapat diubah secara terpisah di **Pengaturan → Pencarian → Gaya kamus** (editor gaya memiliki bagian "Aksen nada").

## Cara nada masuk ke kartu saat membuat kartu

Saat Anda mengetuk tanda plus untuk membuat kartu, nada menghasilkan dua nilai bidang yang dapat Anda gunakan:

| Placeholder | Isi |
|---|---|
| `{pitch-accent-positions}` | Daftar posisi aksen (angka seperti `[0]`, `[2]`; transkripsi dari kamus IPA ikut digabungkan) |
| `{pitch-accent-categories}` | Kategori: heiban, atamadaka, nakadaka, odaka, kifuku |

Ada juga `{phonetic-transcriptions}` terpisah yang hanya membawa IPA.

Pada **deck Lapis** yang dibuat Fushi dengan satu ketukan, semuanya sudah dipetakan: `PitchPosition` ← `{pitch-accent-positions}` dan `PitchCategories` ← `{pitch-accent-categories}`; tidak ada yang perlu diatur. Dengan tipe catatan Anda sendiri, petakan bidang yang sesuai ke placeholder ini di **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**.

Ketika beberapa kamus memberi nada yang sama, pembuatan kartu memakai hasil gabungan yang sama dengan yang ditampilkan popup, jadi lima kamus nada tidak akan menaruh lima `[0]` identik di kartu Anda.

## Tampilannya di kartu: grafik nada dan warna Lapis

Templat kartu Lapis membaca bidang `PitchPosition`, **menggambar bacaan sebagai grafik nada** di kartu (garis tinggi/rendah dan sudut ke bawah yang sama seperti di popup) dan **mewarnai kata sesuai tipe nada** — baik kata di bagian atas kartu maupun kata target yang dicetak tebal dalam kalimat contoh:

| Tipe | Warna |
|---|---|
| Heiban | Biru |
| Atamadaka | Merah |
| Nakadaka | Oranye |
| Odaka | Hijau |
| Kifuku | Ungu |

Saat ulasan Anda tidak butuh angkanya; sekali lihat warna sudah tahu cara pelafalan kata, dan lama-kelamaan warna dan nada menyatu di kepala. Bagi banyak orang, ini cara paling ringan untuk belajar nada: **jangan dihafal, cukup lihat secara pasif setiap hari saat ulasan**.

Lapis juga memahami notasi nada gaya kana yang ditulis di bidang (bacaan dengan tanda turun "＼") dan beberapa format yang ditaruh kamus di dalam definisinya; jalur yang paling andal tetap membiarkan Fushi mengisi `{pitch-accent-positions}`.

## Melatih nada: padukan dengan audio dan shadowing

Garis saja tidak cukup — nada dipelajari lewat telinga:

- Ketuk **speaker** saat pencarian untuk mendengar kata (paket yang direkomendasikan menyertakan pustaka pelafalan lokal), dan dengarkan beberapa kali sambil melihat garisnya; lihat [Cara memasang audio kata](/faq/word-audio.id).
- Taruh audio kata dan audio kalimat di sisi belakang kartu; saat ulasan, baca sendiri dulu, lalu bandingkan dengan aslinya.
- Ketika sebuah dialog di anime layak dilatih, putar ulang dan lakukan shadowing dengan audio kalimat Fushi. Buat kartu dari seluruh kalimat dan audio aslinya masuk ke kartu.
- Kamus nada menggambarkan kata yang **diucapkan sendiri**. Dalam tuturan bersambung, partikel, kata majemuk, dan intonasi mengubah nada sebenarnya, jadi jangan berharap setiap kata dalam kalimat persis sama dengan kamus.

## Masalah umum

- **Tidak ada bagian nada di popup**: tidak ada kamus nada terpasang, atau disembunyikan; periksa grup "Kamus Nada" di pengelolaan kamus.
- **Beberapa kata tidak punya nada**: kamus nada tidak memuat kata itu (umum untuk kata serapan, nama diri, dan kata langka), atau bacaannya tidak cocok — nada dipasangkan berdasarkan kata kepala + bacaan, jadi jika kamus mencantumkan bacaan lain, tidak ada yang muncul.
- **Tidak ada warna di kartu**: periksa apakah bidang `PitchPosition` kosong; dengan tipe catatan kustom, pewarnaan adalah fitur templat Lapis yang mungkin tidak dimiliki templat lain.
- **Nada yang sama muncul dua kali**: aktifkan "Hapus duplikat aksen nada".
- **Saya hanya ingin angkanya, bukan garisnya**: garis di popup adalah bagian dari tampilannya; apakah kartu menampilkan grafik bergantung pada templat. Gaya Lapis dapat dipratinjau dan diubah di **Pengaturan → Pembuatan Kartu → Gaya kartu Lapis**.
