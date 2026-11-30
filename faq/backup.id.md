---
title: "Bagaimana cara mencadangkan Fushi? Bagaimana pindah ke ponsel atau komputer baru?"
description: "Fushi menyimpan buku, kamus, progres membaca, riwayat ulasan, dan statistik belajar Anda di perangkat Anda sendiri. Ada tiga cara mencadangkannya: mengekspor berkas cadangan .fushi.zip, sinkronisasi ke Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, atau memakai Fushi Interconnect agar data tetap di komputer atau server milik Anda sendiri. Halaman ini menjelaskan langkah demi langkah cara pindah ke perangkat baru."
category: "Pemecahan masalah"
order: 305
date: 2026-11-30
lang: id
---

Fushi tidak memerlukan akun, dan secara default semua data Anda tersimpan di perangkat Anda sendiri (lihat [Di mana data saya disimpan?](/faq/data.id)). Itu bagus untuk privasi, tetapi juga berarti jika ponsel Anda hilang atau komputer diinstal ulang dan Anda belum menyiapkan apa pun, rak buku, progres membaca, dan statistik belajar Anda ikut hilang. Lima menit untuk menyiapkan saluran cadangan sangat sepadan.

Semua tentang cadangan ada di **Pengaturan → Sinkronisasi & Cadangan** (subjudul "Cloud, LAN P2P & cadangan lokal"), ditambah **Pengaturan → Fushi Interconnect** yang terpisah. Bagian-bagian di bawah membahasnya berdasarkan tujuan.

## Tiga cara mencadangkan: mana yang dipakai

| Metode | Cocok untuk | Apa itu |
|---|---|---|
| **Berkas cadangan lokal** (Ekspor Cadangan) | Migrasi sekali jalan, salinan pengaman sesekali | Mengemas semuanya ke satu `fushi-backup-<tanggal>.fushi.zip` yang Anda simpan sendiri; tanpa jaringan |
| **Sinkronisasi cloud** (pilih backend penyimpanan di "Metode sinkronisasi") | Cadangan otomatis dan berkelanjutan | Pilih salah satu dari Google Drive, OneDrive, Dropbox, WebDAV, FTP, SFTP; kredensial tetap di perangkat |
| **Fushi Interconnect** | Anda punya komputer atau NAS yang selalu menyala di rumah | Data langsung ke komputer Anda atau ke [server Fushi](/faq/server.id), tidak pernah lewat drive cloud |

Ketiganya tidak bertentangan: Anda bisa membiarkan sinkronisasi cloud aktif sehari-hari dan tetap mengekspor berkas cadangan sebelum berganti perangkat, untuk berjaga-jaga.

## Metode 1: ekspor / impor berkas cadangan

### Ekspor

**Pengaturan → Sinkronisasi & Cadangan → Cadangan lokal → Ekspor Cadangan**.

Pertama muncul "Pilih yang akan diekspor", dengan setiap item bisa dicentang atau tidak:

- **Kamus** (kamus yang diimpor beserta berkasnya)
- **Buku** (EPUB dan konten yang diekstrak) — "Pilih buku" memungkinkan Anda mengemas sebagian saja
- **Audio buku audio** (audio buku audio dan penyelarasan)
- **Font kustom**
- **Video** (berkas video lokal) — juga dengan "Pilih video"
- **Database audio lokal** (database audio pelafalan lokal)
- **Game** (pustaka game, sumber metadata, dan sampul)
- **Musik** (daftar putar, sumber lirik yang dipilih manual, tautan MV, dan riwayat pemutaran)
- **Ulasan** (catatan [ulasan Fushi](/faq/srs.id), riwayat ulasan, serta gambar dan audio kartu)
- **Progres membaca**, **Statistik**, **Pengaturan**, **Profil**

Video, buku audio, dan database pelafalan lokal biasanya item terbesar. Jika Anda hanya ingin memindahkan catatan membaca, hilangkan centangnya dan cadangan jadi jauh lebih kecil; berkas besar bisa Anda salin sendiri dan diimpor kembali nanti.

Perhatikan catatan di dialog: **tidak mencentang Buku akan menghapus buku-buku itu sepenuhnya — konten dan catatannya ikut hilang**. Artinya, cadangan juga tidak akan membawa progres buku tersebut. Untuk mempertahankan progres, kemas juga bukunya.

