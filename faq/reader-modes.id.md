---
title: "Paginasi, gulir, atau visual novel (VN): apa beda mode baca Fushi, dan mana yang sebaiknya saya pakai?"
description: "Paginasi membalik halaman demi halaman seperti buku kertas dan cocok untuk light novel vertikal; gulir adalah satu lajur panjang yang menyambung, bagus untuk web novel dan membaca satu tangan di ponsel; mode visual novel menampilkan satu paragraf atau beberapa kalimat per layar dengan teks muncul seperti mesin ketik, ideal untuk membaca intensif dan buku audio. Ketiganya mendukung ketuk-untuk-cari dan pembuatan kartu, dan Anda bisa berpindah kapan saja tanpa kehilangan posisi baca."
category: "Buku"
order: 62
date: 2026-11-30
lang: id
---

Pembaca novel Fushi punya tiga cara menampilkan buku: **Paginasi**, **Gulir**, dan **Visual novel**. Ketiganya membaca EPUB yang sama dengan progres yang sama, dan pencarian kata serta pembuatan kartu bekerja identik; satu-satunya perbedaan adalah cara teks ditata di layar dan cara Anda maju. Artikel ini menjelaskan tampilan tiap mode, pengaturan khususnya, dan kapan sebaiknya dipakai.

## Tempat beralih

Dua pintu masuk mengubah pengaturan yang sama:

- Saat membaca, buka **Pengaturan Pembaca → Tata letak → Sering digunakan → Mode membaca**; tiga pilihannya adalah "Paginasi", "Gulir", dan "Visual novel";
- Di luar buku, **Pengaturan → Membaca → Mode & orientasi → Mode membaca**.

Ini adalah pengaturan pembaca global yang dipakai semua buku. Setelah beralih, bab saat ini ditata ulang dalam mode baru dan posisi baca Anda tetap di karakter yang sama — tidak melompat kembali ke awal bab. Arah tulisan (vertikal / horizontal) adalah opsi terpisah, dan ketiga mode bisa dikombinasikan dengan arah mana pun. "Ikuti tata letak buku" aktif secara default: jika buku menyatakan arah tulisan dan arah halamannya (metadata EPUB), itulah yang berlaku, dan pengaturan Anda hanya dipakai untuk hal yang tidak dinyatakan buku.

## Paginasi: membalik halaman demi halaman seperti buku kertas

Paginasi adalah mode default. Teks dipotong menjadi halaman yang pas dengan layar; setiap pembalikan mengganti seluruh layar, batas halaman tetap, dan Anda selalu tahu di mana sebuah halaman berakhir.

- **Cara membalik**: geser kiri / kanan (di desktop, menyeret mouse secara horizontal juga bisa), roda mouse, tombol panah, atau PageUp / PageDown; di Android Anda bisa mengaktifkan "Tombol volume untuk ganti halaman". Jika arahnya terasa terbalik, di **Pengaturan Pembaca → Pembalikan & gestur → Arah ganti halaman** ada "Balik arah geser untuk membalik halaman" dan "Balik arah ganti halaman kiri/kanan keyboard". Jika roda mouse membalik halaman terlalu cepat, naikkan "Interval ganti halaman roda mouse"; jika ponsel Anda membalik halaman tanpa sengaja, atur "Sensitivitas geser ganti halaman".
- **Tampilan halaman** (**Pengaturan Pembaca → Tata letak → Sering digunakan**): hanya untuk mode paginasi, dengan tiga pilihan: "Tunggal", "Dua halaman", dan "Otomatis". "Otomatis" menata dua halaman berdampingan seperti buku terbuka pada perangkat lipat yang dibuka atau jendela lanskap yang lebar; teks vertikal dua halaman memerlukan WebView yang cukup baru. Opsi ini tidak muncul di mode gulir dan visual novel.
- **Mode Bentangan**: untuk halaman ilustrasi. Saat aktif (atau "Otomatis"), dua ilustrasi satu halaman penuh yang berdampingan dan saling terkait ditampilkan berdampingan sebagai satu bentangan; "Arah Bentangan" bisa dari kanan ke kiri (buku Jepang) atau kiri ke kanan.

Terbaik untuk: light novel Jepang vertikal dan bunkobon. Paginasi paling dekat dengan ritme buku cetak dan memberi rasa "saya ada di halaman berapa" yang paling jelas.

## Gulir: satu lajur panjang yang menyambung

Mode gulir menata satu bab sebagai lajur menyambung tanpa halaman; dorong dengan jari dan teks mengalir lewat.

- **Teks horizontal digulir naik-turun; teks vertikal digulir ke samping** — gulir vertikal adalah lajur horizontal yang Anda dorong dari kanan ke kiri.
- Ada sedikit ruang kosong di akhir tiap bab agar beberapa baris terakhir bisa digulir ke posisi yang nyaman, bukan menempel di tepi layar; teruslah menggulir untuk masuk ke bab berikutnya. Agar tidak ada jeda antar bab, aktifkan "Bab tanpa jeda", yang menjaga bab sebelumnya dan berikutnya tetap termuat sehingga gulir melintasi batas bab tanpa memuat ulang.
- Saat Anda terus menggulir setelah mencari kata, popup menutup sendiri ("Tutup popup saat menggulir" di **Pengaturan Pembaca → Pencarian → Menutup popup**, berlaku untuk teks horizontal maupun vertikal), jadi Anda tidak perlu menutupnya setiap kali.

