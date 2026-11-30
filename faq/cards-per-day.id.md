---
title: "Berapa kartu baru per hari? Berapa lama sebaiknya mengulas? Bagaimana kalau ulasan menumpuk?"
description: "Saat membuat kartu sambil menonton anime, 5–20 kartu baru per hari dan 15–30 menit ulasan sudah cukup, dan retensi target 70–80% memangkas beban ulasan secara nyata. Kartu baru menentukan beban ulasan Anda dua-tiga minggu kemudian, dan terlalu banyak kartu baru adalah alasan utama orang berhenti mengulas; kalau ulasan sudah menumpuk, jeda dulu kartu baru dan bersihkan sedikit demi sedikit tiap hari. Berlaku untuk ulasan bawaan Fushi maupun Anki."
category: "Metode belajar"
order: 403
date: 2026-11-30
lang: id
---

Hampir semua orang yang baru mencoba spaced repetition ([ulasan Fushi](/faq/srs.id) atau Anki) membuat kesalahan yang sama: di hari yang penuh semangat, mereka menambah puluhan atau seratusan kartu baru, dua-tiga minggu kemudian setiap sesi dibuka dengan ratusan ulasan jatuh tempo, lalu suatu hari mereka berhenti membuka ulasan. Halaman ini membahas berapa kartu yang sebaiknya ditambah, berapa lama mengulas, dan cara pulih setelah ulasan menumpuk. Pengaturan penjadwalan ada di [Apa itu ulasan Fushi?](/faq/srs.id) dan [Apa yang membuat penjadwalan RWKV lebih baik?](/faq/rwkv.id) (untuk Anki, lihat [Bagaimana cara memakai Anki?](/faq/anki-basics.id)); halaman ini hanya soal volume.

## Berapa kartu baru per hari?

**Rekomendasinya 5–20 kartu baru per hari** — rentang yang sama dengan yang diberikan [panduan immersion](/id/immersion). Posisi Anda bergantung pada berapa banyak waktu ulasan yang bisa Anda sediakan secara konsisten setiap hari:

- Waktu terbatas atau baru mulai: 5–10.
- Sekitar setengah jam ulasan setiap hari: 10–20.
- Ingin lebih banyak: bertahanlah stabil satu-dua bulan, lihat di mana beban ulasan Anda menetap, lalu naikkan bertahap.

Di pengaturan dek ulasan Fushi, ini adalah "Kartu baru per hari" (di opsi dek Anki namanya New cards/day, default 20). Ini batas atas, bukan kuota yang harus dicapai: hari ini belajar hanya 5 kartu sama sekali tidak masalah.

Kenapa sebegitu menahan diri? Karena **jumlah kartu baru bukan menentukan beban hari ini, melainkan beban harian di minggu-minggu berikutnya.** Setelah Anda mempelajari sebuah kartu, kartu itu akan kembali beberapa kali dalam beberapa minggu ke depan dengan interval yang makin panjang. Setiap kartu ekstra yang Anda tambah hari ini berubah menjadi rentetan ulasan yang tersebar di minggu-minggu mendatang. Jadi beban ulasan selalu tertinggal dua-tiga minggu dari kartu baru; ketika Anda merasa "ulasan banyak sekali", kartu ekstra itu sudah lama masuk — itulah sebabnya terlalu banyak kartu baru menjadi alasan kebanyakan orang berhenti mengulas.

## Berapa lama mengulas setiap hari?

**15 sampai 30 menit sehari, dilakukan dengan rutin.** Ini lebih baik daripada sesi dua jam sesekali, karena spaced repetition bergantung pada mengulas di hari kartu jatuh tempo — melewatkan beberapa hari jauh lebih merugikan daripada mengerjakan sedikit lebih sedikit setiap hari.

Beberapa kebiasaan praktis:

- **Ulasan dulu, kartu baru belakangan.** Selesaikan yang jatuh tempo, tambah kartu baru hanya kalau tenaga Anda masih ada.
- **Di hari yang buruk, cukup lima menit.** Lima menit tetap dihitung. Berjalan pelan tidak apa-apa asal tidak jatuh dari gerobak — begitu kebiasaan putus, memulai lagi jauh lebih berat daripada yang Anda duga.
- **Jangan terlalu menimbang-nimbang saat mengulas.** Tombol "Lagi" dan "Bagus" sudah cukup; kalau tidak ingat kartunya, tekan Lagi daripada menatapnya setengah menit.
- **Perhatikan waktu per kartu.** Kalau sebuah kartu rutin memakan waktu lama, biasanya kartunya yang bermasalah (kalimat terlalu sulit, definisi terlalu panjang), bukan daya ingat Anda.

