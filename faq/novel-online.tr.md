---
title: "Fushi'de LNReader eklentileriyle web romanlarını çevrimiçi nasıl okurum ve EPUB olarak kitaplığıma nasıl indiririm?"
description: "Fushi, LNReader roman eklentilerini destekler: eklenti deposunu kendiniz ekleyin, roman kaynaklarını kurun, ardından web romanlarını dokunarak sözcük arama ve kart oluşturma ile çevrimiçi arayıp okuyun; ya da bir bölüm aralığını içindekiler ve çizimlerle EPUB olarak indirip kitaplığınızdan çevrimdışı okuyun. Windows, macOS, Android ve Linux'ta kullanılabilir; iOS'ta bu özellik yoktur."
category: "Kitaplar"
order: 64
date: 2026-11-30
lang: tr
---

Japonca web romanlarıyla okuma pratiği yapmak istiyor, ama web sayfalarını elle kopyalamak istemiyor musunuz? Fushi'nin [LNReader](https://github.com/LNReader/lnreader-plugins) eklentileri için yerleşik bir çalışma ortamı vardır: her eklenti bir roman sitesine karşılık gelir ve kurulduktan sonra doğrudan Fushi içinde arama yapabilir, bölüm listelerine göz atabilir ve çevrimiçi okuyabilirsiniz. Okurken, normal bir EPUB'daki gibi **sözcüklere dokunarak onları aratır, artıya dokunarak kart oluşturursunuz**; okuma konumu ve istatistikler de her zamanki gibi kaydedilir. Çevrimdışı okumak için bir bölüm aralığını tek bir EPUB olarak kitaplığınıza indirin.

## Önce platformunuzu kontrol edin

- **Windows, macOS, Android**: kullanılabilir.
- **Linux**: kullanılabilir; eklentiler WPE WebKit üzerinde çalışır (Flatpak içinde gelir; tar.gz sürümü sisteminizde kurulu WPE'yi kullanır ve bu bileşen eksikse roman kaynakları sayfası neyin eksik olduğunu ve neyin kurulması gerektiğini söyler).
- **iOS**: **kullanılamaz**. App Store inceleme kuralları gereği iOS sürümünde hiçbir çevrimiçi kaynak yoktur (manga, video veya roman kaynağı yok); kitaplık, yerel kitap okuma, sözcük arama ve kart oluşturma etkilenmez. iOS'ta web romanı okumak için bunları bir bilgisayarda EPUB olarak indirip içe aktarın ya da bilgisayardan [Fushi Interconnect](/faq/interconnect.tr) ile okuyun.

## 1. Adım: bir eklenti deposu ekleyin (Fushi hiçbirini içermez)

LNReader eklentileri, web sitelerinden içerik çeken üçüncü taraf komut dosyalarıdır; Fushi bunları sürdürmez. **Fushi hiçbir roman eklentisi deposu içermez**: liste ilk açtığınızda boştur ve güvendiğiniz bir depoyu kendiniz eklemeniz gerekir.

1. Alt çubukta **Göz at → Eklentiler** bölümünü açın ve üstte içerik türü olarak **Romanlar**'ı seçin. Kitaplar'ın “Eklentiler” alt sekmesi aynı sayfadır.
2. Üst bilgideki **Depolar**'a, ardından **Eklenti mağazası ekle**'ye dokunun.
3. Deponun dizin URL'sini yapıştırın. Bir LNReader deposunun dizini, deponun yazarı tarafından sağlanan bir JSON dosyasıdır (genellikle `plugins.min.json` adını taşır); adres yanlışsa veya içerik bir LNReader eklenti dizini değilse hata alırsınız ve hiçbir şey eklenmez. Fushi eklemeden önce “yalnızca güvendiğiniz depoları ekleyin” uyarısı verir — eklentiler cihazınızda çalışan ve sizin adınıza web sitelerini ziyaret eden komut dosyalarıdır, bu yüzden kaynağı bilinmeyen depolar eklemeyin.

Daha sonra bir depo güncellendiğinde **Mağazaları yenile**'ye dokunun; adresi değişirse **Depo adresini düzenle**'yi kullanın; artık gerekmiyorsa **Eklenti mağazasını kaldır**'ı seçin.

Uzun süredir kullananlar için bir not: eski sürümlerde resmî LNReader deposu yerleşik geliyordu. O dönemde bu depodan eklenti kurduysanız, yükseltmeden sonra sıradan bir depo girdisi olarak korunur ve kendi eklediğiniz herhangi biri gibi silebilirsiniz; hiç kullanmadıysanız artık görünmez.

Alt çubukta Göz at yok mu? “Göz at”, açıp kapatabileceğiniz bir özellik modülüdür; **Ayarlar → Gezinme ve ana sayfa → Özellik modülleri** altından etkinleştirin. Kitaplar sayfasındaki “Kaynaklar” ve “Eklentiler” alt sekmeleri bu anahtara bağlı değildir.

## 2. Adım: roman kaynaklarını kurun

Bir depo eklendikten sonra eklenti listesinde onun sunduğu eklentiler görünür. **Dil**'e göre filtreleyebilir (Japonca öğreniyorsanız Japonca'yı seçin) ve eklenti adlarında arama yapabilirsiniz.

