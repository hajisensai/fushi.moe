---
title: "Fushi'nin galgame metin kancası hangi motorları destekliyor? Nasıl çalışıyor ve arama kartı oyun ekranında nasıl beliriyor?"
description: "Windows'ta Fushi, galgame diyaloglarını yalıtılmış bir enjeksiyon yardımcısı ve birlikte gelen LunaHook ile yakalar; ardından satır başına seslendirme ve oyun içi arama kartları için motora özel adaptörler kullanır. Destek durumu motor destek bildirimini izler: SiglusEngine ve Unity IL2CPP doğrulanmıştır, KiriKiri, TyranoScript ve diğerleri kısmidir, geri kalanı uygulanmış ama doğrulanmamıştır."
category: "Oyunlar"
order: 87.6
date: 2026-11-30
lang: tr
---

[Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr) nasıl kullanılacağını anlatır; bu makale daha alt düzeydeki soruları yanıtlar: Fushi diyaloğu oyundan nasıl çıkarır, neden yalnızca Windows'ta çalışır, hangi motorlar hangi ölçüde desteklenir ve "metne doğrudan oyun ekranında dokunup arama yapmak" nasıl işler.

Kısaca: **metin kancası yalnızca Windows'a özgüdür** ve "destekleniyor" birkaç dereceye ayrılır — aşağıdaki motor listesi Fushi deposundaki motor destek bildiriminden (`native/galgame_hook/engine-support.yaml`) kopyalanmıştır ve gerçek bir oyunda doğrulanmamış her şey "doğrulanmadı" olarak etiketlenmiştir.

## Nasıl çalışır: enjeksiyon yardımcısı + LunaHook + motor adaptörleri

**Başlat ve yakala**'ya (veya zaten çalışan bir oyun için **Ekle ve yakala**'ya) bastığınızda Fushi kabaca şunu yapar:

1. **Yalıtılmış bir enjektör başlatır**: enjeksiyon bileşenleri ayrı derlenmiş x86 ve x64 yardımcılarıdır (bir enjektör exe'si ve bir kanca DLL'i) ve **Fushi programına bağlı değildir** — ana program enjektörü yalnızca alt süreç olarak başlatır. Her iki yardımcı da derleme sırasında Windows yükleyicisiyle program klasörüne yerleştirilir ve çalışma zamanında hiçbir şey indirilmez. 32 bit oyunlar x86 takımını, 64 bit oyunlar x64 takımını kullanır; Fushi bunu oyun başına seçer.
2. **Kancayı oyun sürecine enjekte eder**: yardımcı, genel metin yakalama için açık kaynaklı LunaHook'u ([LunaTranslator](https://github.com/HIllya51/LunaTranslator) sürümünden alınmıştır, Fushi gibi GPLv3) içerir. Çok sayıda motorun metin işlevlerini bilir ve yakaladıklarını "metin iş parçacıklarına" ayırır; bu yüzden ilk seferde oturum panelinde temiz diyalog iş parçacığını seçersiniz.
3. **Gerisini motor adaptörleriyle tamamlar**: LunaHook yalnızca metinle ilgilenir. Satır başına seslendirme ve oyun içi arama, Fushi'nin her motor için yazdığı adaptörlere bağlıdır: **bu satırın** özgün sesini oyunun ses arşivlerinden veya kod çözücüsünden almak ya da motorun ses çıkışında (XAudio2 / DirectSound) PCM yakalamak. Bunların hiçbiri işe yaramazsa sistem karışımını kaydetmeye (loopback; arka plan müziği ve ses efektlerini de içerir) geri döner.
4. **Her şeyi paylaşılan bellek üzerinden geri verir**: yardımcı diyaloğu, sesi ve durumu paylaşılan belleğe yazar; Fushi ana programı bunu okur, "bu satır + bu satırın sesi + o anın ekran görüntüsü" üçlüsünü eşleştirir ve diyalog katmanında sözcüklere dokunup kart oluşturmanıza olanak tanır.

Motorlar bir oyunun dosya adı veya başlığıyla değil, **kendi yapısal özellikleriyle** (dışa aktarılan işlevler, eklenti arayüzleri, çalışma zamanı modülleri, arşiv biçimleri vb.) tanınır. Bu, aynı motoru kullanan diğer oyunların da genellikle yararlandığı anlamına gelir — ve tersine, aynı motorun yapısını değiştiren daha yeni veya paketlenmiş bir sürümü kendi uyarlamasına ihtiyaç duyabilir.

## Neden yalnızca Windows?

Galgame'lerin büyük çoğunluğu Windows programlarıdır ve metin kancası temelde oyun sürecine kod enjekte etmek ve işlev çağrılarını yakalamaktır — bu da yalnızca oyunun çalıştığı Windows bilgisayarda gerçekleşebilir. Fushi'nin kancası, yardımcıları ve motor adaptörleri yalnızca Windows'a özgüdür (x86 / x64); Android, iOS, macOS ve Linux'ta metin kancası yoktur ve oralarda destek iddia edilmez.

