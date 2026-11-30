---
title: "Fushi tekrarı nedir? Anki olmadan tekrar yapabilir miyim?"
description: "Fushi'nin yerleşik aralıklı tekrarı (“Tekrar” sekmesi), önerilen varsayılan tekrar yöntemidir: desteler, RWKV / FSRS-7 ile zamanlama ve cihazlar arası eşitleme. Oluşturduğun kartlar Anki kurmana gerek kalmadan doğrudan tekrara girer; Anki .apkg / .colpkg paketlerini ve CSV / TSV / TXT dosyalarını içe aktarabilirsin. Kararlı sürümlerde 3.4.0'dan beri bulunur; Anki alternatif olarak kullanılabilir durumda kalır."
category: "Tekrar ve kart oluşturma"
order: 55.5
date: 2026-11-30
lang: tr
---

Evet. Fushi'nin kendi aralıklı tekrarı var: gezinme çubuğundaki **Tekrar** sekmesi. Sözcükleri ararken oluşturduğun kartlar doğrudan onun destelerine girer ve varsayılan olarak RWKV ile zamanlanır (bir desteyi ayarlarından FSRS-7'ye geçirebilirsin). Anki kurmana ya da bir şey ayarlamana gerek yok.

**Fushi tekrarı önerilen varsayılandır.** Anki hâlâ çalışır; onu zaten kullananlar ya da özellikle AnkiDroid / AnkiMobile / masaüstü Anki'de tekrar yapmak isteyenler için — en sondaki “Anki'yi kullanmaya devam etmek istersen” bölümüne bak.

## Hangi sürümlerde var?

**Kararlı sürümlerde 3.4.0'dan beri var**, beş platformun hepsinde (iOS dahil).

- **Yeni kurulum**: ilk kurulum akışında “Nasıl tekrar edersin” adımı vardır ve ilk seçenek **Fushi tekrarı**'dır. Bunu seçmek modülü açar ve kart oluşturma hedefin yapar; yalnızca “Bunun yerine Anki kullan…” Anki'ye geçirir ve sonraki adım Anki'yi bağlayıp bir deste ve not türü seçer ([Anki'yi nasıl bağlarım?](/faq/anki.tr) bölümüne bak).
- **Eski bir sürümden yükseltme**: Tekrar modülü kapalı başlar; **Ayarlar → Gezinme ve ana sayfa → Özellik modülleri** altından “Tekrar”ı aç.

## 3.3'ten 3.4'e geçince ne değişir?

- **Tekrar kitaplığı yükseltmesi (protokol 4)**: ilk açılışta tekrar kitaplığın yeni biçime bir kez dönüştürülür; kartlar, geçmiş ve ayarlar korunur. 3.4 çalıştıran herhangi bir cihaz bir eşitleme konumuyla eşitlediği anda, eski sürümler orada eşitlemeyi bırakır ve dönüştürülmüş kitaplığı açamaz — **tüm cihazları ve Fushi sunucusunu birlikte güncelle**.
- **Tekrar hareketleri değişti**: aşağı kaydırmak geri alır; cevap yüzünde sola kaydırmak İyi, sağa kaydırmak Tekrar'dır; dokunmak artık kartı çevirmez. Özel atamalar korunur.
- **Günlük sınırlar artık varsayılan olarak tekrarları sayar**: kartları sayan desteler bir kez uyarı alır; “Kartları saymaya devam et” eski davranışı korur.
- **RWKV model değişikliği**: varsayılan model artık sm98; RWKV desteleri yeni ağırlıkları indirir ve geçmişini bir kez yeniden oynatır.

## Neler yapar?

