---
title: "Fushi hangi kitap biçimlerini içe aktarabilir? EPUB, PDF ve TXT'yi kitaplığıma nasıl eklerim?"
description: "EPUB, PDF ve TXT, HTML, Markdown gibi düz metinler (otomatik olarak EPUB'a dönüştürülür) içe aktarılabilir; ayrıca yapıştırılan metin doğrudan okunabilir, 7z / zip / rar arşivleri bütün olarak (şifreli ve çok parçalı olanlar dahil) içe aktarılabilir, yalnızca altyazı + sesle sesli kitap oluşturulabilir, klasörlerin tamamı taranabilir ve bir Hoshi Reader yedeğinden geçiş yapılabilir. MOBI / AZW3 ve DRM korumalı e-kitaplar desteklenmez."
category: "Kitaplar"
order: 65
date: 2026-11-30
lang: tr
---

Fushi'de light novel okumanın ve sözcükleri tek dokunuşla aramanın ilk adımı, kitapları kitaplığınıza eklemektir. Bu makale **neleri içe aktarabileceğinizi, neleri aktaramayacağınızı, hangi giriş noktalarını kullanacağınızı** ve her biçimin içe aktarıldıktan sonra ne kadar ileri gittiğini anlatır.

## Desteklenen biçimler

| Biçim | Neye dönüşür | Dokunarak sözcük arama | Notlar |
|---|---|---|---|
| **EPUB** | EPUB olduğu gibi | Evet | Tercih edilen biçim: özgün düzeni, furigana'yı, içindekiler tablosunu ve çizimleri korur |
| **PDF** | Sayfa sayfa gösterilen bir PDF kitabı | Evet, metin katmanı olan PDF'lerde | İlerleme sayfa numarasıyla izlenir, yer imleri desteklenir; taranmış PDF'lerde metin yoktur — aşağıya bakın |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, ayrıca RST, Org, CSV, TSV, LOG, JSON, XML | Otomatik olarak EPUB'a dönüştürülür | Evet | Yalnızca metin, özgün düzen yok |
| **Altyazılar (SRT / VTT / ASS / SSA / LRC) + ses** | Altyazı metninden yeniden oluşturulan bir sesli kitap | Evet | Elinizde kitap yoksa bir alternatif — bkz. [Sesli kitapları nasıl kullanırım?](/faq/audiobook.tr) |

**Desteklenmeyenler**: MOBI, AZW3 ve KFX gibi Kindle biçimleri, FB2, Word belgeleri (DOCX) ve **DRM** (kopya koruması) içeren her dosya. Kindle biçimlerinin önce başka bir araçla EPUB'a dönüştürülmesi gerekir; DRM korumalı kitaplar Fushi tarafından açılamaz ve Fushi, DRM'yi kaldırmak için hiçbir yol sunmaz — satın alırken DRM'siz EPUB satan mağazaları tercih edin.

Aynı kitap birden fazla biçimde mevcutsa **EPUB'u seçin**: özgün dikey düzeni, furigana'yı ve içindekiler tablosunu korurken yazı tipi boyutunu ve yazı tipini serbestçe değiştirmenize izin veren tek biçimdir. PDF, sayfa düzenin kendisinin içerik olduğu kitaplara (ders kitapları, çizelgelerle dolu kitaplar) uygundur; TXT ise düz metin web roman arşivlerine uygundur — okuması en sade olanıdır, ancak sözcük arama ve kart oluşturma aynı şekilde çalışır.

Manga buradan geçmez: "Kitap içe aktar" içinde CBZ / ZIP görsel arşivi veya `.mokuro` dosyası gibi bir manga dosyası seçerseniz, Fushi "Bu bir manga gibi görünüyor" der ve onayınızdan sonra dosyayı manga içe aktarıcısına devreder.

## Giriş noktası 1: Kitap içe aktar (tek tek)

Alt çubukta **Kitaplar → İçe aktar** yolunu izleyin ve **Kitap içe aktar**'a dokunun (kitaplık boşken "İçe aktarmaya git" de sizi buraya getirir; karşılama sırasındaki "Kitapları ve sesli kitapları içe aktar" adımı da aynı iletişim kutusudur):

1. **EPUB seç** (kitap dosyasını seçin): bir EPUB, PDF veya metin dosyası seçin; başlık dosya adından doldurulur;
2. **Kitap başlığı** ve **Yazar (isteğe bağlı)** düzenlenebilir;
3. Farklı bir kapak kullanmak için **Kapak Görseli Seç**'e dokunun;
4. Yalnızca okumak istiyorsanız hemen içe aktarabilirsiniz. Sesli kitap için ayrıca **Altyazı dosyaları seç** ve **Ses dosyalarını seç**'i kullanın; Fushi altyazıları metinle hizalar.

