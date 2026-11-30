---
title: "Bagaimana cara memasang Fushi di Windows? Installer atau versi portabel?"
description: "Di Windows, unduh installer fushi-…-windows-setup.exe. Tidak butuh hak admin, dipasang untuk pengguna saat ini, sudah termasuk pembuatan kartu dari suara Galgame dan pencarian teks di desktop, dan memperbarui dirinya sendiri dari dalam aplikasi. Berikut langkah pemasangan, lokasi data Anda, apa yang harus dilakukan soal SmartScreen, dan apa yang terjadi pada versi portabel."
category: "Instalasi & pengaturan"
order: 41.1
date: 2026-11-30
lang: id
---

Hanya ada satu cara yang disarankan untuk memasang Fushi di Windows: di [halaman unduhan](/id/download), klik "Unduh" pada baris Windows, ambil `fushi-<versi>-windows-setup.exe`, lalu klik dua kali. Halaman unduhan menjelaskan baris itu sebagai "Termasuk pembuatan kartu dari suara Galgame dan pencarian teks di desktop" — penangkapan teks / suara Galgame hanya ada di Windows.

## Installer atau zip portabel?

**Sekarang hanya installer yang dirilis.** Dulu halaman unduhan punya baris "Windows (portabel)" untuk `-windows-x64.zip` yang cukup diekstrak lalu dijalankan (tanpa pintasan, tanpa asosiasi file, tanpa pembaruan otomatis). Baris itu sudah dihapus, dan versi terbaru di GitHub Releases hanya menyertakan `-windows-setup.exe`. Jadi tidak ada yang perlu dipilih: gunakan installer.

Installer-nya sudah ringan, dan menghindari hal-hal yang biasanya dikhawatirkan orang:

- **Tidak butuh hak admin.** Dipasang per pengguna (tanpa prompt UAC), secara default menaruh program di `%LOCALAPPDATA%\Fushi`, dan hanya menulis ke sisi registry milik pengguna saat ini.
- **Tidak mengambil alih pemutar default Anda.** Langkah "asosiasi file" punya dua kotak centang opsional: menambahkan Fushi ke daftar "Buka dengan" klik kanan untuk video mkv / mp4 dan lainnya, serta untuk file buku dan manga seperti epub / pdf / txt / cbz. Dalam kata-kata installer sendiri, "opsi ini tidak akan mengubah pemutar default Anda".
- **Pintasan desktop bersifat opsional.** "Buat pintasan desktop" dicentang secara default; hapus centangnya jika tidak mau. Pembaruan otomatis berikutnya tidak akan membuatnya lagi, dan tidak akan memindahkan ikon yang sudah Anda tempatkan.

Jika Anda meningkatkan dari Hibiki (nama Fushi sebelum diganti), cukup jalankan installer baru — ia memperbarui di tempat dan memigrasikan data Anda secara otomatis.

## Langkah pemasangan

1. Di [halaman unduhan](/id/download), pilih "Stabil" (disarankan untuk pemakaian sehari-hari) atau "Debug" (fitur terbaru masuk ke sini lebih dulu; lihat [Versi stabil, beta, dan debug](/faq/channels.id)), lalu klik "Unduh" pada baris Windows. Halaman mengambil file dalam potongan paralel dari beberapa sumber di dalam peramban Anda, lalu memeriksa SHA-256-nya; "SHA-256 terverifikasi" berarti file lengkap. Jika unduhan lambat atau gagal, lihat [Unduhan lambat atau tidak bisa dibuka](/faq/download.id).
2. Klik dua kali `setup.exe`. Wizard pemasangan mengikuti bahasa tampilan Windows Anda; halamannya berurutan: lokasi pemasangan → (hanya pemasangan baru) **lokasi penyimpanan data** → pintasan dan asosiasi file → pasang.
3. Biarkan "Jalankan Fushi" tercentang di halaman terakhir. Peluncuran pertama membuka wizard orientasi: pilih fitur Anda, pasang paket yang disarankan, pilih "Cara mengulas", dan Anda siap (defaultnya adalah **Ulasan Fushi**, tidak ada lagi yang perlu dipasang; untuk tetap memakai Anki, klik "Pakai Anki saja…" lalu hubungkan Anki, lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)). Lihat [Saya menutup wizard orientasi di tengah jalan. Bagaimana membukanya lagi?](/faq/onboarding.id)

## Ke mana program dipasang, dan ke mana data saya disimpan?

Keduanya hal yang berbeda, dan installer menanyakannya secara terpisah:

- **Lokasi pemasangan** menyimpan program itu sendiri, yang ukurannya kecil.
- **Lokasi penyimpanan data** menyimpan buku, manga, sampul, subtitle, kamus, dan basis data. Installer memperingatkan bahwa "data ini bisa jauh lebih besar daripada programnya — pilih lokasi dengan ruang yang lega". Defaultnya adalah folder `Fushi` di bawah Documents. Paket yang disarankan saja (kamus bahasa Jepang + pustaka audio pelafalan) sekitar 9,5 GB, jadi jika drive C: Anda sempit, pilih drive lain tepat di sini.

