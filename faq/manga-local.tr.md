---
title: "Yerel mangayı (CBZ / ZIP / PDF / görsel klasörleri) Fushi'ye nasıl aktarır, sözcük arar ve kart oluştururum?"
description: "Manga kütüphanesinin İçe aktar sayfasında “Manga İçe Aktar” veya “Klasör içe aktar” seçeneğini kullanın: CBZ / ZIP / PDF / .mokuro / görsel klasörleri desteklenir, CBR / RAR / CB7 için 7-Zip gerekir. İçe aktardıktan sonra cihaz üzerindeki manga OCR konuşma balonlarını okur; metne dokunup sözcük arayabilir ve cümleyle sayfa görselini taşıyan kartlar oluşturabilirsiniz (varsayılan olarak Fushi tekrarına, isterseniz Anki'ye)."
category: "Manga"
order: 71
date: 2026-11-30
lang: tr
---

Manga, Japonca öğrenirken bırakmadan sürdürmesi en kolay materyallerden biridir: resimler anlamı tahmin etmenize yardım eder, diyaloglar kısa ve günlük konuşma dilindedir ve tek bir ciltte bile kelime hazineniz gözle görülür biçimde büyür. Sorun şu ki manga sayfaları görsel olduğundan metni seçemezsiniz. Fushi'nin çözümü önce **manga OCR** çalıştırmaktır: balonlardaki metni tanır ve sayfanın üstüne görünmez bir metin katmanı yerleştirir; ardından tıpkı bir e-kitapta olduğu gibi sözcüklere dokunup kart oluşturabilirsiniz. Bu makale zaten elinizde olan manga dosyalarını ele alır: nasıl içe aktarılır, tanınır ve onlardan kart oluşturulur. Çevrimiçi takip ettiğiniz manga için [Mangayı çevrimiçi nasıl okurum ve kart oluşturmak için metni nasıl OCR ile tanırım?](/faq/manga-online.tr) makalesine bakın.

Yerel içe aktarma ve okuma iOS dahil tüm platformlarda çalışır (App Store kuralları gereği iOS sürümünde yalnızca çevrimiçi manga kaynakları bulunmaz).

## Fushi hangi manga biçimlerini destekler?

Manga kütüphanesindeki bir “cilt” aşağıdakilerden herhangi biri olabilir; Fushi yalnızca uzantıya değil, dosyanın içeriğine bakarak karar verir:

- **Görsel klasörü**: bir cildin sayfalarını JPG / JPEG / PNG / WebP / GIF / BMP biçiminde içeren tek bir klasör.
- **CBZ / ZIP**: arşiv içindeki sayfa görselleri. `.zip` aynı zamanda Yomitan sözlüklerinin de uzantısıdır; bu yüzden Fushi, arşivi manga olarak içe aktarmadan önce açıp gerçekten sayfa görselleri içerip içermediğini denetler.
- **CBR / RAR / CB7**: açmak için 7-Zip gerekir. Windows yükleyicisi bunu içerir; macOS / Linux'ta `7z` veya `7za` kurulu ve PATH üzerinde olmalıdır. Telefonda içe aktarılmazlarsa önce bir bilgisayarda CBZ'ye dönüştürün veya bir görsel klasörüne açın.
- **PDF**: taranmış manga çoğu zaman tek bir PDF olarak gelir; manga kütüphanesi bunu sayfa sayfa görsellere dönüştürür. Aynı PDF'yi kitaplıktan içe aktarırsanız PDF okuyucuda bir PDF kitabı olur; manga olarak okumak için manga kütüphanesinden içe aktarın.
- **EPUB (taranmış)**: yalnızca sayfa görselleri içeren bir EPUB de manga olarak içe aktarılabilir; gerçek metin içeren normal bir EPUB kitaplığa aittir, bkz. [e-kitap okuyucu](/faq/epub-reader.tr).
- **.mokuro**: mokuro aracının ürettiği OCR sonuç dosyası. Sayfa görselleriyle birlikte içe aktarırsanız metin zaten hazırdır, tanıma gerekmez; bkz. [mokuro nedir?](/faq/mokuro.tr).

Bir manga arşivini yanlışlıkla kitaplıktan içe aktarırsanız Fushi “Bu bir manga gibi görünüyor” iletisini gösterir; manga akışına geçmek için **Manga olarak içe aktar**'a basın. Android'de bir dosya yöneticisinden veya başka bir uygulamadan bir CBZ / CBR / CB7 dosyasını Fushi ile “Birlikte aç” veya Fushi'ye “Paylaş” yaparak doğrudan içe aktarabilirsiniz.

## Nasıl içe aktarılır: tek cilt, toplu veya Fushi'nin taramaya devam ettiği klasör

Alt çubuktaki **Manga** → üstteki **İçe aktar** sekmesine gidin. Üç düğme vardır:

