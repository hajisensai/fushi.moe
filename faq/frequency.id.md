---
title: "Apa itu kamus frekuensi, dan bagaimana ia memberi tahu saya apakah sebuah kata layak dipelajari?"
description: "Kamus frekuensi menunjukkan seberapa umum sebuah kata di novel, anime, dan teks web. Pasang satu, dan popup pencarian Fushi akan menampilkan peringkat frekuensi, kartu hasil mining membawanya dalam sebuah kolom, dan kartu baru di ulasan Fushi (atau Anki) bisa keluar berdasarkan frekuensi, kata umum lebih dulu — entah Anda belajar bahasa Jepang dari anime atau dari flashcard, Anda mulai dari kata yang paling berguna."
category: "Pencarian & kamus"
order: 122
date: 2026-11-30
lang: id
---

Sumber daya yang paling langka dalam belajar bahasa adalah waktu. Satu seri anime atau light novel berisi ratusan hingga ribuan kata yang belum dikenal; menjadikan semuanya kartu akan menenggelamkan Anda dalam ulasan, sementara tidak membuat satu pun berarti Anda tidak pernah mengingatnya. **Kamus frekuensi** menjawab pertanyaan "mana yang lebih dulu": ia memberi tahu di peringkat berapa sebuah kata berada dalam kumpulan teks nyata yang besar — makin tinggi peringkatnya, makin umum kata itu dan makin layak dipelajari lebih dulu.

## Apa itu kamus frekuensi

Kamus frekuensi bukan kamus definisi. Ia tidak menjelaskan apa pun; ia hanya memberi setiap kata sebuah **peringkat** (atau jumlah kemunculan): ambil korpus besar — novel, subtitle anime, berita, artikel web, Wikipedia, dan sebagainya — hitung seberapa sering tiap kata muncul, lalu urutkan dari yang terbanyak ke tersedikit. する, ある, dan こと berada di puncak; kata-kata sastra yang jarang muncul berada ratusan ribu peringkat di bawahnya.

Bagi pelajar, peringkat dalam beberapa hal lebih berguna daripada definisi:

- **Kata di dekat puncak adalah kata yang akan terus Anda temui.** Beberapa ribu kata pertama mencakup sebagian besar teks sehari-hari; kuasai dengan kokoh, dan kepadatan kata asing turun dengan cepat.
- **Kata yang jauh di bawah bisa menunggu.** Kata dengan peringkat lewat 100.000 mungkin tidak muncul lagi selama setahun; membuat kartu untuknya hanya menambah beban ulasan.
- **Korpus berbeda memberi frekuensi berbeda.** Korpus novel, anime, dan berita masing-masing punya kecenderungan sendiri: jika Anda lebih banyak menonton anime, lihat frekuensi anime / subtitle; jika membaca light novel, lihat frekuensi novel. Membandingkan dua kamus frekuensi dari korpus berbeda lebih akurat daripada mengandalkan satu.

Fushi memakai kamus frekuensi **berformat Yomitan** (zip berisi catatan `freq` di `term_meta_bank`). Komunitas Yomitan memelihara banyak daftar frekuensi gratis yang dibuat dari novel, anime, Wikipedia, teks web, dan korpus lain. Impor seperti kamus lainnya — lihat [Bagaimana cara mengimpor kamus](/faq/dictionaries.id) — dan kamus itu akan muncul di grup "Frekuensi" pada **Pengaturan → Pencarian → Kamus**. [Paket rekomendasi](/faq/pack.id) sudah menyertakan kamus frekuensi.

## Membaca frekuensi di popup pencarian

Dengan kamus frekuensi terpasang, setiap entri di popup mendapat baris frekuensi:

- **Secara default hanya ada satu tag "avg"** diikuti angka. Itulah "**Gabungkan frekuensi kata**": Fushi menggabungkan peringkat dari kamus frekuensi Anda menjadi satu angka dengan **rata-rata harmonik**. Rata-rata harmonik condong ke angka yang lebih kecil — jika satu kamus menyatakan kata itu sangat umum, angka besar dari kamus lain tidak akan menarik nilai gabungan terlalu jauh.
- **Ketuk tag** untuk memperluasnya menjadi nilai masing-masing kamus frekuensi (tiap nilai diawali nama kamusnya); ketuk lagi untuk menutup.
- Jika tidak menginginkan nilai gabungan, matikan "**Gabungkan frekuensi kata**" (aktif secara default) di **Pengaturan → Pencarian → Konten entri** dan popup akan menampilkan nilai tiap kamus secara langsung.

