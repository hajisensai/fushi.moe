---
title: "Bagaimana popup pencarian Fushi bekerja? Ketuk untuk mencari, pencarian saat hover, pencarian di dalam popup, membuat kartu dengan tombol plus"
description: "Ketuk sebuah kata saat menonton anime, membaca light novel atau manga dan popup pencarian terbuka: beberapa kamus sesuai urutan Anda, kata kerja dan kata sifat dikembalikan ke bentuk kamus, kata di dalam definisi bisa diketuk untuk pencarian lanjutan, ikon speaker untuk audio kata, dan tombol plus yang membuat kartu ke Ulasan Fushi (atau Anki). Halaman ini membahas setiap tombol dan pengaturan."
category: "Pencarian & kamus"
order: 120
date: 2026-11-30
lang: id
---

Setiap pencarian di Fushi berakhir di tempat yang sama: **popup pencarian**. Pembaca, subtitle video, teks OCR manga, overlay galgame, halaman pencarian di layar utama, pencarian global di desktop, dan ekstensi peramban semuanya membuka popup yang sama — urutan kamus yang sama, tata letak yang sama, tombol plus yang sama untuk membuat kartu. Pelajari sekali dan Anda bisa memakainya di mana saja.

Jika Anda belum memasang kamus, baca dulu [Bagaimana cara mengimpor kamus](/faq/dictionaries.id) atau langsung pasang [paket rekomendasi](/faq/pack.id); popup kosong hampir selalu berarti belum ada kamus yang dimuat.

## Cara memicu pencarian: ketuk, hover, Shift

| Di mana | Caranya |
|---|---|
| Teks pembaca, subtitle video / anime, teks OCR manga, overlay dialog galgame | **Ketuk** kata |
| Desktop (Windows / macOS / Linux) dengan “Cari saat hover” aktif | **Diamkan** mouse di atas karakter — tanpa klik |
| Ekstensi peramban (halaman web apa pun) | **Tahan Shift** dan gerakkan mouse di atas kata; lihat [Bagaimana cara mencari kata di peramban](/faq/browser-lookup.id) |
| Halaman web di modul “Peramban” bawaan Fushi | **Ketuk** kata |
| Halaman pencarian di layar utama | Ketik atau tempel teks, lalu ketuk kata di dalamnya |

Yang Anda ketuk adalah sebuah **posisi**, bukan sebuah kata: Fushi mengambil sepotong teks mulai dari karakter yang Anda ketuk dan menyerahkannya ke mesin kamus untuk pencocokan terpanjang — entri terpanjang yang cocok muncul lebih dulu. Ketuk 食 pada 食べられなかった dan Anda mendapat 食べる; ketuk べ dan pencocokan dimulai dari べ. Mengetuk karakter pertama kata memberi hasil terbaik.

Pengaturan pemicu ada di **Pengaturan → Pencarian → Pemicu pencarian**:

- **Cari saat hover**: mencari otomatis saat mouse berada di atas karakter; tidak perlu klik atau menahan Shift. Memicu paling banyak satu lapisan popup. Hanya desktop. Nonaktif secara default.
- **Lanjutkan saat meninggalkan pencarian**: setelah pencarian hover di video, memindahkan penunjuk dari subtitle akan menutup popup dan melanjutkan pemutaran. Aktif secara default; hanya berlaku untuk pencarian yang dimulai dengan hover.
- **Pindai teks non-Jepang**: saat nonaktif, seleksi berhenti di karakter non-Jepang alih-alih menelan huruf Latin atau angka di sebelahnya. Aktif secara default. Biarkan aktif jika Anda belajar bahasa selain Jepang.
- **Jumlah maksimum kata kunci kamus dalam hasil**: berapa banyak kata kunci yang dicantumkan satu pencarian. Lebih rendah berarti popup lebih pendek; lebih tinggi menampilkan lebih banyak kandidat “mungkin juga kata ini”.

Selain itu, “Jeda saat Pencarian” di **Pengaturan → Pencarian → Pengucapan & umpan balik** (aktif secara default) menjeda video / buku audio saat Anda mencari dan melanjutkannya ketika popup ditutup.

## Isi popup: beberapa kamus, catatan infleksi, nada, frekuensi

Sebuah entri dibaca kira-kira dari atas ke bawah:

1. **Kata kunci dan bacaan**, dengan **speaker** (putar audio kata) dan **plus** (buat kartu) di sebelahnya.
2. **Tag deinfleksi**: Anda mengetuk 食べられなかった, entrinya 食べる, dan tag kecil di antaranya menunjukkan transformasi apa saja yang dilalui (potensial, negatif, lampau…). Tag yang punya penjelasan menampilkan pratinjau saat hover dan menyematkan catatan tata bahasa singkat saat diklik.
3. **Aksen nada (pitch accent)**: hanya jika kamus pitch terpasang — garis tinggi/rendah digambar di atas bacaan, diikuti angka seperti `[0]` atau `[2]`; lihat [Bagaimana cara menampilkan pitch accent bahasa Jepang](/faq/pitch-accent.id).
4. **Frekuensi**: hanya jika kamus frekuensi terpasang — peringkat kata dalam setiap daftar frekuensi; lihat [Apa itu kamus frekuensi](/faq/frequency.id).
5. **Definisi** dari setiap kamus istilah, satu kamus demi satu kamus menurut urutan yang Anda atur di pengelolaan kamus.

