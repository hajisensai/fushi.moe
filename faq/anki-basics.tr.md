---
title: "Anki nasıl kullanılır? FSRS, dört düğme ve ön yüzde ses"
description: "Anki'de tekrar yapanlar için (Fushi'nin varsayılanı, zamanlaması hazır gelen yerleşik Fushi tekrarıdır). Anki bağlandıktan sonra bir kez yapılacak üç şey: zamanlayıcıyı FSRS'ye geçirmek (varsayılan olarak kapalıdır; adımlar başlangıç sihirbazındadır), tekrar yaparken yalnızca «Again» ve «Good» kullanmak ve kartın ön yüzünde yalnızca sözcüğü ve cümlesini tutmak, asla ses koymamak. Fushi ayrıca Anki'nin yeni kartlarını sıklığa göre yeniden sıralayabilir (AnkiConnect) ve birkaç altyazı satırını tek bir kartta birleştirebilir."
category: "Tekrar ve kart oluşturma"
order: 59
date: 2026-11-30
lang: tr
---

Fushi varsayılan olarak yerleşik [Fushi tekrarını](/faq/srs.tr) kullanır; zamanlaması varsayılan olarak RWKV ile çalışır, FSRS-7 ise bir seçenektir ve ek kurulum gerektirmez. Bu makale Anki'yi seçenler içindir. [Anki'yi bağladıktan](/faq/anki.tr) ve [ilk kartını yaptıktan](/faq/first-card.tr) sonra, Anki'nin kendisinde baştan doğru ayarlamaya değer birkaç şey var. Bunlar Anki'nin ayarlarıdır, Fushi'nin değil.

## 1. Algoritmayı FSRS'ye geçir

Anki, mevcut en iyi aralıklı tekrar algoritmalarından biri olan **FSRS** ile gelir ancak **varsayılan olarak kapalıdır**; açana kadar otuz küsur yıl öncesinin algoritması SM-2 ile zamanlanırsın. FSRS, gerçek tekrar geçmişinden ne zaman unutacağını tahmin eder ve aynı akılda kalma oranını daha az tekrarla sağlar.

Fushi'nin başlangıç sihirbazında tam olarak bunun için bir adım var (**Ayarlar → Genel → Başlangıç rehberi**, «Nasıl tekrar edersin» altında Anki'yi seçtikten sonra gelen «Anki'yi kur» adımı):

1. Masaüstü Anki'de destenin yanındaki dişli simgesine tıkla → **Seçenekler** (AnkiDroid 2.17+ / AnkiMobile: desteye uzun bas → Seçenekler);
2. en alttaki **FSRS** bloğuna kaydır ve aç; tüm koleksiyona uygulanır, bir kez yapmak yeterli;
3. **Optimize et**'e tıkla, ardından kaydet. Yaklaşık bin tekrardan azsa varsayılan parametreler zaten SM-2'yi geçer; daha fazlasına ulaşınca yeniden optimize et.

FSRS açıkken **takvimle oynama**: birkaç hafta ileri atılan bir kart, algoritmanın hesapladığı sonuçtur; ona güvenmiyorsan kullanma. Düğmelerdeki «sonraki tekrar» süreleri cevaplarını etkiliyorsa, bunları Anki'nin ayarlarından gizle.

## 2. Dört düğmeden yalnızca ikisini kullan

Ön yüze bakarken arka yüzü hatırla, doğrulamak için çevir, sonra bas:

| Hatırlama | Bas |
|---|---|
| Hatırlamadım ya da yanlış hatırladım | **Again** (düğme 1) |
| Bildim ama gerçekten zorlandım | Hard (düğme 2) — yanlış bildiysen asla basma |
| Oldukça kolay bildim | **Good** (düğme 3), en çok kullanacağın |
| Çok iyi biliyordum | Easy (düğme 4), nadiren |

Emin değil misin? Sadece **1 ve 3**'ü kullan. «Hard» ya da «Easy»'ye yanlışlıkla basmak, hiç kullanmamaktan daha pahalıya gelir. Fushi tekrarında da aynı dört düğme vardır ve deste ayarlarından «‘Zor’ ve ‘Kolay’ düğmelerini gizle» açılabilir.

## 3. Ön yüzde ses olmasın

Ön yüzde **sözcük** ve geldiği **cümle** bulunur, ses bulunmaz. Fushi'nin oluşturduğu Lapis destesinin varsayılanı budur: üstte sözcük, altında ipucu olarak cümle (kart türleri [Lapis şablonunda](/faq/lapis-template.tr) açıklanır). Ön yüzde ses olursa «sesten anlamı hatırlayabiliyor muyum» diye çalışırsın, «sözcüğü görünce okunuşunu ve anlamını hatırlayabiliyor muyum» diye değil; altyazılarda ve kitaplarda olan ise ikincisidir. Ses arka yüze konur; çevirdikten sonra dinle.

## 4. Fushi burada senin için neler yapabilir

- **Yeni kartları sıklığa göre yeniden sırala**: **Ayarlar → Kart Oluşturma** içinde «Yeni kartları sıklığa göre yeniden sırala» var; sıklık sözlüklerini (veya Lapis'in FreqSort alanını) kullanarak yeni kartları sözcüğün ne kadar yaygın olduğuna göre dizer: yaygın sözcükler önce, nadir olanlar sonra. Bir kart çıkarma oturumundan sonra çalıştır, yanlış gittiyse «Son yeniden sıralamayı geri al»ı kullan; «Kart oluşturduktan sonra otomatik yeniden konumlandır» açıksa son kartından yaklaşık 30 saniye sonra kendiliğinden çalışır. Anki tarafında ikisi de AnkiConnect (masaüstü Anki) gerektirir; Fushi tekrarında ise destenin «Yeni kart sırası» ayarını «Sıklığa göre» yapman yeterli.
- **Birkaç satır, tek kart**: bir diyalog cümlesi iki ya da üç altyazı satırına yayılıyorsa, kart çıkarmadan önce altyazı listesinde bunları **çoklu seç**; cümle ve ses tüm aralığı kapsar. Sözcük aramaları da bitişik satırları birleştirir.
- **Günde kaç tane**: azı çoktur. İzlemeye devam ederken günde on kadar yeni kart, bir gün yüz kart yapıp ertesi gün tekrarlarını açmamaktan iyidir. Hangi sözcüklerin kartı hak ettiği: [ilk kart](/faq/first-card.tr).
- **Şablon**: Fushi'nin oluşturduğu deste Lapis kullanır; alan eşlemesi **Ayarlar → Kart Oluşturma** içindedir ve kendi not türünü de eşleyebilirsin.

## Sık karşılaşılan durumlar

- **Deste içe aktarma hatası**: büyük olasılıkla üçüncü taraf bir siteden alınmış eski bir Anki; [apps.ankiweb.net](https://apps.ankiweb.net/) adresinden resmi sürümü kur.
- **Kartlar yanlış desteye düşüyor / alanlar boş**: **Ayarlar → Kart Oluşturma** içindeki deste ve alan eşlemesini kontrol et; not türünü değiştirmek yeniden eşleme gerektirir.
- **Telefonda yapılan kartlar masaüstündeki Anki'ye gitsin**: [Fushi Interconnect](/faq/interconnect.tr) içindeki «Eşleştirilmiş cihaza çıkar» seçeneğini kullan; diğer seçenekler (bekleyen kartlar, Anki kurulu olmadan eşitleme) için [Anki nasıl bağlanır?](/faq/anki.tr) sayfasına bak.
