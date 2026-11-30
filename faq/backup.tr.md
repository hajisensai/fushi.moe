---
title: "Fushi'yi nasıl yedeklerim? Yeni bir telefona veya bilgisayara nasıl geçerim?"
description: "Fushi; kitaplarınızı, sözlüklerinizi, okuma ilerlemenizi, tekrar geçmişinizi ve çalışma istatistiklerinizi cihazınızda tutar. Yedeklemenin üç yolu var: bir .fushi.zip yedek dosyası dışa aktarmak, Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP ile eşitlemek veya verileri kendi bilgisayarınızda ya da sunucunuzda tutmak için Fushi Interconnect'i kullanmak. Bu sayfa, yeni bir cihaza geçişi adım adım anlatır."
category: "Sorun giderme"
order: 305
date: 2026-11-30
lang: tr
---

Fushi hesap gerektirmez ve varsayılan olarak tüm verileriniz kendi cihazlarınızda durur ([Verilerim nerede saklanıyor?](/faq/data.tr) sayfasına bakın). Bu gizlilik için iyidir, ama telefonunuz kaybolursa ya da bilgisayarınız yeniden kurulursa ve hiçbir şey ayarlamadıysanız kitaplığınızın, okuma ilerlemenizin ve çalışma istatistiklerinizin de onunla birlikte gideceği anlamına gelir. Bir yedekleme kanalı kurmaya ayrılan beş dakika buna değer.

Yedeklemeyle ilgili her şey **Ayarlar → Senkronizasyon ve Yedekleme** altındadır (alt başlık "Bulut, LAN P2P ve yerel yedek"); ayrıca ayrı bir **Ayarlar → Fushi Interconnect** bölümü vardır. Aşağıdaki bölümler bunları amaca göre ele alır.

## Yedeklemenin üç yolu: hangisini kullanmalı

| Yöntem | Ne için uygun | Nedir |
|---|---|---|
| **Yerel yedek dosyası** (Yedeği Dışa Aktar) | Tek seferlik taşınmalar, ara sıra alınan güvenlik kopyası | Her şeyi sizde kalan tek bir `fushi-backup-<tarih>.fushi.zip` dosyasında toplar; ağ gerekmez |
| **Bulut eşitleme** ("Eşitleme yöntemi" altından bir depolama arka ucu seçin) | Otomatik, sürekli yedekleme | Google Drive, OneDrive, Dropbox, WebDAV, FTP, SFTP'den birini seçin; kimlik bilgileri cihazda kalır |
| **Fushi Interconnect** | Evde sürekli açık duran bir bilgisayarınız veya NAS'ınız var | Veriler bulut diskinden hiç geçmeden doğrudan kendi bilgisayarınıza veya bir [Fushi sunucusuna](/faq/server.tr) gider |

Bunlar birbiriyle çakışmaz: günlük kullanımda bulut eşitlemeyi açık tutup yine de cihaz değiştirmeden önce, her ihtimale karşı, bir yedek dosyası dışa aktarabilirsiniz.

## Yöntem 1: yedek dosyasını dışa / içe aktarma

### Dışa aktarma

**Ayarlar → Senkronizasyon ve Yedekleme → Yerel yedek → Yedeği Dışa Aktar**.

Önce, her öğenin açılıp kapatılabildiği "Neyin dışa aktarılacağını seçin" ekranı gelir:

- **Sözlükler** (içe aktarılmış sözlükler ve dosyaları)
- **Kitaplar** (EPUB ve çıkarılmış içerik) — "Kitapları seçin" yalnızca bir kısmını paketlemenize izin verir
- **Sesli kitap sesi** (sesli kitap sesi ve hizalama)
- **Özel yazı tipleri**
- **Videolar** (yerel video dosyaları) — "Videoları seçin" ile aynı şekilde
- **Yerel ses veritabanları** (yerel telaffuz sesi veritabanları)
- **Oyunlar** (oyun kitaplığı, meta veri kaynakları ve kapaklar)
- **Müzik** (çalma listeleri, elle seçilmiş şarkı sözü kaynakları, MV bağlantıları ve çalma geçmişi)
- **Tekrar** ([Fushi tekrar](/faq/srs.tr) notları, tekrar geçmişi ve kart görselleri ile sesleri)
- **Okuma ilerlemesi**, **İstatistikler**, **Ayarlar**, **Profiller**

Videolar, sesli kitaplar ve yerel telaffuz veritabanları genellikle en büyük öğelerdir. Yalnızca okuma kayıtlarınızı taşımak istiyorsanız bunların işaretini kaldırın; yedek çok daha küçük olur, büyük dosyaları kendiniz kopyalayıp sonra içe aktarabilirsiniz.

