---
title: "Bilgisayarımdaki herhangi bir uygulamada sözcük arayabilir miyim? Fushi'nin genel arama özelliği, yüzen topu ve pano araması"
description: "Evet. Windows, macOS ve Linux'ta herhangi bir programda bir sözcüğü seçip Ctrl+Alt+D'ye (macOS'ta ⌘⌥D) basın: Fushi'nin arama kartı imlecin yanında açılır; iç içe aramalar, sözcük sesi ve tek dokunuşla Fushi tekrarına (veya Anki'ye) kart oluşturma sunar, ayrıca tüm cümleyi ve aramadan önceki son ses satırını da getirebilir. Yüzen top, uygulama dışında pano araması ve ekran OCR'ı ekler. Android sistemin metin menüsünü kullanır, web sayfaları için de tarayıcı uzantısı vardır."
category: "Sözcük arama ve sözlükler"
order: 124
date: 2026-11-30
lang: tr
---

Evet. Fushi'nin sözlükleri yalnızca kendi okuyucusu ve oynatıcısıyla sınırlı değildir: Fushi çalışırken tarayıcınızda, PDF görüntüleyicinizde, sohbet uygulamalarınızda, oyunlarda — metin seçebildiğiniz her programda — sözcük arayabilirsiniz ve açılan şey uygulamanın içindekiyle tamamen aynı arama kartıdır: aynı sözlükler, aynı vurgu (pitch accent) ve sıklık bilgisi, kart oluşturmak için aynı artı düğmesi.

Önce platformlar:

| Platform | Neler var |
|---|---|
| **Windows** | Genel arama kısayolu, uygulama dışında yüzen top (pano araması / ekran OCR), tarayıcı uzantısı |
| **macOS** | Windows ile aynı (ilk seferde "Erişilebilirlik" izni verin) |
| **Linux** | Windows ile aynı (3.4.0'dan beri; X11 oturumu gerekir — Flatpak, Wayland masaüstlerinde otomatik olarak XWayland üzerinden çalışır); ekran OCR'ı Steam Deck Oyun Modu'nda da çalışır |
| **Android** | Sistem metin menüsü / Paylaş ile arama, uygulama dışında yüzen top, tarayıcı uzantısı (Vivaldi) |
| **iOS** | Sistem uygulamaların diğer uygulamaların üzerinde açılmasına izin vermez, bu yüzden uygulama dışı arama yoktur; bunun yerine metni Fushi'nin arama sayfasına yapıştırın |

## Windows / macOS / Linux: metni seçin, kısayola basın

1. Herhangi bir programda **bir sözcüğü vurgulayın** ve seçili tutun.
2. **Ctrl+Alt+D**'ye basın (macOS'ta **⌘⌥D**).
3. Fushi seçimi alır ve **imlecin yanında** bir arama kartı açar.

Önemli noktalar:

- **Kart odağı çalmaz**: geçerli programın üstünde yüzer ama o program ön planda kalır; bu yüzden yazma ve oyun girdisi etkilenmez. Kartı kapatmak için Esc'ye basın veya kartın dışına tıklayın.
- **Tekrar basmak yeni seçimi arar**: başka bir sözcük seçip kısayola basın; kart önce kapanmadan yeni sözcüğe geçer.
- **Kartın içinde aramaya devam edebilirsiniz**: bir tanımdaki sözcüğe dokunun, sonraki kart yanında açılır; uygulama içi açılır pencere gibi katman katman inebilirsiniz (iç içe arama) — bkz. [Arama açılır penceresi nasıl çalışır?](/faq/lookup-popup.tr)
- **Ses ve kart oluşturma çalışır**: hoparlör sözcük sesini çalar, artı düğmesi **Ayarlar → Kart Oluşturma** altındaki **Kart hedefi** ayarına göre [Fushi tekrarına](/faq/srs.tr) (varsayılan) veya Anki'ye giden bir kart oluşturur; sözcük zaten eklenmişse ✓ düğmesi kartın üzerine yazmanıza, Fushi tekrarında görüntülemenize / açmanıza (Anki kullanıyorsanız Anki'de açmanıza) veya yinelenen bir kart eklemenize izin verir.
- **Fushi çalışıyor olmalı**: aramalar ana Fushi işlemindeki sözlükleri kullanır; Fushi'den çıkarsanız kısayol da kalmaz. Simge durumuna küçültülmüş veya arka planda olması sorun değildir.

