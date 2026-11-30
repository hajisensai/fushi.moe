---
title: "Fushi kuruldu — anime izlerken nasıl kart oluştururum? Başlangıç rehberinden ilk karta"
description: "Başlangıç rehberini izleyerek sözlükleri (önerilen paket) kurun ve nasıl tekrar edeceğinizi seçin (varsayılan olarak Fushi'nin yerleşik tekrarı, isterseniz Anki). Animeyi video kitaplığına aktarın veya indirin, altyazıdaki kelimelere dokunarak arayın ve tanımın yanındaki artıya dokunarak cümle, ekran görüntüsü ve orijinal sesle bir kart oluşturun. Akış Windows, macOS, Linux, Android ve iOS'ta aynıdır."
category: "Tekrar ve kart oluşturma"
order: 58
date: 2026-11-30
lang: tr
---

Fushi'yi indirdikten sonra pek çok kişi aynı yerde takılıyor: kurulu ama sözlükler, tekrar ve anime birbirine nasıl bağlanıyor? Burada, Japoncayı örnek alarak sıfırdan ilk karta giden yol anlatılıyor.

## Adım 0: Başlangıç rehberini tamamlayın

Rehber ilk açılışta otomatik olarak açılır ve birkaç şeyi sırayla ayarlar:

1. **Fushi'yi ne için kullanmak istiyorsunuz** — kullanmayacağınız modüllerin işaretini kaldırın; gezinme çubuğundan kaybolurlar. Animeyle mi öğreniyorsunuz? Video ve Tekrar yeterli; istediğiniz zaman değiştirebilirsiniz.
2. **Önerilen paket** — Japonca kelime, ton vurgusu ve sıklık sözlükleri ile yerel Japonca / İngilizce telaffuz kitaplıkları, yaklaşık 9,5 GB. Japonca öğreniyorsanız kurun; sözlükleri tek tek seçmekten kurtulursunuz.
3. **Nasıl tekrar edeceğiniz** — oluşturulan kartların nereye gideceği:
   - **Fushi tekrarı** (önerilen, ilk seçenek): yerleşik aralıklı tekrar. Anki yok, kurulum yok; kartlar doğrudan «Tekrar» sekmesine gider ve varsayılan olarak RWKV ile planlanır. Bkz. [Fushi tekrarı nedir?](/faq/srs.tr).
   - **Anki kullanmaya devam etmek isterseniz**: «Bunun yerine Anki kullan…» seçeneğine dokunun; «Anki'yi kur» adımına geçilir. Masaüstünde Anki'yi [AnkiConnect](https://ankiweb.net/shared/info/2055492159) eklentisiyle kurun ve Anki'yi açık tutun; Android'de AnkiDroid, iOS'ta AnkiMobile kullanılır. Bağlantı kurulunca «Lapis destesi oluştur» desteyi tek dokunuşla hazırlar; bkz. [Fushi'yi Anki'ye nasıl bağlarım?](/faq/anki.tr).

Bunu sonra **Ayarlar → Kart Oluşturma** altındaki «Kart hedefi» bölümünden değiştirebilirsiniz. Rehberi yarıda kapatıp yeniden mi yapmak istiyorsunuz? **Ayarlar → Genel → Başlangıç rehberi**.

## Adım 1: Animeyi Fushi'ye alın

Üç yol var:

- **Yerel dosyalar**: Video ve altyazı dosyalarınız zaten varsa bunları video kitaplığına aktarmanız yeterli (beş platformda da çalışır).
- **Medya sunucusu**: Evde Jellyfin / Emby / Plex çalıştırıyorsanız bağlanın ve oradan oynatın; bkz. [medya sunucuları](/faq/media-servers.tr).
- **Uygulama içi indirme** (Windows, macOS, Linux, Android): önce **Ayarlar → Çevrimiçi hizmetler → Kaynak dizinleyicileri** altına kendi BT sitenizi veya Torznab dizinleyicinizi ekleyin (Fushi hiçbir BT sitesiyle gelmez); sonra yapımı **Göz at → Keşfet** bölümünde bulun, «Kaynak ara»ya dokunun ve bir sezonu tek seferde indirin; kitaplığa otomatik eklenir ve indirilirken oynatılabilir; abone olursanız yeni bölümler kendiliğinden gelir. libtorrent yerleşiktir, ayrı bir indirme istemcisi gerekmez; bkz. [Anime akışla mı izlenir, indirilir mi?](/faq/anime-download.tr). Yapay zekâ ayarlıysa yapımın adını [yapay zekâ ile indirme](/faq/ai-download.tr)ye söylemeniz de yeterli.

## Adım 2: İzleyin ve bilmediğiniz her kelimeye dokunun

Oynatma sırasında altyazılara dokunulabilir. Bir kelimeye dokunun, sözlük girdisi açılır; tanımdaki bir kelimeyi de mi bilmiyorsunuz? Dokunmaya devam edin — aramalar iç içe geçebilir. Açılır pencereyi kapatıp izlemeye devam edin — bu aşamada not almak yok ve anlamadığınız yerleri atlamanızda sakınca yok. Daldırma yalnızca gerçekten sevdiğiniz bir şeyi izlerseniz işe yarar.

## Adım 3: Hatırlamaya değer mi? Artıya dokunun

Tanımın yanında bir artı var. Tek dokunuşla kart oluşur ve doğduğu yeri de taşır:

- **cümle**: kelimenin geldiği diyalog satırı;
- **görsel**: o satırın ekran görüntüsü veya video klibi;
- **ses**: o diyalog satırı ve kelimenin kendi telaffuzu.

Fushi tekrarında kartlar varsayılan desteye (not türü «Fushi Card») gider; Anki'ye geçtiyseniz Lapis not türünü kullanır ve 0. adımda bağladığınız Anki'ye gider. Daha sonra tekrar ederken tek başına bir kelime değil, onu izlediğiniz sahneyi görürsünüz.

## Hangi kelimeler kartı hak eder?

Kaba ama işe yarar bir kural: **cümlede yalnızca bir bilinmeyen kelime.** Hiç anlamadığınız bir cümle kart olarak da akılda kalmaz — atlayın; tam olarak bir kelimesi eksik olan cümle en iyi karttır, çünkü bağlam çoğunu zaten açıklar.

Az olan iyidir. İzlemeye devam ederken günde on küsur yeni kart, bir günde yüz kart yapıp ertesi gün tekrar etmek istememekten iyidir; bkz. [Günde kaç yeni kart?](/faq/cards-per-day.tr).

## Sonraki adımlar

- Kartların neden cümle, görsel ve ses taşıdığı: [Cümle madenciliği (sentence mining) nedir?](/faq/sentence-mining.tr)
- Tekrarların nasıl planlandığı ve hangi hedef hatırlama oranının kullanılacağı: [Fushi tekrarı nedir?](/faq/srs.tr), [RWKV planlamasını daha iyi yapan nedir?](/faq/rwkv.tr)
- Anki kullanıyorsanız her kart alanına ne girdiği ve kartların görünümünün nasıl değiştirileceği: [Lapis şablonu](/faq/lapis-template.tr)
- Tam daldırma rotası (neden daldırma, kana, Kaishi 1.5k): [daldırma rehberi](/tr/immersion)