İletişim kutusundaki nota dikkat edin: **Kitaplar işaretini kaldırmak o kitapları tamamen kaldırır — içerikleri ve kayıtları da onlarla gider**. Yani yedek o kitabın ilerlemesini de taşımaz. İlerlemeyi korumak için kitabı da paketleyin.

Dışa aktarma bittiğinde:

- **Android / iOS**: sistem paylaşım sayfası açılır — Dosyalar'a, bir bulut diskine kaydedin veya kendinize gönderin;
- **Windows / macOS**: bir kaydetme penceresi açılır; `.zip` dosyasını nereye koyacağınızı seçin.

Bazı sözlüklerin kaynak dosyaları bu cihazda artık bulunamıyorsa "Dışa aktarıldı, ancak N sözlük atlandı" iletisini görürsünüz; geri kalan her şey normal şekilde dışa aktarılır.

### İçe aktarma

Fushi'yi yeni cihaza kurun ([indirme sayfası](/tr/download)), ardından **Ayarlar → Senkronizasyon ve Yedekleme → Yerel yedek → Yedeği İçe Aktar** yolunu izleyip `.zip` dosyasını seçin. Fushi önce yedeği denetler ve önizler, sonra sorar:

- **İçe aktarma modu**:
  - **Mevcut kütüphaneyle birleştir** — yeni cihazda zaten kitaplar varsa bunu kullanın; "Birleştirme N kitap ekleyecek ve N okuma konumunu güncelleyecek" diye bildirir;
  - **Tüm kütüphanenin üzerine yaz** — mevcut tüm verileri yedekle değiştirir; yeni kurulum için. Üzerine yazmadan önceki kütüphane, okuma ilerlemesi ve istatistikler 30 gün boyunca anlık görüntü olarak saklanır, sonra otomatik silinir; üzerine yazma bir hataysa **Ayarlar → Depolama** içindeki "Kitaplığı kurtar" altında "Anlık görüntüden geri yükle"yi kullanarak anlık görüntüde bulunan ama mevcut kütüphanede olmayan kitapları ve ilerlemeyi geri getirin.
- **Bu yedek şunları içeriyor**: yedekteki her öğeyi listeler; atlamak için birinin işaretini kaldırın.
- **Ayarları ve profilleri içe aktar**: açıksa tam geri yükleme yapılır (yazı tipleri, görünüm ve profiller yedekten gelir); kapalıysa bu cihazın yazı tipleri / görünümü / profilleri korunur ve yalnızca kitaplar ile okuma verileri geri yüklenir.

Onayladıktan sonra uygulama kendiliğinden yeniden başlar. Bu cihazdaki eşitleme ayarları (hesap ve kimlik bilgileri) korunur — yedek bunların üzerine yazmaz.

Görebileceğiniz iletiler:

- **"Geçersiz yedek dosyası"**: yanlış dosya ya da indirme eksik kalmış. Hibiki döneminden kalma eski `*.hibiki.zip` yedekleri hâlâ sorunsuz içe aktarılır.
- **"Bu yedek uygulamanın daha yeni bir sürümünü gerektiriyor"**: yedek daha yeni bir Fushi tarafından dışa aktarılmış. Önce bu cihazdaki Fushi'yi aynı veya daha yeni sürüme güncelleyin.
- İçe aktarma sırasında ekranda "Verileriniz geri yükleniyor. Lütfen uygulamayı kapatmayın." yazar. Büyük bir yedek birkaç dakika sürebilir; yarıda çıkmayın.

## Yöntem 2: bulut eşitleme (otomatik yedekleme)

**Ayarlar → Senkronizasyon ve Yedekleme → Eşitleme yöntemi** altında bulut eşitlemeyi açın, sonra "Depolama arka ucu" altından birini seçin:

- **Google Drive / OneDrive / Dropbox**: "Oturum Aç"a dokunun ve tarayıcıda yetkilendirin. Masaüstünde varsayılan tarayıcınız açılır; açılmazsa ya da sayfa hata gösterirse "Oturum açma bağlantısını kopyala"yı kullanıp başka bir tarayıcıda açın.
- **WebDAV / FTP / SFTP**: "Sunucu ayarları"nı açın, sunucu adresini, kullanıcı adını ve parolayı girin (SFTP ayrıca özel anahtar da alır) ve "Bağlantıyı test et"e dokunun. WebDAV destekleyen herhangi bir bulut diski, Synology gibi bir NAS veya kendi sunucunuz olur.

Sonra altındaki gruplara bakın:

**Neler eşitlensin**

