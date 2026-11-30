---
title: "Bilgisayarımdaki galgame'leri telefondan veya iPad'den oynayıp oynarken sözcük arayabilir ve kart oluşturabilir miyim?"
description: "Evet, Fushi'nin oyun akışı (deneysel) ile: oyun ve metin kancası Windows bilgisayarda kalır, görüntü, ses ve diyalog eşleştirilmiş bir telefona veya tablete akıtılır. Sözcükleri aramak (bilgisayarın sözlükleriyle) ve kart oluşturmak (kartları bilgisayar oluşturur ve kendi Fushi tekrarına veya Anki'ye yazar) için diyaloğa dokunun; dokunma ve oyun kumandası girdisi oyuna geri gönderilir, hatta bilgisayardaki oyunları telefondan uzaktan başlatabilirsiniz."
category: "Oyunlar"
order: 87.5
date: 2026-11-30
lang: tr
---

Galgame metin kancası yalnızca Windows'ta çalışır (bkz. [Bir galgame'i Fushi'ye nasıl bağlarım?](/faq/galgame.tr)), ancak pek çok kişi telefon ya da iPad ile uzanarak oynamayı tercih ediyor. Fushi'nin **oyun akışı** tam olarak bunun için tasarlandı: oyun bilgisayarda çalışmaya, kanca da bilgisayarda diyalog yakalamaya devam eder; Fushi ise oyun penceresinin görüntüsünü ve sesini, yakalanan diyalogla birlikte başka bir cihaza gönderir. Orada izler, dinler, sözcüklere dokunup arar ve kart oluşturursunuz; dokunma ve oyun kumandası girdileriniz de bilgisayardaki oyuna geri gönderilir.

Özellik şu anda **deneysel**: ses/görüntü, diyalog eşitleme ve sözcük arama gerçek oyunlarda Android cihazlarla denendi, ancak girdinin gerçekten etkili olması, uzaktan başlatma ve gerçek kart yazma için uçtan uca denetimlerin hepsi henüz tamamlanmadı. Sorun bildirimleri [geri bildirim](/faq/feedback.tr) yoluyla memnuniyetle karşılanır.

## Nasıl çalışır, hangi taraf ne yapar?

Görev dağılımını bilmek pek çok karışıklığı önler:

- **Windows bilgisayar (ana makine)**: oyunu çalıştırır, kancayı enjekte eder, oyun penceresinin görüntüsünü ve oyunun sesini yakalar, sözlükleri barındırır — ve kartları oluşturup bilgisayarın kart oluşturma hedefine yazar (varsayılan olarak Fushi tekrarı, Anki kullanıyorsanız bilgisayara bağlı Anki);
- **Telefon / tablet (alıcı)**: yalnızca görüntüyü gösterir, sesi çalar, diyaloğu gösterir ve girdiyi gönderir. Alıcıya **hiçbir sözlük kurmanız gerekmez** — dokunduğunuz sözcük bilgisayara gönderilir, bilgisayarın sözlükleriyle aranır ve sonuç geri gönderilir;
- **Bağlantı**: iki cihaz [Fushi Interconnect](/faq/interconnect.tr) ile eşleştirilir, şifreli bir bağlantı üzerinden anlaşır ve ardından ses ile görüntüyü doğrudan **yerel ağ** üzerinden akıtır. İnternet üzerinden akış şu anda desteklenmiyor (aktarma sunucusu yok), bu yüzden telefon ile bilgisayar aynı yerel ağda olmalıdır.

Akıtılan şey **o tek oyun penceresidir**, masaüstünün tamamı değil: başka pencereler oyunu kapatsa bile akış sürer (küçültmek akışı durdurur). Bir akış aynı anda tek bir alıcı cihaza hizmet verir.

## Hangi cihazlar alıcı olabilir?

Oyunlar modülü platforma göre iki biçimde gelir:

- **Windows**: yerel oyun kitaplığı ile metin kancası çalışma alanı; oyun sayfasında ayrıca bir **Akış** bölümü de vardır, dolayısıyla bir Windows bilgisayar başka bir Windows bilgisayar için alıcı olabilir;
- **Android, iOS / iPadOS, macOS** (ve Linux sürümü): Oyunlar modülü akış istemcisidir ve alt başlığı “Oyunları bilgisayarınızda başlatın ve burada akıtın”dır.

