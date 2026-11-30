---
title: "Fushi Japonca ton vurgusunu (pitch accent) nasıl gösterir? Hangi sözlüğe ihtiyacım var?"
description: "Ton vurgusu bir ton sözlüğünden gelir: Yomitan biçiminde bir ton sözlüğü kurduğunuzda arama penceresi okunuşun üzerine yüksek/alçak çizgiler ve [0] ya da [1] gibi vurgu konumunu çizer. Kart oluştururken ton ve kategorisi (heiban / atamadaka / nakadaka / odaka) karta eklenir; Lapis kartları sözcüğü türüne göre renklendirir."
category: "Sözcük arama ve sözlükler"
order: 121
date: 2026-11-30
lang: tr
---

Japonca bir **ton vurgusu (pitch accent)** dilidir: aynı kana dizisi, perdenin nerede yükselip alçaldığına bağlı olarak farklı sözcükler olabilir — はし alçak-yüksek okunursa "köprü", yüksek-alçak okunursa "yemek çubukları" demektir. Ders kitapları bunu nadiren sistemli biçimde öğretir ve anime ile hafif romanlardan öğrenirken elinizde yalnızca kulaklarınız vardır; bu yüzden pek çok öğrenci yıllar sonra bile "yabancı" konuşur.

Fushi, her sözcüğün ton vurgusunu doğrudan arama penceresinde çizebilir ve kart oluştururken karta taşıyabilir ([Fushi tekrarı](/faq/srs.tr) ya da Anki). Tek bir ön koşul var: **bir ton sözlüğü kurmak**.

## Önce birkaç terim: vurgu çekirdeği, heiban, atamadaka, nakadaka, odaka

Tokyo Japoncasında (standart dil) ton vurgusu tek bir sayıyla anlatılabilir: **perdenin düştüğü mora** (vurgu çekirdeği).

| Sayı | Ad | Kalıp | Örnek |
|---|---|---|---|
| `[0]` | Heiban (düz) | İlk mora alçak, sonra sonuna kadar yüksek; arkadan gelen ek yüksek kalır | さくら [0] |
| `[1]` | Atamadaka (baş yüksek) | İlk mora yüksek, ikinciden itibaren düşer | いのち [1] |
| `[2]` veya daha fazla, mora sayısının altında | Nakadaka (orta yüksek) | İlk mora alçak, yükselir, ortadaki bir moradan sonra düşer | おかし [2] |
| Mora sayısına eşit | Odaka (son yüksek) | Heiban gibi yükselir, ama arkadan gelen ek düşer | はな (çiçek) [2] |

Fiiller ve sıfatlar genellikle bu dört türe ayrılmaz; yalnızca vurgulu ya da vurgusuzdur. Vurgulu olanlara **kifuku** denir, vurgusuzlar heiban'dır.

Moralar kana ile sayılır: küçük ゃゅょ tek başına sayılmaz ve önceki kana ile birleşir (きょ bir moradır); uzatma işareti ー, küçük っ ve ん ise her biri bir mora sayılır.

Bu tabloyu ezberlemenize gerek yok — Fushi sayıları görünür çizgilere ve kategorilere çevirir. Ama `[0]`'ın heiban, `[1]`'in atamadaka olduğunu bilmek, pencereyi bir bakışta okumanızı sağlar.

## Hangi sözlüğe ihtiyacınız var

Ton verisi **Yomitan biçimindeki ton sözlüklerinden** gelir: bunlar bir tanım metni bloğu değil, Yomitan'ın `term_meta_bank` dosyasında `pitch` kayıtları (başlık sözcüğü + okunuş + vurgu konumu) tutar. İçe aktarıldıktan sonra Fushi bunları **Ayarlar → Arama → Sözlükler** altındaki "Ton Sözlükleri" grubuna yerleştirir.

