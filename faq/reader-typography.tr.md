---
title: "Fushi okuyucusunda dikey / yatay metni, yazı tiplerini, yazı boyutunu, satır aralığını ve furiganayı nasıl ayarlarım?"
description: "Japonca hafif romanları okumak için gereken tüm düzen Okuyucu ayarlarında yer alır: tek dokunuşla dikey ve yatay metin arasında geçiş yapın, en sevdiğiniz Mincho veya Gothic yazı tipini gövde yazı tipi olarak içe aktarın; boyutu, satır yüksekliğini, kenar boşluklarını ve tek / çift sayfa görünümünü canlı önizlemeyle ayarlayın; furigana olduğu gibi gösterilebilir, dokununca açılabilir, soluklaştırılabilir veya okunuşları çalışmak için tamamen gizlenebilir."
category: "Kitaplar"
order: 63
date: 2026-11-30
lang: tr
---

Aynı EPUB ile bile farklı bir yazı tipi ya da biraz daha fazla satır aralığı, okumanın ne kadar yorucu olduğunu çok değiştirir. Fushi okuyucusundaki her düzen seçeneği okurken değiştirilebilir; metin kitaptan çıkmadan hemen yeni stille yeniden dizilir. Bu makale yön → yazı tipleri → aralıklar → furigana → temalar ve kitap stilleri sırasını izler ve uygulamadaki ayar adlarını kullanır.

## Nereden değiştirilir

- **Okurken**: kontrol çubuklarını açmak için boş bir yere dokunun ve **Okuyucu ayarları**'na dokunun. Panelin birkaç sayfası vardır: **Tema ve yazı tipi** (okuma kağıdı, gövde yazı tipi, yazı tipi boyutu, yazı tipi kalınlığı, furigana görünümü), **Yerleşim** (mod, yön, satır yüksekliği, kenar boşlukları, gelişmiş seçenekler), **Sayfa çevirme ve hareketler**, **Sesli kitap** ve **Arama**. Paneldeki kısa bir Japonca örnek metin, değişikliklerinizi siz yaparken önizler.
- **Kitabın dışında**: **Ayarlar → Okuma** aynı ayarları "Mod ve yön", "Sayfalar ve çift sayfalar", "Tipografi" ve "Kenar boşlukları" gibi gruplar altında sunar.

Bunlar küresel okuyucu ayarlarıdır; tüm kitaplar tek bir takımı paylaşır.

## Dikey veya yatay

**Okuyucu ayarları → Yerleşim → Sık kullanılanlar → Yazı yönü**: "Dikey" veya "Yatay". Varsayılan, Japon bunkobonları gibi sağdan sola okunan dikeydir; yatay web romanları, İngilizce kitaplar için ya da dikey metin size uymuyorsa yataya geçin. Geçiş okuma konumunuzu kaybettirmez.

Dikey metnin **Yerleşim → Gelişmiş** altında birkaç ek ince ayarı vardır (yataya geçince gizlenir):

- **Metin yönü**: dikey metin içindeki Latin harflerin ve rakamların nasıl dizileceği. "Karışık" (varsayılan) yarım genişlikli harfleri satır boyunca yan yatırır; "Dik" her harfi dik tutarak kanji gibi aşağı doğru dizer.
- **Karakter aralığı (dikey)**: yazı tipinin kendi dikey kerning'ini açar; noktalama işaretleri ve küçük kana daha sıkı durur.
- **VPAL (dikey alt.)**: yazı tipinin orantılı dikey glif'lerini açar ve kana aralığını daha doğal yapar. Farkı yalnızca yazı tipi bu OpenType özelliklerini gerçekten içeriyorsa görürsünüz.

Üç modun herhangi biri — sayfalı, kaydırma, görsel roman — her iki yönle birleştirilebilir; bkz. [Hangi okuma modunu kullanmalıyım?](/faq/reader-modes.tr).

## Yazı tipi, boyut ve kalınlık

**Gövde yazı tipi**, uygulama genelindeki **Yazı tipi kitaplığı**'nı açar; burada şunları yapabilirsiniz:

- **Yazı tipi dosyası içe aktar**: cihazınızdan TTF / OTF veya benzeri bir yazı tipi dosyası seçin;
- **URL'den içe aktar**: bir yazı tipi dosyasının indirme adresini yapıştırın;
- **Sistem yazı tipi ekle**: bilgisayarınızda zaten kurulu bir yazı tipini kullanın;
- **Önerilen Yazı Tipleri**: tek dokunuşla indirilen birkaç yaygın Çince / Japonca yazı tipi.

Her yazı tipi için "Yazı tipi rolleri"ni işaretleyebilirsiniz — "Roman Metni Yazı Tipi", "Sözlük Yazı Tipi", "Video Subtitle Font" vb. birbirinden bağımsızdır; öncelik belirlemek için yazı tiplerini sürükleyin: üsttekiler önce kullanılır, sonrakiler yalnızca eksik karakterleri tamamlar. Varsayılan "Varsayılan (kitap / sistem yazı tipi)"dir: hiçbir şey zorlanmaz, EPUB'un kendi bildirdiği yazı tipleri, yoksa sistem yazı tipi kullanılır.

Yazı tipi zinciri ayrıca **içerik diline** de bağlıdır: aynı kanji'nin Japonca, Basitleştirilmiş Çince ve Geleneksel Çince'de farklı standart biçimleri vardır ve Fushi yazı tiplerini kitabın diline göre seçer. EPUB dilini bildiriyorsa otomatik olarak o kullanılır; yanlış veya eksikse Kitaplar'da kitaba uzun basıp "İçerik dili"ni seçerek elle ayarlayın. Küresel varsayılan **Ayarlar → Genel → Varsayılan içerik dili** altındadır.

**Yazı tipi boyutu**: 8–128, varsayılan 22. Telefonda 18–24 genellikle rahattır; tabletler ve bilgisayarlar daha büyük değerler kullanabilir. **Yazı tipi kalınlığı**: 100–900, varsayılan 400 (normal); ekran soluk görünüyorsa veya yazı tipi çok inceyse 500–600'e çıkın.

## Satır yüksekliği, paragraflar ve kenar boşlukları

- **Satır yüksekliği**: 1–3×, varsayılan 1,65. Dikey metinde bu, sütunlar arasındaki boşluktur; furigana varken çok küçük satır yüksekliği okunuşları sıkıştırır, bu yüzden 1,6'nın altına inmemenizi öneririz.
- **Paragraf aralığı**: paragraflar arasında ek boşluk, 0–3em, varsayılan 0.
- **Paragraf girintisi**: her paragrafın kaç karakter girintileneceği, varsayılan 0 (kitabın kendi girintisi kullanılır).
- **Metin hizalama**: her satırı iki kenara da hizalar (dikey metinde üst ve alt).
- **Üst / alt / sol / sağ kenar boşluğu**: ekranın yüzdesi olarak, varsayılan sol ve sağ %2, üst ve alt 0. Telefonda daha fazla metin sığdırmak için düşürün, tablette daha çok boşluk için artırın.
- **Sayfa yayılımı** (**Yerleşim → Sık kullanılanlar** altında): yalnızca sayfalı modda, "Tek", "İki sayfa" ve "Otomatik" seçenekleriyle; varsayılan "Otomatik", açılmış katlanabilir cihazlarda ve geniş yatay pencerelerde iki sayfayı yan yana dizer.

## Furigana (ruby okunuşları)

Japonca kitaplarda kanji'lerin üstündeki küçük okunuşların nasıl gösterileceği **Okuyucu ayarları → Tema ve yazı tipi → Furigana görünümü** altında (ayrıca **Ayarlar → Okuma → Mod ve yön** altında) dört seçenekle ayarlanır:

- **Kapalı** (varsayılan): hiçbir şey gizlenmez, furigana olduğu gibi gösterilir;
- **Aç/kapat**: furigana varsayılan olarak gizlidir ama yerini korur (satır aralığı sıçramaz); bir sözcüğe dokunmak yalnızca o sözcüğün okunuşunu açar ve bu dokunuş arama tetiklemez — önce okunuşu tahmin edip sonra kontrol etmek için idealdir;
- **Gizli**: furigana hiç gösterilmez;
- **Soluk**: her zamanki gibi gösterilir ama metinle yarışmasın diye soluklaştırılır; hem açık hem koyu temada çalışır.

