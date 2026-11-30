---
title: "Fushi ile şarkılardan Japonca öğrenebilir miyim? Müzik kütüphanesi, şarkı sözü arama ve animasyonlu şarkı sözleri nasıl çalışır?"
description: "Evet. Fushi'nin Müzik modülü şarkı sözlerini merkez alan bir oynatıcıdır. Yerel müzik klasörleri ekleyebilir, bir Jellyfin / Emby / OpenSubsonic sunucusuna bağlanabilir veya başka bir cihazınızdaki kütüphaneyi Fushi Interconnect üzerinden oynatabilirsiniz. Şarkı sözü sayfasında kelimelere dokunup arayabilir, bir satırı döngüye alabilir ve şarkının o satırını taşıyan kartlar oluşturabilirsiniz. Sözü olmayan şarkılara cihaz üzerinde konuşma tanımayla Japonca altyazı üretilebilir. 3.4 sürümü 18 tam ekran animasyonlu şarkı sözü stili, MV parçaları, çalma sırası, ses efektleri (EQ ve daha fazlası) ve .m3u çalma listesi içe / dışa aktarma ekler. Windows, macOS, Linux, Android ve iOS'ta kullanılabilir."
category: "Öğrenme yöntemi"
order: 405
date: 2026-11-30
lang: tr
---

Evet. Şarkı sözleri kısa ve tekrarlıdır, aynı şarkıları defalarca dinlersiniz; bu da konuşma dilindeki kelimeleri ve dil hissini edinmek için iyidir. Fushi'nin alt çubuğunda bir **Müzik** modülü vardır. Onu sıradan bir oynatıcıdan ayıran şey **şarkı sözlerinin etrafında kurulmuş** olmasıdır: sözlerdeki her kelime aranabilir, aradığınız bir satır şarkı klibiyle birlikte karta dönüşebilir (Fushi tekrarında veya Anki'de) ve dinleme süresi ile şarkı sözü karakterleri çalışma istatistiklerinize sayılır.

Müzik modülü Windows, macOS, Linux, Android ve iOS'ta kullanılabilir. Alt çubuğunuzda yoksa **Ayarlar → Gezinme ve ana sayfa → Özellik modülleri** altından "Müzik"i açın.

## Müzik nereden gelir

- **Yerel dosyalar**: Müzik sayfasında "Müzik klasörü ekle"yi kullanın, Fushi tüm klasörü kütüphaneye tarar. FLAC, ALAC ve APE gibi kayıpsız biçimler çalışır, CUE + tek dosya rip'leri de çalışır. Ses dosyasının yanındaki söz dosyaları ve gömülü sözler otomatik alınır.
- **Medya sunucuları**: Müzik sayfasındaki "Müzik kaynakları" altında "Kaynak ekle" → "Jellyfin / Emby / OpenSubsonic sunucusu"nu seçin. 3.4'ten beri sunucu kütüphanelerinde albümler, favoriler, sunucudaki sözler ve **çevrimdışı indirmeler** (cihaza indirip bağlantısız dinleme) vardır. Bir anime sunucusunu kurmak için [Jellyfin animesini Fushi'de oynatma](/faq/jellyfin-setup.tr) yazısına bakın.
- **Diğer cihazınızdaki kütüphane**: telefonunuz ve bilgisayarınız [Fushi Interconnect](/faq/interconnect.tr) ile eşleştirildiğinde, telefonun Müzik modülüne otomatik olarak "Fushi cihazı (interconnect)" adlı bir kaynak eklenir. Bilgisayarın kütüphanesini doğrudan oynatır, sözlerini, MV'lerini ve çalma listelerini getirir ve parçaları telefona indirebilir.

## Şarkı sözü sayfası: arama, döngü, kart oluşturma

Bir şey çalarken, oynatıcı / şarkı sözü sayfasını açmak için şu an çalıyor çubuğuna dokunun:

