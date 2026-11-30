---
title: "Apa itu Anki? Mana yang harus dipasang? Seperti apa kartunya dan bagaimana mengulasnya?"
description: "Fushi memakai Ulasan Fushi bawaan secara default; Anki adalah alternatifnya. Anki adalah perangkat lunak pengulangan berjeda (SRS) gratis: jika Anda memilihnya, Fushi mengubah kata yang Anda cari menjadi kartu dan Anki menjadwalkan ulasan sesuai kurva lupa Anda. Di desktop, pasang versi resmi dari apps.ankiweb.net (unduhan lama dari pihak ketiga merusak proses impor), AnkiDroid di Android, dan AnkiMobile berbayar di iOS. Berisi isi sisi depan dan belakang kartu Lapis serta rutinitas ulasan harian."
category: "Ulasan & pembuatan kartu"
order: 56.7
date: 2026-11-30
lang: id
---

## Apa itu Anki

**Anki** (dari bahasa Jepang 暗記, "menghafal") adalah perangkat lunak **pengulangan berjeda** (SRS) gratis: Anda mengubah hal yang ingin diingat menjadi kartu, lalu Anki menampilkan setiap kartu lagi tepat sebelum Anda lupa. Kartu yang sudah Anda kuasai muncul makin jarang, kartu yang terus salah akan sering kembali. Ingatan maksimal dengan waktu ulasan minimal: pengulangan berjeda adalah satu-satunya bagian "belajar aktif" yang tidak bisa ditinggalkan dalam belajar imersi, dan itulah yang dikerjakan Ulasan Fushi (atau Anki).

Hubungannya dengan Fushi: saat Anda memakai Anki, **Fushi membuat kartu dan Anki mengulasnya.** Sambil menonton atau membaca, kata yang Anda cari bisa menjadi kartu berisi kalimat, audio, dan tangkapan layar hanya dengan satu ketukan pada tanda plus, lalu dikirim ke Anki; setiap hari Anda membuka Anki dan menyelesaikan kartu yang jatuh tempo.

**Default Fushi bukan Anki, melainkan Ulasan Fushi bawaan**: sejak 3.4 fitur ini ada di Fushi pada kelima platform (tab "Ulasan"), dan dengan "Tujuan mining" disetel ke "Ulasan Fushi" Anda tidak memerlukan Anki sama sekali; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id). Anki adalah alternatif, dan artikel ini untuk yang memilihnya: jika Anda terbiasa dengan Anki, ingin memakai AnkiWeb dan dek bersama, atau sekadar ingin mengulas di AnkiDroid / AnkiMobile / Anki desktop, pasanglah seperti di bawah ini.

## Mana yang dipasang

