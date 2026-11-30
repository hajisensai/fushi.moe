---
title: "Telefonumu ve bilgisayarımı Fushi Interconnect ile nasıl bağlarım ve bilgisayarımın kitaplığını telefonda nasıl kullanırım?"
description: "Bilgisayarda \"Ana makine hizmeti\"ni açın, telefonda \"Eşleştirme ve cihazlar\" altında bulunan bilgisayara dokunun (ya da bilgisayarın eşleştirme QR kodunu tarayın), bilgisayarda İzin ver'e tıklayın — eşleşti ve evden uzaktayken de çalışmaya devam eder. Telefon artık bilgisayardaki animeleri, kitapları ve mangayı akış olarak izleyebilir, kelimeleri bilgisayarın sözlükleri ve telaffuz kitaplığıyla arayabilir, kartları bilgisayardaki Fushi tekrarına (veya Anki'ye) gönderebilir; ilerleme de iki yönlü eşitlenir."
category: "Kurulum ve ayarlar"
order: 55
date: 2026-11-30
lang: tr
---

Fushi Interconnect, **kendi cihazlarınız arasında doğrudan bir bağlantıdır** (evde yerel ağ üzerinden; dışarıdayken de ulaşabilir): bir cihaz **ana makine** olarak (kitaplığını paylaşır) çalışır, diğerleri ona **istemci** olarak bağlanır. En yaygın kurulum, bilgisayarın ana makine olmasıdır — anime, kitaplar, manga, 9,5 GB'lık sözlük paketi ve tekrar kitaplığı hep orada durur — telefon ise istemcidir: yatakta izleyin, yolda kelime arayın, kartlar bilgisayardaki Fushi tekrarına (Anki kullanıyorsanız bilgisayardaki Anki'ye) düşer, ilerleme ve istatistikler birlikte hareket eder.

Bir cihaz aynı anda ya ana makine ya istemci olabilir, ikisi birden olamaz. Interconnect ve bulut yedeği (Google Drive / WebDAV…) ayrı kanallardır ve aynı anda çalışabilir.

## Başlamadan önce

- İlk eşleştirme için telefon ve bilgisayarın **aynı Wi-Fi / yerel ağda** olması idealdir (ağlar arası eşleştirme de mümkündür, aşağıdaki "Aynı yerel ağda değilseniz" bölümüne bakın).
- İkisinde de Fushi aynı ana sürümde olmalı; eski sürüm "Karşı cihaz çok eski" uyarısı alır.
- Ana makine genellikle açık kalan bir bilgisayardır (Windows / macOS / Linux) ya da bir [Fushi sunucusu](/faq/server.tr); telefonlar ve tabletler (Android / iOS) istemci olarak bağlanır.

## Adım 1: Bilgisayarda ana makine hizmetini açın

Bilgisayarda: **Ayarlar → Fushi Interconnect**

1. **Bağlantıyı etkinleştir**'i açın.
2. **Ana makine hizmeti**'ni açın ve **Eşitleme sunucusunu etkinleştir**'i açın. Varsayılan bağlantı noktası **38765**'tir; ilk kez ana makine olan bir cihaz **Interconnect şifrelemesi (HTTPS/TLS)**'ni varsayılan olarak açar — açık bırakın; "ana makineye çıkar" ve "ana makine hizmeti yapılandırmasını eşitle" gibi özellikler buna ihtiyaç duyar.
3. Durum "Çalışıyor · bağlantı noktası 38765" yazınca işlem tamamdır. Windows ilk seferde bir güvenlik duvarı istemi gösterir — özel ağlarda izin verin.

Ana makine pasif taraftır: hiçbir zaman "eşitle"ye basması gerekmez; her şeyi istemciler yönlendirir.

## Adım 2: Telefonu eşleştirin

Telefonda: **Ayarlar → Fushi Interconnect → Bağlantıyı etkinleştir → Eşleştirme ve cihazlar**

