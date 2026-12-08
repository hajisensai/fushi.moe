---
title: "Bir konuşma tanıma modeli, MOSS veya yerel TTS motoru inmiyor — ne yapmalı?"
description: "İndirmeye yeniden dokunun, kaldığı yerden devam eder; hiçbir şey baştan başlamaz. Asıl neden hata metninde (konuşma tanıma modelleri, MOSS) veya kurulum günlüğünde (yerel Irodori-TTS, VOICEVOX, AivisSpeech) yazar. Hata bir sertifikadan, el sıkışmadan veya CERTIFICATE_VERIFY_FAILED'den söz ediyorsa, olağan nedenler antivirüsün HTTPS / web taraması ya da yanlış sistem saatidir."
category: "Sorun giderme"
order: 312
date: 2026-11-30
lang: tr
---

Fushi'de bazı şeylerin çalışması için önce cihaza indirilmesi gerekir: video altyazıları ve sesli kitap yazıya dökme için [konuşma tanıma modelleri](/faq/asr-subtitles.tr), MOSS (Japonca video altyazıları için bölümleme modeli) ve [tek adımda kurabileceğiniz yerel TTS motorları](/faq/tts-voices.tr) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Boyutları birkaç yüz MB'tan 10 GB'ın çok üzerine kadar değişir; bu yüzden indirmenin yarıda kesilmesi en yaygın sorundur.

## Önce yeniden deneyin: devam eder

- **Konuşma tanıma modelleri ve MOSS**: indirilmiş kısım korunur ve **Modeli indir** veya **MOSS'u indir**'e yeniden dokunmak kaldığı yerden sürdürür. İndirme sırasında Fushi, takıldığında veya yavaşladığında bağlantıyı kendisi de kapatıp yeniden açar ve devam eder. **Ayarlar → Modeller → Konuşma tanıma modelleri** altında bitmeyen bir dil **Kısmen indirildi** olarak işaretlenir.
- **Yerel TTS motorları**: kurulum sayfasında **İndir ve kur**'un altında “Kesilen indirmeler kaldıkları yerden devam eder” yazar; **İptal**'e dokunduysanız da aynısı geçerlidir — bir sonraki kurulum devam eder.

Yani dengesiz bir bağlantıda hiçbir şeyi silip baştan başlamaya gerek yoktur; birkaç kez yeniden dokunmak genellikle işi bitirir.

## Asıl neden nerede gösterilir

Ekrandaki cümle her zaman her şeyi anlatmaz. Ham hata şurada bulunur:

- **Konuşma tanıma modelleri**: altyazı oluşturma panelinde veya Cihaz üzerinde yazıya dökme panelinde indirirseniz hata metni doğrudan indirme düğmesinin altında görünür; **Ayarlar → Modeller → Konuşma tanıma modelleri** altında indirirseniz, başarısız olunca “İndirme başarısız oldu:” ve ardından neden açılır.
- **MOSS**: altyazı oluşturma panelinde **Bölümleme** altında veya **Ayarlar → Modeller → Japonca video altyazıları** sayfasında kırmızıyla gösterilir.
- **Yerel Irodori-TTS, VOICEVOX, AivisSpeech**: kurulum sayfasında kırmızı bir ileti çıkar; ham hata aynı sayfada **İndir ve kur**'un altındaki **Kurulum günlüğü**ndedir — seçip kopyalayabileceğiniz bir günlük penceresi açar, en yeni satırlar en altta olur.
- **Yerel GPT-SoVITS**: kurulum sayfası yalnızca kırmızı iletiyi gösterir ve kurulum günlüğü yoktur. Her iletinin ne anlama geldiği [yerel TTS motorları yazısında](/faq/tts-voices.tr) listelenmiştir.

Bize bir indirme sorununu bildirirken o ham hata metnini de yapıştırın — “indirme başarısız oldu” demekten çok daha kolay izlenir.

## Hata bir sertifikadan veya el sıkışmadan söz ediyor

Hata veya günlük `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, sertifika ya da el sıkışma gibi sözcükler içeriyorsa, HTTPS bağlantısı hiçbir veri aktarılmadan önce sertifika denetiminde başarısız olmuştur. Yaygın nedenler:

- **Antivirüs / güvenlik yazılımındaki HTTPS taraması veya web koruması**: bu özellikler şifreli bağlantıları araya girerek keser ve içeriği inceleyebilmek için kendi sertifikalarını sunar; indirici bu sertifikayı kabul etmezse el sıkışma başarısız olur. Güvenlik yazılımınızda “HTTPS taraması”, “şifreli bağlantı taraması” veya “web koruması” gibi seçenekleri geçici olarak kapatın ya da Fushi'yi dışlamalara ekleyin ve indirmeden sonra yeniden açın.
- **Yanlış sistem saati**: sertifikaların bir başlangıç ve bir bitiş tarihi vardır; bilgisayarın tarihi çok kayıksa, gayet geçerli bir sertifika “henüz geçerli değil” veya “süresi dolmuş” sayılır. Sistem saatini otomatik eşitlenecek şekilde ayarlayın, saat dilimini kontrol edin ve yeniden deneyin.
- **İş veya okul ağları**: bazı ağlar HTTPS trafiğini denetler; etkisi yukarıdaki taramayla aynıdır. Başka bir ağ deneyin (örneğin ev bağlantınız veya telefon etkin noktası).

Hata dosyanın doğrulamadan geçemediğini söylüyorsa (“İndirilen dosya doğrulamadan geçemedi ve silindi. Lütfen tekrar deneyin.”), dosyanın indirilmesi bitmiş ama içeriği yanlıştır; bu da genellikle yolda bir şeyin onu değiştirmesinden kaynaklanır, aynı noktaları kontrol edin. Fushi bozuk dosyayı zaten sildi, bu yüzden yeniden indirmeniz yeter.

## Diğer yaygın durumlar

- **Yetersiz disk alanı**: GPT-SoVITS yaklaşık 30 GB, Irodori-TTS yaklaşık 6–12 GB boş alan ister; konuşma tanıma modellerinin ve MOSS'un boyutları indirme düğmesinde veya Ayarlar'da gösterilir. Alan bittiğinde indirme veya çıkarma başarısız olur.
- **Bozuk bir model dosyası**: bir konuşma tanıma modeli okunamadığında Fushi onu otomatik olarak siler ve yeniden indirmenizi ister.
- **Sadece yavaş**: birkaç GB'lık bir modelin inmesi zaman alır; ilerleme çubuğu hareket ediyorsa sabırlı olun. Paneli kapatmak indirmeyi durdurmaz, yeniden açınca ilerleme kaldığı yerden görünür.