### Kısayolu değiştirme, fare yan düğmelerini veya oyun kumandasını kullanma

**Ayarlar → Genel → Klavye ve oyun kumandası → Kısayollar → Genel (uygulama dışı)** altında üç giriş vardır:

- **Uygulama dışı arama kısayolu** (App-external lookup shortcut): yukarıdaki eylem, varsayılan olarak Ctrl+Alt+D. Başka bir kombinasyonla değiştirin veya bir **fare yan düğmesi** (geri / ileri) atayın — fare tetikleyicileri yalnızca yan düğmeleri kabul eder, çünkü diğer düğmeler başka uygulamalarda normal anlamlarını korur ve reddedilir. Oyun kumandası düğmeleri de atanabilir (varsayılan olarak yok, çünkü atama sayfa içi kumanda denetimlerine göre önceliklidir).
- **Öne getir ve arama sayfasını aç**: varsayılan olarak Ctrl+Alt+F. Seçim almaz; yalnızca Fushi'nin ana penceresini arama sayfasında öne getirir, böylece yazabilir veya yapıştırabilirsiniz.
- **Ekran OCR (her yerde)**: varsayılan olarak Ctrl+Alt+O — yüzen toptaki "Ekran OCR" ile aynı şey (aşağıya bakın), yalnızca önce topa tıklamanız gerekmez.

macOS'ta üçünde de Ctrl yerine ⌘ kullanılır.

Karşılama sihirbazında bunu gösteren ve şu anda atanmış tuşu belirten bir "Fushi dışında arayın" adımı vardır.

### Tüm cümleyi birlikte getirme: Seçim bağlamını yakala

Varsayılan olarak kısayol yalnızca seçtiğiniz karakterleri alır (Fushi, seçimi okumak için bir kopyalama simüle eder). **Ayarlar → Arama → Arama tetikleyicisi** altında "**Seçim bağlamını yakala**" seçeneğini açarsanız Fushi, ön plandaki uygulamadan seçimin çevresindeki metni de okur, arama kartında geçerli cümleyi gösterir ve kart oluştururken bunu örnek cümle olarak kullanır (Windows / macOS / Linux).

Varsayılan olarak kapalıdır: başka programların pencerelerindeki metni okur, bu da gizlilik açısından hassastır; bu yüzden yalnızca istiyorsanız açın. Metinlerini erişilebilirlik arayüzleriyle sunmayan programlar otomatik olarak yalnızca seçimi aramaya geri döner.

### Sesi birlikte getirme: Diğer uygulamaların sesini yakala

Bir yayın izlerken, mobil oyun oynarken veya radyo dinlerken bir şey ararsanız, çoğu zaman o satırın sesini de istersiniz. **Ayarlar → Yüzen top** içindeki "Oyun sesi" grubunda "**Diğer uygulamaların sesini yakala**" seçeneğini açın (Windows ve Android 10+): Fushi son 60 saniyelik sesi bellekte tutar ve uygulama dışı aramalardan (kısayol, yüzen top, ekran OCR) oluşturulan kartlar, aramadan hemen önceki ses satırını cümle sesi olarak alır; kart oluşturmadan önce istediğiniz satırın çevresindeki iki ucu sürükleyerek cümle sesini ayarlayabilirsiniz. Windows sistem karışımını kaydeder; Android her açışınızda ekran paylaşımını onaylamanızı ister. Bazı oyunlar yakalamayı engeller ve sessizlik kaydeder.

### macOS: önce "Erişilebilirlik" izni verin

