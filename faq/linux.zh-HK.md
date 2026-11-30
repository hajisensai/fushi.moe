---
title: "Linux 能用 Fushi 嗎？有沒有 Linux 安裝包？"
description: "有：Linux 桌面版 3.4.1 起正式出包，主推官方 Flatpak 包（x86_64，WPE WebKit、mpv 等依賴都在包裡，可在應用內更新），在官網下載頁就能拿到；另有便攜的 tar.gz 包放在 GitHub Releases；也可以自己從原始碼構建。想在 Linux 伺服器 / NAS 上跑 Fushi，用官方提供 Linux 包的無頭服務端 fushi_server。"
category: "安裝與配置"
order: 41.5
date: 2026-11-30
lang: zh-HK
---

分兩種情況回答：

- **Linux 桌面 app**：有官方安裝包——主推 **Flatpak（x86_64）**，在[下載頁](/zh-hk/download)的 Linux 一行下載；另有便攜的 **tar.gz**（給不用 Flatpak 的發行版），只放在 [GitHub Releases](https://github.com/hajisensai/Fushi/releases)。正式版從 3.4.1 起提供，除錯版每次構建都出。願意的話也可以自己從原始碼構建（見下文）。
- **Linux 伺服器 / NAS**：有官方包。無頭服務端 **fushi_server** 提供 Linux x64 版，裝在家用伺服器、NAS 或 VPS 上，給手機和電腦上的 Fushi 當媒體庫主機，見[Fushi 服務端（fushi_server）是什麼？](/faq/server.zh-HK)。

## 怎麼安裝 Flatpak 版？

1. 系統裡要有 Flatpak（多數發行版自帶或一條命令裝上；Steam Deck 桌面模式自帶）。
2. 從下載頁拿到 `fushi-<版本>-linux-x86_64.flatpak`，執行 `flatpak install --user fushi-<版本>-linux-x86_64.flatpak`。它依賴的 GNOME 執行時會從 Flathub 自動拉取。
3. 或者不下載檔案，直接從 Fushi 的 Flatpak 倉庫裝：`flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref`（測試版、除錯版分別用 `app.fushi.reader.beta.flatpakref`、`app.fushi.reader.debug.flatpakref`）。

裝好後在應用選單裡開啟 Fushi。更新：應用內「檢查更新」會經 Flatpak 門戶拉新版本並重啟，也可以直接 `flatpak update`。更新通道跟著你裝的分支走（正式版 `stable` / 測試版 `beta` / 除錯版 `debug`），要換通道就重灌另一個分支。

Flatpak 包裡已經帶了 **WPE WebKit**（閱讀器、查詞彈窗、小說源用的 WebView）和 **mpv**（影片播放），不需要另裝這些發行版包。

## 不用 Flatpak：tar.gz 便攜包

[GitHub Releases](https://github.com/hajisensai/Fushi/releases) 裡的 `fushi-<版本>-linux-x64.tar.gz`（官網下載頁不提供）是整個程式目錄，解壓後直接執行裡面的 `fushi`。它沒有應用內安裝器，「檢查更新」發現新版時只會打開發布頁，要自己下載新包替換。它在 Debian 13（trixie）上構建，目標機的 glibc 不能比它舊，也就是 Debian 13、Ubuntu 25.04、Fedora 42 及以後，或 Arch / SteamOS 這類滾動發行版；執行庫和原始碼構建時一樣要自己裝（見下文「其他執行時依賴」和 WPE WebKit 一節）。

## 功能上有什麼不同？

功能上和 Windows / macOS 桌面版基本一致：讀 EPUB 輕小說、看漫畫、看本地番劇、查詞制卡（Fushi 內建複習，或連 Anki 桌面版 + AnkiConnect）、應用外查詞與截圖識字、Mihon 擴充套件、互聯、雲備份都在。**Galgame 文本 / 語音捕獲只在 Windows**，Linux 上的「遊戲」頁是串流接收端，可以從已配對的 Windows 電腦啟動遊戲並串流過來。Linux 版官方釋出前不會在每個發行版上逐版測試，只在 Linux 上出現的問題歡迎反饋或提交修復。

## 自己從原始碼構建：閱讀器和查詞彈窗依賴什麼？（WPE WebKit）

以下幾節針對**自己從原始碼構建**的版本，tar.gz 包也要同樣的執行庫；用 Flatpak 包的話這些依賴都已隨包。

Fushi 的 EPUB 閱讀器、查詞彈窗、LNReader 小說源這些介面跑在 WebView 裡。在 Linux 上，WebView 用的是 **WPE WebKit**，而且是**可選**的執行時依賴：

- **裝了 WPE**：功能完整。Debian / Ubuntu 25.04 及以後裝 `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`；Fedora / Arch 裝 `wpewebkit`。
- **沒裝 WPE**：app 照常啟動，不靠 WebView 的部分正常用，閱讀器 / 查詞彈窗 / 小說源的位置會顯示原因和安裝提示，不會直接崩潰。
- **Ubuntu 24.04 要注意**：官方源裡**沒有** WPE；另外 Ubuntu 24.04 起的 AppArmor 預設限制非特權 user namespace，而 WPE 的沙箱需要它，被限制時 WebView 同樣不可用（Fushi 會顯示原因）。Docker 容器裡預設也沒有 user namespace。

構建時也一樣：只有構建機裝了 WPE 開發包，才會編出 WebView 的實現庫；沒裝也能編出一個能啟動、但沒有 WebView 的版本。

## 其他執行時依賴（原始碼構建）

執行自己編的版本的機器需要這些發行版包：

- **GTK 3**、**libmpv2**（影片播放）、**libkeybinder-3.0**（全域性快捷鍵）；
- **ffmpeg / ffprobe** 在 PATH 裡（Linux 版不隨包帶精簡 ffmpeg，用系統的）；
- **parecord**（錄音，PulseAudio 或 PipeWire-pulse 提供）；
- 可選：**Open JTalk**（制卡單詞發音的最後兜底，能讀漢字；Debian / Ubuntu 是 `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`）或 **espeak-ng**（只能讀純假名）。

內建 BT 引擎的庫是可選隨包的：編的時候沒帶上，下載功能會改用外接 qBittorrent，見[BT 下載是什麼？](/faq/bittorrent.zh-HK)。

## 怎麼從原始碼構建？

完整步驟在 [GitHub 倉庫的 Building 一節](https://github.com/hajisensai/Fushi#building)，Linux 的細節（依賴清單、打包注意事項、在 Docker 裡驗證的方法）在倉庫的 `docs/agent/build.md`「Linux 桌面（原始碼構建）」。大致是：

1. 裝 **Flutter 3.50.0**（倉庫鎖定這個版本，3.44 及更早版本編不過）。
2. 裝構建依賴。以 Debian trixie 為例：`clang cmake ninja-build make pkg-config g++`（g++ 需要 14 以上）、`libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`；要 WebView 再加 `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`。
3. 在倉庫根目錄跑 `bash tool/bootstrap.sh`（一次完成依賴獲取和補丁），再進 `fushi/` 執行 `flutter build linux --release`。
4. 產物在 `build/linux/x64/release/bundle/`，整個 bundle 目錄一起拷走執行，不要只拷執行檔。

倉庫裡不帶 `.desktop` 檔案，檔案關聯和 `fushi://` 連結要自己寫一個 `.desktop` 註冊；Fushi 在同一會話裡是單例項，第二次啟動會把要開啟的檔案交給已經開著的視窗。

## 編好的包拷到另一臺機器打不開怎麼辦？

在構建機上跑得好好的，換一臺機器就起不來，幾乎都是缺執行庫。排查順序：

1. 在目標機的 bundle 目錄裡執行 `ldd ./fushi | grep "not found"`，列出來的就是缺的庫。正常情況下只應該缺上面「其他執行時依賴」裡那些發行版包，裝上即可。
2. 執行 `find lib -xtype l`，確認 `lib/` 下沒有指向構建機路徑的懸空連結——複製時要保留整個 bundle 目錄結構，Fushi 的詞典引擎、BT 引擎、pdfium 等原生庫都是從執行檔旁邊的 `lib/` 裡按絕對路徑載入的。
3. 注意在構建機上檢查永遠是綠的：外掛在構建期記下的庫搜尋路徑會指回構建目錄。想確認一份包真的能分發，要在一臺乾淨的機器或容器裡驗。
4. 能啟動但閱讀器、查詞彈窗是空的，看那塊區域顯示的原因：多半是沒裝 WPE，或者系統禁止了非特權 user namespace（見上一節）。

自己打包（比如做成發行版倉庫裡的包）時，把這些執行時依賴寫進包的依賴宣告，再附上一個 `.desktop` 檔案，使用者裝完就能直接從選單開啟。

## 只想在 Linux 伺服器上跑：用 fushi_server

如果你的 Linux 機器是放在角落裡的 NAS 或伺服器，不需要桌面 app，直接用 **fushi_server**：

- 從 [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) 下載 `fushi_server-…-linux-x64.tar.gz`（正式版 / 測試版 / 除錯版三個通道跟著 app 自動釋出），解壓即用；也有官方 Docker 映象，內建 BT 引擎和 OCR / 字幕識別用的 onnxruntime 都已隨包；
- 需要 glibc 2.35 及以上（Debian 12 / Ubuntu 22.04 及以後），ffmpeg / ffprobe 要在 PATH 或在配置裡寫路徑；
- 它帶 WebUI，能掃描你的影片 / 書 / 漫畫目錄入庫、整卷漫畫 OCR、字幕識別、代下載，手機和電腦上的 Fushi 通過 [Fushi 互聯](/faq/interconnect.zh-HK)配對後直接瀏覽和拉流。

部署步驟見[Fushi 服務端（fushi_server）是什麼？](/faq/server.zh-HK)。其他平臺見[支援哪些平臺？](/faq/platforms.zh-HK)和[Windows 怎麼安裝 Fushi？](/faq/windows-install.zh-HK)。
