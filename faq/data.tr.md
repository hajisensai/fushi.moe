---
title: "Fushi verilerimi nerede saklıyor? Kitaplarım ve çalışma geçmişim yükleniyor mu?"
description: "Fushi varsayılan olarak kitaplarınızı, sözlüklerinizi, okuma ilerlemenizi, tekrar geçmişinizi ve kartlarınızı cihazınızda tutar: kayıt yok, hiçbir şey yüklenmez. Varsayılan olarak açık olan tek şey, kapatabileceğiniz günde bir kez gönderilen kullanım raporudur (kurulum kimliği, sürüm, platform ve benzerleri; kitaplık veya okuma içeriği yok; iOS sürümü göndermez). Bulut eşitleme, Interconnect, lider tablosu, yapay zeka ve medya takibi gibi çevrimiçi özellikler yalnızca siz açarsanız çalışır."
category: "Sorun giderme"
order: 300
date: 2026-11-30
lang: tr
---

Varsayılan olarak her şey kendi cihazınızda durur. Fushi kayıt gerektirmez ve kitaplarınızı, sözlüklerinizi, okuma ilerlemenizi, tekrar geçmişinizi veya kartlarınızı hiçbir sunucuya yüklemez. Verilerin hangi klasörde olduğunu ve her türün ne kadar yer kapladığını **Ayarlar → Depolama** altında görebilirsiniz; buradan taşıyabilir, **Veritabanını denetle** ve **Tüm önbellekleri temizle** seçeneklerini kullanabilirsiniz. Yedekleme ve cihaz değiştirme için bkz. [Verilerimi nasıl yedeklerim?](/faq/backup.tr).

Varsayılan olarak açık olan tek şey **kullanım istatistikleri**dir: Android, Windows, macOS ve Linux sürümleri günde bir kez fushi.moe'ye bir rapor gönderir; raporda cihazda üretilen bir kurulum kimliği (sistemin makine tanımlayıcısından tek yönlü türetildiği için yeniden kurulumdan sonra da aynı kalır; tanımlayıcının kendisi cihazdan asla çıkmaz), uygulama sürümü, platform, güncelleme kanalı, arayüz dili, işlemci mimarisi, işletim sisteminin ana sürümü ve kurulum kaynağı (örneğin bir uygulama mağazası veya yükleyici) bulunur. Böylece Fushi'yi kaç kişinin kullandığını ve kaçının hâlâ eski sürümlerde olduğunu sayabiliriz. Hesap, kitaplık veya okuma verisi içermez; sunucu IP adresinizi saklamaz, yalnızca ondan çıkarılan ülke veya bölgeyi saklar. Açık olduğu sürece duyuru kontrolü (birkaç saatte bir) de tarih, sürüm, platform ve ülke veya bölgeye göre sayılır. Durdurmak için **Ayarlar → Sistem ve hakkında → Gizlilik** altındaki **Kullanım istatistiklerini paylaş** seçeneğini kapatın; duyurular yine gelir, sadece sayılmaz. iOS sürümü bunu göndermez.

Çevrimiçi olan özelliklerin hepsini sizin açmanız gerekir:

- **Eşitleme ve yedekleme**: kendinizin ayarladığı hizmetler üzerinden — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP veya [Fushi Interconnect](/faq/interconnect.tr) (kendi bilgisayarınız ya da bir Fushi sunucusu); kimlik bilgileri cihazda kalır.
- **Fushi hesabı ve lider tablosu** (deneysel): e-posta doğrulama koduyla kayıt olana kadar hiçbir şey yüklenmez. Yüklenen ve herkese açık hâle getirilenler: takma ad, avatar, bitirdiğiniz veya okumakta olduğunuz eserlerin adları, yazarları, kapakları ve bitirme tarihleri, eser başına okunan karakter sayısı ve harcanan süre ile günlük okunan karakter sayısı. E-posta yalnızca kod almak için kullanılır; sunucu adresi değil, geri döndürülemez bir özet (hash) saklar. Tek tek eserler herkese açık değil olarak işaretlenebilir.
- **Yapay zeka özellikleri**: **Ayarlar → Yapay zeka** altında kendinizin ayarladığı sağlayıcıyı kullanır; ilgili içerik (bir aramanın cümlesi, bir manga metin kutusu, …) faturayı size kesen o sağlayıcıya gider — bkz. [Yapay zeka indirmesi nedir?](/faq/ai-download.tr).
- **Anki eşitleme (Anki gerekmez)**: girdiğiniz Anki eşitleme sunucusuyla doğrudan eşitler; kullanıcı adı ve parola cihazda kalır.
- **Medya takibi** (isteğe bağlı modül, varsayılan olarak kapalı): Bangumi / AniList / MangaBaka'da oturum açtığınızda ulaştığınız bölüm, bölüm veya cilt doğrudan cihazınızdan bu sitelere gönderilir, bkz. [medya takibi](/faq/media-tracking.tr).
- **Geri bildirim**: uygulamadan geri bildirim gönderdiğinizde yazdıklarınız ve eklemeyi seçtiğiniz her şey (ekran görüntüleri, videolar, dosyalar, günlükler, cihaz bilgisi) geliştiricilere gider ve yalnızca sorunları incelemek için kullanılır, bkz. [nereye bildirilir](/faq/feedback.tr). Cihaz bilgisi eklenmişse ve kullanım istatistikleri açıksa kurulum kimliği de gönderilir; böylece geliştiriciler o cihazın hangi sürümleri çalıştırdığını ve bir düzeltme alıp almadığını görebilir. Çökme günlükleri, “Çökme günlüklerini otomatik gönder” seçeneğini açmadığınız sürece yalnızca Fushi size sorduktan sonra gönderilir.

Ayrıntılar [gizlilik politikasında](/privacy).
