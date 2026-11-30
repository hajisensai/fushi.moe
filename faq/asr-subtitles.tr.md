---
title: "Animemin / videomun Japonca altyazısı yok — konuşma tanıma bunları oluşturabilir mi?"
description: "Evet. Fushi oynatıcısında altyazı menüsü → “Altyazı tezgâhı” → “Altyazı oluştur”, tüm bölüm üzerinde cihazdaki bir konuşma modelini çalıştırır ve dokunarak sözcük arayabileceğiniz, Anki kartı oluşturabileceğiniz metin altyazıları üretir. Hiçbir şey yüklenmez; ilk çalıştırmada bir model indirilir (Japonca video modeli için yaklaşık 625 MB) ve beş platformun hepsinde çalışır — yalnızca yerel videolarda değil, çevrimiçi akışlarda, web videolarında, DVD / Blu-ray'de ve kütüphane dışındaki dosyalarda da."
category: "Video"
order: 83
date: 2026-11-30
lang: tr
---

Animeyle Japonca öğrenmek için ideal birleşim “orijinal video + Japonca altyazı”dır: dokunarak sözcük arayabildiğiniz ve repliğin orijinal sesi ile görüntüsünü taşıyan kartlara dönüştürebildiğiniz altyazılar. Ancak pek çok videonun hiçbir yerde Japonca altyazısı yoktur — az bilinen eski diziler, dramalar, eğlence programları, YouTube'dan kaydedilmiş röportajlar, kendi kaydettiğiniz dersler. Fushi'nin yanıtı, cihazın kendisinin “dinlemesine” izin vermektir: cihazdaki bir konuşma tanıma (ASR) modeli bölümün tüm diyaloğunu zaman damgalı bir metin altyazısına dönüştürür; bunu herhangi bir harici altyazı gibi kullanırsınız.

Kısa yanıt: **işe yarıyor, tamamen cihazınızda çalışıyor ve hiçbir ses yüklenmiyor**; bedeli ilk seferde bir model indirmek, bölüm başına biraz beklemek ve insan yapımı bir altyazıdan daha düşük doğruluktur. Hazır bir altyazı varsa [önce onu bulun](/faq/subtitle-download.tr) — daha hızlı ve daha doğrudur; bulunacak bir şey yoksa yazıya dökün.

## Oynatıcıdan altyazı oluşturma

