---
title: "Fushi'yi Android'e nasıl kurarım? Hangi APK mimarisini seçmeliyim?"
description: "Android'de, Android 8.0 veya üzerinde, neredeyse tüm telefonlara uyan Android (arm64) APK'sını indirin. Eski 32 bit cihazlar arm32'yi, emülatörler ve x86 tabletler x86_64'ü kullanır; hata ayıklama kanalında ise tek bir arm64 paketi vardır. Bundan sonra uygulama güncellemeleri kendisi denetler ve cihazınıza uygun paketi seçer; hemen anime izleyebilir, light novel okuyabilir, sözcük arayabilir, kart oluşturabilir ve bunları tekrar edebilirsiniz."
category: "Kurulum ve ayarlar"
order: 41.2
date: 2026-11-30
lang: tr
---

Android için Fushi hiçbir uygulama mağazasında yok; APK'yı [indirme sayfasından](/tr/download) indirip kurarsınız. Asgari gereksinim **Android 8.0 (API 26)**'dır; daha eski sistemler kuramaz (3.4.1 sürümü gereksinimi Android 7.0'dan yükseltti; Android 7.x cihazlar önceki sürümlerde kalır).

## Hangi APK'yı indirmeliyim?

İndirme sayfasında "Kararlı" altında üç Android satırı vardır. Bunlar yalnızca CPU mimarisi bakımından farklıdır:

| İndirme sayfasındaki satır | Dosya adı şununla biter | Kimler için |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | Çoğu telefon |
| Android (arm32) | `-armeabi-v7a.apk` | Eski 32 bit cihazlar |
| Android (x86_64) | `-x86_64.apk` | Emülatörler / x86 tabletler |

Emin değilseniz **arm64**'ü seçin: son birkaç yılın telefonları, tabletleri ve çoğu e-ink okuyucusu 64 bit ARM'dir. Yalnızca kurulmazsa (sistem cihazınızla uyumsuz olduğunu söylerse, paketi ayrıştıramazsa vb.) arm32'yi deneyin. Fushi'yi bilgisayardaki bir Android emülatöründe çalıştırıyorsanız x86_64'ü seçin.

"Hata Ayıklama"ya geçtiğinizde Android için **tek bir arm64 paketi** vardır (dosya adı `-debug.apk` ile biter), yani seçilecek bir şey yoktur; eski 32 bit cihazlar ve x86 emülatörler hata ayıklama sürümünü kuramaz, ilgili kararlı paketi kullanmalıdır. Kanallar arasındaki fark için bkz. [Kararlı, beta ve hata ayıklama sürümleri](/faq/channels.tr).

## Kurulum adımları

1. Telefonunuzun tarayıcısında [indirme sayfasını](/tr/download) açın ve doğru satırdaki "İndir"e tıklayın. Sayfa dosyayı paralel parçalar hâlinde indirir ve SHA-256'yı denetler; "SHA-256 doğrulandı" dosyanın eksiksiz olduğu anlamına gelir. Bağlantı yavaşsa yanındaki "GitHub doğrudan bağlantısı"nı kullanın; bkz. [İndirme yavaş veya açılmıyor](/faq/download.tr). Bilgisayarda indirip telefona da kopyalayabilirsiniz.
2. İndirilen APK'yı açın. Bir tarayıcıdan veya dosya yöneticisinden ilk kez uygulama kurarken sistem "bilinmeyen uygulamaları yükleme" izni ister; istemi izleyerek izni açın, geri dönüp Yükle'ye dokunun. İfadeler üreticiye göre değişir ve bazıları ek bir güvenlik taraması yapar; kuruluma devam etmeyi seçin.
3. Fushi'yi açın. İlk açılışta karşılama sihirbazı başlar: arayüz dilini ve temayı seçin, istediğiniz özellikleri işaretleyin, önerilen paketi indirin ve "Nasıl tekrar edersin"i seçin (varsayılan **Fushi tekrarı**'dır: ayrıca kurulacak bir şey yoktur ve oluşturduğunuz kartlar doğrudan tekrara girer; Anki'yi kullanmaya devam etmek için "Bunun yerine Anki kullan…"a dokunun ve AnkiDroid'i bağlayın). Bkz. [Karşılama sihirbazını yarıda kapattım. Nasıl yeniden açarım?](/faq/onboarding.tr)

Önerilen paket (Japonca sözlükler + Japonca / İngilizce telaffuz ses kütüphanesi) yaklaşık 9,5 GB'tır. Telefona indirmeden önce yeriniz olduğundan emin olun ve tercihen Wi-Fi'de olun. Başka bir dil öğreniyorsanız bunu atlayıp kendi sözlüklerinizi içe aktarabilirsiniz; bkz. [Yalnızca Japonca için mi?](/faq/languages.tr)

## Android'de güncellemeler nasıl çalışır?

Her seferinde indirme sayfasına dönmeniz gerekmez. Fushi yeni sürümleri kendisi denetler; **Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri** altında şunlar vardır:

- **Güncelleme Kanalı**: Kararlı / Beta / Hata Ayıklama.
- **Tercih edilen indirme kaynağı**: Otomatik (önerilir) / Cloudflare aynası / GitHub doğrudan; seçtiğiniz kullanılamıyorsa otomatik olarak diğerine geçilir.
- **Güncellemeleri kontrol et**: hemen denetler; "Değişiklik günlüğünü gör" her sürümde nelerin değiştiğini gösterir.
- **Güncellemeleri otomatik yükle**: açıkken yeni sürüm indirilir ve yükleyici otomatik başlatılır.

