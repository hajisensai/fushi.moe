---
title: "Seslendirilmiş manga nedir? Fushi'de bir manga cildini çok sesli bir sesli sürüme nasıl dönüştürür ve okurken dinlerim?"
description: "Seslendirilmiş manga, Fushi 3.4'te yeni: rafta yerel bir manga cildine uzun basın ve “Sesli manga atölyesi”ni açın. Diyalogları OCR ile tanır, yapay zekâ sayfaları okuyarak her repliği kimin söylediğini etiketler, her karaktere bir TTS sesi atamanıza izin verir ve cildin tamamını üretir; ardından satır satır inceleyip yeniden yapabilirsiniz. Satırlar ayrıca aynı eserin eşleşen bir sesli kitabını yeniden kullanabilir veya bir drama CD'sinden / anime ses parçasından kesilebilir. Sonra manga okuyucusunda “Sesli oku”ya basarak okurken dinleyin; oluşturduğunuz kartlar seslendirilmiş satırı taşır. Beş platformda da çalışır; yapay zekâ etiketlemesi için görsel destekleyen bir modele sahip kendi yapay zekâ sağlayıcınız gerekir."
category: "Manga"
order: 74
date: 2026-11-30
lang: tr
---

Seslendirilmiş manga, bir manga cildini **sesli bir sürüme** dönüştürür. Oynatma sayfa sayfa ilerler ve her konuşma balonunu okunurken vurgular. Farklı karakterler farklı seslere sahip olur; diyalogsuz sayfalar ise çizime bakabilmeniz için ekranda kısa bir süre kalır. Hazır olduktan sonra okurken dinleyebilirsiniz. Satırlardaki sözcükler dokununca yine aranabilir ve karta eklenebilir; kart da o satırın ses kaydını taşır.

Bu özellik 3.4 sürümüyle geldi. Açmak için rafa gidin ve **bir manga cildine uzun basın (veya sağ tıklayın) → “Sesli manga atölyesi”**. Masaüstünde manga kenar çubuğundaki hızlı görünüm de sesi henüz olmayan ciltler için bir “Ses Ekle” düğmesi gösterir ve aynı atölyeyi açar.

## Önce neler gerekir

