---
title: "Hangi ses sesli okusun? GPT-SoVITS, Irodori-TTS ve VOICEVOX gibi cihaz üzerindeki TTS motorlarını nasıl kurarım?"
description: "Fushi'nin kitap sesli okuması, seslendirilmiş manga ve kartlar için telaffuz yedeği tek bir “Sesli okuma sesleri” listesini paylaşır: sistem sesi (beş platformda da, çevrimdışı çalışır), Microsoft ve Google'ın çevrimiçi hizmetleri ve bilgisayarınızda ya da yerel ağınızda çalışan harici hizmetler. Bilgisayarda Fushi ayrıca yerel GPT-SoVITS'i (yalnızca Windows, paket yaklaşık 11 GB), Irodori-TTS'i (Windows / Apple silicon Mac / Linux, 2–6 GB ortam artı yaklaşık 3,5 GB model), VOICEVOX'u (yaklaşık 1,8 GB) ve AivisSpeech'i (yaklaşık 200–330 MB) tek adımda kurabilir."
category: "Kitaplar"
order: 60.5
date: 2026-11-30
lang: tr
---

Elinizde bir kitap var ama bir seslendirmenin okuduğu sesli kitap yoksa, Fushi onu konuşma sentezi (TTS) ile size okuyabilir: okuyucuda **Dinle** → **Buradan sesli oku**'ya dokunun. Geçerli cümle vurgulanır ve sayfalar onu izler; kayıtlı bir sesli kitapta olduğu gibi sözcüklere dokunup arama yapabilir ve kart oluşturabilirsiniz. Sesli okuyan “sesler” uygulama genelinde tek bir listedir; aynı sesleri **Sesli kitap oluştur**, [seslendirilmiş manga](/faq/voiced-manga.tr) ve bir sözcüğün kayıtlı sesi olmadığında [kartlar için telaffuz yedeği](/faq/word-audio.tr) de kullanır.

Listeyi **Ayarlar → Modeller → Konuşma sentezi (TTS) → Sesli okuma sesleri** altında yönetirsiniz (okuyucunun **Dinle** menüsündeki **Sesli okuma sesleri** girişi aynı sayfayı açar). **Ses ekle**'ye dokunun ve “Bir konuşma hizmeti seçin” penceresinde bir tür seçin; sesi oluşturduktan sonra düzenleme sayfasında **Test oynat**'a dokunun, beğenince de **Sesli okuma için kullan**'a dokunun.

## Üç tür ses

| Tür | Nedir | Ne için iyi |
|---|---|---|
| **Sistem sesi** | Bu cihaza yerleşik ses, çevrimdışı çalışır. Beş platformda da bulunur; hangi seslere sahip olacağınız ve ne kadar iyi duyulacakları sistemde kurulu seslere bağlıdır | Hiçbir şey kurmadan başlamak |
| **Çevrimiçi hizmet** | **Microsoft Edge**, **Microsoft Translator** ve **Google Translate** anahtar gerektirmez; **Microsoft Azure** ve **Google Cloud** kendi anahtarınızı ister. Bağlantı gerekir ve okunan metin o hizmete gönderilir | Telefonda sistem sesinden daha doğal bir ses |
| **Harici hizmet** | Bu bilgisayarda ya da yerel ağınızda çalışan bir konuşma hizmeti; adresini girmeniz yeter | Zaten kendi konuşma hizmetinizi çalıştırıyorsanız veya belirli bir sesi klonlamak istiyorsanız |

Harici hizmet sesi oluşturduktan sonra, düzenleme sayfasında **Hizmet** altından hangisi olduğunu seçin. Fushi'de şunlar yerleşiktir:

- **GPT-SoVITS** (varsayılan adres `http://127.0.0.1:9880`), **Irodori stüdyosu**, **Irodori-TTS (resmi sunucu)** (varsayılan `:8088`);
- VOICEVOX uyumlu motorlar: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (diğer uyumlu motorlar adres değiştirilerek çalışır);
- **Unsloth Studio**: metinden konuşmaya modeli ve kayıtlı klon sesleri olan yerel bir Unsloth Studio (varsayılan `http://127.0.0.1:8888`);
- **OpenAI uyumlu konuşma API'si**: `/v1/audio/speech` sunan yerel veya kendi sunucunuzdaki hizmetler, ör. VPTTS (varsayılan `http://127.0.0.1:8000`);
- **Özel HTTP API**: yukarıdakilerden hiçbirine uymayan, kendi sunucunuzdaki herhangi bir TTS (GPT-SoVITS çatalları vb.); `{text}` `{lang}` `{speed}` `{api_key}` yer tutucularıyla;
- **VOICEPEAK**: ücretli yazılım, yalnızca bilgisayarlarda. Fushi onu sizin için indiremez: resmi siteden satın alıp kurun, ardından **Kurulu VOICEPEAK'i bul**'a dokunun ya da voicepeak.exe'yi kendiniz seçin.

## Yerel bir motoru bilgisayara tek adımda kurma

Bir hizmeti kendiniz kurmak istemezseniz, Fushi bir bilgisayara dört yerel motoru tek adımda kurabilir: resmi kaynaktan indirir, açar ve her şeyi yapılandırır, komut satırı gerekmez. Kurulduktan sonra motor sesli okuma sırasında kendiliğinden başlar ve Fushi kapanınca durur. İki giriş yolu vardır:

- “Bir konuşma hizmeti seçin” penceresinin (**Ses ekle**'nin açtığı pencere) en üstünde “GPT-SoVITS'i bu bilgisayarda kur”, “Irodori-TTS'i bu bilgisayarda kur”, “VOICEVOX motorunu bu bilgisayarda kur” ve “AivisSpeech motorunu bu bilgisayarda kur” girişlerini bulursunuz (bu bilgisayarın çalıştıramadığı girişler görünmez);
- **Ayarlar → Modeller → Konuşma sentezi (TTS)** altında ayrıca kurulu olup olmadıklarını ve hizmetin çalışıp çalışmadığını gösteren **Yerel GPT-SoVITS** ve **Yerel Irodori-TTS** satırları vardır.

Android ve iOS'ta bunlar yoktur. Telefonda sistem sesini, bir çevrimiçi hizmeti ya da yerel ağınızdaki başka bir makinede kendinizin çalıştırdığı bir hizmeti kullanın.

| Motor | Platformlar | İndirme ve alan | Donanım |
|---|---|---|---|
| **Yerel GPT-SoVITS** | Yalnızca Windows | Resmi paket yaklaşık 11 GB, açıldığında yaklaşık 19 GB; yaklaşık 30 GB boş alan gerekir, indirilen dosya açıldıktan sonra silinir | NVIDIA ekran kartı; yoksa CPU'da çalışır, çok daha yavaş |
| **Yerel Irodori-TTS** | 64 bit Windows, Apple silicon Mac, 64 bit Linux | Kendi Python ve PyTorch'u (2–6 GB) artı v4.1 modeli (yaklaşık 3,5 GB); yaklaşık 6–12 GB boş alan gerekir | NVIDIA GPU (CUDA 12.8), AMD GPU (ROCm, yalnızca Linux), Apple silicon (Metal) veya CPU |
| **Yerel VOICEVOX** | 64 bit Windows, Apple silicon Mac, Linux (x64 / ARM64) | Resmi motor 0.26.0, yaklaşık 1,8 GB; NVIDIA sürümü yaklaşık 3,3 GB | CPU'da çalışır; Windows'ta DirectML (herhangi bir ekran kartı), Windows ve x64 Linux'ta NVIDIA ekran kartı (CUDA) |
| **Yerel AivisSpeech** | 64 bit Windows, Apple silicon Mac, Linux (x64 / ARM64) | Resmi motor 1.2.0, platforma göre yaklaşık 200–330 MB; ilk başlatmada varsayılan ses modeli de indirilir | CPU |

Her birinin özelliği:

- **GPT-SoVITS**: kurulduktan sonra o sesle okuması için 3–10 saniyelik bir ses örneği yeter. Kurulum sayfası **Ekran kartı**nızı algılar ve ona uygun **Paket sürümü**nü seçer (**Standart** veya **RTX 50 serisi**); **İndirme kaynağı** altında **Hugging Face (resmi)** ile **ModelScope (Çin anakarasında yansı)** arasında geçiş yapabilirsiniz. Paketi zaten kendiniz indirip açtıysanız, **Çıkarılmış bir paket kullan**'a dokunup o klasörü seçin (içinde runtime ve api_v2.py olmalı); indirme atlanır.
- **Irodori-TTS**: tek bir konuşmacının temiz bir kaydını (birkaç saniyeden iki dakikaya kadar) yükleyin, o sesle okur; ya da bir sesi sözcüklerle tarif edin; yükleme yapmazsanız yerleşik “none” sesi de okur. **Hesaplama arka ucu**, NVIDIA kartı algılanırsa varsayılan olarak CUDA, aksi halde CPU olur (Mac'te Apple silicon (Metal) olarak görünür). Üç **Model** seçeneği vardır: **v4.1 Small (en iyi kalite)**, **v4.1 Small MF (birkaç kat daha hızlı, CPU için iyi)** ve **v4 Large (ses paketleri ve çevrimdışı üretim; yaklaşık 13 GB, bol VRAM'li bir GPU gerekir)**. **İndirme kaynağı** **Hugging Face (resmi)** veya **hf-mirror.com (Çin anakarasında yansı)** olabilir.
- **VOICEVOX**: ücretsiz Japonca karakter sesleri; kurulumdan sonra bir karakter ve stil seçip test oynatın. Her karakterin kendi kullanım koşulları vardır ve üretilen sesi yayımlarken “VOICEVOX:karakter adı” biçiminde belirtmeniz gerekir.
- **AivisSpeech**: o da ücretsiz Japonca sesler; her ses modelinin kendi lisansı vardır, bu yüzden üretilen sesi yayımlamadan önce kontrol edin.

Kurulumdan sonra kurulum sayfasında **Bu hizmetle bir ses oluştur**'a dokunun; sesli okuma seslerinizde yerel hizmeti gösteren bir ses belirir. İlk başlatma modelleri yükler ve bir iki dakika sürebilir. Bir motoru kaldırmak için kurulum sayfasında **Yerel GPT-SoVITS'i sil**'e dokunun (diğerlerinde “Yerel Irodori-TTS'i sil” vb.): hizmeti durdurur ve kurulum klasörünün tamamını siler. GPT-SoVITS'i kendi açtığınız bir pakete yönlendirdiyseniz, **Bu paketi kullanmayı bırak** yalnızca Fushi'nin onu unutmasını sağlar ve hiçbir dosyayı silmez.

## Kurulum günlüğü nerede

Kurulum sayfasındaki düğme **İndir ve kur**'dur. Bir indirmeyi **İptal** edebilirsiniz; kesintiden sonra **İndir ve kur**'a yeniden dokunmak kaldığı yerden devam ettirir.

- **Yerel Irodori-TTS / VOICEVOX / AivisSpeech**: **İndir ve kur**'un hemen altında bir **Kurulum günlüğü** satırı vardır. Seçip kopyalayabileceğiniz bir günlük penceresi açar; en yeni çıktı en altta olur. Kurulum başarısız olduğunda sayfada kırmızı bir ileti çıkar ve gerçek hata metni kurulum günlüğündedir.
- **Yerel GPT-SoVITS**: kurulum sayfasında kurulum günlüğü yoktur; bir hata yalnızca kırmızı iletiyi gösterir (aşağıdaki tabloya bakın).
- Kurulumdan sonra hizmet başlamazsa (“Hizmet başlatılırken durdu. Günlüğü kontrol edin.” veya “Hizmet zamanında hazır olmadı. Günlüğü kontrol edin.”), kurulu sayfadaki **Hizmet günlüğü**ne bakın; dört motorda da vardır.

