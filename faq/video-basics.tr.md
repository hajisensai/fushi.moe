---
title: "MKV, MP4, H.264, HEVC, 1080p… bu video terimleri ne anlama geliyor?"
description: "Kapsayıcı (mkv / mp4) her şeyin paketlendiği kutudur, codec (H.264 / HEVC / AV1) görüntünün nasıl sıkıştırıldığıdır, 1080p çözünürlüktür ve bit hızı netliği ile dosya boyutunu belirler. Bunları bilmek sürüm seçmek için yeterlidir."
category: "Altyazı ve video temelleri"
order: 220
date: 2026-09-20
lang: tr
---

Bir video dosyası aslında birlikte paketlenmiş birkaç şeydir: **görüntü**, **ses**, **altyazılar** ve bunları barındıran **kutu**. Bir sürüm adındaki kısaltma dizisi, her birinin hangi türünün kullanıldığını söyler.

## Kapsayıcı: mkv ve mp4 birer kutudur

Dosya uzantısı **kapsayıcıyı**, yani video akışlarını, ses izlerini, altyazı izlerini ve bölümleri bir araya getiren biçimi adlandırır. Görüntü kalitesi hakkında hiçbir şey söylemez.

- **MKV** (Matroska): her şeyi alır; istenen sayıda ses ve altyazı izi, eklenmiş yazı tipleri, bölümler. Anime BDRip'leri ve fansub sürümlerinin neredeyse tamamı mkv'dir.
- **MP4**: en uyumlu olanıdır (telefonlar, tarayıcılar ve TV'ler doğrudan oynatır), ancak altyazı desteği zayıftır ve içine yalnızca birkaç altyazı biçimi sığar. Akış ve çevrimiçi site videoları çoğunlukla mp4'tür.
- **WebM**: web için sadeleştirilmiş bir mkv'dir, yalnızca VP9 / AV1 gibi açık codec'leri barındırır.

Aynı dizinin mkv ve mp4 sürümleri birebir aynı görüntüye sahip olabilir; yalnızca kutu farklıdır.

## Codec: H.264, HEVC, AV1 sıkıştırma yöntemleridir

Ham video saklanamayacak kadar büyüktür; **codec** onu küçülten algoritmadır. Yeni codec'ler aynı kalitede daha küçük dosyalar verir ama çözmek için daha fazla CPU / GPU gerektirir.

| Codec | Diğer adı | Notlar |
|---|---|---|
| H.264 | AVC, x264 | Eski ve evrensel; her cihaz donanımla çözer |
| H.265 | HEVC, x265 | Aynı kalitede H.264'ten %30–40 daha küçük; BDRip'lerin ana akımı |
| AV1 | — | Daha da küçük, açık ve telifsiz; eski cihazlar çözemez |

Bir sürüm adındaki **x264 / x265** kodlayıcıların adlarıdır ve H.264 / HEVC anlamına gelir. **Hi10P / 10-bit**, her renk bileşeninin 10 bitle saklandığı anlamına gelir; böylece geçişlerde (gökyüzü, gölgeler) bantlaşma olmaz. Anime kodlayıcıları bunu çok sever; eski telefonlarda 10 bit H.264 için donanımsal çözme olmayabilir ve takılma yaşanabilir.

## Çözünürlük: 1080p, 720p, 4K

Görüntünün piksel boyutları. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; p aşamalı (progressive) taramayı, **1080i**'deki i ise TV kayıtlarında yaygın olan geçmeli (interlaced) taramayı belirtir.

Japon animelerinin çoğunun aslında 720p ile 900p arasında bir yerde üretildiğini ve «1080p Blu-ray»in büyütülmüş olduğunu unutmayın. İzlemek için 720p bir BDRip genellikle fazlasıyla yeterlidir; 1080p esas olarak daha kararlı bir görüntü ve daha net altyazılar sağlar.

## Bit hızı: netlik ve boyut

**Bit hızı**, görüntüye saniyede ne kadar veri harcandığıdır, Mbps cinsinden. Aynı 1080p'de 2 Mbps'lik bir akışla 15 Mbps'lik bir BDRip gözle görülür biçimde farklı görünür: bulamaça dönen karanlık sahneler ve bloklara ayrışan hızlı hareketler, bit hızının yetersiz olduğunun işaretleridir.

Dosya boyutu ≈ bit hızı × süre: 24 dakikalık bir bölüm, akış WEB rip'i olarak birkaç yüz MB, BDRip olarak bir iki GB tutar ve aradaki fark tamamen bit hızıdır.

## Kare hızı: 23,976 ve 24

Saniyedeki kare sayısı. Anime neredeyse her zaman **23,976 fps**'tir (TV standartlarından kalma); bazı sürümler 24 yazar. Fark %0,1'dir, ancak bir altyazı diğer kare hızına göre hazırlanmışsa **bir bölüm boyunca birkaç saniye kayar**; bu, [altyazıların senkronunun bozulmasının](/faq/subtitle-sync.tr) olağan nedenlerinden biridir.

## Ses: FLAC, AAC, 2.0 / 5.1

- **FLAC**: kayıpsız, BDRip'lerde yaygın, büyük; **AAC / Opus**: kayıplı, akış ve küçük kodlamalarda kullanılır; **AC3 / DTS**: daha eski surround biçimleri.
- **2.0** stereo, **5.1** surround'dur. Tek bir mkv hem Japonca hem İngilizce dublaj izini taşıyabilir, oynatıcıda geçiş yapılır.

Japonca öğrenmek için yalnızca özgün Japonca ses izi önemlidir; biçimin önemi yoktur.

## Bir örnek

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

mkv kapsayıcı, 1080p, 10 bit (Ma10p), HEVC (x265), kayıpsız FLAC ses. Bir sürüm adının diğer bölümleri hakkında daha fazlası için [sürüm adlarını okuma](/faq/release-names.tr) yazısına bakın.

## Fushi için önemli olan

Fushi'nin oynatıcısı libmpv üzerine kuruludur ve yukarıdaki hemen her kapsayıcıyı ve codec'i oynatır. Sürüm seçerken önemsemeniz gereken şey **altyazılardır**: mkv içinde Japonca bir metin izi var mı, yanında bir `.srt` / `.ass` var mı? Bkz. [harici, gömülü ve görüntüye yakılmış altyazılar](/faq/subtitle-types.tr).
