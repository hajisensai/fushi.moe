---
title: "Fushi'de kelime sesini nasıl kurarım? Aramalarda nasıl dinlerim ve kartlara nasıl eklerim?"
description: "Kelime telaffuzu ses kaynaklarından gelir: önerilen paketteki yerel telaffuz kitaplığı (Japonca + İngilizce), Yomitan'ın Local Audio Server'ı ile aynı biçimdeki bir ses veritabanı, özel bir çevrimiçi bağlantı veya Fushi Interconnect üzerinden bilgisayarınızdaki kitaplık. Kurulumdan sonra dinlemek için arama penceresindeki hoparlöre dokunun; oluşturduğunuz kartlara (Fushi tekrarı veya Anki) kelime sesi otomatik olarak eklenir."
category: "Sözcük arama ve sözlükler"
order: 123
date: 2026-11-30
lang: tr
---

Arama penceresindeki her maddenin yanında bir **hoparlör** bulunur: kelimenin standart telaffuzunu duymak için ona dokunun. Japoncada bu çok önemlidir: bir kanji kelimenin okunuşu, ton (pitch), uzun ünlüler ve çift ünsüzler yalnızca kanadan yanlış çıkarılabilir, ama bir kez dinleyince hemen anlaşılır. Kart oluşturduğunuzda bu kayıt karta da eklenir; böylece Fushi tekrarında (veya Anki'de) çalışırken dinleyebilirsiniz.

Ancak hoparlör kendi başına ses çıkarmaz; sesi **ses kaynaklarınızda** arar. Bu sayfa hangi türlerin olduğunu, nasıl kurulacağını ve nasıl kullanılacağını anlatır.

Önce iki ayrı kavram: **kelime sesi**, sözlük düzeyinde "bu kelime nasıl söylenir" bilgisidir; kelime başına tek bir kısa kayıttır. **Cümle sesi** ise tükettiğiniz animenin veya sesli kitabın özgün repliğidir ve doğrudan medyadan kesilir. Bu sayfa yalnızca ilkiyle ilgilidir. Cümle sesi kurulum gerektirmez: Fushi onu, kart oluşturduğunuz anda çalan içerikten keser.

## Kolay yol: önerilen paketteki yerel kitaplık

Karşılama sihirbazında [önerilen paketi](/faq/pack.tr) kurduktan sonra Japoncayı ve İngilizceyi kapsayan bir **yerel telaffuz ses kitaplığınız** olur. Cihazınızda durduğu için aramalar ağa çıkmaz ve beklemez: hoparlöre dokunun, ses çalsın. Yalnızca Japonca veya İngilizce çalışıyorsanız paket yeterlidir.

Başka bir dil çalışıyorsanız ya da paketi (büyüktür) istemiyorsanız, her şeyi kendiniz kurmak için okumaya devam edin.

## Ses kaynağı türleri

Her şey **Ayarlar → Arama → Telaffuz ve geri bildirim → Ses kaynaklarını yönet** altındadır (karşılama sihirbazındaki "Telaffuz sesini ayarla" aynı iletişim kutusunu açar). Birden çok kaynak ekleyebilirsiniz; liste sırasıyla denenirler:

| Kaynak | Nedir | Neye uygun |
|---|---|---|
| **Yerel ses** | Bu cihazdaki bir ses veritabanı dosyası | Çevrimdışı, hızlı, sık arama |
| **Uzak ses** | Ses dosyası döndüren bir http(s) bağlantı şablonu | Var olan bir çevrimiçi telaffuz hizmeti |
| **Fushi Interconnect** | Eşleştirilmiş başka bir cihazdaki (genellikle bilgisayarınız) telaffuz kitaplığı | Büyük dosya istemediğiniz telefonlar |

### Yerel ses veritabanı

"**Yerel Ses Veritabanı Ekle**"ye dokunun ve bir ses veritabanı dosyası seçin. Biçim, Yomitan'ın Local Audio Server'ının kullandığıyla **aynıdır**: bu veriyi Yomitan için zaten indirdiyseniz (NHK, sözlükler, jpod, forvo ve diğerlerinin kayıtları), veritabanı dosyasını (`entries.db`; Android sürümünde genellikle `android.db`) seçmeniz yeterlidir, dönüştürme gerekmez.

Seçicide "**Orijinal dosyaya başvur (kopyalama)**" seçeneği vardır: veritabanı olduğu yerde kalır ve özgün yolundan okunur; dosya taşınır veya silinirse kaynak bozulur. Bu veritabanları genellikle birkaç GB olur, bu yüzden başvuru yöntemi ikinci bir kopyadan kurtarır. Android'de sistem Fushi'ye yalnızca geçici bir kopya veriyorsa (gerçek yol yok), seçilen dosyanın geçici bir kopya olduğunu ve onun yerine kalıcı bir kopyanın içe aktarıldığını belirten bir ileti görürsünüz; bu durumda tek seçenek kopyalamaktır.

Bir veritabanı genellikle birkaç kayıt kaynağı içerir (farklı sözlükler, farklı seslendirenler). Ekledikten sonra o kaynakta "**Kaynakları düzenle**"yi kullanarak hangi alt kaynakların kullanılacağını işaretleyin ve "**Kaynak önceliği**"ni ayarlayın; örneğin NHK'yi forvo'nun önüne koyarak spikerin standart okunuşunun öncelik almasını sağlayın.

"Ses veritabanı kullanılamıyor. Orijinal DB dosyasını yeniden seçin." iletisini görürseniz büyük olasılıkla başvuru verdiğiniz bir dosyayı taşıdınız veya sildiniz; "Ses veritabanını yeniden seç" ile yeniden işaret edin; alt kaynak ayarlarınız korunur.

### Uzak ses (özel bağlantı)

`{term}` (başlık sözcüğü) ve `{reading}` yer tutucularını kullanarak bir http(s) adresi girin; arama sırasında bunlar geçerli kelimeyle değiştirilir. Bağlantı http(s) olmalı ve bir terim veya okunuş yer tutucusu içermelidir, aksi halde kaydedilemez. Bağlantı ses dosyasının kendisini ya da Yomitan tarzı bir ses kaynağı listesi JSON'unu (Yomitan'ın yerel ses sunucusunun döndürdüğü türden) döndürebilir; ikisi de çalışır.

