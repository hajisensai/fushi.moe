---
title: "BitTorrent nedir ve Fushi anime indirmek için onu nasıl kullanır? Ayrı bir istemciye ihtiyacım var mı?"
description: "BT, merkezi sunucu olmadan indirmedir — bir dosyayı indiren herkes onu diğer herkesle paylaşır; torrent / magnet bağlantısı dosyanın kimlik kartıdır ve ne kadar çok seeder varsa indirme o kadar hızlı olur. Fushi'de Windows, macOS, Linux ve Android'de yerleşik bir libtorrent motoru vardır, bu yüzden ayrı bir istemci gerekmez; harici bir qBittorrent'i de yönetebilir. Aramalar, kendinizin eklediği BT siteleri ve Torznab dizinleyicileri üzerinden yapılır (Fushi hiçbir BT sitesiyle gelmez) ve biten indirmelere altyazı, künye çekme ve rafa yerleştirme otomatik uygulanır."
category: "İndirmeler"
order: 95
date: 2026-11-30
lang: tr
---

## BT nedir

Normal bir indirme "bir sunucu gönderir, siz alırsınız" biçimindedir. **BT** (BitTorrent) bunu tersine çevirir: **sunucu yoktur — dosyayı o anda indiren herkes diğer herkese gönderir.** Aldığınız her parça hemen başkalarına aktarılabilir; onlarca kişiden azar azar alıp dosyanın tamamını birleştirirsiniz.

Birkaç terim:

- **Torrent (.torrent) / magnet bağlantısı (magnet:)**: dosyanın kendisi değil, "kimlik kartıdır" — dosya adı, boyut, her parça için bir sağlama toplamı. Onunla dosyaya sahip olan kişileri bulabilirsiniz. Magnet bağlantısı bu bilgiyi tek satırlık metne sıkıştırır; .torrent dosyasından daha kolay paylaşılır.
- **Seeding (paylaşım)**: bitirdikten sonra çevrimiçi kalıp göndermeye devam etmek. Daha çok **seeder** = daha hızlı; 0 seeder'lı eski bir sürüm ilerlemez.
- **Leech / paylaşım oranı**: yüklemeden indirmek leech'lemektir; paylaşım oranı = yüklenen ÷ indirilen. BT yalnızca karşılıklı yüklemeyle yaşar.
- **Tracker**: eşleri bulmanıza yardım eden "telefon rehberi" sunucusu; **DHT** ise eşlerin birbirine sorduğu trackersız yoldur — ikisi açıkken en çok kişiyi bulursunuz.
- **Dizin sitesi / BT sitesi**: hangi torrent'lerin var olduğunu listeleyen, dosyaları saklamayan web sitesi. **Torznab**, Jackett / Prowlarr gibi araçların yüzlerce dizin sitesini çevirdiği birleşik bir dizin API'sidir.
- **Port eşleme (UPnP / NAT-PMP)**: yönlendiricinin gelen bağlantıları size iletmesini sağlar, böylece başkaları size doğrudan bağlanabilir; indirme onsuz da çalışır, yalnızca daha yavaştır.
- **IPv6**: daha yeni adresleme düzeni. IPv4'te çoğu kişi bir yönlendiricinin arkasındadır ve port eşleme olmadan birbirine ulaşamaz; IPv6'da her cihazın genel bir adresi vardır ve seeder'lar doğrudan bağlanır — IPv6'yı açmak genellikle bir sürü ek seeder ortaya çıkarır.

BT yalnızca bir taşıma protokolüdür; taşınanın ne olduğu ayrı bir konudur — bir Linux imajı da çeksiniz, bir anime bölümü de, aynıdır.

## Fushi neleri bütünleştirir

Ayrı bir indirme istemcisine gerek yoktur; tüm zincir uygulamanın içindedir:

| Halka | Fushi'de |
|---|---|
| İndirme motoru | **Yerleşik libtorrent** (Windows / macOS / Linux / Android); veya **harici qBittorrent** (WebUI üzerinden) |
| Arama kaynakları | Kendinizin eklediği **BT siteleri** ve **Torznab dizinleyicileri** (Jackett / Prowlarr); Fushi hiçbir BT sitesiyle gelmez |
| Yapım tanıma | Yapımı bulmak için AniList, kimliği doğrulamak için AniDB; arama terimleri özgün adlardan / takma adlardan doldurulur |
| Altyazılar | **Jimaku**'da Japonca altyazı eşleştirmek için "Altyazıları dahil et"i seçin; OpenSubtitles ve SubDL de bağlıdır |
| Rafa yerleştirme | İndirme bitti → düzenle ve yeniden adlandır → altyazılar → [künye çekme](/faq/scraping.tr) → video kitaplığı, hepsi otomatik |
| Yeni bölümler | **Abonelikler**: her 15 dakikada bir denetlenir, yeni bölümler kendiliğinden iner |
| Sesli kitaplar | Sesli kitap kataloğu indirmeleri aynı motoru kullanır; ardından materyal kitaplığındaki hizalama dosyalarıyla eşleştirilir |
| Bağlantı | Abonelikler ve indirmeler "ana makinede çalışabilir" — fushi_server çalıştıran PC'ye veya NAS'a devredilir |

## Nasıl kullanılır

### Yerleşik motor: bir kaynak ekleyin ve başlayın