Beberapa kamus frekuensi menampilkan lebih dari sekadar angka — sufiks, atau format khusus seperti tanda khusus untuk bacaan tertentu. Untuk nilai gabungan, Fushi hanya memakai digit di depan.

### Cara membaca angkanya

Angkanya adalah **peringkat**: makin kecil, makin umum. Gambaran kasarnya (bervariasi menurut korpus dan kamus):

| Peringkat | Kira-kira artinya |
|---|---|
| 1.000–2.000 teratas | Kata inti berfrekuensi tinggi yang hampir setiap hari Anda temui; pelajari begitu terlihat |
| 5.000–10.000 teratas | Kosakata kerja novel dan anime; buat kartu untuk ini lebih dulu |
| 10.000–30.000 | Frekuensi menengah, sering terkait genre tertentu; tidak masalah menunggu sampai Anda bertemu dua atau tiga kali |
| Di atas 30.000 | Frekuensi rendah, kata teknis, ejaan langka; cukup cari tanpa mempelajarinya kecuali Anda benar-benar mau |

Ini hanya kaidah praktis, bukan aturan baku. Kata berperingkat 40.000 yang muncul di setiap episode tontonan Anda adalah kata berfrekuensi tinggi bagi Anda — daftar frekuensi menggambarkan kasus rata-rata, dan input Anda sendiri yang punya keputusan akhir.

## Memakai frekuensi untuk memutuskan apakah sebuah kata dijadikan kartu

Rutinitas praktis:

1. Cari kata seperti biasa saat menonton dan membaca — **tidak setiap kata yang dicari menjadi kartu**.
2. Lirik angka avg di popup: jika peringkatnya tinggi dan Anda belum mengenalnya, ketuk tanda plus dan buat kartunya.
3. Biarkan dulu yang berperingkat rendah. Jika Anda terus menemuinya, buat kartunya saat itu — pengulangan di input Anda sendiri sudah menjadi bukti bahwa kata itu penting bagi Anda.
4. Untuk mengendalikan jumlah kartu baru per hari, lihat [Berapa kartu sehari yang sebaiknya saya buat?](/faq/cards-per-day.id)

Kartu kalimat lebih melekat daripada kartu kata tunggal karena Anda ingat "saya melihatnya di adegan ini"; tanda plus Fushi secara default membawa kalimat asli dan audionya — lihat [Bagaimana cara membuat kartu pertama saya?](/faq/first-card.id)

## Frekuensi pada kartu: dua placeholder

Saat membuat kartu dengan tanda plus, frekuensi menghasilkan dua nilai kolom:

| Placeholder | Isi |
|---|---|
| `{frequencies}` | Nilai tiap kamus frekuensi (HTML, cocok untuk sisi belakang kartu) |
| `{frequency-harmonic-rank}` | **Satu peringkat** setelah rata-rata harmonik; 9999999 jika tidak ada frekuensi yang ditemukan |

Dengan ulasan Fushi, tipe catatan default "Fushi Card" sudah dipetakan: kolom `Frequency` menerima `{frequencies}` dan `FrequencyRank` menerima `{frequency-harmonic-rank}`, tanpa pengaturan apa pun.

Jika Anda memakai Anki: di **dek Lapis** yang dibuat Fushi dengan satu ketukan, kolom `Frequency` dipetakan ke `{frequencies}` dan `FreqSort` ke `{frequency-harmonic-rank}`. `FreqSort` ada untuk pengurutan: angka polos yang bisa langsung dibaca fitur "Urutkan ulang kartu baru berdasarkan frekuensi" di bawah, tanpa mencari lagi. Bagaimanapun, dengan tipe catatan Anda sendiri, petakan kolom ke placeholder ini di **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**.

## Kartu baru berdasarkan frekuensi: kata umum lebih dulu

Setelah sesi mining, kartu baru keluar sesuai urutan penambahannya — kata langka yang Anda buat hari ini dari anime bisa keluar sebelum kata umum yang Anda buat besok dari sebuah buku. Fushi bisa mengantrekannya berdasarkan frekuensi.

Dengan **ulasan Fushi** caranya paling sederhana: atur "**Urutan kartu baru**" pada dek ulasan ke "**Menurut frekuensi**" dan kartu baru akan keluar menurut peringkat frekuensi yang tersimpan pada tiap kartu saat dibuat (FreqSort), kata umum lebih dulu, tanpa perlu mengurutkan manual; "Menurut posisi" memakai posisi yang ditulis oleh "Urutkan ulang kartu baru berdasarkan frekuensi" di bawah.

