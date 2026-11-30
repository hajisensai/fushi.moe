---
title: "Fushi'nin sözcük arama penceresi nasıl çalışır? Dokunarak arama, üzerine gelince arama, pencere içinde arama, artı ile kart oluşturma"
description: "Anime izlerken, hafif roman ya da manga okurken bir sözcüğe dokunun, arama penceresi açılır: sizin sıranızla birden çok sözlük, sözlük biçimine geri döndürülen fiil ve sıfatlar, bir sonraki arama için dokunulabilen tanım içi sözcükler, sözcük sesi için hoparlör ve Fushi tekrarına (veya Anki'ye) kart oluşturan bir artı düğmesi. Bu sayfa her düğmeyi ve ayarı anlatır."
category: "Sözcük arama ve sözlükler"
order: 120
date: 2026-11-30
lang: tr
---

Fushi'deki her arama aynı yerde sonlanır: **arama penceresi**. Okuyucu, video altyazıları, manga OCR metni, galgame katmanı, ana ekrandaki arama sayfası, masaüstü genel arama ve tarayıcı uzantısı aynı pencereyi açar — aynı sözlük sırası, aynı düzen, kart oluşturmak için aynı artı düğmesi. Bir kez öğrenin, her yerde bilirsiniz.

Henüz sözlük kurmadıysanız önce [Sözlükleri nasıl içe aktarırım](/faq/dictionaries.tr) yazısını okuyun ya da doğrudan [önerilen paketi](/faq/pack.tr) kurun; boş bir pencere neredeyse her zaman henüz hiçbir sözlüğün yüklenmediği anlamına gelir.

## Aramayı nasıl tetiklersiniz: dokunma, üzerine gelme, Shift

| Nerede | Nasıl |
|---|---|
| Okuyucu metni, video / anime altyazıları, manga OCR metni, galgame diyalog katmanı | Sözcüğe **dokunun** |
| "Üzerine gelince ara" açıkken masaüstü (Windows / macOS / Linux) | Fareyi bir karakterin üzerinde **bekletin** — tıklamaya gerek yok |
| Tarayıcı uzantısı (herhangi bir web sayfası) | **Shift'e basılı tutun** ve fareyi sözcüğün üzerinde gezdirin; bkz. [Tarayıcıda sözcükleri nasıl ararım](/faq/browser-lookup.tr) |
| Fushi'nin yerleşik "Tarayıcı" modülündeki web sayfaları | Sözcüğe **dokunun** |
| Ana ekrandaki arama sayfası | Bir metin yazın ya da yapıştırın, sonra içindeki bir sözcüğe dokunun |

Dokunduğunuz şey bir sözcük değil, bir **konumdur**: Fushi, dokunduğunuz karakterden başlayan bir metin parçasını alır ve en uzun eşleşme için sözlük motoruna verir — eşleşen en uzun girdi en başta gelir. 食べられなかった içindeki 食'e dokunursanız 食べる'i alırsınız; べ'ye dokunursanız eşleştirme べ'den başlar. Sözcüğün ilk karakterine dokunmak en iyi sonucu verir.

Tetikleme ayarları **Ayarlar → Arama → Arama tetikleyicisi** altındadır:

- **Üzerine gelince ara**: fare bir karakterin üzerine geldiğinde otomatik arar; tıklamaya ya da Shift'e gerek yoktur. En fazla bir pencere katmanı açar. Yalnızca masaüstünde. Varsayılan olarak kapalıdır.
- **Aramadan çıkınca devam et**: videoda üzerine gelerek yapılan aramadan sonra imleci altyazıdan uzaklaştırırsanız pencere kapanır ve oynatma devam eder. Varsayılan olarak açıktır; yalnızca üzerine gelerek başlatılan aramalar için geçerlidir.
- **Japonca olmayan metni tara**: kapalıyken seçim, komşu Latin harflerini veya rakamları yutmak yerine Japonca olmayan karakterlerde durur. Varsayılan olarak açıktır. Japonca dışında bir dil öğreniyorsanız açık bırakın.
- **Sonuçlarda maksimum sözlük başlığı**: tek bir aramanın kaç başlık listeleyeceği. Düşük değer pencereyi kısaltır; yüksek değer "bu sözcük de olabilir" türü daha çok aday gösterir.