Bu cihaza işaret eden bağlantılar (`127.0.0.1`, `localhost` vb.) uyarı verir: makine değiştirirseniz yeniden yönlendirin. Örneğin kendi çalıştırdığınız bir Yomitan Local Audio Server'ı bu yolla bağlayabilirsiniz; ancak Fushi o veritabanını doğrudan okuyabildiği için yukarıdaki "Yerel ses" daha basittir.

### Fushi Interconnect

Telefonunuzda birkaç GB ses istemiyor musunuz? Bilgisayarınızda bir [Fushi Interconnect](/faq/interconnect.tr) ana bilgisayarı çalışıp telefon eşleştirildikten sonra telefona bir "**Fushi Interconnect**" kaynağı ekleyin; aramalar sesi bilgisayarın kitaplığından getirir. Bilgisayar kapalıyken bu kaynak yanıt veremez; bu yüzden onun ardına yedek olarak bir uzak kaynak koymak isteyebilirsiniz.

## Arama sırasında dinleme

- **Hoparlöre dokunma**: varsayılan kaynağı çalar; listenizde kelimeyi içeren ilk kaynak.
- **Hoparlöre uzun basma (dokunmatik) / sağ tıklama (masaüstü)**: bu kelime için etkin her kaynağın bulduğu tüm kayıtları (kaynak adı + seslendiren / varyant) listeleyen bir "ses kaynağı seç" menüsü açar; çalmak için birine dokunun. Klavye odağı hoparlördeyken Shift+F10 veya menü tuşu da onu açar. Seçim **yalnızca o oynatmayı etkiler**.
- **Kısayol**: "Sözlük açılır penceresi" grubundaki "Kelime sesini çal", işaretçi pencerenin üzerindeyken çalışır; Ayarlar → Genel → Klavye ve oyun kumandası → Kısayollar'dan yeniden atayabilirsiniz.
- **Aramada kelimeyi otomatik oku** (Ayarlar → Arama → Telaffuz ve geri bildirim, varsayılan olarak açık): pencere açılır açılmaz ilk kaynağın sesini çalar. Çok gürültülü geliyorsa kapatın.
- **Arama ses düzeyi**: aynı gruptaki, yalnızca kelime sesinin düzeyini videolardan ve sesli kitaplardan bağımsız olarak ayarlayan bir kaydırıcı.

Hiçbir şey bulunamazsa hoparlörün yanında "Ses mevcut değil" görünür. Bu bir arıza değildir: veritabanı kelimeyi içermiyor ya da başlık sözcüğü / okunuş eşleşmiyor (özel adlarda, yeni kelimelerde ve alışılmadık okunuşlarda sık görülür).

### Son çare olarak metinden konuşmaya

