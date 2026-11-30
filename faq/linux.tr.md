---
title: "Fushi Linux'ta çalışır mı? Linux paketi var mı?"
description: "Evet: resmî sürümler 3.4.1'den beri Linux masaüstü uygulamasını içerir; esas olarak WPE WebKit, mpv ve diğer bağımlılıkları içinde barındıran, uygulamanın içinden güncellenen ve indirme sayfasında bulunan resmî bir Flatpak (x86_64) ile GitHub Releases'teki taşınabilir bir tar.gz olarak sunulur; kaynak koddan da derleyebilirsiniz. Fushi'yi bir Linux sunucusunda veya NAS'ta çalıştırmak için, resmî Linux paketleri de bulunan başsız fushi_server'ı kullanın."
category: "Kurulum ve ayarlar"
order: 41.5
date: 2026-11-30
lang: tr
---

Ne kastettiğinize bağlı olarak iki yanıt var:

- **Linux masaüstü uygulaması**: resmî paketler var — esas olarak [indirme sayfasındaki](/tr/download) Linux satırında bir **Flatpak (x86_64)**, ayrıca Flatpak'i olmayan dağıtımlar için yalnızca [GitHub Releases](https://github.com/hajisensai/Fushi/releases) üzerinde bulunan taşınabilir bir **tar.gz**. Resmî sürümlerde 3.4.1'den beri yer alır ve her debug derlemesi de bir tane içerir. İsterseniz yine de kendiniz kaynak koddan derleyebilirsiniz (aşağıya bakın).
- **Linux sunucuları / NAS**: resmî bir paket var. Başsız sunucu **fushi_server**, telefonlarınızdaki ve bilgisayarlarınızdaki Fushi için medya kitaplığı ana makinesi olarak bir ev sunucusuna, NAS'a veya VPS'e kurduğunuz bir Linux x64 derlemesiyle gelir; bkz. [Fushi sunucusu (fushi_server) nedir?](/faq/server.tr)

## Flatpak'i nasıl kurarım?

1. Sistemde Flatpak olmalı (çoğu dağıtımda hazır gelir ya da tek komutla kurulur; Steam Deck masaüstü modunda yerleşiktir).
2. İndirme sayfasından `fushi-<version>-linux-x86_64.flatpak` dosyasını alın ve `flatpak install --user fushi-<version>-linux-x86_64.flatpak` komutunu çalıştırın. Gereken GNOME çalışma zamanı Flathub'dan otomatik olarak çekilir.
3. Ya da dosyayı atlayıp doğrudan Fushi'nin Flatpak deposundan kurun: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (beta ve debug derlemeleri: `app.fushi.reader.beta.flatpakref` ve `app.fushi.reader.debug.flatpakref`).

Ardından Fushi'yi uygulama menünüzden açın. Güncellemeler: uygulama içindeki «Güncellemeleri kontrol et», yeni sürümü Flatpak portalı üzerinden çeker ve yeniden başlatır; ya da doğrudan `flatpak update` çalıştırın. Güncelleme kanalı kurduğunuz dalı izler (resmî sürümler için `stable`, betalar için `beta`, debug derlemeleri için `debug`); kanal değiştirmek için diğer dalı kurun.

Flatpak, **WPE WebKit**'i (okuyucunun, sözcük arama açılır penceresinin ve roman kaynaklarının arkasındaki WebView) ve **mpv**'yi (video oynatma) zaten içerir; bu dağıtım paketlerini kendiniz kurmanız gerekmez.

## Flatpak olmadan: taşınabilir tar.gz

