---
title: "Harici, gömülü ve görüntüye yakılmış altyazılar: Fushi hangilerinde sözcük arayabilir?"
description: "Harici = videonun yanındaki ayrı bir altyazı dosyası; gömülü = mkv / mp4 içine paketlenmiş, değiştirilebilir bir altyazı parçası; görüntüye yakılmış = resme boyanmış metin. Harici dosyalara ve gömülü metin parçalarına Fushi'de hemen dokunup sözcük arayabilir ve kart oluşturabilirsiniz; grafik parçalar ve görüntüye yakılmış altyazılar yalnızca pikseldir ve sözcüklere dokunabilmek için önce \"Duraklatıldığında ekrandaki metni tanı\" (OCR) seçeneğini açmanız gerekir."
category: "Altyazı ve video temelleri"
order: 200
date: 2026-11-30
lang: tr
---

Bir altyazının nerede durduğu onun "metin" mi "resim" mi olduğunu belirler; bu da Fushi'nin ondan sözcük arayıp kart oluşturup oluşturamayacağını belirler.

| | Nerede | Değiştirilebilir | Metin mi | Fushi'de arama |
|---|---|---|---|---|
| **Harici** | Videonun yanında ayrı bir dosya (`.srt` / `.ass`…) | Evet | Evet | ✅ |
| **Gömülü** | mkv / mp4 kapsayıcısındaki bir altyazı parçası | Evet | Genellikle | ✅ (metin parçası) / duraklatınca OCR ile arama (grafik parça) |
| **Görüntüye yakılmış** | Video karelerine boyanmış | Hayır | Hayır — pikseller | Doğrudan değil; açıldığında duraklatınca OCR ile arama |

## Harici altyazılar

Videonun yanında, aynı adı taşıyan ama uzantısı farklı **ayrı bir altyazı dosyası**:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Fushi bir videoyu açtığında aynı klasörde aynı adlı bir `.srt` / `.ass` / `.ssa` / `.vtt` dosyasını otomatik arar. Dil etiketi olan dosyalar öncelik alır (Japonca öğreniyorsanız önce `.ja.srt`), ardından etiketsizler gelir. Oynatıcıda istediğiniz altyazı dosyasını elle de içe aktarabilir veya [Jimaku'nun bir tane eşleştirmesine](/faq/anime-download.tr) izin verebilirsiniz; iki yolla içe aktarılan altyazılar da Fushi'nin kendi klasörüne kopyalanır ve bölümler ile yeniden başlatmalar boyunca hatırlanır.

Harici altyazı en esnek türdür: altyazıyı değiştirmek, zamanlamasını kaydırmak veya düzeltmek yalnızca küçük dosyaya dokunur, videoya asla.

## Gömülü altyazılar

Altyazı, video ve ses akışlarının yanında **kapsayıcının içine paketlenmiş bir parçadır**; oynatıcı onu değiştirebilir veya kapatabilir. Tek bir mkv çoğu zaman birkaç tane taşır: tam Japonca, yalnızca ekrandaki yazılar ve şarkı sözleri için "Signs & Songs", İngilizce, Çince…

Gömülü parçaların iki türü vardır ve aradaki fark büyüktür:

- **Metin parçaları** (ASS / SRT / WebVTT / mov_text): altta hâlâ metindir. Fushi bir videoyu açtığında kapsayıcıdaki tüm altyazı parçalarını listeler; birini seçtiğinizde ffmpeg ile çıkarılır ve tıpkı harici bir dosya gibi davranır, aramalar dahil.
- **Grafik parçalar** (PGS, VobSub): Blu-ray ve DVD altyazıları satır başına bir tane olan **bitmap görüntülerdir**, metin içermez. Fushi bunları ekran altyazısı olarak gösterir ve altyazı menüsü bu parçaları "Grafik altyazı · videoda gösterilir · duraklatınca sözcük arama (OCR)" diye etiketler: **duraklatın**, Fushi ekrandaki metni OCR ile okusun ve siz de dokunup sözcük arayabilin. Bu tanıma varsayılan olarak kapalıdır: bir grafik altyazıda ilk kez duraklattığınızda Fushi "Aç" önerir, ya da **Ayarlar → Video → Altyazılar** içindeki "Gömülü altyazılar" grubunda "Duraklatıldığında ekrandaki metni tanı" seçeneğini "Yalnızca görüntü altyazıları" yapın. Oynatma sırasında arama yapmak için "Metin altyazıya dönüştür (OCR)" tüm parçayı bir kez tanır, sonrasında bir metin parçası gibi çalışır. Altyazı menüsünün "Altyazı tezgâhı" bölümündeki "Altyazı oluştur" da sesten bir metin altyazısı üretebilir.

Kendi yaptığınız BDRip'ler ve fansub mkv'leri çoğunlukla metin parçaları taşır; doğrudan Blu-ray'den remux edilmiş dosyalarda çoğu zaman yalnızca PGS bulunur.

## Görüntüye yakılmış (hardsub)

Altyazı **kodlama sırasında karelere boyanmıştır** ve karakterler ile arka planlar kadar görüntünün bir parçasıdır: kapatılamaz, değiştirilemez, çıkarılamaz ve elde edilecek bir metin yoktur. Çeviri altyazılı akış kopyaları ve birçok çevrimiçi sitenin videoları böyledir.

Fushi için yakılmış altyazı yalnızca bir görüntüdür; bu yüzden ona metin altyazısı gibi dokunamazsınız. Ara sıra çıkan satırlar için **Ayarlar → Video → Altyazılar → "Duraklatıldığında ekrandaki metni tanı"** seçeneğini "Tüm videolar" yapın: duraklattığınızda Fushi görüntüdeki metni OCR ile okur ve dokunup sözcük arayabilirsiniz (oynatıcıdaki "Ekrandaki metni tanı" düğmesi veya **O** tuşu bunu istendiğinde bir kez çalıştırır). Oynatma sırasında sözcük aramak için ayrı bir metin altyazısı gerekir: harici bir altyazı ([Jimaku](https://jimaku.cc)'da çoğu anime için Japonca altyazı vardır) ya da altyazı menüsünün "Altyazı tezgâhı" bölümündeki "Altyazı oluştur" ile sesten üretilmiş bir altyazı. Orijinal metin görüntüde kalır; engel oluyorsa aynı gruptaki "Altyazı maskesi" onu örtebilir ve "Akıllı" konumlandırması yalnızca metin varken örter. Daha fazlası için [grafik altyazılarda arama yapılabilir mi](/faq/graphic-subtitles.tr) yazısına bakın.

## İsimler neden karışır

"Gömülü" ve "yakılmış" (Çincede 内封 ve 内嵌) internette sürekli karıştırılır; birinin "gömülü altyazı" dediği şey çoğu zaman değiştirilebilir mkv türüdür. Tek bir test işi çözer: **oynatıcı kapatabiliyorsa gömülüdür; kapatamıyorsa görüntüye yakılmıştır.**

## Fushi'de seçim

Oynatıcının altyazı menüsü klasördeki harici dosyaları ve kapsayıcıdaki gömülü parçaları birlikte listeler; istediğinizi seçin. Japonca öğreniyorsanız Japonca metin parçasını tercih edin. Altyazı ile görüntü uyuşmuyorsa [altyazı senkron dışı](/faq/subtitle-sync.tr) yazısına bakın.