Ayrıca bir "Furigana'yı aç/kapat" kısayolu da vardır (oyun kolunda varsayılan olarak sağ çubuğa basmaya, R3, bağlıdır; varsayılan bir klavye tuşu yoktur ama bir tane atayabilirsiniz — bkz. [Kısayollar ve oyun kolu](/faq/shortcuts-gamepad.tr)): "Aç/kapat" modunda sayfadaki tüm okunuşları bir anda açar / yeniden gizler, "Soluk" modunda geçici olarak tam parlaklığı geri getirir; "Kapalı" ve "Gizli" modlarında etkisi yoktur. Aramalar furiganaya bağlı değildir — okunuşlar gizli olsa bile bir sözcüğe dokunmak yine okunuşunu verir.

## Temalar, kitap stilleri ve illüstrasyonlar

- **Okuma kağıdı**: **Tema ve yazı tipi** sayfasında (veya **Ayarlar → Görünüm** altında) "Açık okuma kağıdı" ve "Koyu okuma kağıdı" adlı iki satır vardır; ikisi de varsayılan olarak "Temayı izle"dir ve renkleri uygulamanın geçerli açık veya koyu temasından alır. İsterseniz elle de seçebilirsiniz — açık modda Ekru, Su mavisi veya Eye Care, koyu modda Gri, Koyu veya Siyah (Siyah, OLED ekranlarda daha çok pil tasarrufu sağlar). Uygulama açık ile koyu arasında geçtiğinde okuyucu da ilgili kağıda geçer.
- **Kitap stillerine öncelik ver**: varsayılan olarak açıktır ve EPUB'un kendi CSS'ine (başlık stilleri, özel düzenler) saygı gösterir. Kitabın stilleri ayarlarınızla çatıştığında (örneğin kitapta sabit kodlanmış bir yazı boyutu), ayarlarınızın kazanması için kapatın. Hâlâ memnun değil misiniz? Kitaplar'da kitaba uzun basıp "Kitap CSS'ini Düzenle"yi seçerek o kitabın stil sayfasını doğrudan düzenleyin; bir şeyi bozarsanız "Tümünü Sıfırla" geri getirir.
- **Görselleri bulanıklaştır (spoiler koruması)**: illüstrasyonlar, dokunup açana kadar bulanık gösterilir; böylece renkli sayfalar siz sayfa çevirirken hiçbir şeyi ele vermez.
- **İllüstrasyon sayfalarını metne birleştir**: varsayılan olarak açıktır; yalnızca tek bir görsel içeren ayrı bölümler komşu metne birleştirilir ve tek başına bir sayfa kaplamak yerine kesintisiz gösterilir.

## Sık karşılaşılan durumlar

- **Yazı tipini değiştirdim ama bir şey olmadı**: önce "Kitap stillerine öncelik ver"in açık olup olmadığına ve kitabın CSS'inin bir yazı tipini sabit kodlayıp kodlamadığına bakın; sonra yazı tipinin yazı tipi kitaplığında "Roman Metni Yazı Tipi" olarak işaretli ve üst sıralarda olduğunu kontrol edin.
- **Dikey metinde rakamlar yan yatıyor ve garip görünüyor**: "Metin yönü"nü "Dik" yapın.
- **Furigana önceki satırın üstüne biniyor**: satır yüksekliğini artırın.
- **Japonca metindeki kanji'ler Basitleştirilmiş Çince glif'lerine benziyor**: kitabın içerik dili yanlış algılanmış; kitaba uzun basın, "İçerik dili"ni seçin ve Japonca olarak ayarlayın.

Okuyucunun geri kalanı (dokun-ve-ara, kart oluşturma, ilerleme) için bkz. [Fushi'de EPUB hafif romanlarını nasıl okurum?](/faq/epub-reader.tr); henüz Fushi'niz yok mu? [İndirme sayfasına](/tr/download) gidin.
