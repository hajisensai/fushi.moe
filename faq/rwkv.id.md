---
title: "Apa yang membuat penjadwalan RWKV lebih baik? Mengapa kartu terus kembali dan ulasan menumpuk?"
description: "RWKV adalah penjadwal bawaan ulasan Fushi. Ia memprediksi ingatan jauh lebih baik daripada FSRS dan SM-2, dan tidak perlu pelatihan parameter. Kartu berputar seharian, tak ada ruang untuk kartu baru, ribuan ulasan muncul setelah berpindah: hampir selalu retensi target diatur terlalu tinggi (misalnya menyalin 90% bawaan Anki). Artikel ini menjelaskan sebabnya dan apa yang perlu diubah."
category: "Ulasan & pembuatan kartu"
order: 55.6
date: 2026-11-30
lang: id
---

Dek di [Ulasan Fushi](/faq/srs.id) dijadwalkan oleh **RWKV** secara bawaan. Artikel ini lebih dulu menjelaskan mengapa kami merekomendasikannya untuk semua orang, lalu menjawab pertanyaan yang paling sering muncul setelah berpindah.

## Mengapa RWKV, bukan FSRS atau SM-2?

**RWKV mengikuti otak Anda**: ia belajar dari seluruh riwayat ulasan Anda bagaimana Anda mengingat dan bagaimana Anda lupa, sedangkan FSRS dan SM-2 menghitung interval dari rumus yang ditulis sebelumnya.

Penjadwal hanya punya satu tugas: **menebak dengan benar apakah Anda masih ingat sebuah kartu saat ini**. Jika tebakannya bagus, kartu yang Anda perlukan tidak terlewat, dan kartu yang sudah Anda kuasai tidak dilatih ulang sia-sia. Tolok ukur publik [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) membandingkan algoritma pada riwayat ulasan sepuluh ribu pengguna Anki sungguhan. Pada tabel yang menyertakan ulasan di hari yang sama (total 519 juta ulasan):

| Algoritma | Log Loss (makin rendah makin baik) | AUC (makin tinggi makin baik) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (dioptimalkan dengan data Anda) | 0.3206 | 0.7475 |
| FSRS-7 (parameter bawaan) | 0.3399 | 0.7283 |
| FSRS-6 (dioptimalkan dengan data Anda; FSRS milik Anki, nonaktif secara bawaan dan diaktifkan jauh di dalam opsi dek) | 0.3842 | 0.6830 |
| SM-2 (yang dipakai Anki secara bawaan)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Tabel README srs-benchmark tidak mencantumkan SM-2. Baris ini dihitung dari hasil per pengguna di repositorinya (<code>result/SM2-short-secs.jsonl</code>), dibobot dengan jumlah ulasan. Metodenya sedikit berbeda dari baris di atas, tetapi selisihnya terlalu besar untuk mengubah kesimpulan.</p>

> Kecuali Anda mengaktifkan FSRS sendiri, Anki masih menjadwalkan dengan SM-2: rumus tetap berusia lebih dari 30 tahun yang sama sekali tidak belajar dari riwayat Anda.

**Bukan lawan sepadan.** Dari generasi ke-6 ke ke-7, FSRS naik 0,065 AUC; RWKV unggul 0,098 atas FSRS-7, satu setengah kali satu generasi FSRS penuh, dan keunggulan Log Loss-nya juga mendekati satu generasi penuh. FSRS terus menyetel parameter satu rumus dari generasi ke generasi; RWKV menempuh jalan yang sama sekali berbeda: alih-alih mencocokkan satu kurva lupa per kartu, jaringan saraf membaca langsung seluruh riwayat ulasan Anda.

Dari mana selisih itu berasal:

