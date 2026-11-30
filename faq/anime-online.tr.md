---
title: "Bir video kaynağı üzerinden animeyi nasıl akış olarak izlerim?"
description: "Bir Aniyomi video kaynağı uzantısı kuruluyken Göz at → Kaynaklar bölümünden bir dizi bulup bölüme dokunun: Fushi'nin yerleşik oynatıcısında oynar ve otomatik devam eder; akışta Japonca altyazı varsa kelimelere dokunup arama yapabilir ve kart oluşturabilirsiniz (varsayılan olarak Fushi tekrarına, isterseniz Anki'ye). Dizileri kitaplığınıza ekleyebilir veya indirebilirsiniz. Windows, macOS, Linux ve Android; iOS'ta yok."
category: "Video"
order: 80
date: 2026-11-30
lang: tr
---

Önce en az bir video kaynağı uzantısı kurulu olmalı ([Mihon / Aniyomi uzantıları nedir?](/faq/mihon.tr) makalesine bakın). Windows, macOS, Linux ve Android'de kullanılabilir; App Store kuralları gereği iOS sürümünde çevrimiçi video kaynakları yoktur.

## Bul → bir bölüme dokun → oynat

**Göz at → Kaynaklar**'a gidin, sağdaki "Kaynaklar"a geçip "Video"yu seçin (video kitaplığının üstündeki "Kaynaklar" sekmesi aynı sayfadır), ardından bir kaynak açın: Popüler / En yeni / Ara. Dizi sayfası ayrıntıları ve **bölüm** listesini gösterir; bir bölüme dokunduğunuzda doğrudan yerleşik oynatıcıya geçer:

- uzantının ilk sıraya koyduğu akışı kullanır (kalite / dil tercihlerini uzantının kendi kaynak tercihlerinden ayarlayın); değiştirmek için oynatıcının **Kalite** menüsünden başka bir akış seçin — seçiminiz o bölüm için hatırlanır;
- bölüm bitince sonraki bölüm otomatik oynar; oynatma konumu, altyazı konumu ve senkron kaydırması bölüm başına hatırlanır;
- "Web sitesinde aç" kaynak sitesine götürür.

## Altyazılar nereden geliyor

Akışta bir altyazı kanalı varsa (Aniyomi ekosisteminde çoğunlukla WebVTT) harici altyazı olarak yüklenir — **yalnızca Japonca altyazılarda kelimelere dokunup kart oluşturabilirsiniz**; hangi dili alacağınız siteye bağlıdır. Site yalnızca İngilizce / Çince altyazı sunuyorsa, yerel bir videodaki gibi elle Japonca altyazı içe aktarın ([Jimaku](https://jimaku.cc)'da dizilerin çoğu var) ve zamanlama kayıksa [zamanlamayı ayarlayın](/faq/subtitle-sync.tr).

## Kitaplığa ekleme, indirme

Dizi sayfasında ayrıca şunlar var:

- **Video kitaplığına ekle**: her bölüm video kitaplığınızda çevrimiçi bir girdi olur ve her dizi için tek bir koleksiyonda gruplanır; böylece doğrudan kitaplıktan devam edebilirsiniz; yeniden dokunmak yalnızca yeni bölümleri ekler. "Video kitaplığından kaldır" yalnızca çevrimiçi girdileri kaldırır — indirilen bölümler kalır.
- **Bu bölümü indir / Tümünü indir**: videoyu yerel olarak kaydeder, ilerleme **Göz at → İndirmeler** altında görünür; sonrasında o bölüme dokunmak yerel dosyayı oynatır — çevrimdışı çalışır ve klip dışa aktarma da kullanılabilir.

## Çevrimiçi videodan kart oluşturma

Bir akıştan kart oluşturmak için sesi ve kareleri anında almak gerekir; bu yerel dosyalardan daha yavaştır. Bu yüzden oluştura dokunduktan sonra arama penceresi hemen kapanır, video oynamaya devam eder ve kart arka planda hazırlanır. **Ayarlar → Kart Oluşturma** altındaki "Çevrimiçi video kart oluşturma" nereye gideceğini belirler:

- **Arka planda** (varsayılan): medya hazır olunca kart doğrudan hedefinize (Fushi tekrarı veya Anki) yazılır; hatalar bildirilir ve yeniden denenebilir;
- **İzledikten sonra**: kartlar bekleyen listesinde bekler ve oynatıcıdan çıktığınızda ya da "Tümünü ekle"ye dokunduğunuzda hedefinize birlikte yazılır — yanlışlıkla dokunduklarınızı önceden silebilirsiniz.

## Anime indirmelerinden farkı

Çevrimiçi kaynaklar anında oynatmada öne çıkar; otomatik Jimaku Japonca altyazıları, bölüm bazlı abonelikler ve sürümü kendiniz seçmek için [anime indirmeleri](/faq/anime-download.tr)ni kullanın.

## Sık karşılaşılan durumlar

- **Bu bölüm için oynatılabilir akış yok**: sitenin o bölüm için akışlarının hiçbiri çözümlenemedi — başka bir akış, başka bir kaynak deneyin ya da sitenin kendisi hâlâ ayakta mı görmek için "Web sitesinde aç"ı kullanın.
- **Düşük kalite / takılma**: "Kalite" menüsünden akışı değiştirin; tek akış varsa sitenin verdiği neyse onu alırsınız.
- **Video kaynağı uzantısı kurulu değil veya devre dışı**: kitaplığınızdaki çevrimiçi girdiler asıl uzantıya bağlıdır — "Göz at → Kaynaklar → Eklentiler"den yeniden kurun veya etkinleştirin.
- **Site doğrulaması / hiçbir şey bulunamadı**: bkz. [uzantılar makalesindeki sık karşılaşılan durumlar](/faq/mihon.tr).
