---
title: "Como reproduzir animes de um servidor Jellyfin / Emby / Plex no Fushi?"
description: "Configurações → Serviços online → Jellyfin · Emby (ou Plex): informe o endereço do servidor e entre. Depois, navegue pelas pastas do próprio servidor na seção «Servidores de mídia» da biblioteca de vídeos; os vídeos são transmitidos diretamente, as faixas de legenda continuam tocáveis para consultas e criação de cartões, e o progresso é sincronizado nos dois sentidos com o servidor. Funciona no Windows, macOS, Linux, Android e iOS."
category: "Vídeo"
order: 82
date: 2026-11-30
lang: pt-BR
---

Se você tem Jellyfin, Emby ou Plex em casa, não precisa copiar os animes de novo para o Fushi: entre uma vez e os vídeos do servidor passam a ser reproduzidos dentro do Fushi, com palavras tocáveis e criação de cartões como de costume. Jellyfin e Emby compartilham a mesma API, então os passos abaixo valem para ambos; o Plex fica no final. (Não sabe o que são? Comece por [O que são Jellyfin, Emby e Plex?](/faq/media-servers.pt-BR).)

## Antes de começar

- O servidor está instalado, já escaneou suas bibliotecas e você vê seus animes na interface web ou no app do próprio servidor.
- Você sabe o endereço do servidor: em uma rede local, normalmente `http://192.168.x.x:8096` (Jellyfin e Emby usam a porta 8096 por padrão; o Jellyfin com HTTPS ativado usa a 8920; atrás de um proxy reverso é o seu próprio domínio). No celular, use o endereço IP: Android e iOS não resolvem nomes `.local` nem nomes de computadores Windows.
- Uma conta no servidor (usuário + senha). Usuários do Emby que entram pelo Emby Connect precisam de uma senha local definida no servidor para esse usuário.

## Passo 1: entrar

**Configurações → Serviços online → Jellyfin · Emby**

1. Toque em **Adicionar um servidor** e digite o endereço acima como **URL do servidor**. Cuidado com dois-pontos e pontos de largura total se você digita com um método de entrada CJK.
2. Digite usuário e senha e toque em **Entrar**. Se der certo, o servidor aparece em «Servidores conectados». Você pode entrar em vários servidores.

O token de login fica guardado no dispositivo; **Sair** o apaga junto com o cache daquele servidor.

Se um servidor tem vários endereços (rede local, público, proxy reverso), adicione-os em **Rotas** com «Adicionar rota» e alterne quando quiser; o login vale em todas as rotas.

## Passo 2: navegar na seção «Servidores de mídia»

A biblioteca de vídeos tem no topo uma seção **Servidores de mídia**: servidor → biblioteca → série → temporada → episódio, navegando pela árvore de pastas do próprio servidor, além de «Pesquisar neste servidor». Toque em um episódio:

- **Transmissão direta**: sem transcodificação; o servidor envia o arquivo original e o player do próprio Fushi o decodifica, então HEVC / 10 bits / mkv funcionam sem problemas.
- **Legendas**: as legendas em texto do servidor para aquele vídeo (`.srt` / `.ass` externas ou faixas de texto dentro do mkv) são buscadas automaticamente e carregadas como legendas externas — **tocáveis e aproveitáveis para cartões**. Faixas gráficas como PGS não têm texto e precisam de OCR; veja [legendas externas, embutidas e gravadas na imagem](/faq/subtitle-types.pt-BR). Sem legenda em japonês no servidor? Importe uma manualmente ou deixe o Jimaku encontrar, como num vídeo local.
- **Progresso sincronizado nos dois sentidos**: o servidor registra onde você parou (a cada 10 segundos, como o cliente web do Jellyfin) e o Fushi lê o ponto de retomada do servidor — pare no meio no app do Jellyfin no celular e o Fushi continua dali, e vice-versa.
- **Baixar para este dispositivo**: para assistir offline ou exportar trechos, baixe o arquivo inteiro pelo menu do cartão; a exportação de trechos só funciona com arquivos locais.
- Criar cartões a partir de uma transmissão é mais lento; «Configurações → Criação de cartões → Mineração de vídeo online» permite criar em segundo plano ou depois de assistir; veja [o artigo sobre streaming](/faq/anime-online.pt-BR).

## Misturar com vídeos locais

Por padrão, os itens dos servidores de mídia ficam só na seção «Servidores de mídia». Para que apareçam junto com os vídeos locais nas visões Início, Séries e Todos os vídeos, ative **Mostrar na biblioteca de vídeos** nas configurações do servidor e, se necessário, ajuste duas opções:

- **Bibliotecas a listar**: nenhuma marcada = todas as bibliotecas de vídeo. Em um servidor grande (dezenas de milhares de itens, ou um público), **marque apenas a ou as duas bibliotecas que você realmente assiste** — misturar significa percorrer a listagem do servidor página por página, e enumerar um servidor inteiro é lento e pode parecer abuso para o servidor.
- **Listar itens ao entrar em Vídeo**: em servidores muito grandes, desative e liste apenas quando você **puxar para atualizar** na biblioteca de vídeos.

## Plex

**Configurações → Serviços online → Plex**: **Entrar com o Plex** (autorize o Fushi no navegador; os servidores acessíveis da conta são adicionados automaticamente) ou **Conectar manualmente** com o endereço do servidor e um X-Plex-Token. Depois, navegue na mesma seção «Servidores de mídia»; a reprodução transmite o arquivo original diretamente, sem transcodificação do Plex. O progresso também é sincronizado com o servidor Plex: sua posição é salva enquanto você assiste e um episódio é marcado como assistido depois de 90%.

## Música também

Este artigo é sobre vídeo. As bibliotecas de música do seu servidor também podem ser reproduzidas no módulo de música do Fushi: os servidores Jellyfin / Emby em que você entrou aqui aparecem automaticamente nas configurações de servidores de música, onde um interruptor adiciona os álbuns deles à sua biblioteca; servidores OpenSubsonic, como o Navidrome, são adicionados ali separadamente. Desde a 3.4.0, há suporte a álbuns, downloads offline, favoritos e letras do servidor; veja [música](/faq/music.pt-BR).

## Situações comuns

- **O login falha**: primeiro abra o mesmo endereço em um navegador no celular ou no computador para garantir que carrega; inclua a porta; atrás de um proxy reverso com HTTPS, use `https://`; no Jellyfin / Emby, usuário e senha são os da conta do servidor, não de uma conta na nuvem como o Emby Connect.
- **A lista está vazia**: a biblioteca não é do tipo vídeo (no Jellyfin, o tipo da biblioteca precisa ser Filmes / Séries / Conteúdo misto); no modo misto, a «listagem automática» também pode estar desativada — puxe para atualizar.
- **O modo misto lista só parte do servidor**: servidores com centenas de milhares de itens acionam o disjuntor de paginação, e o Fushi avisa que a lista está incompleta; marque menos bibliotecas ou simplesmente navegue na seção «Servidores de mídia».
- **O servidor rejeita o app**: alguns servidores só permitem clientes específicos; pergunte ao administrador do servidor.
- **Você não quer manter um servidor**: o Fushi no seu computador pode ser o próprio host; veja [Interconexão do Fushi](/faq/interconnect.pt-BR).
