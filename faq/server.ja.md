---
title: "Fushi サーバー(fushi_server)とは？NAS や Linux サーバーに導入するには？"
description: "fushi_server は GUI を持たず、Web 管理画面(WebUI)を備えた Fushi のホストで、NAS・ホームサーバー・VPS 向けです。スマホやパソコンを Fushi インターコネクトでペアリングすると、サーバー上のアニメ・本・マンガをストリーミング再生したり、サーバーの辞書で検索したり、マンガ OCR・字幕認識(ASR)・アニメのダウンロード・Fushi 内蔵の復習をサーバーに任せたりできます。公式 Docker イメージがあり、Linux への導入と systemd の手順も載せています。"
category: "インストールと設定"
order: 56
date: 2026-11-30
lang: ja
---

[Fushi インターコネクト](/faq/interconnect.ja)の一般的な使い方は「パソコンがホスト、スマホがクライアント」です。ただし、パソコンを付けっぱなしにしておく必要があります。外出先で自宅のパソコンにあるアニメを観ようとしたら、スリープしていた、ということが起こります。**fushi_server** はそのための仕組みで、グラフィカルな画面を持たない Fushi のホストプロセスです。NAS・ホームサーバー・VPS 上で動かして、24 時間オンラインにしておけます。

デスクトップ版 Fushi がホストとして動くときと**同じ**インターコネクトのホストコードを使っています。そのため、スマホやパソコンの Fushi 側で特別な設定は要りません。一度ペアリングすれば、ソース一覧には「ホストサービスを有効にしたパソコン」と同じように表示されます。

## できること

| 機能 | 説明 |
|---|---|
| **メディアライブラリのホスト** | サーバー上の動画・本・マンガ・オーディオブックのフォルダをスキャンし、クライアントから閲覧・ストリーミング再生・進捗の同期ができます。辞書パックも置けます |
| **マンガ 1 巻まるごと OCR** | クライアントがマンガ 1 巻を渡すと、サーバーが検出と認識を行い、mokuro 形式の結果を返します。スマホにモデルをダウンロードする必要はありません |
| **字幕認識(ASR)** | サーバー上の音声トラックや動画を文字起こしし、SRT 字幕(単語ごとのタイミング付き)にします。詳しくは[音声から字幕を作る](/faq/asr-subtitles.ja)をご覧ください |
| **サーバーでのダウンロード** | BitTorrent エンジンを内蔵(外部の qBittorrent も利用可)。アニメ・小説・マンガ・オーディオブックがサーバーに保存され、自動でライブラリに追加されます |
| **コンテンツの購読** | 放送中の作品の購読はサーバー側に置かれ、サーバーが確認します(自分で追加した BT サイトや Torznab が対象で、Fushi には BT サイトは組み込まれていません)。スマホの電源が切れていても新しい話が届き続けます |
| **画面 OCR** | クライアントがスクリーンショットを 1 枚送ると、認識したテキストが行ごとに返ってきます |
| **リモート検索** | 辞書エンジンを同梱していれば、クライアント側で見つからない単語をサーバーで検索できます |
| **Fushi の復習** | ペアリングした端末向けに Fushi の復習コレクションを保持します。スマホでは「リモート復習」が使え、RWKV のデッキもサーバー側の RWKV でスケジュールされます。任意で AnkiConnect 互換のエンドポイントを開くと、Yomitan などから復習ライブラリにカードを追加できます(デフォルトはオフ)。どのプロフィールを提供するかは、WebUI の復習ページで選びます |
| **Anki への送信** | Anki のないスマホで作ったカードを、サーバーが Anki に書き込み、Anki 同期サーバーへ同期できます(同梱の Anki 同期コンポーネントが必要です) |
| **WebUI** | 3.4.0 から M3E で作り直しました。ブラウザで、状態、ペアリング PIN、ライブラリのフォルダ、アップロード、ジョブとダウンロード、モデル、設定、ログを扱えます |

**できないこと**：ゲームライブラリとゲームのストリーミングはありません。単語の発音再生もありません(ローカル音声データベースは、他の端末が取得できるよう保管されるだけです)。発見ページの UI もなく、購読の作成はクライアントの発見ページか、WebUI での検索語指定で行います。また音楽ライブラリはまだありません(`kind` に `music` はありません)。

## ダウンロードと動作要件

リリースパッケージは、別の GitHub リポジトリ [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) にあります。

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

バージョン番号は Fushi アプリと同じで、3 つのチャンネルすべてがアプリと一緒に自動でリリースされます。正式版は Latest、ベータ版はプレリリース、デバッグ版はローリングリリースの `debug-rolling` です。**3.4 に上げるときは、サーバーもアプリと一緒に更新してください**。復習ライブラリがプロトコル 4 に移行したため、古いサーバーとは同期できなくなりました。