Motorun kendisi ayar istemez; yalnızca aşağıdaki "Torznab dizinleyicileri ve BT siteleri" bölümünde anlatıldığı gibi önce bir arama kaynağı eklemeniz gerekir. Sonra alt çubukta **Göz at → Keşfet**'e gidin, yapımı bulun, sayfasında **Kaynak ara**'ya basıp bir sürüm indirin — sıraya girer (ilerleme **Göz at → İndirmeler**'de). İlk seferde **yüklemeyi / paylaşımı etkinleştirmek** isteyip istemediğiniz sorulur — varsayılan olarak kapalıdır; açıksa yükleme bant genişliğinizi kullanır ama sürüye karşı daha naziktir.

- **İndirirken oynatma**: bir görev başlar başlamaz rafa konabilir ve video kitaplığından açılabilir.
- Magnet bağlantınız veya .torrent dosyanız mı var? **Göz at → İndirmeler**'in sağ üstündeki **Görev ekle**'yi kullanın — magnet bağlantısını yapıştırın veya "Torrent dosyası seç"; masaüstünde bir `.torrent` dosyasını pencereye sürükleyebilirsiniz de.
- Görev ayrıntıları eşleri, tracker durumunu ve paylaşım süresini gösterir.

Kullanım ayrıntıları (ham sürüm filtresi, yalnızca güvenilirler, toplu indirme, abonelikler): [Anime izlemek mi, indirmek mi?](/faq/anime-download.tr)

### Harici qBittorrent

Zaten sürekli açık, qBittorrent çalıştıran bir makineniz varsa (NAS'larda tipiktir) ve indirmeyi onun yapmasını istiyorsanız:

**Ayarlar → İndirmeler → Motor ve paylaşım** bölümünde indirme motorunu **Harici qBittorrent** olarak ayarlayın, **qBittorrent WebUI URL'si**ni (ör. `http://192.168.1.10:8080`), kullanıcı adını ve parolayı girin, isteğe bağlı olarak bir **qBittorrent kategorisi** de verin (Fushi'nin görevleri qB'de ayırt edebilmeniz için onunla etiketlenir).

qBittorrent başka bir makinede çalışıyorsa gördüğü yollar bu cihazınkinden farklıdır; bu yüzden **qBittorrent yol eşlemeleri**ni yapılandırın: qB'nin indirme kökünü (örneğin `/downloads`) bu cihazın erişebildiği bir konuma (`\\nas\downloads` veya bağlanmış bir sürücü) eşleyin; böylece Fushi dosyaları bulup iş bitince rafa koyabilir.

Arama sonuçları ayrıca bir görevi doğrudan qB'ye devretmek için **İndirmeyi aktar** sunar; akışın geri kalanı aynıdır.

### Motor ve paylaşım ayarları

Hepsi **Ayarlar → İndirmeler → Motor ve paylaşım** altındadır:

- **Yükleme / paylaşım**: anahtar, yükleme sınırı, paylaşım oranı sınırı, paylaşım süresi sınırı — karşılık vermek için açın; sınıra gelince kendiliğinden durur.
- **Hız sınırları**: indirme / yükleme KB/s cinsinden; varsayılan olarak **yerel ağda geçerli değildir** (bağlantı eşleri tam hızda çalışır).
- **Dinleme portu** (varsayılan 6881), **UPnP / NAT-PMP** port eşleme, **DHT**, **Yerel eş keşfi (LSD)**: varsayılanlar makuldür; az bağlantı görüyorsanız yönlendiricinin portu engelleyip engellemediğine bakın.
- **Anti-leech**: yalnızca indiren veya ilerlemesini taklit eden istemcileri yasaklar.
- **Tracker aboneliği**: bir tracker listesi URL'si verin, yeni görevlere o tracker'lar eklensin — az seeder'lı eski sürümlere yardımcı olur.
- **Bellek sınırı**, **en çok etkin indirme / paylaşım**: telefonlarda düşürün.

### Torznab dizinleyicileri ve BT siteleri

Fushi hiçbir BT sitesiyle gelmez; her arama kaynağını **Ayarlar → Çevrimiçi hizmetler → Kaynak dizinleyicileri** altında kendiniz eklersiniz:

- **BT siteleri**: "BT sitesi ekle"ye basıp sitenin adresini girin; Fushi siteyi eklerken nasıl aranacağını çözer. "Kullanım alanı"nda sitenin neleri kapsadığını işaretleyin (anime, film, dizi, manga, roman, sesli kitap, oyun) ve "Aramayı test et"i deneyin. Giriş isteyen siteler bir giriş çerezi alabilir; Fushi'nin tanıyamadığı siteler için bir "Ayrıştırma kuralı" yapıştırın ("Kural nasıl yazılır"da bir şablon vardır).
- **Torznab dizinleyicileri**: "Dizinleyici ekle"yi seçip Jackett / Prowlarr'dan uç noktayı ve API anahtarını girin, isteğe bağlı olarak kategori kimlikleri ve bir öncelik verin. Anahtarlar yedeklerle hiçbir zaman dışa aktarılmaz ve bağlantı üzerinden eşleşmiş cihazlarla eşitlenir (kapatılabilir).

Eski bir sürümden yükselttiyseniz, önceki yerleşik kaynaklar bir kez kendi BT sitelerinize dönüştürüldü (açık/kapalı durumları korunarak) ve abonelikler sürüyor. Hiç kaynak yoksa bir yapımın sayfasında "Bu yapım için henüz BT kaynağı yok. Kaynak aramak için bir BT kaynağı ekleyin." yazar.

## Sık karşılaşılan durumlar

- **İnmiyor / hız 0**: önce seeder'lara bakın — 0 ise başka bir sürüm bulun; sonra yönlendiricinin dinleme portunu engelleyip engellemediğine ve UPnP'nin açık olup olmadığına bakın; tracker aboneliğini açmayı deneyin. Gözden kaçması kolay bir şey: **IPv6 kapalı**. Günümüzde birçok seeder yalnızca IPv6 üzerinden erişilebilir; yönlendiricide ve sistemde IPv6 açıldığında (çoğu ISS sağlar) bağlanabildiğiniz seeder sayısı çoğu zaman birkaç kat artar — üstelik IPv6 eşleri size hiçbir port eşleme olmadan ulaşabilir.
- **Hiçbir şey bulunamadı**: önce bir BT sitesi / Torznab dizinleyicisi ekleyip eklemediğinize ve sitenin "Kullanım alanı"nın doğru kategoriyi içerip içermediğine bakın (yalnızca anime için işaretli site film aramalarına katılmaz); sorgunun nasıl yazılacağı için [Bir anime bulunamıyor mu?](/faq/search-tips.tr) yazısına bakın.
- **qBittorrent'e aktarma başarısız oldu**: WebUI adresi, kimlik bilgileri ve qB'de "Web user interface"in etkin olup olmadığı; makineler arasında yol eşlemesi yoksa biten dosyalar bulunamaz.
- **Yeniden adlandırınca paylaşım durdu**: Fushi içinde yeniden adlandırma / taşıma motor üzerinden geçer ve paylaşımı korur; dosya yöneticisinde yeniden adlandırmak onu bozar.
- **iOS**: App Store kuralları gereği arama ve indirme yoktur (Göz at modülünün tamamı yoktur).
- **"This install is missing the built-in engine runtime"**: eksik bir paket — tam yükleyiciyle yeniden kurun veya harici bir qB'ye geçin.
