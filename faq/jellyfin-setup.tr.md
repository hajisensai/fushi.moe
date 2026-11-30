---
title: "Fushi'de bir Jellyfin / Emby / Plex sunucusundaki animeleri nasıl oynatırım?"
description: "Ayarlar → Çevrimiçi hizmetler → Jellyfin · Emby (veya Plex): sunucu adresini girin ve oturum açın. Ardından video kitaplığındaki «Medya sunucuları» bölümünde sunucunun kendi klasörlerine göz atın; videolar doğrudan akıtılır, altyazı parçaları sözcük arama ve kart oluşturma için dokunulabilir kalır, izleme ilerlemesi de sunucuyla iki yönlü eşitlenir. Windows, macOS, Linux, Android ve iOS'ta çalışır."
category: "Video"
order: 82
date: 2026-11-30
lang: tr
---

Evde Jellyfin, Emby veya Plex çalıştırıyorsanız animeleri Fushi'ye yeniden kopyalamanıza gerek yok: bir kez oturum açın, sunucudaki videolar doğrudan Fushi içinde oynasın; sözcüklere dokunun, kartları her zamanki gibi oluşturun. Jellyfin ve Emby aynı API'yi paylaşır, bu yüzden aşağıdaki adımlar ikisi için de geçerlidir; Plex en sonda. (Bunların ne olduğunu bilmiyor musunuz? [Jellyfin, Emby ve Plex nedir?](/faq/media-servers.tr) ile başlayın.)

## Başlamadan önce

- Sunucu kurulu, kitaplıklarını taramış ve animelerinizi sunucunun kendi web arayüzünde veya uygulamasında görebiliyorsunuz.
- Sunucu adresini biliyorsunuz: yerel ağda genellikle `http://192.168.x.x:8096` (Jellyfin ve Emby varsayılan olarak 8096 numaralı bağlantı noktasını kullanır; HTTPS açık Jellyfin 8920 kullanır; ters proxy arkasında kendi alan adınızdır). Telefonlarda IP adresini kullanın; Android ve iOS `.local` adlarını veya Windows bilgisayar adlarını çözemez.
- Sunucuda bir hesap (kullanıcı adı + parola). Emby Connect ile oturum açan Emby kullanıcılarının, sunucuda o kullanıcı için yerel bir parola belirlenmiş olması gerekir.

## Adım 1: oturum açın

**Ayarlar → Çevrimiçi hizmetler → Jellyfin · Emby**

1. **Sunucu ekle**'ye dokunun ve yukarıdaki adresi **Sunucu URL'si** olarak girin. CJK giriş yöntemiyle yazıyorsanız tam genişlikli iki nokta ve noktalara dikkat edin.
2. Kullanıcı adı ve parolayı girip **Giriş yap**'a basın. Başarılı olursa sunucu «Oturum açılmış sunucular» altında görünür. Birden çok sunucuda oturum açabilirsiniz.

Oturum açma belirteci cihazda saklanır; **Çıkış yap** onu, o sunucunun önbelleğiyle birlikte siler.

Bir sunucunun birden çok adresi varsa (yerel ağ, genel, ters proxy), bunları sunucunun **Rotalar** bölümünde «Rota ekle» ile ekleyin ve istediğiniz zaman geçiş yapın; oturum açma her rotada geçerlidir.

## Adım 2: «Medya sunucuları» bölümünde gezinin

Video kitaplığının en üstünde bir **Medya sunucuları** bölümü vardır: sunucu → kitaplık → dizi → sezon → bölüm; sunucunun kendi klasör ağacında gezinirsiniz, ayrıca «Bu sunucuda ara» da vardır. Bir bölüme dokunun:

- **Doğrudan akış**: dönüştürme yok; sunucu özgün dosyayı akıtır, Fushi'nin kendi oynatıcısı çözer; bu yüzden HEVC / 10 bit / mkv sorun olmaz.
- **Altyazılar**: sunucunun o video için sahip olduğu metin altyazıları (harici `.srt` / `.ass` veya mkv içindeki metin parçaları) otomatik alınır ve harici altyazı olarak yüklenir — **dokunulabilir ve kart oluşturmaya uygundur**. PGS gibi grafik parçalarda metin bulunmaz ve OCR gerekir; bkz. [harici, gömülü ve videoya işlenmiş altyazılar](/faq/subtitle-types.tr). Sunucuda Japonca altyazı yok mu? Yerel bir videoda olduğu gibi elle içe aktarın veya Jimaku'nun eşleştirmesine izin verin.
- **İki yönlü ilerleme eşitleme**: sunucu nerede kaldığınızı kaydeder (Jellyfin web istemcisi gibi 10 saniyede bir) ve Fushi sunucunun devam noktasını okur — Jellyfin telefon uygulamasında yarıda bırakırsanız Fushi oradan devam eder, tersi de geçerlidir.
- **Bu cihaza indir**: çevrimdışı izlemek veya klip dışa aktarmak için dosyanın tamamını kart menüsünden indirin; klip dışa aktarma yalnızca yerel dosyalarda çalışır.
- Akıştan kart oluşturmak daha yavaştır; «Ayarlar → Kart Oluşturma → Çevrimiçi video kart oluşturma» ile arka planda veya izledikten sonra kart oluşturabilirsiniz; bkz. [akış makalesi](/faq/anime-online.tr).

## Yerel videolarla karıştırma

Varsayılan olarak medya sunucusu öğeleri yalnızca «Medya sunucuları» bölümünde durur. Ana sayfa, seri ve tüm videolar görünümlerinde yerel videoların yanında görünmelerini istiyorsanız sunucunun ayarlarında **Video kitaplığında göster**'i açın, sonra gerekirse iki seçeneği ayarlayın:

- **Listelenecek kitaplıklar**: hiçbiri işaretli değilse = tüm video kitaplıkları. Büyük bir sunucuda (on binlerce öğe veya genel bir sunucu) **yalnızca gerçekten izlediğiniz bir iki kitaplığı işaretleyin** — karıştırmak sunucunun listesini sayfa sayfa almak demektir; tüm sunucuyu listelemek yavaştır ve sunucuya kötüye kullanım gibi görünebilir.
- **Video'ya girerken öğeleri otomatik listele**: çok büyük sunucularda kapatın ve yalnızca video kitaplığında **aşağı çekerek yenilediğinizde** listeleyin.

## Plex

**Ayarlar → Çevrimiçi hizmetler → Plex**: **Plex ile oturum aç** (Fushi'yi tarayıcıda yetkilendirin; hesaptaki erişilebilir sunucular otomatik eklenir) veya sunucu adresi ve bir X-Plex-Token ile **Elle bağlan**. Ardından aynı «Medya sunucuları» bölümünde gezinin; oynatma, Plex dönüştürmesi olmadan özgün dosyayı doğrudan akıtır. İzleme ilerlemesi de Plex sunucusuyla eşitlenir: konumunuz izlerken kaydedilir ve %90'ı geçen bölüm izlenmiş olarak işaretlenir.

## Müzik de

Bu makale videoyla ilgilidir. Sunucunuzdaki müzik kitaplıkları Fushi'nin müzik modülünde de çalınabilir: burada oturum açtığınız Jellyfin / Emby sunucuları müzik sunucusu ayarlarında otomatik listelenir ve bir anahtar albümlerini kitaplığınıza ekler; Navidrome gibi OpenSubsonic sunucuları orada ayrıca eklenir. 3.4.0'dan beri albümler, çevrimdışı indirmeler, favoriler ve sunucu şarkı sözleri desteklenir; bkz. [müzik](/faq/music.tr).

## Sık karşılaşılan durumlar

- **Oturum açma başarısız**: önce aynı adresi telefon / masaüstü tarayıcısında açıp yüklendiğinden emin olun; bağlantı noktasını ekleyin; HTTPS'li ters proxy arkasında `https://` kullanın; Jellyfin / Emby için kullanıcı adı ve parola sunucu hesabınındır, Emby Connect gibi bir bulut hesabının değil.
- **Liste boş**: kitaplık bir video türü değil (Jellyfin'de kitaplık türü Filmler / Diziler / Karma içerik olmalı); karma modda «otomatik listele» de kapalı olabilir — aşağı çekerek yenileyin.
- **Karma mod sunucunun yalnızca bir kısmını listeliyor**: yüz binlerce öğeli sunucular sayfalama devre kesicisini tetikler ve Fushi listenin eksik olduğunu bildirir; daha az kitaplık işaretleyin veya «Medya sunucuları» bölümünde gezinin.
- **Sunucu uygulamayı reddediyor**: bazı sunucular yalnızca belirli istemcilere izin verir; sunucunun yöneticisine sorun.
- **Hiç sunucu çalıştırmak istemiyorsunuz**: bilgisayarınızdaki Fushi kendisi sunucu olabilir; bkz. [Fushi Bağlantısı](/faq/interconnect.tr).
