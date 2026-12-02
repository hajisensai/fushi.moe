---
title: "RWKV zamanlaması neden daha iyi? Kartlar neden sürekli geri geliyor ve tekrarlar neden birikiyor?"
description: "RWKV, Fushi tekrarının varsayılan zamanlayıcısıdır. Hatırlamayı FSRS ve SM-2'den belirgin biçimde daha iyi tahmin eder ve parametre eğitimi gerektirmez. Kartların gün boyu dönüp durması, yeni kartlara yer kalmaması, geçişten hemen sonra binlerce tekrar çıkması: neredeyse her zaman hedef hatırlama oranı fazla yüksek ayarlanmıştır (örneğin Anki'nin varsayılan %90'ı kopyalanmıştır). Bu makale nedenini ve neyi değiştirmeniz gerektiğini anlatır."
category: "Tekrar ve kart oluşturma"
order: 55.6
date: 2026-11-30
lang: tr
---

[Fushi tekrarı](/faq/srs.tr) içindeki desteler varsayılan olarak **RWKV** ile zamanlanır. Bu makale önce onu neden herkese önerdiğimizi anlatır, ardından geçişten sonra en sık sorulan soruları yanıtlar.

## Neden FSRS veya SM-2 değil de RWKV?

**RWKV beyninizi izler**: tüm tekrar geçmişinizden nasıl hatırladığınızı ve nasıl unuttuğunuzu öğrenir; FSRS ve SM-2 ise aralıkları önceden yazılmış bir formülle hesaplar.

Bir zamanlayıcının tek işi vardır: **bir kartı şu an hâlâ hatırlayıp hatırlamadığınızı doğru tahmin etmek**. İyi tahmin ederse ihtiyaç duyduğunuz kartlar kaçmaz, zaten bildiğiniz kartlar da boşuna tekrar tekrar çalıştırılmaz. Herkese açık [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark), algoritmaları on bin gerçek Anki kullanıcısının tekrar geçmişi üzerinde karşılaştırır. Aynı gün tekrarlarını da içeren tabloda (toplam 519 milyon tekrar):