- **Ia membaca seluruh riwayat Anda, bukan hanya kartu ini.** FSRS menyimpan dua atau tiga angka per kartu (stabilitas, kesulitan) dan hanya melihat ulasan kartu itu sendiri. RWKV adalah jaringan saraf yang membaca berurutan setiap ulasan yang pernah Anda lakukan dan melacak kartu itu, kartu saudaranya dari catatan yang sama, dek, serta kondisi Anda secara keseluruhan akhir-akhir ini. Penurunan umum belakangan ini, dek yang secara umum sulit, kartu saudara dari kata yang sama yang baru saja Anda gagal: semuanya diperhitungkan.
- **Tanpa pelatihan, akurat sejak hari pertama.** FSRS butuh cukup banyak ulasan Anda sebelum bisa mengoptimalkan parameter, dan sampai saat itu ia berjalan dengan nilai bawaan. Bobot RWKV dilatih pada ribuan pengguna lain; pada tolok ukur di atas **ia tidak pernah melihat pengguna yang dipakai untuk mengujinya**, namun tetap lebih akurat daripada FSRS yang dioptimalkan dengan data pengguna-pengguna itu sendiri.
- **Ulasan di hari yang sama juga diprediksi dengan baik.** Keunggulan RWKV paling besar pada tabel dengan ulasan hari yang sama: kapan kartu yang gagal kembali dihitung dari perkiraan ingatannya, bukan dari langkah belajar yang tetap.
- **Ia menyesuaikan diri dengan kondisi Anda hari ini.** Setiap jawaban memperbaruinya, dan cara Anda menjawab kartu lain mengubah kapan sebuah kartu kembali; tanggal jatuh tempo tidak dikunci pada saat Anda menjawab.
- **Ia juga melihat berapa lama Anda menjawab.** “Baik” yang lambat dan ragu tidak sama dengan “Baik” yang instan baginya.

Bawaan Fushi adalah model yang lebih kecil dari keluarga yang sama, berukuran hemat memori untuk ponsel (penulisnya mengukur Log Loss sekitar 0,277 pada pengguna di luar data latih, setara dengan tabel; set ujinya berbeda sehingga angkanya tidak bisa dibandingkan langsung). Ia menghitung hasil identik bit demi bit di kelima platform, sehingga perangkat yang menyinkronkan riwayat ulasan yang sama membentuk antrean yang sama.

Biayanya, dinyatakan apa adanya:

- Kartu ulasan **tidak punya tanggal jatuh tempo tetap**; kapan muncul bergeser mengikuti kondisi keseluruhan Anda, jadi “berapa banyak besok” kurang jelas dibanding FSRS.
- **Retensi target berarti lain daripada di FSRS, dan menyalin pengaturan FSRS Anda dapat membuat ulasan meledak dalam waktu yang sangat singkat** — sebagian besar pertanyaan di bawah berasal dari sini.
- **Prediksi akurat tidak berarti lebih sedikit ulasan.** Tolok ukur hanya mengukur seberapa baik tiap algoritma menebak, sehingga RWKV tidak bisa menaikkan skornya dengan menjadwalkan ulasan tambahan. Ia juga tidak menjanjikan ulasan yang lebih sedikit daripada FSRS, dan tidak ada konversi seperti “RWKV 80% sama dengan FSRS 80%”.

## Bagaimana RWKV memutuskan kartu mana yang ditampilkan?

Pahami ini dan sisa halaman akan jelas:

1. Setiap kali menyusun antrean, RWKV menghitung untuk tiap kartu ulasan **peluang Anda menjawab benar saat ini** (ingatan).
2. Kartu yang ingatannya **sama dengan atau di bawah retensi target** ditampilkan, mulai dari yang terendah; sisanya tidak. **Ia mengabaikan tanggal jatuh tempo.**
3. Kartu yang sudah Anda jawab hari ini baru kembali setelah **5 jawaban lain di kelompok dek yang sama dan 30 detik** (bawaan “Pengulangan di hari yang sama”).
4. Secara bawaan **ulasan dulu, baru kartu baru**: kartu baru baru muncul setelah ulasan habis.
5. “Ulasan per hari” adalah titik berhenti hari ini, secara bawaan dihitung dalam jumlah jawaban.