Telefonda veya iPad'de oynamak için oyunu ve kancayı Windows bilgisayarda tutun ve görüntüyü, sesi ve diyaloğu arama ve kart oluşturma için telefona aktarmak üzere **oyun akışı**nı kullanın — bkz. [Bilgisayarımdaki galgame'leri telefondan veya iPad'den oynayabilir miyim?](/faq/game-streaming.tr).

## Hangi motorlar destekleniyor? Bildirimdeki gerçek durum

Bildirim her motoru dört düzeyde derecelendirir:

- **Doğrulandı**: listelenen yetenekler gerçek bir oyunun özgün başlatma yolunda doğrulandı; yalnızca kaydedilen sürümleri ve yetenekleri kapsar;
- **Kısmi**: en az bir yakalama yolu gerçek bir oyunda doğrulandı, ancak temel yetenekler hâlâ sınırlı veya doğrulanmamış;
- **Uygulandı, doğrulanmadı**: kod var, ancak gerçek oyun kanıtı yeterli değil, bu yüzden **destekleniyor sayılmaz**;
- **Kullanılamıyor**: henüz hiçbir şey uygulanmadı.

**Doğrulandı** (bildirimde "verified"):

- **SiglusEngine**: anemoi'de (tam sürüm, x86) satır başına seslendirme (koe altındaki OVK ses arşivlerinde özgün Ogg girdileri, kaynakla bayt bayt aynı) ve DirectSound yakalama doğrulandı; metin yakalama ve oyun içi arama ise hâlâ doğrulanmamış olarak işaretli.
- **Unity IL2CPP**: manosaba'da (x64) LunaHook'un genel metin yakalaması, TextMeshPro metin olayları ve AudioClip ses kaynağı eşleştirmesi doğrulandı. Unity Mono ayrı bir kayıttır, aşağıya bakın.
- **XAudio2 / DirectSound genel yakalama**: bir motor değil, genel ses yakalama katmanıdır; KiriKiriZ ve Siglus örneklerinde sessiz olmayan PCM yakaladı. Yakaladığının yazılımla karıştırılmış tüm çıktı olabileceğini, temiz ses olmayabileceğini unutmayın.

**Kısmi** ("partial"):

- **KiriKiri2 / KiriKiri Z**: genel yakalama PCM aldı, ancak doğrulanan örnek ses, müzik ve efektleri tek çıktıda karıştırıyor; arşiv ve kod çözücü kancaları resmî bir denemeye kuruldu, ancak henüz seslendirilmiş bir satır oynatılmadı, bu yüzden **temiz satır başına ses iddia edilmez**.
- **TyranoScript / NW.js**: ücretsiz, tamamen seslendirilmiş "かえりみち" oyununda (x64) dışa aktarılan satır başına ses oyunun kaynağıyla bayt bayt eşleşti; yalnızca OGG / M4A dosyalarıyla `data/sound/v_*` kuralı tanınır, özel ses klasörleri veya şifreli arşivler tanınmaz.
- **Artemis Engine (PF8)**: "アマナツ" denemesinde (x64) PF8 arşivinin `sound/vo` klasöründeki Ogg ses doğrulandı; PF6 ayrıştırma uygulandı ancak gerçek bir örnekte çalıştırılmadı.
- **CatSystem2 (KIF / INT)**: resmî "CatSystem2 入門セット" ve yerel olarak üretilmiş bir ses kullanılarak şifrelenmemiş `pcm_*.int` içindeki Ogg ile doğrulandı; `__key__.dat` içeren şifreli ticari arşivler bilerek reddedilir ve ticari oyunlar için ses iddiası yapılmaz.
- **QLIE (FilePack)**: "美少女万華鏡 -理と迷宮の少女-" denemesinde (x86) ses kaynağına göre ayrılmış çözülmüş PCM doğrulandı; yalnızca ölçülen o sürümü kapsar.

**Uygulandı, doğrulanmadı** ("implemented_unverified" — kod var ama kanıt yok, bu yüzden destek değil): elf AI6, RealLive / eski VisualArt's, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (markanın tamamı değil, tek bir tam WHITE ALBUM2 profili), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, Kogado'nun Hy motoru, SoftPal ADV System, AliceSoft System 4 (3.4.0'da yeni; yalnızca 32 bit SACT2 nesli, ses eşleştirmesi yok), Nitroplus N2System (3.4.0'da yeni; yalnızca 2011 tarihli Kikokugai ölçüldü, oyun içi arama yok), LucaSystem, knife (Tsukihime -A piece of blue glass moon- PC portu), EntisGLS (yalnızca metin). TyranoScript adaptörü de 3.4.0 ile kararlı sürümlere ulaştı (durumu yukarıda "Kısmi" altında).

