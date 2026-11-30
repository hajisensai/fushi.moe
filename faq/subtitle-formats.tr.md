---
title: "SRT, ASS, VTT: altyazı biçimleri arasındaki fark nedir?"
description: "SRT yalnızca zamanlama ve metindir, en basit ve en evrensel olanıdır; ASS yazı tipleri, renkler, konumlar ve efektler ekler ve fansub standardıdır; VTT, SRT'nin web sürümüdür. Fushi hepsini okur, sözcük arama ve kartlar biçimlendirmesi kaldırılmış düz metni kullanır."
category: "Altyazı ve video temelleri"
order: 210
date: 2026-11-30
lang: tr
---

Her metin altyazısı özünde bir tablodur: **bu satır şu saniyeden bu saniyeye kadar gösterilir.** Biçimler, tablonun bunun dışında ne kadar şey taşıyabildiğiyle ayrılır.

| Biçim | Uzantı | Taşıyabildiği | Tipik kaynak |
|---|---|---|---|
| SubRip | `.srt` | zamanlama + metin, en fazla kalın / italik | yayın platformu rip'leri, Jimaku, otomatik üretilenler |
| SubStation Alpha | `.ass` / `.ssa` | yazı tipleri, renkler, kenarlıklar, konumlar, animasyon, karaoke | fansub grupları, BDRip'ler |
| WebVTT | `.vtt` | zamanlama + metin, biraz biçimlendirme | web oynatıcılar, çevrimiçi kaynaklar |

## SRT: en basiti

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Sıra numarası, başlangıç ve bitiş zamanı, metin: hepsi bu. Yazı tipi yok, konum yok; nasıl görüneceği tamamen oynatıcıya bağlı. Fazladan hiçbir şey taşımadığı için **her yerde çalışır ve herkes düzenleyebilir**: bir yazım hatasını düzeltmek ya da her şeyi iki saniye kaydırmak Not Defteri'nin işi.

Jimaku'nun Japonca altyazıları ile Netflix ve diğer yayın hizmetlerinden çıkarılan altyazılar çoğunlukla SRT'dir.

## ASS: fansub standardı

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Bir ASS dosyası önce **stilleri** (yazı tipi, boyut, renk, kenarlık, gölge) tanımlar ve her satır bunlardan birine başvurur; metnin içinde ayrıca `{\an8}` gibi **geçersiz kılma etiketleri** de olabilir: satırı ekranın üstüne yerleştirme, renk değiştirme, belirip kaybolma, karakter karakter karaoke renklendirmesi. Tabela, mesaj ve OP/ED şarkı sözü çevirilerinin hepsi buna dayanır, bu yüzden hemen her fansub sürümü ASS'tir. `.ssa` onun eski sürümüdür; birini okuyan oynatıcı ötekini de okur.

Bedeli, oynatıcıdan daha fazlasını istemesidir: aynı ASS dosyası farklı oynatıcılarda farklı görünebilir ve eksik bir yazı tipi varsayılana düşer.

## VTT: web için SRT

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

SRT ile neredeyse aynıdır, tarayıcının `<video>` öğesi için tasarlanmıştır (zamanlamalarda virgül yerine nokta, bir de `WEBVTT` başlığı). Web oynatıcılar ve Aniyomi çevrimiçi kaynaklarıyla gelen altyazı kanalları neredeyse her zaman VTT'dir.

## Fushi'de fark nedir?

**Önemli bir fark yok**: Fushi dördünü de (SRT, ASS, SSA, VTT) okur; ister harici dosya olsun ister mkv içine gömülü kanal. **LRC** (şarkı sözü biçimi: yalnızca zaman damgaları ve metin) de desteklenir, ancak video altyazıları için değil sesli kitaplar ve müzik içindir.

Fushi'nin bir altyazıyla yaptığı ilk şey **biçimlendirmeyi metinden ayırmaktır**: sözcük arama, kart oluşturma ve karta yazılanlar (Fushi tekrarında ya da Anki'de) düz metindir; `{\an8}` gibi etiketler hiçbir zaman cümleye karışmaz. ASS biçimlendirmesinin bir kısmı görüntülenir (hizalama `\an`, `\pos`, italik ve kalın, renk, boyut, satır sonları); karaoke, animasyon ve vektör çizimler sessizce atılır. Fushi'nin altyazıları dokunulabilir karakterlerden oluşan bir katmandır ve mpv'nin yaptığı gibi görüntünün üzerine boyanamaz, yoksa dokunma çalışmaz olurdu.

Bu yüzden Japonca için **biçime göre değil**, içeriğe göre seçin: satırları diyalogla eşleşen tek bir Japonca altyazı, her türlü efektten daha değerlidir. Bir fansub grubunun güzelce stillendirilmiş İngilizce ASS'si yalnızca başvuru içindir; kart çıkarmak için Japonca olanı gerekir.

## Bir not: grafik altyazılar

PGS (Blu-ray) ve VobSub (DVD) metin değil bitmap'tir ve söz edilecek bir «biçimleri» yoktur: Fushi bunları gösterir ve duraklattığınızda OCR ile okur, böylece dokunup arama yapabilirsiniz; ya da tüm kanalı OCR ile metin altyazıya dönüştürür; bkz. [harici, gömülü ve videoya işlenmiş altyazılar](/faq/subtitle-types.tr).
