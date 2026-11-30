---
title: "Tarayıcıda sözcükleri nasıl ararım? Shift ile arama nedir?"
description: "Fushi tarayıcı uzantısı kuruluyken Shift tuşunu basılı tutup fareyi herhangi bir web sayfasındaki sözcüğün üzerine getirdiğinizde Fushi'nin sözlüğü açılır; tek tıkla Fushi tekrarına (veya Anki'ye) kart oluşturabilirsiniz — Yomitan ile aynı alışkanlık. Uzantı Windows, macOS ve Linux'ta Chrome / Edge gibi Chromium tarayıcılarda, Android'de ise Vivaldi'de çalışır; ya da web sayfalarındaki sözcüklere dokunarak arama yaptığınız Fushi'nin yerleşik Tarayıcı'sını kullanabilirsiniz. Kurulum adımları dahildir."
category: "Tarayıcı uzantısı"
order: 110
date: 2026-11-30
lang: tr
---

## Önce, "Shift ile arama"

Fushi'nin okuyucusunda ve video oynatıcısında bir sözcüğü **dokunarak** ararsınız. Ancak bir web sayfasında tıklama bağlantıları açar, düğmelere basar ve metni seçer; bu yüzden arama hareketi olamaz. Tarayıcı arama araçları ([Yomitan](https://yomitan.wiki/), eski adıyla Yomichan) farklı bir alışkanlık benimsedi:

> **Shift'i basılı tutup fareyi sözcüğün üzerine getirin** — sözlük açılır; Shift'i bırakın veya fareyi uzaklaştırın, kapanır. Tıklamak yok, seçmek yok.

Yomitan kullanıcılarında bu kas hafızasına yerleşmiştir; ilk kez deneyenler uzantının bozuk olduğunu sanır — oysa Shift'i bekliyordur.

Fushi'de üç yer, üç tetikleyici:

| Nerede | Nasıl |
|---|---|
| Uygulama içi okuyucu, video / anime altyazıları, manga | Sözcüğe **dokunun** (masaüstünde Ayarlar → Arama altında "Üzerine gelince ara" seçeneğini de açabilirsiniz — fareyi bir sözcüğün üzerinde bekletmek onu arar) |
| Fushi'nin yerleşik "Tarayıcı" modülündeki web sayfaları | Sözcüğe **dokunun** (araç çubuğundaki "Dokunarak arayın" anahtarı) |
| Uzantının yayın sitelerindeki videoların üzerine yerleştirdiği **Fushi altyazıları** | **Dokunma** ve **Shift ile üzerine gelme** ikisi de çalışır (uzantının ayarlarında bindirme altyazılar için otomatik aramayı açarsanız Shift'e gerek kalmaz) |
| Tarayıcı uzantısı (herhangi bir web sayfasındaki metin) | **Shift ile üzerine gelme** |

## Tarayıcı uzantısı: her web sayfasında arama

Fushi, uygulamanın sözlükleriyle herhangi bir web sayfasında sözcük aramanızı ve kart oluşturmanızı sağlayan kendi tarayıcı uzantısıyla gelir. Bilgisayarlarda (Windows / macOS / Linux) Chrome / Edge gibi Chromium tarayıcılara kurulur; Android'de Vivaldi'ye kurulur (Android için Chrome uzantıları desteklemez); iOS'ta uzantı yoktur — uygulamanın yerleşik Tarayıcı'sını kullanın.

### Kurulum

**Ayarlar → Yerel hizmetler → Uzantı**, sayfadaki kurulum kılavuzunu izleyin (aşağıdaki adımlar bilgisayarlar içindir):

1. **Uzantı dosyalarını hazırla** düğmesine basın. Fushi arama hizmetini (Fushi API sunucusu) açar, uzantıyı yerel olarak açar ve klasör yolunu panoya kopyalar.
2. Adres çubuğuna `chrome://extensions` yazın (Edge'de `edge://extensions`).
3. Sağ üstteki **Geliştirici modu**'nu açın.
4. **Paketlenmemiş öğe yükle**'ye basın, kopyalanan yolu yapıştırın ve o klasörü seçin.
5. Fushi'ye dönüp **Bağlantıyı kontrol et**'e basın; "Uzantı bağlandı" yazıyorsa işlem tamamdır. Başka bir şey ayarlamanız gerekmez — bağlantı bilgileri otomatik yazılır.

**Android**: ilk iki adım "Vivaldi'yi kurun" ve "Vivaldi'de adres çubuğundaki Uzantılar düğmesine dokunun, Uzantıları yönet'i seçin, ardından Geliştirici modu'nu açın" olur; uzantı dosyaları Download › Fushi içine gider (Fushi'nin tüm dosyalara erişimi olmalıdır). Uzantı, o telefondaki Fushi ile konuşur; bu yüzden arama yaparken Fushi'yi arka planda çalışır durumda tutun.

Emin olmak için **Test sayfasını aç**'a basın: Fushi'nin kendisinin sunduğu bir sayfadır; sağ üstteki uzantı simgesi bir panel açmalı ve örnek cümledeki bir sözcüğün üzerinde Shift'i basılı tutmak sözlüğü açmalıdır.

### Kullanım

- **Shift'i basılı tutup fareyi bir sözcüğün üzerine getirin** → uygulamadakiyle aynı sözlük açılır penceresi (aynı sözlükler, aynı düzen).
- Kart oluşturmak için açılır penceredeki **artı**'ya basın; cümlenin tamamı alınır ve kart, **Ayarlar → Kart Oluşturma** altındaki **Kart hedefi** ayarına göre [Fushi tekrarına](/faq/srs.tr) (varsayılan) veya bağladığınız Anki'ye gider.
- Tanımda bilmediğiniz başka bir sözcük mü var? Üzerine Shift ile gelin — aramalar iç içe geçebilir.
- Açılır pencere boyutu **Ayarlar → Arama** altındadır ("Uzantı açılır penceresi maks. genişlik / yükseklik") ve uygulama içi pencereden farklı olabilir.

### Kurulmuyor / tepki vermiyor

- **"Arama sunucusu kapalı"**: uzantı sayfasında "Fushi API sunucusu"nu açın veya "Uzantı dosyalarını hazırla"ya yeniden basın.
- **19633 numaralı bağlantı noktası kullanımda**: büyük olasılıkla daha önce kurduğunuz bir Yomitan'ın başlattığı yomitan-api bileşeni (bir Python işlemi). Fushi size bildirir; o işlemi doğrudan sonlandırın veya Yomitan'ın gelişmiş ayarlarında Yomitan API'sini kapatıp Fushi'nin sunucusunu yeniden başlatın.
- **"Tarayıcıda yüklü uzantı en son sürüm değil"**: bir Fushi güncellemesi uzantı dosyalarını yeniledi; `chrome://extensions` sayfasında uzantının "Yeniden yükle" düğmesine basın.
- **Bazı sayfalarda sözcük alınmıyor**: canvas üzerine çizilmiş veya görüntülere gömülmüş metni (bazı manga siteleri, PDF önizlemeleri) uzantı okuyamaz — beklenen bir durumdur.
- Fushi'yi kapatmak uzantının bağlantısını keser — uzantı, yerel Fushi'nizdeki sözlüklere sorar.

## Web videosu: uzantının Fushi altyazıları

Yayın sitelerinde, YouTube'da ve benzerlerinde uzantı, doğrudan tarayıcıda izlemenizi ve arama yapmanızı sağlar:

- **Videoda Fushi altyazılarını göster**: geçerli altyazı izi videonun üzerine yerleştirilir; bir sözcüğe dokunun veya Shift ile üzerine gelin, aranır. Altyazıları istediğiniz yere sürükleyin ve yeniden boyutlandırın; YouTube'un otomatik altyazıları gibi sözcük sözcük altyazılarda "sitenin yerel altyazılarını değiştir" tüm cümleleri gösterir. Altyazı görünümü (yazı tipi, renk, arka plan), Fushi'nin yazı tipi kitaplığındaki yazı tipleri dahil, uzantının ayarlarından yapılır.
- **Altyazı kenar çubuğu**: Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japonya) ve Prime Video'da bölümün tüm altyazıları otomatik olarak altyazı listesine alınır — araç çubuğu menüsünden açın ve oraya atlamak için bir satıra tıklayın; diğer siteler genel yakalama kullanır. Sitenin oynatıcı denetimlerinde bir Fushi düğmesi de vardır.
- **Site Japonca altyazı vermiyor mu?** Uzantının altyazı panelinde çevrimiçi altyazı arayın (Jimaku / OpenSubtitles / AJATT) veya videonun üzerine bir SRT / ASS / VTT dosyası sürükleyin.
- **Kart oluşturma**: arama penceresinden kart oluşturun, kart kuyruğa girer; ardından kuyruktaki kartları uzantı menüsünden oluşturun (o satırın görseli ve sesiyle).
- Web'de video izlemek Fushi'deki daldırma sürenize sayılır.

Uzantıyı kurmak istemiyorsanız video sitesini Fushi'nin kendi **Tarayıcı**'sında (alt çubuk) açın: izleme sayfası Fushi altyazıları, aramalar ve izleme ilerlemesiyle Fushi'nin oynatıcısına devredilir; bkz. [Fushi ile YouTube'dan Japonca öğrenebilir miyim](/faq/youtube.tr).

## Zaten Yomitan mı kullanıyorsunuz?

İkisi bir arada kalabilir veya yalnızca birini tutabilirsiniz:

- İsterseniz **web sayfaları için Yomitan'ı tutun** — Fushi'nin uzantısı yalnızca bir alternatiftir; ikisi de Shift kullanır, dolayısıyla ikisi kuruluyken iki açılır pencere görürsünüz; web aramaları için birini tutun.
- **yomitan-api protokolünü konuşan araçların** (GameSentenceMiner ve benzerleri) Fushi'nin sözlüklerine sorması için: **Ayarlar → Yerel hizmetler** altında Fushi API sunucusunu açın (bağlantı noktası 19633, isteğe bağlı anahtar) ve aracı ona yönlendirin.
- Textractor / LunaTranslator / mpv gibi metin yakalama araçları, metni doğrudan Fushi'nin "Texthooker (metin al)" özelliğine gönderebilir (Ayarlar → Arama altındaki "Harici entegrasyonlar" grubunda onların WebSocket'ine bağlanın); böylece sözcük sözcük arama ve kart oluşturma Fushi içinde yapılır — texthooker sayfası + Yomitan gerekmez.

## Tarayıcı dışında

- **Windows / macOS / Linux'ta genel arama**: herhangi bir uygulamada bir sözcüğü seçin ve "App-external lookup hotkey" tuşuna basın (**Ayarlar → Genel → Klavye ve oyun kumandası → Kısayollar → Genel (uygulama dışı)**); arama kartı farenin yanında açılır. macOS'ta ilk seferde Fushi'ye Erişilebilirlik izni verin. Aynı grupta "Öne getir ve arama sayfasını aç" da vardır.
- **Android'de genel arama**: başka bir uygulamada metni uzun basarak seçin, metin menüsünden (veya Paylaş üzerinden) Fushi'yi seçin; açılır pencere asıl uygulamanın üstünde durur. Sistem genelindeki yüzen top da çalışır.
