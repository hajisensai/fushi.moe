---
title: "Bagaimana cara menghubungkan ponsel dan PC dengan Fushi Interconnect dan memakai pustaka PC di ponsel?"
description: "Aktifkan \"Layanan host\" di PC, ketuk PC yang ditemukan di \"Pemasangan & perangkat\" pada ponsel (atau pindai kode QR pemasangan PC), klik Izinkan di PC — terpasang, dan tetap berfungsi saat Anda jauh dari rumah. Ponsel lalu bisa streaming anime, buku, dan manga milik PC, mencari kata dengan kamus dan pustaka pelafalan PC, mengirim kartu ke ulasan Fushi (atau Anki) di PC, dan progres tersinkron dua arah."
category: "Instalasi & pengaturan"
order: 55
date: 2026-11-30
lang: id
---

Fushi Interconnect adalah **koneksi langsung antar perangkat Anda sendiri** (lewat LAN di rumah, dan bisa menjangkau balik saat Anda di luar): satu perangkat bertindak sebagai **host** (membagikan pustakanya), perangkat lain terhubung ke sana sebagai **klien**. Pengaturan yang paling umum adalah PC sebagai host — anime, buku, manga, paket kamus 9,5 GB, dan pustaka ulasan semuanya ada di sana — dan ponsel sebagai klien: menonton di tempat tidur, mencari kata saat bepergian, kartu masuk ke ulasan Fushi di PC (atau Anki di PC jika Anda memakai Anki), progres dan statistik bergerak bersama.

Sebuah perangkat bisa menjadi host atau klien pada satu waktu, tidak keduanya. Interconnect dan pencadangan cloud (Google Drive / WebDAV…) adalah kanal terpisah dan bisa berjalan bersamaan.

## Sebelum mulai

- Untuk pemasangan pertama, sebaiknya ponsel dan PC berada di **Wi-Fi / LAN yang sama** (memasangkan lintas jaringan juga bisa, lihat "Tidak di LAN yang sama" di bawah).
- Keduanya menjalankan Fushi dengan versi mayor yang sama; versi lama akan mendapat pesan "Perangkat lainnya terlalu lama".
- Host biasanya komputer yang selalu menyala (Windows / macOS / Linux) atau [server Fushi](/faq/server.id); ponsel dan tablet (Android / iOS) terhubung sebagai klien.

## Langkah 1: aktifkan layanan host di PC

Di PC: **Pengaturan → Fushi Interconnect**

1. Aktifkan **Aktifkan interconnect**.
2. Buka **Layanan host** dan aktifkan **Aktifkan server sinkronisasi**. Port default-nya **38765**, dan perangkat yang menjadi host untuk pertama kali mengaktifkan **Enkripsi interconnect (HTTPS/TLS)** secara default — biarkan tetap aktif; fitur seperti "kirim kartu ke host" dan "sinkronkan konfigurasi layanan host" membutuhkannya.
3. Saat statusnya "Berjalan · port 38765", selesai. Windows menampilkan peringatan firewall saat pertama kali — izinkan di jaringan privat.

Host adalah pihak pasif: ia tidak pernah perlu menekan "sinkronkan"; kliennyalah yang menjalankan semuanya.

## Langkah 2: pasangkan ponsel

Di ponsel: **Pengaturan → Fushi Interconnect → Aktifkan interconnect → Pemasangan & perangkat**

- Daftar **Perangkat LAN** di bagian bawah menemukan PC di jaringan yang sama yang sedang menjadi host — **ketuk PC Anda**;
- "Permintaan pemasangan" muncul di PC, klik **Izinkan**;
- ponsel menampilkan "Terpasang, token terisi otomatis". Selesai.

PC kini muncul di "Peer yang ditambahkan" pada ponsel, dan ponsel muncul di "Perangkat berpasangan" pada PC. Pemasangan hanya sekali; setelah itu keduanya terhubung otomatis.

**Pemasangan lewat kode QR / tautan / NFC**: di layanan host PC tekan **Tampilkan kode QR pemasangan**, lalu di ponsel tekan **Pindai kode QR** — terpasang, tanpa klik Izinkan di PC dan tanpa mengetik alamat (kode berlaku 5 menit dan memasangkan satu perangkat). Perangkat yang tidak bisa memindai memakai "Salin tautan pemasangan" + "Tempel tautan pemasangan". Ponsel Android yang sudah terpasang juga bisa **Tulis tag NFC**; ponsel lain lalu menempelkan tag untuk memulai pemasangan (host tetap harus mengonfirmasi).