- [Önerilen paketi](/faq/pack.tr) kurduysanız, içinde zaten bir ton sözlüğü var.
- Kendiniz eklemek için Yomitan topluluğunun özgürce sürdürülen bir ton sözlüğünü (bir zip) bulun ve sözlük yönetiminden içe aktarın; adımlar [Sözlükleri nasıl içe aktarırım](/faq/dictionaries.tr) yazısında. Bir tane yeterli; iki üç tane birbirini doğrulayabilir.
- **MDX sözlükleri yapılandırılmış ton sağlayamaz**: bazı tek dilli MDX sözlükleri tanımlarında "［0］" ya da ton işaretleri yazar, ama bu yalnızca tanım metninin bir parçasıdır. Fushi bunu ton verisi olarak tanımaz ve ton bölümü görünmez. Yüksek/alçak çizgileri için Yomitan biçiminde bir ton sözlüğü kurun.
- **IPA sözlükleri** aynı ailedendir: Yomitan'ın (İngilizce ve diğer diller için yaygın) fonetik transkripsiyon tutan bir `ipa` modu vardır. Fushi bunları ton vurgusuyla aynı yerde gösterir — okunuşun yanında `[ˈwɔːtər]` biçiminde ek bir etiket olarak — böylece diğer diller de telaffuzu aynı yerde alır.

## Ton vurgusu pencerede nasıl görünür

Bir ton sözlüğü kuruluyken her girişin okunuşunun altında bir "ton" bölümü bulunur:

- **Okunuş moralara bölünür** ve her birinin üstünde ya da altında bir çizgi olur: yüksek moraların çizgisi üstte, alçaklarınki altta olur; perdenin düştüğü mora aşağı dönük bir köşe alır. Gördüğünüz, sözcüğün ton eğrisidir.
- **Ardından bir sayı gelir**, örneğin `[0]` veya `[3]` — yukarıda anlatılan vurgu konumu.
- **Birden fazla kabul gören tonu olan sözcükler** (örneğin eski ve yeni okunuşlar) birden çok satır alır.
- **Her satır kaynak sözlüğüyle etiketlenir.** Birden çok ton sözlüğü tıpatıp aynı sonucu verdiğinde tek bir "Ton · N" etiketiyle tek satırda birleşirler (N = sözlük sayısı); hangileri olduğunu görmek için üzerine gelin, dokunmatik ekranda her sözlüğün adını açmak için dokunun.

**Ayarlar → Arama → Giriş içeriği** altındaki "**Ton vurgularını tekrarsızlaştır**" (varsayılan olarak açık) tekrarların nasıl ele alınacağını belirler: açıkken her ton kalıbı bir kez gösterilir ve `[0]` diyen ikinci bir sözlük yeni bir satır çizmez; kapatırsanız her sözlük kendi sonucunu gösterir. Tek bir ton sözlüğüyle bu anahtarın bir etkisi olmaz.

Ton bölümünün yazı tipi ve renkleri **Ayarlar → Arama → Sözlük stili** altında ayrıca değiştirilebilir (stil düzenleyicisinde bir "Tonlama vurgusu" bölümü vardır).

## Kart oluştururken ton karta nasıl geçer

Kart oluşturmak için artı simgesine dokunduğunuzda ton, kullanabileceğiniz iki alan değeri üretir:

| Yer tutucu | İçerik |
|---|---|
| `{pitch-accent-positions}` | Vurgu konumları listesi (`[0]`, `[2]` gibi sayılar; IPA sözlüklerinin transkripsiyonları da katılır) |
| `{pitch-accent-categories}` | Kategoriler: heiban, atamadaka, nakadaka, odaka, kifuku |

Yalnızca IPA taşıyan ayrı bir `{phonetic-transcriptions}` de vardır.

Fushi'nin tek dokunuşla oluşturduğu **Lapis destesinde** bunlar zaten eşlenmiştir: `PitchPosition` ← `{pitch-accent-positions}` ve `PitchCategories` ← `{pitch-accent-categories}`; ayarlanacak bir şey yok. Kendi not türünüzde, ilgili alanları bu yer tutucularla **Ayarlar → Kart Oluşturma → Alan Eşlemeleri** altında eşleyin.

