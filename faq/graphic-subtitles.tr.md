---
title: "Blu-ray PGS veya DVD VobSub gibi görüntü altyazılarında sözcük arayabilir miyim?"
description: "Evet. “Duraklatıldığında ekrandaki metni tanı” açıkken, ekrandaki altyazı görüntüsünde duraklattığınızda Fushi OCR çalıştırır ve metni yerine yerleştirir; böylece bir sözcüğe dokunup arayabilir ve satırın sesini ile klibini taşıyan bir Anki kartı oluşturabilirsiniz. “Metin altyazıya dönüştür (OCR)” tüm parçayı bir kez tanır, böylece oynatırken sözcük arayabilirsiniz. PGS, VobSub ve DVB desteklenir; hem yerel hem uzak oynatmada çalışır."
category: "Video"
order: 87
date: 2026-11-30
lang: tr
---

Blu-ray disklerdeki, BDRip'lerdeki ve DVD'lerdeki altyazılar çoğu zaman metin değil **görüntüdür**: Blu-ray PGS (`.sup`), DVD VobSub (`dvd_subtitle`) kullanır, Avrupa TV yayınlarında ise DVB altyazıları kullanılır. Oynatıcı bu görüntüleri doğrudan resmin üzerine çizer; bu yüzden metin altyazı gibi görünürler, ancak parçada hiç metin verisi yoktur — sıradan oynatıcılar bunları gösterebilir ama seçemez ya da herhangi bir şey arayamaz.

Fushi'nin yaklaşımı **OCR (optik karakter tanıma)**: karakterleri altyazı görüntüsünden okuyup dokunulabilir metne dönüştürmek. Kullanmanın iki yolu var; size uygun olanı seçin. Biçimlerin kendi aralarındaki farklar için [altyazı biçimleri](/faq/subtitle-formats.tr) ve [gömülü, harici ve görüntüye işlenmiş altyazılar](/faq/subtitle-types.tr) yazılarına bakın.

## Görüntü altyazısı olduğunu nasıl anlarsınız

Oynatıcının altyazı menüsünde görüntü altyazı parçalarında bir görüntü simgesi bulunur ve altyazı satırında “Grafik altyazı · videoda gösterilir · duraklatınca sözcük arama (OCR)” veya “Görüntü altyazıları duraklatıldığında OCR ile tanınır; aramak için bir sözcüğe dokunun. Oynatırken aramak için aşağıdaki "Metin altyazıya dönüştür" seçeneğini kullanın.” yazar. Seçildikten sonra oynatıcı altyazıyı her zamanki gibi resmin üzerine çizmeye devam eder.

Metin altyazılar (SRT / ASS / WebVTT, mkv içindeki metin parçaları) için bunların hiçbirine gerek yoktur — sözcüklerine doğrudan dokunabilirsiniz.

## Seçenek 1: duraklatıp sözcüğe dokunun

Duraklatınca tanıma varsayılan olarak kapalıdır (her duraklatma OCR çalıştırır ve Google Lens motorunda kare yüklenir); bu yüzden bir kez açın: bir görüntü altyazısında ilk kez duraklattığınızda Fushi “Görüntü altyazılarında dokunarak arama için OCR gerekir” mesajını gösterir — **Aç**'a dokunun. Ya da **Ayarlar → Video → Altyazılar** içindeki “Gömülü altyazılar” grubunda “**Duraklatıldığında ekrandaki metni tanı**” seçeneğini “Yalnızca görüntü altyazıları” yapın (“Tüm videolar” ise görüntüye işlenmiş metin ve tabelalarda da bu şekilde arama yapmanızı sağlar). Sonra:

1. Görüntü altyazı parçasını seçin ve normal şekilde izleyin;
2. Bir şey aramak istediğinizde **duraklatın**. Fushi geçerli kareyi altyazı görüntüsüyle birlikte yakalar ve üzerinde OCR çalıştırır; üst çubuğun altında “Altyazı okunuyor…” görünür;
3. Bittiğinde “Altyazı tanındı · bir kelimeye dokunun” görünür ve tanınan metin, altyazı görüntüsünün üzerine özgün konumunda yerleştirilir. **Aramayı başlatmak için herhangi bir karaktere dokunun**; sıradan altyazılardaki aynı arama penceresi açılır;
4. [Kart oluşturmak](/faq/first-card.tr) için penceredeki artıya dokunun. Kart, metin altyazıdan oluşturulanla aynıdır: satırın **cümle sesi**, eşzamanlı video klibi / hareketli görüntü ve ekran görüntüsü, o altyazının ekrandaki gerçek başlangıç ve bitiş zamanlarından alınır.