Kuncinya ada pada poin 1: perkiraan ingatan RWKV **tidak mulai dari 100% lalu menurun**. Bahkan tepat setelah Anda menjawab benar, ia memperkirakan ingatan mendekati tingkat lulus nyata Anda pada kartu seperti ini.

## Selusin kartu yang sama terus kembali seharian dan saya tak pernah sampai ke kartu baru. Mengapa?

Hampir selalu karena **retensi target Anda lebih tinggi daripada tingkat lulus nyata Anda pada kartu-kartu itu**.

Yang perlu dilakukan:

1. **Atur retensi target ke 60–80%.** Manfaat 90% sebagian besar bersifat psikologis: Anda jarang bertemu kartu yang tak bisa diingat, jadi lebih kecil kemungkinan bertanya-tanya apakah ada yang salah dengan ingatan atau aplikasinya. Tetapi gagal mengingat dua sampai empat dari sepuluh kartu saat ulasan itu normal, dan memang seharusnya terjadi — itu tepat saat yang benar untuk mengulas. Jika Anda mengingat setiap kartu, Anda mengulas terlalu dini dan menghabiskan waktu lebih banyak daripada perlu.
2. **Atur “Kartu baru dan ulasan” ke “Campur” atau “Baru dulu”** (pengaturan dek) agar kartu baru tetap keluar pada hari ulasan menumpuk. Dek RWKV tidak memotong kartu baru karena beban ulasan; ia selalu menampilkan “Kartu baru per hari” secara penuh.
3. **Anggap “Ulasan per hari” sebagai titik berhenti hari ini**: berhenti saat mencapainya dan sisakan sisanya untuk besok.
4. Untuk kartu sesekali yang benar-benar tak bisa Anda ingat, **Tangguhkan** atau **Hapus**. Setiap dek punya beberapa kartu yang tak pernah menempel; itu normal dan dialami semua orang.

## Apakah karena saya hanya menekan “Baik” dan tidak pernah “Mudah”?

**Pada dasarnya tidak.** RWKV belajar dari kebiasaan tombol Anda sendiri: jika Anda hanya memakai “Lagi” dan “Baik”, ia membaca Anda lewat dua tombol itu. Itulah sebabnya Fushi menyediakan “Sembunyikan tombol ‘Sulit’ dan ‘Mudah’” — memakai dua tombol saja sepenuhnya baik-baik saja. Aturannya: **tekan “Baik” jika ingat, “Lagi” jika tidak**. Jangan menekan “Mudah” hanya supaya kartu hilang; itu membuatnya menaksir Anda terlalu tinggi. Demikian pula, **jangan memakai “Sulit” sebagai pengganti “Lagi”**: “Sulit” berarti Anda mengingatnya dengan susah payah. Jika Anda menekan “Sulit” padahal sebenarnya gagal mengingat kartu itu, model akan mengira Anda mengingatnya.

Alasan sebenarnya kartu terus kembali ada di bagian sebelumnya.

## Saya sering menekan “Lagi”. Apakah RWKV mengira saya buruk lalu menenggelamkan saya dalam ulasan?

Setengah benar. Selain tiap kartu, RWKV juga melacak seluruh dek dan performa keseluruhan Anda belakangan ini. Banyak “Lagi” dalam satu dek memberitahunya bahwa dek itu secara umum sulit, sehingga **ingatan kartu lain di dek itu juga diperkirakan lebih rendah**, lebih banyak kartu jatuh di bawah target, dan ulasan bertambah.

Ia tidak menghukum Anda; ia memperkirakan dengan jujur bahwa peluang Anda menjawab benar kartu-kartu ini sedang rendah. Tekan “Lagi” saat Anda gagal. Menekan “Baik” untuk mengurangi beban membuat perkiraannya salah, dan Anda akan melewatkan kartu justru saat perlu diulas. Soal beban kerjanya sendiri, lihat bagian sebelumnya.

## Dengan FSRS dua kali “Baik” menyelesaikan kartu untuk hari itu. Mengapa RWKV masih menampilkannya setelah empat atau lima kali?

