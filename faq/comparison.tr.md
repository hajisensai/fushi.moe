---
title: "Fushi, asbplayer, Language Reactor, Migaku, Yomitan ve Anki'den nasıl farklı? Hepsini birlikte kullanabilir miyim?"
description: "Yomitan bir tarayıcı sözcük arama uzantısıdır, asbplayer ve Language Reactor çoğunlukla tarayıcıdaki videolara aranabilir altyazı ekler, Migaku ücretli bir hepsi bir arada aboneliktir, Anki ise aralıklı tekrar yapar. Fushi; anime izlemeyi, hafif roman okumayı, manga OCR'ını, galge'lerde sözcük aramayı, kart oluşturmayı ve tekrarı (yerleşik veya Anki ile) bir araya getiren ücretsiz, açık kaynaklı, bağımsız bir uygulamadır — ve bu araçların hepsiyle birlikte çalışır."
category: "Fushi hakkında"
order: 25
date: 2026-11-30
lang: tr
---

Bir dili daldırma yöntemiyle öğreniyorsanız (bkz. [Daldırma yoluyla öğrenme nedir?](/tr/immersion)), alet çantanızda muhtemelen şimdiden birkaç şey vardır: tarayıcıda Yomitan, Netflix için Language Reactor veya asbplayer ve kartlarınız için Anki. Fushi bunların hepsini değiştirmenizi istemez; onların kapsamadığı boşlukları doldurur. Bu sayfa her aracı, aradaki farkı ve nasıl birleştirileceğini anlatır.

Önce Fushi nedir: tarayıcı uzantısı değil, **kurduğunuz bağımsız bir uygulama** (Windows, macOS, Android, iOS ve Linux — bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr)). Yerel bir video oynatıcıyı, EPUB okuyucusunu, manga okuyucusunu, sesli kitapları, müziği, bir galge metin kancasını ve sözlük aramasını tek programda toplar; aradığınız sözcüğü tek dokunuşla karta çevirir — yerleşik Fushi tekrarı için ya da Anki için. GPLv3 ile açık kaynaklıdır ve tamamen ücretsizdir (bkz. [Fushi ücretsiz mi?](/faq/free.tr)).

Diğer araçlar hakkında aşağıda anlatılanlar kamuya açık materyallerine dayanır. Özellikler ve fiyatlar değişir, bu yüzden her aracın kendi sitesine bakın.

## Farklara kısa bakış

| | Biçim | Ana kullanım | Maliyet | Tekrar (SRS) |
|---|---|---|---|---|
| **Fushi** | Bağımsız uygulama (masaüstü + mobil), ayrıca tarayıcı uzantısı | Yerel anime / video, EPUB hafif romanlar, manga, sesli kitaplar, galge'ler, web sayfaları | Ücretsiz, açık kaynak | Yerleşik Fushi tekrarı veya Anki'ye aktarma |
| **Yomitan** | Tarayıcı uzantısı | Web sayfalarında üzerine gelince sözcük arama | Ücretsiz, açık kaynak | Anki'ye aktarır |
| **asbplayer** | Tarayıcı uzantısı + web oynatıcı | Yayın sitelerinde ve yerel videolarda altyazı ve cümle kartı oluşturma | Ücretsiz, açık kaynak | Anki'ye aktarır |
| **Language Reactor** | Tarayıcı uzantısı | Netflix ve YouTube'da çift altyazı ve sözcük arama | Ücretsiz katman ve ücretli Pro | Sitesine bakın |
| **Migaku** | Tarayıcı uzantısı + uygulama | Web'de ve videoda sözcük arama ve kart oluşturma, kelime takibi | Ücretli abonelik | Yerleşik |
| **Anki** | Bağımsız uygulama | Aralıklı tekrar | Masaüstü ve AnkiDroid ücretsiz, AnkiMobile ücretli | SRS'in kendisi |

## Fushi ve Yomitan

