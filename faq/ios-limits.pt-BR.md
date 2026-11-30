---
title: "Como instalo o Fushi no iOS? Por que não há Descobrir nem fontes online no iPhone?"
description: "O Fushi para iPhone / iPad é instalado pelo TestFlight e exige iOS 15.1 ou superior. Pelas regras de análise da App Store, a versão para iOS não tem o módulo Navegar: sem a página Descobrir, sem fontes online de mangá / vídeo / romance e sem central de downloads. Light novels, mangás e animes importados localmente funcionam normalmente, e consulta e criação de cartões, revisão do Fushi, servidores de mídia e interconexão estão todos presentes; a página Jogos é um cliente de streaming."
category: "Instalação e configuração"
order: 41.4
date: 2026-11-30
lang: pt-BR
---

O Fushi no iPhone e no iPad é instalado pelo **TestFlight** e exige **iOS 15.1 ou superior**. A interface, o leitor e o player são os mesmos das outras plataformas, mas as regras da App Store deixam de fora alguns tipos de recursos. A seguir: primeiro como instalar, depois o que falta, por quê e como contornar.

## Como instalo no iPhone / iPad?

1. Instale o app **TestFlight** da Apple pela App Store.
2. No iPhone / iPad, abra o link público de convite do Fushi no TestFlight: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (a linha do iOS na [página de download](/pt-br/download) também diz "Instalar via TestFlight").
3. No TestFlight, toque em "Aceitar" → "Instalar"; o Fushi então aparece na tela de início.
4. A primeira abertura inicia o assistente de boas-vindas: escolha o idioma e o tema, selecione os recursos, instale o pacote recomendado e escolha "Como revisar". O padrão é a **Revisão do Fushi**, que também é embutida no iOS, e os cartões que você cria vão direto para a revisão; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR)
   - **Se você prefere continuar usando o Anki**: toque em "Usar o Anki em vez disso…" nessa etapa; no iOS isso conecta o AnkiMobile; veja [Como conecto o Anki?](/faq/anki.pt-BR)

**Atualizações**: as novas versões chegam pelo TestFlight, geralmente alguns dias depois das outras plataformas (elas passam antes pelo processamento da Apple). No Fushi, vá em **Configurações → Sistema e sobre** e toque em "Verificar atualizações"; se houver uma versão nova, aparece um botão "Abrir TestFlight" que leva você até lá para atualizar. O iOS não permite instalar de dentro do app, por isso não existe a opção "Instalar atualizações automaticamente".

O GitHub Releases também tem um `fushi-<version>-ios.ipa`. Esse pacote **não é assinado** e serve apenas para quem assina e instala apps por conta própria (sideload); todos os demais devem usar o TestFlight. Uma instalação por sideload tem os mesmos recursos que a do TestFlight — as limitações abaixo também valem para ela.

## Quais recursos faltam no iOS?

A versão para iOS não tem o módulo **Navegar**. Concretamente, nada do que segue está disponível no iPhone / iPad:

| O que falta | O que é nas outras plataformas |
|---|---|
| **Descobrir** | A aba "Descobrir" do módulo Navegar, além da subaba "Descobrir" de cada página de biblioteca (livros, mangá, vídeo, jogos); as fontes externas de descoberta embutidas e os indexadores de recursos de vídeo (servidores cujo endereço você mesmo informa — OPDS, AList / OpenList, Kavita, Audiobookshelf — não são afetados e continuam podendo ser navegados, lidos e baixados para o dispositivo) |
| **Fontes online de mangá** | Extensões do Mihon e download de volumes do mokuro.moe; veja [Como leio mangá online e faço OCR do texto para criar cartões?](/faq/manga-online.pt-BR) |
| **Fontes online de vídeo** | Extensões do Aniyomi; veja [Como assisto a animes por uma fonte de vídeo?](/faq/anime-online.pt-BR) |
| **Fontes online de romances** | Plugins do LNReader |
| **Central de downloads** | A fila de downloads por BitTorrent / magnet / link direto, incluindo um qBittorrent externo |
| **Fontes de música online** | Fontes por plugin no módulo de música que se conectam a plataformas de música de terceiros, e a fonte embutida do YouTube (sua biblioteca local e seus próprios servidores Jellyfin / Subsonic funcionam normalmente) |
| **Descriptografia AACS de Blu-ray** | Discos Blu-ray criptografados não podem ser reproduzidos diretamente (cópias descriptografadas e discos sem criptografia são reproduzidos normalmente) |