Geçerli karede altyazı yoksa “Burada altyazı metni yok” yazar.

Bu mod **yalnızca ihtiyacınız olan satırı, ihtiyacınız olduğunda** tanır; bu yüzden baştan beklemek gerekmez. Dezavantajı, yalnızca duraklatılmış halde arama yapabilmenizdir; tam bir metin zaman çizelgesine dayanan özellikler — altyazı listesi, otomatik duraklatma — kullanılamaz.

## Seçenek 2: tüm parçayı metne dönüştürün ve oynatırken arayın

Metin altyazıyla tamamen aynı deneyim için — oynatma sırasında sözcüklere dokunmak, altyazı listesinde satırlar arasında atlamak, her satırdan sonra otomatik duraklatmak — parçayı bir kez dönüştürün:

1. Altyazı menüsünde, görüntü altyazı parçasının altında **Metin altyazıya dönüştür (OCR)** bulunur (“Tüm parçayı bir kez tanıyın; ardından oynatırken sözcüklere dokunarak arayın”);
2. Parçadaki her satırın OCR ayarlarınızla (manga OCR ile ortak) tanınacağını ve büyük dosyaların okunmasının biraz zaman alacağını açıklar. **Başlat**'a dokunun; önce tanıma motorunu değiştirmek için **OCR ayarları**'na dokunun;
3. Sol üstte bir ilerleme kartı görünür: önce “OCR motoru hazırlanıyor…”, ardından altyazı parçasını okurken tanır (“Okunuyor %x · n satır hazır, birlikte oynatılıyor”), sonra “Tanınıyor x/y”. **Oynatma konumuna yakın satırlar önce tanınır** ve tanınan her satır hemen dokunulabilir altyazıya dönüşür; böylece tüm parça bitmeden aramaya başlayabilirsiniz;
4. İlerleme kartı, resmi kapatmaması için ilerleme halkalı küçük bir simgeye **daraltılabilir**; durdurmak isterseniz iptal'e dokunun;
5. Bittiğinde sonuç eklenir ve harici metin altyazı olarak seçilir. Bundan sonra sıradan bir harici altyazıdır: sözcüklere dokunup arayın, [altyazı listesini](/faq/video-shortcuts.tr), otomatik duraklatmayı, zamanlama ayarını ve ikincil altyazıları kullanın.

Tanıma hızlıdır: her altyazı görüntüsü zaten kırpılmış bir metin satırıdır; bu yüzden Fushi onu tüm bir manga sayfası gibi değil “bir metin satırı” olarak tanır, birkaç tanıma oturumunu paralel çalıştırır ve birbirinden farklı her altyazı görüntüsünü yalnızca bir kez tanır. Altyazı parçasını okumak, video dosyasının tamamını bir kez baştan sona geçmek demektir; bu yüzden büyük dosyalarda, yavaş disklerde veya NAS'ta bu adım biraz zaman alır.

## Doğruluk ve tanıma motorları