Ayrıca **Ayarlar → Arama → Telaffuz ve geri bildirim** altındaki "Aramada Duraklat" (varsayılan olarak açık) bir şey ararken videoyu / sesli kitabı duraklatır ve pencereyi kapatınca devam ettirir.

## Pencerede neler var: birden çok sözlük, çekim notları, ton, sıklık

Bir girdi kabaca yukarıdan aşağıya okunur:

1. **Başlık ve okunuş**; yanında bir **hoparlör** (sözcük sesini çal) ve bir **artı** (kart oluştur).
2. **Çekim geri alma etiketleri**: 食べられなかった'ya dokundunuz, girdi 食べる ve aradaki küçük etiketler hangi dönüşümlerden geçtiğini gösterir (yeterlilik, olumsuz, geçmiş…). Açıklaması olan etiketler üzerine gelince önizleme gösterir, tıklayınca kısa bir dil bilgisi notunu sabitler.
3. **Ton vurgusu (pitch accent)**: yalnızca bir ton sözlüğü kuruluyken — okunuşun üzerine çizilen yüksek/alçak çizgiler ve ardından `[0]` ya da `[2]` gibi sayılar; bkz. [Japonca ton vurgusunu nasıl gösteririm](/faq/pitch-accent.tr).
4. **Sıklık**: yalnızca bir sıklık sözlüğü kuruluyken — sözcüğün her sıklık listesindeki sırası; bkz. [Sıklık sözlüğü nedir](/faq/frequency.tr).
5. Sözlük yönetiminde belirlediğiniz sırayla, her terim sözlüğünden **tanımlar**, sözlük sözlük peş peşe.

Çok sayıda sözlükle pencere uzar. **Ayarlar → Arama → Giriş içeriği** altındaki birkaç anahtar tam da bunun için yapılmıştır:

- **Sözlükleri daralt** (varsayılan olarak açık): her sözlük daraltılmış başlar; genişletmek için başlığına dokunun. "Satırları otomatik genişlet" ile birleştirince ilk bir iki satırı açık, gerisini daraltılmış tutabilirsiniz.
- **Maks. sözlük sütunu (otomatik doldurma)**: geniş ekranlarda sözlük kutularını birden çok sütuna dizer; dar ekranlar otomatik olarak daha az sütun kullanır.
- **Kompakt Sözlükçeler**: sözlükçe girdilerini her satıra bir tane yerine " | " ile ayırarak satır içinde gösterir.
- **İfade etiketlerini göster**: başlıklarda sözcük türü / kullanım etiketlerini gösterir.

Sözlük sırası, gizleme ve sözlük başına daraltma **Ayarlar → Arama → Sözlükler** altındadır; yazı tipleri ve renkler her sözlüğün ayrı ayrı biçimlendirilebildiği "Sözlük stili" içindedir.

### Çekim geri alma: çekimli bir sözcük neden yine de sözlük biçimini bulur

Japonca fiiller ve sıfatlar çok çekimlenir ve sözlükler yalnızca temel biçimi listeler. Fushi'nin sözlük motoru **çekim geri alma kuralları** içerir: dokunduğunuz metni adım adım geriye doğru yürür (なかった → ない → olumsuzdan önceki gövde → temel biçim), her adayı arar, bulunanları sonuca koyar ve yolu yukarıda anlatılan etiketlerle gösterir.

Bu yalnızca Japonca için değildir. Fushi'de Japonca, İngilizce, Almanca, Fransızca, İspanyolca, Korece, Arapça ve Latince dahil bir düzineden fazla dil için çekim geri alma kuralları vardır; İngilizce ayrıca düzensiz biçimleri ve deyimsel fiilleri de işler (gave up → give up). Kuralı olmayan dillerde de arama yapılabilir — yalnızca temel biçime denk gelmeniz gerekir. Hangi dillerde arama yapabileceğiniz içe aktardığınız sözlüklere bağlıdır; bkz. [Yalnızca Japonca için mi?](/faq/languages.tr).