**PC tidak ada di daftar?** Biasanya router mengaktifkan AP isolation, atau firewall PC memblokir mDNS. Tambahkan alamat peer secara manual: cek IP LAN PC (Windows: `ipconfig`; macOS: Pengaturan Sistem → Wi-Fi → Detail) dan masukkan di ponsel

```
https://192.168.1.23:38765
```

Gunakan `https://` jika host mengaktifkan TLS, `http://` jika tidak (`IP:port` polos dianggap http) — jika salah, Fushi akan memberi tahu mana yang harus dipakai.

### Tidak di LAN yang sama (di luar rumah, Tailscale, jaringan publik…)

Setelah terpasang, ponsel otomatis mengetahui semua alamat PC (LAN, IPv6, adapter virtual seperti Tailscale, dan alamat publik apa pun yang Anda masukkan), mencoba semuanya sekaligus pada setiap koneksi dan memakai yang berhasil — tanpa beralih manual:

- jika PC punya alamat publik atau domain reverse proxy, masukkan di **Alamat publik / reverse proxy** pada layanan host dan perangkat yang sudah terpasang akan mengambilnya;
- jika kedua sisi tidak punya IP publik, aktifkan **Izinkan koneksi jarak jauh lewat terowongan P2P**: saat tidak ada rute langsung yang berfungsi, lalu lintas lewat terowongan P2P (memakai server relay dan discovery milik iroh; video bisa lebih lambat lewat relay; Anda juga bisa memasukkan relay yang dihosting sendiri).

