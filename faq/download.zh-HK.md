---
title: "Fushi 下載很慢、下載失敗或下載頁打不開怎麼辦？"
description: "官網下載頁會自動在 Cloudflare 映象和 GitHub 之間選能用的來源，點「下載」後分片併發拉取並做 SHA-256 校驗；還是慢就點「GitHub 直鏈」交給 IDM / aria2，或者直接去 GitHub Releases 下載。裝好之後的應用內更新也可以在「首選下載源」裡換來源。"
category: "遇到問題"
order: 310
date: 2026-11-30
lang: zh-HK
---

先試[下載頁](/zh-hk/download)本身的辦法，不行再換來源：

1. **下載頁會自動選來源**：開啟時測一遍 Cloudflare 映象和 GitHub，挑能連上的那個（也可以手動切到「Cloudflare 映象」或「GitHub 直連」）。
2. **點「下載」是分片併發下載**：瀏覽器把安裝包切成多段同時拉，拼好後按釋出清單做 SHA-256 校驗，看到「SHA-256 校驗通過」說明檔案完整；瀏覽器不支援時自動退回普通下載。
3. **還是慢或總斷**：點那一行旁邊的「GitHub 直鏈」，交給 IDM、aria2 這類自帶多執行緒的下載器。
4. **下載頁整個打不開**：直接去 [GitHub Releases](https://github.com/hajisensai/Fushi/releases) 找對應平臺的檔案（檔名對照見[安卓](/faq/android-install.zh-HK)、[Windows](/faq/windows-install.zh-HK)、[macOS](/faq/macos-install.zh-HK)、[Linux](/faq/linux.zh-HK)各篇）。iOS 不用下載檔案，走 TestFlight，見[iOS 版怎麼裝？](/faq/ios-limits.zh-HK)。

裝好以後就不用再回下載頁了：Fushi 會自己檢查更新，在 **設定 → 系統與關於 → 應用更新** 的「首選下載源」裡可以選「自動（推薦）」「Cloudflare 映象」或「GitHub 直連」，所選來源不可用時會自動回退。

約 9.5 GB 的推薦包另有分片直鏈和整包下載方式，見[推薦包是什麼？一定要裝嗎？](/faq/pack.zh-HK)。
