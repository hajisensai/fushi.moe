---
title: "Fushi'nin manga OCR'ı metni yanlış okuyor veya kaçırıyor — ne yapabilirim? Dikey/yatay metin, modeller ve motorlar nasıl çalışır?"
description: "Manga OCR'ı hatalı olduğunda önce sorunun türünü belirleyin: Fushi dikey ve yatay metni her metin kutusu için otomatik ayırır; yerel modeli (Manga CTC, Charspot ve diğerleri ya da kendi PaddleOCR modelinizi içe aktarın) veya motoru (yerel / cihaz / Google Lens / harici mokuro / bağlantı sunucusu) değiştirin, “Yapay zekâ ile tanıma” belirsiz metni yeniden okusun, ardından cildin OCR'ını yeniden çalıştırın."
category: "Manga"
order: 73
date: 2026-11-30
lang: tr
---

Manga OCR'ı, resimlerden metni tahmin etmeye çalışır: düzensiz konuşma balonları, iç içe geçmiş dikey ve yatay metin, kenara sıkışmış furigana, sayfanın her yerine dağılmış el yazısı ve ses efektleri — hiçbir tanıyıcı yüzde yüz doğru değildir. Bu makale, tanıma yanlış gittiğinde Fushi'de neleri ayarlayabileceğinizi anlatır ve yalnızca uygulamada gerçekten bulunan seçenekleri listeler. Manga OCR'ı daha önce kullanmadıysanız [yerel manga içe aktarma](/faq/manga-local.tr) veya [manga'yı çevrimiçi okuma](/faq/manga-online.tr) ile başlayın.

## Önce: metin kaçırıldı mı, yanlış mı okundu?

Okuyucunun **Okuyucu ayarları → OCR** bölümünü açın (araç çubuğunda aynı adlı bir düğme de var) ve **Tanınan metin bölgelerini göster**'i açın. Tanınan her metin kutusunun çevresine bir çerçeve çizilir:

- **Balonun üzerinde kutu yok**: o metin algılanmamış (kaçırılmış kutu). Çok küçük metinlerde, sayfa kenarına yapışık metinlerde ve çok stilize başlık yazılarında sık görülür;
- **Kutu var ama sözcük arama yanlış sözcüğü gösteriyor**: metin algılanmış, ancak karakterler yanlış okunmuş;
- **Kutuda doğru metin var ama dokunuşlar kutuya isabet etmiyor**: büyük olasılıkla kutunun dışına dokunuyorsunuz ya da masaüstünde Shift'e basmadan üzerine gelerek aramaya çalışıyorsunuz (veya “Üzerine gelince OCR metnini ara”yı açın).

Bir sayfada hiç kutu yoksa, o sayfa henüz tanınmamıştır. “OCR tetikleyicisi” **Elle** ise araç çubuğundan **Bu cildi tanı**'ya basın; **Açılınca** seçiliyse tanıma geçerli sayfadan başlayarak arka planda çalışır, ilerleme sağ üst köşede görünür.

## Dikey ve yatay metin arasında geçiş yapmam gerekir mi?

Hayır — zaten böyle bir anahtar yok. Fushi yönü **her metin kutusu için** otomatik belirler:

- yüksekliği genişliğinden büyük bir kutu (tipik dikey konuşma balonu) bütün olarak ana tanıyıcıya gider;
- genişliği en az yüksekliği kadar olan bir kutu (kapak sayfası tanıtımları, karakter tanıtımları, yazar notları gibi yatay paragraflar) önce satırlara bölünür, her satır ayrı ayrı tanınır ve furigana filtrelenir;
- aslında iki üç sütunluk dikey diyalog olan geniş bir balon, algılanan satırlar üzerinde yapılan bir oylamayla belirlenir; dikey satırlar kazanırsa, parçalara bölünmek yerine yine bütün olarak dikey metin gibi tanınır.

Bu nedenle “yatay bir paragraf anlamsız çıkıyor” ya da “dikey bir satır ortadan ikiye bölünüyor” gibi sorunlar genellikle bir yön ayarı aramakla değil, tanıyıcıyı değiştirmekle çözülür.

## Yerel modeli değiştirme: Manga CTC, Charspot ve diğerleri

