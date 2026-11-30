---
title: "Fushi'de Japon mangasını çevrimiçi nasıl okurum, OCR ile sözcük arayıp kartı nasıl oluştururum?"
description: "Bir manga kaynağı uzantısı kuruluyken Göz at bölümünden bir seri bulun ve çevrimiçi okumak için bir bölüme dokunun ya da seriyi rafınıza ekleyip bölümleri indirin. Cihazdaki OCR konuşma balonlarını okuduktan sonra metne dokunarak sözcük arayabilir ve Anki kartları oluşturabilirsiniz. Windows, macOS, Android ve Linux'ta kullanılabilir (iOS'ta çevrimiçi manga kaynağı yoktur); uzantılarla uğraşmak istemiyorsanız yerleşik Mokuro kataloğu OCR verileriyle birlikte gelir."
category: "Manga"
order: 70
date: 2026-11-30
lang: tr
---

Önce en az bir manga kaynağı uzantısı kurmanız gerekir ([Mihon / Aniyomi uzantıları nedir?](/faq/mihon.tr) yazısına bakın). Windows, macOS, Android ve Linux'ta kullanılabilir; App Store kuralları gereği iOS sürümünde çevrimiçi manga kaynağı yoktur.

## Bul → çevrimiçi oku veya rafa ekle

**Göz at → Kaynaklar** bölümüne gidin (manga kütüphanesindeki "Kaynaklar" sekmesi de aynı şekilde çalışır), "Manga"yı seçip bir kaynak açın: **Popüler / En yeni / Ara** bölümleri vardır; "Keşfet" sayfası da popüler, yüksek puanlı ve yükselişteki serileri listeler ve bunları etkin kaynaklarınızla eşleştirir.

Bir seri açın ve **çevrimiçi okumak için bir bölüme dokunun**; önce indirmeniz gerekmez. Takip ettiğiniz seriler için **Manga rafına ekle** seçeneğini kullanın: seri yerel manga gibi rafta durur ve bölüm listesi kaynak sitesini izler.

## Bölüm indirme

Çevrimdışı okumak veya bölümlerin tamamını tanıtmak için indirin: bir bölümün yanındaki "İndir" ya da "Tümünü indir". "Yeni bölümleri otomatik indir" açıkken yeni bölümler site yayımlar yayımlamaz alınır. İlerleme **Göz at → İndirmeler** altındadır ve indirme kuyruğu duraklatılıp sürdürülebilir.

## Metni tanıma (OCR)

Manga sayfaları görsel olduğundan, balonlardaki metne dokunabilmeniz için önce tanınması gerekir. Tanıma cihazda çalışır; ilk seferde **Manga OCR** ayarlarında "Modelleri indir"e basın (indirme olmazsa "yerel modelleri içe aktar" da vardır).

- **İndirilen bölümler**: **Bu bölümü tanı**ya veya "İndirilen tümünü tanı"ya basın; "İndirdikten sonra tanı" işaretliyse bölümler indirme biter bitmez tanınır.
- **Okurken tanıma**: okuyucunun "OCR tetikleyicisi"ni **Açılınca** olarak ayarlarsanız, bir cilt veya bölüm açıldığında tanıma o anki sayfadan arka planda başlar; ilerleme sağ üst köşede görünür. Çevrimiçi okunan bölümler de bulunduğunuz yerden itibaren sayfa sayfa tanınır, yalnızca sonuçlar saklanmaz; tüm ciltte tam bir geçiş için bölümü indirin.
- **Diğer motorlar**: "Varsayılan OCR motoru" altında cihazın kendi OCR'ını da seçebilirsiniz (indirilecek model yoktur ama dikey balonlarda ve el yazısında belirgin biçimde daha kötüdür; iOS / macOS'ta dikey metni Apple Vision işler) ya da Google Lens'i (çevrimiçi; sayfa görselleri Google'a yüklenir). Bir [Fushi Bağlantısı](/faq/interconnect.tr) ana makinesi kuruluysa işi eşleştirilmiş Fushi Bağlantısı sunucusuna devredebilirsiniz; böylece telefon hiç model indirmez. Windows'ta yerel modeller GPU'yu kullanabilir.

Tanıma bittikten sonra bölümü açın ve **bir balondaki metne dokunarak arayın**; artı düğmesi bu sayfanın görselini taşıyan bir kart oluşturur. Panel panel okuma, konuşma metni şeridi, balonu yerinde yakınlaştırma, yapay zekâ ile büyütme ve sesli okuma yerel mangadaki gibi çalışır, bkz. [yerel manga yazısı](/faq/manga-local.tr); tüm ciltlerin OCR ilerlemesi manga rafının üst çubuğundaki **OCR görevleri** altındadır.

## Uzantısız yol: yerleşik Mokuro kataloğu

Manga kaynakları arasında **yerleşik bir Mokuro kataloğu** bulunur: topluluk tarafından hazırlanmış ve OCR verileriyle (`.mokuro`) birlikte gelen mangalar. Bir cilt seçin, indirin ve hemen okuyup dokunun; tanıma adımı yoktur.

## Sık karşılaşılan durumlar

- **Site giriş istiyor**: kaynağın menüsünde "Giriş yap" vardır; sitede oturum açın, ardından oturumu korumak için "Tamam"a dokunun. Masaüstünde "Tarayıcıdan içe aktar" da kullanılabilir; bu, sistem tarayıcınızdaki oturumu Fushi tarayıcı uzantısı üzerinden getirir.
- **Bölüm kilitli**: sitenin sattığı veya kiraladığı bölümlerin kilidi henüz uygulama içinde giriş yaparak açılamaz.
- **Tanıma karışık / balonlar kaçırıldı**: dikey el yazısı ve süslü yazı tiplerinde doğruluk sınırlıdır; taramaları daha iyi bir kaynak deneyin ya da Mokuro kataloğunda aynı başlığın olup olmadığına bakın.
- **Site doğrulaması / hiçbir şey bulunamadı**: bkz. [uzantılar yazısındaki sık karşılaşılan durumlar](/faq/mihon.tr).