Dengan banyak kamus, popup menjadi panjang. Beberapa sakelar di **Pengaturan → Pencarian → Konten entri** dibuat persis untuk itu:

- **Ciutkan kamus** (aktif secara default): setiap kamus dimulai dalam keadaan diciutkan; ketuk judulnya untuk membuka. Dikombinasikan dengan “Perluas baris otomatis”, Anda bisa membiarkan satu-dua baris pertama terbuka dan sisanya diciutkan.
- **Kolom kamus maks. (isi otomatis)**: menata kotak kamus dalam beberapa kolom di layar lebar; layar sempit otomatis memakai lebih sedikit kolom.
- **Glosarium Ringkas**: menampilkan entri glosarium sebaris, dipisahkan dengan “ | ”, bukan satu per baris.
- **Tampilkan tag ekspresi**: menampilkan tag jenis kata / penggunaan pada kata kunci.

Urutan kamus, penyembunyian, dan penciutan per kamus ada di **Pengaturan → Pencarian → Kamus**; font dan warna ada di “Gaya kamus”, tempat setiap kamus bisa diberi gaya sendiri.

### Deinfleksi: mengapa kata yang berinfleksi tetap menemukan bentuk kamusnya

Kata kerja dan kata sifat bahasa Jepang berinfleksi banyak, sementara kamus hanya mencantumkan bentuk dasar. Mesin kamus Fushi membawa **aturan deinfleksi**: ia menelusuri teks yang Anda ketuk mundur langkah demi langkah (なかった → ない → batang sebelum negasi → bentuk dasar), mencari setiap kandidat, memasukkan yang cocok ke hasil, dan menampilkan jalurnya sebagai tag yang dijelaskan di atas.

Ini tidak hanya untuk bahasa Jepang. Fushi punya aturan deinfleksi untuk lebih dari selusin bahasa, termasuk Jepang, Inggris, Jerman, Prancis, Spanyol, Korea, Arab, dan Latin; bahasa Inggris juga menangani bentuk tak beraturan dan phrasal verb (gave up → give up). Bahasa tanpa aturan tetap bisa dicari — Anda hanya perlu mengenai bentuk dasarnya. Bahasa apa yang bisa Anda cari bergantung pada kamus yang Anda impor; lihat [Apakah hanya untuk bahasa Jepang?](/faq/languages.id).

## Mengetuk kata di dalam popup: pencarian rekursif (bersarang)

Ada kata lain di dalam definisi yang belum Anda ketahui? **Ketuk saja langsung di popup.** Fushi menumpuk popup baru di atas yang sekarang dan mencari kata baru itu; Anda bisa terus mengetuk di dalamnya dan menelusuri lapisan demi lapisan. Pengguna Yomitan menyebutnya pencarian rekursif.

- Saat popup anak terbuka, mengetuk di mana pun di popup induk (termasuk teks definisi) lebih dulu **menutup popup di atasnya** dan mengembalikan Anda ke lapisan itu; baru setelah itu mengetuk kata di popup induk melakukan pencarian baru. Ketukan nyasar di lapisan bawah tidak pernah membuang lapisan yang sedang Anda baca.
- Tautan rujukan silang yang ditaruh kamus MDX dalam definisi (“→ lihat …”) juga menjalankan ulang pencarian di dalam popup alih-alih membawanya pergi.
- Di layar pencarian mandiri seperti halaman pencarian layar utama atau pencarian clipboard, bilah atas popup juga punya tombol “Kembali” dan “Maju” untuk berpindah antar kata yang telah Anda cari.
- Pencarian global desktop (kartu pencarian di luar Fushi) juga mendukung penyarangan; lihat [Bisakah saya mencari kata di aplikasi apa pun di komputer?](/faq/global-lookup.id)

Satu-satunya pengecualian adalah “Cari saat hover”: hover memicu paling banyak satu lapisan popup, kalau tidak, menyapukan mouse di atas definisi akan memicu rantai popup. Untuk terus menelusuri, ketuk.

## Membuat kartu dengan plus: satu ketukan, satu kartu