O "Download com IA", que fica na página Descobrir, também não existe; veja [O que é o download com IA?](/faq/ai-download.pt-BR)

## Por que faltam? Não é porque o iOS não consegue

Nada disso é tecnicamente impossível — o mesmo código roda no Android, no Windows e no macOS. O motivo é que **as diretrizes de análise da App Store não permitem** esses tipos de recursos: índices de conteúdo de terceiros e fontes de torrent embutidos, hospedeiros de fontes de conteúdo que carregam repositórios arbitrários de extensões de terceiros em tempo de execução (extensões do Mihon / Aniyomi, plugins do LNReader — os plugins em si são código de terceiros), downloaders genéricos de BitTorrent / magnet e a remoção de proteção contra cópia de discos levam à rejeição do app.

Por isso o Fushi remove da versão para iOS exatamente essas capacidades e nada além; as outras quatro plataformas não são distribuídas por uma loja e não são afetadas de forma alguma. O que decide é "isto é iOS?", e não se você instalou pelo TestFlight ou por sideload.

## O que o iOS mantém?

Fora essa tabela, tudo funciona como nas outras plataformas:

- **Importação local, leitura e reprodução**: light novels em EPUB, mangás, vídeos e animes locais e audiolivros podem ser importados; o leitor, o player de vídeo, o toque para consultar e as legendas bilíngues estão todos presentes.
- **Importar pelo app Arquivos** (desde a 3.4.0): no app Arquivos, coloque os arquivos na pasta Livros / Mangá / Vídeo em No meu iPhone (ou iPad) › Fushi e, de volta ao Fushi, toque em "Importar do app Arquivos" na página de importação para importá-los em lote; arquivos copiados para o nível superior da pasta do Fushi pelo Compartilhamento de Arquivos do iTunes em um computador são importados depois que o Fushi pergunta.
- **Dicionários e criação de cartões**: importação de dicionários, o pacote recomendado, o pop-up de consulta e cartões com um toque (com frase, captura de tela e áudio original); veja [Já instalei — como crio cartões enquanto assisto a animes?](/faq/first-card.pt-BR)
- **Revisão do Fushi**: a forma padrão de revisar; a repetição espaçada embutida funciona também no iOS e os cartões que você cria vão direto para a revisão; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR). Se você prefere continuar usando o Anki, mude o "Destino da mineração" para o Anki em **Configurações → Criação de cartões** e crie os cartões no AnkiMobile.
- **Servidores de mídia**: conecte-se, navegue e reproduza do Jellyfin / Emby / Plex normalmente; veja [O que são Jellyfin, Emby e Plex?](/faq/media-servers.pt-BR)
- **Interconexão do Fushi**: faça o pareamento com um computador ou com o [servidor Fushi](/faq/server.pt-BR) para navegar pela biblioteca de mídia dele, fazer streaming e sincronizar progresso e backups.
- **A página Jogos é um cliente de streaming**: a captura de texto / voz de Galgame é exclusiva do Windows; no iPhone / iPad a página "Jogos" lista as bibliotecas de jogos dos PCs Windows pareados, permite iniciar um jogo remotamente e faz o streaming dele para você, com os cartões criados no PC.

## Então como assisto a conteúdo online no iPhone?

O caminho mais tranquilo é deixar outro dispositivo ser a "fonte" enquanto o iPhone só assiste:

1. Use as fontes online ou os recursos de download do Fushi em um computador Windows / Mac para trazer livros, mangás e animes para uma biblioteca local; se você tem um NAS, o [servidor Fushi](/faq/server.pt-BR) nele também pode baixar e importar por você.
2. Faça desse computador ou servidor o host e pareie o iPhone com ele pela [Interconexão do Fushi](/faq/interconnect.pt-BR) (o iPhone é o cliente); depois navegue pela biblioteca, faça streaming e sincronize o progresso direto no iPhone.
3. Ou coloque o conteúdo no seu próprio Jellyfin / Emby / Plex e assista no iPhone como servidor de mídia.

Assim, tudo no iPhone é "a sua própria biblioteca", fora do que as regras de análise restringem, e a consulta e a criação de cartões funcionam exatamente igual. Para uma visão geral de todas as plataformas, veja [Quais plataformas são compatíveis?](/faq/platforms.pt-BR); para a instalação em outras plataformas, veja [Como instalo o Fushi no Android?](/faq/android-install.pt-BR) e [Como instalo o Fushi no macOS?](/faq/macos-install.pt-BR)
