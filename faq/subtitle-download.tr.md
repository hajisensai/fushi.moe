---
title: "Anime için Japonca altyazıyı nasıl bulurum? Fushi altyazı arayıp indirebilir mi?"
description: "Evet. Oynatıcının altyazı menüsünde \"Çevrimiçi altyazı ara\"ya dokunun; Fushi Jimaku, OpenSubtitles, SubDL ve AJATT altyazı kütüphanesinde aynı anda arar, dosyaları bölümlerle eşleştirir ve bir sezonun tamamını toplu olarak indirebilir; indirilen altyazılar videonun gömülü altyazı kanalına otomatik hizalanır ve sözcük arama ile Fushi tekrarına ya da Anki'ye kart yapmaya hazır olur."
category: "Video"
order: 84
date: 2026-11-30
lang: tr
---

Animeyle Japonca öğrenirken altyazı her şeyden önce gelir: sözcüklere dokunup anlamına bakmak ve satır satır kart oluşturmak ancak Japonca altyazıyla mümkündür. Ham videolarda çoğunlukla Japonca altyazı bulunmaz, bu yüzden ayrı bir harici altyazı gerekir. Fushi tüm zinciri — bul → indir → bölümlerle eşleştir → zamanlamayı hizala — oynatıcının içine yerleştirir; böylece sitelerde dolaşıp dosyaları indirmek, açmak ve yeniden adlandırmak zorunda kalmazsınız.

Bu yazıda nasıl kullanılacağı, hangi kaynakların olduğu ve her birinin neye ihtiyaç duyduğu, ayrıca indirilen bir altyazının zamanlaması bozuksa ne yapılacağı anlatılır. Hiçbir yerde Japonca altyazı yoksa son çare olarak [konuşma tanımayla altyazı oluşturabilirsiniz](/faq/asr-subtitles.tr).

## Önce altyazı kaynaklarını ayarlayın

Altyazı kaynakları tek bir yerden ayarlanır: **Ayarlar → Çevrimiçi hizmetler → Altyazı kaynakları**. Dört kaynak vardır:

| Kaynak | Ne için uygun | Neye ihtiyaç duyar |
|---|---|---|
| **Jimaku** | Anime ve Japon dizi/filmleri için Japonca altyazı — öğrenenler için ilk tercih | Ücretsiz bir API anahtarı: Jimaku'ya kaydolun veya giriş yapın, hesap sayfasından (jimaku.cc/account) bir anahtar oluşturup yapıştırın |
| **OpenSubtitles** | Film ve diziler için çok dilli altyazı | Uygulamaya yerleşik bir API anahtarı vardır, bu yüzden kutudan çıktığı gibi çalışır; isterseniz kendi hesabınızla giriş yaparak kişisel indirme kotanızı kullanabilir veya kendi anahtarınızı girebilirsiniz; istediğiniz dilleri virgülle ayrılmış kodlar olarak yazabilirsiniz, örn. `ja,en` |
| **SubDL** | Film ve diziler için İngilizce ve çok dilli altyazı, IMDb / TMDB kimliğiyle eşleştirilir | Ücretsiz bir API anahtarı (subdl.com/panel/api); indirmeler IP başına anonim günlük kota kullanır |
| **AJATT** | Ücretsiz bir Japonca altyazı kütüphanesi (kitsunekko yansısı) | Hiçbir şey — varsayılan olarak açıktır; altyazı dosyaları GitHub'dan indirilir |

Her kaynağın kendi anahtarı vardır; kapalıysa bir anahtar girilmiş olsa bile aranmaz. Ayrıca **Ayarlar → Video → Altyazılar → Getirme ve hizalama** altında "**Altyazı arama dili**" bulunur: varsayılan olarak videonun kendi dilini (ses kanalı / çekilen üst veri) izler; her zaman bir dili öncelemek için o dili seçin — Japonca öğreniyorsanız Japonca'yı seçin, Japonca sonuçlar en üstte sıralanır.

API kimlik bilgileri yedeklerle birlikte asla dışa aktarılmaz; [Fushi Interconnect](/faq/interconnect.tr) kullanıyorsanız, eşleşmiş cihazlara senkronize edilebilir, böylece diğer cihazda yeniden girmeniz gerekmez.