Uygulama içi güncellemeler **cihazınızın mimarisine uygun paketi seçer**: arm64 kuruluysa hep arm64 almaya devam edersiniz, yanlış paketi asla. Uygulama içinden ilk kez güncellerken sistem "Güncelleme yüklemeye izin ver" gösterir; Android, APK kuran her uygulamanın ayrıca yetkilendirilmesini ister. Sistem ayarlarında Fushi'nin uygulama kurmasına izin verin, geri dönüp "Yüklemeyi tekrar dene"ye dokunun.

## Tabletlerde ve e-ink okuyucularda çalışır mı?

Evet. Android tabletler aynı APK'yı kullanır; arayüz ekran genişliğine uyum sağlar, dolayısıyla yatay anime izleme de iki sütunlu okuma da çalışır. Klavye veya oyun kumandası bağlıyken çoğu sayfada ok tuşlarıyla gezinip onaylayabilirsiniz.

Android tabanlı e-ink okuyucularda (Boox, iReader vb.) light novel ve manga için **Ayarlar → Görünüm → Tema**'ya gidip "E-mürekkep modu"nu açın: animasyonsuz, çizgi biçiminde vurgulara sahip, salt siyah-beyaz bir temadır ve e-ink ekran yenilenirken hayalet görüntüyü azaltır. Sözcük arama ayarlarında ayrıca "Anında açılır pencere kaydırma" vardır; birlikte yenilemeleri epey azaltırlar. Bu cihazlar da çoğunlukla 64 bit ARM'dir, o yüzden arm64 paketini alın; birkaç eski model 32 bittir — kurulmazsa arm32'ye geçin.

## Sık sorulanlar ve tuzaklar

- **Kararlı ve hata ayıklama sürümü yan yana kurulamaz.** Bunlar aynı uygulamadır (aynı paket adı): hata ayıklamayı kurmak kararlıyı değiştirir ve verilerinizi korur, tersi de öyle.
- **Eski sürüme dönüş kurulmaz.** Android, daha düşük sürüm koduna sahip bir paketin daha yükseğinin üzerine kurulmasına izin vermez; bu yüzden daha yeni bir hata ayıklama sürümünden daha eski bir kararlı sürüme dönmek reddedilir. Tek yol **Ayarlar → Senkronizasyon ve Yedekleme**'den yedek dışa aktarmak, kaldırmak, eski sürümü kurmak ve yedeği içe aktarmaktır. Kanal değiştirmeden önce yedek dışa aktarmanız gerekmesinin nedeni tam olarak budur.
- **Kaldırmak verilerinizi siler.** Android'de Fushi'nin veritabanı (okuma ilerlemesi, çalışma kayıtları, ayarlar) ile içe aktardığınız sözlükler ve kitaplar uygulamanın kendi depolama alanında bulunur ve kaldırınca silinir; yalnızca telefon belleğinden doğrudan referans verdiğiniz orijinal dosyalar, örneğin videolar, yerinde kalır. Kaldırmadan önce her zaman yedek alın veya bulut yedeğini / [bağlantı yedeğini](/faq/interconnect.tr) kurun.
- **Kütüphane nerede durur**: varsayılan olarak uygulamanın dahili depolamasında, dosya yöneticilerinin ve temizleyici uygulamaların erişemeyeceği yerde (veritabanı hep dahiliydi). 3.4.0, yeni kurulumların kütüphanesini harici `Android/data/…/files/data` altına koydu; dosya yöneticileri, bilgisayarlar ve temizleyici uygulamalar bu klasörü yanlışlıkla silebilir; 3.4.1'den beri yeniden dahilidir ve kütüphanesi hâlâ harici olan kurulumlar ana sayfada bir kez onu dahili depolamaya geri taşımaları için uyarılır, ya da sonradan **Ayarlar → Depolama**'dan taşıyabilirsiniz. Dosyaları zaten kaybolmuş kitaplar için orijinal dosyaları yeniden içe aktarmak, 3.4.2'den beri onları yerinde geri getirir; ilerleme ve istatistikler bozulmaz.
- **Başka uygulamalardan açma**: bir dosya yöneticisinde, tarayıcıda veya sohbet uygulamasında Fushi ile "Birlikte aç" deyin ya da bir EPUB / PDF / TXT / CBZ'yi Fushi'ye "Paylaş" deyin; hemen içe aktarılıp açılır.
- **Hangi tekrar kullanılmalı**: varsayılan yerleşik Fushi tekrarıdır; bkz. [Anki olmadan tekrar edebilir miyim?](/faq/srs.tr) **Anki'yi kullanmaya devam etmek isterseniz**: Android'de bu AnkiDroid demektir. Önce AnkiDroid'i uygulama mağazanızdan kurun, ardından karşılamada "Bunun yerine Anki kullan…"a dokunun veya **Ayarlar → Kart Oluşturma** altında "Kart hedefi"ni Anki'ye çevirin ve bağlayın; bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)
- **Yalnızca masaüstüne özgü özellikler**: Galgame metin / ses yakalama yalnızca Windows'ta vardır; telefonda bilgisayarınızdaki oyunları [oyun akışı](/faq/game-streaming.tr) ile oynayabilirsiniz. Kütüphaneniz büyükse ve telefonda yeniden içe aktarmak istemiyorsanız bilgisayarı bir [Fushi Bağlantısı](/faq/interconnect.tr) ana makinesi yapın, telefondan göz atıp akış yapın.

Diğer platformlar için bkz. [Fushi'yi Windows'a nasıl kurarım?](/faq/windows-install.tr) ve [iOS sürümünü nasıl kurarım, neden bazı özellikler yok?](/faq/ios-limits.tr); tüm platformların karşılaştırması için bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr)