- **İstatistikleri Senkronize Et**: çalışma süresi, karakter sayıları ve diğer istatistikler de eşitlenir.
- **Ayarları eşitle**: taşınabilir tercihler de cihazlar arasında eşitlenir (yerel yollar, pencere düzeni gibi şeyler olduğu yerde kalır).
- **Kitap dosyalarını eşitle**, **Manga dosyalarını yükle**, **Video dosyalarını yükle**, **Sesli kitap dosyalarını eşitle**: dosyaların kendisini yükler. Bunlar kapalıyken bulutta yalnızca ilerleme ve kayıtlar bulunur, kitapları yeni cihazda kendiniz yeniden içe aktarırsınız; kitapların kendisini de bulutta tutmak için açın (bu bulut alanı ve bant genişliği harcar).

**Ne zaman eşitlensin**

- **Otomatik eşitleme**: açıkken Fushi uygulama açıldığında, arka plana geçtiğinde veya bir kitap kapatıldığında otomatik olarak gönderir;
- **Şimdi eşitle**: elle tam bir çift yönlü eşitleme çalıştırır;
- **Verileri Karşılaştır**: "Yerel ile Uzak"ı yan yana gösterir; her kitap için yerel olanı kullanabilir, uzak olanı kullanabilir veya atlayabilirsiniz — iki cihaz ilerlemede anlaşamadığında işe yarar.

**Sözlük ve yerel ses aktarımı**

Sözlükler, yerel telaffuz veritabanları ve yazı tipleri büyüktür, bu yüzden **otomatik eşitlenmez**. Bu grupta "Aktar"a dokunup "Yükle" (bu cihazda olup uzakta olmayanı gönderir) veya "İndir" (uzakta olup bu cihazda olmayanı getirir) seçeneğini seçin. Yeni bir cihazda önce sözlüklerinizi buradan indirmek, önerilen paketi yeniden indirmekten daha iyidir.

Birkaç not:

- Bulut kimlik bilgileri yalnızca cihazda durur ve bir yedek geri yüklemesi bunların üzerine asla yazmaz.
- Kaynaktan kendiniz derlediğiniz yapılarda yerleşik Google oturum açma kimlik bilgileri bulunmayabilir ve "Bu yapıda Google eşitleme kimlik bilgileri yapılandırılmamış" iletisi çıkabilir; WebDAV veya başka bir arka uç kullanın.
- Bulut diski doluysa "Bulut depolama dolu (kota doldu)" görürsünüz; manga / video / sesli kitap dosyası yüklemelerini kapatın veya diski temizleyin.

## Yöntem 3: Fushi Interconnect ile verileri kendi bilgisayarınızda tutma

Telefonunuzla bilgisayarınızı [Interconnect rehberine](/faq/interconnect.tr) göre zaten eşleştirdiyseniz bulut disklerini tamamen atlayabilirsiniz:

- **Otomatik eşitleme**: uygulama açıldığında, arka plana geçtiğinde ve çalışırken düzenli aralıklarla okuma / izleme ilerlemesi, istatistikler, favoriler ve koleksiyonlar iki yönlü birleştirilir; "Eşleştirilmiş cihazlarla paylaş" grubundaki "İstatistikleri paylaş" ve "Favorileri paylaş" varsayılan olarak açıktır. Bir cihaz bozulursa diğerinde kaydın tamamı durur.
- **Bağlantı eşine yükle**: dört anahtar — kitap / manga / sesli kitap / video dosyalarını yükle — hepsi varsayılan olarak kapalıdır; telefondan bilgisayara kopyalanmasını istediklerinizi işaretleyin. Aynı gruptaki "Sözlükler", "Yerel ses veritabanları" ve "Yazı tipleri ve yazı tipi ayarları" satırları elle aktarılır: birini açıp yükleyin veya indirin.
- **Interconnect'i yedek arka ucu olarak kullanma**: Interconnect ayarlarında "Yedekleme arka ucu olarak ayarla"ya dokunun; daha önce bulut diskine giden yedekleme ve eşitleme eşleştirilmiş bilgisayara veya sunucuya gider.
- **Yapılandırma dosyaları**: "Yapılandırmayı ana makineye yükle" / "Yapılandırmayı ana makineden indir", bütün bir profili (okuyucu, sözcük arama ve kart oluşturma ayarları) başka bir cihaza taşır; orada mevcut olanların üzerine yazmadan yeni bir profil olarak yer alır.

Sürekli açık bir bilgisayarınız yok mu? Bir NAS üzerinde bir [Fushi sunucusu](/faq/server.tr) çalıştırıp onu "evdeki makine" olarak kullanın.

## Yeni bir telefona veya bilgisayara geçiş: önerilen adımlar