OCR ayarları manga OCR ile ortaktır (**Ayarlar → Modeller → OCR**; ya da oraya gitmek için ilerleme kartındaki / başlangıç penceresindeki **OCR ayarları**'na dokunun). Seçenekler:

- **Otomatik (asla Lens'e yüklenmez)**: önceden kurduğunuz çevrimdışı bir motoru tercih eder;
- **Yerel ONNX**: tamamen çevrimdışı; seçilen model ilk kullanımda indirilir, hız ve doğruluk modele ve donanıma bağlıdır;
- **Cihaz OCR'ı**: sistemin yerleşik metin tanıması — indirme yok, tamamen çevrimdışı, hiçbir şey yüklenmez;
- **Google Lens**: bağlantı gerekir ve görüntüyü Google'a yükler, model indirmesi gerekmez;
- [Fushi Interconnect](/faq/interconnect.tr) ile işi eşleştirilmiş bir Interconnect sunucusuna da devredebilirsiniz.

Altyazılar basılı ve düzenli yerleşimlidir; bu yüzden genellikle manga konuşma balonlarından daha kolay okunur. Ancak kalın kontur ve gölgeli stilize yazılar, efekt altyazıları ve hareketli arka planların üzerindeki altyazılar yanlış karakterlere yol açabilir; çok fazla furigana içeren altyazılar da daha dikkatli kontrol edilmeyi hak eder. **Yapay zeka ile tanıma**'yı da açabilirsiniz (yine OCR ayarlarında, varsayılan olarak kapalı): yerel tanımadan sonra emin olamadığı karakterler (ya da hepsi), yeniden okunmak üzere “Ayarlar › Yapay zeka” bölümünde atanan görü modeline gönderilir. Yeniden okuma yerel sonucu asla geciktirmez — önce yerel metin görünür, yeniden okuma geri döndüğünde onun yerini alır. Bu, kırpılmış altyazı görüntülerini atadığınız sağlayıcıya yükler ve ücreti o sağlayıcı keser; sağlayıcı atanmamışsa hiçbir şey gönderilmez.

Kart oluşturmadan önce tanınan satırın resimle uyuştuğunu kontrol edin; yanlış karakterleri kaydetmeden önce kart düzenleyicide düzeltin.

## Uzak oynatma, altyazıları gizleme ve diğer ayrıntılar

- **Desteklenen biçimler**: üç görüntü altyazı biçiminin hepsi — PGS, VobSub ve DVB — hem duraklatınca arama hem de tüm parçayı dönüştürme için çalışır.
- **Uzak oynatma da çalışır**: başka bir cihazdaki videoyu Fushi Interconnect üzerinden izlediğinizde, o ana makine tüm altyazı parçasını çıkarıp geri gönderir; böylece telefonunuzun filmin tamamını okuması gerekmez. Bir [medya sunucusundan](/faq/media-servers.tr) veya ağ adresinden oynatırken parça akıştan çıkarılır. Her satırın gerçek başlangıç ve bitiş zamanları vardır; bu nedenle kartlar yine cümle sesini taşır. Çok eski Interconnect ana makineleri parçaları bütün olarak gönderemez; bu durumda tüm parçayı dönüştürme hata bildirir, duraklatınca arama ise oynatma sırasında kaydedilen zamanlamalarla çalışmaya devam eder.
- **Altyazıları gizleme**: dinleme pratiği için “Altyazıları gizle” seçeneği (bulanıklaştır / gizle), görüntü altyazılarını resmin alt kısmının tamamını değil, tam olarak altyazı görüntüsünün bulunduğu yeri bulanıklaştırır — bkz. [ikincil altyazıyı köprü olarak kullanma](/faq/secondary-subtitle.tr).
- **Tanıma CPU üzerinde çalışır**: testlerde, genişliği satırdan satıra değişen altyazı görüntülerinde GPU hızlandırması bir fayda sağlamadı; bu yüzden altyazı OCR'ı bilerek CPU üzerinde çalışır. İlerleme kartındaki “Motor: …” satırı fiilen kullanılan motoru gösterir.
- **Daha önceki dönüştürmelerde yinelenen satırlar var**: tüm parçayı dönüştürmenin erken sürümleri aynı satırı, araya furigana parçaları karışarak birkaç kez tekrarlayabiliyordu. Bu artık düzeltildi, ancak eski dönüştürülmüş bir altyazı eski sonucu korur — “Metin altyazıya dönüştür”ü yeniden çalıştırmanız yeterli.

## Varsa metin altyazıyı tercih edin

Ne kadar doğru olursa olsun OCR yine de bir tanıma işlemidir. Aynı yapım için Japonca bir metin altyazı bulabiliyorsanız (çoğu animenin Jimaku'da bir altyazısı vardır), onu kullanmak daha basittir — bkz. [anime için Japonca altyazı nasıl bulunur](/faq/subtitle-download.tr).

Henüz Fushi'niz yoksa [indirme sayfasından](/tr/download) edinin.
