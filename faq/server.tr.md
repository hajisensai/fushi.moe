---
title: "Fushi sunucusu (fushi_server) nedir ve bir NAS'a ya da Linux sunucusuna nasıl kurulur?"
description: "fushi_server, grafik arayüzü olmayan ve bir web yönetim arayüzüne (WebUI) sahip bir Fushi ana bilgisayarıdır; NAS, ev sunucusu veya VPS için tasarlanmıştır. Telefonunuz ve bilgisayarınız Fushi Interconnect ile eşleştirildikten sonra animelerini, kitaplarını ve mangalarını akıtabilir, sözlüklerinde sözcük arayabilir; manga OCR'ı, altyazı tanıma (ASR), anime indirmeleri ve Fushi tekrarını ona devredebilir. Resmî bir Docker imajı vardır; Linux kurulumu ve systemd adımları da dahildir."
category: "Kurulum ve ayarlar"
order: 56
date: 2026-11-30
lang: tr
---

[Fushi Interconnect](/faq/interconnect.tr) genellikle "bilgisayar ana bilgisayar, telefon istemci" şeklinde kullanılır. Sorun, bilgisayarın açık kalması gerekmesidir: dışarıdasınız, evdeki bilgisayarda duran animeyi izlemek istiyorsunuz ve bilgisayar uyku moduna geçmiş. **fushi_server** tam da bunun için yapıldı — NAS, ev sunucusu veya VPS üzerinde çalışan ve günün 24 saati çevrimiçi kalan, grafik arayüzü olmayan bir Fushi ana bilgisayar sürecidir.

Masaüstü Fushi'nin ana bilgisayar olarak çalışırken kullandığı **aynı** bağlantı ana bilgisayarı kodunu çalıştırır; bu yüzden telefonunuzdaki veya bilgisayarınızdaki Fushi'nin ek bir ayara ihtiyacı yoktur: bir kez eşleştirirsiniz ve kaynak listelerinizde ana bilgisayar hizmeti açık bir bilgisayar gibi görünür.

## Neler yapabilir

