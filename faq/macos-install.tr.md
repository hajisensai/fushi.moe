---
title: "Fushi'yi macOS'a nasıl kurarım? Intel Mac'lerde çalışır mı?"
description: "macOS için Fushi yalnızca Apple Silicon'u (M serisi) destekler ve macOS 13.4 veya üstünü gerektirir; Intel Mac'ler artık desteklenmiyor. İndirdiğiniz dosyayı açıp Uygulamalar'a sürükleyin; Gatekeeper ilk açılışı engellerse Gizlilik ve Güvenlik'te «Yine de Aç»'a tıklayın. Sonrasında kendini günceller; anime izleme, okuma, sözcük arama, kart oluşturma ve tekrar etme diğer platformlardaki gibi çalışır."
category: "Kurulum ve ayarlar"
order: 41.3
date: 2026-11-30
lang: tr
---

Önce çipinizi kontrol edin: macOS için Fushi **yalnızca Apple Silicon'u destekler** (M1 / M2 / M3 / M4 ve M serisinin diğer çipleri) — **Intel Mac'ler artık desteklenmiyor**. **macOS 13.4 veya üstü** gerekir.

Hangi Mac'e sahip olduğunuzdan emin değil misiniz? Sol üstteki Apple menüsünü açın → «Bu Mac Hakkında». «Çip» satırında Apple M… yazıyorsa Apple Silicon'dur; «İşlemci Intel …» yazıyorsa Intel Mac'tir.

## Hâlâ bir Intel Mac'e kurabilir miyim?

Ekim 2026'dan beri macOS uygulamasının kendisi ve beraberindeki tüm yerel bileşenler (cihazlar arası bağlantının P2P'si, yerleşik BitTorrent motoru, Anki eşitlemesi, küçültülmüş ffmpeg, Mihon uzantı çalışma zamanı vb.) yalnızca arm64 için derleniyor ve yayın hattında uygulamaya başka bir mimarinin karışmadığını doğrulayan bir denetim var. Önceki sürümler hem Intel hem Apple Silicon kodu içeren evrensel paketlerdi; o hat durduruldu. Yeni sürümler Intel Mac'te açılmaz ve derleme betikleri Intel ana makinede hatayla çıkar, dolayısıyla kendiniz derlemek de işe yaramaz.

Intel Mac kullanıcıları için seçenek, başka bir cihazı ana cihaz yapmaktır: telefonlar ve tabletler ([Android](/faq/android-install.tr) veya [iOS](/faq/ios-limits.tr)) ikisi de çalışır. Büyük bir kütüphane için onu bir Windows bilgisayarda ya da bir NAS üzerindeki [Fushi sunucusunda](/faq/server.tr) tutun ve telefonunuzdan veya tabletinizden göz atmak, akış yapmak ve ilerlemeyi eşitlemek için [Fushi Interconnect](/faq/interconnect.tr)'i kullanın. Fushi'nin tarayıcı uzantısının aynı makinede çalışan masaüstü Fushi uygulamasıyla birlikte çalıştığını (aramalar uygulamanın sözlüklerini kullanır) unutmayın; dolayısıyla Intel Mac'te o da işe yaramaz; bkz. [Tarayıcıda sözcükleri nasıl ararım?](/faq/browser-lookup.tr)

## Kurulum adımları

1. [İndirme sayfasında](/tr/download) «Kararlı» veya «Hata Ayıklama»yı seçin (bkz. [Kararlı, beta ve hata ayıklama sürümleri](/faq/channels.tr)) ve macOS satırındaki «İndir»e tıklayın. O satırda «Yalnızca Apple Silicon (M serisi)» yazar; bir `.zip` alırsınız ve indirme bitince SHA-256'sı doğrulanır.
2. `fushi.app`'i çıkarmak için zip'e çift tıklayın. Açmadan önce **Uygulamalar klasörüne sürükleyin**; İndirilenler'den çalıştırmayın — uygulama içi güncellemeler uygulamayı bulunduğu yerde değiştirir ve bunun için en basit yer Uygulamalar'dır.
3. İlk açılışta karşılama sihirbazı açılır: dil ve temayı seçin, özellikleri belirleyin, önerilen paketi kurun ve «Nasıl tekrar edersin»i seçin. Varsayılan **Fushi tekrarı**dır: başka bir şey kurmanız gerekmez ve oluşturduğunuz kartlar doğrudan tekrara girer; bkz. [Anki olmadan tekrar edebilir miyim?](/faq/srs.tr)
   - **Anki'yi kullanmaya devam etmek isterseniz**: o adımda «Bunun yerine Anki kullan…»a tıklayın; sonraki adım Anki'yi bağlar ve bir deste ile not türü seçer (Mac'te bu, masaüstü Anki + AnkiConnect eklentisi demektir; bkz. [Anki'yi nasıl bağlarım?](/faq/anki.tr)).