macOS, diğer uygulamalarda seçili metni okumak için Erişilebilirlik erişimi ister; bu olmadan kısayol, panodaki geçerli metni arar. Fushi bunu kısayola ilk bastığınızda ister; ayrıca **Ayarlar → Arama → Arama tetikleyicisi** altındaki "**Uygulama dışı arama için Erişilebilirlik izni ver**" seçeneğini kullanabilirsiniz. Sistem Ayarları'nda Gizlilik ve Güvenlik > Erişilebilirlik altında Fushi'yi etkinleştirin, sonra kısayola tekrar basın.

### Kartı ekran görüntülerinden, kayıtlardan ve yayınlardan uzak tutma

**Ayarlar → Arama → Açılır pencere** altındaki "**Ekran yakalamayı engelle**", arama açılır penceresini ekran görüntülerinin, ekran kaydının ve canlı yayının dışında tutar (Windows / macOS). Varsayılan olarak kapalıdır, yani ekran görüntüleri kartı yakalar; yayın yaparken veya eğitim kaydederken izleyicilerin aramalarınızı görmesini istemiyorsanız açın.

## Uygulama dışındaki yüzen top: pano araması, ekran OCR

Bazı metinler seçilemez ya da bir düğmeye dokunmayı tercih edersiniz. **Ayarlar → Yüzen top** altında "**Diğer uygulamaların üzerinde göster**" seçeneğini açın; Fushi'den ayrıldıktan sonra da top diğer programların üzerinde yüzmeye devam eder. Genişletildiğinde şu düğmeleri içerebilir:

- **Uygulama dışı arama**: ön plandaki programda şu anda seçili olan metni arar — kısayolla aynı şeydir.
- **Panoyu ara**: panodaki metni okur ve topun yanında bir arama kartı açar. "Önce kopyala, sonra ara" için kullanışlıdır — örneğin Textractor gibi bir araç oyun satırlarını panoya kopyaladığında, topa tek dokunuş onları arar.
- **Ekran OCR**: topun bulunduğu ekranı yakalar, sistemin yerleşik metin tanımasıyla metni bulur ve üstüne ekranın dondurulmuş bir kopyasını serer; böylece **karakterlere dokunarak arama yapabilirsiniz**. Görsellerdeki metin, oyun ekranları, video kareleri ve seçemediğiniz arayüz metinleri bu şekilde çalışır.
- **Ara**: Fushi'yi öne getirir ve arama sayfasını açar.
- **Fushi'yi aç**, şimdi eşitle vb.

İlk üç arama düğmesi için "Arama" modülünün açık olması gerekir (**Ayarlar → Gezinme ve ana sayfa → Özellik modülleri**). Topun düğmeleri her bağlam için ayrı ayrı seçilir (kitap okuyucusu, manga okuyucusu, video oynatıcı, diğer sayfalar, uygulama dışı).

Fushi'nin **panoyu arka planda izlemediğini** unutmayın: panoyu yalnızca "Panoyu ara" düğmesine dokunduğunuzda bir kez okur. Kopyalanan her satırın otomatik göründüğü bir oyun kurulumu için aşağıda anlatılan metin kancasını kullanın.

## Android: metin menüsü ve yüzen top

Android, seçili metni Fushi'ye metin menüsü veya Paylaş sayfası aracılığıyla iletir:

1. Başka bir uygulamada **bir sözcüğe uzun basın** ve tutamaçları sözcüğü kapsayacak şekilde ayarlayın.
2. Metin menüsünde **Fushi**'ye dokunun veya Paylaş'a dokunup Fushi'yi seçin.
3. Arama diğer uygulamanın üstünde açılır; geri dönmek için kapatın. İç içe aramalar, ses ve kart oluşturma burada da çalışır.