## Kurulum hata iletileri ne anlama gelir

| İleti | Ne anlama gelir ve ne yapmalı |
|---|---|
| İndirme başarısız. Ağınızı kontrol edin veya indirme kaynağını değiştirip tekrar deneyin; kaldığı yerden devam eder. | Kopan bir bağlantı, zaman aşımı veya kurulamayan bir HTTPS bağlantısı buraya düşer. Yeniden denemek indirmeyi sürdürür; GPT-SoVITS ve Irodori-TTS ayrıca başka bir **İndirme kaynağı**na geçebilir. VOICEVOX ve AivisSpeech yalnızca resmi GitHub sürümlerinden indirir, bu yüzden geçilecek bir kaynak yoktur. |
| İndirilen dosya doğrulamadan geçemedi ve silindi. Lütfen tekrar deneyin. | Dosyanın indirilmesi bitti ama sağlama toplamı uyuşmadı (yolda bozuldu veya değiştirildi). Silindi; yeniden indirmeniz yeter. |
| Kurulum konumuna yazılamıyor | Kurulum klasörü yazılabilir değil veya kullanımda; başka bir **Kurulum konumu** seçin. |
| Çıkarma başarısız. Diskte yeterli boş alan olduğundan emin olun. | Genellikle alan yetersizdir; yukarıdaki tabloda yazan kadar yer açıp yeniden deneyin. |
| Bu Windows sürümü 7z arşivlerini çıkaramıyor… | GPT-SoVITS, Windows'a yerleşik bir araçla açılır ve eski sürümlerde bu yoktur: Windows'u güncelleyin veya paketi kendiniz çıkarıp **Çıkarılmış bir paket kullan**'ı seçin. |
| Paketi açacak bir araç bulunamadı… | VOICEVOX / AivisSpeech: Linux'ta unzip (VOICEVOX) veya p7zip (AivisSpeech) kurun; Windows'ta sistemi güncelleyin. |
| Python ortamı kurulamadı. Kurulum günlüğünü kontrol edip tekrar deneyin. | Irodori-TTS kendi Python ve PyTorch'unu kurarken hata aldı; nedeni **Kurulum günlüğü**ndedir. |
| Bu bilgisayar desteklenmiyor / Bu platform için resmi paket yok | Bu bilgisayarın sistemi veya mimarisi yukarıdaki tabloda yok (örneğin ARM üzerinde Windows). |

İndirme sürekli başarısız oluyorsa ve hata bir sertifikadan ya da el sıkışmadan söz ediyorsa, [bir model veya yerel TTS motoru inmiyor](/faq/model-download.tr) yazısına bakın.

## Hangisini seçmeli

- **Hemen dinlemeye başlamak**: sistem sesi veya **Microsoft Edge**, kurulacak bir şey yok;
- **Mütevazı bir bilgisayarda Japonca karakter sesleri**: VOICEVOX veya AivisSpeech — küçük indirmeler, CPU'da çalışır;
- **Belirli bir sesle okuma**: GPT-SoVITS (Windows + NVIDIA kartı) veya Irodori-TTS — klonlamak için bir ses örneği yeter;
- **Bütün bir kitabı veya manga cildini çevrimdışı en iyi kalitede üretmek**: Irodori-TTS'in v4 Large modeli ve ses paketleri; ancak bol VRAM'li ayrık bir GPU gerekir ve tek bir cilt saatler sürebilir.

Fushi karakter sesi içermez; her ses sizin kurduğunuz veya bağladığınız bir motordan gelir. Fushi henüz sizde yoksa [indirme sayfasından](/tr/download) edinin.
