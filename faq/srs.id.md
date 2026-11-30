---
title: "Apa itu ulasan Fushi? Bisakah saya mengulas tanpa Anki?"
description: "Pengulangan berspasi bawaan Fushi (tab “Ulasan”) adalah cara mengulas bawaan yang direkomendasikan: deck, penjadwalan RWKV / FSRS-7, dan sinkronisasi antarperangkat. Kartu yang kamu buat langsung masuk ke ulasan tanpa perlu memasang Anki, dan kamu bisa mengimpor paket Anki .apkg / .colpkg serta file CSV / TSV / TXT. Tersedia di rilis stabil sejak 3.4.0; Anki tetap tersedia sebagai alternatif."
category: "Ulasan & pembuatan kartu"
order: 55.5
date: 2026-11-30
lang: id
---

Bisa. Fushi punya pengulangan berspasi sendiri, yaitu tab **Ulasan** di bilah navigasi: kartu yang kamu buat saat mencari kata langsung masuk ke deck-nya dan dijadwalkan dengan RWKV secara bawaan (kamu bisa mengganti deck ke FSRS-7 di pengaturannya). Tidak perlu memasang Anki dan tidak perlu pengaturan apa pun.

**Ulasan Fushi adalah pilihan bawaan yang direkomendasikan.** Anki tetap berfungsi, untuk yang sudah memakainya atau secara khusus ingin mengulas di AnkiDroid / AnkiMobile / Anki desktop — lihat “Jika kamu lebih suka tetap memakai Anki” di bagian akhir.

## Rilis mana yang memilikinya?

**Rilis stabil memilikinya sejak 3.4.0**, di kelima platform (termasuk iOS).

- **Pemasangan baru**: orientasi awal punya langkah “Cara mengulas”, dan **Ulasan Fushi** adalah pilihan pertama. Memilihnya akan menyalakan modul dan menjadikannya tujuan pembuatan kartu; hanya “Pakai Anki saja…” yang beralih ke Anki, lalu langkah berikutnya menghubungkan Anki dan memilih deck serta tipe catatan (lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)).
- **Pembaruan dari versi lama**: modul Ulasan awalnya mati; nyalakan “Ulasan” di **Pengaturan → Navigasi dan beranda → Modul fitur**.

## Apa yang berubah saat memperbarui dari 3.3 ke 3.4?

- **Peningkatan pustaka ulasan (protokol 4)**: pada peluncuran pertama, pustaka ulasanmu dikonversi sekali ke format baru; kartu, riwayat, dan pengaturan tetap dipertahankan. Begitu perangkat 3.4 mana pun menyinkronkan ke suatu lokasi sinkronisasi, versi yang lebih lama berhenti menyinkronkan di sana dan tidak bisa membuka pustaka yang sudah dikonversi — **perbarui semua perangkat dan server Fushi sekaligus**.
- **Gestur ulasan berubah**: geser ke bawah untuk membatalkan; di sisi jawaban, geser kiri berarti Baik dan geser kanan berarti Lagi; mengetuk tidak lagi membalik kartu. Pengaturan kustom tetap dipertahankan.
- **Batas harian kini menghitung ulasan secara bawaan**: deck yang sebelumnya menghitung kartu mendapat satu kali pemberitahuan, dan “Tetap hitung kartu” mempertahankan perilaku lama.
- **Perubahan model RWKV**: model bawaan kini sm98; deck RWKV mengunduh bobot baru dan memutar ulang riwayatmu sekali.

## Apa yang bisa dilakukannya?

- **Langsung siap pakai**: deck bawaan dan tipe catatan “Fushi Card” sudah tersedia, dan kalimat, tangkapan layar, serta audio dari pembuatan kartu masuk ke kartu seperti biasa.
- **Penjadwalan RWKV (bawaan)**: jaringan saraf memperkirakan dari seluruh riwayat ulasanmu seberapa baik kamu masih mengingat setiap kartu saat ini; model kecil diunduh saat pertama kali dipakai. **Algoritma penjadwalan** deck bisa diganti ke **FSRS-7**, yang mengoptimalkan parameternya dari riwayat ulasanmu sendiri. Jika tidak ingin empat tombol, nyalakan “Sembunyikan tombol ‘Sulit’ dan ‘Mudah’”.
- **Urutan tampilan dan batas harian**: **Urutan tampilan** deck dapat disesuaikan, mencampur ulasan dan kartu baru; **Satuan batas** untuk **Ulasan per hari** bisa berupa Ulasan, Kartu, atau Menit.
- **Kartu baru menurut frekuensi**: atur **Urutan kartu baru** deck ke “Menurut frekuensi” dan kata-kata umum muncul lebih dulu (memakai peringkat frekuensi yang disimpan di kartu saat dibuat).
- **“Buat dengan TTS” untuk kolom audio**: saat kartu belum punya audio, kamu bisa mensintesisnya sambil mengedit catatan.
- **Cari kata langsung di kartu ulasan**; kartu mengikuti sistem desain yang sedang kamu pakai.
- **Sinkronisasi antarperangkat**: deck dan progres ulasan ikut tersinkron, jadi kamu bisa mengulas di ponsel dan membuat kartu di komputer; jika kedua sisi mengubah kartu yang sama, halaman konflik memungkinkan kamu memilih. Beranda ulasan juga menampilkan pohon deck dari perangkat yang dipasangkan, dan [server Fushi](/faq/server.id) juga dapat menjalankan ulasan Fushi (ulasan jarak jauh, penjadwalan RWKV).
- **Statistik**: pusat statistik punya tab “Ulasan”, termasuk kalibrasi model dan grafik UM+.
- **Cadangan**: data ulasan **dicadangkan otomatis** setelah ada perubahan, dan kamu bisa “Pulihkan ke titik ini”. Cadangan tersimpan di perangkat, jadi simpan salinan yang penting di tempat lain.

## Ke mana kartu yang dibuat pergi?

**Pengaturan → Pembuatan Kartu → Tujuan mining** adalah pilihan salah satu: **Ulasan Fushi** (direkomendasikan) atau **Anki**. Sebuah kartu hanya masuk ke salah satunya; bilah atas jendela pencarian bisa mengganti seketika.

## Saya sudah punya banyak kartu di Anki, atau daftar kata

Pakai **Impor** di daftar deck pada tab Ulasan, lalu pilih `.apkg` yang diekspor dari Anki, atau seluruh koleksi `.colpkg`:

- pilih apakah akan mengimpor penjadwalan (riwayat ulasan, tanggal jatuh tempo) dan konfigurasi preset deck;
- Anki akan mengganti seluruh koleksinya dengan `.colpkg`; **Fushi justru menggabungkannya** dan tidak pernah menghapus atau mengganti kartu yang sudah kamu miliki;
- riwayat ulasan kartu yang sudah kamu hapus di Anki juga dipertahankan;
- daftar kata milikmu sendiri bisa diimpor dari **CSV / TSV / TXT**, dengan memetakan setiap kolom ke kolom catatan;
- sebaliknya, **Ekspor (.apkg)** membawa kartumu kembali ke Anki.

## Jika kamu lebih suka tetap memakai Anki

Bisa; Anki kini menjadi alternatif. Atur (atau biarkan) tujuan mining ke **Anki**, atau cukup jangan nyalakan modul Ulasan, dan semuanya berfungsi seperti sebelumnya. Kamu juga bisa mengimpor kartumu ke ulasan Fushi kapan saja, seperti di bagian sebelumnya. Lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id) dan [Bagaimana cara memakai Anki?](/faq/anki-basics.id).