1. Videoyu açın, oynatıcının **altyazı** menüsüne (altyazı parçaları grubu) gidin ve **Altyazı tezgâhı**'na dokunun. 3.4.0'dan beri bu, beş platformda da tam ekran bir sayfadır: bir yanda referans malzemeler (geçerli kare, tüm altyazının satır satır tablosu, aynı andaki diğer dillerdeki altyazılar), diğer yanda araçlar bulunur.
2. Araçların en üstünde **Altyazı oluştur** bulunur; seçenekleri doğrudan tezgâhın içine yerleştirilmiştir:
   - **Hedef**: geçerli bölüm;
   - **Altyazı dosyasını kaydet**: varsayılan olarak açıktır; videonun yanına `<video adı>.<dil>.srt` yazar, böylece diğer oynatıcılar da kullanabilir (yanına yazılamayan çevrimiçi akışlar, diskler ve diğer kaynaklarda Fushi'nin kendi altyazı klasörüne gider);
   - **Dil**: yalnızca **Japonca** ve **Mandarin Çincesi**; Fushi, videonun içerik dilinden, ses parçası etiketlerinden veya çekilen meta verilerden birini önceden seçer;
   - **Konuşma modeli**: bu dilin video konuşma modelinin indirilip indirilmediği; indirilmediyse **Modeli indir**'e dokunun;
   - **Bölümleme**: aşağıdaki ““Japonca video altyazıları” altındaki MOSS ne işe yarar?” bölümüne bakın;
   - **Yapay zeka ile düzeltme**: aşağıya bakın.
3. **Başlat**'a dokunun. Panel ilerlemeyi aşama aşama gösterir; ortasında **İptal** diyebilirsiniz, **Devam** ise daha sonra tamamlanmış adımlardan sürdürür.
4. Bittiğinde altyazı eklenir ve harici altyazı olarak seçilir, altyazı parçası listesinde yeni bir giriş görünür. Bir sözcüğü aramak için altyazıdaki sözcüğe dokunun, [kart oluşturmak](/faq/first-card.tr) için artı işaretine dokunun.

Bazı durumlarda (örneğin geçerli Blu-ray başlığının sesi okunamadığında) tezgâh gömülü seçenekleri göstermez, yalnızca bir **Altyazı oluştur** satırı gösterir; ona dokunmak nedenini açıklar ya da aşağıda anlatılan yazıya dökme panelini doğrudan açar.

### Japonca veya Mandarin değil mi? “Altyazı dosyasını kaydet”i kapatın

**Altyazı dosyasını kaydet** kapalıyken Altyazı oluştur yalnızca **Hedef**, **Altyazı dosyasını kaydet** ve **Yapay zeka ile düzeltme**'yi tutar ve **Başlat**, **Cihaz üzerinde yazıya dökme** panelini açar. Bu yol Fushi içinde kullanım içindir ve daha fazla konuşma dilini ve motorunu destekler; sonrasında yine de yazıya dökme panelindeki **Altyazı dosyasını dışa aktar** ile bir dosya kaydedebilirsiniz:

- **Konuşma dili**: videoda konuşulan dil. Yanlış dil seçmek anlamsız metin üretir ve başarısızlığın en yaygın nedenidir;
- **Model**: her dilin varsayılan bir modeli vardır; açılır liste, “Özel — bu dil için en doğru” mu yoksa çok dilli mi olduğunu, telefonlara mı masaüstüne mi uygun olduğunu ve indirme boyutunu söyler;
- **Hızlandırma**: varsayılan olarak “Otomatik” ya da “Yalnızca CPU”.

Model henüz indirilmediyse **Modeli indir**'e, ardından **Yazıya dökmeyi başlat**'a dokunun. Panel ilerlemeyi, geçen süreyi, tahmini kalan süreyi ve gerçek zamana göre hızı gösterir. Ortasında **Duraklat** diyebilirsiniz; ilerleme denetim noktalarında kaydedilir ve **Yazıya dökmeye devam et** daha sonra baştan başlamak yerine kaldığı yerden sürdürür. Oluşturulan altyazı bölüm başına kaydedilir, bu yüzden bir sonraki açışınızda yerindedir.

Yazıya dökme panelinin model listesinde ayrıca **Bulut (Whisper API)** vardır: sesi, “Ayarlar › Yapay zeka” içinde “Bulutta yazıya dökme”ye atadığınız sağlayıcıya yükler ve bunun ücretini o sağlayıcı size keser; seçmezseniz hiçbir ses yüklenmez.

**Yapay zeka ile düzeltme** isteğe bağlıdır. Altyazı dosyasını kaydet açıkken önce eserdeki özel adların bir sözlüğünü oluşturur, sonra adları ve yanlış duyulan sözcükleri düzeltir ve noktalama ekler; kayıt kapalıyken yapay zeka, yazıya dökmeden sonra yazım hatalarını ve noktalamayı düzeltir. İkisi de satır sayısını ve zamanlamayı değiştirmez; ikisi de tanınan metni “Ayarlar › Yapay zeka” içinde “Altyazı düzeltme”ye atadığınız sağlayıcıya gönderir ve ilk açışınızda neyi gönderdiklerini açıklar; kapalı bırakırsanız hiçbir şey yüklenmez.

Hangi videolar çalışır: her yerel video dosyası; 3.4.0'dan beri ayrıca çevrimiçi akışlar, web sayfalarında oynayan videolar, DVD / Blu-ray diskleri ve kütüphanede olmayan dosyalar — Fushi bölümün tüm sesini alır ve altyazıyı yerelde oluşturur.

Başka bir cihazdaki videoyu [Fushi Interconnect](/faq/interconnect.tr) üzerinden izlediğinizde iki durum vardır:

- **Altyazı dosyasını kaydet açık** (varsayılan): oluşturmanın tamamı videonun bulunduğu ana makinede çalışır ve panel “`<ana makine>` üzerinde çalışır” der. Konuşma modeli, MOSS ve yapay zeka ile düzeltme ana makineye aittir (yapay zeka ile düzeltme, ana makinede “Altyazı düzeltme”ye atanan sağlayıcıyı kullanır); altyazı ana makinede videonun yanına yazılır, ardından geri alınır ve sizin tarafınızda harici altyazı olarak eklenir. Ana makinedeki Fushi çok eskiyse panel önce ana makineyi güncellemenizi ister.
- **Altyazı dosyasını kaydet kapalı**: ana makine bölümün geçerli ses parçasının tamamını kesip gönderir ve bu cihazdaki yazıya dökme panelinde yazıya dökülür.

Ayrıca video nerede olursa olsun, eşleşmiş bir Interconnect ana makinesi yazıya dökme sunuyorsa, yazıya dökme paneline bir **Şurada çalıştır** seçimi eklenir: **Bu cihaz** veya sesi yazıya dökmesi için o ana makineye veren “`<ana makine>` (interconnect ana makinesi)”.

## Altyazı tezgâhındaki diğer araçlar

- **İki dilli altyazılardan Japoncayı ayıkla**: elinizde yalnızca Çince–Japonca iki dilli bir altyazı varsa, yalnızca Japonca satırları yeni bir altyazı olarak kaydeder ve ona geçer; orijinale dokunmaz;
- **Konuşma modeliyle yeniden zamanla**: her satırı sesine göre zamanlar, aşağıdaki “Yeniden zamanlama”ya bakın;
- **Gömülü altyazılara hizala**: harici bir altyazıyı videonun kendi metin altyazı parçasına hizalar.

Görüntüye gömülü Çince altyazılar engel oluyorsa, **Ayarlar → Video → Altyazılar** içindeki “Gömülü altyazılar” grubunda yer alan “Altyazı maskesi” bunları örtebilir; **Akıllı** konumlandırma modunda cihazdaki OCR ile gömülü metni bulur ve yalnızca ekranda metin varken örter; Fushi'nin kendi altyazıları maskenin üstünde görünmeye devam eder.

## Modeller ne kadar büyük ve nerede duruyor

Modeller dile göre ayrılmıştır; yalnızca kullandıklarınızı indirirsiniz:

- **Japonca** video, Japonca'ya özel bir model olan NVIDIA Parakeet TDT-CTC 0.6B ja'yı kullanır: anime gibi müzik ve ses efektleriyle karışık seslerde okuma hata oranı ReazonSpeech'inkinin kabaca yarısıdır. Kullanılabilir GPU'su olmayan telefonlar ve bilgisayarlar int8 nicemlenmiş sürümü çalıştırır, yaklaşık 625 MB'dir; en az 4 GB video belleğine sahip bir GPU'lu Windows'ta fp32 sürümü kullanılır, yaklaşık 2,5 GB'dir. ReazonSpeech'in k2-v2 modeli (int8 olarak yaklaşık 160 MB), sesli kitaplar gibi temiz konuşma için Japonca modeldir.
- **İngilizce, Mandarin, Kantonca, Korece, Rusça, Vietnamca ve Tayca**'nın her birinin özel bir modeli vardır.
- **Almanca, İspanyolca, Fransızca, İtalyanca, Felemenkçe, Portekizce, Türkçe, Endonezce ve Arapça** tek bir çok dilli modeli paylaşır (Omnilingual, 1 GB civarı) — geniş kapsam, ancak dil başına özel modelden daha az doğru; yazıya dökme paneli bunu “Büyük — masaüstü GPU'sunda en iyisi” olarak işaretler.

İndirilen modeller **Ayarlar → Modeller → Konuşma tanıma modelleri** altında yönetilir: her dil için indirilip indirilmediği ve ne kadar yer kapladığı, ne kadar gerektiği veya kısmen indirildiği gösterilir. Yer açmak için kullanmadıklarınızı silin; o dili bir sonraki yazıya dökişinizde yeniden indirmeniz istenir. Bir model dosyası bozulur ve okunamazsa Fushi onu otomatik olarak kaldırır ve yeniden indirmenizi ister. Bir indirme başarısız oluyorsa veya hiç bitmiyorsa, [bir model inmiyor](/faq/model-download.tr) yazısına bakın.

Modellerle uğraşmayı seviyorsanız yazıya dökme paneli ayrıca **Yerel model ekle…** sunar: bir sherpa-onnx dışa aktarımı içeren klasörü seçin (encoder / decoder / joiner üçlüsü veya tek bir CTC modeli ve tokens.txt). Dosyalar olduğu yerde kalır ve kopyalanmaz.

## Bir bölüm ne kadar sürer

Cihaza ve hızlandırmaya bağlıdır. Kabaca:

- **Ayrık GPU'lu Windows**: Otomatik, fp32 modelini GPU'da (DirectML) çalıştırır; en hızlı birleşimdir. Yazıya dökme paneli “… üzerinde çalışıyor” der, böylece GPU'nun mu CPU'nun mu kullanıldığını görürsünüz ve GPU kullanılamayıp CPU'ya dönüldüğünde bunu söyler;
- **macOS / GPU'suz Windows / Linux**: Otomatik, CPU'da int8 kullanır; bu yeterince hızlıdır. macOS ayrıca **CoreML (FP32)** hızlandırma seçeneği sunar, ancak testlerde Japonca modelde CPU'dan mutlaka daha hızlı çıkmadığı için varsayılan değildir;
- **Android / iOS**: hafif Japonca model telefonlarda da çalışır, ancak belirgin biçimde daha yavaştır ve daha fazla pil harcar, ısınır — şarja takıp çalışmasına izin verin. Büyük çok dilli model “Büyük — telefonlarda çalışır, ancak yavaş” olarak işaretlenir.

Yazıya dökme panelindeki “×N hız” değeri, sesin süresine göre anlık hızdır; ne kadar bekleyeceğinizi bir bakışta söyler.

iOS 26 / macOS 26'da model listesinde ayrıca **Sistem konuşması (Apple)** bulunur: Fushi'nin modelini indirmek yerine sistemin kendi konuşma modelini kullanır; ancak bir dili ilk kullandığınızda sistem yine de kendi dil varlıklarını indirir (sistem tarafından tutulur ve uygulamalar arasında paylaşılır). Bu motor dosyanın ortasında duraklatılamaz; durdurmak geçerli dosyanın ilerlemesini atar.

## Ne kadar doğru ve ne zaman kötüleşir

Konuşma tanıma insan transkripsiyonu değildir — beklentilerinizi ona göre ayarlayın:

- **Net diyalog ve sakin müzik** içeren sahneler (günlük yaşam animeleri, diziler, röportajlar, podcast tarzı içerik) doğru çıkar; gündelik sözcükler temelde doğrudur ve sözcük arama ile kart oluşturma için fazlasıyla yeterlidir;
- **Yoğun müzik ve ses efektli** sahneler (savaşlar, OP / ED, araya giren şarkılar) satır atlamaya veya karakterleri yanlış yazmaya eğilimlidir;
- **Üst üste binen konuşma, bağırma, lehçeler ve mırıldanma** da kötü etkiler;
- İsimler, özel adlar ve uydurma sözcükler çoğunlukla eş sesli bir yazımla yazılır — zaten bunları arayamazdınız, bu yüzden pek önemi yoktur;
- Şarkılardan fazla bir şey beklemeyin.

Pratik ipuçları:

- **Doğru dili seçin** — “anlamsız çıktı”nın olağan nedeni yanlış dildir;
- Birden çok ses parçalı Blu-ray / filmlerde önce oynatıcıyı Japonca parçaya geçirin; Fushi o anda seçili ses parçasını yazıya döker;
- Kart oluşturmadan önce satırın duyduğunuzla eşleştiğini kontrol edin; yanlış bir karakter varsa tanıma hatasını ezberlemek yerine kaydetmeden önce kart düzenleyicide düzeltin;
- Oluşturulan bir altyazıdaki satırlar konuşma aralarına göre kesilir, bu yüzden uzunlukları insan yapımı bir altyazıdan farklıdır — bu normaldir.

## “Japonca video altyazıları” altındaki MOSS ne işe yarar?

Konuşma modeli bir bölümü yazıya dökmeden önce sesin kısa parçalara bölünmesi gerekir. Bu adıma **bölümleme** denir. Nasıl yapılacağını **Ayarlar → Modeller → Japonca video altyazıları** altında seçersiniz; oluşturma panelinde de aynı **Bölümleme** seçimi vardır:

- **Kayan pencere**: sesi sabit 15 saniyelik pencerelere böler. Her cihazda çalışır, ancak kesimler kimin konuştuğunu ve cümlenin nerede bittiğini umursamaz;
- **MOSS**: ayrı bir model olan MOSS-Transcribe-Diarize (audio.cpp ile çalışır) önce bölümün tamamını dinler ve onu konuşmacı etiketli cümlelere ayırır; ardından Japonca video modeli Parakeet bunları tek tek yazıya döker. MOSS'un kendi duyduğu metin ikinci bir taslak olarak saklanır; yapay zekâ düzeltmesi açıksa onunla karşılaştırır;
- **Otomatik** (varsayılan): bu bilgisayar MOSS'u çalıştırabiliyorsa ve MOSS dosyaları indirilmişse MOSS'u, aksi halde kayan pencereyi kullanır; panel MOSS'un neden kullanılmadığını söyler (örneğin “MOSS kullanılamıyor: MOSS modeli indirilmedi”). **MOSS**'u açıkça seçerseniz ve çalışamazsa, oluşturma sessizce başka bir yönteme geçmek yerine hatayla durur.

MOSS yalnızca Japonca için değildir: oluşturma panelindeki **Dil** seçeneğinin ikisini de, **Japonca** ve **Mandarin Çincesi**'ni bölümler. Mandarin Çincesi'nde MOSS'un kestiği cümleleri Parakeet yerine X-ASR zipformer modeli yazıya döker.

Neden değer: 12 anime bölümünde yapılan testlerde kayan pencereden MOSS bölümlemesine geçmek tek başına en büyük doğruluk kazancı oldu (yapay zekâ düzeltmesinden önceki okuma hata oranı yaklaşık %14'ten yaklaşık %11'e düştü) ve satırlar diyalogun bölündüğü yerden bölünür.

Hangi cihazlar kullanabilir:

- **NVIDIA ekran kartlı Windows**: RTX 20 serisi veya daha yenisi, R580 veya daha yeni sürücüyle; Otomatik bunu CUDA üzerinde çalıştırır;
- **Linux (x64)**: bir GPU algılandığında Otomatik bunu Vulkan üzerinde çalıştırır;
- AMD veya Intel ekran kartlı Windows'ta **MOSS arka ucu** altından Vulkan'ı elle seçebilirsiniz (denenmedi) ya da CPU'yu;
- **macOS, Android ve iOS**'ta MOSS yoktur ve her zaman kayan pencere kullanılır. Oluşturma eşleştirilmiş bir ana makinede çalışıyorsa (panel “… üzerinde çalışır” der), MOSS'un kullanılıp kullanılmayacağı o ana makinenin ekran kartına bağlıdır.

MOSS ayrı bir indirmedir ve konuşma tanıma modeliyle gelmez: **Ayarlar → Modeller → Japonca video altyazıları** altında ya da oluşturma panelindeki **Bölümleme** bölümünde **MOSS'u indir**'e dokunun. CUDA'lı Windows'ta CUDA çalışma zamanı dahil yaklaşık 2 GB, Vulkan veya CPU ile yaklaşık 1,2 GB'dir. Kullanmayı bırakırsanız **MOSS dosyalarını sil** yeri boşaltır.

## Zaten bir altyazınız var ve sadece senkronu mu kaymış? “Yeniden zamanlama”yı kullanın

Zamanlaması videonun bu sürümüyle uyuşmayan bir Japonca altyazınız varsa (BD ve WEB kesimleri ya da zamanla daha da kayan kare hızı farkı), baştan yazıya dökmenize gerek yok. Altyazı tezgâhındaki **Konuşma modeliyle yeniden zamanla**, bölümü dinler ve her satırın zamanlamasını düzeltmek için tanımayı referans olarak kullanır — **metnin tek bir karakterini veya sırasını değiştirmeden** — ve sonucu yeni bir altyazı olarak kaydeder, özgün dosyaya dokunmaz. Yalnızca birkaç satır eşleşirse, konuşulan dili ve bu altyazının bu bölüme ait olup olmadığını kontrol etmenizi söyler. Zamanlamayı düzeltmenin daha fazla yolu: [altyazılar görüntüyle uyuşmuyor](/faq/subtitle-sync.tr).

## Sesli kitaplar aynı yazıya dökmeyi kullanır

Aynı cihaz üstü yazıya dökme sesli kitaplara da güç verir: bir sesli kitabı içe aktarırken cihazda altyazı oluşturabilirsiniz; bunlar daha sonra satır satır vurgulama için metinle hizalanır — bkz. [sesli kitaplar nasıl çalışır](/faq/audiobook.tr).

Henüz Fushi'niz yoksa [indirme sayfasından](/tr/download) edinin; cihaz üstü yazıya dökme Android, iOS, Windows, macOS (Apple Silicon) ve Linux'ta çalışır.
