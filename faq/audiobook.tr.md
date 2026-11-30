---
title: "Fushi'de sesli kitapları nasıl kullanırım? Japonca bir sesli kitabı EPUB metniyle nasıl eşleştirip takip ederek okurum?"
description: "Fushi'de sesli kitap = kitabın metni (EPUB / TXT / PDF) + anlatım sesi + ikisini hizalayan bir altyazı dosyası (SRT / VTT / ASS / LRC vb.). Üçü de varsa takip ederek okuyabilirsiniz: geçerli cümle vurgulanır, bir cümleye dokunmak sesi oraya sarar, oluşturulan kartlar o cümlenin anlatımını taşır. Altyazı yok mu? Cihaz üzerinde yazıya dökmeyle bir tane üretin. Kitap yok mu? Yalnızca altyazı + ses de olur."
category: "Kitaplar"
order: 60
date: 2026-11-30
lang: tr
---

## Her parça ne işe yarar

Fushi'deki bir "sesli kitap" üç şeyin bir araya gelmesidir:

| | Nedir | Ne yapar |
|---|---|---|
| **Kitap** | EPUB (veya TXT ve metne dönüştürülebilen diğer biçimler; 3.4.0'dan beri metin katmanlı PDF'ler de) | Metin: sayfa düzeni, furigana, bölümler; sözcük arama buna bağlıdır |
| **Ses** | MP3 / M4B / M4A anlatım; her bölüm için bir dosya ya da tüm kitap için tek dosya | Ses |
| **Altyazı** (hizalama dosyası) | SRT / VTT / ASS / SSA / LRC — video altyazıları ve şarkı sözleriyle aynı türde dosya | **Sesi metne bağlar**: X. saniyeden Y. saniyeye kadar bu cümle okunuyor |

Kitap ile ses birbirini tanımaz — kitap yalnızca metindir, ses yalnızca sestir. Altyazı köprüdür: her satırın bir zamanı ve bir cümlesi vardır; Fushi o cümleyi EPUB'da bulur ve bu cümlenin **sesin hangi saniyesinde olduğunu** öğrenir.

Altyazılar nereden gelir? Videonun aksine sesli kitaplar nadiren altyazıyla gelir. Ya edindiğiniz pakette sesin yanında hizalanmış bir SRT zaten vardır (topluluklar bunları çoğunlukla birlikte paylaşır) ya da Fushi'nin yazıya dökme özelliğiyle bir tane üretirsiniz (aşağıdaki "Altyazı yok: bir tane yazıya dökün" bölümüne bakın).

## Sesli kitap modu: aynı anda oku ve dinle

Üçü de hazır olduğunda okuyucuda sesli kitap panelini açın (kısayol / alt çubuk); artık "okurken dinliyorsunuz":

