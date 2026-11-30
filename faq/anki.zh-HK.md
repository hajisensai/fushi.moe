---
title: "Fushi 怎麼連線 Anki？電腦、安卓、iPhone 各要裝什麼？"
description: "Fushi 預設用內建的 Fushi 複習，不用裝 Anki；想繼續用 Anki 的：Windows / macOS / Linux 裝 Anki 桌面版 + AnkiConnect 外掛，Android 裝 AnkiDroid，iOS 裝 AnkiMobile，然後在 Fushi 的「設定 → 制卡」裡點「建立並選用 Lapis」。Anki 沒開時卡片先存進待發卡片；不裝 Anki 也能直接同步到 Anki 伺服器。"
category: "複習與制卡"
order: 57
date: 2026-11-30
lang: zh-HK
---

Fushi 預設用內建的 [Fushi 複習](/faq/srs.zh-HK)：制的卡直接進它的牌組，不用裝 Anki，也不用連線什麼。這篇是給想繼續用 Anki（AnkiDroid、AnkiMobile 或桌面版 Anki）的人。

## 如果你想繼續用 Anki

Fushi 通過三種 Anki 客戶端送卡，按裝置裝：

- **Windows / macOS / Linux**：裝 Anki，再裝 [AnkiConnect](https://ankiweb.net/shared/info/2055492159) 外掛（Anki 開著時，Fushi 制卡設定裡的「安裝 AnkiConnect」可以替你下載並交給 Anki，按 Anki 的提示確認、重啟即可），制卡時保持 Anki 開著；開啟制卡設定裡的「啟動 Fushi 時自動啟動 Anki」就不用每次自己開。
- **Android**：裝 AnkiDroid。
- **iOS**：裝 AnkiMobile。

在新手引導「複習方式」一步點「改用 Anki…」，或在 **設定 → 制卡** 把「挖詞目標」改成 **Anki**，連上之後，點「建立並選用 Lapis」就能一鍵建好內建 Lapis 模板的牌組。

之後看番、讀書、玩遊戲時點詞查釋義，點旁邊的加號就製成一張卡，卡上帶原句、截圖 / 影片片段和原聲音訊。

影片片段卡要筆記型別能播影片：用的不是 Fushi 建的 Lapis、而是自己的模板（Kiku 等）時，在 **設定 → 制卡** 的「影片播放適配」裡點「啟用 / 更新」改一下模板（會先備份，可以恢復原模板）；沒適配的筆記型別會自動改用 GIF + 音訊。

## Anki 沒開或連不上怎麼辦

連不上 Anki 時做的卡不會丟：它們先存進本機的 **待發卡片**，下次能連上 Anki 時自動補發，也可以在 **設定 → 制卡 → 待發卡片** 裡點「全部發送」。想攢一批再一次性發，就開啟「批次制卡」。

還有兩種不用在制卡的裝置上裝 Anki 的辦法：

- **交給另一臺裝置**：手機配好 [Fushi 互聯](/faq/interconnect.zh-HK)後開啟「制卡到 Fushi 互聯服務端」，卡進電腦的 Anki；電腦關機時卡先存在手機上，連上再補發。用雲盤同步（Google Drive、WebDAV 等）的話，也可以在裝了 Anki 的那臺裝置上開啟「接收其他裝置的卡片」，其他裝置制的卡經同步轉交給它。
- **直接同步到 Anki 伺服器**：**設定 → 制卡 → Anki 同步（無需安裝 Anki）**，開啟「直接同步到 Anki」，填自建同步伺服器地址和賬號，「登入並下載牌組集合」。留空伺服器地址就是 AnkiWeb——但 AnkiWeb 的服務條款只允許官方客戶端同步，Fushi 會如實表明身份，AnkiWeb 可能拒絕連線或對賬號採取措施；自建同步伺服器沒有這項限制。

## 想改回 Fushi 複習呢？

Fushi 自帶間隔複習（底欄 **複習**）。在 **設定 → 制卡** 的「挖詞目標」裡選 **Fushi 複習**，制的卡就直接進 Fushi 自己的牌組，五個平臺都能用，也能匯入 Anki 的 `.apkg` / `.colpkg`、匯出 `.apkg`，見[不裝 Anki 能複習嗎？](/faq/srs.zh-HK)。
