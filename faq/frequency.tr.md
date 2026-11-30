---
title: "Sıklık sözlüğü nedir ve bir kelimenin öğrenmeye değer olup olmadığını bana nasıl söyler?"
description: "Sıklık sözlüğü, bir kelimenin romanlarda, animelerde ve web metinlerinde ne kadar yaygın olduğunu gösterir. Bir tane kurduğunuzda Fushi'nin sözcük arama penceresi sıklık sırasını gösterir, oluşturulan kartlar bunu bir alanda taşır ve Fushi tekrarındaki (veya Anki'deki) yeni kartlar sıklığa göre, yaygın kelimeler önce gelecek şekilde çıkabilir — Japoncayı animeden de öğrenseniz kartlardan da öğrenseniz, en işe yarar kelimelerle başlarsınız."
category: "Sözcük arama ve sözlükler"
order: 122
date: 2026-11-30
lang: tr
---

Bir dil öğrenirken en kıt kaynak zamandır. Tek bir anime dizisi ya da hafif roman yüzlerce, hatta binlerce bilinmeyen kelime içerir; hepsini karta çevirmek sizi tekrarların altında bırakır, hiçbirini çevirmemek ise onları asla hatırlamamanız demektir. **Sıklık sözlüğü** "hangisi önce" sorusunu yanıtlar: bir kelimenin geniş bir gerçek metin yığını içinde kaçıncı sırada olduğunu söyler — sıra ne kadar yukarıdaysa kelime o kadar yaygındır ve önce öğrenmeye o kadar değer.

## Sıklık sözlüğü nedir

Sıklık sözlüğü bir tanım sözlüğü değildir. Hiçbir şey açıklamaz; her kelimeye yalnızca bir **sıra** (veya geçiş sayısı) verir: roman, anime altyazısı, haber, web makalesi, Vikipedi gibi büyük bir derlem alınır, her kelimenin ne sıklıkla geçtiği sayılır ve çoktan aza doğru sıralanır. する, ある ve こと en tepede yer alır; az bilinen edebî kelimeler yüz binlerce sıra aşağıdadır.

Öğrenen için sıralar bazı yönlerden tanımlardan daha yararlıdır:

- **Tepedeki kelimeler, sürekli karşılaşacağınız kelimelerdir.** İlk birkaç bin kelime günlük metinlerin çoğunu kapsar; bunları sağlamlaştırırsanız bilinmeyen kelime yoğunluğu hızla düşer.
- **Aşağıdaki kelimeler bekleyebilir.** 100.000'in ötesinde sıradaki bir kelime bir yıl boyunca bir daha karşınıza çıkmayabilir; ona kart yapmak yalnızca tekrar yükünü artırır.
- **Farklı derlemler farklı sıklıklar verir.** Roman, anime ve haber derlemlerinin her birinin kendi eğilimi vardır: çoğunlukla anime izliyorsanız anime / altyazı sıklıklarına, hafif roman okuyorsanız roman sıklıklarına bakın. Farklı derlemlerden iki sıklık sözlüğünü karşılaştırmak, tek birine güvenmekten daha doğrudur.

Fushi, **Yomitan biçimindeki** sıklık sözlüklerini kullanır (`term_meta_bank` içinde `freq` kayıtları barındıran bir zip). Yomitan topluluğu; roman, anime, Vikipedi, web metni ve diğer derlemlerden üretilmiş birçok ücretsiz sıklık listesi tutar. Bunları diğer sözlükler gibi içe aktarın — bkz. [Sözlükleri nasıl içe aktarırım](/faq/dictionaries.tr) — ve **Ayarlar → Arama → Sözlükler** altındaki "Sıklık" grubunda görünürler. [Önerilen paket](/faq/pack.tr) sıklık sözlüklerini zaten içerir.

## Sözcük arama penceresinde sıklığı okumak

Bir sıklık sözlüğü kuruluyken, penceredeki her girişe bir sıklık satırı eklenir:

- **Varsayılan olarak tek bir "avg" etiketi** ve ardından bir sayı görünür. Bu, "**Kelime sıklıklarını birleştir**" ayarıdır: Fushi, sıklık sözlüklerinizdeki sıraları **harmonik ortalama** ile tek bir sayıya indirir. Harmonik ortalama küçük sayılara doğru kayar — bir sözlük kelimenin çok yaygın olduğunu söylüyorsa, başka bir sözlükteki büyük sayı birleşik değeri çok uzağa çekmez.
- **Etikete dokunun**: her sıklık sözlüğünün kendi değerine açılır (her biri sözlüğün adıyla başlar); tekrar dokunarak kapatın.
- Birleşik değeri istemiyorsanız **Ayarlar → Arama → Giriş içeriği** altında "**Kelime sıklıklarını birleştir**" ayarını (varsayılan olarak açık) kapatın; pencere her sözlüğün değerini doğrudan listeler.

