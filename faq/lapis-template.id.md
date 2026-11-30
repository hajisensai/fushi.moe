---
title: "Apa itu templat kartu Lapis? Apa yang masuk ke setiap bidang saat Fushi membuat kartu, dan bagaimana mengubahnya?"
description: "Lapis adalah tipe catatan Anki yang dibuat Fushi dengan satu ketukan di Pengaturan → Pembuatan Kartu ketika target pembuatan kartu Anda adalah Anki (menyertakan Lapis 1.7.0; ulasan Fushi bawaan memakai versi yang lebih baru darinya, yaitu tipe catatan Fushi Card): kata, bacaan, audio kata, kalimat sumber, audio kalimat, tangkapan layar atau animasi, aksen nada (pitch accent), frekuensi, dan sumber masing-masing punya bidang sendiri, dan tipe kartu bawaannya adalah “kata + kalimat”. Ubah pemetaan bidang di Pengaturan → Pembuatan Kartu → Pemetaan Bidang, dan ubah tampilan kartu di “Gaya kartu Lapis” tanpa menulis CSS."
category: "Ulasan & pembuatan kartu"
order: 59.5
date: 2026-11-30
lang: id
---

Saat Anda mengetuk tombol plus di Fushi, kartu bukan sekadar gumpalan teks: Fushi mengisi sejumlah bidang terpisah yang ditentukan oleh sebuah tipe catatan Anki (templat kartu) bernama **Lapis**. Setelah tahu apa yang masuk ke bidang mana, Anda akan paham mengapa kartu terlihat seperti itu dan ke mana harus pergi saat ingin mengubahnya. Secara bawaan Fushi memakai [ulasan Fushi](/faq/srs.id) bawaan, yang kartunya memakai Fushi Card, versi Lapis yang lebih baru (lihat bagian akhir artikel ini); artikel ini terutama untuk Anda yang memilih Anki. Untuk langkah pengaturan (memasang Anki dan menghubungkannya ke Fushi), lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id); untuk membuat kartu pertama, lihat [Bagaimana cara membuat kartu saat menonton anime?](/faq/first-card.id).

## Apa itu Lapis?

Lapis adalah tipe catatan Anki sumber terbuka oleh Ruri, itokatsu, dan kuri (donkuri/lapis di GitHub), dirilis di bawah GPL-3.0. Ia dibuat untuk alur cari-lalu-buat-kartu: satu kartu memuat kata, bacaan, definisi, kalimat contoh, audio kalimat, dan gambar, sementara sisi depan menampilkan sesedikit mungkin — gambaran lengkapnya ada di sisi belakang.

Fushi menyertakan sisi depan, sisi belakang, dan lembar gaya Lapis **1.7.0** apa adanya, ditambah blok CSS tambahan kecil yang memperbaiki masalah tampilan (seperti kotak label aksen nada yang terlalu lebar, atau daftar definisi pada kartu lama yang menjorok terlalu jauh). Struktur aslinya tidak diubah.

Cara membuatnya: di **Pengaturan → Pembuatan Kartu**, ketuk **“Buat dek Lapis”**. Ini menambahkan tipe catatan bernama Lapis dan dek bernama Lapis ke Anki lalu memilihnya sebagai target pembuatan kartu; langkah Anki di panduan awal juga memandu Anda melakukan hal yang sama. Jika Anki sudah punya Lapis, Fushi menampilkan “Tipe catatan dan dek Lapis sudah ada — telah dipilih.” dan tidak membuat salinan kedua.

Lapis yang Anda pasang sendiri juga bisa dipakai: jika nama tipe catatan memuat “lapis”, atau memiliki ketiga bidang `Expression`, `MainDefinition`, dan `Sentence`, Fushi menganggapnya Lapis dan menerapkan pemetaan bawaan ke **bidang yang belum dipetakan**. Bidang yang sudah Anda petakan secara manual dibiarkan.

## Apa yang dimasukkan Fushi ke setiap bidang?

Ini adalah pemetaan bidang bawaan Fushi untuk Lapis. Kolom kiri adalah nama bidang Anki, kolom tengah adalah placeholder Fushi (ditulis persis sama di **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**):