## Oynatıcıda tek bir bölüm için altyazı arama

1. Bölümü açın, oynatıcının **altyazı** menüsüne gidin, tam ekran altyazı arama sayfasını açmak için **Çevrimiçi altyazı ara**ya dokunun ve **Bu bölüm** kapsamını seçin.
2. Dizi adı ve bölüm, başlıktan ve çekilen üst veriden önceden doldurulur; gerekirse düzeltin: eserin adını **Dizi adı** alanına yazın (Japonca, İngilizce veya romaji deneyin) ve tüm bölümleri listelemek için **Bölüm (isteğe bağlı)** alanını boş bırakın.
3. Jimaku önce **Seri**yi AniList'te doğrular, böylece aynı ada sahip farklı sezonlar karışmaz; doğrulayamazsa sonuçların doğrudan başlıkla arandığı ve dizinin diğer sezonlarını içerebileceği uyarısını verir.
4. **Altyazı bul**'a dokunun, aşağıdan bir kaynak girdisi seçin, sonra indirmek için sonuçlardan bir dosya seçin. Sonuçlar **Dil** ve türe göre süzülebilir; sürüme göre süzmek için **Sonuçları filtrele (ör. WEBRip, BD)** alanına bir anahtar sözcük yazabilirsiniz.
5. İndirme bitince altyazı bölüme eklenir ve seçilir; harici altyazı altyazı kanalı listesinde görünür ve sözcüklere dokunarak anlamlarına bakabilirsiniz.

İpucu: altyazı siteleri aynı yapım için genellikle hem **BD** hem **WEB** zamanlaması sunar; videonuzun sürümüne uyanı seçmek hizalama işinin büyük kısmını kurtarır ([yayın adları nasıl okunur](/faq/release-names.tr)). Fansub gruplarının yayımladığı **sezon paketleri** de çalışır: Fushi bu bölümü paketten bölüm numarasına göre çıkarır. ZIP paketleri doğrudan açılır; RAR / 7z paketleri henüz açılamaz — siteden indirin, elle çıkarın ve dosyayı **Altyazı dosyası içe aktar…** ile ekleyin.

## Bir sezonun tamamını tek seferde toplu indirme

Bir diziyi baştan sona izlerken bölüm bölüm aramaya gerek yoktur. Altyazı arama sayfasında kapsamı **Tüm koleksiyon**a geçirin (kütüphanedeki bir koleksiyonun sağ tık menüsünde ve koleksiyon ayrıntı sayfasında da **Koleksiyon için altyazı getir** girdisi vardır):

- Diziyi bağlayın ve bir altyazı kaynağı seçin; Fushi her bölümü dosya adındaki bölüm numarasına göre bir altyazı dosyasıyla eşleştirir ve sezon paketi altyazılarını otomatik olarak böler;
- Her bölümü indirip eklemek için **Tümünü indir**e dokunun; bittiğinde kaç tanesinin getirildiğini bildirir;
- **Koleksiyon altyazı ayarları** yalnızca bu eser için bir **Varsayılan altyazı dili** (boş = videonun kendi dilini izle) ve bir **Tercih edilen sürüm** belirlemenizi sağlar — toplu indirmeler önce o sürümü seçer, böylece bir bölüm BD, sonraki WEB olmak yerine tüm sezon aynı zamanlamayı paylaşır.

## Elle aramak istemiyorsanız: otomatik altyazılar

İki otomatik yol vardır; ikisi de yalnızca bir altyazı kaynağı ayarlandıktan sonra etkindir:

- **Anime indirmeleriyle gelen altyazılar**: Fushi ile [anime indirirken](/faq/anime-download.tr) altyazıları dahil etmeyi seçerseniz, indirmeden sonra Japonca altyazılar Jimaku'dan eşleştirilir ve bölüm bölüm eşlenir.
- **Taramadan sonra altyazıları otomatik getir**: **Ayarlar → Video → Altyazılar → Getirme ve hizalama** altında "Taramadan sonra altyazıları otomatik getir" açıksa, [tarama](/faq/scraping.tr) sonrasında hâlâ altyazısı olmayan videolar, ayarladığınız çevrimiçi altyazı kaynaklarından otomatik olarak bir altyazı alır. Mevcut bir altyazının **üzerine asla yazmaz**.