| Algoritma | Log Loss (düşük iyidir) | AUC (yüksek iyidir) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (verilerinize göre optimize edilmiş) | 0.3206 | 0.7475 |
| FSRS-7 (varsayılan parametreler) | 0.3399 | 0.7283 |
| FSRS-6 (verilerinize göre optimize edilmiş; Anki'nin FSRS'si, varsayılan olarak kapalıdır ve deste seçeneklerinin derinlerinde açılır) | 0.3842 | 0.6830 |
| SM-2 (Anki'nin varsayılan olarak kullandığı)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ srs-benchmark README tabloları SM-2'yi listelemez. Bu satır, deposundaki kullanıcı başına sonuçlardan (<code>result/SM2-short-secs.jsonl</code>) tekrar sayısına göre ağırlıklandırılarak hesaplanmıştır. Yöntem yukarıdaki satırlardan biraz farklıdır, ancak fark sonucu değiştirmeyecek kadar büyüktür.</p>

> FSRS'yi kendiniz açmadıkça Anki hâlâ SM-2 ile zamanlar: 30 yılı aşkın eski, geçmişinizden hiçbir şey öğrenmeyen sabit bir formül.

**Yakından bile geçmez.** 6. nesilden 7. nesle geçerken FSRS 0,065 AUC kazandı; RWKV, FSRS-7'nin 0,098 önündedir; bu, bir FSRS neslinin bir buçuk katıdır ve Log Loss'taki üstünlüğü de bir tam nesle yakındır. FSRS nesilden nesile tek bir formülün parametrelerini ayarlamayı sürdürür; RWKV ise bambaşka bir yol izler: kart başına bir unutma eğrisi uydurmak yerine bir sinir ağı tüm tekrar geçmişinizi doğrudan okur.

Farkın kaynağı:

- **Yalnızca bu kartı değil, tüm geçmişinizi okur.** FSRS kart başına iki üç sayı (kararlılık, zorluk) tutar ve yalnızca o kartın kendi tekrarlarına bakar. RWKV, yaptığınız tüm tekrarları sırayla okuyan bir sinir ağıdır; kartı, aynı notun kardeş kartlarını, desteyi ve genel olarak son zamanlarda nasıl gittiğinizi takip eder. Yakın zamandaki genel bir düşüş, genel olarak zor bir deste, az önce yanlış yaptığınız aynı sözcüğün kardeş kartı: hepsi hesaba katılır.
- **Eğitim yok, ilk günden isabetli.** FSRS parametrelerini optimize edebilmek için yeterli sayıda tekrarınıza ihtiyaç duyar; o zamana kadar varsayılanlarla çalışır. RWKV'nin ağırlıkları binlerce başka kullanıcı üzerinde eğitilmiştir; yukarıdaki kıyaslamada **değerlendirildiği kullanıcıları hiç görmemiştir** ve yine de o kullanıcıların kendi verileriyle optimize edilmiş FSRS'den daha isabetlidir.
- **Aynı gün tekrarları da iyi tahmin edilir.** RWKV'nin üstünlüğü en çok aynı gün tekrarlarını içeren tabloda görülür: yanlış yapılan bir kartın ne zaman döneceği sabit öğrenme adımlarından değil, hatırlama tahmininden hesaplanır.
- **Bugün nasıl olduğunuza uyum sağlar.** Her cevap onu günceller; diğer kartlara nasıl cevap verdiğiniz bir kartın ne zaman döneceğini değiştirir; son tarihler cevap verdiğiniz anda sabitlenmez.
- **Ne kadar sürede cevap verdiğinize de bakar.** Yavaş, tereddütlü bir “İyi” ile anında verilen bir “İyi” onun için aynı değildir.

Fushi'nin varsayılanı, aynı ailenin telefonlarda bellek tasarrufu için boyutlandırılmış daha küçük bir modelidir (yazarları eğitimde görülmemiş kullanıcılarda yaklaşık 0,277 Log Loss ölçmüştür; tabloyla aynı düzeydir, ancak test kümeleri farklı olduğundan rakamlar doğrudan karşılaştırılamaz). Beş platformda da bit düzeyinde aynı sonucu hesaplar; böylece aynı tekrar geçmişini eşitleyen cihazlar aynı kuyruğu oluşturur.

Bedeller, açıkça:

- Tekrar kartlarının **sabit bir son tarihi yoktur**; ne zaman çıkacakları genel durumunuzla değişir, dolayısıyla “yarın kaç tane” FSRS'ye göre daha az belirgindir.
- **Hedef hatırlama oranı FSRS'dekinden farklı bir anlama gelir ve FSRS ayarınızı kopyalamak tekrarların çok kısa sürede patlamasına yol açabilir** — aşağıdaki soruların çoğu bundan kaynaklanır.
- **Doğru tahmin, daha az tekrar demek değildir.** Kıyaslama yalnızca her algoritmanın ne kadar iyi tahmin ettiğini ölçer; bu yüzden RWKV fazladan tekrar planlayarak puanını yükseltemez. FSRS'den daha az tekrar vaat etmez ve “%80'deki RWKV, %80'deki FSRS'ye eşittir” gibi bir dönüşüm de yoktur.

## RWKV hangi kartları göstereceğine nasıl karar verir?

Bunu anlarsanız sayfanın geri kalanı yerine oturur:

1. Kuyruğu her oluşturduğunda RWKV, her tekrar kartı için **şu an doğru cevaplama olasılığınızı** (hatırlama) hesaplar.
2. Hatırlaması **hedef hatırlama oranına eşit veya altında** olan kartlar en düşükten başlayarak gösterilir; diğerleri gösterilmez. **Son tarihleri yok sayar.**
3. Bugün zaten cevapladığınız bir kart ancak **aynı deste grubunda 5 başka cevaptan ve 30 saniyeden** sonra geri gelir (“Aynı gün tekrarları” varsayılanları).
4. Varsayılan olarak **önce tekrarlar, sonra yeni kartlar** gelir: yeni kartlar ancak tekrarlar bitince çıkar.
5. “Günlük tekrar” bugünün durma noktasıdır ve varsayılan olarak cevap sayısıyla sayılır.

Anahtar nokta 1'dir: RWKV'nin hatırlama tahmini **%100'den başlayıp azalmaz**. Doğru cevap verdikten hemen sonra bile hatırlamayı, bu tür kartlardaki gerçek başarı oranınıza yakın tahmin eder.

## Aynı on iki kart bütün gün geri geliyor ve yeni kartlara hiç sıra gelmiyor. Neden?

Neredeyse her zaman **hedef hatırlama oranınızın bu kartlardaki gerçek başarı oranınızdan yüksek olması** yüzündendir.

Ne yapmalı:

1. **Hedef hatırlama oranını %60–80 yapın.** %90'ın yararı çoğunlukla psikolojiktir: hatırlayamadığınız bir karta nadiren rastlarsınız, bu yüzden hafızanızda ya da uygulamada bir sorun olup olmadığını daha az merak edersiniz. Ancak tekrar sırasında on kartın ikisini ila dördünü hatırlayamamak normaldir ve olmalıdır — tam da tekrar için doğru andır. Her kartı hatırlıyorsanız çok erken tekrar ediyor ve gerekenden fazla zaman harcıyorsunuz demektir.
2. **“Yeni kartlar ve tekrarlar” ayarını “Karışık” veya “Önce yeniler” yapın** (deste ayarları); böylece tekrarın yoğun olduğu günlerde de yeni kartlar çıkmaya devam eder. RWKV desteleri tekrar yükü yüzünden yeni kartları kesmez; her zaman “Günlük yeni kart” sayısının tamamını gösterir.
3. **“Günlük tekrar” ayarını bugünün durma noktası olarak görün**: ona ulaşınca durun, kalanı yarına bırakın.
4. Bir türlü hatırlayamadığınız tek tük kart için **Askıya al** veya **Sil** kullanın. Her destede hiç oturmayan birkaç kart vardır; bu normaldir ve herkesin başına gelir.

## Sadece “İyi”ye basıp hiç “Kolay”a basmadığım için mi?

**Temelde hayır.** RWKV kendi düğme alışkanlıklarınızdan öğrenir: yalnızca “Tekrar” ve “İyi” kullanıyorsanız sizi bu iki düğme üzerinden okur. Fushi'nin “‘Zor’ ve ‘Kolay’ düğmelerini gizle” seçeneğini sunmasının nedeni budur — yalnızca iki düğme kullanmak tamamen sorunsuzdur. Kural şudur: **hatırladıysanız “İyi”, hatırlamadıysanız “Tekrar”**. Kart gitsin diye “Kolay”a basmayın; bu, sizi olduğundan iyi sanmasına yol açar. Aynı şekilde, **“Zor”u “Tekrar” yerine kullanmayın**: “Zor”, kartı güçlükle hatırladığınız anlamına gelir. Kartı aslında hatırlayamadığınızda “Zor”a basarsanız, model hatırladığınızı düşünür.

Kartların geri gelmesinin asıl nedeni önceki bölümdedir.

## Çok “Tekrar”a basıyorum. RWKV kötü olduğumu düşünüp beni tekrarlara boğuyor mu?

Yarı yarıya doğru. RWKV her karta ek olarak tüm desteyi ve son genel performansınızı da izler. Bir destede çok “Tekrar”, ona destenin genel olarak zor olduğunu söyler; böylece **o destedeki diğer kartların hatırlaması da daha düşük tahmin edilir**, daha fazla kart hedefin altına düşer ve tekrarlar artar.

Sizi cezalandırmıyor; bu kartları şu an doğru bilme şansınızın düşük olduğunu dürüstçe tahmin ediyor. Yanlış yaptığınızda “Tekrar”a basın. Yükü azaltmak için “İyi”ye basmak tahminlerini bozar ve kartları tam da tekrar gerektirdiği anda kaçırırsınız. İş yükünün kendisi için önceki bölüme bakın.

## FSRS'de iki “İyi” bir kartı o gün için bitiriyor. RWKV neden dört beşten sonra bile gösteriyor?

FSRS'de bir kart o gün için **öğrenme adımları** yüzünden biter: birkaç “İyi” onu adımlardan geçirir, mezun olur ve günler sonrasına zamanlanır. Bu, kartı gerçekten bilip bilmediğinizle ilgisi olmayan sabit bir kuraldır.

Mezun olduğu anda FSRS'nin unutma eğrisi %100'den başlar: kartın zor olup olmadığını ya da gerçekten öğrenip öğrenmediğinizi dikkate almaz. Birkaç gün sonra yine de yanlış yapabilirsiniz; sadece bunu bugün görmezsiniz.

RWKV adım kullanmaz. Kartı biraz sonra hâlâ doğru bilme olasılığınızı dürüstçe tahmin eder. Bu tahmin hedefin altında olduğu sürece kart aynı gün geri gelebilir (her seferinde en az 5 başka cevap ve 30 saniye arayla). Dört beş “İyi”den sonra hâlâ görüyorsanız, anlayabildiği kadarıyla onu henüz gerçekten bilmiyorsunuz demektir.

Yani sorunun kökü algoritma değil, şu birkaç kart: fazla zor, diğer kartlara fazla benzer ya da zayıf bir örnek cümleli. Hedef hatırlama oranını tekrar tekrar düşürmek yerine kartlarla ilgilenin — **Askıya alın** veya **silin**, ya da daha iyi bir örnekle yeniden yapın. Hedef hatırlama oranını %60–80'de tutun.

Ayrıca RWKV desteleri için **Öğrenme adımları** ve **Yeniden öğrenme adımları** alanlarını boş bırakmanız ve yanlış yapılan kartın ne zaman döneceğine RWKV'nin karar vermesine izin vermeniz önerilir; Anki ön ayarından adım taşıyan desteler ayarlarda bir uyarı gösterir.

## Az önce RWKV'ye geçtim (veya uygulamayı bugün ilk kez açtım) ve yüzlerce, binlerce tekrar çıktı. Ne oldu?

RWKV **eski son tarihleri yok sayar**. Geçtiğiniz anda, hatırlaması hedefin altında olan her tekrar kartı bir anda uygun hâle gelir — FSRS'nin günler veya haftalar sonrasına zamanladığı kartlar dâhil. Hedef hatırlama oranı ne kadar yüksekse, o kadar çok kart aynı anda çıkar. %80 ile geçenlerin tekrar sayısı karşısında şaşırmasının nedeni budur.

Ne yapmalı:

- Önce hedef hatırlama oranını %60–80'e düşürün; sayı hemen azalır.
- Günlük tekrar sınırını (varsayılan 200 cevap) koruyun ve her gün sınıra ulaşınca durun. Birikim birkaç günde erir ve kuyruğun başındaki kartlar her zaman unutma ihtimaliniz en yüksek olanlardır.
- “Günlük minimum tekrar” (yeni desteler için varsayılan 40), RWKV her şeyi hatırladığınızı düşündüğünde tekrarları tamamlar; ani bir yığılmayla ilgisi yoktur.

## Vadesi gelen sayısı her cevaptan sonra değişiyor, bazen de artıyor. Neden?

Bu beklenen bir durum. Vadesi gelen sayısı **şu anın bir anlık görüntüsüdür**: her cevaptan sonra RWKV, o cevabın nasıl geçtiğine bakarak diğer kartlarınızın hatırlanma durumunu yeniden tahmin eder (deste ayarlarındaki “RWKV kuyruğunu her N cevapta bir güncelle” varsayılan olarak 1'dir; yani her cevaptan sonra arka planda yeniden hesaplanır ve yeni tahminler bir sonraki karttan itibaren uygulanır). Beklediğinizden iyi cevap verirseniz bazı kartlar hedefin üzerine çıkıp kuyruktan kendiliğinden düşer; daha kötü cevap verirseniz daha fazla kart hedefin altına inip kuyruğa katılır.

Dolayısıyla vadesi gelen 3.000 kart, hepsini bitirmek için 3.000 cevap vermeniz gerektiği anlamına gelmez: sayı cevap başına bir düşüşten çok daha hızlı azalabilir ya da tersine artabilir. 1.000'den 3.000'e sıçrama da gerçek iş yükünüzün üç katına çıktığı anlamına gelmez.

Vadesi gelen sayısını bugün sıfırlamanız gereken bir rakam olarak değil, bir kılavuz olarak görün: “Günlük tekrar” sınırına ulaşınca durun, kalanı yarına bırakın. Daha az tekrar yapmak, kartlarınızın daha küçük bir bölümünü hatırlamak anlamına gelebilir; tekrar süresiyle hatırlama arasındaki dengeyi siz belirlersiniz.

## Her şeyi hatırlıyorum, neden hâlâ kart çıkıyor?

Deste ayarlarındaki **Günlük minimum tekrar** değerine bakın: bugün o kadar tekrar yapana dek, tüm kartlar hedefin üzerinde olsa bile hatırlaması en düşük kartlardan tamamlar. Yeni desteler için varsayılan 40'tır (günlük tekrar sınırının beşte biri); istemiyorsanız 0 yapın.

## Bir kartın hatırlama olasılığı hedef hatırlama oranının altında ama çıkmıyor. Bu normal mi?

Genellikle evet. Önce şu durumlara bakın:

- **Baktığınız değer RWKV'nin hatırlama olasılığı değil.** “Göz at” içindeki “Hatırlama” sütunu FSRS unutma eğrisiyle (arka planda güncel tutulan FSRS-7 bellek durumuyla) hesaplanır, RWKV ile değil. RWKV desteleri yalnızca RWKV'nin kendi tahminine göre sıralanır ve ikisi çok farklı olabilir: FSRS %60 derken RWKV %85 tahmin edebilir. RWKV'nin sayıları ana sayfadaki RWKV panelinde, “Şu anki hatırlama” ve “Hedefin altında” bölümlerindedir.
- **Bugün zaten yanıtladınız.** “Aynı gün tekrarları”, aynı ayarları paylaşan destelerde başka kartlara 5 yanıt verilene ve 30 saniye geçene kadar kartı bekletir. Yalnızca süre kaldıysa kendiliğinden çıkar; yanıt sayısı eksikse önce başka kartları yanıtlayın.
- **Bugünkü “Günlük tekrar” sınırı doldu** (üst destenin sınırı da sayılır). Uygun kartlar en düşük hatırlamadan başlayarak çıkar; sınırın dışında kalanlar yarını bekler.
- **Kart askıya alınmış ya da gömülmüş** (“Askıya al” / “Yarına kadar göm”): hatırlaması ne kadar düşük olursa olsun çıkmaz.
- **Başka bir desteyi tekrar ediyorsunuz.** Bir alt desteden başlatılan tekrar yalnızca o alt destenin kartlarını gösterir.

## Ana sayfadaki “Hedefin altında” sayısı destenin vadesi gelen sayısıyla uyuşmuyor, iki cihaz da bir iki kart farklı?

Ana sayfadaki RWKV panelinde “Hedefin altında”, **şu an hedefin altındaki kart sayısıdır** — bir ölçümdür. Destenin vadesi gelen sayısı ise **bugün gerçekte kuyruğa alınan**dır: “Günlük minimum tekrar” ile tamamlanan kartları ekler, az önce cevapladığınız ve bekleyen kartları ile günlük sınırla kesilen kartları çıkarır. İki sayının farklı olması tasarım gereğidir.

İki cihaz bir iki kart farklıysa, genellikle tam hedef çizgisinde duran ve küçücük bir zaman farkının öbür tarafa ittiği bir karttır. Ayrıca iki cihazın deste ayarlarında aynı **Model boyutu**nu kullandığını kontrol edin.

## RWKV kartlarımın üzerinde yazanı okur mu?

Hayır. Yalnızca tekrar kayıtlarınızı okur: hangi düğmeye bastığınızı, son tekrardan bu yana ne kadar geçtiğini, cevap vermenin ne kadar sürdüğünü, kartın öğrenme veya tekrar aşamasında olup olmadığını ve her cevabın hangi karta, nota, desteye ve ön ayara ait olduğunu. Kartlarınızdaki metin, görsel ve ses ona hiçbir zaman verilmez.

Cihazınızda “eğitim” de yapmaz. Modelin ağırlıkları önceden eğitilmiştir; Fushi yalnızca belleğinize dair resmi güncellemek için tekrar geçmişinizi okur. Yani yeterli veri toplamasını veya sizi “öğrenmesini” beklemeniz gerekmez.

## Bir destedeki tekrarlar diğer desteleri etkiler mi?

Evet. RWKV, aynı profildeki tüm desteler boyunca her tekrarı okur ve her birinin hangi desteden ve hangi ön ayardan geldiğini bilir. Bu sayede genel durumunuzu (örneğin son zamanlarda her yerde yaşanan bir düşüşü) kullanabilir, yine de zor bir desteyle kolay bir desteyi ayırt edebilir. Çok “Tekrar”a basmanın aynı destedeki diğer kartların hatırlanmasını düşürmesinin nedeni de budur; yukarıda anlatıldığı gibi.

Doğruluğunun bir kısmı buradan gelir ve normalde hiçbir şeyi ayırmanız gerekmez. İki kart grubunun birbirini hiç etkilememesini gerçekten istiyorsanız, onları farklı profillere koyun: her profilin kendi kartları, tekrar geçmişi ve RWKV durumu vardır.

## Şimdilik FSRS-7'ye dönersem bir şey kaybeder miyim?

Hayır. RWKV desteleri her kartın FSRS-7 bellek durumunu ve son tarihini arka planda güncel tutar; bu yüzden destenin **Zamanlama algoritması**nı FSRS-7'ye çevirdikten sonra bu son tarihlerden zamanlar. Tekrar geçmişiniz eksiksiz saklanır ve RWKV'ye geri dönerseniz hepsinden yeniden hesaplar.

## Önerilen ayarlar bir bakışta

| Ayar (deste ayarları) | Öneri | Neden |
|---|---|---|
| Hedef hatırlama oranı | %60–80; Anki'nin varsayılan %90'ını kullanmayın | RWKV'nin hatırlama olasılığı %100'den başlayıp düşmez; doğru cevaptan hemen sonra bile gerçek başarı oranınıza yakın durur. Hedefi bunun üstüne koyarsanız az önce cevapladığınız kartlar da hedefin altında kalır, aynı grup tekrar tekrar gelir ve tekrarlar patlar. Tekrar sırasında on kartın ikisini ila dördünü hatırlayamamak normal ritimdir |
| Günlük tekrar | Varsayılan 200 cevap, günlük yeni kart varsayılanının (20) 10 katı; yeni kart sınırını değiştirirseniz bunu da aynı oranda ayarlayın | RWKV'nin bekleyen tekrar sayısı cevapladıkça değişir ve kartlar sürekli hedefin altına düşer; sınır yoksa hiç durmadan devam edebilirsiniz. Sınır bugünün durma noktasıdır: kartlar en düşük hatırlamadan başlayarak gelir; sınıra ulaşınca durun, kalanı yarına bırakın |
| Öğrenme adımları / Yeniden öğrenme adımları | Boş bırakın | Adımlar sabit bir kuraldır: yeterince cevaplarsanız kart mezun olur. Genellikle yalnızca FSRS gibi vade tarihine göre planlayanlarda kullanılır. RWKV yanlış cevaplanan kartın ne zaman geri gelmesi gerektiğini kendisi tahmin eder; adımları boş bırakmak bu zamanlamayı tamamen ona devreder |
| Günlük minimum tekrar | Varsayılan 40, günlük tekrar sınırının beşte biri. Bugün bu kadar tekrar yapmadıysanız, tüm kartlar hedefin üzerinde olsa bile hatırlama oranı en düşük kartlardan tamamlanır; istemiyorsanız `0` yapın | RWKV tahminlerini yalnızca yeni cevaplara göre günceller. Örneğin birikmiş tekrarları yeni bitirdiyseniz günde yalnızca bir iki düzine kart gösterebilir; çok az cevap verirseniz yeni bilgi alamaz ve sonraki kartlar da ortaya çıkmaz. Her gün hatırlama oranı en düşük en az 25–50 kartı cevaplamak ona taze bir örnek verir ve tekrarı gereken kartlar gelmeye başlar |
