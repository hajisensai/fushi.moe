---
title: "Lapis kart şablonu nedir? Fushi kart oluşturduğunda her alana ne girer ve bunu nasıl değiştiririm?"
description: "Lapis, kart oluşturma hedefiniz Anki olduğunda Fushi'nin Ayarlar → Kart Oluşturma altında tek dokunuşla oluşturduğu Anki not türüdür (Lapis 1.7.0'ı içerir; Fushi'nin varsayılan tekrarı onun daha yeni sürümünü, yani Fushi Card not türünü kullanır): sözcük, okunuş, sözcük sesi, kaynak cümle, cümle sesi, ekran görüntüsü veya animasyon, ses vurgusu (pitch accent), sıklık ve kaynak ayrı birer alana girer; varsayılan kart türü “sözcük + cümle”dir. Alan eşlemelerini Ayarlar → Kart Oluşturma → Alan Eşlemeleri altında değiştirin, kartların görünümünü ise CSS yazmadan “Lapis kart stili” bölümünden düzenleyin."
category: "Tekrar ve kart oluşturma"
order: 59.5
date: 2026-11-30
lang: tr
---

Fushi'de artı düğmesine dokunduğunuzda kart tek parça bir metin yığını olmaz: Fushi, **Lapis** adlı bir Anki not türünün (kart şablonunun) tanımladığı ayrı alanları doldurur. Hangi bilginin hangi alana girdiğini bildiğinizde kartın neden böyle göründüğünü ve değiştirmek istediğinizde nereye gideceğinizi anlarsınız. Varsayılan olarak Fushi, yerleşik [Fushi tekrarını](/faq/srs.tr) kullanır; bu tekrardaki kartlar Lapis'in daha yeni sürümü olan Fushi Card'ı kullanır (bkz. bu makalenin sonu); bu makale daha çok Anki'yi seçenler içindir. Kurulum adımları (Anki'yi yüklemek ve Fushi'ye bağlamak) için [Anki'yi nasıl bağlarım?](/faq/anki.tr) makalesine, ilk kartınızı oluşturmak için [Anime izlerken nasıl kart oluştururum?](/faq/first-card.tr) makalesine bakın.

## Lapis nedir?

Lapis, Ruri, itokatsu ve kuri tarafından hazırlanmış (GitHub'da donkuri/lapis), GPL-3.0 lisansıyla yayımlanan açık kaynaklı bir Anki not türüdür. Sözcüğe bak ve kart oluştur akışı için tasarlanmıştır: tek bir kart sözcüğü, okunuşu, tanımları, örnek cümleyi, cümle sesini ve bir görseli bir arada tutar; ön yüz mümkün olduğunca az şey gösterir — tam resim arka yüzdedir.

Fushi, Lapis **1.7.0**'ın ön yüzünü, arka yüzünü ve stil sayfasını olduğu gibi içerir; bunlara ek olarak stil sorunlarını gideren küçük bir ek CSS bloğu bulunur (örneğin fazla geniş bir ses vurgusu etiket kutusu veya eski kartlardaki fazla içeri girmiş tanım listeleri gibi). Özgün yapıyı değiştirmez.

Oluşturmak için **Ayarlar → Kart Oluşturma** altında **“Lapis destesi oluştur”**a dokunun. Anki'ye Lapis adlı bir not türü ve Lapis adlı bir deste ekler ve bunları kart oluşturma hedefi olarak seçer; karşılama sihirbazındaki Anki adımı da sizi aynı işlemden geçirir. Anki'de Lapis zaten varsa Fushi “Lapis not türü ve destesi zaten mevcut — seçildi.” der ve ikinci bir kopya oluşturmaz.

Kendi kurduğunuz bir Lapis de çalışır: not türünün adı “lapis” içeriyorsa veya `Expression`, `MainDefinition` ve `Sentence` alanlarının üçüne de sahipse Fushi onu Lapis sayar ve varsayılan eşlemeleri **henüz eşlenmemiş alanlara** uygular. Elle eşlediğiniz alanlara dokunulmaz.

## Fushi her alana ne koyar?

Bunlar Fushi'nin Lapis için hazır alan eşlemeleridir. Soldaki sütun Anki alan adı, ortadaki Fushi'nin yer tutucusudur (**Ayarlar → Kart Oluşturma → Alan Eşlemeleri** içinde de tamı tamına aynı yazılır):

| Lapis alanı | Yer tutucu | Ne girer |
|---|---|---|
| Expression | `{expression}` | Başlık sözcüğün kendisi (sözlük biçimi, örn. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Furigana'lı başlık sözcük |
| ExpressionReading | `{reading}` | Okunuş |
| ExpressionAudio | `{audio}` | Kurduğunuz sözcük sesi kitaplığından **sözcük sesi** |
| SelectionText | `{popup-selection-html}` | Arama açılır penceresinde vurguladığınız tanım parçası; sözlüğün kendi renkleri ve düzeni korunur |
| MainDefinition | `{glossary-first}` | **Ana tanım**: açılır pencerede uzun bastığınız sözlük, seçmediyseniz ilk sözlük |
| Sentence | `{sentence}` | **Kaynak cümle**: sözcüğün geçtiği satır, hedef sözcük kalın yazılmış olarak |
| SentenceAudio | `{sentence-audio}` | **Cümle sesi**: o satırın videodaki özgün sesi veya bir sesli kitaptaki o cümle |
| Picture | `{card-image}` | **Kart görseli**: video için ekran görüntüsü veya animasyon, kitaplar için kapak |
| Glossary | `{glossary}` | Tüm sözlüklerdeki tanımlar |
| PitchPosition | `{pitch-accent-positions}` | Ses vurgusu konumu (bir ses vurgusu sözlüğü gerekir) |
| PitchCategories | `{pitch-accent-categories}` | Ses vurgusu kalıbı (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Her sıklık sözlüğünün bildirdiği sıklıklar |
| FreqSort | `{frequency-harmonic-rank}` | “Yeni kartları sıklığa göre yeniden sırala”nın kullandığı toplu sıklık sırası |
| MiscInfo | `{source-link} {clip-timestamp}` | **Kaynak**: eserin adı (Fushi'deki yere geri bağlantı) + klip zamanı |
| IsWordAndSentenceCard | `x` | Kart türü anahtarı, sonraki bölüme bakın |

**Bilerek boş bırakılan alanlar**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard ve IsAudioCard. SentenceFurigana'yı boş bırakmak Lapis'in kendi önerisidir (cümle furigana'sı okunuşları ön yüzde gösterirdi); diğer üç `Is…` alanı kart türü anahtarlarıdır ve aynı anda yalnızca biri dolu olmalıdır.

Birkaç ayrıntı daha:

- **Ekran görüntüsü veya animasyon**: **Ayarlar → Kart Oluşturma → Kart medyası** altındaki “Video kart görseli”nden seçin: “Kart çıkarma anında ekran görüntüsü”, “Altyazı başlangıcında ekran görüntüsü”, “Animasyonlu GIF (altyazı klibi)” veya “Sesli video klip”. Animasyon biçimi AVIF, WebP veya GIF olabilir; “Görsel / GIF kalitesi” ve “Ses kalitesi” aynı sayfadadır.
- **Sesli video klip**, video oynatabilen bir not türü gerektirir: Lapis'i aynı sayfadaki “Video oynatma uyarlaması” altından uyarlayın. Uyarlama yoksa Fushi GIF + sese geçer ve “Bu not türü video için uyarlanmamış” der. iPhone'da AnkiMobile ile tekrar yapıyorsanız “Video klip biçimi”ni MP4 yapın (AnkiMobile WebM oynatamaz).
- **Cümle sesi başta veya sonda kesiliyor**: “Cümleden önce ses payı” ve “Cümleden sonra ses payı” ayarlarını düzenleyin. Pay hiçbir zaman önceki veya sonraki satıra taşmaz.
- **Birkaç altyazıya yayılan bir satır**: kart oluşturmadan önce altyazı listesinde hepsini birlikte seçin; cümle ve sesi tüm aralığı kapsar.
- **Boş ses vurgusu veya sıklık alanları**: genellikle ilgili sözlük kurulu değildir. Karşılama sihirbazındaki [önerilen paket](/faq/pack.tr), Japonca ses vurgusu ve sıklık sözlüklerini içerir.

## Lapis'in beş kart türü arasında nasıl geçiş yaparım?

Lapis, ön yüzde ne gösterileceğine birkaç anahtar alanla karar verir. Kural: **bunlardan en fazla birine herhangi bir şey (gelenek olarak `x`) yazın, diğerlerini boş bırakın.**

| Dolu olan anahtar | Ön yüz ne gösterir |
|---|---|
| Hiçbiri | **Sözcük kartı**: yalnızca sözcük |
| IsWordAndSentenceCard (Fushi varsayılanı) | **Sözcük + cümle kartı**: sözcük, altında ipucu olarak kaynak cümle |
| IsSentenceCard | **Cümle kartı**: cümlenin tamamı — anlayabiliyor musunuz? |
| IsClickCard | **Tıklama kartı**: önce sözcük; cümleye geçmek için ona dokunun (veya C tuşuna basın) |
| IsAudioCard | **Ses kartı**: sesiyle birlikte cümle; kalın yazılmış hedef sözcük yerine [...] gösterilir |

Fushi'nin varsayılanı sözcük + cümledir: ön yüzde ses yok, yalnızca sözcük ve geldiği cümle vardır; böylece tekrar “bu sözcüğü gerçek bir bağlamda görünce okunuşunu ve anlamını hatırlayabiliyor muyum?” diye sınar. Sesin neden ön yüzde olmadığı [Anki'yi nasıl kullanırım?](/faq/anki-basics.tr) makalesinde açıklanır.

Kart türünü değiştirmek için **Ayarlar → Kart Oluşturma → Alan Eşlemeleri**'ne gidin, alana dokunun ve giriş kutusuna `x` yazın veya alanı temizleyin. (Bu pencerede listeden bir yer tutucu seçebilir veya doğrudan metin yazabilirsiniz — MiscInfo'nun iki yer tutucusu gibi birleşimler de burada yazılır.) Alan eşlemeleri yalnızca **bundan sonra** oluşturduğunuz kartları etkiler; Anki'de zaten bulunan kartlar Anki'nin tarayıcısında düzenlenmelidir.

## Fushi'de Lapis kartlarının görünümünü nasıl değiştiririm?

**Ayarlar → Kart Oluşturma → Lapis kart stili**, CSS yazmayı gerektirmeyen bir düzenleyicidir. (Yalnızca AnkiConnect ve AnkiDroid ile görünür; AnkiMobile not türlerinin düzenlenmesine izin vermez, bu yüzden iPhone'da böyle bir giriş yoktur.)

- **Görsel düzenleyici**: üstte Lapis kartının, Ön ve Arka arasında geçiş yapılabilen canlı bir önizlemesi bulunur. Önizlemenin herhangi bir bölümüne (sözcük, okunuş, cümle, tanım kutusu, ana tanım, …) dokunarak seçin, ardından aşağıdan yazı boyutunu, metin rengini, arka plan vurgusunu, kalınlığı, hizalamayı, satır yüksekliğini, kenar boşluğu ve iç boşluğu, kenarlığı ve köşe yarıçapını ayarlayın.
- **Düzen**: Lapis'in kendi düzen anahtarlarını kullanır, bu yüzden masaüstü ve mobil Anki ikisi de buna uyar — “Görsel konumu” (sözcüğün solu / sözcüğün sağı / cümlenin içi), “Cümle konumu” (tanımların üstü / altı) ve “Ses düğmeleri” (okunuşun yanı / cümlenin içi / altta sabit).
- **Özel alanlar**: mevcut alanları kartın başka bir yerinde gösterir (kartın üstü, sözcüğün altı, cümlenin altı, tanımların altı, kartın altı). Yalnızca görüntüleme: hiçbir Anki alanı eklenmez veya silinmez.
- **Kart yazı ölçeği**, **Özel CSS**, **Gelişmiş CSS**: tüm yazı boyutlarını tek seferde ölçekler veya kendi CSS'inizi ekler (stil sayfasının korumalı bir kullanıcı bölümüne gider).

**“Stili Anki'ye uygula”**ya dokunana kadar Anki'ye hiçbir şey gitmez ve Fushi önce yedek alır. Fushi, Anki'deki Lapis şablonunun elle düzenlendiğini fark ederse üzerine yazmadan önce sorar (“Şablon Anki'de değiştirilmiş”). Bir şey bozulursa geri dönmenin üç yolu vardır: kendiniz bir kopya kaydetmek için **“Lapis şablonunu yedekle”**, **“Yedekten geri yükle”** ve **“Fabrika Lapis'i geri yükle”** (stili ve ön/arka şablonları yerleşik sürümle değiştirir ve yazı ölçeğini, özel CSS'i ve özel alanları sıfırlar; kart verilerinize dokunulmaz).

## Lapis kullanmak zorunda mıyım?

Hayır. **Ayarlar → Kart Oluşturma** altında başka bir deste ve not türü seçin, ardından “Alan Eşlemeleri”nde her alana bir yer tutucu verin. Yukarıdaki tablodaki her yer tutucu herhangi bir not türüyle çalışır; “Belge başlığı” ve “Altyazı cümlesi” gibi daha fazlası da vardır. Şunları aklınızda tutun:

- Not türünün **ilk alanı** eşlenmelidir, yoksa Anki kartı reddeder (“The first field of the selected note type is empty…”);
- not türünü değiştirdikten sonra eski eşlemelerin hiçbiri yeni türe ait değilse Anki yine kartı reddeder — yeniden eşleyin;
- “Lapis kart stili” düzenleyicisi yalnızca Lapis'i tanır; diğer şablonların görünümünü Anki'de kendiniz düzenleyin.

Anki ile kararsız kalırsanız Lapis'i kullanın: Fushi'nin Anki için varsayılan şablonudur, hazır eşlemeler kutudan çıktığı gibi çalışır, “Yeni kartları sıklığa göre yeniden sırala” onun FreqSort alanını doğrudan kullanabilir ve stil düzenleyicisi ile yedekleme/geri yükleme yalnızca onun için vardır.

## Peki Fushi tekrarı?

Varsayılan olan Fushi'nin yerleşik tekrarında ([Anki olmadan tekrar yapabilir miyim?](/faq/srs.tr)) kartlar **Fushi Card** not türünü kullanır — Lapis şablonunun daha yeni sürümü; alanları anlam bakımından Lapis'e karşılık gelir ve tekrar geçmişi kartla birlikte taşınır. Eski bir Lapis destesini Anki'den Fushi tekrarına taşırken “Eski Lapis notlarını Fushi Card'a dönüştür” seçeneğini işaretleyebilirsiniz.