- Tek bir eklenti için **Yükle**'ye, birkaçı için **Toplu yükle**'ye dokunun;
- Depoda daha yeni bir sürüm olduğunda **Güncelle**'ye ya da **Tümünü güncelle**'ye dokunun.

Kurulu eklentiler **Göz at → Kaynaklar** altında (“Romanlar”ı seçin) ve Kitaplar'ın “Kaynaklar” alt sekmesinde görünür. Sık kullandıklarınızı **En üste sabitle** ile sabitleyin; bir eklentinin oturum belirteci gibi kayıtlı verileri varsa ve bunları silmek istiyorsanız **Kaynak verilerini temizle**'yi kullanın (eklentinin kendisi kurulu kalır).

## 3. Adım: çevrimiçi arayın ve okuyun

Bir kaynağı açın:

- **Popüler / En yeni** sitenin sıralamalarına göz atmanızı sağlar, üstteki **Roman ara** ise eserleri anahtar sözcükle bulur; eklenti destekliyorsa **Filtreler** de vardır (tür, durum vb.).
- Bir esere dokunmak ayrıntı sayfasını açar: kapak, yazar, durum (Devam ediyor, Tamamlandı, Ara verildi…), özet ve tam **Bölümler** listesi.

Fushi okuyucusunda açmak için **Çevrimiçi oku**'ya dokunun. Bir eseri çevrimiçi ilk açtığınızda Fushi kitabı içindekiler ve kapakla birlikte kitaplığınızda oluşturur ve bir bölümün metnini web sitesinden yalnızca o bölüme geldiğinizde çeker, bu yüzden tüm kitap için beklemeniz gerekmez. Okuduğunuz bölümler önbelleğe alınır; çevrimdışıysanız ve henüz yüklenmemiş bir bölümü açarsanız “Bu bölüm henüz yüklenmedi” iletisini görürsünüz — çevrimiçi olduğunuzda bölümü yeniden açın.