Bazı sıklık sözlükleri yalın bir sayıdan fazlasını gösterir — bir sonek ya da okumaya özgü işaretler gibi özel biçimlendirme. Birleşik değer için Fushi yalnızca baştaki rakamları kullanır.

### Sayıyı nasıl okumalı

Sayı bir **sıradır**: küçüldükçe kelime daha yaygındır. Kabaca bir sezgi (derleme ve sözlüğe göre değişir):

| Sıra | Kabaca anlamı |
|---|---|
| İlk 1.000–2.000 | Neredeyse her gün karşılaştığınız çekirdek yüksek sıklıklı kelimeler; görür görmez öğrenin |
| İlk 5.000–10.000 | Roman ve animelerin çalışma kelime hazinesi; önce bunlardan kart yapın |
| 10.000–30.000 | Orta sıklık, çoğunlukla belirli türlere bağlı; iki üç kez karşılaşana kadar beklemek sorun değil |
| 30.000'in ötesi | Düşük sıklık, teknik kelimeler, nadir yazımlar; gerçekten istemiyorsanız öğrenmeden yalnızca bakın |

Bunlar pratik kurallardır, kesin kurallar değil. İzlediğiniz dizinin her bölümünde geçen 40.000. sıradaki bir kelime sizin için yüksek sıklıklı bir kelimedir — sıklık listesi ortalama durumu anlatır, son söz kendi girdinizindir.

## Bir kelimeden kart yapıp yapmamaya sıklıkla karar vermek

Pratik bir akış:

1. İzlerken ve okurken kelimelere her zamanki gibi bakın — **baktığınız her kelime kart olmaz**.
2. Penceredeki avg sayısına göz atın: sırası yüksekse ve kelimeyi bilmiyorsanız artı düğmesine dokunup kart oluşturun.
3. Sırası düşük olanları şimdilik bırakın. Biriyle sürekli karşılaşıyorsanız o zaman kart yapın — girdinizde tekrarlanması, sizin için önemli olduğunun kanıtıdır.
4. Günlük yeni kart sayısını kontrol altında tutmak için bkz. [Günde kaç kart yapmalıyım?](/faq/cards-per-day.tr)

Cümle kartları yalın kelime kartlarından daha iyi akılda kalır, çünkü "bunu şu sahnede görmüştüm" diye hatırlarsınız; Fushi'nin artı düğmesi özgün cümleyi ve sesi varsayılan olarak birlikte getirir — bkz. [İlk kartımı nasıl yaparım?](/faq/first-card.tr)

## Kartlarda sıklık: iki yer tutucu

Artı düğmesiyle kart oluşturduğunuzda sıklık iki alan değeri üretir:

| Yer tutucu | İçerik |
|---|---|
| `{frequencies}` | Her sıklık sözlüğünün değeri (HTML, kartın arka yüzü için uygun) |
| `{frequency-harmonic-rank}` | Harmonik ortalamadan sonraki **tek sıra**; sıklık bulunamazsa 9999999 |

Fushi tekrarında varsayılan "Fushi Card" not türü zaten eşlenmiştir: `Frequency` alanı `{frequencies}`, `FrequencyRank` alanı `{frequency-harmonic-rank}` alır; ayarlanacak bir şey yoktur.

Anki kullanıyorsanız: Fushi'nin tek dokunuşla oluşturduğu **Lapis destesinde** `Frequency` alanı `{frequencies}` ile, `FreqSort` ise `{frequency-harmonic-rank}` ile eşlenir. `FreqSort` sıralama içindir: aşağıdaki "Yeni kartları sıklığa göre yeniden sırala" özelliğinin yeniden arama yapmadan doğrudan okuyabileceği düz bir sayıdır. Her iki durumda da kendi not türünüzde alanları bu yer tutuculara **Ayarlar → Kart Oluşturma → Alan Eşlemeleri** altından eşleyin.

## Sıklığa göre yeni kartlar: yaygın kelimeler önce

Bir kart oluşturma oturumundan sonra yeni kartlar eklenme sırasıyla çıkar — bugün animeden oluşturduğunuz nadir bir kelime, yarın bir kitaptan oluşturacağınız yaygın bir kelimeden önce gelebilir. Fushi bunları bunun yerine sıklığa göre sıraya koyabilir.

**Fushi tekrarında** en kolayı şudur: tekrar destesinin "**Yeni kart sırası**" ayarını "**Sıklığa göre**" yapın; yeni kartlar, oluşturma anında her kartta saklanan sıklık sırasına (FreqSort) göre, yaygın kelimeler önce olacak şekilde çıkar, elle yeniden sıralamaya gerek kalmaz; "Konuma göre" ise aşağıdaki "Yeni kartları sıklığa göre yeniden sırala" ile yazılan konumları kullanır.

### Elle yeniden sıralama: "Yeni kartları sıklığa göre yeniden sırala" (Anki kullanıcılarının dayandığı özellik)