[GitHub Releases](https://github.com/hajisensai/Fushi/releases) üzerindeki (indirme sayfasında değil) `fushi-<version>-linux-x64.tar.gz`, programın tüm klasörüdür; açın ve içindeki `fushi`'yi çalıştırın. Uygulama içi kurucusu yoktur: «Güncellemeleri kontrol et» yeni bir sürüm bulduğunda yalnızca sürüm sayfasını açar, klasörü yeni paketle kendiniz değiştirirsiniz. Debian 13'te (trixie) derlenir; bu yüzden hedef sistemde en az o glibc sürümü gerekir — Debian 13, Ubuntu 25.04, Fedora 42 veya sonrası ya da Arch / SteamOS gibi sürekli güncellenen bir dağıtım — ve çalışma zamanı kitaplıklarını tıpkı kaynak koddan derlemede olduğu gibi kendiniz kurarsınız (aşağıdaki «Diğer çalışma zamanı bağımlılıkları» ve WPE WebKit bölümüne bakın).

## Diğer masaüstü sürümlerinden farkı nedir?

Özellik açısından Windows / macOS masaüstü uygulamalarıyla temelde aynıdır: EPUB hafif romanlar, manga, yerel anime, sözcük arama ve kart oluşturma (Fushi'nin yerleşik tekrarı ya da Anki masaüstü + AnkiConnect), uygulama dışı arama ve ekran OCR'ı, Mihon uzantıları, cihazlar arası bağlantı ve bulut yedekleme hep mevcut. **Galgame metin / ses yakalama yalnızca Windows'ta vardır**; Linux'ta «Oyunlar» sayfası, eşleştirilmiş bir Windows bilgisayarda oyun başlatıp bunları akış olarak aktarabilen bir akış istemcisidir. Sürümler her Linux dağıtımında tek tek test edilmez; bir şey yalnızca Linux'ta bozuluyorsa geri bildirim ve düzeltmeler memnuniyetle karşılanır.

## Kaynak koddan derleme: okuyucu ve sözcük arama açılır penceresi neye bağlı? (WPE WebKit)

Sonraki birkaç bölüm **kaynak koddan kendinizin derlediği** bir yapı için geçerlidir; tar.gz de aynı çalışma zamanı kitaplıklarını gerektirir. Flatpak bu bağımlılıkları zaten içinde taşır.

Fushi'nin EPUB okuyucusu, sözcük arama açılır penceresi, LNReader roman kaynakları ve benzeri ekranlar bir WebView içinde çalışır. Linux'ta bu WebView **WPE WebKit**'tir ve **isteğe bağlı** bir çalışma zamanı bağımlılığıdır:

- **WPE kuruluysa**: her şey çalışır. Debian / Ubuntu 25.04 ve sonrasında `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1` kurun; Fedora / Arch'ta `wpewebkit` kurun.
- **WPE yoksa**: uygulama yine başlar ve WebView gerektirmeyen her şey çalışır; okuyucunun / sözcük arama açılır penceresinin / roman kaynaklarının olacağı yerde çökmek yerine nedeni ve bir kurulum ipucunu gösterir.
- **Ubuntu 24.04'te dikkat**: resmî depolarda WPE **yoktur**. Üstelik Ubuntu 24.04'ten itibaren AppArmor, ayrıcalıksız kullanıcı ad alanlarını varsayılan olarak kısıtlar ve WPE'nin korumalı alanı bunlara ihtiyaç duyar — kısıtlandığında WebView de kullanılamaz (Fushi nedeni gösterir). Docker kapsayıcılarında da varsayılan olarak kullanıcı ad alanları bulunmaz.

Derleme için de aynısı geçerlidir: WebView uygulama kitaplığı yalnızca derleme makinesinde WPE geliştirme paketleri varsa derlenir; yoksa yine de başlayan bir derleme elde edersiniz, ama WebView olmadan.

## Diğer çalışma zamanı bağımlılıkları (kaynak koddan derlemeler)

Kendi derlediğiniz yapıyı çalıştıran makinede şu dağıtım paketleri gerekir:

- **GTK 3**, **libmpv2** (video oynatma), **libkeybinder-3.0** (genel kısayollar);
- PATH üzerinde **ffmpeg / ffprobe** (Linux derlemesi küçültülmüş ffmpeg'i içermez; sistemdekini kullanır);
- **parecord** (kayıt; PulseAudio veya PipeWire-pulse tarafından sağlanır);
- isteğe bağlı: **Open JTalk** (kartlardaki sözcük sesi için son çare yedeği, kanji okuyabilir; Debian / Ubuntu'da: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) veya **espeak-ng** (yalnızca kana).

Yerleşik BitTorrent motoru kitaplığı yalnızca mevcutsa pakete dahil edilir: derlemenize girmediyse indirmeler harici bir qBittorrent'e döner; bkz. [BitTorrent nedir?](/faq/bittorrent.tr)

## Kaynak koddan nasıl derlerim?

Tüm adımlar [GitHub deposunun Building bölümünde](https://github.com/hajisensai/Fushi#building) yer alır; Linux'a özgü ayrıntılar (bağımlılık listesi, paketleme notları, Docker'da nasıl doğrulanacağı) deponun `docs/agent/build.md` dosyasındaki «Linux 桌面（源码构建）» (Linux masaüstü, kaynak koddan derleme) bölümündedir. Kabaca:

1. **Flutter 3.50.0** kurun (depo bu sürüme sabitlenmiştir; 3.44 ve öncesi derleyemez).
2. Derleme bağımlılıklarını kurun. Örneğin Debian trixie'de: `clang cmake ninja-build make pkg-config g++` (g++ 14 veya daha yeni), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; WebView için ayrıca `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev` ekleyin.
3. Deponun kökünde `bash tool/bootstrap.sh` çalıştırın (bağımlılıkları çeker ve yamaları tek seferde uygular), ardından `fushi/` içinde `flutter build linux --release` çalıştırın.
4. Sonuç `build/linux/x64/release/bundle/` içindedir. Çalıştırmak için yalnızca çalıştırılabilir dosyayı değil, bundle dizininin tamamını kopyalayın.

Depo bir `.desktop` dosyası içermez; dosya ilişkilendirmeleri ve `fushi://` bağlantıları için kendiniz bir tane yazıp kaydetmeniz gerekir. Fushi bir oturum içinde tek örnekli çalışır: yeniden başlatmak, açılacak dosyayı zaten çalışan pencereye iletir.

## Derlemem başka bir makinede başlamıyor — ne yapmalıyım?

Derleme makinesinde sorunsuz çalışıp başkasında çalışmadığında, neredeyse her zaman eksik bir çalışma zamanı kitaplığı vardır. Şu sırayla kontrol edin:

1. Hedef makinedeki bundle dizininde `ldd ./fushi | grep "not found"` çalıştırın; listelenenler eksiktir. Normalde yalnızca yukarıdaki «Diğer çalışma zamanı bağımlılıkları» bölümündeki dağıtım paketleri eksik olmalıdır — onları kurun.
2. `lib/` altında derleme makinesine işaret eden kopuk bağlantı olmadığından emin olmak için `find lib -xtype l` çalıştırın. Kopyalarken bundle dizininin yapısının tamamını koruyun: Fushi'nin sözlük motoru, BitTorrent motoru, pdfium ve diğer yerel kitaplıklar, çalıştırılabilir dosyanın yanındaki `lib/` içinden mutlak yolla yüklenir.
3. Derleme makinesindeki kontrollerin her zaman yeşil çıktığını unutmayın: eklentiler derleme sırasında, derleme dizinine geri işaret eden kitaplık arama yollarını kaydeder. Bir paketin gerçekten dağıtılabilir olduğundan emin olmak için temiz bir makinede veya kapsayıcıda doğrulayın.
4. Başlıyor ama okuyucu veya sözcük arama açılır penceresi boşsa, o alanda gösterilen nedeni okuyun: genellikle WPE kurulu değildir ya da sistem ayrıcalıksız kullanıcı ad alanlarını yasaklıyordur (yukarıya bakın).

Toplulukla paylaşmak için paketliyorsanız (örneğin bir dağıtım deposunda), bu çalışma zamanı bağımlılıklarını pakette belirtin ve kullanıcıların kurulumdan hemen sonra menüden açabilmesi için bir `.desktop` dosyası ekleyin.

## Sadece bir Linux sunucusunda mı istiyorsunuz? fushi_server kullanın

Linux makineniz bir köşede duran bir NAS veya sunucuysa ve masaüstü uygulamasına ihtiyacınız yoksa doğrudan **fushi_server**'ı kullanın:

- [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) adresinden `fushi_server-…-linux-x64.tar.gz` dosyasını indirip açın (resmî, beta ve debug kanalları uygulamayla birlikte otomatik olarak yayımlanır) — resmî bir Docker imajı da vardır; yerleşik BitTorrent motoru ile OCR / altyazı tanıma için kullanılan onnxruntime pakete dahildir;
- glibc 2.35 veya daha yenisi (Debian 12 / Ubuntu 22.04 ve sonrası) ile PATH üzerinde ffmpeg / ffprobe gerekir ya da yapılandırmada yollarının verilmesi gerekir;
- bir WebUI'si vardır; video / kitap / manga klasörlerinizi tarayıp kitaplığa ekleyebilir, tüm manga ciltlerine OCR uygulayabilir, altyazıları tanıyabilir ve sizin adınıza indirme yapabilir; telefonlarınızdaki ve bilgisayarlarınızdaki Fushi, [Fushi Bağlantısı](/faq/interconnect.tr) üzerinden onunla eşleşir ve içeriğe doğrudan göz atıp akış olarak oynatır.

Kurulum adımları için bkz. [Fushi sunucusu (fushi_server) nedir?](/faq/server.tr) Diğer platformlar için bkz. [Hangi platformlar destekleniyor?](/faq/platforms.tr) ve [Fushi'yi Windows'a nasıl kurarım?](/faq/windows-install.tr)