## Kendalikan beban dengan retensi target

Penjadwal punya pengaturan retensi: persentase kartu yang ingin Anda ingat saat kartu itu muncul. Makin tinggi nilainya, makin sering kartu kembali dan makin besar bebannya; kalau diturunkan sedikit, interval jadi lebih panjang dan ulasan lebih sedikit, dengan konsekuensi lebih banyak kartu yang tidak teringat saat muncul.

Panduan immersion menyarankan **mengaturnya ke 70–80%**. Alasannya: kalau Anda belajar sambil menonton, Anda mendapat input dalam jumlah besar di luar ulasan dan akan terus bertemu banyak kata ini di acara dan buku, jadi ulasan tidak perlu menahan setiap kartu di tingkat ingat yang sangat tinggi seorang diri. Serahkan bagian pekerjaan itu pada input dan ulasan jadi jauh lebih ringan. Setelah penjadwal yang memegang kendali, berhenti mengubah jadwal secara manual dan percayai interval yang dihitungnya.

**Ulasan Fushi** ([Apa itu ulasan Fushi?](/faq/srs.id)): "Retensi target" di pengaturan dek adalah parameter ini, dan RWKV default maupun FSRS-7 opsional menjadwalkan berdasarkan nilai itu; "Kartu baru per hari" ada di halaman yang sama. Dek FSRS-7 bisa mengaktifkan "Sesuaikan kartu baru dengan beban ulasan" agar kartu baru yang keluar lebih sedikit ketika banyak yang jatuh tempo; dek RWKV tidak menyesuaikan dengan beban dan selalu menampilkan batas kartu baru penuh, dan retensi target di atas tingkat lulus Anda yang sebenarnya akan membuat ulasan meledak — lihat [Apa yang membuat penjadwalan RWKV lebih baik?](/faq/rwkv.id).

**Kalau Anda lebih suka tetap memakai Anki**: kalau Anda masih memakai algoritma default lama Anki, hal pertama yang perlu dilakukan adalah beralih ke **FSRS** (langkah-langkahnya di [Bagaimana cara memakai Anki?](/faq/anki-basics.id)). FSRS memprediksi kapan Anda akan lupa berdasarkan riwayat ulasan Anda sendiri dan mencapai retensi yang sama dengan ulasan lebih sedikit; di Anki, pengaturan di atas bernama "desired retention".

## Fitur Fushi yang membantu mengendalikan volume

- **Kata umum lebih dulu**: di ulasan Fushi, atur "Urutan kartu baru" dek ke "Menurut frekuensi" dan kartu baru akan keluar menurut peringkat frekuensi yang tersimpan di tiap kartu saat dibuat, kata umum lebih dulu. Dengan begitu belasan kartu yang Anda pelajari setiap hari selalu kata-kata paling umum, dan yang langka bergeser ke belakang — mempelajarinya belakangan, atau tidak sama sekali, tidak banyak ruginya. Di Anki, "Urutkan ulang kartu baru berdasarkan frekuensi" di **Pengaturan → Pembuatan Kartu** menulis ulang urutan belajar kartu baru sebuah dek agar kata umum di depan; kartu ulasan tidak pernah disentuh. Sumber frekuensinya bisa kamus frekuensi yang Anda pasang atau bidang FreqSort dari Lapis; Anda bisa pratinjau lebih dulu dan memakai "Batalkan pengurutan ulang terakhir" bila perlu, dan dengan "Posisikan ulang otomatis setelah mining" aktif, Fushi mengurutkan ulang dek sekitar 30 detik setelah kartu terakhir yang Anda buat. Di sisi Anki, keduanya hanya bekerja dengan AnkiConnect (Anki desktop); selain itu, kalau opsi dek Anki memakai urutan kartu baru acak, pengurutan ulang tidak berpengaruh — atur urutan pengumpulan/pengurutan kartu baru menjadi berurutan.
- **Pembuatan kartu massal** (Anki): saat aktif, kartu disimpan di perangkat dulu dan dikirim ke Anki sekaligus nanti. Berguna untuk membuat kartu di ponsel sambil menonton dan mengurusnya setelah kembali ke komputer — juga untuk menghapus kartu yang dibuat karena dorongan sesaat sebelum terkirim.
- **Beberapa baris dalam satu kartu**: kalau satu dialog tersebar di beberapa subtitle, pilih beberapa sekaligus di daftar subtitle dan buat satu kartu saja, bukan beberapa kartu.
- **Buat lebih sedikit**: pengendalian volume yang paling efektif terjadi saat Anda membuat kartu. Buat kartu hanya dari kalimat yang tepat satu katanya belum Anda kenal, dan lewati kalimat yang sama sekali tidak Anda pahami — lihat [Apa itu sentence mining?](/faq/sentence-mining.id)