Yani ana makine her zaman bir Windows bilgisayardır; alıcı ise telefon, tablet ya da Mac olabilir. İkinci ekranı olan Android cihazlar (AYN Thor gibi çift ekranlı el konsolları veya harici monitör bağlı bir telefon) “Denetimleri yapılandır” altında “İkinci ekran” ayarını “Otomatik” yapabilir: oyun bu ekranı doldurur, geçerli satır ve sözlük diğer ekrana geçer. iOS sürümünde App Store uyumluluğu nedeniyle bazı çevrimiçi özellikler yoktur (bkz. [iOS sürümünde neler eksik?](/faq/ios-limits.tr)), ancak oyun akışı istemcisi korunmuştur.

## İlk kez nasıl bağlanırım?

1. **Eşleştirin**: telefonu ve bilgisayarı [Fushi Interconnect](/faq/interconnect.tr) bölümünde anlatıldığı gibi eşleştirin. Alıcının oyun sayfasında henüz eşleştirilmiş bir Windows ana makinesi olmadığı yazıyorsa, bunu yapmak için **Interconnect ayarlarını aç** düğmesine basın.
2. **Ana makinede şifrelemeyi açın**: Windows'taki interconnect ayarlarında **Interconnect şifrelemesi (HTTPS/TLS)** seçeneğini açın. Açık değilse alıcı, ana makinede HTTPS'in kapalı olduğunu bildirir.
3. **Ana makinede Oyunlar modülünü açık tutun**: Windows tarafında “Oyunlar” modülü etkin olmalıdır; aksi halde alıcı, ana makinede oyun kitaplığı olmadığını bildirir.
4. **Bilgisayarda akışı başlatın**: bir oyunu her zamanki gibi **Başlat ve yakala** ile açın (akış ancak kanca bağlandıktan sonra yapılabilir — aksi halde önce etkin bir Hook oturumu olan bir oyun başlatmanız söylenir), ardından yakalama çalışma alanında **Akışı başlat** düğmesine basın; durum “Akış etkin. Eşleştirilmiş bir cihaz bekleniyor.” olarak değişir.
5. **Telefonda katılın**: alıcının **Oyunlar** sayfasını açın. Sayfa her ana makineyi (“Çevrimiçi · N oyun”) ve **Şu anda akışta** olan oturumları listeler — **Katıl** düğmesine basın.

Fushi'nin interconnect ayarlarında ayrıca bir “Oyun akışına katıl” girişi de vardır.

## Bilgisayardaki oyunları doğrudan telefondan başlatma

Her seferinde bilgisayarın başına gidip “Başlat ve yakala” düğmesine basmak istemiyorsanız, Windows'taki interconnect ayarlarında **Uzaktan başlatmaya izin ver** seçeneğini açın (varsayılan olarak kapalıdır): eşleştirilmiş cihazlar bu durumda ana makinenin kitaplığından bir oyun seçip doğrudan başlatabilir ve akıtabilir. Telefon sırasıyla “Oyun başlatılıyor…”, “Oyun penceresi bekleniyor…” ve “Akışa bağlanılıyor…” iletilerini gösterir.

Sık görülen birkaç ileti:

- “Bu ana makinede uzaktan başlatma kapalı”: bilgisayarda yukarıdaki anahtarı açın; açmasanız bile bilgisayarda başlatılmış akışlara katılabilirsiniz;
- “Ana makine zaten başka bir oyun çalıştırıyor”: aynı anda yalnızca bir oyun çalışır — bilgisayarda kapatın ya da doğrudan akışına katılın;
- “Ana makinede yakalama yardımcısı eksik”: bilgisayardaki Fushi'nin yeniden kurulması veya güncellenmesi gerekir;
- “Oyun başladı, ancak penceresi zamanında görünmedi”: başlatıcısı, güncelleme istemi olan ya da geç yüklenen oyunlarda böyle olur; gidip bilgisayara bir göz atın.

Uzaktan başlatılan bir oturum, onu başlatan cihaz için ayrılır.

## Telefonda nasıl oynar, arar ve kart oluştururum?

