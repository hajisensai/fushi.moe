---
title: "Günde kaç yeni kart? Ne kadar süre tekrar yapmalı? Biriken tekrarlarla ne yapmalı?"
description: "Anime izlerken kart oluştururken günde 5–20 yeni kart ve 15–30 dakika tekrar yeterlidir; %70–80 hedef hatırlama oranı tekrar yükünü belirgin biçimde azaltır. Yeni kartlar iki üç hafta sonraki tekrar yükünüzü belirler ve fazlası tekrarı bırakmanın bir numaralı nedenidir; tekrarlar biriktiyse yeni kartları durdurun ve birikimi her gün biraz biraz eritin. Fushi'nin yerleşik tekrarı ve Anki için geçerlidir."
category: "Öğrenme yöntemi"
order: 403
date: 2026-11-30
lang: tr
---

Aralıklı tekrara ([Fushi tekrarı](/faq/srs.tr) veya Anki) yeni başlayan hemen herkes aynı hatayı yapar: motivasyonlu bir günde onlarca ya da yüzlerce yeni kart ekler, iki üç hafta sonra her oturum yüzlerce vadesi gelmiş tekrarla açılır ve bir gün tekrarları açmayı bırakır. Bu sayfa kaç kart ekleneceğini, ne kadar süre tekrar yapılacağını ve birikim oluştuktan sonra nasıl toparlanılacağını anlatır. Zamanlama ayarları [Fushi tekrarı nedir?](/faq/srs.tr) ve [RWKV zamanlamasını neyin daha iyi yaptığı](/faq/rwkv.tr) sayfalarında (Anki için bkz. [Anki nasıl kullanılır?](/faq/anki-basics.tr)); bu sayfa yalnızca hacimle ilgilidir.

## Günde kaç yeni kart?

**Günde 5–20 yeni kart önerilir** — [immersion rehberinin](/tr/immersion) verdiği aralık da aynıdır. Hangi noktada duracağınız, her gün güvenilir biçimde ne kadar tekrar süresi ayırabildiğinize bağlıdır:

- Zamanınız kısıtlı veya yeni başlıyorsanız: 5–10.
- Her gün yaklaşık yarım saat tekrar: 10–20.
- Daha fazlasını istiyorsanız: bir iki ay sabit kalın, tekrar yükünüzün nerede dengelendiğine bakın, sonra kademeli olarak artırın.

