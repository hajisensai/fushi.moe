---
title: "Fushi, izlediklerimi ve okuduklarımı AniList, MangaBaka ve Bangumi ile eşitleyebilir mi? Medya takibini nasıl açarım ve neler yüklenir?"
description: "Evet. «Medya takibi», Fushi 3.4'te eklenen isteğe bağlı bir modüldür ve varsayılan olarak kapalıdır. Ayarlar → Gezinme ve ana sayfa → Özellik modülleri bölümünden açın, ardından Ayarlar → Medya takibi bölümünden Bangumi, AniList veya MangaBaka'da oturum açın. Bundan sonra Fushi'de izlediğiniz bölümler ile okuduğunuz manga ve roman bölümleri / ciltleri bu sitelerdeki listelerinize otomatik olarak gönderilir. Cihazınız sitelerle doğrudan iletişim kurar, oturum bilgileri cihazda şifreli saklanır ve «Gizli» olarak işaretlenen eserler asla yüklenmez. Üç site de Windows, macOS, Linux ve Android'de çalışır; iOS'ta yalnızca Bangumi kullanılabilir."
category: "Kurulum ve ayarlar"
order: 57.95
date: 2026-11-30
lang: tr
---

Evet. İzlediğiniz animeleri ve okuduğunuz kitapları Bangumi, AniList veya MangaBaka'da takip ediyorsanız, 3.4 sürümünde eklenen **Medya takibi** modülü bu listeleri sizin yerinize güncelleyebilir. Fushi'de bir bölümü, bir kısmı veya bir cildi bitirdiğinizde ilerleme bu sitelerdeki listenize otomatik olarak gider; elle güncellemeniz gerekmez.

Bu, **isteğe bağlı ve varsayılan olarak kapalı bir modüldür**. Kapalıyken bu sitelerin hiçbirine hiçbir şey gönderilmez.

## Hangi siteler ve neler kaydedilir

| Site | Takip edebildiği | Varsayılan açık türler | Oturum açma |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, romanlar, oyunlar | Hepsi | Kişisel erişim belirteci |
| **AniList** | Anime, manga, hafif romanlar | Anime | Kendi AniList API istemcinizi bir kez kaydedin, ardından yetkilendirme sayfasındaki belirteci yapıştırın |
| **MangaBaka** | Manga, romanlar | Manga, romanlar | Kişisel erişim belirteci |

«Medya türüne göre siteler» bölümünde her medya türü için ilerlemenizi oturum açtığınız hangi sitelerin alacağını seçersiniz. Örneğin anime yalnızca AniList'e giderken manga hem Bangumi'ye hem MangaBaka'ya gidebilir.

Gönderilen şey **geldiğiniz yerdir**: anime için bölümler, manga ve romanlar için bölümler veya ciltler ile liste durumu (izleniyor, tamamlandı vb.). Fushi her zaman birkaç kurala uyar:

- **İlerleme asla geriye gitmez**: bir site Fushi'den daha fazla ilerleme gösteriyorsa düşürülmez.
- **«Tamamlandı» konusunda dikkatli**: bir kayıt, ancak Fushi'de bitirdiğinizde ve sitedeki toplam bölüm ya da cilt sayısına ulaşıldığında tamamlandı olarak işaretlenir. Sitede zaten tamamlandı veya tekrar ediliyor olarak işaretli kayıtlar durumunu korur.

## Nasıl açılır