Untuk pemasangan pertama lintas jaringan, cara termudah adalah kode QR pemasangan; Anda juga bisa memasukkan alamat yang bisa dijangkau ponsel (misalnya keduanya menjalankan [Tailscale](https://tailscale.com/)), yang menambah satu langkah — **PIN**: setelah PC mengklik "Izinkan", PIN 6 digit tertinggal di layarnya; ketik di ponsel. PIN tidak pernah melewati jaringan; fungsinya mencegah orang lain menyamar sebagai perangkat Anda.

Pada koneksi pertama, ponsel mengingat sidik jari sertifikat PC; jika sertifikat berubah kemudian (Fushi di PC diinstal ulang), Anda akan melihat "Sertifikat berubah" — jika itu karena Anda sendiri menginstal ulang, pilih "Hapus sidik jari tersimpan dan percayai lagi" lalu pasangkan ulang.

## Langkah 3: apa yang bisa dilakukan ponsel sekarang

Tidak ada lagi yang perlu diatur di ponsel; semuanya muncul di tempat yang tepat:

**Memakai apa yang ada di PC**

- Video, buku, dan manga masing-masing mendapat sumber **Fushi Interconnect** di daftar sumbernya — itulah pustaka PC: video di-streaming, buku terbuka, manga (termasuk mokuro yang sudah di-OCR oleh PC) bisa dibaca.
- Mau offline? **Unduh ke perangkat ini**.
- Pada koneksi lemah, aktifkan **Transkode video untuk peer** di pengaturan interconnect PC: PC meng-encode ulang ke bitrate lebih rendah secara real time saat ponsel memutar videonya (butuh ffmpeg, memakai CPU PC).
- **Tampilkan entri remote** di pengaturan Sinkronisasi (aktif secara default) menampilkan buku dan video yang dimiliki PC tetapi tidak ada di ponsel sebagai kartu placeholder dengan lencana awan, langsung di rak — ketuk untuk streaming atau mengunduh.

**Memakai kamus dan audio PC**

- **Cari Kata → Server kamus**: pilih PC yang terpasang, dan kata yang tidak ditemukan secara lokal di ponsel dicari di PC. Tanpa paket 9,5 GB di ponsel, semua kamus yang terpasang di PC tetap tersedia.
- **Kelola sumber audio → Fushi Interconnect**: pelafalan kata diambil dari pustaka pelafalan lokal PC.

**Kartu masuk ke PC**

- Aktifkan **Kirim kartu ke perangkat berpasangan** di bawah **Fushi Interconnect → Delegasikan ke perangkat berpasangan** pada ponsel (sakelar yang sama juga ada di pengaturan pembuatan kartu) dan atur "Simpan ke" ke [ulasan Fushi](/faq/srs.id) di PC (atau Anki di PC jika Anda memakai Anki): kartu yang Anda buat di ponsel melewati PC dan memakai dek serta pengaturan bidang PC. Tidak perlu AnkiDroid / AnkiMobile di ponsel; jika PC offline, kartu antre di ponsel.
- Mesin OCR manga juga bisa diserahkan ke **server Fushi Interconnect yang terpasang**, sehingga ponsel tidak mengunduh model sama sekali.

**Biarkan PC yang bekerja**

- Arahkan "Unduh di" / "Unduh di perangkat" pada sebuah unduhan ke PC dan anime, buku, dll. diunduh di sana; [unduhan AI](/faq/ai-download.id) juga bisa diserahkan ke PC.
- Galgame di PC bisa [di-streaming ke ponsel Android](/faq/galgame.id) untuk dimainkan dan dicari katanya.

**Progres dan statistik tersinkron otomatis**

- Posisi baca / tonton, waktu baca dan tonton, jumlah pencarian dan pembuatan kartu, kata dan kalimat favorit **digabung dua arah** ("Sinkronisasi otomatis" di halaman Fushi Interconnect yang melakukan penggabungan; "Bagikan statistik" dan "Bagikan favorit" di bawah "Bagikan dengan perangkat pasangan" aktif secara default).
- Sejak 3.4.0, manga yang dipecah per bab (jenis yang diunduh dari sumber online) menyinkronkan progres per bab, dan buku PDF tersinkron bersama progres bacanya; item sumber online dan buku yang di-streaming juga tersinkron antar perangkat.
- Jika Anda memakai ulasan Fushi, beranda ulasan menampilkan pohon dek dari perangkat yang terpasang; pustaka ulasan ikut tersinkron, dan setelah peningkatan protokol 4 setiap perangkat dan server harus berada di 3.4 agar sinkronisasi terus berjalan — lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id).
- **Pustaka musik** Anda juga bisa dibagikan ke perangkat lain lewat interconnect, sehingga perangkat lain bisa memutar lagu di host.

**Dari ponsel ke PC**

- **Unggah ke peer interconnect** punya empat sakelar — unggah berkas buku / manga / buku audio / video — **semuanya nonaktif secara default**: centang yang ingin Anda dorong dari ponsel ke PC; baris kamus, basis data audio lokal, dan font di grup yang sama diunggah atau diunduh secara manual.
- **Gunakan interconnect sebagai backend cadangan**: arahkan kanal pencadangan cloud ke PC, bukan ke drive cloud.

## PC juga bisa menjadi klien

Peran tidak tetap: desktop sebagai host, laptop sebagai klien, dan laptop streaming anime desktop serta memakai kamusnya dengan cara yang sama. Satu-satunya aturan adalah satu perangkat tidak bisa menjadi host sekaligus terhubung ke host lain — matikan layanan host sebelum berganti peran.

## Tidak punya PC yang selalu menyala? Pakai server headless

Di NAS / server rumah / VPS Anda bisa menjalankan [fushi_server](/faq/server.id): host Fushi tanpa GUI, dengan WebUI; ponsel dan PC semuanya terhubung ke sana sebagai klien. Pemasangannya sama (Pengaturan → Fushi Interconnect → Pemasangan & perangkat → tambahkan `<host>:38765` secara manual; PIN muncul di terminalnya dan di halaman "Pemasangan" WebUI), dan ia bisa mengambil alih OCR manga per volume penuh, transkripsi subtitle, unduhan dan langganan anime, unduhan novel / manga / buku audio dan unduhan AI, serta menjadi host pustaka buku audio.

## Situasi umum

- **Perangkat LAN terus bilang "Tidak ada perangkat ditemukan"**: pastikan Wi-Fi-nya sama dan layanan host PC benar-benar menunjukkan "Berjalan"; AP isolation / jaringan tamu memblokir penemuan — masukkan alamat secara manual.
- **Alamat manual tidak bisa terhubung**: apakah port 38765 diblokir firewall PC; apakah `https://` / `http://` sesuai dengan sakelar TLS host.
- **Anda mengubah sakelar TLS host**: perangkat yang sudah terpasang harus dipasangkan ulang (halaman host memberitahukannya).
- **Video remote gagal dimuat**: apakah peer online; PC yang tidur berarti host berhenti. Tidak bisa terhubung saat di luar? Periksa apakah host sudah memasukkan alamat publik atau mengaktifkan terowongan P2P.
- **Menghapus perangkat**: di host, **Layanan host → Perangkat berpasangan → Hapus**; di klien, hapus di "Peer yang ditambahkan".
- **"Pasangkan ulang"**: setiap perangkat di daftar peer punya tombol ini; jika token rusak, satu ketukan menjalankan pemasangan lagi.