Terbaik untuk: web novel horizontal (terutama buku dengan bab panjang dan tanpa embel-embel yang Anda unduh lewat [plugin LNReader](/faq/novel-online.id)), membaca satu tangan di ponsel, dan siapa pun yang suka maju sedikit demi sedikit dengan touchpad atau roda mouse.

## Visual novel: satu blok per layar, muncul karakter demi karakter

Mode visual novel (VN) meniru kotak teks galgame: hanya sepotong kecil teks yang tampil di layar pada satu waktu, dan Anda lanjut ke layar berikutnya setelah selesai membaca. Perhatian Anda tetap pada beberapa kalimat di depan mata, sehingga cocok untuk membaca intensif, shadowing, atau mengikuti buku audio.

Mode ini punya sekumpulan pengaturan yang hanya muncul di sini, di **Pengaturan Pembaca → Tata letak → Pengaturan novel visual**:

- **Konten layar**: "Satu blok" (default, satu paragraf per layar) atau "Kalimat".
- **Kalimat per layar**: muncul saat Anda memilih "Kalimat"; 1–12, default 1 kalimat per layar.
- **Pertahankan dialog bersama**: saat membagi per kalimat, satu baris dialog utuh di dalam 「」 atau 『』 dihitung sebagai satu kalimat — meski berisi beberapa titik, tidak akan dipotong di tengah.
- **Kecepatan tampil teks**: teks tiap layar baru muncul karakter demi karakter seperti di game; default 45 karakter per detik, dan 0 berarti "Instan".
- **Ketukan kosong melanjutkan**: nonaktif secara default. Saat aktif, mengetuk tempat kosong akan maju ke layar berikutnya; jika bilah kontrol sedang tersembunyi saat itu, ketukan pertama memunculkannya kembali, dan hanya ketukan saat bilah tampil yang melanjutkan — jadi Anda tidak akan pernah kesulitan menjangkau menu. Saat opsi ini nonaktif, lanjutkan dengan menggeser, keyboard, atau gamepad.
- **Pertahankan kalimat yang diucapkan dalam satu layar** (di halaman "Buku audio"): bersama buku audio, mencegah satu kalimat narasi terpecah ke dua layar, sehingga Anda selalu melihat kalimat utuh yang sedang didengar.

Ketuk-untuk-cari dan tombol plus untuk membuat kartu bekerja di mode VN seperti di mode lain, dan furigana buku tampil seperti biasa.

Terbaik untuk: mengunyah teks kalimat demi kalimat, latihan shadowing dengan buku audio, dan pemain yang terbiasa dengan ritme galgame. Kurang bagus saat Anda ingin membaca sekilas dengan cepat atau bolak-balik ke teks sebelumnya — untuk kembali, melompat lewat **Navigasi → Daftar isi / Cari** lebih cepat.

## Jadi, yang mana?

| Situasi Anda | Disarankan |
|---|---|
| Light novel Jepang vertikal, ingin nuansa buku kertas | Paginasi |
| Tablet lanskap atau desktop layar penuh, layar sangat lebar | Paginasi + Tampilan halaman diatur ke "Dua halaman" atau "Otomatis" |
| Web novel horizontal dengan bab sangat panjang | Gulir |
| Membaca satu tangan di ponsel saat senggang | Gulir |
| Membaca intensif, mencari kata per kalimat, membuat kartu dari kalimat | Visual novel (Kalimat, 1–2 per layar) |
| Membaca sambil mendengarkan buku audio | Visual novel (dengan "Pertahankan kalimat yang diucapkan dalam satu layar") atau Paginasi |

Saat baru mulai membaca buku Jepang asli, mode VN paling tidak menakutkan: satu atau dua kalimat per layar, cari beberapa kata itu lalu lanjut, sehingga rasa kemajuan cepat terasa. Setelah membaca terasa lebih lancar, kembalilah ke paginasi atau gulir demi kecepatan. Berpindah bolak-balik tidak menghilangkan apa pun, jadi pilih yang cocok untuk Anda hari itu.

## Mode lirik untuk buku audio

Buku yang punya buku audio juga memiliki **Mode Lirik** (mode tersendiri sejak 3.4.0): seperti lirik di pemutar musik, teks ditata kalimat demi kalimat dan bergulir bersama narasi, menyorot baris saat ini, dengan ilustrasi ditampilkan sebagai kartu di sela-selanya; posisi baca dan statistik dihitung per kalimat. Ini bukan salah satu dari tiga mode di atas; Anda mengaktifkannya dari kontrol pemutaran buku audio (atau menetapkan pintasan "Alihkan mode lirik"), dan ia punya "Ukuran Font Lirik" sendiri di halaman **Mode Lirik** pada Pengaturan Pembaca. Lihat [Bagaimana cara memakai buku audio?](/faq/audiobook.id).

## Pengaturan dan artikel terkait

- Ukuran font, tinggi baris, font, teks vertikal / horizontal, furigana, dan lainnya: [Pengaturan tipografi pembaca](/faq/reader-typography.id).
- Dasar-dasar pembaca, ketuk-untuk-cari, dan pembuatan kartu: [Bagaimana cara membaca light novel EPUB di Fushi?](/faq/epub-reader.id).
- Mendengarkan sambil membaca dengan buku audio: [Bagaimana cara memakai buku audio?](/faq/audiobook.id).