**Kanca giremediğinde**: çevrimiçi oyunlar, emülatörler ve bildirimin dışında kalıp metin üretmeyen oyunlar **OCR modunu** (3.4.0'dan beri) kullanabilir — enjeksiyon yoktur, ekranda işaretlediğiniz diyalog alanını sürekli tanır; bkz. [Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr).

**Bildirimde olmayan motorlar**: LunaHook'un genel metin yakalaması yine de dener ve birçok oyun bu yolla metin üretir — yalnızca özel bir ses veya arama adaptörleri yoktur, bu yüzden ses genel yakalamaya veya sistem karışımına döner. Hiç metin çıkmazsa bir **özel kod** (H-code) deneyin; bkz. [Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr).

## Arama kartı oyun ekranında nasıl beliriyor?

Diyalog katmanına ek olarak Fushi **oyun içi arama** üzerinde çalışıyor: katmana bakmak yerine metne oyunun kendisinde dokunursunuz ve arama kartı oyunun üzerinde belirir. İki zor nokta vardır:

1. **Her karakterin ekranda nerede olduğunu bilmek** (geometri). Üç kaynak vardır: motorun çalışma zamanı yerleşim bilgisi, motorun tam iç metin yerleşimi ve **elle kalibrasyon** — oturum panelindeki "Oyun içi arama" bölümünde **Kalibre et**'e basın ve oyunda ilk, ortadaki bir ve son karaktere tıklamak için yönergeleri izleyin; Fushi metin kutusunu ve karakter ızgarasını kaydeder. Oyun içi arama **OCR kullanmaz** ve şu an yalnızca yatay gövde metnini işler. Kipler: "Otomatik / Yalnızca kalibre edilmiş katman / Yalnızca yerel geometri / Kapalı".
2. **Aramak için dokunduğunuzda oyunu ilerletmemek**. Oyun ekranına tıklamak normalde "sonraki satır" demektir; bu yüzden bir şey ararken Fushi'nin "girdi kalkanı" bu tıklamayı yutmalıdır; her şeyi yakalayamadığı oyunlarda çıplak bir sol tık aynı anda diyaloğu ilerletebilir veya bir seçimi tetikleyebilir ve panel tıklama riskini işaretler.

Kartın kendisi Fushi tarafından çizilir: bazı motorlarda (KiriKiri gibi) kanca kartı oyunun kendi katmanına çizer; aksi hâlde oyun penceresinin üzerine yerleştirilen ve oyundan ön planı almayan bir Fushi penceresidir. Dokunma, uzun basma ve kaydırma da oyunu ilerletmemeli veya ön planı çalmamalıdır — bu, uyarlama testlerinin zorunlu bir parçasıdır.

**Dürüst durum**: bildirimdeki her motor için oyun içi arama (geometri, girdi kalkanı, tıklama riski) hâlâ "uygulandı, doğrulanmadı". Deneyebilirsiniz, ancak hiçbir motorda bir sözcüğe dokunduğunuzda hikâyenin ilerlemeyeceği garanti edilmez. Güvenli tercih hâlâ diyalog katmanında arama yapmak veya denemeden önce kaydetmektir.

## Başarılı uyarlama ne sayılır?

Fushi'nin "başarıyla uyarlanmış" oyun için net bir tanımı vardır: kullanıcının gerçek başlatma yolunda **şu dördü aynı anda sağlanır** ve herhangi biri eksikse yalnızca kısmi uyarlama olur:

1. **Metin**: geçerli satırın metni yakalanır ve seçilen iş parçacığı temiz diyalogdur;
2. **Ses**: o satırla eşleşen ses alınır (motor kaynaklarından veya motor PCM'inden; yalnızca sistem karışımı sayılmaz);
3. **Oyun içi arama**: oyun ekranının içinde bir Fushi arama kartı belirir;
4. **Aramak için dokunmak ilerletmez**: bir sözcüğe fareyle veya Windows dokunmatikle dokunmak oyunu ilerletmez.

Uyarlama ayrıca yalnızca **motor düzeyinde** yapılır: tek bir oyunda sorun olduğunda düzeltme motorunun genel ölçütlerine girer, o tek oyun için sabit kodlanmış özel bir duruma asla girmez. Bu yüzden oyununuz çalışmadığında en yararlı bilgi **motor adı, oyun sürümü, 32/64 bit ve nasıl başlattığınızdır** — bunu [uygulama içi geri bildirim](/faq/feedback.tr) ile gönderin.

Yaygın sorunlar için (antivirüsün enjeksiyonu engellemesi, izinler, bit uyuşmazlığı, bozuk metin) [Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr) makalesinin "Yaygın durumlar" bölümüne bakın; Windows sürümü [indirme sayfasında](/tr/download).
