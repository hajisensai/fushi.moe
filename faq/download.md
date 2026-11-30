---
title: "Fushi 下载很慢、下载失败或下载页打不开怎么办？"
description: "官网下载页会自动在 Cloudflare 镜像和 GitHub 之间选能用的来源，点「下载」后分片并发拉取并做 SHA-256 校验；还是慢就点「GitHub 直链」交给 IDM / aria2，或者直接去 GitHub Releases 下载。装好之后的应用内更新也可以在「首选下载源」里换来源。"
category: "遇到问题"
order: 310
date: 2026-11-30
---

先试[下载页](/zh-cn/download)本身的办法，不行再换来源：

1. **下载页会自动选来源**：打开时测一遍 Cloudflare 镜像和 GitHub，挑能连上的那个（也可以手动切到「Cloudflare 镜像」或「GitHub 直连」）。
2. **点「下载」是分片并发下载**：浏览器把安装包切成多段同时拉，拼好后按发布清单做 SHA-256 校验，看到「SHA-256 校验通过」说明文件完整；浏览器不支持时自动退回普通下载。
3. **还是慢或总断**：点那一行旁边的「GitHub 直链」，交给 IDM、aria2 这类自带多线程的下载器。
4. **下载页整个打不开**：直接去 [GitHub Releases](https://github.com/hajisensai/Fushi/releases) 找对应平台的文件（文件名对照见[安卓](/faq/android-install)、[Windows](/faq/windows-install)、[macOS](/faq/macos-install)、[Linux](/faq/linux)各篇）。iOS 不用下载文件，走 TestFlight，见[iOS 版怎么装？](/faq/ios-limits)。

装好以后就不用再回下载页了：Fushi 会自己检查更新，在 **设置 → 系统与关于 → 应用更新** 的「首选下载源」里可以选「自动（推荐）」「Cloudflare 镜像」或「GitHub 直连」，所选来源不可用时会自动回退。

约 9.5 GB 的推荐包另有分片直链和整包下载方式，见[推荐包是什么？一定要装吗？](/faq/pack)。
