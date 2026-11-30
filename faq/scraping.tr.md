---
title: "Scraping nedir ve Fushi'de nasıl çalışır?"
description: "Scraping = bir dosyanın hangi diziye ait olduğunu adından çıkarıp afişi, özeti, puanı ve bölüm listesini çevrimiçi bir veritabanından çekmek. \"Seriye göre\" olarak ayarlanan video kaynakları otomatik olarak scraping yapar — varsayılan birincil kaynak AniDB'dir (Shoko'nun yaklaşımı) ve TMDB eksikleri tamamlar; isterseniz MAL / TMDB de birincil olabilir — emin olunamayan her şey \"Onay bekleyenler\" altında seçmenizi bekler; kitaplar, mangalar ve oyunlar için de Bangumi, MangaBaka, VNDB, DLsite ve diğerlerinden kapak ve ayrıntılar çekilebilir."
category: "Video"
order: 85
date: 2026-11-30
lang: tr
---

## Scraping nedir

Diskinizde şu adda bir dosya var:

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Bilgisayar için bu yalnızca bir metin dizisi. **Scraping** şudur: önce dosya adından bunun *Frieren: Beyond Journey's End* dizisinin 1. bölümü olduğunu tanımak, ardından dizinin **afişini, özetini, puanını, sezon ve bölüm listelerini ve yayın tarihlerini** çevrimiçi bir veritabanından çekip yerel olarak saklamak. Bundan sonra video kütüphaneniz bir dosya adı yığını olmaktan çıkıp bir kapak duvarına dönüşür; bir diziyi açtığınızda her bölümün başlığını ve küçük resmini görürsünüz.

