---
title: "O que são Jellyfin, Emby e Plex, e qual a relação deles com o Fushi?"
description: "Jellyfin, Emby e Plex são «servidores de mídia»: instalados em um NAS ou em um PC sempre ligado, organizam os vídeos dos seus discos em uma biblioteca com pôsteres que celulares, TVs e outros computadores podem transmitir. O Fushi funciona como cliente dos três (as legendas continuam tocáveis para consultas e cartões, e o progresso é sincronizado com o servidor) e também se conecta a SFTP / WebDAV / AList, Kavita, Audiobookshelf e OPDS, ou a outro Fushi por interconexão."
category: "Legendas e vídeo: o básico"
order: 250
date: 2026-11-30
lang: pt-BR
---

## O que é um servidor de mídia

Quando você junta anime suficiente, surge um problema: os arquivos ficam no PC de estudo (ou em um NAS), e você quer assistir na TV da sala, no celular na cama, no notebook do trabalho, sem copiar tudo de um lado para o outro a cada vez.

Um **servidor de mídia** resolve isso: um programa que roda na máquina que guarda os arquivos e faz três coisas:

1. **varre** suas pastas de vídeo, reconhece as séries pelos nomes dos arquivos, [busca](/faq/scraping.pt-BR) na web pôsteres, sinopses e listas de episódios e organiza tudo em um mural de capas;
2. **serve** isso: outros dispositivos se conectam pela rede, navegam pelo mural, tocam em uma série e ela é reproduzida, sem copiar nada, em streaming enquanto toca;
3. **lembra o progresso por dispositivo**: metade de um episódio no celular, você continua na TV.

A máquina que executa o servidor é o **lado servidor**; os dispositivos que se conectam são os **clientes**: os aplicativos do próprio projeto, uma página web, uma TV box ou o Fushi.

## Os três nomes

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Preço | Totalmente gratuito, código aberto | O básico é grátis, recursos premium exigem o Emby Premiere | O básico é grátis, muitos recursos exigem o Plex Pass |
| Contas | Somente contas locais, nunca se comunica com o exterior | Contas locais + Emby Connect opcional | Exige uma conta Plex, o login passa pelos servidores da Plex |
| Cobertura de clientes | Todas as principais plataformas, muitos clientes de terceiros | Todas as principais plataformas | A mais ampla, melhor suporte a TVs / set-top boxes |
| Anime / lançamentos de fansub | Por plugins (AniDB / AniList) e scrapers da comunidade | Tem plugins de anime | Pouco amigável a nomes de fansub |
| Porta padrão | 8096 | 8096 | 32400 |

O **Jellyfin** nasceu em 2018 de um fork do código aberto do Emby, depois do qual o Emby passou a ter código fechado. As APIs dos dois continuam em grande parte compatíveis, e por isso muitos clientes (o Fushi inclusive) oferecem suporte a ambos com uma única base de código. O **Plex** é uma linha à parte: mais comercial e que exige menos manutenção, mas contas e alguns recursos dependem dos serviços da própria Plex, e a API é diferente.

Para assistir a animes e aprender japonês, o **Jellyfin** costuma ser a melhor opção: gratuito, sem conta, bom tratamento de faixas de legenda e legendas externas e muitos plugins de scraping de anime.

## Termos que você vai encontrar

- **NAS**: armazenamento conectado à rede; basicamente um pequeno computador sempre ligado cheio de discos (Synology, QNAP, montado por conta própria). O lar habitual de um servidor de mídia.
- **Reprodução direta vs. transcodificação**: se o cliente consegue decodificar o arquivo, o servidor o transmite como está (reprodução direta), com custo de CPU quase nulo; se não consegue (uma TV sem HEVC de 10 bits), o servidor recodifica em tempo real para algo que ela entenda, o que pesa bastante na CPU / GPU. O Fushi usa libmpv, decodifica tudo e normalmente faz reprodução direta a partir do Jellyfin / Emby / Plex.
- **Scraper / metadados**: a parte que reconhece as séries e busca os pôsteres; veja [o que é scraping](/faq/scraping.pt-BR).
- **SMB / WebDAV / SFTP**: não são servidores de mídia, e sim protocolos de **compartilhamento de arquivos em rede**: expõem uma pasta sem mural de pôsteres nem progresso, mas são simples. Servidores como o Jellyfin costumam ler seus arquivos de um compartilhamento SMB. As fontes de rede do Fushi aceitam **SFTP, WebDAV e AList / OpenList** (vídeo e música são transmitidos no local; livros e mangás também aceitam FTP e são baixados e depois importados). Compartilhamentos SMB não podem ser adicionados diretamente.
- **OPDS**: o padrão equivalente para livros. Servidores de biblioteca como Calibre-Web, Komga e Kavita publicam o catálogo por OPDS e os leitores se conectam para baixar.
- **DLNA**: um protocolo mais antigo de transmissão em rede local, aceito por TVs e caixas de som; poucos recursos, mantido principalmente por compatibilidade.

## Como isso se relaciona com o Fushi

O Fushi não é um servidor de mídia; é um player mais uma ferramenta de estudo: **tocar nas palavras das legendas para consultar e criar cartões** é o núcleo. Mas ele pode receber vídeo de tudo isso:

- **Jellyfin / Emby / Plex**: entre no seu servidor dentro do Fushi e navegue pelas pastas dele na seção «Servidores de mídia» da biblioteca de vídeo; os vídeos são transmitidos ao toque, as faixas de legenda continuam tocáveis e o progresso de exibição é sincronizado nos dois sentidos com o servidor. Configuração: [Como reproduzo animes de um servidor Jellyfin / Emby / Plex no Fushi?](/faq/jellyfin-setup.pt-BR) As bibliotecas de música do servidor também podem ser tocadas no módulo de música do Fushi, veja [música](/faq/music.pt-BR).
- **SFTP / WebDAV / AList**: adicione uma fonte de rede pela página de importação de vídeo, música, livros ou mangás («Adicionar fonte › Rede»); vídeo e música são transmitidos no local, livros e mangás são baixados e importados (também aceitam FTP).
- **AList / OpenList**: você também pode adicionar sites em **Configurações → Serviços online → Sites AList / OpenList** para navegar e baixar os arquivos deles na página «Descobrir».
- **Kavita**: adicione em **Configurações → Serviços online → Servidores Kavita** para ler online os mangás e livros do servidor, baixá-los e sincronizar o progresso de leitura nos dois sentidos.
- **Audiobookshelf**: um servidor de audiolivros auto-hospedado, adicionado em **Configurações → Serviços online → Servidores Audiobookshelf**; transmita seus audiolivros e podcasts na aba Audiobookshelf da biblioteca.
- **OPDS**: adicione Calibre-Web, Komga, Kavita e servidores semelhantes em **Configurações → Serviços online → Catálogos OPDS** e depois navegue e baixe livros e mangás na página «Descobrir».
- **Interconexão do Fushi**: sem servidor nenhum; o Fushi do seu PC vira o «anfitrião» com um único interruptor, e o Fushi do celular se conecta a ele para assistir aos animes, livros e mangás do PC e usar os dicionários e o Anki dele; os servidores em que o anfitrião está conectado (Jellyfin, Plex, Kavita e assim por diante) também podem ser compartilhados com seus outros dispositivos, para você não precisar entrar de novo. Veja [Interconexão do Fushi](/faq/interconnect.pt-BR).

O Plex faz login de um jeito diferente dos outros dois: autorize com sua conta Plex no navegador ou digite à mão o endereço do servidor e um X-Plex-Token; veja [o artigo de configuração](/faq/jellyfin-setup.pt-BR).