1. **Manga İçe Aktar**: içe aktarma iletişim kutusunu açar; burada “Manga dosyası seç” veya “Manga klasörü seç” diyebilir ya da dosyaları doğrudan kutunun üzerine sürükleyebilirsiniz (masaüstü). Tek bir cilt için başlık yazabilirsiniz; boş bırakırsanız dosya adı kullanılır.
2. **Klasör içe aktar**: bir klasör seçtikten sonra nereye gideceği sorulur — **Kütüphane kaynağı olarak ekle** (yeni manga için bu klasörü taramaya devam eder; sürekli cilt eklediğiniz bir klasör için uygundur) veya **Yalnızca bir kez içe aktar**.
3. **Ağ**: bir SFTP / FTP / WebDAV uzak kütüphanesini kaynak olarak ekler; NAS'ta saklanan manga için kullanışlıdır.

Toplu içe aktarma kuralı: seçtiğiniz klasörde sayfa görselleri yoksa ama doğrudan bir dizi tam cilt dosyası (CBZ / ZIP / EPUB / .mokuro vb.) varsa Fushi, N cilt dosyası bulduğunu ve her birini dosya adıyla ayrı bir kitap olarak içe aktaracağını söyler, ardından kaç tanesinin başarılı olduğunu, atlandığını ve başarısız olduğunu bildirir. Hem sayfa görselleri hem de cilt dosyaları içeren bir klasör görsel klasörü olarak ele alınır.

## İçe aktarırken tanıma: OCR ile içe aktarma sihirbazı

İçe aktarma iletişim kutusunun altında OCR sihirbazını açan **OCR ile manga içe aktar** düğmesi bulunur: bir görsel klasörü seçin, isterseniz bir başlık yazın, sonra şunlardan birini seçin —

- **OCR başlat**: önce tüm cildi tanıyıp sonra kütüphaneye ekler; ilerleme “Sayfa x / y” olarak gösterilir;
- **OCR'siz içe aktar**: şimdi ekler, tanımayı daha sonra okuyucuda yaparsınız.

Sihirbazda doğrudan motor ayarlarına götüren bir **OCR ayarları** düğmesi vardır; böylece yeni indirdiğiniz bir modeli geri döndüğünüzde seçebilirsiniz. Klasörde zaten bir `.mokuro` dosyası varsa sihirbaz normal içe aktarmayı kullanmanızı söyler; kütüphanede zaten bulunan bir kitapta sihirbazı çalıştırmaya “Cilt metnini tanı” denir ve tüm sayfalarda OCR verisi varsa yeniden çalıştırmaya gerek olmadığını bildirir (yeniden çalıştırmak verinin üzerine yazar).

## Metni tanıma ve dokunarak arama

Yerel tanıma ilk seferde bir model gerektirir: **Ayarlar → Manga → Manga OCR** (**Ayarlar → Modeller → OCR** ile aynı sayfa); bir “Yerel OCR modeli” seçip **Modelleri indir**'e basın; uygulama içi indirme olmazsa kendi indirdiğiniz dosyaları (veya bunları içeren bir zip'i) getirmek için **Yerel model içe aktar**'ı kullanın. Model ve motor seçimi [Manga OCR metni yanlış okuyor — ne yapabilirim?](/faq/manga-ocr-tips.tr) makalesinde anlatılır. Varsayılan “Varsayılan OCR motoru” yerel modeldir — tamamen çevrimdışı, hiçbir şey yüklenmez; “Cihaz OCR'ı”na veya ağ bağlantısı gerektiren ve sayfa görsellerini Google'a yükleyen Google Lens'e de geçebilirsiniz (tanımadan önce onayınızı ister). Tüm cildi tanıma arka planda sıraya alınır; manga rafının üst çubuğundaki **OCR görevleri** ilerlemeyi gösterir ve duraklatıp sürdürmenizi sağlar.

Tanımayı iki yolla başlatabilirsiniz; **Okuyucu ayarları → OCR** içinde “OCR tetikleyicisi”:

- **Açılınca**: bir cildi açmak, geçerli sayfadan başlayarak tüm cildi arka planda tanımaya başlar; ilerleme sağ üst köşede görünür;
- **Manuel**: araç çubuğuna, istediğinizde kullanmanız için bir **Bu cildi tanı** düğmesi eklenir.