Setelah ekspor selesai:

- **Android / iOS**: lembar berbagi sistem terbuka — simpan ke Berkas, drive cloud, atau kirim ke diri sendiri;
- **Windows / macOS**: dialog simpan terbuka; pilih tempat menyimpan `.zip`.

Jika berkas sumber beberapa kamus tidak lagi ditemukan di perangkat ini, Anda akan melihat "Diekspor, tetapi N kamus dilewati"; sisanya diekspor seperti biasa.

### Impor

Instal Fushi di perangkat baru ([halaman unduhan](/id/download)), lalu **Pengaturan → Sinkronisasi & Cadangan → Cadangan lokal → Impor Cadangan** dan pilih `.zip` tersebut. Fushi memeriksa dan menampilkan pratinjau cadangan terlebih dahulu, lalu bertanya:

- **Mode impor**:
  - **Gabung ke pustaka saat ini** — gunakan ini jika perangkat baru sudah punya buku; aplikasi akan memberi tahu "Penggabungan akan menambah N buku dan memperbarui N posisi membaca";
  - **Timpa seluruh pustaka** — mengganti semua data saat ini dengan cadangan; untuk instalasi baru. Pustaka, progres membaca, dan statistik sebelum penimpaan disimpan sebagai snapshot selama 30 hari lalu dihapus otomatis; jika penimpaan itu keliru, gunakan "Pulihkan dari snapshot" di bawah "Pulihkan pustaka" pada **Pengaturan → Penyimpanan** untuk mengembalikan buku dan progres yang ada di snapshot tetapi tidak ada di pustaka saat ini.
- **Cadangan ini berisi**: mencantumkan setiap item dalam cadangan; hilangkan centang pada satu item untuk melewatinya.
- **Impor pengaturan & profil**: aktif berarti pemulihan penuh (font, tampilan, dan profil berasal dari cadangan); nonaktif mempertahankan font / tampilan / profil perangkat ini dan hanya memulihkan buku serta data membaca.

Setelah Anda mengonfirmasi, aplikasi akan memulai ulang sendiri. Pengaturan sinkronisasi di perangkat ini (akun dan kredensial) dipertahankan — cadangan tidak menimpanya.

Pesan yang mungkin Anda lihat:

- **"Berkas cadangan tidak valid"**: berkas salah, atau unduhan tidak lengkap. Cadangan lama `*.hibiki.zip` dari masa Hibiki tetap bisa diimpor.
- **"Cadangan ini memerlukan versi aplikasi yang lebih baru"**: cadangan diekspor oleh Fushi yang lebih baru. Perbarui dulu Fushi di perangkat ini ke versi yang sama atau lebih baru.
- Saat impor, layar menampilkan "Memulihkan data Anda. Jangan tutup aplikasi." Cadangan besar bisa memakan waktu beberapa menit; jangan keluar di tengah jalan.

## Metode 2: sinkronisasi cloud (cadangan otomatis)

**Pengaturan → Sinkronisasi & Cadangan → Metode sinkronisasi**, aktifkan sinkronisasi cloud, lalu pilih salah satu di bawah "Backend penyimpanan":

- **Google Drive / OneDrive / Dropbox**: ketuk "Masuk" dan beri otorisasi di peramban. Di desktop, peramban default Anda terbuka; jika tidak, atau halaman menampilkan galat, gunakan "Salin tautan masuk" dan buka di peramban lain.
- **WebDAV / FTP / SFTP**: buka "Pengaturan server", isi alamat server, nama pengguna, dan kata sandi (SFTP juga menerima kunci privat), lalu ketuk "Uji koneksi". Drive cloud mana pun yang mendukung WebDAV, NAS seperti Synology, atau server Anda sendiri bisa dipakai.

Lalu lihat grup di bawahnya:

**Apa yang disinkronkan**

- **Sinkronkan Statistik**: waktu belajar, jumlah karakter, dan statistik lain ikut disinkronkan.
- **Sinkronkan pengaturan**: preferensi yang portabel ikut disinkronkan antarperangkat (path lokal, tata letak jendela, dan sejenisnya tetap di tempat).
- **Sinkronkan berkas buku**, **Unggah file manga**, **Unggah file video**, **Sinkronkan berkas buku audio**: mengunggah berkasnya itu sendiri. Jika nonaktif, cloud hanya menyimpan progres dan catatan, dan Anda mengimpor ulang buku sendiri di perangkat baru; aktifkan untuk menyimpan bukunya juga di cloud (ini memakan ruang dan bandwidth cloud).

