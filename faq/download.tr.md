---
title: "Fushi indirmesi yavaş, sürekli başarısız oluyor ya da indirme sayfası açılmıyor — ne yapmalı?"
description: "Fushi indirme sayfası, Cloudflare aynası ile GitHub arasından çalışan kaynağı otomatik seçer; \"İndir\" dosyayı paralel parçalar hâlinde alır ve SHA-256 değerini doğrular. Hâlâ yavaş mı? \"GitHub doğrudan\" bağlantısını IDM / aria2 ile kullanın ya da doğrudan GitHub Releases'ten indirin. Kurulumdan sonra uygulama içi güncellemelerde \"Tercih edilen indirme kaynağı\"nı seçebilirsiniz."
category: "Sorun giderme"
order: 310
date: 2026-11-30
lang: tr
---

Önce [indirme sayfasının](/tr/download) zaten sunduklarını deneyin, sonra kaynağı değiştirin:

1. **Sayfa kaynağı sizin için seçer**: yüklenirken Cloudflare aynasını ve GitHub'ı sınar, yanıt vereni kullanır ("Cloudflare aynası" ya da "GitHub doğrudan" seçeneğini kendiniz de seçebilirsiniz).
2. **"İndir" dosyayı paralel parçalar hâlinde alır**: tarayıcı dosyayı parçalara böler, hepsini aynı anda indirir, birleştirir ve sürüm bildirimindeki SHA-256 değeriyle karşılaştırır — "SHA-256 doğrulandı" dosyanın eksiksiz olduğu anlamına gelir. Bunu yapamayan tarayıcılar normal indirmeye geçer.
3. **Hâlâ yavaş ya da sürekli kopuyor**: düğmenin yanındaki "GitHub doğrudan" bağlantısını IDM veya aria2 gibi çok iş parçacıklı bir indirme yöneticisine verin.
4. **İndirme sayfası hiç açılmıyor**: doğrudan [GitHub Releases](https://github.com/hajisensai/Fushi/releases) sayfasına gidin ve platformunuza uygun dosyayı seçin (dosya adları [Android](/faq/android-install.tr), [Windows](/faq/windows-install.tr), [macOS](/faq/macos-install.tr) ve [Linux](/faq/linux.tr) makalelerinde listelenir). iOS için indirilecek bir dosya yoktur — TestFlight üzerinden kurulur, bkz. [iOS sürümünü nasıl kurarım?](/faq/ios-limits.tr).

Fushi kurulduktan sonra indirme sayfasına artık gerek kalmaz: Fushi güncellemeleri kendisi denetler ve **Ayarlar → Sistem ve hakkında → Uygulama güncellemeleri** altında "Tercih edilen indirme kaynağı" "Otomatik (önerilir)", "Cloudflare aynası" veya "GitHub doğrudan" olabilir; seçilen kaynak kullanılamıyorsa otomatik olarak diğerlerine geçilir.

9,5 GB'lık önerilen paketin kendine ait parça dosyası bağlantıları ve tam paket indirmeleri vardır, bkz. [Önerilen paket nedir?](/faq/pack.tr).