- **Diyalog**: görüntünün yanında **Geçerli satır** paneli bulunur — yatayda yan şerit, dikeyde alt panel. Sürükleyerek yeniden boyutlandırabilir veya yalnızca görüntüyü görmek için “Sözlüğü göster veya gizle” ile daraltabilirsiniz.
- **Arama**: satırdaki bir karaktere dokunun, o noktadan itibaren metin bilgisayarın sözlüklerine verilir; açılan pencere video altyazılarında kullanılanla aynıdır. Klavye bağlıyken imleci satır boyunca hareket ettirip aramak için Enter'a da basabilirsiniz.
- **Kart oluşturma**: arama sonucundaki artı simgesine basın; kartı **bilgisayar** oluşturur ve **bilgisayarın kart oluşturma hedefine** (Fushi tekrarı veya Anki) yazar — “Kart ana makinede oluşturuldu” iletisini görürsünüz. Kart, o satır için alınan ekran görüntüsünü ve o satırın sesini (varsa) kullanır; eşleşen ses yoksa kart cümle sesi olmadan yazılır, hiçbir zaman başka bir satırın sesiyle yazılmaz. Satır çok önce geçtiyse, süresinin ana makinede dolduğu ve geçerli satırı aramanız gerektiği söylenir.
- **Dokunma**: menüden değiştirilen iki mod vardır — **doğrudan dokunma** (dokunduğunuz yer oyunda tıkladığınız yerdir; iki parmakla dokunma sağ tık, iki parmakla sürükleme kaydırmadır) ve **izleme dörtgeni (trackpad)** (imleci dizüstü bilgisayarın izleme dörtgenindeki gibi hareket ettirin, sol tık için dokunun).
- **Oyun kumandası**: ekranda bir kumanda gösterilebilir (“Denetimleri göster veya gizle”) ve **Denetimleri yapılandır** ile düğmeleri yalnızca bu akış oturumu için yeniden eşleyebilirsiniz; fiziksel kumandalar ve donanım klavyeleri de çalışır, ayrıca ekran klavyesi vardır. Bazı oyunlar dokunarak tıklamayı kabul etmez; bu durumda kumanda düğmelerini kullanmanız söylenir. Ekrandaki “Oyun / Arama” düğmesi kumandanın ne yaptığını değiştirir: **Arama** modunda ←→ satırda ilerler, A arar, ↑↓ girdiler arasında geçer, Y kart oluşturur, X sesi çalar ve B oyuna geri döner.
- **Ses**: oyun sesini istediğiniz zaman kapatın veya çalın; akış ayarlarında ayrıca **Akış ses düzeyi** (kısık oyun sesini yalnızca bu cihazda güçlendirir) ve **Ana bilgisayarın sesini kapat** (akış sesini korurken bilgisayarın hoparlörlerini susturur) bulunur.

## Görüntü takılıyor veya girdi yanıt vermiyor — neleri ayarlayabilirim?

**Akış ayarları** (her şeyi sıfırlayan bir “Önerilen” düğmesiyle) şunları ayarlamanıza olanak tanır:

- **Çözünürlük sınırı**: 360p ile 4K arası, varsayılan 1080p; ana makinedeki oyun penceresinin boyutunun ötesine asla büyütülmez;
- **Kare hızı**: 30 / 60 / 90 / 120, varsayılan 60; galgame ekranları çoğunlukla durağandır, bu yüzden 30 genellikle yeterlidir;
- **Bit hızı**: 0,5–150 Mbps, varsayılan 20 Mbps; **Uyarlanabilir bit hızı** varsayılan olarak açıktır, bit hızının yarısından başlar ve kademeli olarak yükselir;
- **Bant genişliği yetersiz olduğunda**: Dengeli / Kare hızını koru / Çözünürlüğü koru, varsayılan Çözünürlüğü koru — metin ağırlıklı oyunlarda çözünürlüğü korumak yazıyı net tutar;
- **Video kodeği**: Otomatik / H.264 / VP8 / VP9 / AV1, bir sonraki bağlantıdan itibaren uygulanır ve cihaz çözemezse otomatik olarak yedeğe döner;
- **Oyun penceresi girdisi**: varsayılan **Yalnızca pencere** (oyun arka planda kalabilir ve girdi doğrudan penceresine gider); bazı motorlar arka plandayken girdiyi yok sayar, bu yüzden dokunma hiçbir şey yapmıyorsa **Öne getir** seçeneğine geçin.

Gerçek çözünürlüğü, kare hızını, bit hızını, paket kaybını ve atlanan kareleri görmek için “Performans istatistiklerini göster” seçeneğini açın. “Girdi iletilmedi” iletisini gördüğünüzde, ardından gelen nedene bakın: oyun penceresi küçültülmüş veya gizlenmiştir ya da öne getirilmesi gerekir. Pencere bilgisayarda küçültüldüğünde, oyun kapandığında, kanca oturumu bittiğinde veya 10 dakika boyunca hiçbir alıcı etkin olmadığında akış otomatik olarak durur.

Henüz Fushi'niz yok mu? Hem Windows ana makine uygulaması hem de telefon uygulamaları [indirme sayfasında](/tr/download). Arama kartının bilgisayarda doğrudan oyun ekranında açılmasını tercih ediyorsanız, bkz. [Fushi'nin galgame metin kancası hangi motorları destekler?](/faq/galgame-engines.tr).