Terim, Jellyfin / Plex / Kodi gibi medya kütüphanesi yazılımlarından gelir ("scraper" web sayfalarından bilgi kazır); veritabanları [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) ve [VNDB](https://vndb.org/) gibi sitelerdir.

## Fushi neleri tarar

| Tür | Veri kaynağı | Ne elde edersiniz |
|---|---|---|
| **Video** (anime, diziler, filmler) | Varsayılan olarak önce AniDB (başlıklar ve isteğe bağlı dosya karması ile tanıma), TMDB afiş ve özet ekler; bunun yerine MAL veya TMDB birincil olabilir | afiş, özet, puan, sezon / bölüm listeleri, yayın bilgisi |
| **Kitaplar, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (kendi uygulama kimliğiniz gerekir) | kapak (manga için cilt başına kapaklar) |
| **Oyunlar** (galgame) | VNDB, Bangumi, DLsite | kapak, özet, çıkış tarihi ve fazlası |

Scraping en çok video için önemlidir; bu yazının geri kalanı ağırlıklı olarak onu anlatır.

## Video: varsayılan olarak otomatik

Yerel bir klasörü içe aktarırken onu düzenlemenin iki yolu vardır:

- **Seriye göre** (varsayılan): dosya adlarından diziyi ve bölümleri tanır, ardından dizinin verilerini eşleştirir — **scraping burada yapılır**.
- **Klasöre göre**: üst düzey her alt klasör için bir koleksiyon; yalnızca düzenleme yapar. Zorluğa, derse veya konuya göre ayrılmış klasörler için.

"Seriye göre" ile Fushi, tarama biter bitmez scraping'i başlatır (kaynağın "Taramadan sonra meta veri tara" ayarı ile genel öğe ayrıntılarını otomatik çekme ayarı varsayılan olarak açıktır); anime indirmelerinden gelen videolar da kütüphaneye girmeden önce taranır (`indir → düzenle → altyazı → scraping → kütüphane`). Bir adım daha vardır: **Taramadan sonra altyazıları otomatik getir**, hâlâ altyazısı olmayan videolar için yapılandırdığınız çevrimiçi kaynaklardan altyazı alır.

Scraping **güvene** göre çalışır: ayrıştırılan başlık için yalnızca **tek bir tam eşleşme** otomatik uygulanır; aynı adlı birden çok aday varsa ya da hiç eşleşme yoksa tahmin yürütmez — öğe, karar vermeniz için **Onay bekleyenler**'e düşer. Video kütüphanesi "N dizinin kimliği onaylanmadı" şeklinde bir başlık ve "Onayla" düğmesi gösterir.

## Onay bekleyenler: diziyi kendiniz seçin

Video kaynağı sayfasındaki **Arka plan görevleri** panelinin üç sekmesi vardır: **Geçerli görevler / Onay bekleyenler / Son görevler**. "Onay bekleyenler" altında bir dizi açın:

- **Ada göre**: sonuçlar kapak ve yılla birlikte gelir; birini seçmek onu bağlar;
- **Kimliğe göre**: MAL, TMDB film veya TMDB dizi seçin, kimliği girin ya da eserin resmî sayfasının URL'sini yapıştırın.

Yanlış taranmış bir dizi de düzeltilebilir: koleksiyon menüsü → **Ayrıntıları ve kapağı yeniden tara** → doğru girdiyi seçin. Elle yapılan bağlama korunur — sonraki otomatik çalıştırmalar onu değiştirmez; kendi belirlediğiniz kapaklar (seçtiğiniz yerel bir görsel, klasörle gelen bir afiş) de asla üzerine yazılmaz.

Tek bir bölüm yanlış sezona / bölüme düşerse, o bölümün menüsündeki **Sezon/bölüme sabitle…** seçeneğini kullanın; sabitleme sonraki her taramada korunur. Birkaç sezon tek koleksiyonda mı karıştı? Koleksiyon menüsünde **Sezona göre böl** var.

## Dosyaları tanınacak şekilde adlandırma

Fushi'nin dosya adı ayrıştırıcısı Jellyfin / anitomy çizgisini izler: fansub etiketlerini, kaliteyi ve codec'i ayıklar; `S01E01`, `第2季`, `2nd Season`, `Season 2` gösterimlerini anlar. Güvenilir bir düzen:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Birkaç pratik kural:

- **dizi başına bir klasör**; sezon numarası yalnızca alt klasörde yer alabilir (`Season 2` / `S02` / `第2季`);
- **bölüm numaralarını sıfırla doldurun** (`01`, `1` değil) — `Show 2.mkv` dosyasının 2. sezon mu 2. bölüm mü olduğu yazı tura gibidir; yine de aynı klasördeki `Show 1 … Show 12` gibi bir toplu grupta Fushi komşu dosyaları karşılaştırarak bölüm numaralarını çıkarır;
- **uydurduğunuz bir takma ad yerine özgün ya da resmî İngilizce başlığı** kullanın;
- bir dosya adı ayrıştırılamıyorsa ve yeniden adlandırmak istemiyorsanız **Tanımlama kuralları**nı (aşağıda) kullanın veya AniDB dosya tanımayı açın.

## Gelişmiş ayarlar

Birincil kaynak, tanımlayıcı sözcükler ve meta veri dili **Ayarlar → Video → Kütüphane** altındadır; AniDB hesabı ve TMDB API anahtarı **Ayarlar → Çevrimiçi hizmetler → Üst veri toplama** altındadır; her kaynağın ayrıca kendi **Kaynak tarama ayarları** vardır:

- **Birincil meta veri kaynağı**: varsayılan olarak AniDB (karma ile kimlik + anime XML'i); sezonlar ve bölümler AniDB usulü düzenlenir, TMDB her zaman eksikleri tamamlar; bunun yerine MAL (Jikan üzerinden) veya TMDB seçilebilir. Birincil kaynakta tek bir tam eşleşme yoksa ya da erişilemiyorsa başka bir kaynak otomatik olarak devreye girer. Birincil kaynağı değiştirmek, zaten tanınmış eserleri yeniden tanımlamaz. Meta veri dili (özet, TMDB afiş dili) kaynak başına ayarlanabilir.
- **Tanımlama kuralları**: tanımadan önce dosya adlarını yeniden yazar, satır başına bir kural — engelleme düz bir düzenli ifadedir; değiştirme `A => B`; bölüm kaydırma `önce <> sonra >> EP+1` (örneğin 13'ten başlayan bir ikinci sezonu 1'e geri çekmek için).
- **Dosyaları AniDB ED2K ile tanımla**: diziyi ve bölümü AniDB'deki dosya karmasından belirler — dosya adı ne kadar bozuk olursa olsun çalışır. Anahtar varsayılan olarak açıktır, ancak yalnızca AniDB kullanıcı adınız, parolanız ve **AniDB UDP API anahtarı** (AniDB profilinizde → Settings → Account altında kendiniz belirlersiniz) doldurulduğunda çalışır. Yalnızca dosya boyutu ve karma gönderilir, UDP girişi uçtan uca şifrelidir ve anahtarın kendisi cihazınızdan asla çıkmaz. "AniDB girişini sına" kurulumu denetler.
- **TMDB API anahtarı**: biri yerleşik olarak gelir; yalnızca scraping bozulursa ya da kendi kotanızı istiyorsanız kendinizinkini girin.
- **NFO ve görsel yazma politikası**: çekilen veriler videoların yanına `.nfo` dosyaları ve `poster.jpg` olarak yazılabilir — Jellyfin / Kodi aynı biçimi okur. Varsayılan "Yalnızca eksikse yaz"dır; üçüncü taraf dosyalar ve sizin düzenlediğiniz dosyalar korunur, asla üzerine yazılmaz.
- **Kilitli alanlar**: eserin ayrıntılarında başlığı, kapağı ve diğer alanları kilitleyin; böylece yeniden tarama değerlerinizi korur.
- **Tüm tarama kayıtlarını temizle**: ayrıntıları, bağlamaları ve Fushi'nin oluşturduğu NFO / kapakları siler; video dosyaları, izleme ilerlemesi ve altyazılar kalır.

## Kitaplar, manga, oyunlar

- **Kitaplar / manga**: düzenleme penceresinde **Kapağı çevrimiçi eşleştir**: bir kaynak seçin ve başlığa / yazara göre arayın (openBD için ISBN gerekir), ardından doğru sonucu "Kullan"ın; manga için MangaBaka ayrıca cilt başına kapaklar sunar.
- **Oyunlar**: kart menüsündeki **Meta veri getir**, açılır açılmaz VNDB / Bangumi / DLsite'ta geçerli ada göre arama yapar; arama kutusu kesin girdiyi sabitlemek için bir kaynak kimliğini de (DLsite RJ numarası gibi) kabul eder ve klasör adında RJ numarası bulunan oyunlar doğrudan o numarayla getirilir. Adaylar kapaklarıyla gösterilir ve "Kullan" kapağı ve özeti birlikte yazar.
- **Kütüphane düzenleyici** (3.4.0'dan beri): "Tüm kitaplığı şimdi düzenle" eksik meta verileri ve kapakları tamamlar, koleksiyonları toparlar ve aynı eseri medyalar arasında bağlar; emin olunamayan eşleşmeleri tek bir bekleyen listede toplar. Bazı adımlar "Ayarlar › Yapay zeka" altında atadığınız sağlayıcıyı kullanır ve ona başlık, yazar, yıl gibi bilgileri gönderir; yapay zeka yoksa yalnızca yapay zeka kullanmayan adımlar çalışır.
- Kütüphane menüsündeki **Tümünü tara** toplu çalışır: videolar başlık, yıl ve daha fazlası üzerinden puanlanır; kitaplar ve oyunlar otomatik uygulanmak için benzersiz, tam bir başlık eşleşmesi ister; gerisi onay bekleyenlere gider.

## Birlikte çalışma ile

Bir telefon, bir PC ana makinesindeki uzak videoları izlerken ana makinenin taranmış verileri esas alınır ve telefona otomatik olarak eşitlenir; henüz taranmamış bir dizi için telefon **Ana makinede kazı** veya **Yerelde tara ve ana makineye geri yaz** seçeneğini seçebilir. Bkz. [Fushi Birlikte Çalışma](/faq/interconnect.tr).

## Sık karşılaşılan durumlar

- **Yanlış dizi tanındı**: onay bekleyenler altından elle seçin / yeniden tarayın; sürekli başarısız olan bir dosya adı için bir tanımlama kuralı ekleyin.
- **Bir dizi birkaça bölündü**: genellikle dosya adlarındaki tutarsız sezon / bölüm gösterimidir (şurada `S02E01`, burada `- 13`) — bunları birleştirin ya da bölüm kaydırma kuralını kullanın; tek tek bölümleri "Sezon/bölüme sabitle…" ile sabitleyin.
- **Afiş yanlış dilde**: kaynağın "Meta veri dili" ayarını değiştirin.
- **Arama başarısız / hız sınırı**: AniDB ve MAL (Jikan üzerinden) hız sınırlıdır ve AniDB çok sık istek yapan istemcileri geçici olarak yasaklar; bu yüzden toplu scraping'in biraz yavaş olması normaldir; şimdilik bağlanamıyorsa biraz sonra tekrar deneyin.
- **Scraping ve "Bangumi eşitleme"**: scraping veriyi içeri çeker; Bangumi eşitleme ise izleme / okuma ilerlemenizi Bangumi hesabınıza gönderir.
