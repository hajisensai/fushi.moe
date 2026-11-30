---
title: "Bagaimana cara memakai Anki? FSRS, empat tombol, dan audio di sisi depan"
description: "Untuk kamu yang mengulas di Anki (bawaan Fushi adalah ulasan Fushi bawaan dengan penjadwalan yang sudah siap pakai). Tiga hal yang dilakukan sekali setelah Anki terhubung: ganti penjadwal ke FSRS (nonaktif secara bawaan; panduan awal punya langkah-langkahnya), hanya pakai «Again» dan «Good» saat mengulas, dan sisakan hanya kata beserta kalimatnya di sisi depan kartu, jangan pernah memasang audio. Fushi juga bisa mengurutkan ulang kartu baru Anki berdasarkan frekuensi (AnkiConnect) dan menggabungkan beberapa baris subtitle menjadi satu kartu."
category: "Ulasan & pembuatan kartu"
order: 59
date: 2026-11-30
lang: id
---

Secara bawaan Fushi memakai [ulasan Fushi](/faq/srs.id) bawaan, yang penjadwalannya memakai RWKV secara bawaan dengan FSRS-7 sebagai opsi, dan tidak butuh pengaturan tambahan; artikel ini untuk kamu yang memilih Anki. Setelah [menghubungkan Anki](/faq/anki.id) dan [membuat kartu pertama](/faq/first-card.id), ada beberapa hal di Anki sendiri yang layak diatur dengan benar sejak awal. Ini adalah pengaturan Anki, bukan Fushi.

## 1. Ganti algoritma ke FSRS

Anki menyertakan **FSRS**, salah satu algoritma pengulangan berjarak terbaik yang ada, tetapi **nonaktif secara bawaan**; sampai kamu mengaktifkannya, jadwalmu diatur oleh SM-2, algoritma dari tiga puluhan tahun lalu. FSRS memprediksi kapan kamu akan lupa dari riwayat ulasan nyatamu dan mencapai retensi yang sama dengan ulasan yang lebih sedikit.

Panduan awal Fushi punya langkah khusus untuk ini (**Pengaturan → Umum → Panduan memulai**, langkah «Siapkan Anki» setelah kamu memilih Anki di bawah «Cara mengulas»):

1. Di Anki desktop, klik ikon roda gigi di samping dek → **Opsi** (AnkiDroid 2.17+ / AnkiMobile: tekan lama dek → Opsi);
2. gulir ke blok **FSRS** di paling bawah dan aktifkan; berlaku untuk seluruh koleksi, cukup sekali;
3. klik **Optimalkan**, lalu simpan. Dengan ulasan kurang dari seribu kali, parameter bawaan sudah mengungguli SM-2; optimalkan lagi setelah kamu punya lebih banyak.

Setelah FSRS aktif, **jangan mengutak-atik jadwal**: kartu yang ditunda beberapa minggu adalah hasil hitungan algoritma; kalau kamu tidak percaya, jangan dipakai. Jika waktu «ulasan berikutnya» pada tombol memengaruhi jawabanmu, sembunyikan di pengaturan Anki.

## 2. Pakai hanya dua dari empat tombol

Ingat sisi belakang sambil melihat sisi depan, balik untuk memeriksa, lalu tekan:

| Ingatan | Tekan |
|---|---|
| Tidak ingat, atau ingat yang salah | **Again** (tombol 1) |
| Ingat, tetapi dengan susah payah | Hard (tombol 2) — jangan pernah ditekan kalau jawabanmu salah |
| Ingat dengan cukup mudah | **Good** (tombol 3), yang paling sering kamu pakai |
| Sangat hafal | Easy (tombol 4), jarang |

Ragu? Pakai saja **1 dan 3**. Salah menekan «Hard» atau «Easy» lebih merugikan daripada tidak memakainya. Ulasan Fushi punya empat tombol yang sama, dan di pengaturan deknya bisa diaktifkan «Sembunyikan tombol ‘Sulit’ dan ‘Mudah’».

## 3. Tanpa audio di sisi depan

Sisi depan berisi **kata** dan **kalimat** tempat kata itu berasal, tanpa audio. Itulah bawaan dek Lapis yang dibuat Fushi: kata di atas, kalimat di bawahnya sebagai petunjuk (jenis kartu dijelaskan di [templat Lapis](/faq/lapis-template.id)). Dengan audio di sisi depan, kamu melatih «bisakah aku mengingat arti dari bunyinya», bukan «bisakah aku mengingat cara baca dan artinya saat melihat katanya», padahal yang terjadi di subtitle dan buku adalah yang kedua. Audio ditaruh di sisi belakang; dengarkan setelah kartu dibalik.

## 4. Yang bisa dilakukan Fushi untukmu di sini

- **Urutkan ulang kartu baru berdasarkan frekuensi**: **Pengaturan → Pembuatan Kartu** punya «Urutkan ulang kartu baru berdasarkan frekuensi», yang mengurutkan kartu baru berdasarkan seberapa umum katanya memakai kamus frekuensimu (atau kolom FreqSort milik Lapis): kata umum lebih dulu, kata langka belakangan. Jalankan setelah sesi mining, dan pakai «Batalkan pengurutan ulang terakhir» jika ada yang salah; dengan «Posisikan ulang otomatis setelah mining» aktif, ia berjalan sendiri sekitar 30 detik setelah kartu terakhirmu. Di sisi Anki, keduanya butuh AnkiConnect (Anki desktop); dengan ulasan Fushi, cukup atur «Urutan kartu baru» dek menjadi «Menurut frekuensi».
- **Beberapa baris, satu kartu**: ketika satu kalimat dialog membentang di dua atau tiga baris subtitle, **pilih beberapa** di daftar subtitle sebelum mining; kalimat dan audio mencakup seluruh rentang. Pencarian kata juga menggabungkan baris yang berdekatan.
- **Berapa per hari**: lebih sedikit lebih baik. Sepuluhan kartu baru per hari sambil terus menonton lebih baik daripada seratus kartu dalam sehari lalu tidak membuka ulasan keesokan harinya. Kata mana yang layak dijadikan kartu: [kartu pertama](/faq/first-card.id).
- **Templat**: dek yang dibuat Fushi memakai Lapis; pemetaan kolom ada di **Pengaturan → Pembuatan Kartu**, dan jenis catatanmu sendiri juga bisa dipetakan.

## Situasi umum

- **Galat impor dek**: kemungkinan besar Anki versi usang dari situs pihak ketiga; pasang versi resmi dari [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Kartu masuk ke dek yang salah / kolom kosong**: periksa pemetaan dek dan kolom di **Pengaturan → Pembuatan Kartu**; mengganti jenis catatan berarti memetakan ulang.
- **Kartu yang dibuat di ponsel harus masuk ke Anki di komputer**: pakai «Kirim kartu ke perangkat berpasangan» dari [Fushi Interconnect](/faq/interconnect.id); untuk opsi lain (kartu tertunda, sinkronisasi tanpa Anki terpasang) lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id).