Fushi tekrarının deste ayarlarında bu, "Günlük yeni kart" seçeneğidir (Anki'nin deste seçeneklerinde New cards/day, varsayılan 20). Bu bir tavandır, ulaşmak zorunda olduğunuz bir kota değil: bugün yalnızca 5 çalışmak gayet normaldir.

Neden bu kadar ölçülü? Çünkü **yeni kart sayısı bugünkü iş yükünüzü değil, sonraki haftaların günlük iş yükünü belirler.** Bir kartı öğrendikten sonra, önümüzdeki haftalarda artan aralıklarla birkaç kez geri gelir. Bugün eklediğiniz her fazla kart, önümüzdeki haftalara yayılan bir tekrar dizisine dönüşür. Bu yüzden tekrar yükü yeni kartların hep iki üç hafta gerisinden gelir; "tekrarlar çok fazla" hissine kapıldığınızda fazla kartlar çoktan eklenmiştir — çoğu insanın tekrarı bırakmasının nedeni de fazla yeni karttır.

## Her gün ne kadar tekrar yapmalı?

**Günde 15 ila 30 dakika, düzenli olarak.** Arada bir yapılan iki saatlik oturumdan iyidir, çünkü aralıklı tekrar kartın vadesinin geldiği gün tekrar etmeye dayanır — birkaç gün atlamak, her gün biraz daha az yapmaktan çok daha fazla zarar verir.

Bazı pratik alışkanlıklar:

- **Önce tekrarlar, sonra yeni kartlar.** Vadesi gelenleri bitirin; yeni kartları yalnızca enerjiniz kaldıysa ekleyin.
- **Kötü bir günde sadece beş dakika yapın.** Beş dakika da sayılır. Yavaş gitmek sorun değil, yeter ki arabadan düşmeyin — alışkanlık bozulduğunda yeniden başlamak sandığınızdan çok daha pahalıya gelir.
- **Tekrar sırasında kafa yormayın.** İhtiyacınız olan tek şey "Tekrar" ve "İyi" düğmeleridir; bir kart aklınıza gelmiyorsa yarım dakika bakmak yerine Tekrar'a basın.
- **Kart başına süreye dikkat edin.** Bir kart sürekli çok uzun sürüyorsa sorun genellikle kartın kendisindedir (cümle çok zor, tanım çok uzun), hafızanızda değil.

## Hedef hatırlama oranıyla iş yükünü kontrol edin

Zamanlayıcılarda bir hatırlama oranı ayarı vardır: kartlar karşınıza çıktığında hatırlamak istediğiniz kart yüzdesi. Ne kadar yüksek ayarlarsanız kartlar o kadar sık döner ve iş yükü o kadar büyür; biraz düşürürseniz aralıklar uzar, tekrarlar azalır, ama karşınıza çıktığında hatırlayamadığınız kart sayısı artar.

Immersion rehberi **bunu %70–80'e ayarlamayı** önerir. Mantığı şu: izleyerek öğreniyorsanız tekrarlarınızın dışında çok büyük miktarda girdi alırsınız ve bu sözcüklerin çoğuyla dizilerde ve kitaplarda tekrar karşılaşırsınız; dolayısıyla tekrarların her kartı tek başına çok yüksek bir hatırlama oranında tutması gerekmez. Bu işin bir kısmını girdiye bırakırsanız tekrar çok daha hafifler. Zamanlayıcı işi devraldıktan sonra programı elle düzenlemeyi bırakın ve hesapladığı aralıklara güvenin.

**Fushi tekrarı** ([Fushi tekrarı nedir?](/faq/srs.tr)): Deste ayarlarındaki "Hedef hatırlama oranı" bu parametredir; varsayılan RWKV de isteğe bağlı FSRS-7 de buna göre zamanlama yapar; "Günlük yeni kart" aynı sayfadadır. FSRS-7 destelerinde "Yeni kartları tekrar yüküne göre ayarla" açılabilir; böylece çok sayıda tekrar vadesi gelmişken daha az yeni kart çıkar. RWKV desteleri yüke göre ayarlama yapmaz ve her zaman yeni kart sınırının tamamını gösterir; gerçek başarı oranınızın üzerinde bir hedef hatırlama oranı ise tekrarları patlatır — bkz. [RWKV zamanlamasını neyin daha iyi yaptığı](/faq/rwkv.tr).

**Anki kullanmaya devam etmek isterseniz**: hâlâ Anki'nin eski varsayılan algoritmasındaysanız yapılacak ilk şey **FSRS**'ye geçmektir (adımlar [Anki nasıl kullanılır?](/faq/anki-basics.tr) sayfasında). FSRS, kendi tekrar geçmişinizden ne zaman unutacağınızı tahmin eder ve aynı hatırlama oranını daha az tekrarla sağlar; Anki'de yukarıdaki ayarın adı "desired retention"dır.

## Hacmi kontrol etmenize yardımcı olan Fushi özellikleri

- **Önce yaygın sözcükler**: Fushi tekrarında destenin "Yeni kart sırası" ayarını "Sıklığa göre" yapın; yeni kartlar, oluşturulurken her karta kaydedilen sıklık sırasına göre, yaygın sözcükler önce olacak şekilde çıkar. Böylece her gün öğrendiğiniz on küsur kart hep en yaygın sözcükler olur, nadir olanlar sona kayar — onları sonra öğrenmek ya da hiç öğrenmemek size az şey kaybettirir. Anki'de **Ayarlar → Kart Oluşturma** altındaki "Yeni kartları sıklığa göre yeniden sırala", bir destenin yeni kartlarının öğrenme sırasını yaygın sözcükler önce gelecek şekilde yeniden yazar; tekrar kartlarına asla dokunulmaz. Sıklık kaynağı yüklü sıklık sözlükleriniz veya Lapis'in FreqSort alanı olabilir; önce önizleyebilir, gerekirse "Son yeniden sıralamayı geri al" diyebilirsiniz; "Kart oluşturduktan sonra otomatik yeniden konumlandır" açıkken Fushi, son oluşturduğunuz karttan yaklaşık 30 saniye sonra desteyi yeniden sıralar. Anki tarafında ikisi de yalnızca AnkiConnect ile (masaüstü Anki) çalışır; ayrıca Anki deste seçenekleri yeni kartlar için rastgele sıra kullanıyorsa yeniden sıralamanın etkisi olmaz — yeni kart toplama/sıralama düzenini sıralı olarak ayarlayın.
- **Toplu kart oluşturma** (Anki): açıkken kartlar önce cihaza kaydedilir, sonra toplu olarak Anki'ye gönderilir. İzlerken telefonda kart oluşturup bilgisayara dönünce işlemek için kullanışlıdır — ayrıca anlık dürtüyle oluşturduğunuz kartları gönderilmeden önce silmek için de.
- **Bir kartta birkaç satır**: bir replik birkaç altyazıya yayılıyorsa, altyazı listesinde hepsini seçip birkaç kart yerine tek kart oluşturun.
- **Daha az kart oluşturun**: hacmi kontrol etmenin en etkili yolu kartı oluşturduğunuz anda işler. Yalnızca tam olarak bir sözcüğü bilmediğiniz cümlelerden kart oluşturun, hiç anlamadığınız cümleleri atlayın — bkz. [Cümle madenciliği (sentence mining) nedir?](/faq/sentence-mining.tr)

## Tekrarlarım biriktiyse ne yapmalı?

Yüzlerce ya da binlerce tekrar mı birikti? Panik yapmayın, baştan başlamak için desteyi silmeyin. Şu sırayla ilerleyin:

1. **Önce yeni kartları durdurun.** Destenin günlük yeni kart sınırını şimdilik 0 yapın ya da bir süre Fushi'de kart oluşturmayı bırakın. Yeni kartlar gelmeye devam ettikçe birikim yalnızca büyür.
2. **Günlük bir tekrar miktarı belirleyin** ve birikimi birkaç günde ya da bir iki haftada eritin. Yüzlerce kartı tek günde bitirmek yorucudur ve dikkatsiz cevaplara yol açar; normal tekrar süreniz yeterlidir.
3. **Önce vadesi en yakın zamanda gelen kartları yapın.** Çok gecikmiş kartlar büyük olasılıkla zaten unutulmuştur ve bir iki gün daha fark yaratmaz; vadesi yeni gelen kartlar zamanında tekrardan en çok yarar görür. Fushi tekrarının RWKV desteleri vade tarihlerini yok sayar ve unutma olasılığınız en yüksek kartları zaten ilk sırada gösterir; orada bu adımı atlayabilirsiniz.
4. **Hatırlamadıysanız Tekrar'a basın.** Birikimden sonra birçok kart aklınıza gelmeyecektir — bu normal. Görmemek için İyi'ye basmayın. Zamanlayıcı (RWKV, FSRS) gerçek cevaplarınıza göre yeniden zamanlar.
5. **Faydasız kartlarla ilgilenin.** Bir kart artık değmiyorsa (çok nadir, cümle çok zor, yanlışlıkla oluşturulmuş), tekrar süresi harcamak yerine Fushi tekrarında (veya Anki'de) askıya alın ya da silin.
6. **Birikim bittikten sonra yeni kartları geri getirin**, öncekinden daha düşük bir sayıyla başlayarak — 20'deyseniz 10'dan başlayın, işler oturunca artırın.

Birikim neredeyse her zaman fazla yeni karttan ya da birkaç günlük bir aradan kaynaklanır. Temizlendikten sonra sınırı yeniden doldurmak yerine her gün biraz yapmaya bakın.

## Sık sorulan sorular

- **Hazır desteler ve kendi oluşturduğum kartlar ayrı mı sayılır?** Birlikte sayın. Kartlar Kaishi gibi bir başlangıç destesinden de gelse anime izleyerek oluşturulsa da günlük toplam yeni kart sayısını 5–20 aralığında tutun. Başlangıçta hazır deste yerlerin çoğunu alabilir; temel kelime dağarcığınız oturunca yerleri kademeli olarak kendi kartlarınıza bırakın.
- **Hafta sonları daha fazla çalışabilir miyim?** Daha çok izleyin, daha çok girdi alın, elbette — ama yeni kartları bir seferde ikiye katlamaktan kaçının: hepsi iki üç hafta sonra birkaç güne birden geri gelir.
- **Tekrar süresinin sürekli artması normal mi?** Başlangıçta bir süre tekrar yükü yeni kartlarla birlikte artar, sonra yavaş yavaş dengelenir. Katlanabileceğinizin üzerinde artmaya devam ederse yeni kart sınırını düşürün.