## İndirilen altyazı senkron değil: gömülü kanala hizalayın

Harici bir altyazı tam olarak sizin video dosyanız için hazırlanmamıştır; bu yüzden birkaç saniye erken ya da geç olması olağandır. Birçok videonun, satır başlangıçları bu videoyla tam hizalı kendi metin altyazı kanalı bulunur (İngilizce ya da Çince olsa bile) ve Fushi bunu referans olarak kullanır:

- **Otomatik**: **Getirme ve hizalama** altındaki **İndirilen altyazıları otomatik hizala** (varsayılan olarak açık) indirilen altyazıları videonun kendi altyazı kanalına hizalar — yalnızca kanıt güçlüyse değişiklik yapar, aksi hâlde altyazıyı olduğu gibi bırakır;
- **Elle**: oynatma sırasında altyazı menüsünden **Altyazı tezgâhı**nı açın ve araçları altındaki **Gömülü altyazılara hizala**ya dokunun. Eşleşirse yeni, hizalanmış bir altyazı kaydedilir (orijinale dokunulmaz); sonuç belirsizse bir iletişim kutusu önerilen kaymayı gösterir ve karar vermenizi sağlar; eşleşmezse (yanlış bölüm, farklı kurgu) size bildirir ve her şeyi olduğu gibi bırakır;
- Bu altyazı indirme sırasında otomatik hizalandıysa aynı düğme **Orijinali geri yükle** seçeneğini sunar ve orijinal zamanlamayı yeni bir altyazı olarak geri getirir.

Videoda referans olarak kullanılacak bir metin altyazı kanalı yoksa satır satır düzeltmek için senkron kaydırıcısını, **Altyazıyı otomatik hizala**yı, **Dalga formu hizalama**yı veya **Konuşma modeliyle yeniden zamanla**yı kullanın — bkz. [altyazılar görüntüyle uyuşmuyor](/faq/subtitle-sync.tr).

## Sık karşılaşılan durumlar

- **Arama hiçbir altyazı kaynağının ayarlanmadığını ya da tüm çevrimiçi altyazı kaynaklarının kapalı olduğunu söylüyor**: **Ayarlar → Çevrimiçi hizmetler → Altyazı kaynakları**na gidip en az birini açın. Sadece denemek için AJATT ve OpenSubtitles'a hiçbir şey girmek gerekmez.
- **Bir kaynak "API anahtarını reddetti"**: anahtar yanlış ya da süresi dolmuş; o hizmette yenisini oluşturup tekrar yapıştırın.
- **"N. bölüm için altyazı bulunamadı"**: tüm sonuçları görmek için bölüm alanını temizleyin — bazı altyazı dosyalarında bölüm numarası yoktur ve Fushi, deneyebileceğiniz etiketsiz dosyalar olduğunu bildirir; ya da başlığın başka bir yazımını (Japonca özgün / İngilizce) ya da başka bir kaynağı deneyin.
- **Sonuçlar başka bir sezona ait**: dizi alanında doğru sezonu seçin veya sezonu dizi adına ekleyin.
- **Referans olarak yanında Çince / İngilizce istiyorsunuz**: birini ikincil altyazı olarak indirin — bkz. [ikincil (iki dilli) altyazıyı köprü olarak kullanma](/faq/secondary-subtitle.tr).
- **Yerelde zaten bir altyazı dosyanız var**: aynı klasörde aynı adı taşıyan harici altyazı otomatik algılanır; farklı adlı dosyalar için altyazı menüsündeki **Altyazı dosyası içe aktar…** seçeneğini kullanın. Altyazı biçimleri arasındaki farklar için bkz. [altyazı biçimleri](/faq/subtitle-formats.tr).
- **Görüntüye gömülü Çince altyazılar Japonca olanları engelliyor**: **Ayarlar → Video → Altyazılar** altındaki "Gömülü altyazılar" grubunda "Altyazı maskesi"ni açın ve konumlandırmasını **Akıllı** yapın; cihaz üzerindeki OCR'ı kullanarak gömülü metni yalnızca ekranda metin varken örter.

Fushi'yi henüz edinmediyseniz [indirme sayfasından](/tr/download) alabilirsiniz.
