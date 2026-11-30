---
title: "Bagaimana cara membaca web novel secara online di Fushi dengan plugin LNReader dan mengunduhnya sebagai EPUB ke rak buku?"
description: "Fushi mendukung plugin novel LNReader: tambahkan sendiri repositori plugin, pasang sumber novel, lalu cari dan baca web novel secara online dengan pencarian kata lewat ketukan dan pembuatan kartu; atau unduh sekumpulan bab sebagai EPUB lengkap dengan daftar isi dan ilustrasi untuk dibaca offline dari rak buku. Tersedia di Windows, macOS, Android, dan Linux; iOS tidak memiliki fitur ini."
category: "Buku"
order: 64
date: 2026-11-30
lang: id
---

Ingin berlatih membaca dengan web novel berbahasa Jepang tanpa menyalin halaman web secara manual? Fushi memiliki runtime bawaan untuk plugin [LNReader](https://github.com/LNReader/lnreader-plugins): setiap plugin sesuai dengan satu situs novel, dan setelah dipasang Anda bisa mencari, menelusuri daftar bab, dan membaca online langsung di dalam Fushi. Saat membaca, Anda **mengetuk kata untuk mencarinya dan mengetuk tanda plus untuk membuat kartu** seperti pada EPUB biasa, dan posisi baca serta statistik dicatat seperti biasa. Untuk membaca offline, unduh sekumpulan bab sebagai satu EPUB ke rak buku Anda.

## Pertama, periksa platform Anda

- **Windows, macOS, Android**: tersedia.
- **Linux**: tersedia; plugin berjalan di WPE WebKit (sudah disertakan dalam Flatpak; build tar.gz memakai WPE yang terpasang di sistem Anda, dan jika komponen itu tidak ada, halaman sumber novel akan memberi tahu apa yang kurang dan apa yang perlu dipasang).
- **iOS**: **tidak tersedia**. Sesuai aturan peninjauan App Store, versi iOS tidak menyertakan sumber online apa pun (tidak ada sumber manga, video, maupun novel); rak buku, membaca buku lokal, pencarian kata, dan pembuatan kartu tidak terpengaruh. Untuk membaca web novel di iOS, unduh sebagai EPUB di komputer lalu impor, atau baca dari komputer lewat [Fushi Interconnect](/faq/interconnect.id).

## Langkah 1: tambahkan repositori plugin (Fushi tidak menyertakannya)

Plugin LNReader adalah skrip pihak ketiga yang mengambil konten dari situs web; Fushi tidak memeliharanya. **Fushi tidak menyertakan repositori plugin novel apa pun**: daftarnya kosong saat pertama kali dibuka, dan Anda perlu menambahkan sendiri repositori yang Anda percayai.

1. Buka **Jelajah → Ekstensi** di bilah bawah dan pilih **Novel** sebagai jenis konten di bagian atas. Sub-tab “Ekstensi” pada Buku adalah halaman yang sama.
2. Ketuk **Repositori** di header, lalu **Tambah toko ekstensi**.
3. Tempel URL indeks repositori. Indeks repositori LNReader adalah file JSON (biasanya bernama `plugins.min.json`) yang disediakan oleh pembuat repositori; jika alamatnya salah atau isinya bukan indeks plugin LNReader, Anda akan mendapat pesan kesalahan dan tidak ada yang ditambahkan. Sebelum menambahkan, Fushi memperingatkan untuk “hanya menambahkan repositori yang Anda percayai” — plugin adalah skrip yang berjalan di perangkat Anda dan mengunjungi situs web atas nama Anda, jadi jangan menambahkan repositori dari sumber yang tidak dikenal.

Selanjutnya, ketuk **Segarkan toko** saat repositori memiliki pembaruan; jika alamatnya berubah, gunakan **Ubah alamat repositori**; jika sudah tidak diperlukan, pilih **Hapus toko ekstensi**.

Catatan untuk pengguna lama: versi sebelumnya menyertakan repositori resmi LNReader secara bawaan. Jika dulu Anda memasang plugin darinya, setelah pembaruan repositori itu tetap ada sebagai entri repositori biasa yang bisa Anda hapus seperti repositori yang Anda tambahkan sendiri; jika Anda tidak pernah memakainya, repositori itu tidak akan muncul lagi.

Jelajah tidak ada di bilah bawah? “Jelajah” adalah modul fitur yang bisa diaktifkan dan dinonaktifkan; aktifkan di **Pengaturan → Navigasi dan beranda → Modul fitur**. Sub-tab “Sumber” dan “Ekstensi” di halaman Buku tidak bergantung pada sakelar itu.

## Langkah 2: pasang sumber novel

Setelah repositori ditambahkan, daftar ekstensi menampilkan plugin yang disediakannya. Anda bisa memfilter berdasarkan **Bahasa** (pilih bahasa Jepang jika Anda belajar bahasa Jepang) dan mencari nama plugin.

- Ketuk **Instal** untuk satu plugin, atau **Instal massal** untuk beberapa sekaligus;
- Saat repositori memiliki versi yang lebih baru, ketuk **Perbarui**, atau **Perbarui semua**.

Plugin yang terpasang muncul di **Jelajah → Sumber** (pilih “Novel”) dan di sub-tab “Sumber” pada Buku. Sematkan yang sering Anda pakai dengan **Sematkan di atas**; jika sebuah plugin menyimpan data seperti token login dan Anda ingin menghapusnya, gunakan **Hapus data sumber** (plugin itu sendiri tetap terpasang).

## Langkah 3: cari dan baca online

Buka sebuah sumber:

- **Populer / Terbaru** untuk menelusuri peringkat situs, dan **Cari novel** di bagian atas menemukan karya berdasarkan kata kunci; jika plugin mendukungnya, ada juga **Filter** (genre, status, dan sebagainya).
- Mengetuk sebuah karya membuka halaman detailnya: sampul, penulis, status (Berlangsung, Selesai, Hiatus…), sinopsis, dan daftar lengkap **Bab**.

Ketuk **Baca online** untuk membukanya di pembaca Fushi. Saat pertama kali Anda membuka sebuah karya secara online, Fushi membuat bukunya di rak buku Anda lengkap dengan daftar isi dan sampul, dan hanya mengambil teks sebuah bab dari situs web ketika Anda sampai di bab itu, sehingga tidak perlu menunggu seluruh buku. Bab yang sudah dibaca disimpan dalam cache; jika Anda sedang offline dan membuka bab yang belum dimuat, Anda akan melihat “Bab ini belum dimuat” — buka ulang bab tersebut setelah kembali online.

Buku yang dibaca secara online hanyalah buku biasa di rak buku Anda: mode halaman / gulir / visual novel, teks vertikal dan horizontal, font, dan ukuran semuanya berfungsi (lihat [Mode baca mana yang sebaiknya saya pakai?](/faq/reader-modes.id) dan [Pengaturan tipografi](/faq/reader-typography.id)), dan pencarian kata, pembuatan kartu, serta statistik membaca persis sama dengan EPUB biasa — lihat [Bagaimana cara membaca light novel EPUB di Fushi?](/faq/epub-reader.id).

Untuk mengikuti sebuah karya dalam jangka panjang, ketuk **Tambah ke rak buku** di halaman detailnya; untuk karya yang sudah ada di rak buku, tombol utamanya berubah menjadi **Lanjutkan membaca**. Tidak mau lagi? Ketuk **Hapus dari rak buku** — ini juga menghapus bab yang tersimpan di cache dan progres membaca Anda.

## Langkah 4: unduh sekumpulan bab sebagai EPUB

Membaca online bergantung pada situs web. Untuk benar-benar offline atau membaca di perangkat lain, unduhlah:

1. Ketuk **Unduh** di halaman detail untuk membuka dialog **Unduh bab**;
2. Geser penggeser rentang untuk memilih bab pertama dan terakhir; dialog menampilkan “Bab X–Y (N) akan disimpan ke rak buku Anda sebagai satu EPUB”; untuk seluruh karya, ketuk **Semua bab**;
3. Ketuk **Unduh**; progres menunjukkan bab mana yang sedang diambil, lalu “Membuat EPUB…”; setelah selesai, Anda diberi tahu bahwa buku sudah ditambahkan ke rak buku.

Anda juga bisa mengetuk “Unduh dari bab ini” di samping sebuah bab dalam daftar untuk memulai rentang unduhan dari sana.

Hasilnya adalah EPUB standar: **setiap judul bab masuk ke daftar isi**, dan sampul serta ilustrasi di dalam bab ikut dikemas. Sejak itu, buku ini persis seperti buku yang Anda impor sendiri — tidak lagi bergantung pada situs web, dan Anda bahkan bisa memasangkannya dengan buku audio. Jika sebuah bab gagal di tengah unduhan, Anda diberi tahu bab yang mana, sehingga Anda bisa mengunduh ulang dari situ; membatalkan di tengah jalan tidak meninggalkan setengah buku.

## Situasi umum

- **Permintaan verifikasi situs**: situs web memakai pemeriksaan manusia seperti Cloudflare dan permintaan plugin diblokir. Ketuk tombol “Verifikasi situs” yang muncul dan selesaikan pemeriksaan di halaman yang terbuka; permintaan berikutnya membawa hasilnya secara otomatis. Fushi tidak pernah memunculkan halaman verifikasi di latar belakang — hanya saat Anda mengetuk tombolnya.
- **Situs memerlukan login**: ketuk **Masuk** di menu “⋯” daftar sumber atau menu halaman karya, lalu masuk di halaman yang terbuka; permintaan plugin berikutnya membawa login Anda secara otomatis. Di desktop, Anda juga bisa memakai “Impor dari browser” untuk membawa sesi dari browser sistem melalui ekstensi peramban Fushi.
- **Halaman Sumber menyatakan belum ada sumber novel**: belum ada plugin yang terpasang; pasang satu dulu di “Ekstensi”.
- **Daftar ekstensi kosong**: belum ada repositori yang ditambahkan — lihat langkah 1.
- **Tidak ditemukan apa pun / bab gagal dimuat**: biasanya situs web berubah dan plugin belum menyesuaikan; tunggu repositori memperbarui plugin lalu ketuk “Perbarui”. Anda juga bisa memakai “Buka di situs web” di menu halaman detail untuk memeriksa apakah situsnya sendiri berfungsi.
- **Hak cipta**: plugin hanya membantu Anda mengakses situs web; kontennya berasal dari situs sumber. Patuhi ketentuan penggunaan tiap situs, dan utamakan platform tempat penulis menerbitkan karyanya sendiri.

Manga dan video juga memiliki ekstensi sumber online serupa; untuk cara kerjanya, lihat [Apa itu ekstensi Mihon / Aniyomi?](/faq/mihon.id). Belum memasang Fushi? Pilih platform Anda di [halaman unduhan](/id/download).