**Plus** di sebelah entri adalah tombol pembuat kartu. Secara default kartu masuk ke [Ulasan Fushi](/faq/srs.id) bawaan, tanpa perlu Anki; jika Anda lebih suka tetap memakai Anki, atur **Tujuan mining** ke **Anki** di **Pengaturan → Pembuatan Kartu** dan hubungkan (lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)) — bilah atas popup pencarian juga bisa mengalihkannya sementara. Kartu otomatis membawa kata kunci, bacaan, definisi, audio kata, pitch accent, dan frekuensi, plus **kalimat** tempat Anda berada, tangkapan layar atau klip video, dan audio asli — mana yang masuk ke bidang mana ditentukan oleh **Pengaturan → Pembuatan Kartu → Pemetaan Bidang**. Tipe catatan “Fushi card” bawaan Ulasan Fushi dan dek Lapis yang dibuat Fushi untuk Anki tidak perlu dikonfigurasi.

Beberapa detail yang mudah terlewat:

- **Memakai definisi dari satu kamus tertentu sebagai definisi utama**: tekan lama judul kamus itu; judulnya menjadi tebal dengan warna aksen untuk menunjukkan terpilih. Buat kartu sekarang dan bidang definisi utama memakai kamus itu, bukan yang pertama.
- **Kata sudah dibuatkan kartu**: plus berubah menjadi ✓. Mengetuknya menawarkan pilihan: kartu yang sudah ada mana yang ditimpa, lihat / buka di Ulasan Fushi (buka di Anki jika Anda memakai Anki), tambah kartu duplikat baru, atau batal.
- **Kalimat salah / ingin satu lagi**: “**Mining lanjutan**” di popup membuka panel pembuatan kartu tempat Anda bisa memilih “Tambah sebelumnya”, “Tambah berikutnya”, atau “Edit kalimat” — dan memratinjau audio bila ada — lalu menekan “Konfirmasi”. Anda juga bisa memakai “Tambahkan kalimat ini ke kartu” untuk beberapa kalimat lebih dulu dan menjadikannya satu kartu.
- **Memakai Anki dan tidak sedang berjalan**: kartu tidak hilang; ia menunggu di antrean tertunda dan dikirim saat Anki bisa dijangkau berikutnya.

Panduan lengkap kartu pertama ada di [Bagaimana cara membuat kartu pertama saya?](/faq/first-card.id); ulasan dibahas di [Bisakah saya mengulas tanpa Anki?](/faq/srs.id); jika Anda memakai Anki, pengaturan yang direkomendasikan ada di [Apa yang harus saya atur di Anki setelah terhubung?](/faq/anki-basics.id).

## Keyboard, mouse, dan gamepad

- **Roda mouse** menggulir popup; **Alt + roda** melompat ke entri sebelumnya / berikutnya. Kecepatan gulir adalah “Kecepatan gulir popup” di Pengaturan → Pencarian.
- Grup pintasan “Popup kamus” (berlaku saat penunjuk berada di atas popup kamus) berisi “Putar audio kata”, “Buat kartu (tambang)”, “Entri kata sebelumnya”, dan “Entri kata berikutnya”; ubah tombolnya di **Pengaturan → Umum → Keyboard dan gamepad → Pintasan**.
- Di gamepad, D-pad atas/bawah berpindah antar entri secara default.
- Di ponsel Anda bisa menggeser popup untuk menutupnya; apakah geser menutup, sensitivitas geser, dan “Animasi penutupan popup” ada di Pengaturan → Pencarian → Jendela popup.

## Popup terlalu besar, terlalu kecil, atau menutupi teks

**Pengaturan → Pencarian → Jendela popup**:

- **Lebar maks popup / Tinggi maks popup**: ukuran popup; di desktop, menyeret sudut kanan bawah popup juga mengubah nilai ini. Novel, manga, dan video berbagi nilai ini.
- **Popup menempel di bawah**: alih-alih mengikuti kata, popup disematkan sebagai panel selebar layar di bagian bawah. Bisa diaktifkan per konteks (Dok di novel / Dok di manga / Dok di video / Dok di game) — bagus untuk membaca novel di ponsel dalam posisi potret.
- **Gulir popup seketika**: untuk layar e-ink; popup melompat sejauh jarak tetap tanpa animasi gulir.
- Pada novel vertikal, popup ditempatkan di kiri atau kanan kolom saat ini agar tidak menutupi kolom yang sedang Anda baca.

## Masalah umum

- **Mengetuk tidak melakukan apa-apa / popup kosong**: pastikan kamus sudah diimpor dan tidak disembunyikan; ketik kata umum di halaman pencarian layar utama — jika itu juga tidak menemukan apa pun, masalahnya ada di kamus.
- **Hasilnya selalu satu karakter**: kemungkinan Anda mengetuk bagian tengah atau akhir kata — ketuk karakter pertamanya; atau Anda tidak punya kamus untuk jenis kata itu.
- **Teks di popup terlalu kecil**: bilah atas popup punya tombol untuk memperbesar / memperkecil teks kamus, dan Pengaturan punya “Ukuran font kamus”.
- **Beberapa kamus mengulang konten yang sama**: pindahkan yang jarang Anda baca ke bawah dan ciutkan; lihat [Bagaimana cara mengimpor kamus](/faq/dictionaries.id).