Birden çok sözlük aynı tonu verdiğinde kart oluşturma, pencerenin gösterdiği birleştirilmiş sonucu kullanır; yani beş ton sözlüğü kartınıza beş aynı `[0]` koymaz.

## Kartta nasıl görünür: Lapis ton grafikleri ve renkleri

Lapis kart şablonu `PitchPosition` alanını okur, okunuşu kartta **bir ton grafiği olarak çizer** (penceredeki aynı yüksek/alçak çizgiler ve aşağı dönük köşe) ve **sözcüğü ton türüne göre renklendirir** — hem kartın üstündeki sözcüğü hem de örnek cümledeki kalın yazılmış hedef sözcüğü:

| Tür | Renk |
|---|---|
| Heiban | Mavi |
| Atamadaka | Kırmızı |
| Nakadaka | Turuncu |
| Odaka | Yeşil |
| Kifuku | Mor |

Tekrarlar sırasında sayıya ihtiyacınız yoktur; renge bir bakış sözcüğün nasıl telaffuz edildiğini söyler ve zamanla renk ile ton zihninizde kaynaşır. Birçok kişi için tonu öğrenmenin en zahmetsiz yolu budur: **ezberlemeyin, tekrarlarda her gün pasif olarak görün**.

Lapis ayrıca alana yazılmış kana tarzı ton gösterimini (düşüş işareti "＼" olan okunuşlar) ve sözlüklerin tanımlarına koyduğu bazı biçimleri de anlar; yine de en güvenilir yol `{pitch-accent-positions}` alanını Fushi'nin doldurmasına izin vermektir.

## Tonu çalışmak: ses ve gölgeleme (shadowing) ile birlikte

Çizgiler tek başına yetmez — ton kulakla öğrenilir:

- Sözcüğü duymak için arama sırasında **hoparlöre** dokunun (önerilen pakette yerel bir telaffuz kitaplığı bulunur) ve çizgilere bakarken birkaç kez dinleyin; bkz. [Sözcük sesini nasıl kurarım](/faq/word-audio.tr).
- Sözcük sesini ve cümle sesini kartın arka yüzüne koyun; tekrarlarda önce kendiniz okuyun, sonra orijinalle karşılaştırın.
- Bir animedeki replik çalışmaya değerse, Fushi'nin cümle sesiyle tekrar oynatıp gölgeleyin. Cümlenin tamamını kart yapın, orijinal ses karta eklenir.
- Ton sözlükleri **tek başına söylenen** bir sözcüğü anlatır. Bağlı konuşmada ekler, bileşik sözcükler ve tonlama gerçek tonu değiştirir; bu yüzden bir cümledeki her sözcüğün sözlükle tam örtüşmesini beklemeyin.

## Sık karşılaşılan sorunlar

- **Pencerede ton bölümü yok**: ton sözlüğü kurulu değil ya da gizli; sözlük yönetimindeki "Ton Sözlükleri" grubuna bakın.
- **Bazı sözcüklerin tonu yok**: ton sözlüğü sözcüğü listelemiyor (yabancı kökenli sözcüklerde, özel adlarda ve nadir sözcüklerde yaygın) ya da okunuş eşleşmiyor — ton, başlık sözcüğü + okunuşla eşlenir; sözlük farklı bir okunuş listeliyorsa hiçbir şey görünmez.
- **Kartta renk yok**: `PitchPosition` alanının boş olup olmadığına bakın; özel bir not türünde renklendirme bir Lapis şablonu özelliğidir, diğer şablonlarda olmayabilir.
- **Aynı ton iki kez görünüyor**: "Ton vurgularını tekrarsızlaştır" seçeneğini açın.
- **Çizgiler değil, yalnızca sayı istiyorum**: penceredeki çizgiler onun çiziminin parçasıdır; kartta grafik olup olmaması şablona bağlıdır. Lapis stilini **Ayarlar → Kart Oluşturma → Lapis kart stili** altında önizleyip değiştirebilirsiniz.
