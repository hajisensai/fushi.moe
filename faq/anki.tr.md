---
title: "Fushi'yi Anki'ye nasıl bağlarım? PC, Android ve iPhone'a ne kurmalıyım?"
description: "Fushi varsayılan olarak yerleşik Fushi tekrarını kullanır, Anki gerekmez. Anki'yi kullanmaya devam etmek isterseniz: Windows / macOS / Linux'ta Anki masaüstü ile AnkiConnect eklentisini, Android'de AnkiDroid'i, iOS'ta AnkiMobile'ı kurun, ardından Fushi'de Ayarlar → Kart Oluşturma altında \"Lapis destesi oluştur\"a basın. Anki kapalıyken oluşturulan kartlar Bekleyen kartlar'da bekler; Anki kurmadan doğrudan bir Anki sunucusuyla da eşitleyebilirsiniz."
category: "Tekrar ve kart oluşturma"
order: 57
date: 2026-11-30
lang: tr
---

Fushi varsayılan olarak yerleşik [Fushi tekrarını](/faq/srs.tr) kullanır: oluşturduğunuz kartlar doğrudan kendi destelerine gider, Anki kurmanız ya da bir şey bağlamanız gerekmez. Bu makale, Anki'yi (AnkiDroid, AnkiMobile veya masaüstü Anki) kullanmaya devam etmek isteyenler içindir.

## Anki'yi kullanmaya devam etmek isterseniz

Fushi kartları üç Anki istemcisine gönderebilir; cihazınıza uygun olanı kurun:

- **Windows / macOS / Linux**: Anki'yi, ardından [AnkiConnect](https://ankiweb.net/shared/info/2055492159) eklentisini kurun (Anki çalışırken Fushi'nin kart oluşturma ayarlarındaki "AnkiConnect'i yükle" eklentiyi indirip Anki'ye iletir; Anki isterse onaylayıp yeniden başlatın). Kart oluştururken Anki'yi açık tutun ya da bununla uğraşmamak için kart oluşturma ayarlarında "Fushi başladığında Anki'yi başlat"ı açın.
- **Android**: AnkiDroid'i kurun.
- **iOS**: AnkiMobile'ı kurun.

Kurulum sihirbazının "Nasıl tekrar edersin" adımında "Bunun yerine Anki kullan…"a dokunun ya da **Ayarlar → Kart Oluşturma** altında "Kart hedefi"ni **Anki** yapın; bağlandıktan sonra "Lapis destesi oluştur" tek dokunuşla yerleşik Lapis not türüyle bir deste hazırlar.

Bundan sonra video izlerken, okurken veya oyun oynarken bir sözcüğü her aradığınızda, tanımın yanındaki artı düğmesi özgün cümleyi, bir ekran görüntüsünü / video klibini ve özgün sesi içeren bir kart oluşturur.

Video klipli kartlar, video oynatabilen bir not türü gerektirir: Fushi'nin oluşturduğu Lapis destesi yerine kendi şablonunuzu (Kiku gibi) kullanıyorsanız, uyarlamak için **Ayarlar → Kart Oluşturma** altındaki "Video oynatma uyarlaması"nda "Etkinleştir / güncelle"ye basın (önce yedek alınır ve özgün şablon geri yüklenebilir); uyarlanmamış not türleri GIF + ses'e döner.

## Anki kapalıysa veya erişilemiyorsa ne olur?

Anki'ye erişilemezken oluşturulan kartlar kaybolmaz: cihazdaki **Bekleyen kartlar**'a girer ve Anki'ye bir sonraki erişilişinde otomatik olarak gönderilir; **Ayarlar → Kart Oluşturma → Bekleyen kartlar** altındaki "Tümünü gönder"e de basabilirsiniz. Bir grup kart biriktirip tek seferde göndermek için "Toplu kart oluşturma"yı açın.

Anki olmayan bir cihazda kart oluşturmanın iki yolu daha var:

- **Kartları başka bir cihaza devretmek**: telefonunuzu [Fushi Bağlantısı](/faq/interconnect.tr) ile eşleştirdikten sonra "Kartları Fushi Bağlantı sunucusuna gönder"i açın; kartlar bilgisayarınızın Anki'sine gider. Bilgisayar kapalıyken telefonda bekler ve erişilebilir olunca teslim edilir. Bulut eşitlemesi (Google Drive, WebDAV vb.) varsa bunun yerine Anki'nin bulunduğu cihazda "Diğer cihazların kartlarını al"ı açabilirsiniz; başka yerde oluşturulan kartlar eşitleme yoluyla o cihaza iletilir.
- **Doğrudan bir Anki sunucusuyla eşitlemek**: **Ayarlar → Kart Oluşturma → Anki eşitleme (Anki gerekmez)** — "Kartları doğrudan Anki'ye eşitle"yi açın, kendi barındırdığınız eşitleme sunucusunu ve hesabınızı girin, ardından "Oturum aç ve koleksiyonu indir"e basın. Sunucuyu boş bırakmak AnkiWeb anlamına gelir; ancak AnkiWeb'in şartları yalnızca resmî istemcilerin eşitlemesine izin verir. Fushi kendini dürüstçe tanıtır, bu yüzden AnkiWeb bağlantıyı reddedebilir veya hesabınıza karşı işlem yapabilir. Kendi barındırdığınız eşitleme sunucusunda böyle bir kısıtlama yoktur.

## Fushi tekrarına nasıl geri dönerim?

Fushi'nin kendi aralıklı tekrar sistemi vardır (**Tekrar** sekmesi). **Ayarlar → Kart Oluşturma** altında "Kart hedefi" olarak **Fushi tekrarı**nı seçin; kartlar doğrudan Fushi'nin kendi destelerine gider. Beş platformda da çalışır, Anki `.apkg` / `.colpkg` dosyalarını içe aktarır ve `.apkg` olarak dışa aktarır; bkz. [Anki olmadan tekrar yapabilir miyim?](/faq/srs.tr).