- Altta bulunan **LAN cihazları** listesi, aynı ağda ana makine olarak çalışan bilgisayarları bulur — **ona dokunun**;
- bilgisayarda bir "Eşleştirme isteği" açılır, **İzin ver**'e tıklayın;
- telefon "Eşleşti, belirteç otomatik dolduruldu" gösterir. Bitti.

Bilgisayar artık telefonda "Eklenen eşler" altında, telefon da bilgisayarda "Eşleştirilmiş cihazlar" altında görünür. Eşleştirme tek seferliktir; bundan sonra otomatik bağlanırlar.

**QR kodu / bağlantı / NFC ile eşleştirme**: bilgisayarda ana makine hizmetinde **Eşleştirme QR kodunu göster**'e, telefonda **QR kodunu tara**'ya basın — bilgisayarda İzin ver'e tıklamadan ve adres yazmadan eşleşir (kod 5 dakika geçerlidir ve bir cihazı eşleştirir). Tarama yapamayan cihazlar "Eşleştirme bağlantısını kopyala" + "Eşleştirme bağlantısını yapıştır" yolunu kullanır. Zaten eşleşmiş bir Android telefon ayrıca **NFC etiketi yaz** yapabilir; diğer telefonlar etikete dokunarak eşleştirmeyi başlatır (ana makine yine de onaylamalıdır).

**Bilgisayar listede yok mu?** Genellikle yönlendiricide AP yalıtımı açıktır ya da bilgisayarın güvenlik duvarı mDNS'i engelliyordur. Bunun yerine eş adresini elle ekleyin: bilgisayarın yerel IP'sine bakın (Windows: `ipconfig`; macOS: Sistem Ayarları → Wi-Fi → Ayrıntılar) ve telefonda şunu girin

```
https://192.168.1.23:38765
```

Ana makinede TLS açıksa `https://`, değilse `http://` kullanın (yalın bir `IP:bağlantı noktası` http sayılır) — yanlış yaparsanız Fushi hangisini kullanmanız gerektiğini söyler.

### Aynı yerel ağda değilseniz (dışarıda, Tailscale, genel ağlar…)

Eşleştirildikten sonra telefon bilgisayarın tüm adreslerini otomatik öğrenir (LAN, IPv6, Tailscale gibi sanal bağdaştırıcılar ve girdiğiniz herhangi bir genel adres), her bağlantıda hepsini aynı anda dener ve çalışanı kullanır — elle geçiş gerekmez:

- bilgisayarın genel bir adresi ya da ters proxy alan adı varsa, bunu ana makine hizmetindeki **Genel / ters proxy adresleri** alanına girin; eşleşmiş cihazlar bunu alır;
- iki tarafın da genel IP'si yoksa **P2P tüneli üzerinden uzak bağlantılara izin ver**'i açın: doğrudan hiçbir yol çalışmadığında trafik bir P2P tüneli üzerinden gider (iroh'un röle ve keşif sunucuları kullanılır; röle üzerinden video daha yavaş olabilir; kendi barındırdığınız röleleri de girebilirsiniz).

Ağlar arası ilk eşleştirme için en kolay yol eşleştirme QR kodudur; telefonun ulaşabildiği bir adres de girebilirsiniz (örneğin ikisinde de [Tailscale](https://tailscale.com/) çalışıyorsa), bu da bir adım ekler — bir **PIN**: bilgisayar "İzin ver"e tıkladıktan sonra ekranında 6 haneli bir PIN kalır; bunu telefona yazın. PIN ağ üzerinden hiç gitmez; birinin cihazınızı taklit etmesini önlemek için vardır.

İlk bağlantıda telefon bilgisayarın sertifika parmak izini hatırlar; sertifika sonradan değişirse (bilgisayarda Fushi yeniden kurulduysa) "Sertifika değişti" uyarısı alırsınız — bunu kendiniz yeniden kurduğunuz için yaptıysanız "Kayıtlı parmak izini temizle ve yeniden güven"i seçin ve yeniden eşleştirin.

## Adım 3: Telefon artık neler yapabilir

Telefonda yapılandırılacak başka bir şey yok; her şey doğru yerlerde kendiliğinden belirir:

**Bilgisayardakini kullanın**

- Video, kitaplar ve manga kaynak listelerinde birer **Fushi Interconnect** kaynağı kazanır — bu, bilgisayarın kitaplığıdır: videolar akış olarak oynar, kitaplar açılır, manga (bilgisayarın zaten OCR'ladığı mokuro dahil) okunur.
- Çevrimdışı mı istiyorsunuz? **Bu cihaza indir**.
- Zayıf bağlantıda bilgisayarın interconnect ayarlarında **Eşler için videoyu dönüştür**'ü açın: telefon videoları oynatırken bilgisayar gerçek zamanlı olarak daha düşük bit hızına yeniden kodlar (ffmpeg gerekir, bilgisayarın işlemcisini kullanır).
- Eşitleme ayarlarındaki **Uzak girişleri göster** (varsayılan açık), bilgisayarda olup telefonda olmayan kitap ve videoları doğrudan rafta bulut rozetli yer tutucu kartlar olarak gösterir — akış için ya da indirmek için dokunun.

**Bilgisayarın sözlüklerini ve sesini kullanın**

- **Ara → Sözlük sunucuları**: eşleşmiş bilgisayarı seçin; telefonda yerelde bulunamayan kelimeler bilgisayarda aranır. Telefonda 9,5 GB'lık paket olmadan, bilgisayarda kurulu her sözlük kullanılabilir.
- **Ses kaynaklarını yönet → Fushi Interconnect**: kelime telaffuzları bilgisayarın yerel telaffuz kitaplığından gelir.

**Kartlar bilgisayara gider**

- Telefonda **Fushi Interconnect → Eşleştirilmiş cihaza devret** altındaki **Eşleştirilmiş cihaza çıkar**'ı açın (aynı anahtar kart oluşturma ayarlarında da vardır) ve "Şuraya kaydet" olarak bilgisayardaki [Fushi tekrarını](/faq/srs.tr) (Anki kullanıyorsanız bilgisayardaki Anki'yi) seçin: telefonda yaptığınız kartlar bilgisayardan geçer ve bilgisayarın deste ve alan ayarlarını kullanır. Telefonda AnkiDroid / AnkiMobile gerekmez; bilgisayar çevrimdışıysa kartlar telefonda sırada bekler.
- Manga OCR motoru da **eşleşmiş Fushi Interconnect sunucusuna** devredilebilir; böylece telefon hiç model indirmez.

**İşi bilgisayara yaptırın**

- Bir indirmenin "Şuraya indir" / "Cihazda indir" ayarını bilgisayara yöneltin; anime, kitaplar vb. orada iner; [yapay zekâ ile indirme](/faq/ai-download.tr) de bilgisayara devredilebilir.
- Bilgisayardaki galgame'ler oynamak ve kelime aramak için [bir Android telefona akıtılabilir](/faq/galgame.tr).

**İlerleme ve istatistikler otomatik eşitlenir**

- Okuma / izleme konumu, okuma ve izleme süresi, arama ve kart çıkarma sayıları, favori kelimeler ve cümleler **iki yönlü birleştirilir** (birleştirmeyi Fushi Interconnect sayfasındaki "Otomatik eşitleme" yapar; "Eşleştirilmiş cihazlarla paylaş" altındaki "İstatistikleri paylaş" ve "Favorileri paylaş" varsayılan olarak açıktır).
- 3.4.0'dan beri bölümlere ayrılmış manga (çevrimiçi kaynaklardan indirilen türden) ilerlemeyi bölüm bölüm eşitler, PDF kitaplar da okuma ilerlemesiyle birlikte eşitlenir; çevrimiçi kaynak öğeleri ve akışla açılan kitaplar da cihazlar arasında eşitlenir.
- Fushi tekrarını kullanıyorsanız tekrar ana sayfası eşleşmiş cihazlarınızın deste ağaçlarını gösterir; tekrar kitaplığı eşitlemeyle birlikte taşınır ve protokol 4 yükseltmesinden sonra eşitlemenin sürmesi için her cihazın ve sunucunun 3.4 olması gerekir — bkz. [Anki olmadan tekrar yapabilir miyim?](/faq/srs.tr).
- **Müzik kitaplığınız** da interconnect üzerinden diğer cihazlarınızla paylaşılabilir; böylece başka bir cihaz ana makinedeki şarkıları çalabilir.

**Telefondan bilgisayara**

- **Bağlantı eşine yükle**'nin dört anahtarı vardır — kitap / manga / sesli kitap / video dosyalarını yükle — **hepsi varsayılan olarak kapalıdır**: telefondan bilgisayara itilmesini istediklerinizi işaretleyin; aynı gruptaki sözlükler, yerel ses veritabanları ve yazı tipleri satırları elle yüklenir veya indirilir.
- **Interconnect'i yedek arka ucu olarak kullan**: bulut yedeği kanalını bir bulut sürücüsü yerine bilgisayara yöneltin.

## Bilgisayar da istemci olabilir

Roller sabit değildir: masaüstü ana makine, dizüstü istemci olabilir ve dizüstü, masaüstündeki animeyi akış olarak izler ve sözlüklerini aynı şekilde kullanır. Tek kural, bir cihazın aynı anda hem ana makine olup hem başka bir ana makineye bağlanamamasıdır — rol değiştirmeden önce ana makine hizmetini kapatın.

## Her zaman açık bir bilgisayarınız yok mu? Başsız sunucuyu kullanın

Bir NAS / ev sunucusu / VPS üzerinde [fushi_server](/faq/server.tr) çalıştırabilirsiniz: arayüzü olmayan, WebUI'lı bir Fushi ana makinesi; telefonlar ve bilgisayarlar ona istemci olarak bağlanır. Eşleştirme aynıdır (Ayarlar → Fushi Interconnect → Eşleştirme ve cihazlar → `<host>:38765`'i elle ekleyin; PIN, terminalinde ve WebUI'daki "Eşleştirme" sayfasında görünür) ve tüm ciltlik manga OCR'ını, altyazı yazıya dökmeyi, anime indirmelerini ve aboneliklerini, roman / manga / sesli kitap indirmelerini ve yapay zekâ ile indirmeyi devralabilir, ayrıca bir sesli kitap kitaplığına ev sahipliği yapabilir.

## Sık karşılaşılan durumlar

- **LAN cihazları sürekli "Cihaz bulunamadı" diyor**: aynı Wi-Fi'de olduğunuzu ve bilgisayarın ana makine hizmetinin gerçekten "Çalışıyor" gösterdiğini doğrulayın; AP yalıtımı / konuk ağları keşfi engeller — adresi elle girin.
- **Elle girilen adres bağlanmıyor**: 38765 numaralı bağlantı noktası bilgisayarın güvenlik duvarı tarafından engelleniyor mu; `https://` / `http://` ana makinenin TLS anahtarıyla uyuşuyor mu.
- **Ana makinenin TLS anahtarını değiştirdiniz**: eşleşmiş cihazların yeniden eşleşmesi gerekir (ana makine sayfası bunu söyler).
- **Uzak video yüklenmiyor**: eş çevrimiçi mi; uyuyan bir bilgisayar, durmuş bir ana makine demektir. Dışarıdayken bağlanamıyor musunuz? Ana makinede bir genel adres girilmiş ya da P2P tüneli açılmış mı kontrol edin.
- **Cihaz kaldırma**: ana makinede **Ana makine hizmeti → Eşleştirilmiş cihazlar → Kaldır**; istemcide "Eklenen eşler" altından silin.
- **"Yeniden eşleştir"**: eş listesindeki her cihazda bu düğme vardır; belirteç bozulursa tek dokunuşla eşleştirme yeniden çalışır.