**Ayarlar → Manga → Manga OCR** (**Ayarlar → Modeller → OCR** ile aynı sayfa), “Yerel OCR modeli” altında şunları sunar:

- **Manga CTC (hızlı)**: varsayılan model. Manga için ayarlanmış bir PP-OCRv6 modeli (3.4.0'da Kellenok v0.3'e yükseltildi); her metin sütununu ayrı okur; küçük indirme, hızlı ve **furiganalı yoğun sayfalarda bile doğru**;
- **Charspot small (Japonca, doğru)**: bütün bir bloğu tek seferde okur ve Japon mangasında varsayılandan çok daha doğrudur, ancak yaklaşık üçte bir oranında daha yavaştır; yatay metinde ve çok uzun bloklarda daha zayıftır;
- **Charspot nano (Japonca, en hızlı)**: küçültülmüş bir Charspot small — 7 MB indirme, yaklaşık dört kat daha hızlı, biraz daha az doğru;
- **NAR small (Japonca, büyük indirme)**: Charspot small kadar doğru ama daha yavaş ve 213 MB indirme; sözcüklere dokunma diğer modellere göre daha az isabetlidir;
- **PP-OCRv6 medium (Çince)** ve **PP-OCRv5 Korece**: Çince ve Korece mangalar için; Japon mangasında varsayılandan daha kötü;
- **Özel model**: “Model ekle…”, indirdiğiniz bir ONNX PaddleOCR metin tanıma modelini sözlüğüyle (.yml veya .txt) birlikte içe aktarır; Fushi önce ikisinin uyuştuğunu denetler.

Charspot ve NAR modelleri ticari olmayan lisans altındadır (CC BY-NC-SA 4.0). Furigana metne karışmaya devam ediyorsa **Furiganayı yoksay**'ı açın (yalnızca Manga CTC gibi PaddleOCR tabanlı modelleri etkiler; Charspot furiganayı kendiliğinden atlar). Değişiklik yeni başlayan OCR görevlerine uygulanır.

Aynı cilt farklı modellerde farklı çıkabilir, bu yüzden birkaçını denemeye değer. Zaten tanınmış ciltler model değişince otomatik olarak yeniden çalıştırılmaz; yeni modelle yeniden yapmak için okuyucudaki **Bu cilt için OCR’ı yeniden çalıştır…** seçeneğini kullanın.

Bir model inmiyorsa **Yerel model içe aktar** var: “İndirme bağlantılarını kopyala”ya basın, dosyaları bir tarayıcıdan kendiniz indirin (veya zip olarak paketleyin), sonra içe aktarmak için “Dosya seç” / “Klasör seç”i kullanın; boyutu yanlış olan dosya beklenen ve gerçek boyutlarla birlikte açıkça bildirilir. Kullanmadığınız modelleri **Modelleri sil** ile kaldırarak yer açabilirsiniz.

## Motoru değiştirme: her birinin artıları ve eksileri

**Varsayılan OCR motoru**, tanımayı kimin yapacağını belirler:

- **Yerel ONNX** (“Yerel · model adı” olarak görünür): fabrika varsayılanı. Yukarıda seçilen yerel modeli kullanarak tamamen çevrimdışı çalışır — dikey manga için ana iş atı;
- **Otomatik (asla Lens'e yüklenmez)**: önceden kurduğunuz çevrimdışı bir motoru tercih eder ve kendiliğinden asla Lens'e yüklemez;
- **Cihaz OCR'ı**: sisteme yerleşik metin tanıma (Android'de ML Kit, iOS / macOS'ta Apple Vision, Windows'ta sistem OCR'ı). İndirme yok, tamamen çevrimdışı, hiçbir şey yüklenmez — ancak dikey konuşma balonlarında ve el yazısında yerel modelden belirgin biçimde zayıftır, bu yüzden yedek olarak düşünün. Android'de Google Play hizmetlerine bağlıdır; bunlar yoksa veya devre dışıysa çalışmaz;
- **Google Lens**: internet gerekir ve küçültülmüş sayfa görüntülerini Google'a yükler; tanımadan önce onayınızı ister, siz kabul etmedikçe hiçbir şey yüklenmez. Hızlı ve indirme gerektirmez, ancak kalitesi yerel modelin altındadır ve resmî bir genel API olmadığından her an çalışmayı bırakabilir. “Tanıma dili” ayarı vardır;
- **Harici mokuro**: kendi kurduğunuz mokuro komut satırını çalıştırır, yalnızca masaüstünde; bkz. [mokuro nedir?](/faq/mokuro.tr);
- **Eşleşmiş cihaz**: bir [Fushi Interconnect](/faq/interconnect.tr) ana bilgisayarı kuruluysa, işi eşleşmiş sunucu yapar ve bu cihaz hiç model indirmez — sunucu modeli indirmiş olduğu sürece; aksi halde önce sunucuda indirmeniz söylenir.

En iyi doğruluk için yerel model tercih edin; darboğaz cihazınızsa bağlantı sunucusunu kullanın; hızlıca göz atmak için cihaz OCR'ı veya Google Lens en az zahmetlisidir.

## Belirsiz metni bir yapay zekâ modeline yeniden okutun

“Yapay zekâ geliştirmesi” grubunda üç ayarlı **Yapay zekâ ile tanıma** vardır:

- **Kapalı** (varsayılan);
- **Yalnızca belirsiz metin**: metin kutuları yine cihazda algılanıp tanınır; yalnızca güven düzeyi düşük kutular kırpılıp yeniden okunmak üzere bir görüntü modeline gönderilir. Bu ayar yerel model gerektirir, çünkü diğer motorlar güven değeri bildirmez;
- **Tüm metin**: her kutudaki metin yapay zekâ modeline gider.

Kırpılan metin kutuları, “Ayarlar › Yapay zeka” altında manga OCR'ına atanan sağlayıcıya yüklenir ve sağlayıcı bunun için sizden ücret alır; sağlayıcı atanmamışsa hiçbir şey gönderilmez (“Yapay zekâ ayarlarını aç” düğmesi sizi oraya götürür). Modelin yanıtı özgün metnin yerini almadan önce yerel denetimlerden geçmelidir; geçemezse cihazdaki sonuç korunur. Bunu açmadan önce tanınan ciltlerde güven kayıtları yoktur, bu yüzden “Yalnızca belirsiz metin” onlara dokunmaz — böyle bir cildi önce yerel bir modelle yeniden tanıyın.

## Hız, bellek ve diğer kontroller

- **OCR görevleri**: Manga sekmesinin üst çubuğundaki **OCR görevleri**, çalışan ve sıradaki tanımaları listeler; eser bazında duraklatabilir, sürdürebilir veya iptal edebilir ya da “Tümünü duraklat”ı kullanabilirsiniz.
- **Paralel OCR görevleri**: varsayılan “Otomatik (1-2 görev)”dir; farklı kitaplar aynı anda tanınır, bir kitabın bölümleri ise sırayla işlenir. Daha çok görev daha çok bellek kullanır; “Düşük Bellek Modu” açıkken en fazla bir görev çalışır.
- **GPU durumu**: Windows'ta “OCR hızlandırma: …” gösterir; GPU kullanılamıyorsa neye geri dönüldüğünü ve nedenini söyler.
- **Çevrimiçi okunan bölümler**: okurken tanınır, ancak sonuçlar saklanmaz; bütün cilt için kararlı sonuçlar istiyorsanız önce indirin, sonra tanıyın.
- **Tarama kalitesi**: düşük çözünürlüklü veya çok sıkıştırılmış sayfalar her motor için zordur. Aynı eserin daha net bir sürümü varsa, sürümü değiştirmek ayarlarla uğraşmaktan daha çok işe yarar; iyi OCR verisiyle `.mokuro` olarak gelen ciltler de doğrudan içe aktarılabilir.
- **El yazısı ses efektleri, süslü yazı tipleri**: tüm tanıyıcıların ortak zayıf noktasıdır, bu yüzden buradaki bazı kaçırmalar beklenir.

Manga okuyucusunda şu anda **bir alanın çevresine kutu çizip yalnızca o kısmı tanıma** yolu yoktur; tanımayı iyileştirmek yukarıdaki adımlara iner — modeli değiştirmek, motoru değiştirmek, yapay zekâya yeniden okutmak ve OCR'ı yeniden çalıştırmak. Metin tanındıktan sonra olağan dokunup sözcük arama ve kart oluşturma akışı başlar, bkz. [ilk kartınız](/faq/first-card.tr).
