---
title: "Fushi 서버(fushi_server)란 무엇이며, NAS나 Linux 서버에 어떻게 배포하나요?"
description: "fushi_server는 GUI가 없고 웹 관리 화면(WebUI)을 갖춘 Fushi 호스트로, NAS·홈 서버·VPS용입니다. 휴대폰과 컴퓨터를 Fushi 연동으로 페어링하면 서버의 애니메·책·만화를 스트리밍하고, 서버의 사전으로 단어를 검색하고, 만화 OCR·자막 인식(ASR)·애니메 다운로드·Fushi 복습을 서버에 맡길 수 있습니다. 공식 Docker 이미지가 있고, Linux 배포와 systemd 단계도 설명합니다."
category: "설치와 설정"
order: 56
date: 2026-11-30
lang: ko
---

[Fushi 연동](/faq/interconnect.ko)을 쓰는 일반적인 방식은 '컴퓨터가 호스트, 휴대폰이 클라이언트'입니다. 문제는 컴퓨터를 계속 켜 두어야 한다는 점입니다. 밖에 있을 때 집 컴퓨터의 애니메를 보려는데 컴퓨터가 절전 모드에 들어가 있는 일이 생깁니다. **fushi_server**는 바로 이런 경우를 위한 것으로, 그래픽 화면이 없는 Fushi 호스트 프로세스입니다. NAS, 홈 서버, VPS에서 실행하며 하루 종일 온라인 상태로 둘 수 있습니다.

데스크톱 Fushi가 호스트로 동작할 때와 **같은** 연동 호스트 코드를 실행하므로, 휴대폰이나 컴퓨터의 Fushi에서 따로 설정할 것이 없습니다. 한 번 페어링하면 소스 목록에서 호스트 서비스를 켠 컴퓨터와 똑같이 보입니다.

## 할 수 있는 일

| 기능 | 설명 |
|---|---|
| **미디어 라이브러리 호스트** | 서버의 동영상·책·만화·오디오북 폴더를 스캔하고, 클라이언트가 탐색·스트리밍·진행 상황 동기화를 할 수 있습니다. 사전 팩도 보관할 수 있습니다 |
| **만화 한 권 통째 OCR** | 클라이언트가 만화 한 권을 넘기면 서버가 검출과 인식을 실행해 mokuro 결과를 돌려줍니다. 휴대폰에 모델을 내려받을 필요가 없습니다 |
| **자막 인식(ASR)** | 서버에 있는 오디오 트랙이나 동영상을 SRT 자막(단어별 타이밍 포함)으로 받아 적습니다. 자세한 내용은 [음성을 자막으로](/faq/asr-subtitles.ko)를 참고하세요 |
| **서버에서 다운로드** | BitTorrent 엔진 내장(외부 qBittorrent도 사용 가능). 애니메·소설·만화·오디오북이 서버에 저장되고 라이브러리에 자동으로 추가됩니다 |
| **콘텐츠 구독** | 방영 중인 작품 구독은 서버에 저장되고 서버가 확인합니다(직접 추가한 BT 사이트나 Torznab 기준이며, Fushi에는 BT 사이트가 내장되어 있지 않습니다). 휴대폰이 꺼져 있어도 새 에피소드가 계속 들어옵니다 |
| **화면 OCR** | 클라이언트가 스크린샷 한 장을 보내면 인식된 텍스트를 줄 단위로 돌려줍니다 |
| **원격 검색** | 사전 엔진이 함께 들어 있으면, 클라이언트에서 찾지 못한 단어를 서버에서 검색할 수 있습니다 |
| **Fushi 복습** | 페어링한 기기를 위해 Fushi 복습 컬렉션을 보관합니다. 휴대폰에서는 '원격 복습'을 쓸 수 있고, RWKV 덱도 서버의 RWKV로 일정이 잡힙니다. 선택 사항인 AnkiConnect 호환 엔드포인트를 열면 Yomitan 등에서 복습 라이브러리에 카드를 추가할 수 있습니다(기본값은 꺼짐). 제공할 프로필은 WebUI의 복습 페이지에서 고릅니다 |
| **Anki 전달** | Anki가 없는 휴대폰에서 만든 카드를 서버가 Anki에 쓰고 Anki 동기화 서버로 동기화할 수 있습니다(함께 들어 있는 Anki 동기화 구성 요소가 필요합니다) |
| **WebUI** | 3.4.0부터 M3E로 다시 만들었습니다. 브라우저에서 상태, 페어링 PIN, 라이브러리 폴더, 업로드, 작업과 다운로드, 모델, 설정, 로그를 다룹니다 |

