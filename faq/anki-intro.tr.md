---
title: "Anki nedir? Hangisini kurmalıyım? Bir kart nasıl görünür ve nasıl tekrar edilir?"
description: "Fushi varsayılan olarak yerleşik Fushi tekrarını kullanır; Anki alternatiftir. Anki, ücretsiz bir aralıklı tekrar (SRS) yazılımıdır: onu seçerseniz Fushi baktığınız sözcükleri karta dönüştürür, Anki de tekrarları unutma eğrinize göre planlar. Masaüstünde apps.ankiweb.net adresindeki resmî sürümü kurun (üçüncü taraf sitelerdeki eski sürümler içe aktarmayı bozar), Android'de AnkiDroid, iOS'ta ücretli AnkiMobile. Lapis kartının ön ve arka yüzünde neler olduğunu ve günlük tekrar düzenini de içerir."
category: "Tekrar ve kart oluşturma"
order: 56.7
date: 2026-11-30
lang: tr
---

## Anki nedir

**Anki** (Japonca 暗記, "ezberleme" sözcüğünden) ücretsiz bir **aralıklı tekrar** (SRS) yazılımıdır: aklınızda tutmak istediklerinizi karta dönüştürürsünüz, o da her kartı tam unutmak üzereyken yeniden gösterir. İyi bildiğiniz kartlar giderek seyrekleşir, sürekli kaçırdığınız kartlar sık sık geri gelir. En az tekrar süresiyle en yüksek kalıcılık: aralıklı tekrar, daldırma yöntemiyle öğrenmenin vazgeçilemeyen tek "aktif çalışma" parçasıdır ve Fushi tekrarının (ya da Anki'nin) yaptığı da budur.

Fushi ile ilişkisi: Anki'yi kullandığınızda **kartları Fushi yapar, tekrarı Anki yapar.** İzlerken veya okurken baktığınız bir sözcük, artı düğmesine tek dokunuşla cümle, ses ve ekran görüntüsü içeren bir karta dönüşüp Anki'ye gönderilir; her gün Anki'yi açıp zamanı gelenleri çalışırsınız.

**Fushi'nin varsayılanı Anki değil, yerleşik Fushi tekrarıdır**: 3.4'ten beri beş platformun hepsinde Fushi ile birlikte gelir ("Tekrar" sekmesi) ve "Kart hedefi" "Fushi tekrarı" olarak ayarlandığında Anki'ye hiç gerek kalmaz; bkz. [Anki olmadan tekrar yapabilir miyim?](/faq/srs.tr). Anki alternatiftir ve bu makale onu seçenler içindir: Anki'ye alışkınsanız, AnkiWeb ve paylaşılan destelerle çalışmak istiyorsanız ya da tekrarı AnkiDroid / AnkiMobile / masaüstü Anki'de yapmak istiyorsanız, aşağıdaki gibi kurun.

## Hangisini kurmalı

| Cihaz | Kurulacak | Notlar |
|---|---|---|
| Windows / macOS / Linux | **Anki masaüstü** | Resmî site [apps.ankiweb.net](https://apps.ankiweb.net/) üzerinden, ücretsiz; ardından Fushi'nin kart göndermek için kullandığı [AnkiConnect](https://ankiweb.net/shared/info/2055492159) eklentisini ekleyin |
| Android | **AnkiDroid** | Google Play veya [GitHub](https://github.com/ankidroid/Anki-Android/releases), ücretsiz |
| iOS / iPadOS | **AnkiMobile** | App Store, tek seferlik ücretli satın alma (birkaç on dolar) — resmî proje geliştirmeyi böyle finanse ediyor |

**Yalnızca resmî siteden ve yukarıdaki yerlerden indirin.** Arama motoru sonuçları sık sık **yıllar öncesine ait** sürümler barındıran üçüncü taraf yansılara götürür; klasik sonuçlar: paylaşılan bir deste (`.apkg`) içe aktarılamaz, Fushi'nin oluşturduğu Lapis destesi tanınmaz, FSRS anahtarı hiçbir yerde bulunamaz. Böyle olduysa kaldırıp resmî siteden yeniden kurun; verileriniz korunur (veriler, yeniden kurulumun dokunmadığı `collection.anki2` içindedir; yine de önce Anki'de Dosya → Dışa Aktar ile yedek alın).

Birden çok cihaz: ücretsiz bir **AnkiWeb** hesabı açın, masaüstünde ve telefonda oturum açın, her çalışmadan sonra eşitleyin. Fushi'nin bilgisayarda oluşturduğu kartları telefonda da tekrar edebilirsiniz.

Kurduktan sonra Fushi'ye bağlayın: [Anki'yi nasıl bağlarım?](/faq/anki.tr)

## Bir kart nasıl görünür

Fushi'nin tek dokunuşla oluşturduğu deste **Lapis** not türünü kullanır (daldırma topluluğunda en yaygın Japonca kart şablonlarından biri). Bir kartın iki yüzü vardır:

**Ön yüz**: bir sözcük ve altında, ipucu olarak, onu aldığınız cümle (Fushi'nin varsayılan "sözcük + cümle" kart türü).

```
   気配
 （ふと誰かの気配を感じた。）
```

Göreviniz: sözcüğe bakıp okunuşunu ve anlamını hatırlamak; cümle yalnızca onunla nerede karşılaştığınızı anımsatır. **Ön yüzde bilerek ses de tanım da yoktur** — sözcükle altyazıda ya da kitapta karşılaştığınızda da elinizde yalnızca sözcük ve cümlesi olur. Yalnızca sözcüklü bir ön yüz için [Lapis şablonu](/faq/lapis-template.tr) içindeki kart türlerine bakın.

**Arka yüz** (çevirdikten sonra, yukarıdan aşağıya):

- sözcük + furigana + **ton vurgusu** (pitch accent) işaretleri (tonun nerede yükselip alçaldığı);
- **telaffuz**: sözcüğün telaffuz kitaplığınızdan gelen sesi;
- **cümle**: sözcüğü aldığınız diyalog satırı veya metin, sözcük vurgulanmış olarak, o anın **ekran görüntüsü** ve o satırın **sesi** ile yan yana;
- **tanım**: sözcük arama penceresinde seçtiğiniz sözlükteki madde, seçmediyseniz ilk sözlükten;
- sıklık ve diğer yardımcı bilgiler.

Arka yüzde cümle, resim ve sesin nerede duracağı ve nasıl vurgulanacağı, Fushi'nin **Ayarlar → Kart Oluşturma** bölümündeki "Lapis kart stili" altından ayarlanır; Anki'nin şablon koduna dokunmanız gerekmez. Lapis ayrıca "cümle kartlarını" da destekler (ön yüzde cümlenin tamamı, kalın yazılmış sözcüğü tahmin etme); bu, ileride kullanabileceğiniz bir şablon alanı anahtarıdır.

## Günlük tekrar

1. Anki'yi açın, Fushi'nin oluşturduğu desteye dokunun.
2. **Bugün zamanı gelen kartları** ve **belirli sayıda yeni kartı** getirir (varsayılan günde 20 yeni, deste seçeneklerinden değiştirilebilir; 10–20 iyi bir aralıktır — düzenlilik miktardan önemlidir).
3. Her kart için: ön yüze bakıp hatırlayın → çevirin → "Tekrar" veya "İyi" düğmesine basın (hangi düğme ne zaman: [Anki'yi nasıl kullanırım?](/faq/anki-basics.tr)).
4. Deste 0 gösterdiğinde bitirdiniz — genellikle 15–30 dakika. Çok fazla kart mı yaptınız? Yeni kart sayısını düşürün; yeter ki bırakmayın.

**Kartlar her zaman sizin izlediğiniz ve okuduğunuz şeylerden gelir.** Başkasının "N1 kelime destesini" ana besin olarak indirmeyin — bu sözcükler sizin bağlamınız olmadan gelir ve yavaş, sıkıcı bir iştir; tek istisna, [Kaishi 1.5k](/tr/immersion) gibi tam yeni başlayanlar için bir başlangıç destesidir.

## Sık karşılaşılan durumlar

- **Deste içe aktarma hatası / "desteklenmeyen dosya biçimi"**: üçüncü taraf bir siteden gelen eski bir Anki; resmî siteden en son sürümü yeniden kurun.
- **Fushi Anki'ye ulaşamadığını söylüyor**: masaüstünde Anki çalışıyor ve AnkiConnect kurulu olmalı; telefonlar için bkz. [Anki'yi bağlama](/faq/anki.tr).
- **Kartlar boş geliyor / alanlar kaymış**: Fushi'nin **Ayarlar → Kart Oluşturma** bölümünde alanları yeniden eşleyin ya da Fushi'ye Lapis destesini yeniden oluşturtun.
- **Tekrarlar yüzlerce birikti**: yeni kartları azaltın, [FSRS](/faq/anki-basics.tr)'yi açın, sonra normal devam edin — birikme, bozulmuş bir alışkanlığın görünüşüdür, yazılım sorunu değil.
