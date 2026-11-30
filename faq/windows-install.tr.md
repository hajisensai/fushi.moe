---
title: "Fushi'yi Windows'a nasıl kurarım? Yükleyici mi, taşınabilir sürüm mü?"
description: "Windows'ta fushi-…-windows-setup.exe yükleyicisini indirin. Yönetici yetkisi gerektirmez, geçerli kullanıcı için kurulur, Galgame ses kartı oluşturmayı ve masaüstünde metin aramayı içerir ve uygulamanın içinden kendini günceller. Kurulum adımları, verilerinizin nerede durduğu, SmartScreen karşısında ne yapacağınız ve taşınabilir sürümün akıbeti burada."
category: "Kurulum ve ayarlar"
order: 41.1
date: 2026-11-30
lang: tr
---

Fushi'yi Windows'a kurmanın önerilen tek bir yolu var: [indirme sayfasında](/tr/download) Windows satırındaki "İndir"e tıklayın, `fushi-<sürüm>-windows-setup.exe` dosyasını alın ve çift tıklayın. İndirme sayfası bu satırı "Galgame ses kartı oluşturmayı ve masaüstünde metin aramayı içerir" diye tanımlar — Galgame metin / ses yakalama yalnızca Windows'ta vardır.

## Yükleyici mi, taşınabilir zip mi?

**Artık yalnızca yükleyici yayımlanıyor.** İndirme sayfasında eskiden, açıp çalıştırılan bir `-windows-x64.zip` için "Windows (taşınabilir)" satırı vardı (kısayol yok, dosya ilişkilendirmesi yok, otomatik güncelleme yok). Bu satır kaldırıldı ve GitHub Releases'teki güncel sürümlerde yalnızca `-windows-setup.exe` bulunuyor. Dolayısıyla seçilecek bir şey yok: yükleyiciyi kullanın.

Yükleyici zaten hafiftir ve insanların genelde endişelendiği şeylerden kaçınır:

- **Yönetici yetkisi gerekmez.** Kullanıcı başına kurulur (UAC istemi çıkmaz), programı varsayılan olarak `%LOCALAPPDATA%\Fushi` içine koyar ve kayıt defterinde yalnızca geçerli kullanıcıya ait bölüme yazar.
- **Varsayılan oynatıcınızı ele geçirmez.** "Dosya ilişkilendirme" adımında iki isteğe bağlı işaret kutusu vardır: Fushi'yi mkv / mp4 ve diğer videolar için, ayrıca epub / pdf / txt / cbz ve diğer kitap ve manga dosyaları için sağ tık "Birlikte aç" listesine eklemek. Yükleyicinin kendi ifadesiyle, "bu seçenekler varsayılan oynatıcınızı değiştirmez".
- **Masaüstü kısayolu isteğe bağlıdır.** "Masaüstü kısayolu oluştur" varsayılan olarak işaretlidir; istemiyorsanız işareti kaldırın. Sonraki otomatik güncellemeler onu yeniden oluşturmaz ve yerleştirdiğiniz bir simgeyi taşımaz.

Hibiki'den (Fushi'nin yeniden adlandırılmadan önceki adı) yükseltiyorsanız yeni yükleyiciyi çalıştırmanız yeterli — yerinde yükseltir ve verilerinizi otomatik olarak taşır.

## Kurulum adımları

1. [İndirme sayfasında](/tr/download) "Kararlı" (günlük kullanım için önerilir) veya "Debug" (en yeni özellikler önce buraya gelir; bkz. [Kararlı, beta ve debug sürümleri](/faq/channels.tr)) seçeneğini seçin, ardından Windows satırındaki "İndir"e tıklayın. Sayfa dosyayı tarayıcınızın içinde birden çok kaynaktan paralel parçalar hâlinde çeker ve sonra SHA-256 değerini denetler; "SHA-256 doğrulandı" dosyanın eksiksiz olduğu anlamına gelir. İndirme yavaşsa veya başarısız olursa bkz. [İndirme yavaş veya açılmıyor](/faq/download.tr).
2. `setup.exe` dosyasına çift tıklayın. Kurulum sihirbazı Windows görüntüleme dilinizi izler; sayfalar sırasıyla şöyledir: kurulum konumu → (yalnızca yeni kurulumlarda) **veri depolama konumu** → kısayollar ve dosya ilişkilendirmeleri → kurulum.
3. Son sayfada "Fushi'yi başlat" işaretli kalsın. İlk açılışta karşılama sihirbazı açılır: özelliklerinizi seçin, önerilen paketi kurun, "Nasıl tekrar edersin" seçeneğini seçin ve hazırsınız (varsayılan **Fushi tekrarı**dır, başka bir şey kurmanız gerekmez; Anki'yi kullanmaya devam etmek için "Bunun yerine Anki kullan…" düğmesine tıklayıp Anki'yi bağlayın, bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)). Bkz. [Karşılama sihirbazını yarıda kapattım. Nasıl yeniden açarım?](/faq/onboarding.tr)

## Program nereye gider, verilerim nereye gider?

Bunlar iki ayrı şeydir ve yükleyici ikisini ayrı ayrı sorar:

- **Kurulum konumu** programın kendisini barındırır; küçüktür.
- **Veri depolama konumu** kitapları, mangayı, kapakları, altyazıları, sözlükleri ve veritabanını barındırır. Yükleyici şu uyarıyı verir: "bu veriler programın kendisinden çok daha büyük olabilir — bol yeri olan bir konum seçin". Varsayılan, Belgeler altındaki `Fushi` klasörüdür. Yalnızca önerilen paket (Japonca sözlükler + telaffuz ses kitaplığı) bile yaklaşık 9,5 GB tutar; bu yüzden C: sürücünüz doluysa başka bir sürücüyü tam burada seçin.