**하지 않는 일**: 게임 라이브러리와 게임 스트리밍은 없습니다. 단어 발음 재생도 없습니다(로컬 오디오 데이터베이스는 다른 기기가 가져갈 수 있도록 저장만 해 둡니다). 탐색(디스커버리) UI도 없어서 구독은 클라이언트의 탐색 페이지나 WebUI의 검색어로 만듭니다. 음악 라이브러리도 아직 없습니다(`kind`에 `music`이 없습니다).

## 다운로드와 요구 사항

릴리스 패키지는 별도의 GitHub 저장소 [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases)에 있습니다.

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

버전 번호는 Fushi 앱과 같으며, 세 채널 모두 앱과 함께 자동으로 릴리스됩니다. 정식 릴리스는 Latest, 베타는 프리릴리스, 디버그 빌드는 롤링 릴리스인 `debug-rolling`입니다. **3.4로 올릴 때는 서버도 앱과 함께 업데이트하세요.** 복습 라이브러리가 프로토콜 4로 바뀌어, 이전 서버와는 더 이상 동기화되지 않습니다.

대상 장비의 요구 사항:

- **glibc 2.35 이상의 Linux x86-64**(Debian 12 / Ubuntu 22.04 이상). 내장 BitTorrent 엔진과 OCR / ASR에 쓰는 onnxruntime(CPU 빌드)이 패키지에 들어 있으므로 libtorrent나 libssl을 따로 설치할 필요가 없습니다.
- **ffmpeg / ffprobe**: 동영상 표지 프레임, ASR용 오디오 디코딩, 다운로드 후 리먹싱에 쓰입니다. PATH에 없으면 설정 파일에서 `ffmpeg:` / `ffprobe:` 경로를 지정하세요.
- **선택 사항** `avahi-utils`: `avahi-publish`를 쓸 수 있으면 서버가 LAN에 자신을 알려 휴대폰이 자동으로 찾습니다. 없어도 주소를 직접 입력해 페어링할 수 있습니다.

내 NAS에서 돌아갈까요? x86-64 NAS라면 glibc 2.35 이상의 Linux 환경만 제공하면 됩니다. 시스템 자체가 그렇거나, NAS 위에 Debian 12 / Ubuntu 22.04 이상의 가상 머신이나 컨테이너를 만들어 패키지를 풀면 됩니다. 공식 Docker 이미지를 쓸 수도 있습니다(다음 절 참고). **ARM NAS와 Raspberry Pi용 미리 빌드된 패키지는 없으며, Docker 이미지도 amd64 전용입니다.** 이 경우 Dart SDK(3.8 이상)로 직접 빌드하세요. 소스 트리의 `packages/fushi_server`에서 `dart pub get`과 `dart build cli`를 실행합니다(`dart compile exe`는 쓰지 마세요. sqlite3를 묶을 수 없습니다).

## Docker로 배포하기

릴리스마다 공식 이미지 `ghcr.io/hajisensai/fushi-server`(linux/amd64 전용, Debian 기반, ffmpeg / ffprobe / 7z 포함)가 올라갑니다. 태그는 채널과 같습니다. 정식 릴리스는 `latest`(그리고 `x.y.z` / `x.y` / `x`), 베타는 `beta`, 디버그 빌드는 `debug`입니다.

소스 트리의 `packages/fushi_server/docker/`에 Compose 구성이 있습니다. `.env.example`을 `.env`로 복사하고 `PUID` / `PGID`, 포트, 설정 폴더와 미디어 폴더를 채운 다음 `FUSHI_IMAGE`를 `ghcr.io/hajisensai/fushi-server:latest`로 설정하고 `docker compose up -d`를 실행합니다. 핵심 사항:

- 모든 데이터는 `/config` 볼륨(설정 파일과 `data/`)에 있으므로 이 폴더 하나만 백업하면 됩니다. 미디어는 `/media`에 마운트하고, WebUI에서 컨테이너 안의 경로(예: `/media/anime`)로 라이브러리를 추가하세요.
- 처음 실행할 때의 `admin_token`과 페어링 PIN은 `docker compose logs fushi-server`에 출력됩니다.
- 컨테이너는 LAN에 자신을 알리지 않습니다. Fushi에서 `<호스트 주소>:38765`를 입력해 페어링하세요.
- 업데이트하려면 새 이미지를 받아 컨테이너를 다시 만드세요. 컨테이너 안에서는 앱의 원격 업데이트가 거부됩니다. 새 버전이 데이터베이스를 업그레이드한 뒤에는 이전 이미지로 돌아갈 수 없으므로, 버전을 바꾸기 전에 `/config`를 백업하세요.

Unraid, Synology, TrueNAS SCALE는 소스 트리의 `docker/README.md`를 참고하세요.

## Linux에 배포하기

### 1. 압축 풀기와 초기화

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. 설정 파일 편집

`fushi_server.yaml`을 엽니다. 핵심은 `libraries`로, 애니메·책·만화가 있는 위치입니다.

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind`는 `video`, `book`, `manga`, `audiobook` 중 하나입니다. 만화 폴더에서는 `.mokuro` 권, 단일 파일 권(cbz / zip / cbr / rar / cb7, rar 계열은 7-Zip 필요), 일반 이미지 폴더를 인식합니다. PDF는 아직 지원하지 않습니다. 오디오북 라이브러리에서는 오디오가 들어 있는 폴더 하나를 책 한 권으로 취급하며, EPUB이나 자막을 함께 둘 수도 있습니다.

애니메 스크래핑(표지, 줄거리, 에피소드 정보)은 앱과 같은 메타데이터 소스(기본 주 소스는 AniDB, 보완용으로 TMDB)를 쓰지만, 서버에는 **앱에 내장된 TMDB 키가 없습니다.** TMDB를 쓰려면 설정에 본인의 `tmdb_api_key`를 넣으세요. 스크래핑이 무엇인지는 [애니메 스크래핑](/faq/scraping.ko)을 참고하세요.

### 3. 시작하고 첫 스캔 실행

```bash
bin/fushi_server serve --scan
```

터미널에 연동 포트, TLS 지문, WebUI 주소가 출력됩니다. 브라우저에서 `https://<서버 주소>:38780/`를 열고(인증서가 자체 서명이라 브라우저가 한 번 경고합니다) 설정 파일의 `admin_token`으로 WebUI에 로그인하세요. 토큰을 잊었다면 `fushi_server admin reset-token`을 실행하세요.

### 4. 부팅 시 자동 시작(systemd)

`/etc/systemd/system/fushi_server.service`를 만듭니다.

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

그런 다음 `systemctl enable --now fushi_server`를 실행합니다.

## 휴대폰과 컴퓨터 연결하기

휴대폰이나 컴퓨터의 Fushi에서 **설정 → Fushi 연동 → 인터커넥트 활성화 → 페어링 및 기기**로 이동합니다. 서버가 LAN에서 보이면 그것을 탭하고, 보이지 않으면 `https://<서버 주소>:38765` 주소를 직접 추가하세요. 서버에는 '허용'을 누를 팝업이 없으므로 페어링은 PIN으로 합니다. 6자리 PIN이 서버의 터미널과 WebUI의 '페어링' 페이지에 표시되니, Fushi에 입력하면 페어링이 끝납니다.

그 뒤로 클라이언트는 컴퓨터 호스트일 때와 똑같이 동작합니다. 동영상·책·만화 소스에 Fushi 연동 소스가 추가됩니다. 다운로드 설정의 '기기에서 다운로드'를 서버로 지정하면 애니메가 NAS에 내려받아집니다. 만화 OCR 엔진으로 '연동 서버' 옵션을 고르면 페어링한 서버가 처리하며, 휴대폰에는 아무것도 내려받지 않습니다.