Ne yerel ne de çevrimiçi ses kelimeyi içeriyorsa Fushi, kelime telaffuzunu üretmek için metinden konuşmaya (TTS) geçer; kartlar da bunu kullanır. Varsayılan olarak **Sistem sesi** (her platformun yerleşik konuşma motoru) kullanılır; **Ayarlar → Modeller → Konuşma sentezi (TTS)** içindeki "Yedek telaffuz" grubunda "Sesli okuma sesleri"nde kurduğunuz başka bir sesi veya "TTS kullanma"yı seçebilir, ayrıca ayrı bir "Yedek ses hızı" belirleyebilirsiniz. Çevrimiçi bir ses kullanırsanız madde metni o hizmete gönderilir. Sentezlenmiş okunuşlar gerçek kayıtların yerini tutmaz; özellikle ton vurgusu (pitch accent) hatalı olabilir, bu yüzden yalnızca yedek olarak görün.

## Kelime sesi kartlara nasıl eklenir

Artı düğmesiyle kart oluşturduğunuzda kelime sesi karta otomatik olarak eklenir. Varsayılan [Fushi tekrarı](/faq/srs.tr) hazır "Fushi kartı" not türünü kullanır: ses doğrudan eklenir ve tekrar kitaplığında saklanır; ayarlanacak bir şey yoktur.

### Anki'yi kullanmaya devam etmek isterseniz

Kelime sesi `{audio}` ile eşlenen alanı doldurur ve ses dosyası Anki'nin medya koleksiyonunda saklanır; kart onu Fushi dışında bile çalar.

- Fushi'nin tek dokunuşla oluşturduğu **Lapis destesinde** `ExpressionAudio` zaten `{audio}` ile eşlenmiştir; yapılacak bir şey yok.
- Kendi not türünüzde, ses alanını **Ayarlar → Kart Oluşturma → Alan Eşlemeleri** içinde `{audio}` ile eşleyin.
- Kart oluşturma **varsayılan kaynağı** kullanır (hoparlörün çaldığı aynı kayıt); uzun basma menüsünden geçici olarak seçtiğinizi değil. Kartların her zaman belirli bir kayıt kaynağını kullanmasını istiyorsanız onu "Ses kaynaklarını yönet" / "Kaynakları düzenle" içinde en üste taşıyın.
- Karta ayrıca **cümle sesi** (`{sentence-audio}`, özgün replik) de eklenir; ikisini karıştırmayın.

Kelime sesinin kartın ön yüzünde olup olmaması bir öğrenme yöntemi sorusudur; ön yüzde tutmamanızı, arka yüzde dinlemenizi öneririz. Gerekçeler [Bağlandıktan sonra Anki'de neyi ayarlamalıyım?](/faq/anki-basics.tr) yazısında (aynı mantık Fushi tekrarı için de geçerlidir)

## Platformlar ve sık karşılaşılan sorunlar

- **Telefonda yeterli depolama yok**: kopyalamamak için "Orijinal dosyaya başvur"u kullanın veya doğrudan bir "Fushi Interconnect" kaynağı kullanıp telefonun bilgisayara sormasını sağlayın.
- **Android'de büyük bir veritabanı seçmek yavaş / başarısız**: arşiv değil, veritabanı dosyasının kendisini seçtiğinizden emin olun; "Orijinal dosyaya başvur (kopyalama)" işaretliyse ve gerçek bir dosya yolu varsa Fushi birkaç GB'lık başka bir kopya yapmaz.
- **Bu dosya kullanılabilir bir ses veritabanı değil**: yanlış dosya (Local Audio Server veritabanı değil veya ses içermiyor).
- **Uzak kaynak zaman aşımına uğruyor / ana bilgisayar çözümlenemiyor**: bağlantı yanlış, hizmet çalışmıyor ya da ağ ona ulaşamıyor; aramalar beklemesin diye kullanmadığınız uzak kaynakları silin.
- **Yalnızca bazı kelimelerin sesi var**: hiçbir kitaplık her kelimeyi kapsamaz. Başka bir kaynak eklemek (başka bir veritabanı veya çevrimiçi bir kaynak) bazı boşlukları doldurur, ama yüzde 100'ün peşine düşmeyin.
- Ton vurgusu (pitch accent) ve ses birlikte en iyi çalışır; bkz. [Japonca ton vurgusunu (pitch accent) nasıl gösteririm](/faq/pitch-accent.tr). Pencerenin diğer düğmeleri [Arama penceresi nasıl çalışır?](/faq/lookup-popup.tr) yazısında anlatılır
