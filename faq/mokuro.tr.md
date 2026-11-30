---
title: "mokuro nedir ve Fushi .mokuro biçimindeki mangayı nasıl okur?"
description: "mokuro, Japonca manga için açık kaynaklı bir OCR aracıdır; metin kutularını ve içindeki metni tutan .mokuro dosyaları üretir. Fushi, dokunarak sözcük aramak ve Anki kartı oluşturmak için .mokuro dosyalarını sayfa görselleriyle birlikte doğrudan içe aktarır, kendi manga OCR sonuçlarını da aynı biçimde saklar; masaüstünde kurulu mokuro'nuzu çağırabilir, iOS dışında ise yerleşik bir Mokuro kataloğu OCR'ı hazır ciltler sunar."
category: "Manga"
order: 72
date: 2026-10-12
lang: tr
---

Japonca öğrenenlerin topluluklarında "mangada sözcükleri nasıl ararım" diye aradıysanız, muhtemelen mokuro'yu duymuşsunuzdur. Bu yazı onun ne olduğunu, bir `.mokuro` dosyasının neler içerdiğini ve Fushi'deki mokuro ile ilgili üç şeyi anlatıyor: mevcut `.mokuro` dosyalarını içe aktarma, kendi mokuro komut satırı aracınızı çağırma ve yerleşik Mokuro kataloğuna göz atma.

## mokuro nedir?