- Şarkı sözlerindeki bir **kelimeye dokunun**; kitaplarda ve animelerde kullandığınız aynı arama penceresi açılır. Arama yaparken müziği durdurmak için "Kelime ararken duraklat"ı açın.
- Anlamadığınızda **Bu satırı döngüye al**'ı kullanın, döngüyü uzatmak için "Sonraki satırı döngüye ekle"yi kullanın.
- Penceredeki artı ile **kart oluşturun**. Kartın cümlesi aramayı yaptığınız söz satırıdır, ses şarkıdaki o satırın klibidir (her iki yanda küçük bir pay ile), resim ise albüm kapağıdır.
- **Çeviriyi göster / Latin harfli okunuşu göster / Furigana göster** yalnızca söz kaynağı bunları içeriyorsa çalışır. Furigana her zaman söz kaynağından gelir; Fushi onu asla üretmez.
- **Şarkı sözlerinde ara**, geçerli şarkının sözlerinde bir kelime bulur; bir sonuca dokunmak o satıra atlar.
- **Söz kaynağı**: yerel söz yoksa Fushi, "Çevrimiçi şarkı sözleri (LRCLIB)" içinde başlık, sanatçı, albüm ve süreyle tam eşleşme arar. Bu başarısız olursa (bir cover ya da aslında video başlığı olan bir başlık), "Şarkı sözü kaynağını seç"i açın ve şarkının gerçek adıyla arayın. Zamanlama kaymışsa "Şarkı sözleri daha erken / Şarkı sözleri daha geç" ile düzeltin.

**Ayarlar → Genel → Çalışma zamanlayıcısı** altında "Dinlemeyi çalışma süresi olarak say" açıkken, dinleme süresi ve şarkı sözü karakterleri (her satır bir kez sayılır) [çalışma istatistiklerinize](/faq/stats.tr) girer. Kapalıyken yalnızca şarkı sözü sayfasında bir kelime aradığınız, kart oluşturduğunuz veya bir satırı döngüye aldığınız bölümler sayılır.

## Söz yok mu? Cihazda üretin

Anime şarkılarının, drama CD'lerinin ve ASMR'nin sözü çoğu zaman hiçbir yerde yoktur. Fushi'ye **Japonca altyazıyı cihaz üzerinde yazıya döktürebilirsiniz**; bunu birkaç yerden yapabilirsiniz: şarkı sözü sayfası (şarkının sözü yoksa bir düğme vardır, kaynak menüsünde de bulunur), parça ayrıntıları, bir albümün "Bu albüm için altyazı oluştur"u veya bir müzik kaynağının "Bu kaynak için altyazı oluştur"u. Sonuç "Oluşturulan altyazılar (cihaz üzerinde ASR)" kaynağı olur ve onunla çevrimiçi sözler arasında istediğiniz zaman geçiş yapabilirsiniz. [Video altyazısı üretimi](/faq/asr-subtitles.tr) ve sesli kitap yazıya dökme ile aynı modelleri kullanır ve hiçbir şey yüklenmez. Jellyfin / Subsonic sunucularındaki şarkılar da yazıya dökülebilir.

Elinizde yalnızca **zamanlaması olmayan düz sözler** varsa "Şarkı sözlerini sese otomatik senkronize et"i kullanın. Fushi vokali ayırır, yazıya döker, düz sözleri satır satır zamanlar ve sonucu yerel bir LRC olarak kaydeder.

## Tam ekran animasyonlu şarkı sözleri (3.4'te yeni)