導入先マシンの要件：

- **glibc 2.35 以上の Linux x86-64**(Debian 12 / Ubuntu 22.04 以降)。内蔵の BitTorrent エンジンと、OCR / ASR に使う onnxruntime(CPU 版)はパッケージに含まれているので、libtorrent や libssl を別途入れる必要はありません。
- **ffmpeg / ffprobe**：動画のカバー用フレーム、ASR 用の音声デコード、ダウンロード後のリマックスに使います。PATH にない場合は、設定ファイルで `ffmpeg:` / `ffprobe:` のパスを指定してください。
- **任意**：`avahi-utils`。`avahi-publish` が使えると、サーバーが LAN 上に自分を告知し、スマホが自動で見つけられます。なくても、アドレスを入力してペアリングできます。

自分の NAS で動くか？ x86-64 の NAS であれば、glibc 2.35 以上の Linux 環境を用意できれば動きます。システム自体がそうであるか、NAS 上に Debian 12 / Ubuntu 22.04 以降の仮想マシンやコンテナーを作ってパッケージを展開します。公式の Docker イメージも使えます(次の節を参照)。**ARM の NAS や Raspberry Pi 向けのビルド済みパッケージはなく、Docker イメージも amd64 のみです**。その場合は Dart SDK(3.8 以上)で自分でビルドしてください。ソースツリーの `packages/fushi_server` で `dart pub get` と `dart build cli` を実行します(`dart compile exe` は使えません。sqlite3 を同梱できないためです)。

## Docker で導入する

リリースのたびに公式イメージ `ghcr.io/hajisensai/fushi-server`(linux/amd64 のみ、Debian ベース、ffmpeg / ffprobe / 7z 同梱)が公開されます。タグはチャンネルに対応していて、正式版は `latest`(ほかに `x.y.z` / `x.y` / `x`)、ベータ版は `beta`、デバッグ版は `debug` です。

ソースツリーの `packages/fushi_server/docker/` に Compose の構成があります。`.env.example` を `.env` にコピーし、`PUID` / `PGID`、ポート、設定フォルダとメディアフォルダを記入し、`FUSHI_IMAGE` を `ghcr.io/hajisensai/fushi-server:latest` にして、`docker compose up -d` を実行します。ポイントは次のとおりです。

- データはすべて `/config` ボリューム(設定ファイルと `data/`)に入るので、バックアップするのはこのフォルダだけです。メディアは `/media` にマウントし、WebUI ではコンテナー内のパス(`/media/anime` など)でライブラリを追加します。
- 初回起動時の `admin_token` とペアリング PIN は、`docker compose logs fushi-server` に出力されます。
- コンテナーは LAN に自分を告知しません。Fushi で `<ホストのアドレス>:38765` を入力してペアリングしてください。
- 更新するときは、新しいイメージを取得してコンテナーを作り直します。コンテナー内ではアプリからのリモート更新は拒否されます。新しいバージョンでデータベースがアップグレードされると、古いイメージには戻せません。バージョンを切り替える前に `/config` をバックアップしてください。

Unraid、Synology、TrueNAS SCALE については、ソースツリーの `docker/README.md` をご覧ください。

## Linux に導入する

### 1. 展開して初期化する

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. 設定ファイルを編集する

`fushi_server.yaml` を開きます。重要なのは `libraries` で、アニメ・本・マンガの置き場所を指定します。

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

`kind` は `video`、`book`、`manga`、`audiobook` のいずれかです。マンガのフォルダでは、`.mokuro` の巻、単一ファイルの巻(cbz / zip / cbr / rar / cb7。rar 系は 7-Zip が必要です)、通常の画像フォルダを認識します。PDF にはまだ対応していません。オーディオブックのライブラリでは、音声ファイルを含むフォルダ 1 つを 1 冊の本として扱い、EPUB や字幕を添えることもできます。

アニメのスクレイピング(カバー画像、あらすじ、エピソード情報)は、アプリと同じメタデータソース(デフォルトのメインソースは AniDB、補助が TMDB)を使います。ただしサーバーには**アプリに内蔵の TMDB キーがありません**。TMDB を使うには、設定に自分の `tmdb_api_key` を書いてください。スクレイピングとは何かは、[アニメのスクレイピング](/faq/scraping.ja)をご覧ください。

### 3. 起動して最初のスキャンを行う

```bash
bin/fushi_server serve --scan
```

ターミナルに、インターコネクトのポート、TLS フィンガープリント、WebUI のアドレスが表示されます。ブラウザで `https://<サーバーのアドレス>:38780/` を開き(証明書は自己署名なので、ブラウザが一度警告を出します)、設定ファイルの `admin_token` で WebUI にサインインします。トークンを忘れたときは、`fushi_server admin reset-token` を実行してください。