1. **Eski cihazda**: bulut eşitleme veya Interconnect kullanıyorsanız bir kez "Şimdi eşitle"yi, ardından bir dosya da saklamak için "Yedeği Dışa Aktar"ı çalıştırın.
2. **Yeni cihazda**: Fushi'yi kurun. Sözlüklerinizi eski cihazdan taşımayı düşünüyorsanız [önerilen paketi](/faq/pack.tr) geri yükleme bitene kadar bekletin ve neyin eksik olduğuna bakın.
3. Kullandığınız yöntemle geri yükleyin:
   - Yedek dosyası: **Yedeği İçe Aktar → Tüm kütüphanenin üzerine yaz** (yeni cihazda henüz veri yoksa);
   - Bulut eşitleme: aynı depolama arka ucunu seçin, aynı hesapta oturum açın, "Şimdi eşitle"ye dokunun, sonra "Sözlük ve yerel ses aktarımı" altından sözlüklerinizi ve telaffuz veritabanlarınızı "İndir";
   - Interconnect: eşleştirmeden sonra kitaplığınızdaki / video kitaplığınızdaki Fushi Interconnect kaynağı bilgisayardakileri gösterir ve ilerleme otomatik birleşir.
4. Tekrar ve kart oluşturmayı kontrol edin: yerleşik [Fushi tekrar](/faq/srs.tr) ile tekrar kitaplığı yedekteki "Tekrar" öğesidir ve bir eşitleme konumu veya Interconnect üzerinden cihazlar arasında da eşitlenir; Anki'yi seçtiyseniz kartlarınız Fushi'nin yedeğinde değil Anki'de durur — yeni cihazda Anki'yi **Ayarlar → Kart Oluşturma** altından yeniden bağlayın ([Anki'yi nasıl bağlarım?](/faq/anki.tr) sayfasına bakın) ve Anki destelerini Anki'nin kendi eşitlemesiyle (AnkiWeb veya kendi barındırdığınız eşitleme sunucusu) taşıyın.
5. Yapay zeka sağlayıcısı ayarları her cihaza özgüdür; yedeklere ve eşitlemeye dahil değildir. Bunları yeni cihazda **Ayarlar → Yapay zeka** altından yeniden girin.

### Başka bir okuyucudan geliyorsanız

- **Hoshi Reader**: **Ayarlar → Senkronizasyon ve Yedekleme → Yerel yedek → Üçüncü taraf içe aktarma**, sonra Hoshi Reader'ın dışa aktardığı `.hoshi` kitaplık yedeğini seçin; kitaplar, okuma konumları ve istatistikler içe aktarılır ve aynı yedeği iki kez içe aktarmak iki kez saymaz.
- **Eski Hibiki uygulaması (Android)**: Android'de bu grupta, eski Hibiki uygulamasının dışa aktardığı verileri içe aktaran "Hibiki'den içe aktar" bulunur.

## Sık sorulan sorular

- **Yedek dosyası nerede saklanır?** Dışa aktarırken seçtiğiniz yerde; Fushi sizin için kopya tutmaz. Dışa aktarmadan kalan geçici bir paket **Ayarlar → Depolama** altında "Artakalan yedek arşivleri" olarak görünür ve oradan temizleyebilirsiniz.
- **Veri klasörü başka bir sürücüde olabilir mi?** Evet — **Ayarlar → Depolama** (veri konumu ve disk kullanımı). Veri konumunu barındıran sürücüye geçici olarak ulaşılamazsa Fushi "Veri konumu yanıt vermiyor" der; yeniden deneyebilir veya "Varsayılan konumla başla"yı seçebilirsiniz — özgün verileriniz değiştirilmez.
- **İki cihaz farklı ilerleme gösteriyor**: "Verileri Karşılaştır" ile çözün veya ikisinde de "Şimdi eşitle"ye dokunun.
- **Yedekler platformlar arasında çalışır mı?** Evet. Android'de dışa aktarılan bir yedek Windows / macOS / iOS'ta içe aktarılır ve tersi de geçerlidir.
- **Veritabanında sorun olduğundan şüpheleniyor musunuz (bozuk istatistikler, yavaşlama)?** **Ayarlar → Depolama** içindeki "Veritabanı bakımı" grubunda **Veritabanını denetle** bütünlüğü denetler, bilinen bozuk verileri onarır ve veritabanını sıkıştırır; önce veritabanının yanına tam bir yedek yazar ve herhangi bir adım başarısız olursa geri alır. Dolu bir disk artık veritabanı bozulması sanılmak yerine yetersiz alan olarak bildirilir.
- **Disk alanı azalıyor**: aynı sayfadaki **Tüm önbellekleri temizle**, yeniden oluşturulabilen veya yeniden indirilebilen önbellekleri tek dokunuşla kaldırır; kitaplara, sözlüklere, videolara, kapaklara, yedeklere, ayarlara veya öğrenme verilerine dokunmaz.
- **Kitaplıktaki kitaplar "dosya eksik" gösteriyor**: 3.4.2'den beri özgün dosyaları yeniden içe aktarmak (kitaplık kaynağı taraması, elle içe aktarma veya toplu içe aktarma) bunları yerinde doldurur; okuma ilerlemesi, istatistikler ve koleksiyonlar korunur.