Sonuçlar manganın verisine (mokuro'nun kullandığı biçimde) geri yazılır; bir sonraki açışınızda hiçbir şeyin yeniden çalıştırılması gerekmez. Tanındıktan sonra:

- sözlüğü açmak için **balondaki metne dokunun**, tıpkı bir e-kitapta olduğu gibi;
- masaüstünde fareyi hareket ettirirken **Shift** tuşunu basılı tutarak üzerine gelince arama yapın; “Üzerine gelince OCR metnini ara” açıksa Shift gerekmez;
- her metin kutusunun çerçevesini görmek için “Tanınan metin bölgelerini göster”i açın; bu, “tanınmadı” ile “dokunuşu ıskaladım” durumlarını ayırt etmeye yardımcı olur.

## Kart oluşturma: karta ne girer?

Kart oluşturmak için arama açılır penceresindeki artıya basın. Diğer tüm ortam türleriyle aynı kart oluşturma ayarlarını kullanır: kartlar varsayılan olarak [Fushi tekrarına](/faq/srs.tr) gider; Anki'yi kullanmaya devam etmek isterseniz **Ayarlar → Kart Oluşturma → Kart hedefi**'ni Anki olarak ayarlayın (Anki henüz bağlı değilse [Anki'yi nasıl bağlarım?](/faq/anki.tr) makalesini okuyun). Sıfırdan bir anlatım için [ilk kartınız](/faq/first-card.tr) makalesine bakın:

- **Cümle**: OCR geometrisinden yeniden kurulan tam cümle — yalnızca tek sözcük değil, dokunduğunuz balon;
- **Görsel**: dokunduğunuz metnin gerçekten bulunduğu sayfa. İki sayfa yan yana gösteriliyorsa ikisinin ilkini değil, metnin bulunduğu sayfayı alır;
- sözcük, okunuş, tanımlar ve diğer alanlar her zamanki gibi sözlükten gelir.

Mangada ses kaydı olmadığından kartta genellikle cümle sesi bulunmaz ([seslendirmeli manga](/faq/voiced-manga.tr) hâline getirilmiş ciltler hariç; orada repliklerin sesi vardır); sözcüğün kendi telaffuzu yine de her zamanki gibi eklenebilir, bkz. [sözcük sesi](/faq/word-audio.tr).

## Daha rahat okuma: panel panel, balon yakınlaştırma, büyütme, sesli okuma

Tanınan ciltler okuyucuda şu okuma yardımcılarını alır (3.4.0'dan beri):

- **Panel panel oku**: sayfada her seferinde bir konuşma balonu üzerinden ilerlenir, geri kalanı karartılır (karartma şiddeti ayarlanabilir); sayfanın tanınan satırlarını metin olarak dizen **Konuşma metni şeridi** ile birlikte küçük veya el yazısı harfleri okumak ve dokunmak kolaylaşır. **Yapay zeka panel gezintisi** açıkken algılanan paneller, sayfa çevrilmeden önce tek tek odaklanır.
- **Konuşma balonlarını yerinde yakınlaştır**: yalnızca o balonu büyütmek için bir balonun üzerinde bekleyin (masaüstünde seçiminize göre Ctrl'ye basılı tutun veya bekleyin); tüm sayfa yakınlaşmaz.
- **Düşük çözünürlüklü sayfalar için yapay zeka ile büyütme**: düşük çözünürlüklü taramalar cihazınızda büyütülür; hızlı, hafif bir mod ile Windows GPU'su gerektiren yüksek kaliteli bir mod vardır.
- **Sesli okuma**: araç çubuğundaki “Sesli oku”, tanınan satırları konuşma sentezi ile tek tek okur; önceki / sonraki satır denetimleri vardır.

## Okuyucu ayarları ve sık görülen sorunlar

Okuyucu ayarları “Mod / Filtreler / OCR” sayfalarına ayrılmıştır. Sık kullanılanlar: **Okuma yönü** (Japon mangası için “Sağdan sola”yı seçin), **Okuma modu** (Çift sayfa / Webtoon / Dikey sayfalar vb.), **Çift sayfa kaydırması** (sayfa çiftleri yanlışsa “Kapak tek başına” veya “1. sayfadan eşleştir”e geçin), **Geniş sayfalar tek başına**, **Kenarları kırp**, **Geniş sayfaları böl**, ayrıca parlaklık, kontrast, Renkleri ters çevir ve Gri tonlama gibi filtreler. Ayarlar genel olabilir veya yalnızca geçerli eser için belirlenebilir.

- **İçe aktardıktan sonra sayfa yok**: görsellerin yukarıda sayılan biçimlerden birinde olduğundan emin olun; yanlış düzeyi seçmek (alt klasörlerle dolu bir üst klasör) de buna yol açar — belirli cildin klasörünü seçin veya toplu içe aktarmayı kullanın.
- **CBR / RAR içe aktarılmıyor**: masaüstünde 7-Zip kurun (Windows'ta zaten vardır), telefonlarda CBZ'ye dönüştürün.
- **iOS'ta .mokuro seçilince sayfa görselleri yok**: iOS'ta tek bir .mokuro dosyası seçmek, yanındaki sayfa görsellerini getirmez. Cildin klasörünün tamamını (.mokuro ile sayfa görselleri klasörünü) seçin veya cildi bir .zip / .cbz olarak paketleyip onu içe aktarın.
- **Dokunmak hiçbir şey yapmıyor**: önce sayfanın tanındığından emin olun (“Tanınan metin bölgelerini göster” kutuları gösterir). Kutu yoksa sayfa tanınmamıştır veya motor ayarlanmamıştır; kullanılabilir OCR motoru yok deniyorsa bir model indirin veya Manga OCR ayarlarında motoru değiştirin.

Henüz Fushi'niz yoksa [indirme sayfasına](/tr/download) gidin; öğrenmenin daha fazla yolu için [daldırma](/tr/immersion) sayfasına bakın.