Anki yeni kartları yalnızca eklenme sırasıyla gösterir; bu yüzden Anki ile kullanılacak özellik budur. **Ayarlar → Kart Oluşturma** altında "**Yeni kartları sıklığa göre yeniden sırala**" öğesini bulun:

1. Bir deste seçin (alt desteler dahil; filtrelenmiş desteler içindeki kartlar atlanır).
2. "**Sıklık kaynağı**"nı seçin:
   - **Sıklık sözlükleri**: her kartın kelimesini sıklık sözlüklerinizde arar. Hangilerinin kullanılacağını işaretleyebilirsiniz; gizli sıklık sözlükleri yüklenmez, bu yüzden önce sözlük yönetiminde gizlemeyi kaldırın. Hiçbiri seçilmezse yüklü tüm sözlükler kullanılır.
   - **Not alanı**: `{frequency-harmonic-rank}` ile eşlenen alanı (Lapis'te FreqSort) doğrudan okur — sözlük araması yok, en hızlı seçenek.
3. Birden çok sözlük varsa "**Birden çok sözlüğü birleştir**" yöntemini seçin: "Harmonik ortalama" veya "En düşük sıra" (aralarındaki en iyi sıra).
4. Nadir kelimelerin önce gelmesi için sırayı ters çevirmek istiyorsanız "**Nadir kelimeler önce**" kutusunu işaretleyin.
5. Önce "**Önizleme**"ye dokunun: kaç yeni kart olduğunu, kaçının sıklığı olduğunu, kaçının olmadığını (bunlar sonda kalır) ve kaç konumun değişeceğini söyler. Ardından "**Uygula**"ya dokunun.

Birkaç kural:

- **Yalnızca yeni kartlara dokunulur; tekrar kartlarına asla.** Yeniden sıralama sürerken yeni olmaktan çıkan kart atlanır.
- **Hatalar geri alınabilir**: "Son yeniden sıralamayı geri al", son yeniden sıralamadan önce kaydedilen konumları geri yükler; o zamandan beri çalıştığınız kartlar olduğu yerde kalır.
- **Destenin yeni kart sırası ardışık olmalıdır**: deste seçenekleri yeni kartları rastgele topluyor / sıralıyorsa yazılan konumlar yok sayılır. Anki'nin deste seçeneklerinde yeni kart toplama / sıralama düzenini ardışık yapın.
- "**Kart oluşturduktan sonra otomatik yeniden konumlandır**" seçeneğini açarsanız, destenin yeni kartları son kart oluşturulduktan yaklaşık 30 saniye sonra sıklığa göre yeniden sıralanır; elle çalıştırmanız gerekmez.
- **Desteklenen arka uçlar**: masaüstü Anki'ye bağlı bir bilgisayardaki AnkiConnect (AnkiConnect sürümü yerel `scheduling.repositionNewCards` API'sini sunmalıdır; eski sürümler "Bu AnkiConnect sürümü yeni kartları yeniden konumlandıramaz" mesajını gösterir — AnkiConnect'i güncelleyin) ve kart oluşturma hedefiniz olduğunda [Fushi tekrarı](/faq/srs.tr). AnkiDroid / AnkiMobile'a bağlıyken kullanılamaz; kartlar eşitlendikten sonra bilgisayarda yeniden sıralayın.

Tekrar ayarlarının kendisi [Fushi tekrarı nedir?](/faq/srs.tr) yazısındadır; Anki için önerilen ayarlar (FSRS, düğmelerin kullanımı) [Bağlandıktan sonra Anki'de neyi ayarlamalıyım?](/faq/anki-basics.tr) yazısındadır.

## Sık karşılaşılan sorunlar

- **Pencerede sıklık yok**: sıklık sözlüğü kurulu değil ya da gizli; sözlük yönetimindeki "Sıklık" grubunu kontrol edin.
- **Bazı kelimelerin sıklığı yok**: liste kelimeyi içermiyor ya da sizin bulduğunuzdan farklı bir yazım / okuma listeliyor (kana yazımlarında ve varyant kanjilerde yaygın). Sıklığı olmayan kartlar yeniden sıralamada sona gider.
- **Avg sayısı bir sözlüğün değerinden çok farklı**: harmonik ortalama küçük (daha yaygın) sıraya doğru kayar; her sözlüğü görmek için etikete dokunun ya da "Kelime sıklıklarını birleştir"i kapatın.
- **Yeniden sıralamadan sonra Anki'deki sıra değişmedi**: deste seçeneklerinin yeni kartlar için rastgele sıra kullanıp kullanmadığını kontrol edin.
- **"Yalnızca AnkiConnect ile kullanılabilir."**: AnkiDroid / AnkiMobile'a bağlısınız; masaüstü Anki'ye bağlı bir bilgisayarda yapın ya da Fushi tekrarında "Yeni kart sırası → Sıklığa göre" seçeneğini kullanın.
