---
title: "Fushi'yi iOS'a nasıl kurarım? iPhone'da neden Keşfet ve çevrimiçi kaynaklar yok?"
description: "iPhone / iPad için Fushi TestFlight üzerinden kurulur ve iOS 15.1 veya üstünü gerektirir. App Store inceleme kuralları gereği iOS sürümünde Göz at modülü yoktur: Keşfet sayfası, çevrimiçi manga / video / roman kaynakları ve indirme merkezi bulunmaz. Yerel olarak içe aktarılan hafif romanlar, mangalar ve animeler her zamanki gibi çalışır; sözcük arama ve kart oluşturma, Fushi tekrarı, medya sunucuları ve cihazlar arası bağlantı da mevcuttur; Oyunlar sayfası ise bir akış istemcisidir."
category: "Kurulum ve ayarlar"
order: 41.4
date: 2026-11-30
lang: tr
---

iPhone ve iPad'de Fushi **TestFlight** ile kurulur ve **iOS 15.1 veya üstünü** gerektirir. Arayüz, okuyucu ve oynatıcı diğer platformlardakiyle aynıdır; ancak App Store kuralları bazı özellik türlerini dışarıda bırakır. Aşağıda: önce nasıl kurulacağı, sonra nelerin eksik olduğu, nedeni ve nasıl aşılacağı.

## iPhone / iPad'e nasıl kurarım?

1. App Store'dan Apple'ın **TestFlight** uygulamasını kurun.
2. iPhone / iPad'inizde Fushi'nin herkese açık TestFlight davet bağlantısını açın: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) ([indirme sayfasındaki](/tr/download) iOS satırında da "TestFlight ile kur" yazar).
3. TestFlight'ta "Kabul Et" → "Yükle"ye dokunun; ardından Fushi ana ekranınızda görünür.
4. İlk açılışta karşılama sihirbazı başlar: dil ve temayı seçin, özellikleri belirleyin, önerilen paketi kurun ve "Nasıl tekrar edersin"i seçin. Varsayılan, iOS'ta da yerleşik olan **Fushi tekrarı**dır ve oluşturduğunuz kartlar doğrudan tekrara girer; bkz. [Anki olmadan tekrar edebilir miyim?](/faq/srs.tr)
   - **Anki kullanmaya devam etmek isterseniz**: bu adımda "Bunun yerine Anki kullan…"a dokunun; iOS'ta bu, AnkiMobile'a bağlanır; bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)