Şarkı sözü sayfası araç çubuğundaki "**Animasyonlu şarkı sözleri**"ne basarak **18 stil** içeren tam ekran animasyonlu şarkı sözlerine geçin: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet ve daha fazlası. Seçiciden birini seçin veya "Her şarkı için rastgele stil"i açın. Animasyon şarkının vuruşlarını, davulunu ve vokalini izler. Bu analiz cihazınızda çalışır: analiz modelleri yoksa hafif bir analiz kullanır, **Ayarlar → Müzik** altından modelleri indirince daha isabetli olur. "Animasyon yoğunluğu" Sakin'den Normal'e ve Kaotik'e kadar uzanır ve bir "Yapay zeka teması" her şarkı için renkler üretebilir (önce Ayarlar → Yapay zeka altında bu özelliğe bir yapay zeka sağlayıcısı atayın).

Bilmeniz gereken iki şey:

- Animasyonlu şarkı sözleri **zaman senkronlu sözler gerektirir**. Düz sözler bunları açmaz.
- Tam ekran animasyon **yalnızca izlemek içindir**, bu yüzden orada kelime aranamaz. Dokunmak, Esc veya geri tuşu normal şarkı sözü sayfasına döndürür; arama orada yapılır.

## MV parçaları

3.4'ten beri müzik klasörlerindeki video dosyaları kütüphaneye **MV parçaları** olarak katılır (listelerde "MV" ile işaretlenir), bu yüzden müzik videosu olmayan videoları önce bu klasörlerden çıkarın. Parça ayrıntılarındaki "Müzik videosu" altında "Yerel MV bul"abilir, elle "Bağla"yabilir ve "MV'yi oynat"abilirsiniz. "Şarkı sözlerinin arkasında MV'yi göster" açıkken şarkı sözü sayfası ve animasyonlu şarkı sözleri, şarkının MV'sini kütüphane sesiyle hizalı şekilde sessiz olarak arka planda oynatır.

Video kütüphanesinde yerel videolarda "Dinle (yalnızca ses)"i de kullanabilirsiniz. Müzik oynatıcıda arka planda ses olarak çalarlar ve Müzik kütüphanesine MV olarak katılırlar. Bir dinleme listesi tutmak için bunları bir çalma listesine ekleyin.

## Çalma sırası, ses efektleri, çalma listeleri

- **Çalma sırası**: şu an çalıyor çubuğundan veya şarkı sözü sayfasından açarak sıradaki parçaları yeniden düzenleyebilirsiniz.
- **Ses efektleri**: ekolayzer (EQ), bas / tiz, kanal dengesi, stereo genişliği, mono ve kırpılma önleyici limitör. Her şey sıfırdayken veya "Ses efektlerini etkinleştir" kapalıyken hiçbir filtre eklenmez ve çalma bit-perfect kalır.
- **Çalma listeleri**: "Yeni çalma listesi"ni kullanın. "Çalma listesi dosyasını içe aktar" .m3u / .m3u8 kabul eder, ".m3u8 olarak dışa aktar" ise bir çalma listesini diğer oynatıcılara taşır.

## Sesli kitaptaki "Şarkı Sözü Modu" ile aynı şey değildir

Rafınızdaki sesli kitapların "**Şarkı Sözü Modu**" adlı bir okuma modu vardır (3.4'ten beri kendi okuma modu). Metni cümle cümle dizer, geçerli cümleyi ortada tutar ve anlatımla birlikte kayar; orada da kelimelere dokunup arama yapabilirsiniz. Bu mod [sesli kitaplara](/faq/audiobook.tr) aittir ve Müzik modülünün şarkı sözü sayfasından ayrıdır.

## Platform farkları

- Oynatma, şarkı sözleri, arama, kart oluşturma, animasyonlu şarkı sözleri, medya sunucuları ve interconnect paylaşımı beş platformun hepsinde kullanılabilir.
- **Çevrimiçi müzik kaynağı eklentileri** (.fushiplug dosyalarından kurulan üçüncü taraf kaynaklar) iOS'ta kullanılamaz. Nedeni için [iOS sınırlamalarına](/faq/ios-limits.tr) bakın.
- Söz üretmek cihaz üzerinde konuşma tanıma gerektirir ve düğmeleri yalnızca bunu destekleyen cihazlarda görünür.
