---
title: "Fushi kararlı, beta ve hata ayıklama (debug) sürümleri: en yeni özellikler hangisinde?"
description: "Kararlı sürümler test edilmiştir ve birkaç haftada bir yayımlanır; günlük kullanım için önerilen seçimdir. Debug sürümleri her kod birleştirmesinden sonra otomatik üretilir; bu yüzden yeni özellikler ve düzeltmeler önce orada görünür, ancak tam olarak test edilmemiştir. Beta, kararlı sürümden önce elle yayımlanan bir ön sürümdür. İndirme sayfasında Kararlı ve Hata Ayıklama sunulur; kurulumdan sonra üçü arasında Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri → «Güncelleme Kanalı» bölümünden geçiş yapabilirsiniz."
category: "Kurulum ve ayarlar"
order: 42
date: 2026-11-30
lang: tr
---

Günlük kullanım için **Kararlı** sürümü kurun. Yeni özellikleri çıkar çıkmaz istiyorsanız ve bir hatayı bildirmekten çekinmiyorsanız **Hata Ayıklama (Debug)** sürümünü kurun. [İndirme sayfasının](/tr/download) üstünden bu iki kanal arasında geçiş yapabilirsiniz.

| | Kararlı | Beta | Debug |
|---|---|---|---|
| Kaynağı | Test edilmiş bir değişiklik paketi, birkaç haftada bir elle yayımlanır | Bir sonraki kararlı sürümden önce elle yayımlanan ön sürüm | Her birleştirmeden sonra otomatik üretilir, neredeyse her gün |
| Yeni özellikler | Bir sonraki kararlı sürümü bekler | Kararlı sürümün bir adım önünde | **Önce burada görünür** |
| Kararlılık | Bir test turundan geçti | Büyük ölçüde son hâlinde, deneme sürecinde | Tam test edilmedi; dün eklenen bir hatayla karşılaşabilirsiniz |
| Nereden alınır | İndirme sayfası, «Kararlı» | Uygulama içinde «Beta»ya geçin | İndirme sayfası, «Hata Ayıklama» veya uygulama içinde «Hata Ayıklama»ya geçin |
| Kimler için | Rahatça izlemek ve okumak isteyenler | Bir sonraki sürümü her gün güncellemeden erken almak isteyenler | Yenilikleri hemen isteyen ve hata bildirecek olanlar |

Debug sürüm numaralarında `debug` bulunur (örneğin `3.4.2-debug.33327`); beta numaralarında `beta` bulunur.

## Geçiş yapma

- **Kurulumdan önce**: [İndirme sayfasının](/tr/download) üstünden «Kararlı» veya «Hata Ayıklama»yı seçin, ardından platformunuz için paketi indirin. Debug sürümünün Android'de yalnızca tek bir arm64 paketi vardır, bkz. [Fushi'yi Android'e nasıl kurarım?](/faq/android-install.tr); iOS'ta her iki kanal da TestFlight üzerinden dağıtılır.
- **Kurulumdan sonra**: **Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri** bölümüne gidin ve «Güncelleme Kanalı» altında «Kararlı», «Beta» veya «Hata Ayıklama»yı seçin; ardından «Güncellemeleri kontrol et» o kanaldaki yeni sürümleri arar. Linux Flatpak, kurduğunuz dalı izler; kanalı değiştirmek için diğer dalı kurun, bkz. [Fushi Linux'ta çalışır mı?](/faq/linux.tr).

Geçmeden önce **Ayarlar → Senkronizasyon ve Yedekleme** bölümünden bir yedek dışa aktarın. Normalde verileriniz korunur, ancak bir debug sürümü veritabanı biçimini zaten yükseltmiş olabilir; eski kararlı sürümler yükseltilmiş bir veritabanını açamaz ve uygulama içi güncellemeler sizi hiçbir zaman böyle bir sürüme geri döndürmez. Bu yüzden Debug'dan Kararlı'ya döndükten sonra çoğu zaman bir sonraki kararlı sürüme kadar güncelleme almazsınız; Android'de ayrıca eski bir sürümü yeni sürümün üzerine kuramazsınız — geri dönmek için yedek alıp kaldırmanız, eski sürümü kurmanız ve yedeği içe aktarmanız gerekir.

## Debug kullanıcıları için ipuçları

- SSS bir özelliğin «yalnızca debug» olduğunu söylüyorsa, o özellik henüz kararlı sürüme ulaşmamıştır; bir sonraki kararlı sürüm onu otomatik olarak alır.
- Sorun mu yaşadınız? Önce en son sürümde olduğunuzu kontrol edin — debug hataları çoğu zaman ertesi gün düzeltilir, bu yüzden güncelleyip yeniden deneyin.
- Bildirirken sürümü (Ayarlar → Sistem ve hakkında → Hakkında) ve sorunu yeniden üretme adımlarını ekleyin; en kolay yol uygulama içindeki «Geri bildirim»dir, bkz. [Hatayı nereye bildirebilirim?](/faq/feedback.tr).
- Yedek almak asla zarar vermez: Ayarlar → Senkronizasyon ve Yedekleme bölümünden bir yedek dışa aktarın veya bulut senkronizasyonunu / [Fushi Interconnect](/faq/interconnect.tr)'i açın.
