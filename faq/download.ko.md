---
title: "Fushi 다운로드가 느리거나 계속 실패하거나 다운로드 페이지가 열리지 않아요. 어떻게 하나요?"
description: "Fushi 다운로드 페이지는 Cloudflare 미러와 GitHub 중 작동하는 쪽을 자동으로 고르고, \"다운로드\"는 파일을 여러 조각으로 나눠 병렬로 받은 뒤 SHA-256을 검증합니다. 그래도 느리다면 \"GitHub 직접\" 링크를 IDM / aria2에 넘기거나 GitHub Releases에서 바로 받으세요. 설치한 뒤에는 앱 내 업데이트에서 \"선호하는 다운로드 소스\"를 고를 수 있습니다."
category: "문제 해결"
order: 310
date: 2026-11-30
lang: ko
---

먼저 [다운로드 페이지](/ko/download)가 이미 제공하는 기능을 써 보고, 그래도 안 되면 소스를 바꾸세요.

1. **페이지가 알아서 소스를 고릅니다**: 불러올 때 Cloudflare 미러와 GitHub를 테스트해서 응답하는 쪽을 씁니다("Cloudflare 미러"나 "GitHub 직접"을 직접 고를 수도 있습니다).
2. **"다운로드"는 조각으로 나눠 병렬로 받습니다**: 브라우저가 파일을 여러 부분으로 나눠 동시에 받고, 합친 뒤 릴리스 매니페스트의 SHA-256과 대조합니다. "SHA-256 검증됨"이 보이면 파일이 온전하다는 뜻입니다. 이 방식을 지원하지 않는 브라우저는 일반 다운로드로 대체됩니다.
3. **그래도 느리거나 자꾸 끊길 때**: 버튼 옆의 "GitHub 직접" 링크를 IDM이나 aria2 같은 멀티스레드 다운로드 관리자에 넘기세요.
4. **다운로드 페이지가 아예 열리지 않을 때**: [GitHub Releases](https://github.com/hajisensai/Fushi/releases)로 바로 가서 사용 중인 플랫폼용 파일을 고르세요(파일 이름은 [Android](/faq/android-install.ko), [Windows](/faq/windows-install.ko), [macOS](/faq/macos-install.ko), [Linux](/faq/linux.ko) 문서에 나와 있습니다). iOS는 내려받을 파일이 없고 TestFlight로 설치합니다. [iOS 버전은 어떻게 설치하나요?](/faq/ios-limits.ko)를 참고하세요.

Fushi를 설치하고 나면 다운로드 페이지는 더 이상 필요 없습니다. Fushi가 스스로 업데이트를 확인하며, **설정 → 시스템 및 앱 정보 → 앱 업데이트**에서 "선호하는 다운로드 소스"를 "자동(권장)", "Cloudflare 미러", "GitHub 직접" 중에서 고를 수 있습니다. 고른 소스를 쓸 수 없으면 자동으로 다른 소스로 넘어갑니다.

9.5 GB 추천 팩은 분할 파일 링크와 전체 팩 다운로드가 따로 있습니다. [추천 팩이 무엇인가요?](/faq/pack.ko)를 참고하세요.
