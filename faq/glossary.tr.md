---
title: "Sözlük: SRS, mining, raw, furigana, pitch accent ve hook ne demek?"
description: "Immersion, SRS, mining, raw, furigana, pitch accent, sıklık, tek dilli sözlük, OCR, transkripsiyon, hook, scraping, seeding, uzantı / kaynak / depo, cihazlar arası bağlantı, debug sürümü… konulara göre gruplanmış, her biri bir satır. Başka bir makalede bilmediğiniz bir kelimeyle karşılaştığınızda buraya dönün."
category: "Fushi hakkında"
order: 35
date: 2026-11-30
lang: tr
---

Konulara göre gruplanmış, her biri bir iki cümle. Bağlantılı terimlerin kendi makalesi var.

## Öğrenme yöntemi

- **Immersion (dalma)**: Kuralları ezberleyip alıştırma yapmak yerine, o dilde sevdiğiniz içerikleri bol miktarda izleyerek, dinleyerek ve okuyarak dil edinmek. Uygulamanın tamamı bunun için yapıldı; kuramı [immersion rehberinde](/tr/immersion).
- **Anlaşılır girdi / i+1**: Seviyenizin biraz üzerindeki içerik — çoğu anlaşılır, birkaç bilinmeyen var — en etkili girdidir. Materyal seçerken ölçüttür.
- **Aktif çalışma / pasif immersion**: Aktif = sözcük aramak, mining, tekrar; pasif = arka planda açık duran anime. İkisine de ihtiyacınız var: birincisi az ve isabetli, ikincisi bol.
- **SRS (aralıklı tekrar)**: Bir şeyi unutmadan hemen önce tekrar etmek; Fushi'nin yerleşik [Fushi tekrarı](/faq/srs.tr) ve Anki bu türden yazılımlardır.
- **Anki**: Ücretsiz SRS yazılımı ve Fushi tekrarına alternatif: Fushi'nin oluşturduğu kartlar varsayılan olarak Fushi tekrarına gider, isterseniz tekrar için Anki'ye gönderilebilir. [Nedir, hangisini kurmalı](/faq/anki-intro.tr).
- **FSRS**: Anki'nin daha yeni zamanlama algoritması, varsayılan olarak kapalı — [elle açın](/faq/anki-basics.tr); Fushi tekrarı da FSRS-7 kullanabilir.
- **RWKV**: Fushi tekrarının varsayılan zamanlayıcısı; tüm tekrar geçmişinizden her kartı şu anda ne kadar iyi hatırladığınızı tahmin eden bir sinir ağı.
- **Mining**: İzlediğiniz içerikteki bilinmeyen sözcükleri Fushi tekrarı veya Anki için karta dönüştürmek. Fushi'de sözcük arama penceresindeki artı düğmesidir. [Sentence mining nedir](/faq/sentence-mining.tr).
- **Deste**: Hem Fushi tekrarında hem Anki'de bir kart grubu; **not türü / şablon**: kartın hangi alanlara sahip olduğu ve iki yüzünün nasıl görüneceği. Fushi tekrarı varsayılan olarak "Fushi card" kullanır; Anki'ye gönderilen kartlar varsayılan olarak **Lapis** şablonunu kullanır.
- **Kaishi 1.5k**: Sıfırdan başlayanlar için 1.500 sözcüklük başlangıç destesi; basit cümleleri okuyabildiğinizde immersion'a başlayın.

## Japonca