Kitaplığınızda aynı ada sahip bir kitap zaten varsa "Yinelenen kitap" istemi görünür: "Evet, sonek ekle" numaralı bir sonekle bir kopya daha içe aktarır, "Hayır, iptal et" bu kitabı atlar. (3.4.2'den beri, rafınızdaki kitabın dosyaları kaybolmuşsa özgün dosyayı yeniden içe aktarmak kitabı yerinde yeniden doldurur ve okuma ilerlemesini, istatistikleri ve koleksiyonları korur.)

**Arşivlerin tamamı**: 3.4.0'dan beri "EPUB seç" altında bir 7z / zip / rar arşivi seçebilirsiniz; Fushi arşivi açar, içindeki tüm EPUB / PDF / TXT dosyalarını tek seferde içe aktarır ve tek bir özetle bitirir (kaç tanesi içe aktarıldı, kaç tanesi zaten rafta, kaç tanesi başarısız oldu). Şifreli arşivler parola ister ("Parolayı hatırla" kutusunu işaretleyebilirsiniz); çok parçalı arşivlerde ilk parçayı (`.001`) seçersiniz, diğer parçalar aynı klasörde olmalıdır. Yalnızca sayfa görselleri içeren bir arşiv manga içe aktarmaya devredilir. zip ve 7z beş platformda da açılır; rar için 7-Zip gerekir (Windows yükleyicisiyle birlikte gelir; macOS / Linux'ta `7z` veya `7za` PATH'inizde olmalıdır).

Masaüstünde (Windows, macOS, Linux) dosyaları **doğrudan kitaplık penceresine sürükleyebilirsiniz**; bu, dosyası önceden doldurulmuş aynı içe aktarma iletişim kutusunu açar. Telefonlarda da kısayollar var:

- **Android**: bir dosya yöneticisinde, tarayıcıda, sohbet uygulamasında veya başka bir uygulamada bir EPUB / PDF / TXT (ya da CBZ / CBR / CB7 manga) için Fushi ile "Birlikte aç" veya Fushi'ye "Paylaş" seçeneğini kullanın; dosya hemen içe aktarılır ve açılır;
- **iOS**: kitapları Dosyalar uygulamasında iPhone'umda (veya iPad'imde) › Fushi › Books içine koyun, ardından Fushi'ye dönüp "Dosyalar uygulamasından içe aktar"a dokunun; bkz. [Fushi'yi iOS'a nasıl kurarım?](/faq/ios-limits.tr).

## Hiç dosya yoksa: yapıştırılan metni okuma

Elinizde yalnızca bir metin varsa (bir web makalesi, bir sohbet kaydı, şarkı sözleri) **Kitaplar → İçe aktar → Metin yapıştır** yolunu izleyin: metni yapıştırın veya yazın, bir başlık verin ve "Oku"ya dokunun. Metin, okuma konumu korunarak kitaplığınıza bir kitap olarak kaydedilir; sözcük arama ve kart oluşturma diğer kitaplardaki gibi çalışır.

## Giriş noktası 2: Klasör içe aktar (toplu)

Kitaplarla dolu bir dizinin tamamı için **Kitaplar → İçe aktar → Klasör içe aktar**'ı kullanın, dizini seçin, ardından iki seçenekten birini belirleyin:

- **Kütüphane kaynağı olarak ekle**: Fushi dizini hatırlar ve taramayı sürdürür; böylece dizine bıraktığınız yeni kitaplar otomatik olarak eklenir;
- **Yalnızca bir kez içe aktar**: tarar ve içe aktarır, tarama konumunu saklamaz.

Klasör taraması yalnızca **EPUB ve PDF** dosyalarını alır (TXT ve diğer metin dosyalarını "Kitap içe aktar" ile tek tek içe aktarın). Bir kitapla aynı ada sahip altyazı ve ses dosyaları, sesli kitap materyali olarak onunla eşleştirilir. Bir kitabı kütüphane kaynağı dizininden silerseniz Fushi onu bir sonraki taramada kitaplıktan kaldırır (yalnızca kütüphane girdisine dokunulur — kaynak dosyalarınızın hiçbiri silinmez); dosyayı geri koyarsanız sonraki tarama onu yeniden içe aktarır.

Bir kütüphane kaynağı uzak bir dizin de olabilir: **Kaynak ekle** altında **Ağ** (SFTP / FTP / WebDAV uzak kütüphane) seçin; Fushi uzaktaki kitapları içe aktarmadan önce cihaza indirir — kitaplarınızı bir NAS'ta tutuyorsanız kullanışlıdır.

## Giriş noktası 3: başka bir okuyucudan geçiş

Hoshi Reader kullandıysanız kitaplarınız, okuma konumlarınız ve okuma istatistikleriniz birlikte taşınabilir: Hoshi Reader'da "Settings › Backup" altında kütüphanenizi yedekleyerek bir `Books_….hoshi` dosyası edinin; ardından Fushi'de **Ayarlar → Senkronizasyon ve Yedekleme → Yerel yedek → Üçüncü taraf içe aktarma**'yı açın ve **Yedek dosyasını seç**'e dokunun. İçe aktarmadan önce kaç kitabın yeni, kaçının kitaplığınızda zaten mevcut olduğunu gösteren bir önizleme görürsünüz; zaten mevcut olan kitaplar iki kez içe aktarılmaz ve aynı yedeği yeniden içe aktarmak hiçbir şeyi çift saymaz.

