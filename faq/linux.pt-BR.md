---
title: "O Fushi roda no Linux? Existe um pacote para Linux?"
description: "Sim: as versões oficiais incluem o app desktop para Linux desde a 3.4.1, principalmente como Flatpak oficial (x86_64) com WPE WebKit, mpv e as demais dependências embutidos, que se atualiza dentro do app e está disponível na página de download, além de um tar.gz portátil nas Releases do GitHub; você também pode compilá-lo a partir do código-fonte. Para rodar o Fushi em um servidor Linux ou NAS, use o fushi_server sem interface gráfica, que também tem pacotes oficiais para Linux."
category: "Instalação e configuração"
order: 41.5
date: 2026-11-30
lang: pt-BR
---

Há duas respostas, dependendo do que você quer dizer:

- **O app desktop para Linux**: existem pacotes oficiais — principalmente um **Flatpak (x86_64)** na linha do Linux da [página de download](/pt-br/download), além de um **tar.gz** portátil para distribuições sem Flatpak, disponível apenas nas [Releases do GitHub](https://github.com/hajisensai/Fushi/releases). As versões oficiais o incluem desde a 3.4.1, e toda build de depuração traz um. Se preferir, você ainda pode compilá-lo você mesmo a partir do código-fonte (veja abaixo).
- **Servidores Linux / NAS**: existe um pacote oficial. O servidor sem interface gráfica **fushi_server** tem uma build para Linux x64 que você instala em um servidor doméstico, NAS ou VPS como host da biblioteca de mídia para o Fushi nos seus celulares e computadores; veja [O que é o servidor do Fushi (fushi_server)?](/faq/server.pt-BR)

## Como instalo o Flatpak?

1. Você precisa do Flatpak no sistema (a maioria das distribuições já o traz ou o instala com um comando; o modo desktop do Steam Deck já o tem embutido).
2. Baixe `fushi-<version>-linux-x86_64.flatpak` na página de download e execute `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. O runtime do GNOME necessário é baixado automaticamente do Flathub.
3. Ou dispense o arquivo e instale direto do repositório Flatpak do Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (builds beta e de depuração: `app.fushi.reader.beta.flatpakref` e `app.fushi.reader.debug.flatpakref`).

Depois, abra o Fushi pelo menu de aplicativos. Atualizações: «Verificar atualizações» dentro do app baixa a nova versão pelo portal do Flatpak e reinicia, ou basta executar `flatpak update`. O canal de atualização segue o branch que você instalou (`stable` para versões oficiais, `beta` para betas, `debug` para builds de depuração); para trocar de canal, instale o outro branch.

O Flatpak já traz o **WPE WebKit** (o WebView por trás do leitor, do pop-up de consulta e das fontes de romances) e o **mpv** (reprodução de vídeo), então você não precisa instalar esses pacotes da distribuição.

## Sem Flatpak: o tar.gz portátil

`fushi-<version>-linux-x64.tar.gz` nas [Releases do GitHub](https://github.com/hajisensai/Fushi/releases) (não na página de download) é a pasta inteira do programa; descompacte e execute `fushi` dentro dela. Ele não tem instalador no app: quando «Verificar atualizações» encontra uma nova versão, apenas abre a página da release, e você mesmo substitui a pasta pelo novo pacote. Ele é compilado no Debian 13 (trixie), então o sistema de destino precisa de pelo menos essa glibc — Debian 13, Ubuntu 25.04, Fedora 42 ou posteriores, ou uma distribuição rolling como Arch / SteamOS — e você instala as bibliotecas de runtime por conta própria, como numa build a partir do código-fonte (veja «Outras dependências de runtime» e a seção do WPE WebKit abaixo).

## Em que ele difere dos outros desktops?

Em recursos, é essencialmente igual aos apps desktop de Windows / macOS: light novels em EPUB, mangá, animes locais, consulta e criação de cartões (a revisão integrada do Fushi, ou Anki desktop + AnkiConnect), consulta fora do app e OCR de tela, extensões Mihon, interconexão e backup na nuvem estão todos presentes. **A captura de texto / voz de galgames é exclusiva do Windows**; no Linux a página «Jogos» é um cliente de streaming que pode iniciar jogos em um PC Windows pareado e transmiti-los. As versões não são testadas distribuição por distribuição; se algo só quebrar no Linux, feedback e correções são bem-vindos.

## Compilando do código-fonte: de que dependem o leitor e o pop-up de consulta? (WPE WebKit)

As próximas seções valem para uma build que **você compila a partir do código-fonte**, e o tar.gz precisa das mesmas bibliotecas de runtime; o Flatpak já inclui essas dependências.

O leitor de EPUB do Fushi, o pop-up de consulta, as fontes de romances do LNReader e telas semelhantes rodam dentro de um WebView. No Linux, esse WebView é o **WPE WebKit**, uma dependência de runtime **opcional**:

- **Com o WPE instalado**: tudo funciona. No Debian / Ubuntu 25.04 e posteriores, instale `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; no Fedora / Arch, instale `wpewebkit`.
- **Sem o WPE**: o app ainda inicia e tudo que não precisa de WebView funciona; onde ficariam o leitor / pop-up de consulta / fontes de romances, ele mostra o motivo e uma dica de instalação em vez de travar.
- **Atenção no Ubuntu 24.04**: os repositórios oficiais **não têm** o WPE. Além disso, a partir do Ubuntu 24.04 o AppArmor restringe por padrão os user namespaces sem privilégios, e o sandbox do WPE precisa deles — quando isso está restrito, o WebView também fica indisponível (o Fushi mostra o motivo). Contêineres Docker também não têm user namespaces por padrão.

O mesmo vale para a compilação: a biblioteca de implementação do WebView só é compilada quando a máquina de build tem os pacotes de desenvolvimento do WPE; sem eles você ainda obtém uma build que inicia, só que sem WebView.

## Outras dependências de runtime (builds a partir do código-fonte)

A máquina que executa uma build compilada por você precisa destes pacotes da distribuição:

- **GTK 3**, **libmpv2** (reprodução de vídeo), **libkeybinder-3.0** (atalhos globais);
- **ffmpeg / ffprobe** no PATH (a build para Linux não inclui o ffmpeg reduzido; usa o do sistema);
- **parecord** (gravação; fornecido pelo PulseAudio ou PipeWire-pulse);
- opcional: **Open JTalk** (o último recurso para o áudio das palavras nos cartões, consegue ler kanji; no Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) ou **espeak-ng** (somente kana).

A biblioteca do mecanismo BitTorrent integrado só é incluída se existir: se a sua build não a incluir, os downloads recorrem a um qBittorrent externo; veja [O que é BitTorrent?](/faq/bittorrent.pt-BR)

## Como compilo a partir do código-fonte?

Os passos completos estão na [seção Building do repositório no GitHub](https://github.com/hajisensai/Fushi#building); os detalhes específicos do Linux (lista de dependências, notas de empacotamento, como verificar no Docker) estão em `docs/agent/build.md` do repositório, seção «Linux 桌面（源码构建）» (desktop Linux, build a partir do código-fonte). Em linhas gerais:

1. Instale o **Flutter 3.50.0** (o repositório está fixado nesta versão; a 3.44 e anteriores não conseguem compilá-lo).
2. Instale as dependências de build. No Debian trixie, por exemplo: `clang cmake ninja-build make pkg-config g++` (g++ 14 ou mais recente), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; para o WebView, acrescente `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Execute `bash tool/bootstrap.sh` na raiz do repositório (baixa as dependências e aplica os patches de uma vez) e, em `fushi/`, execute `flutter build linux --release`.
4. O resultado fica em `build/linux/x64/release/bundle/`. Copie o diretório bundle inteiro para executá-lo, não apenas o executável.

O repositório não inclui um arquivo `.desktop`, então para associações de arquivos e links `fushi://` você precisa escrever e registrar um por conta própria. O Fushi é de instância única dentro de uma sessão: ao iniciá-lo de novo, o arquivo a abrir é entregue à janela que já está em execução.

## Minha build não inicia em outra máquina — e agora?

Quando funciona bem na máquina de build, mas não em outra, quase sempre falta uma biblioteca de runtime. Verifique nesta ordem:

1. No diretório bundle da máquina de destino, execute `ldd ./fushi | grep "not found"`; o que for listado está faltando. Normalmente só deveriam faltar os pacotes da distribuição de «Outras dependências de runtime» acima — instale-os.
2. Execute `find lib -xtype l` para garantir que não há links quebrados em `lib/` apontando de volta para a máquina de build. Mantenha toda a estrutura de diretórios do bundle ao copiar: o mecanismo de dicionários, o mecanismo BitTorrent, o pdfium e outras bibliotecas nativas do Fushi são carregados por caminho absoluto a partir de `lib/`, ao lado do executável.
3. Lembre-se de que as verificações na máquina de build sempre dão verde: os plugins registram em tempo de build caminhos de busca de bibliotecas que apontam de volta para o diretório de build. Para ter certeza de que um pacote é realmente distribuível, verifique-o em uma máquina ou contêiner limpo.
4. Se ele inicia, mas o leitor ou o pop-up de consulta aparece em branco, leia o motivo exibido nessa área: normalmente o WPE não está instalado, ou o sistema proíbe user namespaces sem privilégios (veja acima).

Se você o empacota para a comunidade (por exemplo, em um repositório de distribuição), declare essas dependências de runtime no pacote e inclua um arquivo `.desktop` para que os usuários possam abri-lo pelo menu logo após a instalação.

## Só quer em um servidor Linux? Use o fushi_server

Se a sua máquina Linux é um NAS ou servidor num canto e você não precisa do app desktop, use o **fushi_server** diretamente:

- Baixe `fushi_server-…-linux-x64.tar.gz` em [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (os canais oficial, beta e de depuração são lançados automaticamente junto com o app) e descompacte — também há uma imagem Docker oficial; o mecanismo BitTorrent integrado e o onnxruntime usado para OCR / reconhecimento de legendas já vêm incluídos;
- ele exige glibc 2.35 ou mais recente (Debian 12 / Ubuntu 22.04 e posteriores) e ffmpeg / ffprobe no PATH ou com os caminhos na configuração;
- ele tem uma WebUI e pode varrer suas pastas de vídeos / livros / mangás para formar uma biblioteca, fazer OCR de volumes inteiros de mangá, reconhecer legendas e baixar em seu nome; o Fushi nos seus celulares e computadores se pareia com ele por meio da [Interconexão do Fushi](/faq/interconnect.pt-BR) e navega e transmite direto dele.

Para os passos de implantação, veja [O que é o servidor do Fushi (fushi_server)?](/faq/server.pt-BR) Para outras plataformas, veja [Quais plataformas são compatíveis?](/faq/platforms.pt-BR) e [Como instalo o Fushi no Windows?](/faq/windows-install.pt-BR)