- **Kana / gojūon**: Hiragana ve katakana, her biri 46 temel ses; yazılı Japoncanın temeli ve ilk olarak ezberlemeniz gereken tek şey.
- **Furigana**: Kanjilerin üstüne basılan küçük kana okunuşları. Fushi'nin okuyucusu ve sözlükleri bunları gösterebilir.
- **Pitch accent**: Bir sözcük içindeki ses perdesinin inip çıkması — はし farklı perdeyle 箸 ya da 橋 olur. Sözcük arama penceresindeki vurgu işaretleri ve pitch accent sözlüğü buna işaret eder.
- **Sıklık**: Bir sözcüğün bir derlemde ne sıklıkta geçtiği; sayı küçüldükçe sözcük daha yaygın. Bir sözcüğün karta değip değmediğine karar vermek ve [yeni kartları sıralamak](/faq/anki-basics.tr) için kullanılır.
- **Tek dilli / iki dilli**: Sözlüklerin tanım dillerine göre sınıflandırılması. Tek dilli (J–J) Japoncayı Japonca açıklar; iki dilli çeviri de ekler. Orta seviyeden itibaren ana sözlüğünüz tek dilli olmalı.
- **Kokugo sözlüğü**: Japonca konuşanlar için hazırlanmış Japonca sözlük (Meikyō, Daijisen, Shinmeikai vb.).
- **Romaji**: Latin harfleriyle yazılmış Japonca, `Sousou no Frieren`. [Sürüm ararken kullanın](/faq/search-tips.tr).
- **Raw / subbed**: Çeviri altyazısız orijinal / altyazılı sürüm; Japonca için raw istersiniz. [Sürüm adlarındaki diğer terimler](/faq/release-names.tr).

## Sözcük arama ve sözlükler

- **Sözcük arama penceresi**: Bir sözcüğe dokunduğunuzda açılan sözlük penceresi — tanımlar, pitch accent, sıklık, ses ve artı düğmesi burada.
- **Yomitan**: Tarayıcıda sözcük arama uzantısı (eski adı Yomichan); sözlük biçimi fiilî standart oldu ve Fushi onu doğrudan okur. [Shift ile arama nedir](/faq/browser-lookup.tr).
- **Yomitan sözlükleri / MDX / DSL / StarDict**: Fushi'nin kabul ettiği sözlük biçimleri, [nasıl içe aktarılır](/faq/dictionaries.tr).
- **Önerilen paket**: İlk kurulumdaki tek dokunuşla indirilen 9,5 GB'lık paket — sözlükler, pitch accent, sıklık, telaffuz kütüphanesi. [Atlayabilir miyim](/faq/pack.tr).
- **Telaffuz kütüphanesi / ses kaynakları**: Hoparlör düğmesinin arkasındaki sözcük sesinin geldiği yer; hem yerel kütüphaneler hem çevrimiçi kaynaklar ayarlanabilir.
- **Genel arama**: Başka bir uygulamada metni seçip Fushi'nin aramasını bir kısayolla (Windows / macOS / Linux) veya sistem metin menüsü / yüzen düğmeyle (Android) çağırmak. [Nasıl kullanılır](/faq/global-lookup.tr).
- **Çekim çözme (deinflection)**: Aramadan önce 食べなかった'yı 食べる'ye geri çevirmek. Sözlükler temel biçimleri listeler; bu yüzden çekimli her biçim yine de maddeyi bulur.

## Altyazı ve video

