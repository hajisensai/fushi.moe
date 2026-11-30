---
title: "Fushi'de yapay zeka ile indirme nedir? Yapay zekaya anime indirtmek için ne yapmalıyım ve kendi yapay zekama ihtiyacım var mı?"
description: "Yapay zekaya bir başlık söyleyin: eseri bulur, bir sürüm seçer ve indirir ya da abone olur; altyazılar otomatik eşleştirilir. Önce «Ayarlar → Yapay zeka» altında kendi yapay zeka sağlayıcınızı kurarsınız (ücretlendirme o sağlayıcının fiyatlarına göredir; yerel model de olur). Sağlayıcı yoksa geri kalan her şey çalışmaya devam eder. iOS'ta kullanılamaz."
category: "İndirmeler"
order: 92
date: 2026-11-30
lang: tr
---

**Yapay zeka ile indirme**, «eseri bul → sürüm seç → indir / abone ol → altyazıları eşleştir» sürecini bir yapay zekaya devreder: «Spy x Family 2. sezon» deyin, eseri bulur, uygun bir sürüm seçer ve siz onayladıktan sonra indirir ya da abone olur; altyazılar otomatik eşleştirilir. Tüm seriler de çalışır: bütün sezonları ve filmleri listeler, «Tüm seri» hepsini birlikte alır ve hâlâ yayında olanlara abone olur.

Fushi bir yapay zeka hizmeti sunmaz; **kendi kurduğunuz bir yapay zeka sağlayıcısını** kullanır, bu yüzden bir kez sağlayıcı ayarlamanız gerekir. iOS sürümünde App Store kuralları gereği indirme özellikleri yoktur, dolayısıyla yapay zeka ile indirme de yoktur.

## Adım 1: bir yapay zeka sağlayıcısı kurun

**Ayarlar → Yapay zeka** (bu satır yoksa önce **Ayarlar → Gezinme ve ana sayfa → Özellik modülleri** altında «Yapay zeka»yı açın; kapatmak tüm yapay zeka girişlerini gizler ve tüm yapay zeka isteklerini durdurur):

1. **Sağlayıcı yapılandırması** → **Sağlayıcı ekle**: yerleşik birkaç hazır ayar vardır ya da Chat Completions uyumlu herhangi bir API uç noktası girebilirsiniz. API anahtarını girin, «Modelleri getir»e dokunun, bir model seçin ve «Bağlantıyı sına»yı çalıştırın. Kendi makinenizdeki bir model sunucusu (`http://localhost`) için «Düz HTTP'ye izin ver»i açın.
2. **Özellik sağlayıcıları** → bunu **Varsayılan sağlayıcı** olarak ayarlayın. Başka biri atanmadıkça her yapay zeka özelliği bunu kullanır; bir özellik için farklı bir sağlayıcı ya da hiç yapay zeka kullanmak istiyorsanız yalnızca o özelliği değiştirin.

Seçtiğiniz sağlayıcı sizi kendi fiyatlarıyla ücretlendirir; Fushi bunun içinde değildir. Hiç sağlayıcı kurulu değilse, bir yapay zeka girişine dokunmak sizi önce buraya getirir.

## Adım 2: yapay zekaya ne istediğinizi söyleyin

Yapay zeka, sürümleri sizin kurduğunuz kaynaklardan seçer: Fushi hiçbir BT sitesiyle gelmez, bu yüzden video indirmeden önce **Ayarlar → Çevrimiçi hizmetler → Kaynak dizinleyicileri** altına bir BT sitesi ya da Torznab dizinleyicisi ekleyin ([BitTorrent makalesine](/faq/bittorrent.tr) bakın); aksi halde yapay zeka eseri bulur ama seçecek sürüm bulamaz.


- **Video**: **Göz at → Keşfet** altındaki arama kutusunun yanındaki ✨ düğmesi (video kitaplığının «Keşfet» sekmesi de aynı şekilde çalışır) ya da bir eserin ayrıntı sayfasındaki «⋯» menüsünde **Yapay zekadan bir eser indirmesini iste**.
- **Romanlar, manga, oyunlar**: ilgili Keşfet sayfalarında arama satırının sonundaki ✨ **Yapay zeka ile indirme** düğmesi. En fazla üç sonuç önerir ve her birini «İndir» ile onaylarsınız.

Bir video konuşması kabaca şöyle ilerler:

1. Başlığı söyleyin. Tek eşleşme varsa doğrudan seçilir; birden çok varsa yapay zeka emin olduğunda birini seçer ve bunu size söyler, aksi halde dokunmanız için adayları listeler.
2. Yalnızca eksik olanı sorar: hâlâ yayında olan bir dizi için «Şimdi indir» ya da «Abone ol»; bitmiş diziler doğrudan indirilir. Kalite ve altyazı dili ilk seferde sorulur — «Bundan sonra varsayılan olarak kullan»ı işaretlerseniz bir daha sorulmaz.
3. Seçtiği sürümün bir özetini gösterir; «Bunu kullan» başlatır, «Başka bir sürüm» sıradaki sürümü gösterir.

Eserleri tanımlamak için Fushi kendisi Wikipedia, Moegirlpedia, Anime News Network gibi «web bilgisi» kaynaklarından makaleler çekip yapay zekaya verir (sağlayıcının web erişimine ihtiyacı yoktur) ve listelenen her eser meta veri kaynaklarıyla denetlenir.

## Varsayılan kalite, kaynak ve altyazılar

Hepsi **Ayarlar → Yapay zeka → Yapay zeka video indirme** altında: varsayılan kalite («mevcut en yüksek» ya da «her seferinde sor» da seçenektir), tercih edilen kaynak (örn. önce Blu-ray), bit hızı, altyazı dili (varsayılan olarak eserin özgün dili) ve ekstraları atla (PV, CM, NCOP/NCED gibi içerikler indirilmez).

## İndirmeyi bilgisayarınız yapsın

Telefonunuzu [Fushi Bağlantısı](/faq/interconnect.tr) ile eşleştirdikten sonra **Ayarlar → Yapay zeka** altındaki «Eşleştirilmiş bir bilgisayarda çalıştır» bölümünden (indirme ayarlarındaki «Cihazda indir» ile aynı ayar) eşleştirilmiş bir bilgisayar ya da Fushi sunucusu seçin; yapay zeka ile indirme orada çalışır: o cihazın yapay zeka atamasını ve indirmelerini kullanır, dosyalar oraya kaydedilir ve telefon yalnızca konuşmayı taşır.

## Diğer yapay zeka özellikleri

Aynı sağlayıcı ayrıca şunları yapabilir: sözlük aramasında cümleye uygun sözlük girdisini seçmek (açılır pencerenin üst çubuğundaki ✨), manga metin kutularını bir görüntü modeliyle yeniden okumak, kazıma emin olmadığında eser seçmeye yardım etmek, arka planda altyazı tamamlama için altyazı arama sonuçlarını yeniden sıralamak, bir açıklamadan sözlük açılır pencere stilleri / Lapis kart stilleri / özel temalar üretmek ve galgame hook metni için temizleme kuralları yazmak. Her biri «Özellik sağlayıcıları» altında ayrı ayrı kapatılabilir.
