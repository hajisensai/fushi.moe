---
title: "Jellyfin, Emby ve Plex nedir, Fushi ile ilişkisi nedir?"
description: "Jellyfin, Emby ve Plex birer «medya sunucusu»dur: bir NAS'a veya sürekli açık bir bilgisayara kurulduklarında, sürücülerinizdeki videoları telefonların, TV'lerin ve diğer bilgisayarların akış olarak izleyebileceği, posterli bir kitaplığa dönüştürürler. Fushi üçü için de istemci olarak çalışır (altyazılar sözcük arama ve kart oluşturma için dokunulabilir kalır, ilerleme sunucuyla eşitlenir) ve ayrıca SFTP / WebDAV / AList, Kavita, Audiobookshelf ve OPDS'ye ya da ara bağlantı yoluyla başka bir Fushi'ye bağlanır."
category: "Altyazı ve video temelleri"
order: 250
date: 2026-11-30
lang: tr
---

## Medya sunucusu nedir

Yeterince anime biriktirdiğinizde bir sorunla karşılaşırsınız: dosyalar çalışma bilgisayarında (ya da bir NAS'ta) duruyor, ama siz oturma odasındaki TV'de, yataktaki telefonda, işteki dizüstünde izlemek istiyorsunuz; her seferinde dosyaları kopyalamadan.

**Medya sunucusu** bunu çözer: dosyaların bulunduğu makinede çalışan ve üç şey yapan bir programdır:

1. Video klasörlerinizi **tarar**, dizileri dosya adlarından tanır, posterleri, özetleri ve bölüm listelerini web'den [çeker](/faq/scraping.tr) ve hepsini bir kapak duvarı hâlinde düzenler;
2. Bunu **sunar**: diğer cihazlar ağ üzerinden bağlanır, duvara göz atar, bir diziye dokunur ve oynatılır; kopyalama yok, oynatılırken akış olarak gelir;
3. **İlerlemeyi cihaz başına hatırlar**: telefonda yarım kalan bölümü TV'de devam ettirirsiniz.

Sunucuyu çalıştıran makine **sunucu tarafı**dır; bağlanan cihazlar **istemcilerdir**: projenin kendi uygulamaları, bir web sayfası, bir TV kutusu ya da Fushi.

## Üç isim

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Fiyat | Tamamen ücretsiz, açık kaynak | Temel özellikler ücretsiz, premium özellikler için Emby Premiere gerekir | Temel özellikler ücretsiz, birçok özellik için Plex Pass gerekir |
| Hesaplar | Yalnızca yerel hesaplar, dışarıyla hiç iletişim kurmaz | Yerel hesaplar + isteğe bağlı Emby Connect | Plex hesabı gerekir, oturum açma Plex'in sunucularından geçer |
| İstemci kapsamı | Tüm büyük platformlar, çok sayıda üçüncü taraf istemci | Tüm büyük platformlar | En geniş kapsam, en iyi TV / set üstü cihaz desteği |
| Anime / fansub sürümleri | Eklentiler (AniDB / AniList) ve topluluk kazıyıcıları aracılığıyla | Anime eklentileri var | Fansub adlandırmasına uygun değil |
| Varsayılan bağlantı noktası | 8096 | 8096 | 32400 |

**Jellyfin**, 2018'de Emby'nin açık kaynak kodundan ayrıldı; ardından Emby kapalı kaynak oldu. API'leri bugün de büyük ölçüde uyumludur, bu yüzden birçok istemci (Fushi dâhil) ikisini de tek bir kod tabanıyla destekler. **Plex** ayrı bir çizgidir: daha ticari ve daha az uğraştırıcıdır, ancak hesaplar ve bazı özellikler Plex'in kendi hizmetlerine bağlıdır ve API farklıdır.

Japonca öğrenmek için anime izlerken genellikle en uygun seçenek **Jellyfin**'dir: ücretsiz, hesap gerektirmez, altyazı izlerini ve harici altyazıları iyi ele alır ve çok sayıda anime kazıma eklentisi vardır.

## Karşılaşacağınız terimler

- **NAS**: ağa bağlı depolama; özünde sürücülerle dolu, sürekli açık küçük bir bilgisayar (Synology, QNAP, kendi yaptığınız). Bir medya sunucusunun olağan yuvası.
- **Doğrudan oynatma ve kod dönüştürme**: istemci dosyanın kodunu çözebiliyorsa sunucu dosyayı olduğu gibi akıtır (doğrudan oynatma), neredeyse hiç işlemci yükü olmaz; çözemiyorsa (HEVC 10 bit desteklemeyen bir TV) sunucu dosyayı gerçek zamanlı olarak istemcinin anlayacağı bir biçime yeniden kodlar, bu da CPU / GPU'yu ağır yükler. Fushi libmpv kullanır, her şeyin kodunu çözer ve Jellyfin / Emby / Plex'ten normalde doğrudan oynatır.
- **Kazıyıcı / üst veri**: dizileri tanıyan ve posterleri getiren kısım; bkz. [kazıma nedir](/faq/scraping.tr).
- **SMB / WebDAV / SFTP**: medya sunucusu değil, **ağ üzerinden dosya paylaşımı** protokolleridir; poster duvarı ve ilerleme olmadan bir klasörü açarlar ama basittirler. Jellyfin gibi sunucular dosyalarını çoğu zaman kendileri bir SMB paylaşımından okur. Fushi'nin ağ kaynakları **SFTP, WebDAV ve AList / OpenList** destekler (video ve müzik yerinde akıtılır; kitaplar ve manga ayrıca FTP'yi de destekler, indirilip içe aktarılır). SMB paylaşımları doğrudan eklenemez.
- **OPDS**: kitaplar için eşdeğer standart. Calibre-Web, Komga ve Kavita gibi kütüphane sunucuları kataloglarını OPDS ile yayımlar, okuyucular bağlanıp indirir.
- **DLNA**: TV'lerin ve hoparlörlerin desteklediği, daha eski bir yerel ağ yayın protokolü; az özellikli, çoğunlukla uyumluluk için korunuyor.