## Pencere içindeki sözcüklere dokunma: özyinelemeli (iç içe) arama

Bir tanımda bilmediğiniz başka bir sözcük mü var? **Doğrudan pencerede ona dokunun.** Fushi mevcut pencerenin üstüne yeni bir pencere yığar ve yeni sözcüğü arar; onun içinde de dokunmaya devam edip katman katman inebilirsiniz. Yomitan kullanıcıları buna özyinelemeli arama der.

- Bir alt pencere açıkken, üst pencerenin herhangi bir yerine (tanım metni dahil) dokunmak önce **üstteki pencereleri kapatır** ve sizi o katmana döndürür; ancak bundan sonra üst penceredeki bir sözcüğe dokunmak yeni bir arama yapar. Alt bir katmana yanlışlıkla dokunmak, okuduğunuz katmanı asla atmaz.
- MDX sözlüklerinin tanımlara koyduğu çapraz başvuru bağlantıları ("→ bkz. …") de pencereyi başka yere götürmek yerine aramayı pencere içinde yeniden çalıştırır.
- Ana ekran arama sayfası ya da pano araması gibi bağımsız arama ekranlarında pencerenin üst çubuğunda, baktığınız sözcükler arasında gezmek için "Geri" ve "İleri" düğmeleri de bulunur.
- Masaüstü genel arama (Fushi dışındaki arama kartı) da iç içe aramayı destekler; bkz. [Bilgisayarımdaki herhangi bir uygulamada sözcük arayabilir miyim?](/faq/global-lookup.tr)

Tek istisna "Üzerine gelince ara"dır: üzerine gelme en fazla bir pencere katmanı tetikler, aksi halde fareyi bir tanımın üzerinde gezdirmek bir pencere zinciri başlatırdı. Daha derine inmeye devam etmek için dokunun.

## Artı ile kart oluşturma: tek dokunuş, tek kart

Bir girdinin yanındaki **artı**, kart oluşturma düğmesidir. Kartlar varsayılan olarak Fushi'nin yerleşik [Fushi tekrarına](/faq/srs.tr) gider, Anki gerekmez; Anki kullanmayı sürdürmek istiyorsanız **Ayarlar → Kart Oluşturma** altında **Kart hedefi**ni **Anki** yapın ve bağlayın (bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)) — arama penceresinin üst çubuğundan geçici olarak da değiştirebilirsiniz. Bir kart otomatik olarak başlığı, okunuşu, tanımı, sözcük sesini, ton vurgusunu ve sıklığı; ayrıca içinde bulunduğunuz **cümleyi**, bir ekran görüntüsü veya video klibi ve özgün sesi taşır — hangisinin hangi alana gideceğini **Ayarlar → Kart Oluşturma → Alan Eşlemeleri** belirler. Fushi tekrarının varsayılan "Fushi card" not türü ve Fushi'nin Anki için oluşturduğu Lapis destesi için yapılandırma gerekmez.

Kolay gözden kaçan birkaç ayrıntı:

- **Belirli bir sözlüğün tanımını ana tanım olarak kullanma**: o sözlüğün başlığına uzun basın; seçildiğini göstermek için vurgu renginde kalın olur. Şimdi kart oluşturursanız ana tanım alanı ilk sözlük yerine bu sözlüğü kullanır.
- **Sözcük zaten kart yapılmış**: artı ✓ olur. Dokunmak bir seçim sunar: hangi mevcut kartın üzerine yazılacağı, Fushi tekrarında görüntüle / aç (Anki kullanıyorsanız Anki'de aç), yeni bir yinelenen kart ekle veya iptal.
- **Yanlış cümle / bir tane daha istiyorsunuz**: penceredeki "**Gelişmiş kart oluşturma**" bir panel açar; orada "Öncekini ekle", "Sonrakini ekle" veya "Cümleyi düzenle" seçeneklerini kullanabilir — ses varsa önizleyebilir — ve ardından "Onayla"ya basabilirsiniz. Önce birkaç cümle için "Bu cümleyi karta ekle"yi kullanıp bunları tek bir karta dönüştürebilirsiniz.
- **Anki kullanıyorsunuz ve çalışmıyor**: kart kaybolmaz; bekleyen kuyrukta bekler ve Anki'ye bir sonraki ulaşılışta gönderilir.

İlk kartın tam anlatımı [İlk kartımı nasıl oluştururum?](/faq/first-card.tr) yazısında; tekrar [Anki olmadan tekrar yapabilir miyim?](/faq/srs.tr) yazısında; Anki kullanıyorsanız önerilen ayarlar [Bağlandıktan sonra Anki'de neyi ayarlamalıyım?](/faq/anki-basics.tr) yazısında.

## Klavye, fare ve oyun kumandası

- **Fare tekerleği** pencereyi kaydırır; **Alt + tekerlek** önceki / sonraki girdiye atlar. Kaydırma hızı Ayarlar → Arama altındaki "Açılır pencere kaydırma hızı"dır.
- "Sözlük açılır penceresi" kısayol grubu (imleç bir sözlük penceresinin üzerindeyken çalışır) "Kelime sesini çal", "Kart oluştur (kartla)", "Önceki kelime girdisi" ve "Sonraki kelime girdisi"ni içerir; bunları **Ayarlar → Genel → Klavye ve oyun kumandası → Kısayollar** altında yeniden atayın.
- Oyun kumandasında varsayılan olarak yön tuşu yukarı/aşağı girdileri değiştirir.
- Telefonlarda pencereyi kaydırarak kapatabilirsiniz; kaydırmanın kapatıp kapatmadığı, kaydırma hassasiyeti ve "Pencere kapanış animasyonu" Ayarlar → Arama → Açılır pencere altındadır.

## Pencere çok büyük, çok küçük ya da metni kapatıyor

**Ayarlar → Arama → Açılır pencere**:

- **Açılır pencere maks. genişlik / Açılır pencere maksimum yüksekliği**: pencere boyutu; masaüstünde pencerenin sağ alt köşesini sürüklemek de bu değerleri değiştirir. Romanlar, manga ve videolar bunları paylaşır.
- **Altta sabit pencere**: sözcüğü izlemek yerine pencereyi ekranın altında tam genişlikte bir panel olarak sabitler. Bağlam başına açılabilir (Romanlarda sabitle / Mangada sabitle / Videolarda sabitle / Oyunlarda sabitle) — telefonda dikey konumda roman okumak için harika.
- **Anında açılır pencere kaydırma**: e-ink ekranlar için; pencere kaydırma animasyonu olmadan sabit bir mesafe atlar.
- Dikey romanlarda pencere, okuduğunuz sütunu kapatmasın diye geçerli sütunun soluna ya da sağına yerleştirilir.

## Sık karşılaşılan sorunlar

- **Dokunmak hiçbir şey yapmıyor / pencere boş**: sözlüklerin içe aktarıldığından ve gizlenmediğinden emin olun; ana ekran arama sayfasına yaygın bir sözcük yazın — orada da bir şey bulunamıyorsa sorun sözlüktedir.
- **Sonuç hep tek bir karakter**: büyük olasılıkla sözcüğün ortasına ya da sonuna dokundunuz — ilk karakterine dokunun; ya da o tür sözcük için sözlüğünüz yok.
- **Penceredeki metin çok küçük**: pencerenin üst çubuğunda sözlük metnini büyütüp küçülten düğmeler vardır, Ayarlar'da da "Sözlük yazı tipi boyutu" bulunur.
- **Birkaç sözlük aynı içeriği tekrarlıyor**: nadiren okuduklarınızı daha aşağı taşıyıp daraltın; bkz. [Sözlükleri nasıl içe aktarırım](/faq/dictionaries.tr).