- **Harici / gömülü / görüntüye işlenmiş**: Videonun yanındaki altyazı dosyası / mkv içine paketlenmiş bir iz / görüntünün üzerine çizilmiş metin. [Hangilerinde sözcük aranabilir](/faq/subtitle-types.tr).
- **SRT / ASS / VTT**: Üç metin altyazı biçimi. [Farkları](/faq/subtitle-formats.tr).
- **Birincil / ikincil altyazı**: Fushi'nin aynı anda gösterdiği iki altyazı izi — birincil sözcük arama için, ikincil çeviri referansı olarak. [Geçiş için ikincil altyazı kullanmak](/faq/secondary-subtitle.tr).
- **Senkron / kaydırma (offset)**: Altyazının tamamını sesle eşleşmesi için öne veya geriye kaydırmak. [Kaydığında ne yapmalı](/faq/subtitle-sync.tr).
- **Jimaku**: Topluluğun yürüttüğü bir Japonca altyazı sitesi; Fushi'nin anime indirmeleri oradan otomatik eşleşme yapabilir.
- **mkv / mp4, H.264 / HEVC, 1080p, bitrate**: Kapsayıcı, codec, çözünürlük, netlik. [Video terimleri](/faq/video-basics.tr).
- **BDRip / WEB-DL / TVRip, yayın grubu, batch**: Bir sürümün nereden geldiği ve nasıl yayımlandığı. [Sürüm adlarını okumak](/faq/release-names.tr).
- **Scraping**: Bir diziyi dosya adından tanıyıp afiş, özet ve bölüm listesini web'den getirmek. [Nedir ve nasıl kullanılır](/faq/scraping.tr).
- **Metadata (üst veri)**: Scraping'in getirdiği veri. **NFO**: Bunu videonun yanında saklayan dosya biçimi; Jellyfin / Kodi da okur.
- **Jellyfin / Emby / Plex**: Bir NAS üzerinde çalışıp videoyu cihazlarınıza akıtan medya sunucuları; Fushi üçüne de doğrudan bağlanır. [Nedir](/faq/media-servers.tr), [nasıl bağlanılır](/faq/jellyfin-setup.tr).
- **Streaming / transcoding**: Aktarılırken oynatmak / sunucunun videoyu istemcinin oynatabileceği biçime gerçek zamanlı dönüştürmesi.

## Manga ve kitaplar

- **OCR**: Görüntülerdeki metni tanımak. Sözcüklere dokunabilmek için mangaya önce OCR uygulanmalıdır; Fushi'nin yerleşik modeli cihaz üzerinde çalışır. [Manga'yı çevrimiçi okumak](/faq/manga-online.tr).
- **mokuro / .mokuro**: OCR sonuçlarını (her sayfadaki her satırın konumu ve içeriği) taşıyan, Fushi'nin manga dokunma özelliğinin dayandığı bir manga biçimi; yerleşik Mokuro kataloğu bunun zaten yapılmış olduğu eserlerle gelir.
- **EPUB / TXT**: Fushi'nin okuduğu e-kitap biçimleri; diğerlerini (mobi, azw3) Calibre ile dönüştürün.
- **Sesli kitap / hizalama dosyası**: Seslendirme sesi ile sesi metinle hizalayan bir altyazı. [Üçü nasıl bir araya gelir](/faq/audiobook.tr).
- **Transkripsiyon (ASR)**: Bir makinenin sesi dinleyip metni yazması. Fushi bunu altyazısı olmayan sesli kitaplar için hizalama dosyası üretmekte kullanır; tamamen cihaz üzerinde.
- **Eşleşme oranı**: Sesli kitabın replik satırlarından metinde yerini bulanların oranı; düşükse arama penceresini ayarlayın.

## Çevrimiçi kaynaklar ve indirmeler