| Özellik | Açıklama |
|---|---|
| **Medya kütüphanesi ana bilgisayarı** | Sunucudaki video, kitap, manga ve sesli kitap klasörlerini tarar; istemciler göz atar, akış yapar ve ilerlemeyi eşitler. Sözlük paketlerini de tutabilir |
| **Tüm cilt manga OCR'ı** | İstemci bir manga cildini ona verir; sunucu algılama + tanıma işlemini yapar ve mokuro sonuçlarını geri gönderir, böylece telefon hiçbir model indirmez |
| **Altyazı tanıma (ASR)** | Bir ses parçasını veya sunucudaki bir videoyu SRT altyazılarına (sözcük başına zamanlamalarla) dönüştürür; bkz. [konuşmadan altyazıya](/faq/asr-subtitles.tr) |
| **Sunucuda indirmeler** | Yerleşik BitTorrent motoru (veya harici bir qBittorrent); anime, roman, manga ve sesli kitaplar sunucuya iner ve otomatik olarak kütüphaneye eklenir |
| **İçerik abonelikleri** | Yayındaki dizilerin abonelikleri sunucuda durur ve sunucu tarafından denetlenir (kendi eklediğiniz BT siteleri / Torznab üzerinden — Fushi'de yerleşik BT sitesi yoktur), böylece telefonunuz kapalıyken bile yeni bölümler gelmeye devam eder |
| **Ekran OCR'ı** | İstemci ona bir ekran görüntüsü gönderir ve tanınan metni satır satır geri alır |
| **Uzaktan sözcük arama** | Sözlük motoru pakete dahilse, istemcinin yerelde bulamadığı sözcükler sunucuda aranabilir |
| **Fushi tekrarı** | Eşleştirilmiş cihazlarınız için Fushi tekrar koleksiyonunu tutar: telefonlar "uzaktan tekrar"ı kullanabilir ve RWKV desteleri de sunucuda RWKV ile zamanlanır. İsteğe bağlı, AnkiConnect uyumlu bir uç nokta Yomitan ve benzerlerinin tekrar kütüphanesine kart eklemesine izin verir (varsayılan olarak kapalı). Hangi profillerin sunulacağını WebUI tekrar sayfasından seçin |
| **Anki'ye teslim** | Anki olmayan bir telefonda oluşturulan kartlar sunucu tarafından Anki'ye yazılabilir ve bir Anki eşitleme sunucusuyla eşitlenebilir (dahil edilen Anki eşitleme bileşeni gerekir) |
| **WebUI** | 3.4.0'dan beri M3E ile yeniden yapıldı. Tarayıcıda: durum, eşleştirme PIN'i, kütüphane klasörleri, yüklemeler, işler ve indirmeler, modeller, ayarlar, günlükler |

**Yapmadığı** şeyler: oyun kütüphanesi ve oyun akışı yoktur; sözcük telaffuzu oynatma yoktur (yerel ses veritabanları orada yalnızca diğer cihazların alması için saklanır); keşif arayüzü yoktur — abonelikler bir istemcinin keşif sayfasından veya WebUI'de arama terimiyle oluşturulur; ve henüz müzik kütüphanesi yoktur (`music` diye bir `kind` yoktur).

## İndirmeler ve gereksinimler

Sürüm paketleri ayrı GitHub deposu [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) içindedir:

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Sürüm numarası Fushi uygulamasıyla aynıdır ve üç kanal da uygulamayla birlikte otomatik olarak yayımlanır: kararlı sürümler Latest olarak işaretlenir, betalar ön sürümdür ve hata ayıklama derlemeleri yuvarlanan `debug-rolling` sürümüdür. **3.4'e geçerken sunucuyu uygulamayla birlikte güncelleyin** — tekrar kütüphanesi protokol 4'e geçti ve eski bir sunucu artık onunla eşitlenemez.

Hedef makine gereksinimleri:

- **glibc ≥ 2.35 olan Linux x86-64** (Debian 12 / Ubuntu 22.04 veya sonrası). Yerleşik BitTorrent motoru ve OCR / ASR için kullanılan onnxruntime (CPU sürümü) pakette gelir, bu yüzden libtorrent veya libssl kurmanız gerekmez.
- **ffmpeg / ffprobe**: video kapak karelerini, ASR için sesin çözülmesini ve indirmelerden sonra yeniden paketlemeyi sağlar. PATH içinde değillerse yapılandırma dosyasında `ffmpeg:` / `ffprobe:` yollarını belirtin.
- **İsteğe bağlı** `avahi-utils`: `avahi-publish` varsa sunucu kendini yerel ağda duyurur ve telefonlar onu otomatik bulur; yoksa adresi yazarak yine eşleştirebilirsiniz.

NAS'ımda çalışır mı? x86-64 bir NAS, glibc ≥ 2.35 olan bir Linux ortamı sağlayabildiği sürece çalışır — ya sistemin kendisi ya da NAS üzerinde kurup paketi açtığınız bir Debian 12 / Ubuntu 22.04+ sanal makinesi veya kapsayıcısı. Resmî Docker imajını da kullanabilirsiniz (bir sonraki bölüme bakın). **ARM NAS cihazları ve Raspberry Pi için hazır paket yoktur ve Docker imajı yalnızca amd64'tür**; kaynak ağacındaki `packages/fushi_server` içinde `dart pub get` ve `dart build cli` çalıştırarak Dart SDK (≥ 3.8) ile kendiniz derleyin (`dart compile exe` değil — o sqlite3'ü pakete katamaz).

## Docker ile kurulum

Her sürüm resmî `ghcr.io/hajisensai/fushi-server` imajını yayımlar (yalnızca linux/amd64, Debian tabanlı, ffmpeg / ffprobe / 7z dahil). Etiketler kanalları izler: kararlı sürümler `latest` (ayrıca `x.y.z` / `x.y` / `x`), betalar `beta`, hata ayıklama derlemeleri `debug`.

Kaynak ağacındaki `packages/fushi_server/docker/` içinde bir Compose kurulumu vardır: `.env.example` dosyasını `.env` olarak kopyalayın, `PUID` / `PGID`, portları ve yapılandırma ile medya klasörlerini doldurun, `FUSHI_IMAGE` değerini `ghcr.io/hajisensai/fushi-server:latest` yapın ve `docker compose up -d` çalıştırın. Önemli noktalar:

- Tüm veriler `/config` biriminde (yapılandırma dosyası ve `data/`) durur, yani yedeklemeniz gereken tek klasör budur; medyanızı `/media` altına bağlayın ve kütüphaneleri WebUI'de kapsayıcı içi yollarıyla ekleyin (örneğin `/media/anime`).
- İlk çalıştırmadaki `admin_token` ve eşleştirme PIN'i `docker compose logs fushi-server` çıktısında yazdırılır.
- Kapsayıcı kendini yerel ağda duyurmaz; eşleştirmek için Fushi'ye `<ana bilgisayar adresi>:38765` girin.
- Güncellemek için yeni imajı çekin ve kapsayıcıyı yeniden oluşturun; uygulama içi uzaktan güncellemeler kapsayıcı içinde reddedilir. Daha yeni bir sürüm veritabanını yükselttikten sonra eski bir imaja geri dönemezsiniz, bu yüzden sürüm değiştirmeden önce `/config` klasörünü yedekleyin.

Unraid, Synology ve TrueNAS SCALE için kaynak ağacındaki `docker/README.md` dosyasına bakın.

## Linux üzerine kurulum

### 1. Paketi açın ve başlatın

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Yapılandırma dosyasını düzenleyin

`fushi_server.yaml` dosyasını açın. Asıl bölüm `libraries`'tir — animelerinizin, kitaplarınızın ve mangalarınızın durduğu yer:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` değeri `video`, `book`, `manga` veya `audiobook` olabilir. Manga klasörleri `.mokuro` ciltlerini, tek dosyalı ciltleri (cbz / zip / cbr / rar / cb7; rar ailesi için 7-Zip gerekir) ve düz görsel klasörlerini tanır — PDF henüz desteklenmez. Sesli kitap kütüphanesi, ses içeren her klasörü bir kitap sayar; isteğe bağlı olarak bir EPUB / altyazı da eşlik edebilir.

Anime kazıma (kapaklar, özetler, bölüm bilgileri) uygulamayla aynı meta veri kaynaklarını kullanır (varsayılan ana kaynak AniDB, tamamlayıcı TMDB), ancak sunucuda **uygulamanın yerleşik TMDB anahtarı yoktur** — TMDB kullanmak için yapılandırmaya kendi `tmdb_api_key` değerinizi girin. Kazımanın ne olduğu için bkz. [anime kazıma](/faq/scraping.tr).

### 3. Başlatın ve ilk taramayı yapın

```bash
bin/fushi_server serve --scan
```

Terminal, bağlantı portunu, TLS parmak izini ve WebUI adresini yazdırır. Tarayıcıda `https://<sunucu adresi>:38780/` adresini açın (sertifika kendinden imzalıdır, bu yüzden tarayıcı bir kez uyarır) ve yapılandırma dosyasındaki `admin_token` ile WebUI'ye giriş yapın. Belirteci mi unuttunuz? `fushi_server admin reset-token` çalıştırın.

### 4. Açılışta başlatma (systemd)

`/etc/systemd/system/fushi_server.service` dosyasını oluşturun:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Ardından `systemctl enable --now fushi_server` çalıştırın.

## Telefonunuzu ve bilgisayarınızı bağlama

Telefonunuzdaki veya bilgisayarınızdaki Fushi'de: **Ayarlar → Fushi Interconnect → Bağlantıyı etkinleştir → Eşleştirme ve cihazlar**. Sunucu yerel ağda görünürse üzerine dokunun; görünmezse `https://<sunucu adresi>:38765` adresini elle ekleyin. Sunucuda "İzin ver"e dokunabileceğiniz bir açılır pencere yoktur, bu yüzden eşleştirme bir PIN ile yapılır: 6 haneli PIN sunucunun terminalinde ve WebUI'nin "Eşleştirme" sayfasında görünür — Fushi'ye girin, eşleştirme tamam.

Bundan sonra istemci, ana bilgisayar bir bilgisayarken olduğu gibi çalışır: video / kitap / manga kaynaklarına bir Fushi Interconnect kaynağı eklenir; indirme ayarlarında "Cihazda indir" seçeneğini sunucuya ayarlarsanız anime indirmeleri NAS'a iner; manga OCR motoru olarak "Interconnect sunucusu" seçeneğini seçerseniz işi eşleştirilmiş sunucu yapar ve telefona hiçbir şey indirilmez.

Dışarıdayken eve ulaşmak için: WebUI Ayarlar sayfasındaki "Uzaktan erişim" kartına genel / ters vekil / DDNS adresi (`public_urls`) girin veya P2P tüneli (`p2p`) açın. Eşleştirilmiş cihazlar bu adresleri otomatik öğrenir; kaydetme anında etkili olur, yeniden başlatma gerekmez.

## Günlük yönetim

- **WebUI**: durum, eşleştirme, kütüphane kök klasörleri, yüklemeler (parçalı ve devam ettirilebilir; bulut depolama gibi kötüye kullanılmasın diye varsayılan toplam kota 50 GB), işler, indirmeler, abonelikler, modeller, ayarlar ve günlüklerin hepsi buradadır. Port, TLS, bağlama adresi veya torrent ayarlarındaki değişiklikler `serve` komutunun yeniden başlatılmasını gerektirir.
- **Komut satırı**: `fushi_server status` kütüphaneleri ve eşleştirmeleri özetler, `fushi_server pair ls` / `pair revoke <peerId>` eşleştirilmiş cihazları yönetir ve `fushi_server models pull <language|ocr>` ASR / OCR modellerini önceden indirir. Çalışan bir sunucuyu yönetmek için `fushi_server ctl …` kullanın (örneğin yeniden taramak için `ctl scan`, indirme kuyruğu için `ctl dl`, günlükleri izlemek için `ctl logs -f`); veritabanını doğrudan açan çevrimdışı komutlar `serve` çalışırken reddedilir, böylece eşzamanlı yazmalar veritabanını bozamaz.
- **Yedekleme ve geri yükleme**: hizmet durdurulmuşken `fushi_server backup create -o <dosya>` tüm sunucunun yedek zip'ini yazar (veritabanı, tekrar kütüphanesi, yapılandırma, eşleştirmeler ve TLS kimliği; varsayılan olarak kitaplar ve indirmeler de, `--no-documents` yalnızca ayarları ve durumu tutar); çalışırken `fushi_server ctl backup create` kullanın. Geri yüklemek için hizmeti durdurun ve `fushi_server backup restore <dosya> --yes` çalıştırın; mevcut veriler silinmez, kenara taşınır. Yedek `admin_token` gibi kimlik bilgileri içerir, bu yüzden onu bir anahtar kadar güvende tutun.
- **GPU hızlandırma**: paket onnxruntime'ın CPU sürümüyle gelir. NVIDIA kartınız varsa GPU sürümüne (≥ 1.22, CUDA 12.x + cuDNN 9 ile) geçebilir, yapılandırmada `onnxruntime_library` ile ona işaret edebilirsiniz; yeniden başlatmadan sonra `fushi_server models status` çıktısında `cuda` görünür; algılama başarısız olursa otomatik olarak CPU'ya döner.

## Sık sorulan sorular

- **Telefonum sunucuyu bulamıyor**: genellikle avahi kurulu değildir veya yönlendiricide AP yalıtımı / misafir ağı vardır. `https://<IP>:38765` adresini elle girmeniz yeterli.
- **TMDB her zaman kullanılamıyor**: sunucuda yerleşik anahtar yoktur; yapılandırmada `tmdb_api_key` değerini kendiniz ayarlayıp yeniden başlatın.
- **Windows'ta çalışır mı?** Evet, bir `windows-x64` paketi var; ancak sürekli açık bir ev sunucusu genellikle Linux / NAS olduğundan bu sayfa Linux'u anlatır.
- **Ana bilgisayar olarak masaüstü Fushi'den farkı ne?** Ana bilgisayar özellikleri — medya kütüphanesi, bağlantı, indirmeler — aynı koddur; sunucu bir WebUI ve komut satırı ekler ve sürekli açık kalmak üzere tasarlanmıştır, ancak grafik arayüzü, oyun kütüphanesi ve oyun akışı yoktur.
- Yapılandırma seçeneklerinin ve komutların tam listesi için kaynak ağacındaki [fushi_server README](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) dosyasına bakın. Verileri taşıma ve yedekleme için bkz. [Verilerimi nasıl yedeklerim ve taşırım?](/faq/backup.tr)