Android'de de uygulama dışında bir yüzen top vardır: **Ayarlar → Yüzen top** altında "Diğer uygulamaların üzerinde göster" seçeneğini açın; ekranda kalması için diğer uygulamaların üzerinde görüntüleme izni gerekir. Android'de top "Uygulama dışı arama" (ana uygulamaya girmeden arama çubuklu bir arama penceresi açar), "Panoyu ara", "Ekran OCR" ve "Fotoğrafla arama" (basılı bir kitabın, bir tabelanın veya başka bir cihazın ekranının fotoğrafını çekin, sonra metne dokunun) seçeneklerini sunar.

## Tarayıcılar, oyunlar ve diğer araçlar

- **Web sayfaları**: Fushi'nin tarayıcı uzantısıyla (bilgisayarda Chrome, Edge ve diğer Chromium tarayıcıları, Android'de Vivaldi) herhangi bir sayfada Shift tuşunu basılı tutup bir sözcüğün üzerine gelin — ya da sayfayı Fushi'nin yerleşik Tarayıcı modülünde açın ve sözcüklere dokunun; kurulum adımları [Tarayıcıda sözcükleri nasıl ararım?](/faq/browser-lookup.tr) yazısındadır. Sözlüklerini genel arama ile paylaşır ve web sayfalarında kısayoldan daha akıcıdır.
- **Galgame'ler**: Windows'ta Fushi oyunun diyaloglarını doğrudan yakalayabilir ve bir katman üzerinde sözcüklere dokunup kart oluşturmanıza izin verir; bkz. [Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr)
- **Textractor / LunaTranslator / mpv gibi metin yakalama araçları**: **Ayarlar → Arama** içindeki "Harici entegrasyonlar" grubunda yer alan "Texthooker (metin al)" onların WebSocket'ine bağlanır; satırlar Fushi'ye gönderilir ve orada sözcüklere dokunarak arama yaparsınız.
- **GameSentenceMiner gibi yomitan-api protokolünü konuşan araçlar**: Fushi sözlüklerini sorgulamaları için **Ayarlar → Yerel hizmetler** altındaki "Fushi API sunucusu" seçeneğini açın.
- **Anki kartlarında sözlük çapraz başvuruları**: kart oluştururken Fushi, tanımlardaki sözlük içi bağlantıları `fushi://lookup` bağlantılarına çevirir; Windows ve Android'de birine tıklamak Fushi'yi açar ve o sözcüğü arar.

## Sık karşılaşılan sorunlar

- **Kısayol hiçbir şey yapmıyor**: Fushi'nin çalıştığından ve "Arama" modülünün kapalı olmadığından emin olun; kısayol başka bir programla çakışıyor olabilir — Ayarlar → Genel → Klavye ve oyun kumandası → Kısayollar → Genel (uygulama dışı) altında başka bir kombinasyon seçin.
- **Başka bir sözcüğü / en son kopyaladığımı arıyor**: bazı programlar simüle edilen kopyalamaya yanıt vermez, bu yüzden seçim yakalanamadı. Başka bir programı deneyin ya da elle kopyalayıp yüzen toptaki "Panoyu ara" düğmesini kullanın.
- **macOS'ta yalnızca panoyu arıyor**: Erişilebilirlik izni verilmemiş; yukarıya bakın.
- **Kartta örnek cümle yok**: "Seçim bağlamını yakala" varsayılan olarak kapalıdır; açıksa ve yine de bir şey yoksa o program çevresindeki metni sunmuyordur.
- **Ekran OCR metni tanımıyor**: sistemin metin tanıması çok küçük metinlerde, süslü yazı tiplerinde ve düşük kontrastta zorlanır; metin seçilebiliyorsa kısayolu tercih edin.
- **Linux'ta kısayol araması veya yüzen top görünmüyor**: bunlar için X11 oturumu gerekir. Kendi derlemeniz veya tar.gz için Wayland masaüstünde Fushi'yi `GDK_BACKEND=x11` ile başlatın (Flatpak bunu zaten yapar); platform farkları [Hangi platformlar destekleniyor?](/faq/platforms.tr) yazısındadır.