Halaman itu **hanya muncul pada pemasangan baru**. Peningkatan versi, pemasangan ulang, dan pembaruan otomatis di dalam aplikasi tidak akan bertanya lagi dan tidak menyentuh pustaka Anda yang ada. Untuk memindahkan data nanti, gunakan **Pengaturan → Penyimpanan → Lokasi penyimpanan data** — Fushi memigrasikannya dan menulis ulang path yang tersimpan di basis data. Jangan potong dan tempel foldernya secara manual. Soal apakah data Anda tetap di perangkat Anda, dibahas di [Di mana data saya disimpan? Apakah ada yang diunggah?](/faq/data.id)

Mencopot Fushi (dari "Pengaturan → Aplikasi" Windows) menghapus folder program. Lokasi penyimpanan data Anda tidak ada di dalamnya, jadi untuk menghapus semuanya Anda harus menghapus folder itu sendiri — periksa dulu bahwa Anda sudah punya cadangan yang diperlukan.

## "Windows melindungi PC Anda" (SmartScreen) — lalu bagaimana?

Installer dan file program Fushi untuk Windows ditandatangani kodenya oleh pipeline rilis. Namun SmartScreen tidak hanya melihat tanda tangan; ia juga melihat berapa banyak orang yang sudah mengunduh suatu file. Rilis yang baru saja keluar mulai dari nol unduhan, sehingga layar biru "Windows melindungi PC Anda" kadang masih bisa muncul. Itu tidak berarti ada yang salah dengan file tersebut:

1. Pastikan Anda mendapatkannya dari halaman unduhan fushi.moe atau [GitHub Releases](https://github.com/hajisensai/Fushi/releases), dan halaman unduhan menampilkan "SHA-256 terverifikasi".
2. Klik "Info lebih lanjut" pada prompt, lalu "Tetap jalankan".

Deteksi keliru oleh antivirus bekerja dengan cara yang sama: komponen penangkap Galgame (dipasang bersama program, di bawah `voice_hook` di folder pemasangan) menyuntikkan DLL ke proses game, dan perangkat lunak keamanan kadang menandai perilaku itu. Komponen ini hanya berjalan saat Anda memakai penangkapan Galgame; jika diblokir, tambahkan folder pemasangan Fushi ke daftar izin antivirus Anda.

## Persyaratan sistem dan jebakan umum

- **Windows 64-bit**: installer-nya x64; disarankan Windows 10 / 11. Pembaca, popup pencarian, dan layar serupa memakai komponen Edge WebView2 milik sistem, yang biasanya sudah ada di Windows 10 / 11.
- **Pembaruan otomatis**: Fushi memeriksa pembaruan sendiri. Di **Pengaturan → Sistem dan tentang → Pembaruan aplikasi** Anda bisa mengganti "Saluran Pembaruan", memilih "Sumber unduhan pilihan", dan "Periksa pembaruan" secara manual. Dengan "Pasang pembaruan otomatis" aktif, versi baru diunduh, dipasang secara senyap, dan Fushi dibuka kembali (komputer tidak dimulai ulang). Untuk memilih saluran, lihat [Versi stabil, beta, dan debug](/faq/channels.id).
- **"Komponen sedang digunakan" saat memperbarui**: jika ada game berjalan dengan penangkapan Galgame terpasang, pembaruan melaporkan bahwa komponen penangkap Galgame sedang digunakan — tutup game, lalu perbarui. Jika komponen pemutar `libmpv-2.dll` tertahan, tutup proses Fushi yang tersisa seperti yang tercantum; jika belum berhasil, mulai ulang Windows sekali lalu pasang lagi.
- **Data di jaringan atau drive lepasan**: Anda bisa menaruh lokasi penyimpanan data di drive eksternal, tetapi jika drive itu tidak tersambung saat startup, Fushi menampilkan "Lokasi data tidak merespons": setelah drive siap, "Coba lagi" kembali ke data Anda, atau "Mulai dengan lokasi default" memulai sesi ini saja di lokasi default; data di lokasi asal dibiarkan apa adanya. Gunakan hanya drive yang selalu tersambung.
- **Komputer baru**: di komputer lama, ekspor cadangan di **Pengaturan → Sinkronisasi & Cadangan**, pasang Fushi di komputer baru lalu impor; atau aktifkan cadangan cloud atau [cadangan interkoneksi](/faq/interconnect.id) agar Anda tidak perlu menyalin file secara manual.
- **Ponsel dan tablet**: untuk membaca pustaka yang sama di ponsel, jadikan PC Windows sebagai host dengan [Interkoneksi Fushi](/faq/interconnect.id) alih-alih mengimpor ulang semuanya di setiap perangkat.

Untuk platform lain, lihat [Bagaimana cara memasang Fushi di Android?](/faq/android-install.id) dan [Bagaimana cara memasang Fushi di macOS?](/faq/macos-install.id); untuk gambaran perbedaan antarplatform, lihat [Platform apa saja yang didukung?](/faq/platforms.id)