## Bagaimana kalau ulasan menumpuk?

Ratusan atau ribuan ulasan menumpuk? Jangan panik, dan jangan hapus dek untuk mulai dari nol. Tangani dengan urutan ini:

1. **Hentikan kartu baru dulu.** Atur batas kartu baru per hari dek ke 0 untuk sementara, atau berhenti membuat kartu di Fushi sejenak. Selama kartu baru terus datang, tumpukan hanya bertambah.
2. **Tetapkan jumlah ulasan harian** dan bersihkan selama beberapa hari hingga satu-dua minggu. Membersihkan ratusan kartu dalam sehari melelahkan dan mengundang jawaban asal-asalan; waktu ulasan normal Anda sudah cukup.
3. **Kerjakan kartu yang paling baru jatuh tempo lebih dulu.** Kartu yang sudah lama terlambat kemungkinan sudah terlupa, dan sehari-dua hari lagi tidak banyak bedanya; kartu yang baru jatuh tempo paling diuntungkan oleh ulasan tepat waktu. Dek RWKV di ulasan Fushi mengabaikan tanggal jatuh tempo dan sudah menampilkan kartu yang paling mungkin Anda lupakan lebih dulu, jadi langkah ini bisa dilewati.
4. **Tekan Lagi kalau tidak ingat.** Setelah penumpukan, banyak kartu tidak akan teringat — itu normal. Jangan tekan Bagus hanya supaya tidak melihatnya lagi. Penjadwal (RWKV, FSRS) menjadwalkan ulang berdasarkan jawaban Anda yang sebenarnya.
5. **Tangani kartu yang tidak berguna.** Kalau sebuah kartu terasa tidak layak lagi (terlalu langka, kalimat terlalu sulit, terbuat tanpa sengaja), tangguhkan atau hapus di ulasan Fushi (atau Anki) daripada menghabiskan waktu ulasan untuknya.
6. **Kembalikan kartu baru setelah tumpukan bersih**, mulai dari angka lebih rendah daripada sebelumnya — kalau tadinya 20, mulai dari 10 dan naikkan setelah semuanya stabil.

Tumpukan hampir selalu berasal dari terlalu banyak kartu baru atau jeda beberapa hari. Setelah bersih, kerjakan sedikit demi sedikit tiap hari, jangan mengisi penuh batasnya lagi.

## Pertanyaan umum

- **Apakah dek siap pakai dan kartu buatan sendiri dihitung terpisah?** Hitung bersamaan. Entah kartunya dari dek pemula seperti Kaishi atau dari membuat kartu saat menonton anime, jaga total kartu baru per hari di rentang 5–20. Di awal, dek siap pakai bisa mengambil sebagian besar slot; setelah kosakata dasar Anda terbentuk, berikan slot itu secara bertahap ke kartu buatan sendiri.
- **Bolehkah belajar lebih banyak di akhir pekan?** Tonton lebih banyak dan dapatkan lebih banyak input, tentu — tapi hindari menggandakan kartu baru sekaligus: semuanya akan kembali bersamaan dalam beberapa hari dua-tiga minggu kemudian.
- **Apakah wajar waktu ulasan terus bertambah?** Untuk sementara di awal, beban ulasan naik bersama kartu baru, lalu perlahan mendatar. Kalau terus naik melebihi yang sanggup Anda jalani, turunkan batas kartu baru.