Çevrimiçi okunan bir kitap, kitaplığınızdaki sıradan bir kitaptır: sayfalı / kaydırmalı / görsel roman kipleri, dikey ve yatay metin, yazı tipleri ve boyutlar çalışır ([Hangi okuma kipini kullanmalıyım?](/faq/reader-modes.tr) ve [Tipografi ayarları](/faq/reader-typography.tr) sayfalarına bakın); sözcük arama, kart oluşturma ve okuma istatistikleri de normal bir EPUB ile tamamen aynıdır — bkz. [Fushi'de EPUB hafif romanlarını nasıl okurum?](/faq/epub-reader.tr).

Bir eseri uzun süre takip etmek için ayrıntı sayfasında **Kitaplığa ekle**'ye dokunun; kitaplığınızdaki eserlerde ana düğme **Okumaya devam et** olur. Artık istemiyor musunuz? **Kitaplıktan kaldır**'a dokunun — bu, önbelleğe alınmış bölümleri ve okuma ilerlemenizi de siler.

## 4. Adım: bir bölüm aralığını EPUB olarak indirin

Çevrimiçi okuma web sitesine bağlıdır. Tamamen çevrimdışı olmak veya başka bir cihazda okumak için indirin:

1. **Bölümleri indir** iletişim kutusunu açmak için ayrıntı sayfasında **İndir**'e dokunun;
2. İlk ve son bölümü seçmek için aralık kaydırıcısını sürükleyin; kutuda “X–Y bölümleri (N) tek bir EPUB olarak kitaplığınıza kaydedilecek” yazar; tüm eser için **Tüm bölümler**'e dokunun;
3. **İndir**'e dokunun; ilerleme hangi bölümün çekildiğini, ardından “EPUB oluşturuluyor…” iletisini gösterir; bittiğinde kitaplığa eklendiği size bildirilir.

Aralığı doğrudan oradan başlatmak için listedeki bir bölümün yanındaki “Bu bölümden itibaren indir”e de dokunabilirsiniz.

Sonuç standart bir EPUB'dur: **her bölüm başlığı içindekiler listesine girer**, kapak ve bölüm içi çizimler pakete eklenir. Bundan sonra kendi içe aktardığınız bir kitaptan farksızdır — artık web sitesine bağlı değildir ve hatta bir sesli kitapla eşleştirebilirsiniz. İndirme sırasında bir bölüm başarısız olursa hangisi olduğu size söylenir, böylece oradan yeniden indirebilirsiniz; yarıda iptal etmek geride yarım kitap bırakmaz.

## Sık karşılaşılan durumlar

- **Site doğrulaması istemi**: web sitesi Cloudflare gibi bir insan doğrulaması kullanıyor ve eklentinin istekleri engellendi. Beliren “Site doğrulaması” düğmesine dokunun ve açılan sayfada doğrulamayı geçin; sonraki istekler sonucu otomatik olarak taşır. Fushi doğrulama sayfalarını asla arka planda açmaz — yalnızca düğmeye dokunduğunuzda açılır.
- **Site giriş gerektiriyor**: kaynak listesinin “⋯” menüsündeki veya eser sayfasının menüsündeki **Giriş yap**'a dokunun ve açılan sayfada oturum açın; eklentinin sonraki istekleri girişinizi otomatik olarak taşır. Masaüstünde ayrıca “Tarayıcıdan içe aktar” ile sistem tarayıcınızdaki bir oturumu Fushi tarayıcı uzantısı üzerinden getirebilirsiniz.
- **Kaynaklar sayfası henüz roman kaynağı olmadığını söylüyor**: hiçbir eklenti kurulu değil; önce “Eklentiler” altından birini kurun.
- **Eklenti listesi boş**: henüz hiçbir depo eklenmedi — 1. adıma bakın.
- **Hiçbir şey bulunamadı / bölümler yüklenmiyor**: genellikle web sitesi değişmiş ve eklenti buna yetişememiştir; deponun eklentiyi güncellemesini bekleyin ve “Güncelle”ye dokunun. Sitenin kendisinin çalışıp çalışmadığını görmek için ayrıntı sayfası menüsündeki “Web sitesinde aç”ı da kullanabilirsiniz.
- **Telif hakkı**: eklentiler yalnızca web sitelerine erişmenize yardımcı olur; içerik kaynak sitelerden gelir. Her sitenin kullanım koşullarına uyun ve yazarların kendi eserlerini yayımladığı platformları tercih edin.

Manga ve videonun da benzer çevrimiçi kaynak uzantıları vardır; nasıl çalıştıkları için bkz. [Mihon / Aniyomi uzantıları nedir?](/faq/mihon.tr). Fushi'yi henüz kurmadınız mı? [İndirme sayfasında](/tr/download) platformunuzu seçin.