GitHub Releases'teki daha yeni sürümlerde zip'in yanında aynı adlı bir `.dmg` de bulunur: açın ve fushi.app'i yanındaki Uygulamalar simgesine sürükleyin. Aynı uygulamayı kurar.

## İlk açılışta «Apple doğrulayamadı…» çıkarsa ne yapmalı?

macOS sürümü henüz Apple tarafından noter onayından geçmedi (geçici/ad-hoc imzalı), bu yüzden Gatekeeper ilk açılışı «Apple, “fushi.app”in Mac'inize zarar verebilecek veya gizliliğinizi tehlikeye atabilecek kötü amaçlı yazılım içermediğini doğrulayamıyor» iletisiyle engeller. Paket bozuk değil; yalnızca bir kez izin vermeniz gerekir, iki yoldan biriyle:

1. fushi.app'i Uygulamalar'a sürükleyin ve bir kez çift tıklayın (engellenir). Sonra **Sistem Ayarları → Gizlilik ve Güvenlik**'i açın, aşağı kaydırın, fushi'yi bulun, «Yine de Aç»a tıklayın ve onaylayın.
2. Ya da Terminal'de şunu çalıştırın:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Ardından her zamanki gibi çift tıklayın.

Bunu yalnızca bir kez yapmanız yeterlidir; sonraki uygulama içi güncellemelerde gerekmez. dmg, aynı adımları içeren bir «打开说明 How to open.txt» dosyası da içerir.

## Hangi sistem izinlerine ihtiyaç duyar?

Fushi, izinleri yalnızca onları gerektiren özelliği kullandığınızda ister; kullanmazsanız hiçbirini vermeniz gerekmez:

- **Erişilebilirlik**: uygulama dışı arama (başka bir uygulamada metin seçip kısayola basarak aramak) diğer uygulamalarda seçili metni okumak zorundadır; bu yüzden «Gizlilik ve Güvenlik → Erişilebilirlik»te Fushi'yi etkinleştirin. Bu olmadan kısayol yalnızca panodaki metni arar. Kullanımı için [genel arama](/faq/global-lookup.tr)ya bakın.
- **Ekran Kaydı**: yüzen topun ekran OCR'ı için Fushi'ye «Sistem Ayarları → Gizlilik ve Güvenlik → Ekran Kaydı»nda izin verilmesi gerekir.

Bu izinler uygulama içi güncellemelerden sonra da korunur; her güncellemeden sonra yeniden işaretlemeniz gerekmez.

## Güncellemeler ve diğer notlar

- **Uygulama içi güncellemeler**: **Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri**nde «Güncelleme Kanalı»nı değiştirebilir, bir «Tercih edilen indirme kaynağı» seçebilir ve «Güncellemeleri kontrol et»i kullanabilirsiniz. «Güncellemeleri otomatik yükle» açıkken yeni sürüm indirilir, `/Applications` içindeki fushi.app'in yerine geçer ve yeniden açılır; değiştirme başarısız olursa eski sürüme geri alınır, böylece yarım kurulmuş, açılmayan bir uygulamayla kalmazsınız.
- **Eski bir sürümden yükseltmek tek bir elle adım gerektirir**: sürümler yalnızca Apple Silicon olunca paket adı `-macos.zip`ten `-macos-arm64.zip`e değişti. Eski sürümlerin güncelleyicisi yalnızca eski adı tanır, bu yüzden «En son sürümdesiniz» diyebilir. Bu durumda yeni sürümü indirme sayfasından bir kez indirip Uygulamalar'da eskisinin üzerine koyun; bundan sonra otomatik güncellemeler normal çalışır.
- **Veri depolama konumu**: masaüstünde **Ayarlar → Depolama → Veri depolama konumu**, kitapları, mangayı, sözlükleri ve veritabanını bir harici sürücüye ya da başka bir klasöre taşır; Fushi veritabanında saklanan yolları da birlikte taşır. Önerilen paket yaklaşık 9,5 GB'tır; Mac'inizin dahili sürücüsü küçükse düşünmeye değer.
- **Galgame yakalama yalnızca Windows'ta vardır**: Mac'te «Oyunlar» sayfası bir akış istemcisidir — eşleştirilmiş bir Windows bilgisayarda oyunları başlatıp size akıtabilir; bkz. [oyun akışı](/faq/game-streaming.tr).

Diğer platformlar için bkz. [Fushi'yi Windows'a nasıl kurarım?](/faq/windows-install.tr) ve [iOS sürümünü nasıl kurarım, neden bazı özellikler eksik?](/faq/ios-limits.tr); platformlar arasındaki tüm farklar için bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr)