**Kapan menyinkronkan**

- **Sinkronisasi otomatis**: jika aktif, Fushi mengirim secara otomatis saat aplikasi dibuka, masuk ke latar belakang, atau sebuah buku ditutup;
- **Sinkronkan sekarang**: menjalankan sinkronisasi dua arah penuh secara manual;
- **Bandingkan Data**: menampilkan "Lokal vs Jarak Jauh" berdampingan; untuk tiap buku Anda bisa memakai yang lokal, memakai yang jarak jauh, atau melewatinya — berguna saat dua perangkat berbeda soal progres.

**Transfer kamus & audio lokal**

Kamus, database pelafalan lokal, dan font berukuran besar, jadi **tidak disinkronkan otomatis**. Di grup ini ketuk "Transfer" lalu pilih "Unggah" (mengirim yang dimiliki perangkat ini tetapi tidak ada di jarak jauh) atau "Unduh" (mengambil yang ada di jarak jauh tetapi tidak ada di perangkat ini). Di perangkat baru, mengunduh kamus Anda di sini adalah hal pertama yang dilakukan — lebih baik daripada mengunduh ulang paket rekomendasi.

Beberapa catatan:

- Kredensial cloud hanya ada di perangkat, dan pemulihan cadangan tidak pernah menimpanya.
- Build yang Anda kompilasi dari kode sumber mungkin tidak memiliki kredensial masuk Google bawaan dan melaporkan "Kredensial Google sync tidak dikonfigurasi di build ini"; gunakan WebDAV atau backend lain.
- Jika drive cloud penuh, Anda akan melihat "Penyimpanan cloud penuh (kuota tercapai)"; matikan unggahan berkas manga / video / buku audio atau bersihkan drive.

## Metode 3: simpan di komputer sendiri dengan Fushi Interconnect

Jika Anda sudah memasangkan ponsel dan komputer mengikuti [panduan Interconnect](/faq/interconnect.id), Anda bisa melewati drive cloud sepenuhnya:

- **Sinkronisasi otomatis**: saat aplikasi dibuka, masuk ke latar belakang, dan secara berkala selama berjalan, progres membaca / menonton, statistik, favorit, dan koleksi digabung dua arah; "Bagikan statistik" dan "Bagikan favorit" di grup "Bagikan dengan perangkat pasangan" aktif secara default. Jika satu perangkat rusak, perangkat lainnya tetap memiliki catatan lengkap.
- **Unggah ke peer interconnect**: empat sakelar — unggah berkas buku / manga / buku audio / video — semuanya nonaktif secara default; centang yang ingin Anda salin dari ponsel ke komputer. Baris "Kamus", "Basis data audio lokal", dan "Font dan pengaturan font" dalam grup yang sama ditransfer secara manual: buka salah satunya lalu unggah atau unduh.
- **Pakai Interconnect sebagai backend cadangan**: ketuk "Atur sebagai backend cadangan" di pengaturan Interconnect, dan cadangan serta sinkronisasi yang tadinya ke drive cloud akan beralih ke komputer atau server yang dipasangkan.
- **Berkas konfigurasi**: "Unggah konfigurasi ke host" / "Unduh konfigurasi dari host" memindahkan seluruh profil (pengaturan pembaca, pencarian, dan pembuatan kartu) ke perangkat lain, di mana ia masuk sebagai profil baru tanpa menimpa yang sudah ada.

Tidak punya komputer yang selalu menyala? Jalankan [server Fushi](/faq/server.id) di NAS sebagai "mesin di rumah" itu.

## Pindah ke ponsel atau komputer baru: langkah yang disarankan