| Perangkat | Yang dipasang | Catatan |
|---|---|---|
| Windows / macOS / Linux | **Anki desktop** | Dari situs resmi [apps.ankiweb.net](https://apps.ankiweb.net/), gratis; lalu tambahkan add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159), yang dipakai Fushi untuk mengirim kartu |
| Android | **AnkiDroid** | Google Play atau [GitHub](https://github.com/ankidroid/Anki-Android/releases), gratis |
| iOS / iPadOS | **AnkiMobile** | App Store, berbayar sekali beli (beberapa puluh dolar) — begitulah proyek resminya membiayai pengembangan |

**Unduh hanya dari situs resmi dan tempat-tempat di atas.** Hasil mesin pencari sering mengarah ke mirror pihak ketiga yang menyimpan versi **berusia bertahun-tahun**; akibat yang klasik: dek bersama (`.apkg`) gagal diimpor, dek Lapis yang dibuat Fushi tidak dikenali, tombol FSRS tidak ditemukan di mana pun. Jika itu terjadi, copot pemasangan dan pasang ulang dari situs resmi; data Anda tetap aman (tersimpan di `collection.anki2`, yang tidak disentuh pemasangan ulang — untuk berjaga-jaga, ekspor cadangan dulu lewat File → Export di Anki).

Beberapa perangkat: buat akun **AnkiWeb** gratis, masuk di desktop dan ponsel, lalu sinkronkan setelah setiap sesi. Kartu yang dibuat Fushi di PC lalu bisa diulas di ponsel.

Setelah terpasang, hubungkan ke Fushi: [Bagaimana cara menghubungkan Anki?](/faq/anki.id)

## Seperti apa kartunya

Dek yang dibuat Fushi dengan satu ketukan memakai tipe catatan **Lapis** (salah satu templat kartu bahasa Jepang paling umum di komunitas imersi). Sebuah kartu punya dua sisi:

**Sisi depan**: satu kata, dengan kalimat tempat Anda mengambilnya ditampilkan di bawahnya sebagai petunjuk (tipe kartu default Fushi, "kata + kalimat").

```
   気配
 （ふと誰かの気配を感じた。）
```

Tugas Anda: lihat kata itu dan ingat bacaan serta artinya; kalimat hanya mengingatkan di mana Anda menemuinya. **Sisi depan sengaja tanpa audio dan tanpa definisi** — saat bertemu kata itu di subtitle atau buku, Anda juga hanya mendapat kata dan kalimatnya. Untuk sisi depan berisi kata saja, lihat tipe kartu di [templat Lapis](/faq/lapis-template.id).

**Sisi belakang** (setelah dibalik, dari atas ke bawah):

- kata + furigana + tanda **aksen nada** (pitch accent; tempat nada naik dan turun);
- **pelafalan**: audio kata itu, dari pustaka pelafalan Anda;
- **kalimat**: baris dialog atau teks tempat Anda mengambilnya, dengan kata yang disorot, di samping **tangkapan layar** momen itu dan **audio** baris tersebut;
- **definisi**: entri dari kamus yang Anda pilih di popup pencarian, atau kamus pertama jika Anda tidak memilih;
- frekuensi dan info bantu lainnya.

Letak kalimat, gambar, dan audio di sisi belakang serta cara penyorotannya diatur di **Pengaturan → Pembuatan Kartu** Fushi pada bagian "Gaya kartu Lapis" — tidak perlu menyentuh kode templat Anki. Lapis juga mendukung "kartu kalimat" (seluruh kalimat di sisi depan, tebak kata yang dicetak tebal); itu saklar bidang templat untuk nanti.

## Ulasan harian

1. Buka Anki, ketuk dek yang dibuat Fushi.
2. Dek menyajikan **kartu yang jatuh tempo hari ini** dan **sejumlah kartu baru tertentu** (default 20 kartu baru per hari, bisa diubah di opsi dek; 10–20 adalah kisaran yang baik — konsistensi lebih penting daripada jumlah).
3. Untuk tiap kartu: lihat sisi depan dan ingat → balik → tekan "Lagi" atau "Bagus" (tombol mana kapan: [Bagaimana cara memakai Anki?](/faq/anki-basics.id)).
4. Saat dek menunjukkan 0, selesai — biasanya 15–30 menit. Terlalu banyak membuat kartu? Kurangi jumlah kartu baru; yang penting jangan berhenti.

**Kartu selalu berasal dari apa yang Anda tonton dan baca sendiri.** Jangan unduh "dek kosakata N1" orang lain sebagai menu utama — kata-kata itu datang tanpa konteks Anda dan terasa lambat serta membosankan; satu-satunya pengecualian adalah dek pemula untuk yang benar-benar baru mulai seperti [Kaishi 1.5k](/id/immersion).

## Situasi umum

- **Galat impor dek / "format file tidak didukung"**: Anki usang dari situs pihak ketiga; pasang ulang versi terbaru dari situs resmi.
- **Fushi bilang tidak bisa menjangkau Anki**: di desktop, Anki harus berjalan dengan AnkiConnect terpasang; untuk ponsel lihat [menghubungkan Anki](/faq/anki.id).
- **Kartu datang kosong / bidang bergeser**: petakan ulang bidang di **Pengaturan → Pembuatan Kartu** Fushi, atau biarkan Fushi membuat ulang dek Lapis.
- **Ulasan menumpuk sampai ratusan**: kurangi kartu baru, aktifkan [FSRS](/faq/anki-basics.id), lalu lanjutkan seperti biasa — tumpukan adalah wajah kebiasaan yang terputus, bukan masalah perangkat lunak.