- oynatma sırasında **geçerli cümle vurgulanır** ve sayfalar kendiliğinden döner;
- **herhangi bir cümleye dokunun**, ses oraya atlar; önceki / sonraki cümle düğmeleri, kısayollar ve telefonun ses tuşları cümle cümle ilerletir;
- cümledeki sözcükler yine **dokunarak aranır ve artı ile karta eklenir**; kart **o cümlenin sesini** taşır;
- bir bölümü seçip **klip videosu dışa aktarın** (o bölümün sesi + metni, en fazla 5 dakika);
- ses ve vurgu sürekli kayıyorsa (hep biraz erken ya da geç), **A/V Senkronizasyonu** bu kitabın genel ofsetini ayarlar (±50 ms / ±1 sn adımlarla); ayar vurgulamaya, dokunarak atlamaya ve kart klip'lerine anında uygulanır;
- **Şarkı Sözü Modu** (3.4.0'dan beri ayrı bir mod): metin cümle cümle dizilir ve anlatımla birlikte kayar, okuma konumu ve istatistikler cümle başına sayılır — çoğunlukla dinlerken geçerli satıra göz atmak için kullanışlıdır; bkz. [okuma modları makalesi](/faq/reader-modes.tr);
- **PDF kitaplar** da sesli kitap taşıyabilir: oynatma sırasında geçerli cümle PDF sayfasında vurgulanır, iki sayfaya yayılan cümleler her ikisinde de çizilir ve sayfalar otomatik döner;
- **Çıkıştan sonra çalmaya devam et** açıkken okuyucudan çıktığınızda oynatma arka planda sürer; **kayan altyazı** (diğer uygulamaların üzerinde süzülen geçerli cümle, arama için dokunulabilir, "Dinleme" ayarlarından açılır) ve medya bildirimiyle birlikte saf dinleme materyali olarak çalışır.

### İçe aktarma

Kitaplıktaki **Kitap içe aktar** penceresi (ilk kurulumdaki "Sesli bir kitap içe aktar" adımı da aynısıdır) üçünü birden alır: **EPUB seç**, **Altyazı dosyaları seç**, **Ses dosyalarını seç** / **Ses klasörü seç** (çoklu seçim; dosya adı sırasına göre bölümlerle eşleştirilir). Kitaplıkta olan bir kitaba ses eklemek için **rafta kitaba uzun basın → Sesli kitap içe aktar** ve ses ile hizalama dosyasını seçin.

- Varsayılan olarak ses, Fushi'nin kendi klasörüne kopyalanır; kopyalamadan özgün yoldan çalmak için **Orijinal dosyalara referans ver**'i işaretleyin — yer kazandırır, ancak dosyalar taşınırsa kitap bozulur ("Dosyayı yeniden konumlandır" ile düzeltilebilir).
- İçe aktarmanın hemen ardından Fushi **eşleştirme** yapar: her satırın metinde nereye düştüğünü bulur ve panelde eşleşme oranını gösterir. %80'in üstü sorunsuzdur; daha düşükse aşağıya bakın.

### Düşük eşleşme oranı

Sesli kitap panelinin **Kaynaklar** sekmesinde "Yeniden eşleştir" bulunur:

- **Arama penceresi**: her satırın metinde kaç karakter ileriye bakabileceği. Altyazı ve metin aynı sırada ilerliyorsa varsayılanlar yeterlidir; anlatım bir önsözü atladıysa ya da altyazıda bir bölüm eksikse genişletin; çok genişse kısa gürültü satırları ("はい", "ええ") imleci yoldan çıkarır.
- **Benzerlik eşiği**: bulanık eşleşmeler için asgari benzerlik. Anlatım metinden saptığında (sayılar, kanji varyantları, günlük dile uyarlamalar) düşürün; çok düşükse yanlış eşleşir.
- **Otomatik eşleştir**: birkaç pencereyi dener ve en iyi isabet oranını verenini tutar.

"Tüm pencereler 0 aldı" genellikle **altyazı ile kitabın birbirine ait olmadığı** anlamına gelir — farklı bir baskı ya da bölüm metni olmayan (taranmış görüntülerden oluşan) bir EPUB.

## Altyazı yok: bir tane yazıya dökün

Yalnızca kitap ve ses var, hizalama dosyası yok mu? Fushi'nin **sesi dinleyip altyazıyı yazmasına** izin verin. İçe aktarırken altyazı kaynağı olarak **Cihaz üzerinde yazıya dökme ile oluşturuldu**'yu seçin ya da panelde **Cihazda altyazı oluştur**'a basın:

1. **Konuşma dilini** seçin (Japonca için ja); ilk seferde bir **model indirirsiniz**: hafif model hem telefonlarda hem masaüstünde çalışır; büyük model daha doğrudur — masaüstü önerilir, ayrı bir GPU daha da iyidir. GPU otomatik kullanılır, CPU zorlanabilir; Mac / iOS'ta ayrıca **Sistem konuşması (Apple)** seçip Fushi'nin modelini atlayabilirsiniz.
2. **Yazıya dökmeyi başlat**. Tüm kitap bir süre alır — masaüstü GPU'da gerçek zamanın birkaç katı hızında, telefonda belki gerçek zamandan yavaş. **Duraklat** yapabilirsiniz; ilerleme korunur, aynı ses dosyalarını sonra seçerseniz kaldığı yerden devam eder.
3. Bittiğinde, metinle hemen eşleştirmek için **Altyazıyı kullan**; bir kopyasını saklamak ya da paylaşmak için **Altyazı dosyasını dışa aktar**. Zaten kurulmuş bir sesli kitapta, kullandığı altyazıyı daha sonra da dosya olarak dışa aktarabilirsiniz.

Yazıya dökme tamamen cihaz üzerinde çalışır; hiçbir şey yüklenmez. Bir [Fushi Bağlantısı](/faq/interconnect.tr) ana bilgisayarı kuruluysa **Şurada çalıştır** olarak ana bilgisayar seçilebilir; böylece telefonun işini PC (veya bir NAS üzerindeki fushi_server) yapar.

Yazıya dökülen metnin kendisi pek önemli değildir — yalnızca cümlelerin **yerini bulmak** için kullanılır; okuduğunuz hâlâ EPUB'un aslıdır. Birkaç tanıma hatası eşleşme oranına zarar vermez.

İndirilen sesli kitaplar çoğunlukla yalnızca sesle gelir. **Ayarlar → Dinleme** altında "İndirilen sesli kitapları otomatik yazıya dök"ü açarsanız bu indirmeler cihaz üzerinde yazıya dökme kuyruğuna alınır, ardından otomatik olarak kitaplığa eklenir (kitap metni varsa hizalanır, yoksa altyazı kitabı olarak oluşturulur; eksik konuşma modeli otomatik indirilir); ilerleme **Göz at → İndirmeler** altındaki görevlerde görünür.

## Kitap yok: yalnızca altyazı + ses

Tersi de — ses ve altyazı var ama EPUB yok — okunabilir: "Kitap içe aktar"da yalnızca altyazıyı ve sesi seçip bir başlık verin; Fushi **altyazı metninden bir kitap yeniden oluşturur** ("Altyazılı sesli kitaplar" altında listelenir). Sayfalama, vurgulama, arama ve kart oluşturma çalışır; yalnızca özgün sayfa düzeni ve furigana kaybolur, altyazıdaki yazım hataları olduğu gibi görünür. EPUB'u sonradan edinirseniz kitap menüsünden gerçek kitapla değiştirip yeniden eşleştirebilirsiniz; yeni altyazı, metni yeniden oluşturan "Yeniden içe aktar" ile uygulanır.

## Sesli kitap yok: yalnızca oku

Kitap tek başına da gayet kullanılabilir: EPUB'u içe aktarın ve normal okuyun — arama, kart oluşturma ve ilerleme senkronizasyonu çalışır; yalnızca ses ve cümle takibi olmaz. Sesi ve altyazıyı sonra ekleyebilir ya da sesi ekleyip yazıya dökebilirsiniz — ilerlemeniz ve oluşturduğunuz kartlar yerinde kalır.

## Not: toplu eşleştirme

Altyazı / metin dosyalarından oluşan bir klasörünüz varsa, dosyaları eser kimliğiyle adlandırıp **Ayarlar → Dinleme → Sesli kitap materyal kitaplığı** altına ekleyin; bundan sonra bir sesli kitap indirmesi bittiğinde Fushi eşleşen altyazıyı ve metni orada arar ve eşleştirir; kitap başına elle içe aktarmaya gerek kalmaz.

## Materyali nereden bulursunuz

Fushi **DRM'siz** EPUB / TXT ve sıradan ses dosyalarını okur. Yasal kaynaklar üç gruba ayrılır:

- **Satın alın**: büyük e-kitap ve sesli kitap mağazalarındaki (BookWalker, Kindle, honto, Audible…) dosyaların çoğunda Fushi'nin açamadığı DRM bulunur; satın almadan önce **DRM'siz** EPUB ve ses dosyası indirebildiğinizden emin olun — örneğin BOOTH'taki eserler veya bazı yayınevlerinin kendi mağazaları.
- **Kamu malı**: metin için [Aozora Bunko](https://www.aozora.gr.jp/), anlatım için [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) — klasiklerin çoğu burada, yazıya dökme ve hizalamayı denemek için ideal.
- **Kendiniz yapın**: herhangi bir kitap ve herhangi bir anlatım (bir arkadaşınızın okuması bile) yazıya dökme yoluyla hizalanabilir.

## Sık karşılaşılan durumlar

- **"Yalnızca ses — kitap olarak açmak için hâlâ bir hizalama dosyası (altyazı) gerekiyor"**: indirme yalnızca ses getirdi; "Hizalama dosyası ekle"ye basıp bir altyazı seçin ya da bir tane yazıya dökün.
- **Ses dosyası eksik**: referans modunda özgün dosyalar taşınmış; "Dosyayı yeniden konumlandır" ile yeniden gösterin.
- **Oynatma sırasında vurgu başka bir paragrafa atlıyor**: eşleşme oranı çok düşük — Kaynaklar sekmesinden yeniden eşleştirin ya da altyazı ile kitap farklı baskılardır.
- **Sesli kitabı sil** yalnızca Fushi'nin kopyaladığı sesi ve hizalama altyazısını kaldırır; kitabın kendisi, okuma ilerlemesi ve içe aktarırken seçtiğiniz özgün dosyalar yerinde kalır.

Mangaya da seslendirilmiş sürüm eklenebilir — bkz. [Seslendirilmiş manga nedir?](/faq/voiced-manga.tr).