1. **Ayarlar → Gezinme ve ana sayfa → Özellik modülleri** bölümüne gidin ve «Medya takibi»ni açın.
2. **Ayarlar → Medya takibi** altında («Bağlantılar» grubunda) oturum açın:
   - **Bangumi**: bgm.tv bağlantısını izleyin, yazma izni olan bir kişisel erişim belirteci oluşturun ve yapıştırın.
   - **AniList**: AniList yalnızca kayıtlı API istemcilerine belirteç verir ve Fushi'nin kendi istemcisi yoktur. İlk seferde AniList'te bir istemci kaydedin (herhangi bir ad, yönlendirme URL'si `https://anilist.co/api/v2/oauth/pin`) ve istemci kimliğini Fushi'ye girin. Ardından Fushi AniList'in yetkilendirme sayfasını açar; onaylayın ve sayfanın gösterdiği belirteci geri yapıştırın. İstemci kimliği hatırlanır, bu yüzden daha sonra yeniden oturum açmak için yalnızca yeni bir belirteç gerekir.
   - **MangaBaka**: mangabaka.org'da oturum açın, Settings › API and apps bölümünü açın, bir kişisel erişim belirteci oluşturun (`mb-` ile başlar ve yalnızca bir kez gösterilir) ve yapıştırın.
3. Sonra her zamanki gibi izleyin ve okuyun.

Bangumi, «Fushi'ye yerleşik: kapatabilirsiniz ama kaldıramazsınız» olarak görünür. AniList ve MangaBaka ise «Fushi ile birlikte gelir: kapatabilir veya kaldırabilirsiniz» olarak görünür; istemiyorsanız «Kaldır»ı, sonradan fikrinizi değiştirirseniz «Geri ekle»yi kullanın. Yüklendikten sonra ama oturum açmadan önce «Oturum açana kadar kullanılmıyor» yazar ve bu sürede hiçbir şey gönderilmez.

## Eserlerinizi site kayıtlarıyla eşleştirme

Fushi'nin bir şey göndermeden önce sitedeki hangi kaydın izlediğiniz animeye veya okuduğunuz kitaba karşılık geldiğini bilmesi gerekir.

- **Otomatik bağlantılar**: bir eser [kazındığında](/faq/scraping.tr) ve bir anime veritabanı kimliği olduğunda ya da başlığı yeterince açık olduğunda, Fushi onu siz izlerken veya okurken bağlar ve «İncele» ya da geri alabileceğiniz bir bildirim gösterir. Bu bildirim kapanana kadar hiçbir şey gönderilmez. Elle bağladığınızda bir arama sonucuna tıklamak onu bağlar ve yine geri alabildiğiniz sürece hiçbir şey gönderilmez.
- **Eşleşmeyen eserler Ayarlar → Medya takibi → «Takip sayfası»** altında «İlgi bekleyenler» bölümünde, her biri nedeniyle birlikte görünür («Eşleştirmek için kazınmış bilgi yok», «Birkaç olası eşleşme», «Son gönderim başarısız» vb.). Birini açıp başlığa, kimliğe veya bağlantıya göre arayın ve elle bağlayın.
- **Kitaplar ve manga**: kitap kartı menüsündeki «Takip et», bir cildin hangi kayda bağlı olduğunu ve hangi cilt numarası sayıldığını gösterir veya değiştirir. Bir manga serisi sayfası tüm seri için bağlantıyı tutar; böylece sonradan eklediğiniz ciltler de sayılır.
- **Birden çok sezonlu koleksiyonlar**: takip siteleri her sezonu ayrı bir kayıt olarak listeler; bu yüzden önce koleksiyonu sayfasında sezonlara bölün ve her sezonu bağlayın.

Bir eseri dışarıda bırakmak için «Takip etme» (veya «Seriyi takip etme») seçeneğini kullanın. Eser «Yok sayılanlar»a taşınır ve bir daha asla otomatik olarak gönderilmez veya bağlanmaz.

Takip sayfasında dört sekme vardır: **İlgi bekleyenler**, **Bağlı**, **Etkinlik** (gönderilen son 500 güncelleme, en yenisi başta) ve **Yok sayılanlar**. Başarısız güncellemeler kuyrukta kalır ve bağlantı geri geldiğinde ya da yeniden oturum açtığınızda tekrar gönderilir. «Şimdi eşitle»ye de basabilirsiniz.

## Gizlilik: veriler nereye gider

- **Yalnızca oturum açtığınız sitelere**: cihazınız istekleri doğrudan Bangumi / AniList / MangaBaka API'lerine gönderir ve hiçbir şey bir Fushi sunucusundan geçmez (Fushi'nin kendi sunucusu yoktur). AniList ve MangaBaka eklentileri cihazınızda bir korumalı alanda çalışır ve yalnızca bildirdikleri site alan adlarına erişebilir; bunlar yüklenirken listelenir.
- **Oturum bilgileri cihazınızda kalır**, şifreli saklanır ve eklentiyi kaldırdığınızda ya da oturumu kapattığınızda silinir.
- **Yalnızca ilerleme ve durum gönderilir**: hangi kayıt, hangi bölüme / kısma / cilde ulaştığınız ve liste durumu. Notlarınız, sözcük aramalarınız ve kartlarınız asla gönderilmez.
- **Gizli eserler asla yüklenmez**: eserin veya koleksiyonun «Gizlilik» ayarında **Gizli** olarak belirlediğiniz eserlerin ilerlemesi bu sitelere gönderilmez ve bu eserler eşleştirme aramasında kullanılmaz.
- **İstediğiniz an durdurun**: «Medya takibi» modülü kapalıyken hiçbir şey kaydedilmez veya gönderilmez. Bağlantılarınız, kuyruktaki güncellemeler ve oturum bilgileriniz korunur; yani yeniden açtığınızda kaldığınız yerden devam eder. Bir eserin bağlantısını kaldırdığınızda veya bir eklentiyi sildiğinizde **zaten gönderilmiş ilerleme sitede kalır**; kaldırmak istiyorsanız orada kendiniz silin.

Fushi'nin cihazınızda başka neler sakladığı ve bunlardan herhangi birinin yüklenip yüklenmediği için [verilerim nerede saklanıyor?](/faq/data.tr) sayfasına bakın.

## Platform farkları

- **Windows, macOS, Linux, Android**: üç site de çalışır ve «Dosyadan yükle» diğer siteler için üçüncü taraf takip eklentileri ekler (eklentileri yalnızca güvendiğiniz kişilerden yükleyin).
- **iOS**: App Store kuralları eklenti çalıştırmaya izin vermez, bu yüzden orada yalnızca yerleşik Bangumi kullanılabilir (erişim belirtecini girin ve «Bağlan ve doğrula»ya basın). iOS'ta AniList, MangaBaka ve eklenti kurulumu yoktur; nedenini [iOS sınırlamaları](/faq/ios-limits.tr) sayfasında görebilirsiniz.