Bu sayfa **yalnızca yeni kurulumda çıkar**. Yükseltmeler, yeniden kurulumlar ve uygulama içi otomatik güncellemeler bir daha sormaz ve mevcut kitaplığınıza dokunmaz. Verilerinizi sonradan taşımak için **Ayarlar → Depolama → Veri depolama konumu** yolunu kullanın — Fushi taşıma işini yapar ve veritabanında saklanan yolları yeniden yazar. Klasörü elle kesip yapıştırmayın. Verilerinizin makinenizde kalıp kalmadığı [Verilerim nerede saklanıyor? Bir şey yükleniyor mu?](/faq/data.tr) yazısında anlatılıyor.

Fushi'yi kaldırmak (Windows "Ayarlar → Uygulamalar" üzerinden) program klasörünü siler. Veri depolama konumunuz bunun içinde değildir; her şeyi silmek için o klasörü kendiniz silmeniz gerekir — önce ihtiyacınız olan yedekleriniz olduğundan emin olun.

## "Windows bilgisayarınızı korudu" (SmartScreen) — şimdi ne yapmalı?

Fushi'nin Windows yükleyicisi ve program dosyaları yayın hattında kod imzalıdır. Ancak SmartScreen yalnızca imzalara bakmaz; bir dosyayı kaç kişinin indirdiğine de bakar. Yepyeni bir sürümün indirme sayısı sıfırdan başlar, bu yüzden mavi "Windows bilgisayarınızı korudu" ekranı hâlâ ara sıra çıkabilir. Bu, dosyada bir sorun olduğu anlamına gelmez:

1. Dosyayı fushi.moe indirme sayfasından veya [GitHub Releases](https://github.com/hajisensai/Fushi/releases) üzerinden aldığınızdan ve indirme sayfasının "SHA-256 doğrulandı" gösterdiğinden emin olun.
2. Uyarıda "Daha fazla bilgi"ye, ardından "Yine de çalıştır"a tıklayın.

Antivirüs yanlış alarmları da aynı şekilde işler: Galgame yakalama bileşeni (programla birlikte kurulur, kurulum klasöründeki `voice_hook` altındadır) oyun sürecine bir DLL enjekte eder ve güvenlik yazılımları bu davranışı ara sıra işaretler. Yalnızca Galgame yakalamayı kullandığınızda çalışır; engellenirse Fushi'nin kurulum klasörünü antivirüsünüzün izin listesine ekleyin.

## Sistem gereksinimleri ve sık yapılan hatalar

- **64 bit Windows**: yükleyici x64'tür; Windows 10 / 11 önerilir. Okuyucu, arama açılır penceresi ve benzeri ekranlar sistemin Edge WebView2 bileşenini kullanır; Windows 10 / 11'de bu normalde zaten vardır.
- **Otomatik güncelleme**: Fushi güncellemeleri kendisi denetler. **Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri** altında "Güncelleme Kanalı"nı değiştirebilir, bir "Tercih edilen indirme kaynağı" seçebilir ve "Güncellemeleri kontrol et" ile elle denetleyebilirsiniz. "Güncellemeleri otomatik yükle" açıkken yeni sürüm indirilir, sessizce kurulur ve Fushi yeniden açılır (bilgisayarınız yeniden başlamaz). Kanal seçimi için bkz. [Kararlı, beta ve debug sürümleri](/faq/channels.tr).
- **Güncelleme sırasında "Bileşen kullanımda"**: Galgame yakalama bağlıyken bir oyun çalışıyorsa güncelleme, Galgame yakalama bileşeninin kullanımda olduğunu bildirir — oyunu kapatın, sonra güncelleyin. Oynatıcı bileşeni `libmpv-2.dll` tutuluyorsa listelenen artık Fushi süreçlerini kapatın; bu işe yaramazsa Windows'u bir kez yeniden başlatıp yeniden kurun.
- **Ağ veya çıkarılabilir sürücüdeki veriler**: veri depolama konumunu harici bir sürücüye koyabilirsiniz, ancak o sürücü açılışta takılı değilse Fushi "Veri konumu yanıt vermiyor" gösterir: sürücü hazır olduğunda "Tekrar dene" verilerinize döner, "Varsayılan konumla başla" ise yalnızca bu oturumu varsayılan konumda başlatır; özgün konumdaki verilere dokunulmaz. Yalnızca hep takılı duran bir sürücü kullanın.
- **Yeni bilgisayar**: eskisinde **Ayarlar → Senkronizasyon ve Yedekleme** içinden bir yedek dışa aktarın, yenisine Fushi'yi kurun ve içe aktarın; ya da dosyaları elle kopyalamamak için bulut yedeğini veya [bağlantı yedeğini](/faq/interconnect.tr) açın.
- **Telefonlar ve tabletler**: aynı kitaplığı telefonunuzda okumak için her cihazda her şeyi yeniden içe aktarmak yerine Windows bilgisayarı [Fushi Bağlantısı](/faq/interconnect.tr) ile ana makine yapın.

Diğer platformlar için bkz. [Fushi'yi Android'e nasıl kurarım?](/faq/android-install.tr) ve [Fushi'yi macOS'a nasıl kurarım?](/faq/macos-install.tr); platform farklarına genel bakış için bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr)
