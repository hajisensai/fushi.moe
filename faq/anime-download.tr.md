---
title: "Fushi'de animeyi akış olarak mı izlemeli, indirmeli mi? Hangisini seçmeliyim ve Japonca altyazıyı nasıl alırım?"
description: "Akış: bir video kaynağı uzantısı kurun ve oynatın. İndirme: önce kendi BT sitenizi veya Torznab dizinleyicinizi ekleyin, ardından eseri Göz at → Keşfet bölümünde bulun, \"Kaynak ara\"ya dokunup bir sürüm seçin (ya da yapay zekadan indirmesini isteyin); indirirken oynatma, Jimaku Japonca altyazılarının otomatik eşleştirilmesi, yeni bölümlere abonelik. Sözcük arama ve kart oluşturma için indirmek daha iyidir. Windows, macOS, Linux ve Android'de kullanılabilir, iOS'ta kullanılamaz."
category: "İndirmeler"
order: 90
date: 2026-11-30
lang: tr
---

Fushi'de anime izlemenin iki yolu vardır ve her birinin kendi kullanım alanı vardır:

| | Akış (video kaynağı uzantıları) | İndirme |
|---|---|---|
| Nasıl | Bir Aniyomi video kaynağı uzantısı kurun ve oynatın | Eseri bulun → bir sürüm (BitTorrent) seçin → indirin → kitaplığa eklenir |
| Altyazı | Akışın getirdiği altyazı, mutlaka Japonca değil | [Jimaku](https://jimaku.cc) Japonca altyazıları, bölüm bölüm otomatik eşleştirilir |
| Kitaplık / çevrimdışı | Kitaplığa eklenebilir veya indirilebilir | Kitaplıkta, diziye göre gruplanmış, üst veriler otomatik alınmış |
| Yeni bölümler | Elle kontrol edilir | Abone olun: yeni bölümler kendiliğinden indirilir ve rafa konur |
| En uygun olduğu durum | Bir şeye hızlıca göz atmak | Ciddi daldırma + kart oluşturma |

Japonca öğreniyorsanız ve sözcüklere dokunup kart oluşturmak istiyorsanız **önce indirin**: ham video + Jimaku altyazısı, sözcük arama ve kart oluşturma için en akıcı birleşimdir. Akış, [Bir video kaynağı üzerinden anime nasıl izlerim?](/faq/anime-online.tr) yazısında anlatılıyor; geri kalanı indirme ile ilgilidir.

**Windows, macOS, Linux ve Android; iOS sürümünde App Store kuralları gereği arama ve indirme yoktur.**

## Önce bir kaynak ekleyin

Fushi **hiçbir BT sitesi içermez**, bu yüzden indirmeden önce nerede arayacağını ona söylersiniz: **Ayarlar → Çevrimiçi hizmetler → Kaynak dizinleyicileri**, ardından "BT siteleri" altında kullandığınız bir sitenin adresiyle "BT sitesi ekle"ye dokunun (Fushi siteyi eklerken nasıl aranacağını kendisi çözer; tanıyamadığı siteler için bir ayrıştırıcı kuralı yapıştırabilirsiniz) ya da "Torznab dizinleyicileri" altında Jackett / Prowlarr bağlayın. Eski bir sürümden yükselttiyseniz, önceki yerleşik kaynaklar otomatik olarak kendi BT sitelerinize dönüştürüldü. Ayrıntılar [BitTorrent yazısında](/faq/bittorrent.tr).

## Eseri bulma

Alt çubuk **Göz at → Keşfet** (video kitaplığındaki "Keşfet" sekmesi de aynı şekilde çalışır): film, dizi ve anime arayın ya da popüler seçkilerden, bu sezonun animelerinden veya yayın takviminden seçin. Bir eserin sayfasında:

- **Kaynak ara**: Fushi, eklediğiniz BT sitelerini ve Torznab dizinleyicilerini eserin özgün adı / takma adlarıyla arar (her BT sitesi anime, film, dizi vb. kapsayacak şekilde ayarlanabilir). Sonuçlar yayın grubu ve çözünürlüğe göre "sürümler" halinde gruplanır; ham liste için "Tüm sürümler"e geçin.
- **Abone ol**: yayını süren bir dizi için seçtiğiniz yayın grubu ve çözünürlükten yeni bölümleri takip edin.
- **Altyazı ara**: bu eser için altyazıyı ayrıca arayın.
- **⋯ → Yapay zekadan bir eser indirmesini iste**: tek cümleyle yapay zeka eseri bulur ve bir sürüm seçer — bkz. [Yapay zeka ile indirme nedir?](/faq/ai-download.tr).

Kitaplığınızdaki bir koleksiyonun eksik bölümlerini tamamlarken ya da "ilgili eserler"den indirmeye giderken **Anime indirme** penceresi açılır: eseri AniList'te seçin, "BT arama terimleri" özgün adla dolar; sonuçlar **Ham / İngilizce altyazılı / İngilizce dışı** ile süzülebilir (Japonca için ham seçin), **Yalnızca güvenilir** ile sınırlanabilir ve **Gönderenler / Yayınlanma / Boyut** ile sıralanabilir; sezon paketleri "Toplu" olarak işaretlenir.

Hiçbir şey çıkmazsa genellikle arama terimleri yüzündendir — bkz. [Bir anime bulamıyor musunuz?](/faq/search-tips.tr).

## İndirme

Bir sürüm seçip indirin; görev kuyruğa girer, ilerleme **Göz at → İndirmeler** altında görünür. libtorrent yerleşiktir, ayrı bir istemci gerekmez; ayrıca qBittorrent bağlayıp "İndirmeyi aktar" ile görevleri ona devredebilirsiniz.

- **İndirirken oynat**: bir görev başladığında rafa konabilir ve video kitaplığından oynatılabilir.
- Biten indirmeler otomatik eklenir, diziye / klasöre göre gruplanır ve üst verilerle eşleştirilir.
- Yükleme (paylaşma) varsayılan olarak kapalıdır; sürüye geri vermek için indirme ayarlarında "Yükleme / paylaşmayı etkinleştir"i açın.
- Magnet bağlantınız veya torrent dosyanız mı var? **Göz at → İndirmeler** sağ üstteki **Görev ekle**'ye dokunun — magnet bağlantısını yapıştırın veya "Torrent dosyası seç"; masaüstünde bir `.torrent` dosyasını pencereye de sürükleyebilirsiniz.
- [Fushi Bağlantısı](/faq/interconnect.tr) kuruluysa "Şuraya indir" bağlantı ana makinesini gösterebilir; böylece bilgisayarınız veya Fushi sunucunuz telefon adına indirir.

## Altyazılar

**Altyazıları dahil et**'i (veya "Altyazı gerekli"yi) seçin; Fushi dizinin Japonca altyazılarını Jimaku'da eşleştirir ve indirme bitince dosyaları bölümlerle eşler; video zaten gömülü bir altyazı izi taşıyorsa zamanlama da buna göre otomatik düzeltilir. Önce **Ayarlar → Çevrimiçi hizmetler → Altyazı kaynakları** altında bir Jimaku API anahtarına ihtiyacınız var (Jimaku web sitesinde ücretsiz). Eşleşmeyen bölümler elle tamamlanabilir.

Altyazılar yerindeyken oynatma sırasında sözcüklere dokunarak arayın, artıya dokunarak kart oluşturun; kart o satırın görüntüsünü ve sesini taşır.

## Abonelikler

Eserin sayfasından veya arama sonuçlarından **abone olun**: "Devam eden" yeni bölümleri düzenli olarak kontrol eder, bulunca kuyruğa alır, indirir ve rafa koyar; "Tek seferlik" yalnızca mevcut toplu paketi getirir. Bölüm bazında durum **Göz at → İndirmeler → Abonelikler** altındadır.

Zaten video dosyalarınız mı var? Aramanıza gerek yok — onları yerel bir klasörden veya WebDAV gibi uzak bir kaynaktan video kitaplığına aktarın.