[mokuro](https://github.com/kha-white/mokuro) açık kaynaklı bir komut satırı aracıdır: ona bir manga sayfa görselleri klasörü verirsiniz; bilgisayarınızda sayfa sayfa konuşma balonlarını bulur, içindeki Japoncayı tanır ve sonuçları yazar. Bunları birlikte gelen okuyucuda bir tarayıcıda açarsanız, manga sayfalarındaki metni seçip Yomitan gibi bir tarayıcı sözlüğüyle arayabilirsiniz.

Yaptığı şey, "manga sadece resimdir, metni seçemezsin" engelini kaldırmaktır. Bedeli ise bir bilgisayara Python ortamı ve modeller kurmak, her cildi baştan sona tanımadan geçirmek ve tanıma, arama ve kart oluşturmanın ayrı araçlara dağılmış olmasıdır.

Yeni mokuro sürümleri (v0.2'den itibaren) bir cildin sonuçlarını tek bir `.mokuro` dosyasına yazar; bu dosya aslında JSON'dur: her sayfanın boyutu, her metin kutusunun konumu, dikey olup olmadığı ve kutudaki her satırın metni. Sayfa görselleri dosyanın içinde değildir — genellikle `.mokuro` dosyasıyla aynı adlı bir klasörde durur ve eksiksiz bir cilt ancak ikisi bir arada olunca oluşur.

## Fushi .mokuro'yu nasıl okur?

Fushi'nin manga okuyucusu içeride mokuro'nun veri biçimini kullanır: metin mokuro ile de, Fushi'nin kendi manga OCR'ı ile de tanınsa sonuçlar aynı yapıya yazılır ve okuyucu bununla sayfanın üzerine görünmez bir metin katmanı serer — **aramak için metne dokunun**, kart oluşturmak için artı işaretine dokunun (kart, o balondaki cümlenin tamamını ve sayfa görselini taşır; bkz. [yerel mangayı içe aktarma](/faq/manga-local.tr)).

Mevcut bir mokuro cildini içe aktarmak için: alt çubuk **Manga** → **İçe aktar** → **Manga İçe Aktar**, ardından şunlardan biri:

- **`.mokuro` dosyasını seçin**: Fushi, `.mokuro` içinde kayıtlı yolları kullanarak sayfa görsellerini yanında arar;
- **`.mokuro` dosyasını ve sayfa görselleri klasörünü içeren klasörü seçin**: klasörde tam olarak bir `.mokuro` varsa, OCR'ıyla birlikte o cilt olarak içe aktarılır — düz bir görsel klasörü sanılıp metin kaybedilmez;
- **Birden çok cilt içeren bir klasör seçin**: doğrudan birden çok `.mokuro` dosyası içeriyorsa, her cilt için bir kitap olacak şekilde toplu içe aktarılır; her birinin kendi OCR'ı vardır;
- **CBZ / ZIP ve aynı adlı bir `.mokuro`**: yanında `book.mokuro` bulunan bir `book.cbz` de tanınır.

**iOS için not**: iOS'ta tek bir `.mokuro` dosyası seçmek, yanındaki sayfa görsellerini getiremez (sistem yalnızca o tek dosyaya erişim verir). Cildin tüm klasörünü (.mokuro ve sayfa görselleri klasörü) seçin ya da cildi bir .zip / .cbz içine paketleyip onu içe aktarın.

Sayfa görselleri eşleşmediğinde Fushi, metinsiz ya da sayfaları eksik bir cildi sessizce içe aktarmaz; hangi sayfanın görselinin olmadığını tam olarak bildirir, böylece klasör yapısını kontrol edebilirsiniz. İçe aktarmadan sonra böyle bir cilt üzerinde tanıma çalıştırırsanız, OCR sihirbazı her sayfanın zaten OCR verisi olduğunu ve yeniden çalıştırmaya gerek olmadığını hatırlatır (yeniden çalıştırmak mevcut verinin üzerine yazar).

## Metin için mokuro'ya gerek yok: Fushi'nin yerleşik manga OCR'ı

Birçok kişi, Fushi'nin mangayı okuyabilmesi için önce mokuro ile işlenmesi gerektiğini sanır. Gerekmez. Fushi'nin kendi **manga OCR**'ı vardır: **Ayarlar → Manga → Manga OCR** altından yerel bir model indirin; içe aktardığınız her CBZ / ZIP / PDF / görsel klasörü doğrudan okuyucuda tanınabilir ve sonuçlar mokuro biçiminde saklanır, böylece bir dahaki sefere hiçbir şeyi yeniden çalıştırmanız gerekmez. Tanıma cihazda çalışır, varsayılan yerel model beş platformun hepsinde çalışır ve telefon çok yavaşsa tanımayı eşleştirilmiş bir Fushi Interconnect sunucusuna devredebilirsiniz (bkz. [Fushi Interconnect](/faq/interconnect.tr)). Motorlar arasındaki farklar ve ayarlama yolları [Manga OCR metni yanlış tanıyor — ne yapabilirim?](/faq/manga-ocr-tips.tr) yazısında.

Yani Fushi içinde mokuro daha çok "isteğe bağlı harici bir motor" ve "hazır veri kaynağı"dır: geçmişte mokuro ile işlediğiniz bir manga kitaplığı olduğu gibi taşınabilir ve çalışmaya devam eder.

İkisi arasında nasıl seçim yapılır:

- **Yalnızca telefonda veya tablette okuyorsunuz**: Fushi'nin yerleşik tanıması yeterli — bilgisayar gerekmez ve bir cildin tamamının bitmesini beklemek gerekmez: "Açılınca" seçeneği baktığınız sayfadan itibaren tanımaya başlar, böylece metin siz okudukça belirir;
- **Mokuro ile işlenmiş koca bir kitaplığınız var**: `.mokuro` dosyalarını doğrudan içe aktarın; yüzlerce cildin yeniden tanınması gerekmez;
- **Belirli bir tanıyıcıyı tercih ediyorsunuz**: masaüstünde karşılaştırmak için yerleşik modeller ile harici mokuro arasında geçiş yapabilirsiniz; bir cildi yeniden tanımak, sonuçlarını yeni motorunkilerle değiştirir;
- **Her şeyi tekrar tekrar tanımak istemiyorsunuz**: hangi motoru kullanırsanız kullanın, sonuçlar o mangaya ait verilerde (mokuro biçiminde) saklanır; böylece bundan sonra metinle açılır ve yalnızca "Bu cilt için OCR’ı yeniden çalıştır…" seçeneğini seçtiğinizde yeniden çalışır.

## Kurulu mokuro'nuzu Fushi'den çağırma (yalnızca masaüstü)

Bilgisayarınızda zaten mokuro kuruluysa ve sonuçlarını beğeniyorsanız, Fushi onu doğrudan çağırabilir:

1. **Ayarlar → Manga → Manga OCR** altında, "Harici araçlar" grubunda **Harici mokuro CLI yolu** alanını doldurun; otomatik algılama için boş bırakın (önce `FUSHI_MOKURO` ortam değişkeni, sonra PATH'inizdeki `mokuro`);
2. **Algıla**'ya basın — "Algılandı: `<sürüm>`" görünürse bulunmuştur;
3. **Varsayılan OCR motoru**nu **Harici mokuro** olarak ayarlayın ("Kendiniz kurduğunuz bir mokuro komut satırını çağırır. Yalnızca masaüstü.").

Bundan sonra OCR içe aktarma sihirbazını ya da okuyucudaki "Bu cildi tanı" seçeneğini kullandığınızda Fushi, görsel klasörü üzerinde mokuro'yu çalıştırır ve ortaya çıkan `.mokuro` dosyasını içe aktarır. Sık görülen hataların her birinin açık bir iletisi vardır — mokuro çalıştırılabilir dosyası bulunamadı, mokuro uzun süre çıktı üretmedi ve durduruldu, mokuro sıfırdan farklı bir kodla çıktı, mokuro bitti ancak .mokuro çıktısı bulunamadı — bu yüzden yolu ve mokuro'nun komut satırından çalışıp çalışmadığını kontrol edin.

## Yerleşik Mokuro kataloğu: OCR'ı hazır ciltleri indirin

Manga kaynakları arasında, topluluğun hazırladığı ve `.mokuro` OCR verisiyle birlikte gelen mangaları içeren bir **Yerleşik Mokuro kataloğu** (varsayılan olarak mokuro.moe'deki katalog) bulunur:

1. **Göz at → Kaynaklar** (manga kitaplığındaki "Kaynaklar" sekmesi de aynı şekilde çalışır), "Manga"yı seçin ve **Yerleşik Mokuro kataloğu**nu açın;
2. "Seri ara" ile bir başlık bulun, istediğiniz ciltleri işaretleyin ve **Seçilenleri indir**'e basın;
3. her cilt üç aşamadan geçer — OCR verisini indirme, cilt arşivini indirme, açma — büyük arşivler kesintiden sonra kaldığı yerden devam eder, geçici sunucu hataları otomatik olarak yeniden denenir; ilerleme indirme kuyruğunda "Manga katalog indirmeleri" altındadır ve tamamlanan ciltler "İçe aktarıldı" olarak görünür.

İndirdikten sonra hemen okuyup dokunabilirsiniz — tanıma adımı yoktur. Bu giriş, uzantıların sağladığı manga kaynaklarıyla aynı listede yer alır; solundaki anahtarı kapatırsanız Göz at'tan kaybolur. Katalog sitesinin adresi **Ayarlar → Manga** altında "Çevrimiçi katalog" grubunda değiştirilebilir ("Çevrimiçi katalog URL'si"; boş bırakmak varsayılan site demektir).

**Platform sınırları**: yerleşik Mokuro kataloğu çevrimiçi bir manga kaynağı sayıldığından, **iOS sürümünde App Store kuralları gereği yoktur** (Mihon uzantı kaynaklarıyla aynı); Android, Windows, macOS ve Linux'ta kullanılabilir. iOS kullanıcıları yine de bir bilgisayarda `.mokuro` dosyalarını sayfa görselleriyle hazırlayıp CBZ / ZIP olarak paketleyebilir ve iPhone / iPad'e içe aktarabilir, bkz. [iOS sürümünde neler eksik?](/faq/ios-limits.tr).

Daha fazla çevrimiçi manga kaynağı için [Mihon / Aniyomi uzantıları nedir?](/faq/mihon.tr) ve [çevrimiçi manga okuma](/faq/manga-online.tr) yazılarına bakın.
