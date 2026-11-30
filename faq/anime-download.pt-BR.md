---
title: "Assistir anime em streaming ou baixar no Fushi? Qual escolher e como consigo legendas em japonês?"
description: "Streaming: instale uma extensão de fonte de vídeo e toque em reproduzir. Download: primeiro adicione seu próprio site BT ou indexador Torznab, depois encontre a obra em Navegar → Descobrir, toque em \"Buscar recursos\" e escolha um lançamento (ou simplesmente peça à IA para baixar); assista enquanto baixa, combine automaticamente as legendas japonesas do Jimaku e assine para receber novos episódios. Para consultas e criação de cartões, baixar é melhor. Disponível no Windows, macOS, Linux e Android, não no iOS."
category: "Downloads"
order: 90
date: 2026-11-30
lang: pt-BR
---

Há duas formas de assistir anime no Fushi, cada uma com sua utilidade:

| | Streaming (extensões de fonte de vídeo) | Download |
|---|---|---|
| Como | Instale uma extensão de fonte de vídeo do Aniyomi e toque em reproduzir | Encontre a obra → escolha um lançamento (BitTorrent) → baixe → é adicionada à biblioteca |
| Legendas | As que o stream trouxer, não necessariamente em japonês | Legendas japonesas do [Jimaku](https://jimaku.cc) combinadas automaticamente, episódio por episódio |
| Biblioteca / offline | Pode ser adicionado à biblioteca ou baixado | Na biblioteca, agrupado por série, com metadados obtidos automaticamente |
| Novos episódios | Verificar manualmente | Assine: os novos episódios são baixados e vão para a estante sozinhos |
| Melhor para | Dar uma olhada rápida | Imersão séria + criação de cartões |

Se você estuda japonês e quer tocar nas palavras e criar cartões, **baixe primeiro**: vídeo original + legendas do Jimaku é a combinação mais fluida para consultas e cartões. O streaming é abordado em [Como assisto anime em streaming por uma fonte de vídeo?](/faq/anime-online.pt-BR); o restante trata do download.

**Windows, macOS, Linux e Android; a versão para iOS não tem busca nem download, por causa das regras da App Store.**

## Primeiro, adicione uma fonte de recursos

O Fushi **não inclui sites BT**, então, antes de baixar, você diz a ele onde pesquisar: **Configurações → Serviços online → Indexadores de recursos** e, em "Sites BT", toque em "Adicionar site BT" com o endereço de um site que você usa (o Fushi descobre como pesquisá-lo ao adicionar; para sites que ele não reconhece, você pode colar uma regra de análise), ou conecte o Jackett / Prowlarr em "Indexadores Torznab". Se você atualizou de uma versão antiga, as antigas fontes integradas foram convertidas automaticamente em seus próprios sites BT. Os detalhes estão no [artigo sobre BitTorrent](/faq/bittorrent.pt-BR).

## Encontrando a obra

Barra inferior **Navegar → Descobrir** (a aba "Descobrir" da biblioteca de vídeo funciona igual): pesquise filmes, séries e animes, ou escolha entre os populares, os animes desta temporada ou o calendário de exibição. Na página de uma obra:

- **Buscar recursos**: o Fushi pesquisa os sites BT e indexadores Torznab que você adicionou usando o título original / apelidos da obra (cada site BT pode ser configurado para cobrir animes, filmes, séries etc.). Os resultados são agrupados em "versões" por grupo de lançamento e resolução; mude para "Todos os lançamentos" para ver a lista bruta.
- **Assinar**: para uma série em exibição, acompanhe os novos episódios do grupo de lançamento e da resolução que escolher.
- **Buscar legendas**: procure legendas desta obra separadamente.
- **⋯ → Pedir à IA para baixar uma obra**: com uma frase, a IA encontra a obra e escolhe um lançamento; veja [O que é o download por IA?](/faq/ai-download.pt-BR).

Ao completar episódios que faltam de uma coleção já na sua biblioteca, ou ao baixar a partir de "obras relacionadas", abre-se a caixa **Download de anime**: escolha a obra no AniList e os "Termos de busca no BT" são preenchidos com o título original; os resultados podem ser filtrados por **Sem legenda / Traduzido para inglês / Não inglês** (escolha sem legenda para japonês), limitados a **Apenas confiáveis** e ordenados por **Seeders / Publicação / Tamanho**; pacotes de temporada são marcados como "Lote".

Se nada aparecer, geralmente são os termos de busca; veja [Não encontra um anime?](/faq/search-tips.pt-BR).

## Baixar

Escolha um lançamento e baixe; a tarefa entra na fila, com o progresso em **Navegar → Downloads**. O libtorrent é integrado, não é preciso outro cliente; você também pode conectar o qBittorrent e usar "Enviar download" para passar as tarefas a ele.

- **Assistir durante o download**: assim que uma tarefa começa, ela pode ser colocada na estante e reproduzida pela biblioteca de vídeo.
- Os downloads concluídos são adicionados automaticamente, agrupados por série / pasta, com metadados combinados.
- O upload (seeding) vem desativado por padrão; para retribuir ao enxame, ative "Ativar upload / seeding" nas configurações de download.
- Tem um link magnet ou arquivo torrent? Toque em **Adicionar tarefa** no canto superior direito de **Navegar → Downloads**: cole o link magnet ou "Escolher arquivo torrent"; no desktop você também pode arrastar um arquivo `.torrent` para a janela.
- Com a [Interconexão do Fushi](/faq/interconnect.pt-BR) configurada, "Baixar em" pode apontar para o host da interconexão, de modo que seu computador ou servidor Fushi baixe em nome do celular.

## Legendas

Escolha **Incluir legendas** (ou "Legendas obrigatórias") e o Fushi combina as legendas japonesas da série no Jimaku, associando os arquivos aos episódios quando o download termina; se o vídeo já tiver uma faixa de legenda incorporada, o tempo também é corrigido automaticamente com base nela. Primeiro você precisa de uma chave de API do Jimaku em **Configurações → Serviços online → Fontes de legendas** (grátis no site do Jimaku). Episódios que não foram combinados podem ser preenchidos manualmente.

Com as legendas no lugar, toque nas palavras durante a reprodução para consultá-las e no sinal de mais para criar cartões; o cartão traz a imagem e o áudio daquela fala.

## Assinaturas

**Assine** pela página da obra ou pelos resultados da busca: "Em andamento" verifica periodicamente se há novos episódios e, ao encontrar, coloca na fila, baixa e arruma na estante; "Único" busca apenas o lote atual. O status por episódio fica em **Navegar → Downloads → Assinaturas**.

Já tem arquivos de vídeo? Não precisa pesquisar: importe-os para a biblioteca de vídeo a partir de uma pasta local ou de uma fonte remota como o WebDAV.