1. **Di perangkat lama**: jika Anda memakai sinkronisasi cloud atau Interconnect, jalankan "Sinkronkan sekarang" sekali, lalu "Ekspor Cadangan" untuk menyimpan sebuah berkas juga.
2. **Di perangkat baru**: instal Fushi. Jika Anda berencana membawa kamus dari perangkat lama, tunda dulu [paket rekomendasi](/faq/pack.id) sampai pemulihan selesai lalu lihat apa yang kurang.
3. Pulihkan dengan metode yang Anda pakai:
   - Berkas cadangan: **Impor Cadangan → Timpa seluruh pustaka** (jika perangkat baru belum punya data);
   - Sinkronisasi cloud: pilih backend penyimpanan yang sama, masuk ke akun yang sama, ketuk "Sinkronkan sekarang", lalu "Unduh" kamus dan database pelafalan Anda di bawah "Transfer kamus & audio lokal";
   - Interconnect: setelah dipasangkan, sumber Fushi Interconnect di rak buku / pustaka video menampilkan isi komputer, dan progres digabung otomatis.
4. Periksa ulasan dan pembuatan kartu: dengan [ulasan Fushi](/faq/srs.id) bawaan, pustaka ulasan adalah item "Ulasan" dalam cadangan dan juga disinkronkan antarperangkat lewat lokasi sinkronisasi atau interconnect; jika Anda memilih Anki, kartu Anda ada di Anki, bukan di cadangan Fushi — di perangkat baru hubungkan kembali Anki di **Pengaturan → Pembuatan Kartu** (lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)), dan pindahkan dek Anki dengan sinkronisasi Anki sendiri (AnkiWeb atau server sinkronisasi hosting sendiri).
5. Pengaturan penyedia AI bersifat lokal di setiap perangkat dan tidak termasuk dalam cadangan atau sinkronisasi; masukkan lagi di **Pengaturan → AI** pada perangkat baru.

### Datang dari pembaca lain

- **Hoshi Reader**: **Pengaturan → Sinkronisasi & Cadangan → Cadangan lokal → Impor pihak ketiga**, lalu pilih cadangan pustaka `.hoshi` yang diekspor dari Hoshi Reader; buku, posisi membaca, dan statistik diimpor, dan mengimpor cadangan yang sama dua kali tidak menghitung ganda.
- **Aplikasi Hibiki lama (Android)**: di Android grup ini memiliki "Impor dari Hibiki", yang mengimpor data yang diekspor aplikasi Hibiki lama.

## Pertanyaan umum

- **Di mana berkas cadangan disimpan?** Di tempat yang Anda pilih saat mengekspor; Fushi tidak menyimpan salinan untuk Anda. Jika paket sementara dari ekspor tertinggal, ia muncul sebagai "Arsip cadangan tersisa" di **Pengaturan → Penyimpanan**, tempat Anda bisa menghapusnya.
- **Bisakah folder data berada di drive lain?** Bisa — **Pengaturan → Penyimpanan** (lokasi data dan penggunaan disk). Jika drive yang menyimpan lokasi data sementara tidak terjangkau, Fushi menampilkan "Lokasi data tidak merespons"; Anda bisa mencoba lagi, atau "Mulai dengan lokasi default" — data asli Anda tidak diubah.
- **Dua perangkat menampilkan progres berbeda**: selesaikan dengan "Bandingkan Data", atau ketuk "Sinkronkan sekarang" di keduanya.
- **Apakah cadangan berfungsi lintas platform?** Ya. Cadangan yang diekspor di Android bisa diimpor di Windows / macOS / iOS, dan sebaliknya.
- **Curiga ada masalah database (statistik kacau, makin lambat)?** **Periksa basis data** di grup "Pemeliharaan basis data" pada **Pengaturan → Penyimpanan** memeriksa integritas, memperbaiki data buruk yang dikenal, dan memadatkan database; sebelumnya ia menulis cadangan penuh di samping database dan membatalkan jika ada langkah yang gagal. Disk penuh kini dilaporkan sebagai kurang ruang, bukan disangka database rusak.
- **Ruang disk menipis**: **Hapus semua cache** di halaman yang sama menghapus dalam satu ketukan cache yang bisa dibuat ulang atau diunduh lagi; tidak menyentuh buku, kamus, video, sampul, cadangan, pengaturan, atau data belajar.
- **Buku di pustaka menampilkan "berkas hilang"**: sejak 3.4.2, mengimpor ulang berkas asli (pemindaian sumber pustaka, impor manual, atau impor massal) mengisinya di tempat, dengan mempertahankan progres membaca, statistik, dan koleksi.
