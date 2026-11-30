---
title: "Mihon / Aniyomi eklentileri nedir? Depo ekleyip kaynakları nasıl yüklerim?"
description: "Manga, video ve romanlar çevrimiçi kaynaklar için ortak bir eklenti sistemini paylaşır: manga için Mihon eklentileri, video için Aniyomi eklentileri (ikisi de APK), romanlar için LNReader eklentileri. Hepsi «Göz at → Kaynaklar → Eklentiler» altından yüklenir: Fushi hiçbir depo ile gelmez, bu yüzden önce kendiniz bir depo URL'si ekleyin (veya yerel bir APK içe aktarın), sonra listeden yükleyin. Windows, macOS, Linux ve Android'de kullanılabilir, iOS'ta kullanılamaz."
category: "Uzantılar (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: tr
---

Fushi'nin, hem manga hem video tarafından kullanılan, [Mihon](https://mihon.app/) ile uyumlu yerleşik bir eklenti sistemi ve romanlar için ayrı bir sistemi vardır:

- **Manga**: Mihon (Tachiyomi ailesi) manga kaynağı eklenti APK'larını yükleyin;
- **Video**: Aniyomi video kaynağı eklenti APK'larını yükleyin (extensions-lib 14–17); bölümler yerleşik oynatıcıda oynatılır;
- **Romanlar**: [LNReader](https://github.com/LNReader/lnreader-plugins) eklentilerini yükleyerek çevrimiçi okuyun veya bölümleri EPUB olarak rafınıza indirin.

Bir **eklenti**, bir veya daha fazla **kaynak** (belirli bir web sitesi için uyarlayıcılar) içeren tek bir APK'dır. Bir eklenti yüklediğinizde kaynakları çevrimiçi kaynak listesinde görünür; arama ve bölüm listelerinin alınması kaynak tarafından doğrudan siteden yapılır. Eklentiler Fushi tarafından sürdürülmez — topluluğun **eklenti depolarından** gelir.

**Windows, macOS, Linux ve Android desteklenir; iOS sürümünde App Store kuralları gereği çevrimiçi kaynak özellikleri yoktur.**

## Adım 1: eklenti listesini açın

Alt çubukta **Göz at → Kaynaklar**, sağdan **Eklentiler**'e geçin, sonra üstten romanlar / manga / video seçin. Manga kitaplığının, video kitaplığının ve rafın üstündeki «Kaynaklar» sekmesi aynı sayfadır.

Üçünün de **yerleşik eklenti deposu yoktur** (yeni kurulumda depo listesi boştur; yükseltmeden önce kullandığınız depolar silebileceğiniz sıradan girdiler olarak korunur). Bir kaynak yüklemek için başlıktaki **Depolar**'a dokunun ve iki yoldan birini seçin:

- **Eklenti mağazası ekle**: Mihon / Aniyomi uyumlu bir deponun URL'sini yapıştırın (genellikle `index.min.json` ile biten bir bağlantı). «This repository returned 0 extensions» çoğunlukla URL'nin eski biçimli bir dizine işaret ettiği anlamına gelir; deponun sağladığı yeni URL'yi kullanın.
- **Yerel APK içe aktar**: Bir kaynağın eklenti APK'sı zaten elinizde mi? Dosyayı doğrudan içe aktarın.

## Adım 2: bir kaynak yükleyin

Eklenti listesi **dile** göre filtrelenebilir (Japonca öğreniyorsanız Japonca için filtreleyin, genellikle `ja`) ve popülerliğe (indirme sayısı) göre sıralanabilir; her eklenti genişletilerek içerdiği kaynaklar gösterilir.

- **Yükle**'ye basın. Belirli bir imzalayıcının ilk eklentisinde, imzalayıcının SHA-256 değeriyle birlikte «Eklenti imzalayıcısına güvenilsin mi?» sorulur — eklentiler Fushi'nin izinleriyle kod çalıştırır, bu yüzden yalnızca güvendiğiniz kaynakları yükleyin.
- Emin değil misiniz? Önce **Önizleme** yapın: kaynağı yüklemeden önce çalıştırır ve arama sonuçlarını ile bölüm listelerini gösterir; önizleme salt okunurdur, siz yüklemeyi seçene kadar kitaplığınıza hiçbir şey yazmaz.
- Birden fazlası mı? **Toplu yükle**'yi kullanın; depoda daha yeni sürümler varsa **Tümünü güncelle**.

Yüklenen kaynaklar **Göz at → Kaynaklar → Kaynaklar** altında görünür; kullanmadığınız eklentileri devre dışı bırakın veya kaldırın. Kalite ve dil gibi tercihler her eklentinin kendi «Kaynak tercihleri» bölümündedir.

## Yüklendikten sonra

- Manga: bul → çevrimiçi oku veya rafa ekle → metni tanı, bkz. [Mangayı çevrimiçi nasıl okurum ve kart oluşturmak için metni OCR ile nasıl tanırım?](/faq/manga-online.tr)
- Video: bul → bir bölüme dokun → oynat, bkz. [Bir video kaynağı üzerinden animeyi nasıl akış olarak izlerim?](/faq/anime-online.tr)
- Romanlar: eserin sayfasında «Çevrimiçi oku» veya bir bölüm aralığını tek bir EPUB olarak rafınıza «İndir».

## Sık karşılaşılan durumlar

- **Site doğrulaması**: Bazı siteler Cloudflare arkasındadır ve bir doğrulama sayfası gösterir; içeride bir kez geçin, yükleme otomatik olarak devam eder.
- **Giriş gerektiren siteler**: Kaynakta «Giriş yap» vardır — sitede oturum açın ve oturumu korumak için «Bitti»'ye dokunun; masaüstünde zaten oturum açtığınız bir oturumu «Tarayıcıdan içe aktar» ile de alabilirsiniz.
- **Hiçbir şey bulunamadı / yükleme başarısız**: Önce sitenin kendisinin açılıp açılmadığını kontrol edin. «Kaynak verilerini temizle», eklentiyi kaldırmadan bir kaynağın tercihlerini ve çerezlerini temizler.
- **Eklenti güncellemeleri**: Depoda daha yeni bir sürüm varsa eklenti listesi bunu işaretler — güncelle'ye basın (manga eklentisi güncelleme hatırlatıcısı açıksa güncelleme merkezi de bildirir); depo URL'sini değiştirmek yüklü eklentileri etkilemez.