Pada FSRS sebuah kartu selesai untuk hari itu karena **langkah belajar**: beberapa “Baik” membawanya melewati langkah-langkah, ia lulus dan dijadwalkan beberapa hari kemudian. Itu aturan tetap, tak terkait apakah Anda benar-benar menguasainya.

Saat lulus, kurva lupa FSRS mulai dari 100%: ia tidak mempertimbangkan apakah kartu itu sulit atau apakah Anda sudah benar-benar mempelajarinya. Beberapa hari kemudian Anda bisa saja gagal; hanya saja hari ini Anda tidak melihatnya.

RWKV tidak memakai langkah. Ia memperkirakan dengan jujur seberapa besar peluang Anda masih menjawab kartu itu dengan benar sebentar lagi. Selama perkiraan itu di bawah target, kartu dapat kembali di hari yang sama (setiap kali minimal berjarak 5 jawaban lain dan 30 detik). Masih melihatnya setelah empat atau lima “Baik” berarti, sejauh yang bisa ia nilai, Anda memang belum menguasainya.

Jadi akar masalahnya bukan algoritma, melainkan beberapa kartu itu: terlalu sulit, terlalu mirip kartu lain, atau kalimat contohnya lemah. Daripada berulang kali menurunkan retensi target, tangani kartunya — **Tangguhkan** atau **Hapus**, atau buat ulang dengan contoh yang lebih baik. Pertahankan retensi target di 60–80%.

Selain itu, untuk dek RWKV disarankan mengosongkan **Langkah belajar** dan **Langkah belajar ulang** dan membiarkan RWKV menentukan kapan kartu yang gagal kembali; dek yang membawa langkah dari preset Anki menampilkan peringatan di pengaturan.

## Saya baru beralih ke RWKV (atau baru membuka aplikasi hari ini) dan muncul ratusan atau ribuan ulasan. Apa yang terjadi?

RWKV **mengabaikan tanggal jatuh tempo lama**. Begitu Anda beralih, setiap kartu ulasan dengan ingatan di bawah target langsung memenuhi syarat — termasuk kartu yang oleh FSRS dijadwalkan beberapa hari atau minggu ke depan. Makin tinggi retensi target, makin banyak yang muncul sekaligus. Itulah sebabnya orang yang beralih pada 80% terkejut dengan jumlah ulasannya.

Yang perlu dilakukan:

- Turunkan dulu retensi target ke 60–80%; angkanya langsung turun.
- Pertahankan batas ulasan harian (bawaan 200 jawaban), dan berhenti setiap hari saat mencapainya. Timbunan habis dalam beberapa hari, dan kartu di depan selalu yang paling mungkin Anda lupakan.
- “Ulasan minimum per hari” (bawaan 40 untuk dek baru) menambah ulasan saat RWKV mengira Anda mengingat semuanya; ini tidak terkait dengan banjir mendadak.

## Jumlah jatuh tempo berubah setelah setiap jawaban, dan kadang malah naik. Mengapa?

Itu wajar. Jumlah jatuh tempo adalah **potret kondisi saat ini**: setelah setiap jawaban, RWKV memperkirakan ulang kemampuan mengingat kartu Anda yang lain berdasarkan hasil jawaban itu (“Perbarui antrean RWKV setiap N jawaban” di pengaturan dek bernilai bawaan 1, sehingga ia menghitung ulang di latar belakang setelah setiap jawaban dan perkiraan baru dipakai mulai kartu berikutnya). Jika Anda menjawab lebih baik dari perkiraan, sebagian kartu naik di atas target dan keluar dari antrean dengan sendirinya; jika lebih buruk, makin banyak kartu jatuh di bawah target dan masuk antrean.

Jadi 3.000 jatuh tempo tidak berarti Anda harus menjawab 3.000 kali untuk menghabiskannya: jumlahnya bisa turun jauh lebih cepat daripada satu per jawaban, atau malah naik. Lonjakan dari 1.000 ke 3.000 juga tidak berarti beban kerja sebenarnya Anda menjadi tiga kali lipat.