### Mengurutkan manual: "Urutkan ulang kartu baru berdasarkan frekuensi" (yang diandalkan pengguna Anki)

Anki sendiri hanya menampilkan kartu baru sesuai urutan penambahan, jadi dengan Anki inilah fitur yang dipakai. Cari "**Urutkan ulang kartu baru berdasarkan frekuensi**" di **Pengaturan → Pembuatan Kartu**:

1. Pilih sebuah dek (termasuk subdek; kartu di dek tersaring dilewati).
2. Pilih "**Sumber frekuensi**":
   - **Kamus frekuensi**: mencari kata tiap kartu di kamus frekuensi Anda. Anda bisa mencentang mana yang dipakai; kamus frekuensi yang disembunyikan tidak dimuat, jadi tampilkan dulu di pengelolaan kamus. Jika tidak ada yang dipilih, semua kamus yang dimuat dipakai.
   - **Kolom catatan**: membaca langsung kolom yang dipetakan ke `{frequency-harmonic-rank}` (FreqSort di Lapis) — tanpa pencarian kamus, opsi tercepat.
3. Dengan beberapa kamus, pilih cara "**Gabungkan beberapa kamus**": "Rata-rata harmonik" atau "Peringkat terendah" (peringkat terbaik di antara semuanya).
4. Untuk membalik urutan agar kata langka lebih dulu, centang "**Kata langka dulu**".
5. Tekan "**Pratinjau**" lebih dulu: ia menunjukkan berapa banyak kartu baru, berapa yang punya frekuensi, berapa yang tidak (tetap di akhir), dan berapa posisi yang akan berubah. Lalu tekan "**Terapkan**".

Beberapa aturan:

- **Hanya kartu baru yang disentuh; kartu ulasan tidak pernah.** Kartu yang tidak lagi baru saat pengurutan berjalan akan dilewati.
- **Kesalahan bisa dibatalkan**: "Batalkan pengurutan ulang terakhir" memulihkan posisi yang disimpan sebelum pengurutan ulang terakhir; kartu yang sudah Anda pelajari sejak itu tetap di tempatnya.
- **Urutan kartu baru dek harus berurutan (sequential)**: jika opsi dek mengumpulkan / mengurutkan kartu baru secara acak, posisi yang ditulis diabaikan. Atur urutan pengumpulan / pengurutan kartu baru menjadi berurutan di opsi dek Anki.
- Aktifkan "**Posisikan ulang otomatis setelah mining**" dan kartu baru dek akan diurutkan ulang menurut frekuensi sekitar 30 detik setelah kartu terakhir dibuat, jadi Anda tidak perlu menjalankannya manual.
- **Backend yang didukung**: AnkiConnect pada komputer yang terhubung ke Anki desktop (versi AnkiConnect harus menyediakan API native `scheduling.repositionNewCards`; versi lama menampilkan "Versi AnkiConnect ini tidak dapat memposisikan ulang kartu baru" — perbarui AnkiConnect), dan [ulasan Fushi](/faq/srs.id) jika itu target mining Anda. Tidak tersedia saat terhubung ke AnkiDroid / AnkiMobile; urutkan ulang di komputer setelah kartu tersinkron.

Pengaturan ulasan itu sendiri ada di [Apa itu ulasan Fushi?](/faq/srs.id); untuk Anki, pengaturan yang direkomendasikan (FSRS, cara memakai tombol) ada di [Apa yang perlu saya atur di Anki setelah terhubung?](/faq/anki-basics.id)

## Masalah umum

- **Tidak ada frekuensi di popup**: kamus frekuensi belum dipasang, atau disembunyikan; periksa grup "Frekuensi" di pengelolaan kamus.
- **Beberapa kata tidak punya frekuensi**: daftar tidak memuat kata itu, atau mencantumkan ejaan / bacaan yang berbeda dari yang Anda temukan (umum pada ejaan kana dan kanji varian). Kartu tanpa frekuensi dipindahkan ke akhir saat diurutkan ulang.
- **Angka avg jauh dari nilai salah satu kamus**: rata-rata harmonik condong ke peringkat yang lebih kecil (lebih umum); ketuk tag untuk melihat tiap kamus, atau matikan "Gabungkan frekuensi kata".
- **Urutan di Anki tidak berubah setelah pengurutan ulang**: periksa apakah opsi dek memakai urutan kartu baru acak.
- **"Hanya tersedia dengan AnkiConnect."**: Anda terhubung ke AnkiDroid / AnkiMobile; lakukan di komputer yang terhubung ke Anki desktop, atau dengan ulasan Fushi gunakan "Urutan kartu baru → Menurut frekuensi".
