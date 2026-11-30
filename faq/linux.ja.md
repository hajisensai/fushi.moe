---
title: "Fushi は Linux で動きますか？ Linux 用パッケージはありますか？"
description: "はい。正式版では 3.4.1 から Linux デスクトップ版を配布しています。主に公式 Flatpak（x86_64）で、WPE WebKit や mpv などの依存関係を同梱し、アプリ内から更新でき、ダウンロードページで入手できます。ほかに、ポータブルな tar.gz を GitHub Releases に置いています。ソースからビルドすることもできます。Linux サーバーや NAS で Fushi を動かすなら、Linux 用の公式パッケージも提供しているヘッドレスの fushi_server を使ってください。"
category: "インストールと設定"
order: 41.5
date: 2026-11-30
lang: ja
---

どういう意味かによって、答えは 2 通りあります。

- **Linux デスクトップアプリ**：公式パッケージがあります。主役は**Flatpak（x86_64）**で、[ダウンロードページ](/ja/download)の Linux の行から入手できます。Flatpak を使わないディストリビューション向けに、ポータブルな **tar.gz** もあり、こちらは [GitHub Releases](https://github.com/hajisensai/Fushi/releases) だけに置かれています。正式版は 3.4.1 から含まれ、デバッグ版は毎回のビルドで出力されます。ご希望なら自分でソースからビルドすることもできます（下記参照）。
- **Linux サーバー / NAS**：公式パッケージがあります。ヘッドレスサーバーの **fushi_server** は Linux x64 ビルドを配布しており、ホームサーバー、NAS、VPS に入れて、スマートフォンやパソコンの Fushi 用のメディアライブラリホストにできます。詳しくは [Fushi サーバー（fushi_server）とは？](/faq/server.ja)をご覧ください。

## Flatpak はどうやってインストールしますか？

1. システムに Flatpak が必要です（ほとんどのディストリビューションは標準で入っているか、コマンド 1 つで入ります。Steam Deck のデスクトップモードには最初から入っています）。
2. ダウンロードページから `fushi-<version>-linux-x86_64.flatpak` を入手し、`flatpak install --user fushi-<version>-linux-x86_64.flatpak` を実行します。必要な GNOME ランタイムは Flathub から自動で取得されます。
3. ファイルを使わず、Fushi の Flatpak リポジトリから直接インストールすることもできます：`flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref`（ベータ版とデバッグ版は `app.fushi.reader.beta.flatpakref` と `app.fushi.reader.debug.flatpakref`）。

あとはアプリケーションメニューから Fushi を開くだけです。更新：アプリ内の「アップデートを確認」が Flatpak ポータル経由で新バージョンを取得して再起動します。`flatpak update` を実行しても構いません。更新チャンネルはインストールしたブランチに従います（正式版は `stable`、ベータ版は `beta`、デバッグ版は `debug`）。チャンネルを切り替えるには、別のブランチをインストールしてください。

Flatpak には **WPE WebKit**（リーダー、辞書ポップアップ、小説ソースの裏で動く WebView）と **mpv**（動画再生）がすでに含まれているので、ディストリビューションのパッケージを自分で入れる必要はありません。

## Flatpak を使わない場合：ポータブル tar.gz

[GitHub Releases](https://github.com/hajisensai/Fushi/releases)（ダウンロードページにはありません）にある `fushi-<version>-linux-x64.tar.gz` はプログラムフォルダ一式です。展開して中の `fushi` を実行してください。アプリ内インストーラーはなく、「アップデートを確認」で新バージョンが見つかってもリリースページを開くだけなので、フォルダは新しいパッケージで自分で置き換えます。Debian 13（trixie）上でビルドされているため、動作環境にもそれ以上の glibc が必要です。Debian 13、Ubuntu 25.04、Fedora 42 以降、または Arch / SteamOS のようなローリングリリースのディストリビューションが対象です。ランタイムライブラリはソースビルドと同じく自分でインストールします（下の「その他のランタイム依存関係」と WPE WebKit の節を参照）。

## ほかのデスクトップ版とどう違いますか？

機能面では Windows / macOS のデスクトップアプリとほぼ同じです。EPUB ライトノベル、マンガ、ローカルのアニメ、辞書検索とカード作成（Fushi 内蔵の復習、または Anki デスクトップ + AnkiConnect）、アプリ外での辞書検索と画面 OCR、Mihon 拡張機能、相互接続、クラウドバックアップがすべて使えます。**Galgame のテキスト / 音声の取り込みは Windows 専用**です。Linux の「ゲーム」ページは、ペアリングした Windows PC でゲームを起動し、ストリーミングで遊ぶためのクライアントです。リリースは Linux の各ディストリビューションで 1 つずつテストしているわけではありません。Linux だけで起きる不具合があれば、フィードバックや修正を歓迎します。

## ソースからビルドする場合：リーダーと辞書ポップアップは何に依存しますか？（WPE WebKit）

ここから数節は**自分でソースからコンパイルしたビルド**の話です。tar.gz にも同じランタイムライブラリが必要です。Flatpak にはこれらの依存関係がすでに同梱されています。

Fushi の EPUB リーダー、辞書ポップアップ、LNReader の小説ソースなどの画面は WebView の中で動きます。Linux ではその WebView は **WPE WebKit** で、**任意の**ランタイム依存関係です。

- **WPE がある場合**：すべて動作します。Debian / Ubuntu 25.04 以降では `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1` を、Fedora / Arch では `wpewebkit` をインストールしてください。
- **WPE がない場合**：アプリは起動し、WebView を必要としない機能はすべて動きます。リーダー / 辞書ポップアップ / 小説ソースの場所には、クラッシュする代わりに理由とインストールのヒントが表示されます。
- **Ubuntu 24.04 では注意**：公式リポジトリに WPE は**ありません**。さらに Ubuntu 24.04 以降は AppArmor が権限のないユーザー名前空間を既定で制限しており、WPE のサンドボックスはそれを必要とします。制限されていると WebView も使えません（Fushi は理由を表示します）。Docker コンテナも既定ではユーザー名前空間がありません。

ビルドでも同様で、WebView の実装ライブラリは、ビルドするマシンに WPE の開発パッケージがある場合にだけビルドされます。なくても起動するビルドはできますが、WebView は使えません。

## その他のランタイム依存関係（ソースビルド）

自分でビルドしたものを動かすマシンには、次のディストリビューションのパッケージが必要です。

- **GTK 3**、**libmpv2**（動画再生）、**libkeybinder-3.0**（グローバルショートカット）
- PATH 上の **ffmpeg / ffprobe**（Linux ビルドは軽量化した ffmpeg を同梱せず、システムのものを使います）
- **parecord**（録音。PulseAudio または PipeWire-pulse が提供します）
- 任意：**Open JTalk**（カードの単語音声の最後の手段で、漢字も読めます。Debian / Ubuntu では `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`）または **espeak-ng**（かなのみ）

内蔵の BitTorrent エンジンライブラリは、存在する場合にだけ同梱されます。ビルドに含まれていなければ、ダウンロードは外部の qBittorrent にフォールバックします。詳しくは [BitTorrent とは？](/faq/bittorrent.ja)をご覧ください。

## ソースからビルドするには？

詳しい手順は [GitHub リポジトリの Building セクション](https://github.com/hajisensai/Fushi#building)にあります。Linux 固有の内容（依存関係の一覧、パッケージングの注意点、Docker での検証方法）は、リポジトリの `docs/agent/build.md` の「Linux 桌面（源码构建）」（Linux デスクトップ、ソースビルド）の節にあります。おおまかな流れは次のとおりです。

1. **Flutter 3.50.0** をインストールします（リポジトリはこのバージョンに固定されており、3.44 以前ではビルドできません）。
2. ビルド依存関係をインストールします。たとえば Debian trixie では `clang cmake ninja-build make pkg-config g++`（g++ 14 以降）、`libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`。WebView 用には、さらに `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev` を追加します。
3. リポジトリのルートで `bash tool/bootstrap.sh` を実行し（依存関係の取得とパッチの適用が一度に済みます）、続けて `fushi/` で `flutter build linux --release` を実行します。
4. 成果物は `build/linux/x64/release/bundle/` にできます。動かすには実行ファイルだけでなく、bundle ディレクトリ全体をコピーしてください。

リポジトリには `.desktop` ファイルが含まれていないため、ファイルの関連付けや `fushi://` リンクを使うには、自分で書いて登録する必要があります。Fushi はセッション内で単一インスタンスです。もう一度起動すると、開くファイルがすでに動いているウィンドウに渡されます。

## ビルドしたものが別のマシンで起動しません。どうすればいいですか？

ビルドしたマシンでは動くのに別のマシンで動かない場合は、ほぼ確実にランタイムライブラリが足りません。次の順に確認してください。

1. 動かすマシンの bundle ディレクトリで `ldd ./fushi | grep "not found"` を実行します。表示されたものが不足しています。通常、不足するのは上の「その他のランタイム依存関係」にあるディストリビューションのパッケージだけのはずなので、それをインストールしてください。
2. `find lib -xtype l` を実行して、`lib/` の下にビルドマシンを指したままの壊れたリンクがないことを確認します。コピーするときは bundle ディレクトリの構造をそのまま保ってください。Fushi の辞書エンジン、BitTorrent エンジン、pdfium などのネイティブライブラリは、実行ファイルと同じ場所の `lib/` から絶対パスで読み込まれます。
3. ビルドマシンでの確認は常に問題なく通ることに注意してください。プラグインはビルド時にライブラリの検索パスを記録しており、それがビルドディレクトリを指しているためです。パッケージが本当に配布できるかは、クリーンなマシンかコンテナで確認してください。
4. 起動はするのにリーダーや辞書ポップアップが空白の場合は、その場所に表示されている理由を読んでください。たいてい WPE が入っていないか、システムが権限のないユーザー名前空間を禁止しています（上記参照）。

コミュニティ向けにパッケージ化する場合（たとえばディストリビューションのリポジトリ向け）は、これらのランタイム依存関係をパッケージに明記し、インストール後すぐにメニューから開けるよう `.desktop` ファイルを含めてください。

## Linux サーバーで動かしたいだけなら？ fushi_server を使いましょう

Linux マシンが隅に置いた NAS やサーバーで、デスクトップアプリが要らないなら、**fushi_server** をそのまま使ってください。

- [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) から `fushi_server-…-linux-x64.tar.gz` をダウンロードして展開します（正式版、ベータ版、デバッグ版のすべてのチャンネルがアプリと同時に自動でリリースされます）。公式の Docker イメージもあります。内蔵の BitTorrent エンジンと、OCR / 字幕認識に使う onnxruntime は同梱されています。
- glibc 2.35 以降（Debian 12 / Ubuntu 22.04 以降）と、PATH 上の ffmpeg / ffprobe（または設定ファイルでそのパスを指定）が必要です。
- WebUI があり、動画 / 書籍 / マンガのフォルダをスキャンしてライブラリにしたり、マンガを巻ごとに OCR したり、字幕を認識したり、代わりにダウンロードしたりできます。スマートフォンやパソコンの Fushi は [Fushi 相互接続](/faq/interconnect.ja)でペアリングし、サーバーを直接閲覧してストリーミングできます。

デプロイの手順は [Fushi サーバー（fushi_server）とは？](/faq/server.ja)をご覧ください。ほかのプラットフォームについては、[対応プラットフォームは？](/faq/platforms.ja)と [Windows に Fushi をインストールするには？](/faq/windows-install.ja)をご覧ください。