Anggap jumlah jatuh tempo sebagai panduan, bukan angka yang harus dihabiskan hari ini: berhentilah saat mencapai “Ulasan per hari” dan sisakan sisanya untuk besok. Mengulas lebih sedikit bisa berarti mengingat porsi kartu yang lebih kecil; bagaimana menyeimbangkan waktu ulasan dengan retensi adalah pilihan Anda.

## Saya ingat semuanya, jadi mengapa kartu masih muncul?

Periksa **Ulasan minimum per hari** di pengaturan dek: sampai Anda mengulas sebanyak itu hari ini, ia menambah dari kartu dengan ingatan terendah meskipun semua kartu berada di atas target. Dek baru bawaannya 40 (seperlima dari batas ulasan harian); atur ke 0 jika Anda tidak menginginkannya.

## Peluang ingat sebuah kartu sudah di bawah retensi target, tetapi kartunya tidak muncul. Apakah itu normal?

Biasanya normal. Periksa dulu kasus-kasus berikut:

- **Yang Anda lihat bukan peluang ingat versi RWKV.** “Retensi” di “Jelajahi” dihitung dari kurva lupa FSRS (status memori FSRS-7 yang terus diperbarui di latar belakang), bukan dari RWKV. Dek RWKV hanya mengantre berdasarkan perkiraan RWKV sendiri, dan keduanya bisa berbeda jauh: FSRS mungkin menyebut 60% sementara RWKV memperkirakan 85%. Angka RWKV ada di panel RWKV beranda, pada “Ingatan saat ini” dan “Di bawah target”.
- **Anda sudah menjawabnya hari ini.** “Pengulangan di hari yang sama” menahan kartu sampai ada 5 jawaban untuk kartu lain di dek yang memakai pengaturan yang sama dan sudah lewat 30 detik. Kalau tinggal menunggu waktu, kartu akan muncul sendiri; kalau jumlah jawaban belum cukup, jawab kartu lain dulu.
- **“Ulasan per hari” untuk hari ini sudah habis** (batas dek induk juga dihitung). Kartu yang memenuhi syarat keluar dari peluang ingat terendah, dan yang melewati batas menunggu besok.
- **Kartunya ditangguhkan atau dikubur** (“Tangguhkan” / “Kubur sampai besok”): kartu tidak muncul serendah apa pun peluang ingatnya.
- **Anda sedang mengulas dek lain.** Ulasan yang dimulai dari subdek hanya menampilkan kartu di subdek itu.

## “Di bawah target” di beranda tidak sama dengan jumlah jatuh tempo dek, dan dua perangkat berbeda satu dua kartu?

“Di bawah target” pada panel RWKV di beranda adalah **berapa banyak kartu yang di bawah target saat ini** — sebuah pengukuran. Jumlah jatuh tempo dek adalah **apa yang benar-benar diantrekan hari ini**: ditambah kartu yang ditambahkan oleh “Ulasan minimum per hari” dan dikurangi kartu yang baru Anda jawab dan sedang menunggu serta kartu yang dipotong batas harian. Kedua angka ini memang dirancang berbeda.

Ketika dua perangkat berbeda satu dua kartu, biasanya itu kartu yang tepat di garis target yang didorong melewatinya oleh selisih waktu yang kecil. Periksa juga bahwa kedua perangkat memakai **Ukuran model** yang sama di pengaturan dek.

## Apakah RWKV membaca isi kartu saya?

Tidak. Ia hanya membaca catatan ulasan Anda: tombol mana yang ditekan, berapa lama sejak ulasan sebelumnya, berapa lama Anda menjawab, apakah kartu sedang dalam pembelajaran atau ulasan, serta kartu, catatan, dek, dan preset mana yang memiliki setiap jawaban. Teks, gambar, dan audio pada kartu Anda tidak pernah diberikan kepadanya.

