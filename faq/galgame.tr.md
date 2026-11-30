---
title: "Bir galgame'i Fushi'ye nasıl bağlayıp sözcük arar ve kart oluştururum (Windows)?"
description: "Windows'ta oyunun exe dosyasını oyun kitaplığına sürükleyin ve \"Başlat ve yakala\"ya basın: Fushi diyalogları oyundan çekip yüzen bir pencerede gösterir — aramak için karakterlere dokunun, kart oluşturmak için artıya dokunun; kart o replikin sesini ve ekran görüntüsünü otomatik olarak taşır. Hook'un ulaşamadığı oyunlar diyalogları ekrandan okumak için OCR modunu kullanabilir. Ayrıca yerel ayarı otomatik değiştirebilir ve eski oyunların pencerelerini Magpie ile büyütebilir; deneysel olarak oyunları telefonunuza veya başka cihazlara akıtıp orada oynayabilir ve sözcük arayabilirsiniz."
category: "Oyunlar"
order: 86
date: 2026-11-30
lang: tr
---

Galgame'ler neredeyse kusursuz bir daldırma materyalidir: ses, görüntü ve metin; üstelik metin her seferinde tek bir replik olarak gelir. Eskiden Textractor + Yomitan + ShareX / GSM'yi art arda bağlamak gerekirdi; Fushi bu zinciri tek bir modülde toplar (**yalnızca Windows**).

## Adım 1: oyunu ekleyin

Alt çubuk **Oyunlar** → **Oyun ekle**, oyunun exe dosyasını seçin — ya da exe'yi doğrudan oyun kitaplığına sürükleyin. Eklenen oyunlara otomatik olarak bir kapak verilir (oyun klasöründen veya program simgesinden); **Meta veri getir** ile VNDB, Bangumi veya DLsite'tan özet ve kapak çekebilir ya da bu sitelerden birindeki eser sayfasının bağlantısını yapıştırarak tam kaydı seçebilirsiniz (bkz. [veri çekme](/faq/scraping.tr)).

## Adım 2: başlatın ve yakalayın

**Başlat ve yakala**'ya basın: Fushi oyunu başlatır, hook bileşenini enjekte eder ve diyalogları toplamaya başlar. Oyun zaten çalışıyorsa **Ekle ve yakala**'yı kullanın.

Başlatırken Fushi iki şeyi de yan yana halleder:

- **Japonca yerel ayarı**: oyunun yerel ayar değişikliğine ihtiyacı olup olmadığını (klasörde / çalıştırılabilir dosyada Shift-JIS kanıtı) değerlendirir ve gerekirse yerleşik Locale Emulator ile Japonca yerel ayarda başlatır — yalnızca 32 bit oyunlar. Bozuk karakterler veya betik hataları mı var? O oyunun ayarlarında "Japonca yerel ayarı" seçeneğini "Otomatik"ten "Her zaman açık" veya "Kapalı"ya çevirin; Çince / İngilizce yamalı sürümlerde "Kapalı" kullanılmalıdır, aksi halde oyun açılırken çöker.
- **Pencere ölçeklendirme**: eski oyunların yerel çözünürlüğü düşüktür; oyunun ayarlarında "Oyun penceresi ölçeklendirme"yi **Otomatik** yapın, Fushi pencereyi tam ekrana büyütmek için kendi içindeki Magpie'yi kullanır (makinenizde Magpie zaten çalışıyorsa sizinki kullanılır; yalnızca kendi Magpie'nizi kullanmak için "Yalnızca yüklü"yü seçin). Kendiliğinden devreye girmezse **Win+Shift+A**'ya basın. GPU kullanır ve oyun başına ayarlanır.

## Adım 3: diyalog akışını seçin

Çoğu motor ilk temasta birkaç **metin akışı** üretir (diyalog, karakter adları, sistem mesajları, karakter karakter tekrar artıkları…); oturum panelinde **temiz diyalog akışını** seçin, yakalama asıl o zaman başlar. "N replik, sesli" olarak işaretlenen genellikle diyalogdur; "artık" işaretli olanları yok sayın.

