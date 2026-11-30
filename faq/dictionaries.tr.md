---
title: "Sözlükleri (Yomitan / MDX) nasıl içe aktarırım? Japonca için hangilerine ihtiyacım var?"
description: "Fushi, Yomitan sözlük zip'lerini, MDict .mdx / .mdd, Lingvo .dsl ve StarDict biçimlerini okur; önerilen paket kelime, ses perdesi vurgusu ve sıklık sözlüklerini ve bir telaffuz kitaplığını zaten kurar. Kendi sözlüklerinizi eklerken: bir-iki tek dilli sözlük, bir çift dilli, bir ses perdesi vurgusu, bir sıklık, bir de dilbilgisi sözlüğü yeterlidir; fazlası aramayı yalnızca yavaşlatır. Telaffuz kitaplığı, Yomitan'ın yerel ses sunucusuyla aynı veritabanını kullanır."
category: "Kurulum ve ayarlar"
order: 52
date: 2026-11-30
lang: tr
---

Fushi şu sözlük biçimlerini kabul eder; hepsi dönüştürme yapılmadan olduğu gibi içe aktarılır:

- **Yomitan (Yomichan) sözlük zip'leri** — tarayıcıda sözcük arama ekosisteminin yaygın biçimi; Yomitan için hazırlanmış her sözlük koleksiyonu Fushi'de de çalışır;
- **MDict `.mdx`** — GoldenDict / Eudic / DictTango sözlüklerinin devasa kitaplığının biçimi; görsel veya ses içerenlerin aynı adlı bir `.mdd` dosyası bulunur, onu da seçin;
- **Lingvo `.dsl`**;
- **StarDict**.

Yomitan sözlükleri en zengin yapılandırılmış alanlara (ses perdesi vurgusu, sıklık, çekimler) sahiptir; MDX ise sayıca öne çıkar — pek çok tek dilli ve çift dilli sözlük yalnızca MDX olarak bulunur.

## Önerilen paketin zaten sağladıkları

İlk kurulum sırasında [önerilen paketi](/faq/pack.tr) (yaklaşık 9,5 GB) yüklediğinizde şunlara sahip olursunuz:

- **Japonca kelime sözlükleri** (Japonca–Japonca / Japonca–Çince);
- **bir ses perdesi vurgusu sözlüğü** (arama açılır penceresindeki vurgu işaretleri);
- **sıklık sözlükleri** (girdilerin yanındaki sıklık rozeti; [yeni kartları sıklığa göre yeniden sıralama](/faq/anki-basics.tr) bunlara dayanır);
- **yerel telaffuz kitaplıkları** (Japonca + İngilizce) — aramalardaki hoparlör düğmesi ve kartlardaki kelime sesi.

Yalnızca anime izliyor ve Japonca okuyorsanız paket uzun süre yeter; daha fazlasını eklemek için acele etmeyin.

## Kendi sözlüklerinizi ekleme

**Ayarlar → Arama → Sözlükler**, dosyadan içe aktarın (çoklu seçim olur, içe aktarma arka planda çalışır) ya da `.zip` / `.mdx` / `.dsl` dosyalarını doğrudan sözlükler sayfasına sürükleyin (3.4.0'dan beri `.7z` / `.rar` sözlük paketleri de bırakılabilir; şifreliler parola sorar, rar ise Windows yükleyicisinin içinde gelen 7-Zip'i gerektirir); bir MDX sözlüğüyle gelen CSS, sözlük paketiyle birlikte içe aktarılmalıdır. İçe aktarılan sözlükler kategoriye göre gruplanır — tek dilli / Japonca–İngilizce / çift dilli / dilbilgisi / sıklık / kanji / adlar / tamamlayıcı — ve her biri:

- **yeniden sıralanabilir**: tanımlar açılır pencerede bu sırayla görünür, bu yüzden en çok okuduklarınızı öne koyun;
- **gizlenebilir**: şimdilik gerekmeyenler yüklenmez ve arama süresine yük olmaz;
- **daraltılabilir**: varsayılan olarak kapalıdır, dokununca açılır.

Dosya aramak istemiyor musunuz? Sözlük yönetimindeki **Sözlükleri İndir**, hazır sözlükleri „Öğrenilen dil“ ve „Diliniz“e göre seçip tek seferde indirmenizi sağlar. Çevrim içi güncelleme adresi bildiren sözlüklerin (Yomitan sözlüklerinin çoğu) tümü **Tüm sözlükleri güncelle** ile yenilenebilir.

Kaç tane yeterli? Yomitan'ı yoğun kullananlar yetmiş seksen sözlük çalıştırır, ama her ek sözlük aramayı biraz yavaşlatır ve açılır pencereyi biraz uzatır. İşinizi çok iyi görecek bir set:

| Kategori | Kaç tane | Ne için |
|---|---|---|
| Tek dilli (Jp–Jp) | 1–2 | İş atı. Öğrenicilere yönelik küçük sözlüklerde tanımlar basittir ve furigana vardır; orta boylular daha çok sözcüğü kapsar |
| Çift dilli | 1 | Tek dilli girdi sizi kaybettirdiğinde yedek; ilerledikçe daha az kullanırsınız |
| Ses perdesi vurgusu | 1 | Açılır pencerede yüksek/alçak işaretleri, gölgeleme (shadowing) için gerekli |
| Sıklık | 1–2 | Bir kelimenin kart olmaya değip değmediğine karar vermek, yeni kartları yeniden sıralamak |
| Dilbilgisi | 1 | 〜てならない gibi kalıpları dilbilgisi kitabı açmadan arayın |
| Kanji | 0–1 | Çizgi sırası ve on/kun okunuşlarını istediğinizde ekleyin |

Çift dilli ve ticari sözlükler (物書堂 ve benzerleri) telif hakkı kapsamındadır, bu yüzden nereden bulunacaklarını yazmıyorum; özgürce sürdürülen Yomitan topluluk sözlükleri (JMdict ailesi, sıklık listeleri, dilbilgisi sözlükleri, Vikipedi özetleri vb.) bu iskeleti kurmaya yeter. GoldenDict ya da Eudic günlerinden kalma MDX sözlükleriniz mi var? Sürükleyip bırakın — Yomitan sürümlerini aramanız gerekmez.

## Telaffuz nereden geliyor

**Ayarlar → Arama → Ses kaynaklarını yönet**: birden çok kaynak yapılandırılabilir ve sırayla denenir:

- **Yerel ses veritabanı**: önerilen paketteki telaffuz kitaplığı bunlardan biridir; Yomitan'ın „yerel ses sunucusu“ (NHK / Shinmeikai / JPod / Forvo seti) ile **aynı veritabanı biçimindedir**. Bu verileri Yomitan için zaten indirdiyseniz, `entries.db` dosyasını gösteren „Yerel Ses Veritabanı Ekle“ doğrudan çalışır; isterseniz kopyalamadan özgün dosyaya başvurabilirsiniz.
- **Özel URL**: ses döndüren herhangi bir http(s) adresi, `{term}` / `{reading}` yer tutucularıyla.
- **Fushi Bağlantısı**: 9,5 GB'ı kurmadan masaüstündeki telaffuz kitaplığını telefonunuzdan kullanın, bkz. [bağlantı](/faq/interconnect.tr).

„Aramada sesi otomatik çal“ açıkken açılır pencere, açılır açılmaz ilk kaynağın telaffuzunu çalar.

## Sık karşılaşılan durumlar

- **Sözlük biçimi tanınmadı**: Yomitan sözlükleri bir zip olmalıdır (içinde `index.json` bulunan; eski Yomichan sözlükleri de kabul edilir); MDX için yalnızca `.mdx` dosyasını (ve yanındaki `.mdd` dosyasını) seçin — önceden hiçbir şeyi açmayın.
- **MDX sözlüğünde görsel / ses yok**: aynı adlı `.mdd` dosyası atlanmış; yeniden içe aktarın.
- **Güncellemeden sonra „Sözlük biçimi yükseltilsin mi?“**: 3.4.0'dan beri sözlükler daha hızlı bir dizin kullanır ve mevcutlar sorulduktan sonra yerinde yükseltilir (çok daha küçük dizin, anahtar başına tam eşleşme). Bundan eski Fushi sürümleri yükseltilmiş sözlükleri okuyamaz, bu nedenle geri dönmek için yeniden içe aktarmanız gerekir; „Daha sonra“yı seçerseniz sözlükler sayfasında bir bildirim kalır.
- **Uzun ifadeler eşleşmiyor / aramalar yavaş geliyor**: **Ayarlar → Arama** altındaki „Tarama penceresi uzunluğu“, imleçten başlayarak en uzun aday olarak kaç karakterin deneneceğini belirler (8–32, varsayılan 16). Büyük değerler daha uzun ifadeleri eşleştirir, ancak her aramayı yavaşlatır.
- **Aramalar yavaşladı / açılır pencere çok uzun**: kullanmadığınız sözlükleri gizleyin veya daraltın.
- **Aynı kelime birkaç sözlükte tekrarlanıyor**: çift dilli olanları sona taşıyıp daraltın; önce tek dilli girdiyi okuyun.
- **Açılır penceredeki yazı tipleri, renkler, düzen**: Ayarlar → Arama altındaki „Sözlük stili“, sözlük başına ayarlanabilir; „Sözlük stillerini birleştir“ (varsayılan olarak açık), içe aktarılan sözlüklerin getirdiği etiketleri, vurguları ve kenarlıkları geçerli temanın vurgu rengine göre yeniden renklendirir — her sözlüğün kendi görünümünü korumak için kapatın.