Dosya içe aktarmayı gerektirmeyen iki yol daha:

- **Çevrimiçi web romanları**: LNReader eklentileriyle çevrimiçi okuyun veya bir bölüm aralığını EPUB olarak doğrudan kitaplığa indirin — bkz. [LNReader eklentileriyle web romanlarını çevrimiçi nasıl okurum?](/faq/novel-online.tr) (iOS'ta kullanılamaz);
- **Başka bir cihazdaki kitaplar**: [Fushi Birlikte Çalışma](/faq/interconnect.tr) kurulduktan sonra bir bilgisayarın veya sunucunun kütüphanesindeki kitaplar doğrudan telefonunuzda okunabilir.

## İçe aktarıldıktan sonra biçimlerin farkları

**EPUB** en eksiksiz deneyimi sunar: dikey metin, furigana, kitabın CSS'si, çizimler ve içindekiler tablosu korunur; üç okuma modunun tümü ve her tipografi ayarı kullanılabilir — bkz. [Fushi'de EPUB light novel'lar nasıl okunur?](/faq/epub-reader.tr).

**PDF**, ayrı bir PDF okuyucusunda sayfa sayfa, basılı baskıyla aynı düzende gösterilir; ancak yazı tipi boyutunu değiştiremez veya dikey ile yatay metin arasında geçiş yapamazsınız. PDF'nin bir metin katmanı varsa (doğrudan metinden dışa aktarılmışsa) metne dokunmak sözcük arar ve kart oluşturur; **taranmış bir PDF**'de (her sayfa bir görseldir) metin yoktur, dolayısıyla dokunulacak bir şey de yoktur — Kitaplar'da kitaba uzun basın ve sayfa sayfa mangaya dönüştürmek için "Manga'ya dönüştür"ü seçin; manga OCR'ı metni tanıdıktan sonra metin dokunulabilir hale gelir; PDF'ye dönmek için "Kitaba geri dönüştür"ü seçin. Görsel tabanlı EPUB'lar da aynı şekilde dönüştürülebilir.

**TXT ve diğer düz metinler** basit bir EPUB'a dönüştürülür: paragraflar boş satırlardan bölünür ve yaklaşık her 30.000 karakterde yeni bir bölüm başlar (bölümler "Bölüm 1", "Bölüm 2"… olarak adlandırılır — özgün metindeki 「第一章」 gibi başlıklar algılanmaz); Markdown `#` başlıkları metinde başlık olur. İçe aktarıldıktan sonra düzen tamamen okuyucu ayarlarınıza bağlıdır — bkz. [Tipografi ayarları](/faq/reader-typography.tr).

Kodlama seçmeniz gerekmez: UTF-8 / UTF-16'nın yanı sıra **Shift-JIS, EUC-JP, GBK, Big5 ve EUC-KR gibi eski kodlamalar beş platformda da otomatik algılanır** (Android ve iOS önce sistemin karakter kümesi algılamasını dener, bu karar veremezse masaüstü sürümlerindeki gibi Fushi'nin yerleşik algılamasına geçer). Yine de tanımlanamayan nadir dosya UTF-8 olarak çözülür ve bozuk karakterlerle çıkar; dosyayı bir metin düzenleyicide UTF-8 olarak yeniden kaydedip tekrar içe aktarın.

## Sık karşılaşılan durumlar

- **"Desteklenmeyen dosya biçimi"**: uzantı yukarıdaki tabloda yok — örneğin MOBI, AZW3 veya DOCX.
- **İçe aktarılan bir kitap açılmıyor**: büyük olasılıkla DRM içeriyor ya da EPUB'un kendisi bozuk.
- **İçe aktarılan bir TXT bozuk görünüyor**: kodlaması tanınmadı; bir metin düzenleyicide UTF-8 olarak yeniden kaydedip tekrar içe aktarın.
- **Bir klasördeki TXT dosyaları alınmadı**: klasör taraması yalnızca EPUB ve PDF'yi tanır; TXT için "Kitap içe aktar"ı kullanın.
- **Zaten içe aktardığınız bir kitaba sesli kitap eklemek**: Kitaplar'da kitaba uzun basın ve "Sesli kitap içe aktar"ı seçin — bkz. [Sesli kitapları nasıl kullanırım?](/faq/audiobook.tr).
- **Kitaplar ve veriler nerede saklanır**: içe aktarırken kitabın içeriği Fushi'nin kendi klasörüne kopyalanır; dolayısıyla tek başına içe aktarılan bir kitap, özgün dosyayı silseniz bile çalışmaya devam eder; ayrıntılar [Verilerim nerede saklanır?](/faq/data.tr) makalesinde.

Fushi'yi henüz kurmadınız mı? Platformunuzu [indirme sayfasından](/tr/download) seçin.