## Fushi ile ilişkisi

Fushi bir medya sunucusu değildir; bir oynatıcı ve öğrenme aracıdır; çekirdeği **altyazıdaki sözcüklere dokunup arama yapmak ve kart oluşturmaktır**. Ama yukarıdakilerin hepsinden video alabilir:

- **Jellyfin / Emby / Plex**: Fushi içinde sunucunuzda oturum açın ve video kitaplığının «Medya sunucuları» bölümünden klasörlerine göz atın; videolar dokunulunca akıtılır, altyazı izleri dokunulabilir kalır ve izleme ilerlemesi sunucuyla iki yönlü eşitlenir. Kurulum: [Fushi'de Jellyfin / Emby / Plex sunucusundan anime nasıl oynatırım?](/faq/jellyfin-setup.tr) Sunucudaki müzik kitaplıkları Fushi'nin müzik modülünde de çalınabilir, bkz. [müzik](/faq/music.tr).
- **SFTP / WebDAV / AList**: video, müzik, kitap veya manga içe aktarma sayfasından bir ağ kaynağı ekleyin («Kaynak ekle › Ağ»); video ve müzik yerinde akıtılır, kitaplar ve manga indirilip içe aktarılır (FTP'yi de desteklerler).
- **AList / OpenList**: **Ayarlar → Çevrimiçi hizmetler → AList / OpenList siteleri** altından site ekleyerek dosyalarına «Keşfet» sayfasında göz atabilir ve indirebilirsiniz.
- **Kavita**: sunucunun manga ve kitaplarını çevrimiçi okumak, indirmek ve okuma ilerlemesini iki yönlü eşitlemek için **Ayarlar → Çevrimiçi hizmetler → Kavita sunucuları** altından ekleyin.
- **Audiobookshelf**: kendi sunucunuzda barındırılan bir sesli kitap sunucusu; **Ayarlar → Çevrimiçi hizmetler → Audiobookshelf sunucuları** altından eklenir; sesli kitaplarını ve podcast'lerini kitaplığın Audiobookshelf sekmesinde akıtın.
- **OPDS**: Calibre-Web, Komga, Kavita ve benzeri sunucuları **Ayarlar → Çevrimiçi hizmetler → OPDS katalogları** altından ekleyin, ardından «Keşfet» sayfasında kitaplara ve mangaya göz atıp indirin.
- **Fushi ara bağlantısı**: hiç sunucu gerekmez; bilgisayarınızdaki Fushi tek bir anahtarla «ana makine» olur, telefonunuzdaki Fushi ona bağlanarak bilgisayarın anime, kitap ve mangasını izler, sözlüklerini ve Anki'sini kullanır; ana makinenin oturum açtığı sunucular (Jellyfin, Plex, Kavita vb.) diğer cihazlarınızla da paylaşılabilir, böylece yeniden oturum açmanız gerekmez. Bkz. [Fushi ara bağlantısı](/faq/interconnect.tr).

Plex'te oturum açma diğer ikisinden farklıdır: tarayıcıda Plex hesabınızla yetki verin ya da sunucu adresini ve bir X-Plex-Token'ı elle girin; bkz. [kurulum makalesi](/faq/jellyfin-setup.tr).