- **Kutudan çıktığı gibi çalışır**: varsayılan bir deste ve “Fushi Card” not türü hazırdır; kart oluştururken alınan cümle, ekran görüntüsü ve ses her zamanki gibi karta girer.
- **RWKV ile zamanlama (varsayılan)**: bir sinir ağı, tüm tekrar geçmişinden her kartı şu anda ne kadar iyi hatırladığını tahmin eder; küçük bir model ilk kullanımda indirilir. Bir desteni **Zamanlama algoritması** ayarından **FSRS-7**'ye geçirebilirsin; FSRS-7 parametrelerini kendi tekrar geçmişinden optimize eder. Dört düğme istemiyorsan “‘Zor’ ve ‘Kolay’ düğmelerini gizle” seçeneğini aç.
- **Gösterim sırası ve günlük sınırlar**: bir desteni **Gösterim sırası** özelleştirilebilir, tekrarlarla yeni kartları karıştırabilir; **Günlük tekrar** için **Sınır birimi** Tekrar, Kart ya da Dakika olabilir.
- **Yeni kartlar sıklığa göre**: bir desteni **Yeni kart sırası**nı “Sıklığa göre” yap, yaygın sözcükler önce gelsin (kart oluşturulurken üzerine kaydedilen sıklık sırası kullanılır).
- **Ses alanları için “TTS ile oluştur”**: bir kartın sesi yoksa, notu düzenlerken sentezleyebilirsin.
- **Sözcükleri doğrudan tekrar kartında ara**; kart, güncel tasarım sistemini izler.
- **Cihazlar arası eşitleme**: desteler ve tekrar ilerlemesi eşitlemeyle birlikte taşınır; böylece telefonda tekrar yapıp bilgisayarda kart oluşturabilirsin. İki taraf da aynı kartı değiştirdiyse bir çakışma sayfası seçim yapmanı sağlar. Tekrar ana sayfası eşleştirilmiş cihazların deste ağaçlarını da listeler ve [Fushi sunucusu](/faq/server.tr) da Fushi tekrarını çalıştırabilir (uzaktan tekrar, RWKV zamanlaması).
- **İstatistikler**: istatistik merkezinde model kalibrasyonu ve UM+ grafikleri dahil bir “Tekrar” sekmesi vardır.
- **Yedekler**: tekrar verileri değişikliklerden sonra **otomatik olarak yedeklenir** ve “Bu noktaya geri yükle” yapabilirsin. Yedekler cihazda kalır, bu yüzden önemli olanların bir kopyasını başka bir yere kaydet.

## Oluşturulan kartlar nereye gider?

**Ayarlar → Kart Oluşturma → Kart hedefi** ya biri ya diğeridir: **Fushi tekrarı** (önerilen) veya **Anki**. Bir kart yalnızca birine gider; sözcük arama penceresinin üst çubuğundan anında değiştirebilirsin.

## Anki'de zaten çok kartım var ya da bir sözcük listem var

Tekrar sekmesinin deste listesinde **İçe aktar**'ı kullan ve Anki'den dışa aktarılmış bir `.apkg` ya da tüm koleksiyonu içeren bir `.colpkg` seç:

- zamanlamanın (tekrar geçmişi, vade tarihleri) ve deste ön ayarı yapılandırmasının içe aktarılıp aktarılmayacağını seçersin;
- Anki bir `.colpkg` ile tüm koleksiyonunu değiştirirdi; **Fushi bunun yerine birleştirir** ve elindeki kartları asla silmez ya da değiştirmez;
- Anki'de zaten sildiğin kartların tekrar geçmişi de korunur;
- kendi sözcük listelerini **CSV / TSV / TXT** olarak içe aktarabilir, her sütunu bir not alanına eşleyebilirsin;
- tersine, **Dışa aktar (.apkg)** kartlarını Anki'ye geri götürür.

## Anki'yi kullanmaya devam etmek istersen

Edebilirsin; Anki artık alternatif. Kart hedefini **Anki** olarak ayarla (ya da öyle bırak) ya da Tekrar modülünü hiç açma, her şey eskisi gibi çalışır. Önceki bölümdeki gibi kartlarını istediğin zaman Fushi tekrarına da aktarabilirsin. [Anki'yi nasıl bağlarım?](/faq/anki.tr) ve [Anki'yi nasıl kullanırım?](/faq/anki-basics.tr) sayfalarına bak.