Motorun tanımadığı oyunlar için (enjekte edildi ama zaman aşımına kadar metin gelmedi) bir **özel kod** yapıştırabilirsiniz (Textractor tarzı bir H-kodu, örneğin `/HQN4@4CE90:game.exe`; genellikle toplulukta bulunabilir, o exe'ye bağlanır ve bir sonraki sefer yeniden kullanılır). Kod da mı yok? Motor henüz desteklenmiyor — bir güncellemeyi bekleyin ya da aşağıdaki OCR modunu kullanın.

## Adım 4: yüzen pencerede okuyun, arayın ve kart oluşturun

Diyalog, oyun penceresinin üzerinde yüzen **diyalog katmanında** görünür:

- **aramak için bir karaktere dokunun**, okuyucudakiyle aynı açılır pencere;
- **kart oluşturmak için artı**: kart repliği, **sesini** ve o andan bir ekran görüntüsünü taşır ve doğrudan Fushi tekrarına gider (Anki kullanıyorsanız Anki'ye);
- katman düğmeleri: yeni replikleri izle / konumu kilitle / hep üstte / tıklamalar oyuna geçsin / arka planı aç-kapat (şeffaf, masaüstü şarkı sözü tarzı) / bu replikin sesini yeniden çal / sesi yeniden kaydet (kaçırdınız mı? repliği oyunda tekrar oynatın) / **yakalama tezgâhını** aç (bu oturumdaki her repliği gözden geçirin ve oradan kart oluşturun);
- yazı tipi, boyut, renk, ana hat ve arka plan opaklığı **Ayarlar → Oyun** altındaki "Altyazı katmanı" gruplarındadır;
- geçerli repliğin konuşma sentezi ile okunmasını istiyorsanız (seslendirilmemiş replikler için kullanışlı), oyun öndeyken çalışan "Galgame: geçerli repliği sesli oku" genel kısayolunu atayın (**Ayarlar → Kısayollar → Genel (uygulama dışı)** altında).

Bir adım ötesi **oyun içi aramadır**: katmanı atlayıp karakterlere doğrudan oyun ekranında dokunmak. Bu hâlâ **deneyseldir ve hiçbir motorda henüz doğrulanmamıştır**: KiriKiri (krkr), SiglusEngine ve diğerleri için bir uygulama var, CMVS Shift basılıyken aramayı destekler ve motor başına gerçek durum [Fushi'nin galgame metin hook'u hangi motorları destekliyor?](/faq/galgame-engines.tr) sayfasında listelenir. Bazı oyunlar metin alanının bir kerelik kalibrasyonunu ister (oyunda üç deneme glifine dokunun) ve çıplak bir sol tık diyaloğu ilerletebilir veya bir seçimi tetikleyebilir; kullanmadan önce bu riski göz önünde bulundurun. Oturum panelindeki "Oyun içi arama" bölümü geçerli motorun durumunu gösterir.

## Hook'un ulaşamadığı oyunlar: OCR modu

Çevrimiçi oyunlar, emülatörde çalışan oyunlar ve motoru desteklenmeyen, özel kodu da olmayan oyunlar **OCR modunu** kullanabilir (3.4.0'dan beri): oyuna enjekte etmek yerine Fushi ekrandaki sabit bir diyalog alanını sürekli tanır. Yakalama tezgâhında **Replikleri OCR ile oku**'yu seçin ve diyalog penceresinin üzerine bir kutu sürükleyin (sonradan ayarlayabilirsiniz); replikler yine katmana gelir, orada aramak ve kart oluşturmak için dokunabilirsiniz. Ana hatlı veya düşük kontrastlı metin yanlış okunuyorsa "Metni ikili hale getir"i açın; bu, oyun başına hatırlanır.

## Ses nereden gelir

Kartlardaki cümle sesi önce oyunun kendi sesinden alınır (kaynak dosyaları veya motorun oynatma arabelleği — temiz, fon müziği yok); ikisi de işe yaramazsa sistem karışımını kaydetmeye geri dönülür. Seslendirilmemiş replikler her zamanki gibi kart yapılır, yalnızca sessiz olur.

## PC oyunlarını telefonda oynamak

**Oyun akışı** (deneysel): oyun ve hook Windows PC'de kalır; görüntü ve ses, diyalogla birlikte başka bir cihaza (Android, iOS / iPadOS, macOS, Linux veya başka bir Windows PC) akıtılır; diyalogda arama yapabilir (PC'nin sözlükleri kullanılır) ve kart oluşturabilirsiniz (kartı PC yapar ve kendi Fushi tekrarına veya Anki'ye koyar); dokunmatik ve oyun kolu girdisi ise oyuna geri gider.

1. Önce ikisini aynı yerel ağda [Fushi Interconnect](/faq/interconnect.tr) ile eşleştirin;
2. PC'de her zamanki gibi "Başlat ve yakala"ya basın ve yakalama çalışma alanında **Akışı başlat**'a basın;
3. alıcı cihazda **Oyun**'u açın (Windows dışındaki tüm platformlarda akış istemcisidir; Windows'ta oyun sayfasının akış bölümüdür): her ana makinenin oyun kitaplığını ve devam eden akışları listeler — **Katıl**'a dokunun. PC'de "Uzaktan başlatmaya izin ver" açıksa, telefondaki kitaplık görünümünden bir oyunu başlatıp hemen akıtabilirsiniz.

Çözünürlük, kare hızı, bit hızı, codec ve oyun kolu tuşları akış ayarlarından değiştirilebilir; dokunma, fare ve oyun kolu çalışır. Eşleştirmenin tüm adımları ile kalite ve girdinin nasıl ayarlanacağı için bkz. [PC'mdeki galgame'leri telefondan veya iPad'den oynayabilir miyim?](/faq/game-streaming.tr).

## Sağlık

Oturum panelindeki **Sağlık durumu** bölümü, hangi halkanın eksik olduğunu bir bakışta gösterir: oyun işlemi / oyun penceresi / metin kaynağı / ses kaynağı / hook yardımcısı / pencere ölçeklendirme / Anki çıktısı. Kırmızı olan neyse, nedenini görmek için açın.

## Sık karşılaşılan durumlar

- **Enjeksiyon engellendi / bileşen yanıt vermiyor**: Fushi'yi ve oyunu antivirüsünüzün beyaz listesine ekleyin ve karantinayı kontrol edin.
- **Oyun daha yüksek ayrıcalıklarla çalışıyor**: Fushi'yi yönetici olarak başlatın, ardından oyunu açın.
- **Bit uyuşmazlığı / sürüm uyuşmazlığı**: oyunu tamamen kapatıp yeniden başlatın; olmazsa Fushi yükleyicisini yeniden çalıştırın (son güncellemede oyun açıktı, bu yüzden bileşen dosyası değiştirilemedi).
- **Enjekte edildi ama metin yok**: motor henüz desteklenmiyor — özel kod deneyin (adım 3), olmazsa OCR moduna geçin veya destek gelmesini bekleyin.
- **Bozuk karakterler**: Japonca yerel ayarı "Her zaman açık" yapın; 64 bit oyunlar değiştirilemez — sistem genelinde bir Japonca yerel ayar yükleyin.
- **Önceki bir yakalama oturumu hâlâ asılı duruyor**: oyunu bir kez yeniden başlatın.
- **"Pencere henüz bulunamadı, ekran görüntüsü alınamıyor"**: normaldir; pencere belirir belirmez bağlanır.
