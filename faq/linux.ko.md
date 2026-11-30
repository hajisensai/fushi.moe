---
title: "Fushi를 Linux에서 쓸 수 있나요? Linux용 패키지가 있나요?"
description: "네. 정식 버전은 3.4.1부터 Linux 데스크톱 앱을 배포합니다. 주로 공식 Flatpak(x86_64)이며, WPE WebKit, mpv 등 의존성이 모두 들어 있고 앱 안에서 업데이트할 수 있으며 다운로드 페이지에서 받을 수 있습니다. 그 밖에 휴대용 tar.gz가 GitHub Releases에 있고, 소스에서 직접 빌드할 수도 있습니다. Linux 서버나 NAS에서 Fushi를 돌리려면 Linux 공식 패키지도 제공하는 헤드리스 fushi_server를 사용하세요."
category: "설치와 설정"
order: 41.5
date: 2026-11-30
lang: ko
---

무엇을 뜻하느냐에 따라 답이 두 가지입니다.

- **Linux 데스크톱 앱**: 공식 패키지가 있습니다. 주력은 **Flatpak(x86_64)**이며 [다운로드 페이지](/ko/download)의 Linux 행에서 받을 수 있습니다. Flatpak을 쓰지 않는 배포판용으로 휴대용 **tar.gz**도 있는데, 이것은 [GitHub Releases](https://github.com/hajisensai/Fushi/releases)에만 있습니다. 정식 버전은 3.4.1부터 포함되며, 디버그 빌드는 매번 함께 나옵니다. 원하면 직접 소스에서 빌드할 수도 있습니다(아래 참고).
- **Linux 서버 / NAS**: 공식 패키지가 있습니다. 헤드리스 서버 **fushi_server**는 Linux x64 빌드를 제공하며, 홈 서버, NAS, VPS에 설치해 휴대폰과 컴퓨터의 Fushi를 위한 미디어 라이브러리 호스트로 쓸 수 있습니다. 자세한 내용은 [Fushi 서버(fushi_server)란?](/faq/server.ko)을 보세요.

## Flatpak은 어떻게 설치하나요?

1. 시스템에 Flatpak이 필요합니다(대부분의 배포판에 기본으로 들어 있거나 명령 한 줄로 설치할 수 있고, Steam Deck의 데스크톱 모드에는 기본 내장입니다).
2. 다운로드 페이지에서 `fushi-<version>-linux-x86_64.flatpak`을 받아 `flatpak install --user fushi-<version>-linux-x86_64.flatpak`을 실행하세요. 필요한 GNOME 런타임은 Flathub에서 자동으로 받아옵니다.
3. 파일 없이 Fushi의 Flatpak 저장소에서 바로 설치할 수도 있습니다: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (베타와 디버그 빌드는 `app.fushi.reader.beta.flatpakref`, `app.fushi.reader.debug.flatpakref`).

그다음 애플리케이션 메뉴에서 Fushi를 열면 됩니다. 업데이트: 앱 안의 '업데이트 확인'이 Flatpak 포털로 새 버전을 받아 다시 시작하며, `flatpak update`를 실행해도 됩니다. 업데이트 채널은 설치한 브랜치를 따릅니다(정식 버전은 `stable`, 베타는 `beta`, 디버그 빌드는 `debug`). 채널을 바꾸려면 다른 브랜치를 설치하세요.

Flatpak에는 **WPE WebKit**(리더, 단어 검색 팝업, 소설 소스 뒤에서 도는 WebView)과 **mpv**(동영상 재생)가 이미 들어 있으므로 배포판 패키지를 직접 설치할 필요가 없습니다.

## Flatpak 없이: 휴대용 tar.gz

[GitHub Releases](https://github.com/hajisensai/Fushi/releases)(다운로드 페이지에는 없음)의 `fushi-<version>-linux-x64.tar.gz`는 프로그램 폴더 전체입니다. 압축을 풀고 안의 `fushi`를 실행하세요. 앱 내 설치 기능은 없어서, '업데이트 확인'이 새 버전을 찾아도 릴리스 페이지만 열어 주며 폴더는 새 패키지로 직접 교체해야 합니다. Debian 13(trixie)에서 빌드되므로 실행하는 쪽에도 최소 그 정도의 glibc가 필요합니다. Debian 13, Ubuntu 25.04, Fedora 42 이상, 또는 Arch / SteamOS 같은 롤링 배포판이면 됩니다. 런타임 라이브러리는 소스 빌드와 마찬가지로 직접 설치합니다(아래 '그 밖의 런타임 의존성'과 WPE WebKit 절 참고).

## 다른 데스크톱 버전과 무엇이 다른가요?

기능은 Windows / macOS 데스크톱 앱과 거의 같습니다. EPUB 라이트 노벨, 만화, 로컬 애니메이션, 단어 검색과 카드 만들기(Fushi 내장 복습 또는 Anki 데스크톱 + AnkiConnect), 앱 밖 단어 검색과 화면 OCR, Mihon 확장 프로그램, 상호 연결, 클라우드 백업이 모두 있습니다. **Galgame 텍스트 / 음성 캡처는 Windows 전용**이며, Linux의 '게임' 페이지는 페어링한 Windows PC에서 게임을 실행하고 스트리밍으로 즐기는 클라이언트입니다. 릴리스는 Linux 배포판마다 하나하나 테스트하지는 않습니다. Linux에서만 생기는 문제가 있다면 피드백과 수정을 환영합니다.

## 소스에서 빌드할 때: 리더와 단어 검색 팝업은 무엇에 의존하나요? (WPE WebKit)

이어지는 몇 개 절은 **직접 소스에서 컴파일한** 빌드에 해당하며, tar.gz에도 같은 런타임 라이브러리가 필요합니다. Flatpak에는 이 의존성이 이미 들어 있습니다.

Fushi의 EPUB 리더, 단어 검색 팝업, LNReader 소설 소스 같은 화면은 WebView 안에서 실행됩니다. Linux에서 이 WebView는 **WPE WebKit**이며 **선택적인** 런타임 의존성입니다.

- **WPE가 설치된 경우**: 모든 것이 동작합니다. Debian / Ubuntu 25.04 이상에서는 `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`을, Fedora / Arch에서는 `wpewebkit`을 설치하세요.
- **WPE가 없는 경우**: 앱은 실행되고 WebView가 필요 없는 기능은 모두 동작합니다. 리더 / 단어 검색 팝업 / 소설 소스가 있어야 할 자리에는 충돌 대신 이유와 설치 안내가 표시됩니다.
- **Ubuntu 24.04 주의**: 공식 저장소에 WPE가 **없습니다**. 게다가 Ubuntu 24.04부터 AppArmor가 권한 없는 사용자 네임스페이스를 기본으로 제한하는데 WPE의 샌드박스에는 이것이 필요합니다. 제한되어 있으면 WebView도 쓸 수 없습니다(Fushi가 이유를 보여 줍니다). Docker 컨테이너에도 기본적으로 사용자 네임스페이스가 없습니다.

빌드도 마찬가지로, WebView 구현 라이브러리는 빌드 머신에 WPE 개발 패키지가 있을 때만 빌드됩니다. 없어도 실행되는 빌드는 만들어지지만 WebView는 없습니다.

## 그 밖의 런타임 의존성(소스 빌드)

직접 컴파일한 빌드를 실행하는 머신에는 다음 배포판 패키지가 필요합니다.

- **GTK 3**, **libmpv2**(동영상 재생), **libkeybinder-3.0**(전역 단축키)
- PATH에 있는 **ffmpeg / ffprobe**(Linux 빌드는 경량화한 ffmpeg를 포함하지 않고 시스템의 것을 씁니다)
- **parecord**(녹음. PulseAudio 또는 PipeWire-pulse가 제공)
- 선택: **Open JTalk**(카드 단어 음성의 마지막 대체 수단이며 한자도 읽을 수 있음. Debian / Ubuntu에서는 `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) 또는 **espeak-ng**(가나만)

내장 BitTorrent 엔진 라이브러리는 있을 때만 포함됩니다. 빌드에 들어 있지 않으면 다운로드는 외부 qBittorrent로 대체됩니다. 자세한 내용은 [BitTorrent란?](/faq/bittorrent.ko)을 보세요.

## 소스에서 빌드하려면?

전체 절차는 [GitHub 저장소의 Building 섹션](https://github.com/hajisensai/Fushi#building)에 있습니다. Linux 관련 내용(의존성 목록, 패키징 참고 사항, Docker에서 검증하는 방법)은 저장소의 `docs/agent/build.md` 중 "Linux 桌面（源码构建）"(Linux 데스크톱, 소스 빌드) 절에 있습니다. 대략 다음과 같습니다.

1. **Flutter 3.50.0**을 설치합니다(저장소가 이 버전에 고정되어 있으며 3.44 이하로는 빌드할 수 없습니다).
2. 빌드 의존성을 설치합니다. 예를 들어 Debian trixie에서는 `clang cmake ninja-build make pkg-config g++`(g++ 14 이상), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`입니다. WebView용으로는 `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`를 더합니다.
3. 저장소 루트에서 `bash tool/bootstrap.sh`를 실행하고(의존성 받기와 패치 적용이 한 번에 끝납니다), `fushi/`에서 `flutter build linux --release`를 실행합니다.
4. 결과물은 `build/linux/x64/release/bundle/`에 생깁니다. 실행하려면 실행 파일만이 아니라 bundle 디렉터리 전체를 복사하세요.

저장소에는 `.desktop` 파일이 들어 있지 않으므로 파일 연결과 `fushi://` 링크를 쓰려면 직접 작성해 등록해야 합니다. Fushi는 세션당 하나의 인스턴스만 실행되며, 다시 실행하면 열 파일이 이미 실행 중인 창으로 전달됩니다.

## 빌드한 앱이 다른 머신에서 실행되지 않아요. 어떻게 하죠?

빌드한 머신에서는 잘 돌아가는데 다른 머신에서 안 된다면 거의 항상 런타임 라이브러리가 빠진 것입니다. 다음 순서로 확인하세요.

1. 대상 머신의 bundle 디렉터리에서 `ldd ./fushi | grep "not found"`를 실행합니다. 나열되는 것이 빠진 라이브러리입니다. 보통은 위 '그 밖의 런타임 의존성'의 배포판 패키지만 빠져 있어야 하니 그것을 설치하세요.
2. `find lib -xtype l`을 실행해 `lib/` 아래에 빌드 머신을 가리키는 깨진 링크가 없는지 확인합니다. 복사할 때는 bundle 디렉터리 구조를 그대로 유지하세요. Fushi의 사전 엔진, BitTorrent 엔진, pdfium 같은 네이티브 라이브러리는 실행 파일 옆의 `lib/`에서 절대 경로로 로드됩니다.
3. 빌드 머신에서의 확인은 항상 통과한다는 점에 유의하세요. 플러그인이 빌드 시점에 라이브러리 검색 경로를 기록하는데, 그것이 빌드 디렉터리를 가리키기 때문입니다. 패키지가 정말 배포 가능한지 확실히 하려면 깨끗한 머신이나 컨테이너에서 검증하세요.
4. 실행은 되는데 리더나 단어 검색 팝업이 비어 있다면 그 영역에 표시된 이유를 읽어 보세요. 대개 WPE가 설치되지 않았거나 시스템이 권한 없는 사용자 네임스페이스를 막고 있는 경우입니다(위 참고).

커뮤니티를 위해 패키징한다면(예: 배포판 저장소) 패키지에 이 런타임 의존성을 선언하고, 설치 직후 메뉴에서 열 수 있도록 `.desktop` 파일을 포함하세요.

## Linux 서버에서만 쓰고 싶다면? fushi_server를 쓰세요

Linux 머신이 구석에 놓인 NAS나 서버이고 데스크톱 앱이 필요 없다면 **fushi_server**를 바로 쓰세요.

- [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases)에서 `fushi_server-…-linux-x64.tar.gz`를 받아 압축을 풉니다(정식, 베타, 디버그 채널 모두 앱과 함께 자동으로 릴리스됩니다). 공식 Docker 이미지도 있으며, 내장 BitTorrent 엔진과 OCR / 자막 인식에 쓰는 onnxruntime이 포함되어 있습니다.
- glibc 2.35 이상(Debian 12 / Ubuntu 22.04 이상)과 PATH의 ffmpeg / ffprobe(또는 설정에 지정한 경로)가 필요합니다.
- WebUI가 있고, 동영상 / 책 / 만화 폴더를 스캔해 라이브러리로 만들고, 만화를 권 단위로 OCR하고, 자막을 인식하고, 대신 다운로드할 수 있습니다. 휴대폰과 컴퓨터의 Fushi는 [Fushi 상호 연결](/faq/interconnect.ko)로 페어링해 서버를 바로 탐색하고 스트리밍합니다.

배포 절차는 [Fushi 서버(fushi_server)란?](/faq/server.ko)을 보세요. 다른 플랫폼은 [어떤 플랫폼을 지원하나요?](/faq/platforms.ko)와 [Windows에 Fushi를 설치하려면?](/faq/windows-install.ko)을 보세요.