| Ne | Notlar |
|---|---|
| **Yerel bir manga cildi** | Yalnızca **yerel ciltler** çalışır ([yerel manga içe aktarma](/faq/manga-local.tr) bölümüne bakın). İndirilmemiş çevrimiçi bölümler seslendirilemez. |
| **Diyalog metni (OCR)** | Atölyenin ilk adımı tüm cilt üzerinde OCR çalıştırır ve zaten yapılmış sayfaları atlar. Tanıma kötüyse [manga OCR'ı yanlış okuduğunda](/faq/manga-ocr-tips.tr) bölümüne bakın. |
| **Bir yapay zekâ sağlayıcısı** (yalnızca “yapay zekâ etiketleme + sentez” yolu için) | **Ayarlar → Yapay zeka** altında bir sağlayıcı kurun ve “Manga ses yönetimi” özelliğine atayın. Model görselleri kabul etmelidir. Bir cildi etiketlerken Fushi, metin bulunan her sayfayı küçültülmüş JPEG olarak, OCR metniyle birlikte bu sağlayıcıya gönderir ve sağlayıcı sizden kendi ücretlerine göre ücret alır. Fushi ilk seferde onayınızı ister ve her çalıştırmadan önce yaklaşık istek sayısını gösterir. Reddederseniz hiçbir şey yüklenmez. |
| **TTS sesleri** (yalnızca sentez için) | Sesli kitap sesli okumasında kullanılan seslerin aynısı: sistem sesi, Microsoft Edge gibi çevrimiçi hizmetler ve kendi makinenizde ya da yerel ağınızda çalışan VOICEVOX, GPT-SoVITS veya Irodori-TTS gibi hizmetler. Bilgisayarda Fushi, Irodori-TTS'yi sizin için tek adımda da kurabilir (64 bit Windows, Apple silicon Mac veya 64 bit Linux). Motorların nasıl farklılaştığı ve nasıl kurulacakları: [sesli okuma sesleri ve yerel TTS motorları](/faq/tts-voices.tr). |

Atölyenin kendisi Windows, macOS, Linux, Android ve iOS'ta çalışır. Kullanabileceğiniz sesler platforma göre değişir. Yerel Irodori-TTS yalnızca masaüstünde bulunur; bu yüzden telefonlar genellikle sistem sesine, çevrimiçi seslere veya yerel ağdaki başka bir makinede çalışan bir hizmete güvenir.

## Bir cilde ses vermenin üç yolu

Her eser için farklı bir yol seçebilirsiniz:

1. **Yapay zekâ etiketleme + sentez**: genel yol, sonraki bölümde ayrıntılı anlatılır.
2. **Sesli kitabı yeniden kullanma**: özgün romanın sesli kitabı kitaplığınızdaysa ve hizalanmışsa, “Sesli kitap kaynağı” → “Sesli kitap ekle” ile ekleyin. Fushi her manga satırını romanda arar ve bulduğu her satır için kaydın o bölümünü kullanır. “Ses kaynağı politikası”nın üç ayarı vardır: **Önce sesli kitap** (bulunan yerde kaydı kullanır, kalanı sentezler), **Yalnızca sesli kitap** (bulunamayan satırlar sessiz kalır) ve **Yalnızca sentezle**. Yerel Irodori motoru kuruluysa sentezlenen satırlar sesli kitap anlatıcısının sesini kullanır. Bu yol bir performans metni de gerektirir; bu yüzden önce cildi etiketleyin.
3. **Drama / anime ses parçası**: “Drama / anime ses parçası” altında drama CD parçalarını veya anime videolarını oynatma sırasıyla ekleyin ve “Yazıya dök ve eşleştir”e basın. Fushi konuşmayı cihazınızda yazıya döker ve cilde sayfa sayfa eşleştirir; böylece oynatma sırasında sayfalar kendiliğinden döner. Eşleşmeyen bölümler yine çalar, yalnızca vurgusuz. Bu yol cihaz üzerinde konuşma tanıma modelini (ilk seferde Ayarlar'dan indirilir) ve FFmpeg'i gerektirir, ancak **yapay zekâ sağlayıcısı gerektirmez**.

Atölyedeki ve kitap kartı menüsündeki “Manga sesini içe aktar”, elinizde hazır bulunan bir ses bildirimini kaydeder.

## Yapay zekâ etiketleme + sentez, adım adım

Atölye, geniş ekranlarda yan çubukta, dar ekranlarda üstte olmak üzere her biri güncel ilerlemesiyle dört adım gösterir:

1. **Satırları tanı**: tüm cilt için OCR. Sayfadan ayrılırsanız arka planda çalışmaya devam eder.
2. **Performans senaryosu**: “Bu cildi açıklamala”ya basın. Yapay zekâ sayfa görsellerine bakar ve her satırın **konuşanını**, **türünü** (anlatım, düşünce, konuşma, bağırma, mırıldanma, atla…), **tonunu** ve **okuma sırasını** işaretler. OCR çoğu zaman metin bloklarını okuma sırasının dışında döndürür; bu adım onları sıraya koyar. Ses efektleri ve elle yazılmış notlar atla olarak işaretlenir. Birden çok ciltli bir seride “Tüm seriyi açıklamala” karakterleri bir ciltten diğerine taşır. Ardından “Sayfadaki satırları incele”yi kullanın; bu, önce “bilinmeyen” konuşanları ve yapay zekânın “Düşük güven” diye işaretlediği satırları listeler; konuşanları özgün sayfaya bakarak düzeltin. **Düzenlediğiniz satırlar cilt yeniden açıklandığında korunur.**
3. **Karakterler ve sesler**: “Ses ata”ya basın ve anlatım dahil her karakter için bir ses seçin. Seçimler varsayılan olarak **tüm seri** için kaydedilir; sonraki ciltler bunları otomatik alır. Yalnızca geçerli cildi değiştirmek için “Yalnızca bu cilt”i açın.
4. **Önizle ve dışa aktar**: hepsini sentezlemek için “Bu cildi oluştur”a veya “Tüm seriyi çalıştır”a basın. Ardından satırları stüdyoda tek tek dinleyin.

### Tek tek satırları inceleme ve yeniden yapma

- **Bir satır yanlış duyuluyor**: konuşanı, türü, tonu ve yoğunluğu değiştirmek için “Bu satırın sesini düzenle”yi açın. Ayrıca talimat kabul eden seslerin canlandıracağı bir “Söyleyiş notu” (örneğin 「おずおずと」) yazabilir veya bir OCR yazım hatasını düzeltmek için “Okunacak metni yazın”ı kullanabilirsiniz. Yalnızca o satır yeniden üretilir, cildin tamamı değil.
- **Başka bir yorum istiyorsunuz**: “Yeni tohum” yeni bir sürüm üretir; sonra bunu “Koru” veya “Geri döndür” yapabilirsiniz.
- **Sentezlenemeyen satırlar** “Seslendirilmemiş satırlar” altında listelenir ve şimdilik bitmiş sesde sessizdir. “Başka bir sesle tekrar dene” (“Yeniden deneme sesleri”nizi sırayla dener), “Bir ses seçin” veya “Metni yazın”ı kullanın.

Duygu da sentez sırasında kullanılır. Duygu denetimi olan sesler bunu doğrudan kullanır; diğer sesler ise hızı, perdeyi ve ses düzeyini değiştirerek ifade eder.

## Dinleme ve kart oluşturma

- Ses hazır olduğunda cildi açın ve okuyucu araç çubuğunda “**Sesli oku**”ya basın. Hazır sesi bulunduğunuz sayfadan başlayarak oynatır. Oynatma çubuğunda bir ilerleme çubuğu ve “Sayfaları izle” anahtarı vardır: kapatırsanız ses atlamadan sayfaları kendiniz çevirebilirsiniz.
- Hazır ses, sesli kitaplarla aynı oynatma kanalını kullanır; bu yüzden arka planda çalmaya devam eder.
- Çalarken her zamanki gibi sözcük arayın ve kart oluşturun. Kartın cümle sesi, varsa o seslendirilmiş satırdan gelir.

Hazır ses yoksa “Sesli oku” eskisi gibi çalışır: anında tek sesli sentez, atölyeye gerek yok.

## Başka bir cihaza taşıma: sesli manga paketleri

Atölyedeki “Manga ses paketini dışa aktar”, sayfa görsellerini, OCR'ı, performans senaryosunu, hazır sesi ve serinin rol dağılımını tek dosyada toplar. Başka bir cihazda “Manga ses paketini içe aktar”ı çalıştırın (atölyeden veya manga içe aktarma penceresinden); hemen çalar, yeniden üretilecek bir şey yoktur. Bu paketler yalnızca sesi **kendi cihazlarınız** arasında taşımak içindir.

## Sık karşılaşılan durumlar

- **“Önce Ayarlar › Yapay zeka'dan manga ses yönetimine bir yapay zekâ sağlayıcısı atayın”**: özelliğe henüz yapay zekâ atanmamış. Yukarıdaki tabloya bakın.
- **“OCR yeniden çalıştırıldı; senaryonun yeniden açıklanması gerekiyor”**: senaryo OCR metin bloklarına bağlıdır. Tanımayı yeniden çalıştırdıktan sonra blok numaraları değişir; bu yüzden yeniden açıklayın ve sonra yeniden üretin (elle düzenlediğiniz satırlar korunur).
- **Üretim yavaş**: hız tamamen TTS motoruna bağlıdır. Çevrimiçi ve sistem sesleri hızlıdır. Yerel Irodori'nin büyük modeli en iyi sesi verir ama bol VRAM'li ayrı bir GPU gerektirir ve tam bir cilt saatler sürebilir. Üretim arka plan kuyruğunda çalışır; bu sırada başka işler yapabilirsiniz.
- **Fushi karakter sesleri sunmaz**: tüm sesler sizin kurduğunuz TTS motorlarından veya ses paketlerinden gelir.