밖에서 집에 접속하려면 WebUI 설정 페이지의 '원격 접속' 카드에 공개 주소 / 리버스 프록시 / DDNS 주소(`public_urls`)를 입력하거나 P2P 터널(`p2p`)을 켜세요. 페어링된 기기는 이 주소를 자동으로 알게 됩니다. 저장하면 바로 적용되며 재시작은 필요 없습니다.

## 일상 관리

- **WebUI**: 상태, 페어링, 라이브러리 루트, 업로드(분할 및 이어받기 지원, 클라우드 저장소로 악용되지 않도록 누적 기본 한도 50 GB), 작업, 다운로드, 구독, 모델, 설정, 로그를 모두 여기서 다룹니다. 포트, TLS, 바인드 주소, torrent 설정을 바꾸면 `serve`를 재시작해야 합니다.
- **명령줄**: `fushi_server status`는 라이브러리와 페어링을 요약하고, `fushi_server pair ls` / `pair revoke <peerId>`로 페어링된 기기를 관리하며, `fushi_server models pull <language|ocr>`로 ASR / OCR 모델을 미리 받아 둡니다. 실행 중인 서버를 조작하려면 `fushi_server ctl …`을 쓰세요(예: `ctl scan`은 다시 스캔, `ctl dl`은 다운로드 대기열, `ctl logs -f`는 로그 따라가기). 데이터베이스를 직접 여는 오프라인 명령은 `serve`가 실행 중일 때 거부되므로, 동시 쓰기로 데이터가 손상되지 않습니다.
- **백업과 복원**: 서비스를 멈춘 상태에서 `fushi_server backup create -o <file>`을 실행하면 서버 전체 백업 zip(데이터베이스, 복습 라이브러리, 설정, 페어링, TLS 신원)이 만들어집니다. 책과 다운로드도 기본으로 포함되며, `--no-documents`를 쓰면 설정과 상태만 남깁니다. 실행 중에는 `fushi_server ctl backup create`를 쓰세요. 복원하려면 서비스를 멈추고 `fushi_server backup restore <file> --yes`를 실행합니다. 현재 데이터는 삭제되지 않고 따로 옮겨집니다. 백업에는 `admin_token` 같은 자격 증명이 들어 있으니 열쇠처럼 안전하게 보관하세요.
- **GPU 가속**: 패키지에는 onnxruntime의 CPU 빌드가 들어 있습니다. NVIDIA 카드가 있으면 GPU 빌드(1.22 이상, CUDA 12.x + cuDNN 9)로 바꿀 수 있습니다. 설정의 `onnxruntime_library`에 그 경로를 지정하고 재시작하면 `fushi_server models status`에 `cuda`가 표시됩니다. 감지에 실패하면 자동으로 CPU로 돌아갑니다.

## 자주 묻는 질문

- **휴대폰이 서버를 찾지 못해요**: 대개 avahi가 설치되어 있지 않거나, 공유기에 AP 격리 / 게스트 네트워크가 켜져 있습니다. `https://<IP>:38765`를 직접 입력하세요.
- **TMDB를 계속 쓸 수 없어요**: 서버에는 내장 키가 없습니다. 설정에 `tmdb_api_key`를 직접 넣고 재시작하세요.
- **Windows에서도 실행되나요?** 네, `windows-x64` 패키지가 있습니다. 다만 항상 켜 두는 홈 서버는 보통 Linux / NAS이므로 이 문서는 Linux를 기준으로 합니다.
- **데스크톱 Fushi를 호스트로 쓰는 것과 어떻게 다른가요?** 미디어 라이브러리, 연동, 다운로드 같은 호스트 기능은 같은 코드입니다. 서버는 WebUI와 명령줄을 더했고 계속 켜 두는 용도지만, 그래픽 화면, 게임 라이브러리, 게임 스트리밍은 없습니다.
- 설정 옵션과 명령의 전체 목록은 소스 트리의 [fushi_server README](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md)를 참고하세요. 데이터 이전과 백업은 [데이터를 백업하고 옮기려면 어떻게 하나요?](/faq/backup.ko)를 참고하세요.