[Yomitan](https://yomitan.wiki/) (Yomichan'ın halefi) tarayıcı için açılır bir sözlüktür: Shift tuşuna basılı tutup bir web sayfasındaki sözcüğün üzerine fareyi getirirsiniz, tanımı açılır ve doğrudan Anki kartına dönüştürülebilir. Web'de sözcük aramanın fiilî standardıdır ve sözlük biçimi topluluğun ortak biçimi hâline gelmiştir.

Fushi ile ilişkisi:

- **Aynı sözlükler**: Fushi, Yomitan sözlük zip'lerini doğrudan içe aktarır (ayrıca MDict `.mdx` / `.mdd`, `.dsl` ve StarDict), çekim eklerini ayırmak için de Yomitan'ın dönüşüm tablolarını kullanır. Yomitan için topladığınız sözlükler olduğu gibi çalışır; bkz. [Sözlükleri nasıl içe aktarırım?](/faq/dictionaries.tr)
- **Aynı ses veritabanı**: Yomitan'ın "yerel ses sunucusu"nun arkasındaki veritabanı doğrudan kullanılabilir — Fushi'nin "yerel ses veritabanı" ayarını onun `entries.db` dosyasına yöneltin.
- **Farklı yerler**: Yomitan tarayıcıda yaşar; Fushi'de sözcüğe uygulamanın içinde dokunursunuz ve tarayıcı dışında kalanları kapsar — yerel video altyazıları, EPUB'lar, manga görsellerindeki metin, galge diyalogları — ayrıca telefonunuzda da çalışır.
- **Birlikte çalışırlar**: Fushi kendi tarayıcı uzantısıyla gelir; o da Shift ile arama yapar ve Fushi'deki sözlükleri kullanır. İki uzantı da kuruluyken her biri kendi penceresini açar, bu yüzden web aramasında yalnızca birini tutun (bkz. [Tarayıcıda sözcükleri nasıl ararım?](/faq/browser-lookup.tr)). Fushi ayrıca yomitan-api protokolünü konuşan bir "Fushi API sunucusu" çalıştırabilir; böylece Yomitan için yazılmış araçlar Fushi'nin sözlüklerini sorgulayabilir.

## Fushi, asbplayer ve Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer), yayın sitelerinde ve yerel videolarda seçilebilir altyazılar gösteren, arama için Yomitan ile çalışan ve geçerli satırı (ekran görüntüsü ve sesle birlikte) bir Anki kartına çeviren açık kaynaklı bir tarayıcı uzantısı ve web oynatıcıdır. Fushi'nin tarayıcı uzantısındaki yayın altyazısı bölümü onu referans almıştır.

[Language Reactor](https://www.languagereactor.com/), Netflix ve YouTube için çift altyazı, açılır sözlük ve otomatik duraklatmayla bilinen bir tarayıcı uzantısıdır. Ücretsiz bir katmanı ve daha fazla özellik sunan ücretli bir Pro sürümü vardır.

Fushi'den en büyük fark **nerede izlediğinizdir**:

- Çoğunlukla masaüstü tarayıcıda, yayın siteleri çevresinde çalışırlar;
- Fushi'nin video oynatıcısı yerel bir oynatıcıdır (mpv tabanlı). Animeyi diskinizden, bir NAS'tan, bir Jellyfin / Emby / Plex medya sunucusundan (bkz. [medya sunucuları](/faq/media-servers.tr)) veya eşleştirilmiş bir bilgisayardan oynatır; telefonlarda da çalışır. Aramak için altyazıdaki bir sözcüğe dokunun; [çift / ikincil altyazılar](/faq/secondary-subtitle.tr), altyazı listesi, geçerli satırı yeniden oynatma ve altyazı zamanlamasını hizalama vardır; oluşturulan kartlar satırın ekran görüntüsünü veya klibini ve özgün sesini otomatik olarak alır.
- Web videosu için Fushi'nin tarayıcı uzantısı, Netflix ve YouTube gibi sitelerin üzerine aranabilir Fushi altyazıları da bindirebilir ve altyazıları bir yan panele çekebilir.

**Birlikte kullanabilir miyim?** Evet. Yaygın bir bölüşüm: tarayıcıdaki yayınlar için asbplayer veya Language Reactor kullanmaya devam edin, indirdiğiniz animeler ve telefonda izleme için Fushi'yi kullanın. Yalnızca aynı sayfada iki altyazı katmanı ve iki Shift-arama uzantısı çalıştırmanın birbirine engel olduğunu unutmayın; sayfa başına birini seçin.

## Fushi ve Migaku

[Migaku](https://migaku.com/), abonelikle satılan ticari bir hepsi bir arada öğrenme aracıdır: tarayıcı uzantısı web sayfalarında ve videoda sözcük arama ile kart oluşturmayı üstlenir, kendi flash kart tekrar sistemi vardır ve hangi sözcükleri bildiğinizi takip edip bir içeriğin ne kadarını anlayacağınızı tahmin eder.

Fushi'nin farkı:

- **Maliyet ve açıklık**: Migaku ücretli ticari bir aboneliktir; Fushi ücretsizdir, kaynak kodu herkese açıktır ve uygulama içi satın alma yoktur.
- **Tekrarın yapıldığı yer**: Migaku'nun kendi tekrar sistemi vardır; Fushi'de de yerleşik [Fushi tekrarı](/faq/srs.tr) bulunur (RWKV / FSRS-7 planlaması, Anki .apkg içe ve dışa aktarma) ya da her kart kendi desteleriniz, şablonlarınız ve FSRS'inizle Anki'ye gidebilir.
- **İçerik odağı**: Fushi yerel içeriğe yakındır — yerel anime, EPUB hafif romanlar, manga OCR'ı, sesli kitaplar ve Windows'ta bir galge metin kancası.
- **Veri**: Fushi hesap gerektirmez ve verileriniz varsayılan olarak cihazlarınızda kalır (bkz. [Verilerim nerede saklanıyor?](/faq/data.tr)).

Migaku'da zaten tekrar biriktirdiyseniz, bunları Fushi için taşımanıza gerek yok; iki kart sistemi ayrıdır ve Fushi'nin oluşturduğu kartlar Fushi tekrarına veya Anki'ye gider.

## Fushi ve Anki'nin kendisi

Anki bir aralıklı tekrar yazılımıdır. Fushi'nin kendi tekrarı yerleşiktir ([Fushi tekrarı](/faq/srs.tr)); varsayılan tekrar yoludur ve Anki kurulumu gerektirmez. Alışkın olduğunuz için ya da özellikle AnkiDroid / AnkiMobile / masaüstü Anki istediğiniz için Anki'yi kullanmaya devam etmek isterseniz, Fushi yine de ona kart besler:

- Masaüstünde Fushi, Anki'ye AnkiConnect eklentisiyle, Android'de AnkiDroid'e, iOS'ta AnkiMobile'a bağlanır; Anki kurmadan doğrudan bir Anki eşitleme sunucusuyla eşitleme bile yapabilirsiniz (bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)).
- Arama açılır penceresindeki artıya dokunun; özgün cümle, ekran görüntüsü / video klibi, özgün ses ve sözcüğün telaffuzunu içeren bir kartınız olur; yerleşik Lapis şablonu tek dokunuşla kurulabilir.
- Aramalar Anki'de zaten bulunan sözcükleri tanır, böylece yinelenen kart oluşturmazsınız.
- Anki kart hedefi olduğunda tekrar, planlama ve FSRS Anki'de gerçekleşir; Fushi'nin ilk kurulum rehberi orada FSRS'i açmanızı hatırlatır.

Yani "Fushi mi Anki mi" bir seçim değildir: Fushi girdiyi ve kart oluşturmayı üstlenir, tekrar varsayılan olarak Fushi tekrarında ya da tercih ederseniz Anki'de yapılır (kart hedefi olarak birini seçersiniz ve .apkg kartları ikisi arasında taşır).

## Fushi'nin en iyi seçenek olmadığı durumlar

Dürüst olmak gerekirse bazı durumlara başka araçlar daha uygundur:

- **Tarayıcıda yalnızca makale okuyorsunuz**: Yomitan yeter; koca bir uygulama kurmaya gerek yok.
- **Çoğunlukla masaüstü tarayıcıda Netflix izliyorsunuz**: alıştığınız asbplayer / Language Reactor düzeni hâlâ iyi çalışır; Fushi'nin tarayıcı uzantısı denemeye değer ama şart değildir.

Öte yandan içeriğiniz çoğunlukla yerel anime, hafif roman, manga veya galge ise ya da telefonda bilgisayardakiyle aynı arama ve kart oluşturmayı istiyorsanız, Fushi tam da bunun için yapıldı. [İndirme sayfasından](/tr/download) kurun ve [ilk kurulum rehberini](/faq/onboarding.tr) izleyin — ilk kartınız birkaç dakika uzakta.