- **Uzantı / kaynak / depo**: Uzantı, bir veya daha fazla çevrimiçi kaynak (bir web sitesi için adaptör) içeren bir APK'dir; depo, kurulabilir uzantıları listeleyen adrestir. Fushi, **Mihon** (manga) ve **Aniyomi** (video) uzantılarıyla uyumludur ve romanlar için **LNReader** eklentilerini kullanır. [Nasıl kurulur](/faq/mihon.tr).
- **Akış (hoster)**: Bir video kaynağında aynı bölümün kalite ve erişilebilirlik bakımından farklılaşan oynatma kaynakları.
- **BT / torrent / magnet bağlantısı / seeding / tracker / DHT**: Hepsi [BT makalesinde](/faq/bittorrent.tr) açıklanıyor.
- **BT sitesi**: Torrent'leri listeleyen bir dizin sitesi. Fushi hiçbir BT sitesiyle gelmez; kendinizinkini Ayarlar → Çevrimiçi hizmetler → Kaynak dizinleyicileri bölümünden eklersiniz. **Torznab**: Jackett / Prowlarr'ın sağladığı birleşik dizin sitesi API'si, aynı yerden eklenir.
- **Göz at**: Alt çubukta Keşfet, çevrimiçi kaynaklar, uzantılar ve indirme görevlerini barındıran modül (iOS'ta yok).
- **Yapay zekâ ile indirme**: Bir yapay zekâya eserin adını söylersiniz; eseri bulur, bir sürüm seçer ve indirir ya da abone olur; yapılandırdığınız bir yapay zekâ sağlayıcısını kullanır. [Nasıl çalışır](/faq/ai-download.tr).
- **qBittorrent**: Fushi'nin dışarıdan yönetebildiği yaygın bir BT istemcisi.
- **Abonelik**: Fushi'nin yeni bölümleri düzenli olarak kontrol edip otomatik indirmesi.
- **AniList / MAL / AniDB / VNDB / Bangumi**: Fushi'nin dizileri tanımak, ayrıntıları getirmek ve ilerlemeyi kaydetmek için kullandığı eser veritabanları.

## Galgame

- **Galgame / görsel roman (VN)**: Metin, karakter çizimleri ve seslendirmeyle ilerleyen oyunlar — var olan en zengin immersion materyali. [Fushi'ye hook ile bağlamak](/faq/galgame.tr).
- **Hook / texthooker**: Şu anda gösterilen diyaloğu oyun işleminden çekmek. **Özel kod (H-code)**: Motor tanınmadığında belirli bir oyun için elle yazılmış yakalama kuralı.
- **Metin akışı (thread)**: Bir hook'un yakaladığı birkaç metin akışı; temiz diyaloğu içerenini seçersiniz.
- **Yerel ayar değiştirme / Locale Emulator**: Eski oyunları sistem dilini değiştirmeden Japonca yerel ayarla başlatıp bozuk karakterleri önlemek.
- **Yükseltme (upscaling) / Magpie**: Düşük çözünürlüklü oyun penceresini tam ekrana ölçekleyen araç.

## Fushi'ye özgü olanlar

- **Cihazlar arası bağlantı (interconnect)**: Fushi cihazları arasında doğrudan bağlantı; biri kütüphanesini paylaşan **ana makine (host)**, diğerleri **istemci**; evde yerel ağ, dışarıdan ise çalışan bir güzergâhı otomatik seçer ya da P2P tüneli kullanır. [Nasıl kurulur](/faq/interconnect.tr).
- **fushi_server / Fushi sunucusu**: NAS'ta veya sunucuda çalışan, arayüzsüz bir Fushi ana makinesi; cihazlarınız için indirir, transkripsiyon yapar, OCR uygular ve Fushi tekrarını yürütür. [Nasıl kurulur](/faq/server.tr).
- **Kararlı / debug**: İki indirme kanalı; yeni özellikler önce debug'a gelir. [Fark nedir](/faq/channels.tr).
- **İlk kurulum (onboarding)**: İlk açılıştaki kurulum sihirbazı; Ayarlar → Genel → Başlangıç rehberi'nden yeniden çalıştırılır. [Adımlar](/faq/onboarding.tr).
- **Seslendirilmiş manga**: Bir manga cildini okurken dinleyebileceğiniz çok sesli bir sesli sürüme dönüştürmek. [Nasıl yapılır](/faq/voiced-manga.tr).
- **Medya takibi**: Fushi'de izlediklerinizi ve okuduklarınızı AniList, MangaBaka ve Bangumi ile eşitleyen isteğe bağlı modül. [Nasıl açılır](/faq/media-tracking.tr).
- **Tarayıcı uzantısı**: Herhangi bir web sayfasında sözcük aramak için Fushi'nin kendi uzantısı. [Shift ile arama](/faq/browser-lookup.tr).
- **Bulut yedekleme / Eşitleme ve yedekleme**: Verileri Google Drive / WebDAV'a veya yerel bir dosyaya yedeklemek, [verileriniz nerede tutulur](/faq/data.tr).