| Bidang Lapis | Placeholder | Isinya |
|---|---|---|
| Expression | `{expression}` | Kata kepala itu sendiri (bentuk kamus, mis. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Kata kepala dengan furigana |
| ExpressionReading | `{reading}` | Bacaan |
| ExpressionAudio | `{audio}` | **Audio kata**, dari pustaka audio kata yang Anda pasang |
| SelectionText | `{popup-selection-html}` | Bagian definisi yang Anda sorot di popup pencarian, dengan warna dan tata letak asli kamus |
| MainDefinition | `{glossary-first}` | **Definisi utama**: kamus yang Anda tekan lama di popup, atau yang pertama jika Anda tidak memilih |
| Sentence | `{sentence}` | **Kalimat sumber**: baris tempat kata itu muncul, dengan kata target dicetak tebal |
| SentenceAudio | `{sentence-audio}` | **Audio kalimat**: audio asli baris itu di video, atau kalimat itu dari buku audio |
| Picture | `{card-image}` | **Gambar kartu**: tangkapan layar atau animasi untuk video, sampul untuk buku |
| Glossary | `{glossary}` | Definisi dari semua kamus |
| PitchPosition | `{pitch-accent-positions}` | Posisi aksen nada (perlu kamus aksen nada) |
| PitchCategories | `{pitch-accent-categories}` | Pola aksen nada (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Frekuensi yang dilaporkan tiap kamus frekuensi |
| FreqSort | `{frequency-harmonic-rank}` | Peringkat frekuensi gabungan, dipakai oleh “Urutkan ulang kartu baru berdasarkan frekuensi” |
| MiscInfo | `{source-link} {clip-timestamp}` | **Sumber**: judul karya (tautan kembali ke titik tersebut di Fushi) + waktu klip |
| IsWordAndSentenceCard | `x` | Sakelar tipe kartu, lihat bagian berikutnya |

**Bidang yang sengaja dikosongkan**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard, dan IsAudioCard. Mengosongkan SentenceFurigana adalah yang direkomendasikan Lapis sendiri (furigana kalimat akan menampilkan bacaan di sisi depan); tiga bidang `Is…` lainnya adalah sakelar tipe kartu dan hanya satu yang boleh terisi pada satu waktu.

Beberapa detail lain:

- **Tangkapan layar atau animasi**: pilih di “Gambar kartu video” pada **Pengaturan → Pembuatan Kartu → Media kartu**: “Tangkapan layar saat menambang”, “Tangkapan layar saat subtitle dimulai”, “GIF animasi (klip subtitle)”, atau “Klip video dengan suara”. Format animasi bisa AVIF, WebP, atau GIF; “Kualitas gambar / GIF” dan “Kualitas audio” ada di halaman yang sama.
- **Klip video dengan suara** memerlukan tipe catatan yang bisa memutar video: adaptasikan Lapis di “Adaptasi pemutaran video” pada halaman yang sama. Tanpa adaptasi, Fushi beralih ke GIF + audio dan memberi tahu “Tipe catatan ini belum diadaptasi untuk video”. Jika Anda mengulas dengan AnkiMobile di iPhone, atur “Format klip video” ke MP4 (AnkiMobile tidak bisa memutar WebM).
- **Audio kalimat terpotong di awal atau akhir**: atur “Bantalan audio sebelum kalimat” dan “Bantalan audio setelah kalimat”. Bantalan tidak pernah masuk ke baris sebelum atau sesudahnya.
- **Satu baris yang terbagi di beberapa subtitle**: pilih beberapa sekaligus di daftar subtitle sebelum membuat kartu, dan kalimat beserta audionya akan mencakup seluruh rentang.
- **Bidang aksen nada atau frekuensi kosong**: biasanya kamus yang sesuai belum dipasang. [Paket rekomendasi](/faq/pack.id) di panduan awal menyertakan kamus aksen nada dan frekuensi bahasa Jepang.

## Bagaimana cara beralih di antara lima tipe kartu Lapis?

Lapis memakai beberapa bidang sakelar untuk menentukan apa yang ditampilkan di sisi depan. Aturannya: **isi apa saja (secara konvensi `x`) pada paling banyak satu di antaranya dan biarkan sisanya kosong.**

| Sakelar yang terisi | Sisi depan menampilkan |
|---|---|
| Tidak ada | **Kartu kata**: hanya kata |
| IsWordAndSentenceCard (bawaan Fushi) | **Kartu kata + kalimat**: kata, dengan kalimat sumber di bawahnya sebagai petunjuk |
| IsSentenceCard | **Kartu kalimat**: seluruh kalimat — bisakah Anda memahaminya? |
| IsClickCard | **Kartu klik**: kata dulu; ketuk (atau tekan C) untuk beralih ke kalimat |
| IsAudioCard | **Kartu audio**: kalimat beserta audionya, kata target yang dicetak tebal diganti [...] |

Bawaan Fushi adalah kata + kalimat: tidak ada audio di sisi depan, hanya kata dan kalimat asalnya, sehingga setiap ulasan menguji “melihat kata ini dalam konteks nyata, bisakah saya mengingat bacaan dan artinya?”. Alasan audio tidak ditaruh di sisi depan dijelaskan di [Bagaimana cara memakai Anki?](/faq/anki-basics.id)

Untuk mengubah tipe kartu, buka **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**, ketuk bidangnya, lalu ketik `x` di kotak input atau kosongkan. (Dialog itu memungkinkan Anda memilih placeholder dari daftar atau mengetik teks langsung — kombinasi seperti dua placeholder MiscInfo juga ditulis di sana.) Pemetaan bidang hanya memengaruhi kartu yang Anda buat **mulai sekarang**; kartu yang sudah ada di Anki harus diedit di penjelajah Anki.

## Bagaimana cara mengubah tampilan kartu Lapis di Fushi?

**Pengaturan → Pembuatan Kartu → Gaya kartu Lapis** adalah editor yang tidak mengharuskan Anda menulis CSS. (Hanya muncul dengan AnkiConnect dan AnkiDroid; AnkiMobile tidak mengizinkan pengeditan tipe catatan, jadi tidak ada entri ini di iPhone.)

- **Editor visual**: pratinjau langsung kartu Lapis di bagian atas, bisa dialihkan antara Depan dan Belakang. Ketuk bagian mana pun dari pratinjau (kata, bacaan, kalimat, kotak definisi, definisi utama, …) untuk memilihnya, lalu atur di bawahnya ukuran font, warna teks, sorotan latar, tebal, perataan, tinggi baris, margin dan padding, garis tepi, dan radius sudut.
- **Tata letak**: memakai sakelar tata letak Lapis sendiri, sehingga Anki desktop dan seluler sama-sama mengikutinya — “Posisi gambar” (kiri kata / kanan kata / di dalam kalimat), “Posisi kalimat” (di atas / di bawah definisi), dan “Tombol audio” (di sebelah bacaan / di dalam kalimat / disematkan di bawah).
- **Area kustom**: menampilkan bidang yang sudah ada di tempat lain pada kartu (atas kartu, di bawah kata, di bawah kalimat, di bawah definisi, bawah kartu). Hanya tampilan: tidak ada bidang Anki yang ditambah atau dihapus.
- **Skala font kartu**, **CSS kustom**, **CSS lanjutan**: skalakan semua ukuran font sekaligus, atau tambahkan CSS Anda sendiri (masuk ke bagian pengguna yang dilindungi pada lembar gaya).

Tidak ada yang sampai ke Anki sampai Anda mengetuk **“Terapkan gaya ke Anki”**, dan Fushi mencadangkan terlebih dahulu. Jika Fushi mendeteksi templat Lapis di Anki diedit manual, ia bertanya dulu (“Templat diubah di Anki”) sebelum menimpanya. Jika ada yang rusak, ada tiga jalan kembali: **“Cadangkan templat Lapis”** untuk menyimpan salinan sendiri, **“Pulihkan dari cadangan”**, dan **“Pulihkan Lapis bawaan pabrik”** (menimpa gaya serta templat depan/belakang dengan versi bawaan dan mereset skala font, CSS kustom, dan area kustom; data kartu Anda tidak tersentuh).

## Apakah saya harus memakai Lapis?

Tidak. Pilih dek dan tipe catatan lain di **Pengaturan → Pembuatan Kartu**, lalu beri setiap bidang sebuah placeholder di “Pemetaan Bidang”. Semua placeholder pada tabel di atas bekerja dengan tipe catatan apa pun, dan masih ada yang lain, seperti “Judul dokumen” dan “Kalimat subtitle”. Perlu diingat:

- **Bidang pertama** tipe catatan harus dipetakan, atau Anki menolak kartu (“The first field of the selected note type is empty…”);
- setelah berganti tipe catatan, jika tidak ada satu pun pemetaan lama yang termasuk dalam tipe baru, Anki juga menolak kartu — petakan ulang;
- editor “Gaya kartu Lapis” hanya memahami Lapis; untuk templat lain, ubah tampilannya sendiri di Anki.

Jika ragu dengan Anki, pakai Lapis: ini templat bawaan Fushi untuk Anki, pemetaan bawaannya langsung berfungsi, “Urutkan ulang kartu baru berdasarkan frekuensi” bisa langsung memakai bidang FreqSort-nya, dan editor gaya serta cadangan/pemulihan hanya ada untuknya.

## Bagaimana dengan ulasan Fushi?

Dengan pengaturan bawaan, yaitu ulasan bawaan Fushi ([Bisakah saya mengulas tanpa Anki?](/faq/srs.id)), kartu memakai tipe catatan **Fushi Card** — versi templat Lapis yang lebih baru, dengan bidang yang cocok dengan Lapis secara makna dan riwayat ulasan yang ikut bersama kartu. Saat memindahkan dek Lapis lama dari Anki ke ulasan Fushi, Anda bisa mencentang “Konversi catatan Lapis lama ke kartu Fushi”.