### 4. 起動時に自動で開始する(systemd)

`/etc/systemd/system/fushi_server.service` を作成します。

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

そのあと `systemctl enable --now fushi_server` を実行します。

## スマホとパソコンを接続する

スマホやパソコンの Fushi で、**設定 → Fushi インターコネクト → インターコネクトを有効にする → ペアリングとデバイス** の順に開きます。サーバーが LAN 上に見つかればそれをタップし、見つからなければ `https://<サーバーのアドレス>:38765` を手動で追加します。サーバー側には「許可」をタップするポップアップがないので、ペアリングは PIN で行います。6 桁の PIN はサーバーのターミナルと WebUI の「ペアリング」ページに表示されるので、Fushi に入力すればペアリング完了です。

以降、クライアントはパソコンをホストにしたときとまったく同じように動作します。動画・本・マンガのソースに Fushi インターコネクトのソースが加わります。ダウンロード設定の「ダウンロード実行デバイス」をサーバーにすると、アニメは NAS にダウンロードされます。マンガ OCR エンジンに「インターコネクトサーバー」を選ぶと、ペアリングしたサーバーが処理し、スマホには何もダウンロードされません。

外出先から自宅に接続するには、WebUI の設定ページにある「リモートアクセス」カードで、公開アドレス・リバースプロキシ・DDNS のアドレス(`public_urls`)を入力するか、P2P トンネル(`p2p`)をオンにします。ペアリング済みの端末はこれらのアドレスを自動で取得します。保存するとすぐに反映され、再起動は不要です。

## 日常の管理

- **WebUI**：状態、ペアリング、ライブラリのルート、アップロード(分割・再開に対応。クラウドストレージとして悪用されないよう、累計のデフォルト上限は 50 GB)、ジョブ、ダウンロード、購読、モデル、設定、ログを扱えます。ポート、TLS、バインドアドレス、torrent の設定を変えたときは、`serve` の再起動が必要です。
- **コマンドライン**：`fushi_server status` でライブラリとペアリングの概要を確認できます。`fushi_server pair ls` / `pair revoke <peerId>` でペアリング済みの端末を管理し、`fushi_server models pull <language|ocr>` で ASR / OCR のモデルを事前に取得します。動作中のサーバーを操作するには `fushi_server ctl …` を使います(たとえば `ctl scan` で再スキャン、`ctl dl` でダウンロードキュー、`ctl logs -f` でログの追跡)。データベースを直接開くオフラインのコマンドは、`serve` の実行中は拒否されます。同時書き込みでデータが壊れるのを防ぐためです。
- **バックアップと復元**：サービスを止めた状態で `fushi_server backup create -o <file>` を実行すると、サーバー全体のバックアップ zip(データベース、復習ライブラリ、設定、ペアリング、TLS ID)が作られます。デフォルトでは本とダウンロードも含み、`--no-documents` を付けると設定と状態だけになります。動作中は `fushi_server ctl backup create` を使います。復元するには、サービスを止めて `fushi_server backup restore <file> --yes` を実行します。現在のデータは削除されず、別の場所に退避されます。バックアップには `admin_token` などの認証情報が含まれるので、鍵と同じように大切に保管してください。
- **GPU アクセラレーション**：パッケージには onnxruntime の CPU 版が入っています。NVIDIA のカードがあれば GPU 版(1.22 以上、CUDA 12.x + cuDNN 9)に切り替えられます。設定の `onnxruntime_library` でそれを指定して再起動すると、`fushi_server models status` に `cuda` と表示されます。検出に失敗したときは、自動的に CPU に戻ります。

## よくある質問

- **スマホがサーバーを見つけられない**：多くの場合、avahi が入っていないか、ルーターで AP 分離やゲストネットワークが有効になっています。`https://<IP>:38765` を手動で入力してください。
- **TMDB がいつも使えない**：サーバーにはキーが内蔵されていません。設定に `tmdb_api_key` を自分で書いて、再起動してください。
- **Windows でも動く？** はい。`windows-x64` のパッケージがあります。ただし、常時稼働のホームサーバーは Linux や NAS が普通なので、このページでは Linux を例にしています。
- **デスクトップ版 Fushi をホストにするのとの違いは？** メディアライブラリ、インターコネクト、ダウンロードといったホストの機能は同じコードです。サーバーは WebUI とコマンドラインを備え、常時稼働を前提にしていますが、グラフィカルな画面、ゲームライブラリ、ゲームのストリーミングはありません。
- 設定項目とコマンドの全一覧は、ソースツリーの [fushi_server の README](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) をご覧ください。データの移行とバックアップについては、[データをバックアップして移行するには？](/faq/backup.ja)をご覧ください。