Ia juga tidak “dilatih” di perangkat Anda. Bobot modelnya sudah dilatih sebelumnya; Fushi hanya membaca riwayat ulasan Anda secara berurutan untuk memperbarui gambaran tentang ingatan Anda. Jadi tidak perlu menunggu ia mengumpulkan cukup data atau “mempelajari” Anda dulu.

## Apakah ulasan di satu dek memengaruhi dek lain?

Ya. RWKV membaca setiap ulasan di semua dek pada profil yang sama, dan ia tahu dari dek serta preset mana tiap ulasan berasal. Dengan begitu ia dapat memakai kondisi keseluruhan Anda (misalnya penurunan performa baru-baru ini di semua dek) sambil tetap membedakan dek yang sulit dari yang mudah. Itu juga sebabnya sering menekan “Lagi” menurunkan peluang ingat kartu lain di dek yang sama, seperti dijelaskan di atas.

Ini bagian dari alasan ia akurat, dan biasanya Anda tidak perlu memisahkan apa pun. Jika Anda benar-benar ingin dua kelompok kartu tidak saling memengaruhi sama sekali, letakkan di profil yang berbeda: setiap profil punya kartu, riwayat ulasan, dan status RWKV sendiri.

## Jika saya kembali ke FSRS-7 untuk sementara, apakah ada yang hilang?

Tidak. Dek RWKV terus memperbarui status ingatan FSRS-7 dan tanggal jatuh tempo tiap kartu di latar belakang, sehingga setelah **Algoritma penjadwalan** dek diubah ke FSRS-7, penjadwalan berjalan dari tanggal-tanggal itu. Riwayat ulasan Anda tersimpan utuh, dan jika Anda kembali ke RWKV, ia menghitung ulang dari seluruhnya.

## Pengaturan yang disarankan sekilas

| Pengaturan (pengaturan dek) | Rekomendasi | Mengapa |
|---|---|---|
| Retensi target | 60–80%; jangan pakai 90% bawaan Anki | Recall RWKV tidak mulai dari 100% lalu menurun; bahkan tepat setelah jawaban benar, nilainya berada di dekat tingkat lulus Anda yang sebenarnya. Jika target ditetapkan di atasnya, kartu yang baru dijawab tetap di bawah target, kelompok yang sama terus kembali, dan ulasan meledak. Lupa dua sampai empat dari sepuluh saat mengulas adalah ritme yang normal |
| Ulasan per hari | Bawaan 200 jawaban, 10 kali kartu baru per hari bawaan (20); jika Anda mengubah batas kartu baru, skalakan nilai ini dengan rasio yang sama | Jumlah jatuh tempo RWKV berubah saat Anda menjawab dan kartu terus turun di bawah target, sehingga tanpa batas Anda bisa terus tanpa berhenti. Batas adalah titik berhenti hari ini: kartu keluar dari recall terendah dulu; berhenti saat mencapainya dan sisakan sisanya untuk besok |
| Langkah belajar / Langkah belajar ulang | Biarkan kosong | Langkah adalah aturan tetap: jawab cukup kali, maka kartu lulus. Biasanya hanya dipakai penjadwal berbasis tanggal jatuh tempo seperti FSRS. RWKV memperkirakan sendiri kapan kartu yang salah harus muncul lagi; mengosongkan langkah menyerahkan waktu itu sepenuhnya kepadanya |
| Ulasan minimum per hari | Bawaan 40, seperlima dari batas ulasan harian. Sebelum Anda menyelesaikan sebanyak ini ulasan hari ini, ia menambah dari kartu dengan recall terendah meskipun semua kartu di atas target; atur `0` jika tidak ingin itu | RWKV hanya memperbarui perkiraannya dari jawaban baru. Misalnya, tepat setelah menuntaskan timbunan, ia mungkin hanya menampilkan sekitar satu dua lusin kartu per hari; jika Anda menjawab terlalu sedikit, ia tidak mendapat informasi baru, sehingga kartu berikutnya juga tidak muncul. Menjawab minimal 25–50 kartu dengan recall terendah setiap hari memberinya sampel baru, dan kartu yang perlu diulas mulai bermunculan |
