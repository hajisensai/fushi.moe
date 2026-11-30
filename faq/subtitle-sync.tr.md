---
title: "Altyazılar görüntüyle uyuşmuyor (erken veya geç) — ne yapmalıyım?"
description: "Altyazı baştan sona hep aynı birkaç saniye kayıksa altyazı ile video farklı sürümlerdir (BD ve WEB, OP'li veya OP'siz); kayma bölüm boyunca büyüyorsa kare hızları farklıdır. Fushi oynatıcısında kaydırıcı, otomatik hizalama ve dalga formu hizalaması olan “Altyazı senkronu” bulunur ve bölüm başına hatırlanır; altyazı menüsü ayrıca gömülü altyazılara hizalayabilir veya bir konuşma modeliyle satır satır yeniden zamanlayabilir."
category: "Altyazı ve video temelleri"
order: 240
date: 2026-11-30
lang: tr
---

Harici bir altyazı tam olarak sizin video dosyanız için hazırlanmamıştır, bu yüzden uyumsuzluk normaldir. Önce uyumsuzluğun hangi türden olduğunu anlayın, sonra buna göre düzeltin.

## İki tür kayma

**Sabit kayma**: Baştan sona altyazı, sesten hep aynı birkaç saniye önce (veya sonra) gelir. Nedeni altyazı ile videonun **farklı sürümler** olmasıdır:

- Blu-ray ile TV / WEB sürümleri farklıdır; BD sürümünde birkaç saniyelik siyah ekran olabilir, reklam geçişleri bulunmayabilir veya OP'den önce bir giriş sahnesi olabilir ya da olmayabilir;
- bir sürümde OP / ED kesilmişken altyazı tam sürüm için hazırlanmıştır.

**Giderek büyüyen kayma**: Başta doğru, yirmi dakika sonra iki üç saniye geç. Bu **kare hızıdır**: altyazı 25 fps'lik bir PAL sürümü için hazırlanmıştır ve video 23,976 fps'tir, ya da tersi; dakikada birkaç kare sonda saniyelere ulaşır. Sabit bir kaydırma bunu düzeltemez; altyazının gerilmesi gerekir.

Üçüncü bir durum da var: **yalnızca bazı satırlar kayık** — altyazının kendisi kötü zamanlanmıştır, başka bir tane edinin.

## Fushi'de ayarlama

Oynatıcının hızlı ayarlarında “Altyazı senkronu” bulunur:

- **Kaydırıcı / adımlar**: Sürükleyin veya ±100 ms gibi adımlarla ince ayar yapın. Altyazı erkense → pozitife (geciktir), geçse → negatife kaydırın. Bir satırın başladığı an ile altyazının göründüğü anı hizalayın, bitti.
- **Altyazıyı otomatik hizala**: Fushi'nin bir kaydırma değeri hesaplamasına izin verin.
- **Dalga formu hizalama** (yerel videolar): Tüm ses dalga formunu, her satırın başlangıcı bir çizgi olarak çizilmiş şekilde açar; yana sürükleyip çizgileri konuşma tepelerine oturtun. Gözle bir kez yapmak, kaydırıcıyla dene-yanıl yapmaktan iyidir; telefonlarda dalga formu oluşturulamayabilir — orada kaydırıcıyı kullanın.

Kaydırma değeri **bölüm başına hatırlanır**: bölüm değiştirmek veya yeniden açmak onu korur. Kart oluştururken ses ve görüntü de bu kaydırma uygulanarak kesilir, böylece kartlar asla komşu satırı almaz.

Oynatıcının altyazı menüsündeki **Altyazı tezgâhı** (3.4.0'dan beri tam ekran bir sayfa) iki hizalama aracı daha sunar:

- **Gömülü altyazılara hizala** (yerel videolar): Videonun kendi metin altyazı izi varsa (İngilizce olsa bile), satırlarının başlangıç anları harici altyazınızı zamanlamak için referans olarak kullanılır. Eşleşmezlerse (yanlış bölüm, farklı kurgu) hiçbir şey değişmez. Anime indirmeleri gömülü izi olan bir video için altyazı eşleştirdiğinde, bunlar zaten bir kez bu şekilde hizalanmıştır.
- **Konuşma modeliyle yeniden zamanla**: Cihaz üzerindeki konuşma tanıma bölümü dinler ve her satırı yeniden zamanlar, yeni bir altyazı dosyası üretir — sabit kaymaları ve aşağıdaki kare hızı kaymasını ile bölüm kaymalarını, metnin tek bir karakterini veya sırasını değiştirmeden düzeltir. Önce bir konuşma modeli indirmeniz ve doğru konuşma dilini seçmeniz gerekir; tam bir bölüm biraz zaman alır.

## Hizalamadan sonra hâlâ kayıyorsa

O zaman sorun kare hızıdır ve sabit kaydırma kurtarmaz. Seçenekler:

- önce altyazı tezgâhında **Konuşma modeliyle yeniden zamanla** seçeneğini deneyin — tek bir kaydırmaya güvenmek yerine her satırı zamanlar;
- [Jimaku](https://jimaku.cc) üzerinden **videonuzun sürümüne uygun** bir altyazı edinin — kayıtlar çoğu zaman hem BD hem WEB sürümlerini listeler ve dosya adı hangisi olduğunu söyler;
- veya altyazıyla eşleşen video sürümünü edinin;
- kendiniz düzeltmek için [Aegisub](https://aegisub.org/) veya [Subtitle Edit](https://www.nikse.dk/subtitleedit) kullanın: “kare hızı dönüştürme” veya “iki noktalı senkron” altyazıyı doğru uzunluğa gerer; sonra geri içe aktarırsınız.

## Doğru sürümü baştan seçmek zahmetten kurtarır

Fushi'nin anime indirmelerinin “Altyazıları dahil et” ile eşleştirdiği altyazı uymuyorsa elle bir tane ekleyin: sürüm adında **BDRip** mi **WEB-DL** mi yazdığına bakın ([sürüm adlarını okuma](/faq/release-names.tr)) ve Jimaku'dan uygun sürümü içe aktarın.