**Güncellemeler**: yeni sürümler TestFlight ile dağıtılır; genellikle diğer platformlardan birkaç gün sonra gelir (önce Apple'ın işleminden geçerler). Fushi'de **Ayarlar → Sistem ve hakkında**'ya gidip "Güncellemeleri kontrol et"e dokunun; yeni sürüm varsa sizi oraya götürüp güncellemenizi sağlayan bir "TestFlight'ı aç" düğmesi görünür. iOS uygulamanın içinden kurulum yapılmasına izin vermez, bu yüzden "Güncellemeleri otomatik yükle" anahtarı yoktur.

GitHub Releases'te ayrıca bir `fushi-<version>-ios.ipa` bulunur. Bu paket **imzasızdır** ve yalnızca uygulamaları kendi imzalayıp yan yükleyenler (sideload) içindir; diğer herkes TestFlight'ı kullanmalıdır. Yan yüklenen kurulum, TestFlight kurulumuyla aynı özelliklere sahiptir — aşağıdaki sınırlamalar onun için de geçerlidir.

## iOS'ta hangi özellikler eksik?

iOS sürümünde **Göz at** modülü yoktur. Somut olarak, iPhone / iPad'de şunların hiçbiri kullanılamaz:

| Eksik olan | Diğer platformlardaki karşılığı |
|---|---|
| **Keşfet** | Göz at modülündeki "Keşfet" sekmesi ve her kitaplık sayfasındaki (kitaplar, manga, video, oyunlar) "Keşfet" alt sekmesi; yerleşik harici keşif kaynakları ve video kaynak dizinleyicileri (adresini kendinizin girdiği sunucular — OPDS, AList / OpenList, Kavita, Audiobookshelf — etkilenmez; bunlara göz atılabilir, okunabilir ve cihaza indirilebilir) |
| **Çevrimiçi manga kaynakları** | Mihon uzantıları ve mokuro.moe cilt indirmeleri; bkz. [Mangayı çevrimiçi nasıl okurum ve kart için metni nasıl OCR'larım?](/faq/manga-online.tr) |
| **Çevrimiçi video kaynakları** | Aniyomi uzantıları; bkz. [Animeyi bir video kaynağı üzerinden nasıl izlerim?](/faq/anime-online.tr) |
| **Çevrimiçi roman kaynakları** | LNReader eklentileri |
| **İndirme merkezi** | Harici bir qBittorrent dahil BitTorrent / magnet / doğrudan bağlantı indirme kuyruğu |
| **Çevrimiçi müzik kaynakları** | Müzik modülünde üçüncü taraf müzik platformlarına bağlanan eklenti kaynakları ve yerleşik YouTube kaynağı (yerel kitaplığınız ve kendi Jellyfin / Subsonic sunucularınız her zamanki gibi çalışır) |
| **Blu-ray AACS şifre çözme** | Şifreli Blu-ray diskler doğrudan oynatılamaz (şifresi çözülmüş kopyalar ve şifresiz diskler her zamanki gibi oynatılır) |

Keşfet sayfasında bulunan "Yapay zekâ indirme" de yoktur; bkz. [Yapay zekâ indirme nedir?](/faq/ai-download.tr)

## Neden eksikler? iOS'un yapamamasından değil

Bunların hiçbiri teknik olarak imkânsız değildir — aynı kod Android, Windows ve macOS'ta çalışır. Sebep, **App Store inceleme yönergelerinin** bu tür özelliklere izin vermemesidir: yerleşik üçüncü taraf içerik dizinleri ve torrent kaynakları, çalışma zamanında rastgele üçüncü taraf uzantı depolarını yükleyen içerik kaynağı ana makineleri (Mihon / Aniyomi uzantıları, LNReader eklentileri — eklentilerin kendisi üçüncü taraf koddur), genel amaçlı BitTorrent / magnet indiricileri ve disklerdeki kopya korumasının kaldırılması, uygulamaların reddedilmesine yol açar.

Bu yüzden Fushi, iOS sürümünden tam olarak bu yetenekleri çıkarır, başka hiçbir şeyi değil; diğer dört platform bir mağaza üzerinden dağıtılmaz ve hiç etkilenmez. Belirleyici olan "bu iOS mu?" sorusudur; TestFlight ile mi yoksa yan yükleyerek mi kurduğunuz fark etmez.

## iOS neleri koruyor?

Bu tablo dışında her şey diğer platformlardaki gibi çalışır:

- **Yerel içe aktarma, okuma ve oynatma**: EPUB hafif romanlar, manga, yerel videolar ve animeler ile sesli kitaplar içe aktarılabilir; okuyucu, video oynatıcı, dokunarak sözcük arama ve çift dilli altyazılar hep orada.
- **Dosyalar uygulamasından içe aktarma** (3.4.0'dan beri): Dosyalar uygulamasında dosyaları iPhone'umda (veya iPad'imde) › Fushi altındaki Kitaplar / Manga / Video klasörüne koyun, sonra Fushi'ye dönüp içe aktarma sayfasında "Dosyalar uygulamasından içe aktar"a dokunarak hepsini tek seferde içe aktarın; bir bilgisayarda iTunes Dosya Paylaşımı ile Fushi klasörünün en üst düzeyine kopyalanan dosyalar, Fushi size sorduktan sonra içe aktarılır.
- **Sözlükler ve kart oluşturma**: sözlük içe aktarma, önerilen paket, sözcük arama penceresi ve tek dokunuşla kartlar (cümle, ekran görüntüsü ve orijinal sesle); bkz. [Kurdum — anime izlerken nasıl kart oluştururum?](/faq/first-card.tr)
- **Fushi tekrarı**: tekrar etmenin varsayılan yolu; yerleşik aralıklı tekrar iOS'ta da çalışır ve oluşturduğunuz kartlar doğrudan tekrara girer; bkz. [Anki olmadan tekrar edebilir miyim?](/faq/srs.tr). Anki kullanmaya devam etmek isterseniz **Ayarlar → Kart Oluşturma** altında "Kart hedefi"ni Anki'ye çevirin ve kartları AnkiMobile'a oluşturun.
- **Medya sunucuları**: Jellyfin / Emby / Plex'e her zamanki gibi bağlanın, göz atın ve oynatın; bkz. [Jellyfin, Emby ve Plex nedir?](/faq/media-servers.tr)
- **Fushi cihazlar arası bağlantı**: bir bilgisayarla veya [Fushi sunucusuyla](/faq/server.tr) eşleşip medya kitaplığına göz atabilir, ondan akış yapabilir, ilerlemeyi ve yedekleri eşitleyebilirsiniz.
- **Oyunlar sayfası bir akış istemcisidir**: Galgame metin / ses yakalama yalnızca Windows'ta vardır; iPhone / iPad'de "Oyunlar" sayfası eşleşmiş Windows bilgisayarların oyun kitaplıklarını listeler, bir oyunu uzaktan başlatmanızı sağlar ve size akış olarak aktarır; kartlar bilgisayarda oluşturulur.

## Peki iPhone'da çevrimiçi içeriği nasıl izlerim?

En rahat yol, "kaynak" olmayı başka bir cihaza bırakıp iPhone'un yalnızca izlemesidir:

1. Kitapları, mangaları ve animeleri yerel bir kitaplığa almak için Windows / Mac bilgisayarda Fushi'nin çevrimiçi kaynaklarını veya indirme özelliklerini kullanın; bir NAS'ınız varsa üzerindeki [Fushi sunucusu](/faq/server.tr) de sizin yerinize indirip içe aktarabilir.
2. O bilgisayarı veya sunucuyu ana makine yapın ve iPhone'u [Fushi cihazlar arası bağlantı](/faq/interconnect.tr) ile onunla eşleştirin (iPhone istemcidir); ardından kitaplığa göz atın, akış yapın ve ilerlemeyi doğrudan iPhone'da eşitleyin.
3. Ya da içeriği kendi Jellyfin / Emby / Plex'inize koyup iPhone'da medya sunucusu olarak izleyin.

Böylece iPhone'daki her şey, inceleme kurallarının kısıtladığı alanın dışında "kendi kitaplığınız" olur; sözcük arama ve kart oluşturma da tamamen aynı çalışır. Tüm platformlara genel bakış için bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr); diğer platformlardaki kurulumlar için bkz. [Fushi'yi Android'e nasıl kurarım?](/faq/android-install.tr) ve [Fushi'yi macOS'a nasıl kurarım?](/faq/macos-install.tr)
