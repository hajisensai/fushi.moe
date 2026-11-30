---
title: "Como assistir anime por streaming usando uma fonte de vídeo?"
description: "Com uma extensão de fonte de vídeo do Aniyomi instalada, encontre uma série em Navegar → Fontes e toque em um episódio: ele toca no player integrado do Fushi e continua sozinho; se o stream trouxer legendas em japonês, você pode tocar nas palavras para consultá-las e criar cartões (por padrão na revisão do Fushi, ou no Anki). Também dá para adicionar séries à biblioteca ou baixá-las. Windows, macOS, Linux e Android; não no iOS."
category: "Vídeo"
order: 80
date: 2026-11-30
lang: pt-BR
---

Primeiro é preciso ter pelo menos uma extensão de fonte de vídeo instalada (veja [O que são as extensões do Mihon / Aniyomi?](/faq/mihon.pt-BR)). Disponível no Windows, macOS, Linux e Android; pelas regras da App Store, a versão para iOS não tem fontes de vídeo online.

## Encontrar → tocar em um episódio → assistir

Vá em **Navegar → Fontes**, mude para "Fontes" à direita e escolha "Vídeo" (a aba "Fontes" no topo da biblioteca de vídeos é a mesma página), depois abra uma fonte: Populares / Recentes / Buscar. A página de uma série mostra os detalhes e a lista de **episódios**; ao tocar em um episódio, ele vai direto para o player integrado:

- usa o stream que a extensão coloca em primeiro lugar (defina as preferências de qualidade / idioma nas preferências de fonte da própria extensão); para trocar, escolha outro stream no menu **Qualidade** do player — sua escolha fica lembrada para aquele episódio;
- o próximo episódio toca automaticamente ao final; a posição de reprodução, a posição da legenda e o ajuste de sincronia ficam lembrados por episódio;
- "Abrir no site" leva ao site da fonte.

## De onde vêm as legendas

Se o stream trouxer uma faixa de legenda (no ecossistema Aniyomi, quase sempre WebVTT), ela é carregada como legenda externa — **só legendas em japonês permitem tocar nas palavras e criar cartões**; o idioma que você recebe depende do site. Quando o site só oferece legendas em inglês / chinês, importe uma legenda em japonês manualmente, como em um vídeo local ([Jimaku](https://jimaku.cc) tem a maioria das séries) e [ajuste o tempo](/faq/subtitle-sync.pt-BR) se estiver dessincronizado.

## Adicionar à biblioteca, baixar

A página da série também tem:

- **Adicionar à biblioteca de vídeos**: cada episódio vira um item online na sua biblioteca de vídeos, agrupado em uma coleção por série, para você retomar direto da biblioteca; tocar de novo adiciona apenas os episódios novos. "Remover da biblioteca de vídeos" remove só os itens online — os episódios baixados permanecem.
- **Baixar este episódio / Baixar tudo**: salva o vídeo localmente, com o progresso em **Navegar → Downloads**; depois, tocar nesse episódio reproduz o arquivo local — offline, e a exportação de clipes também funciona.

## Criar cartões a partir de vídeo online

Criar cartões a partir de um stream exige buscar áudio e quadros na hora, o que é mais lento do que com arquivos locais; por isso, depois de tocar em criar, o popup de consulta fecha na hora, o vídeo continua tocando e o cartão é montado em segundo plano. "Mineração de vídeo online" em **Configurações → Criação de cartões** define para onde ele vai:

- **Em segundo plano** (padrão): quando a mídia está pronta, o cartão é gravado direto no seu destino (revisão do Fushi ou Anki); falhas são avisadas e podem ser tentadas de novo;
- **Depois de assistir**: os cartões ficam em uma lista pendente e são gravados juntos no seu destino quando você sai do player ou toca em "Adicionar tudo" — você pode excluir antes os toques por engano.

## Diferença em relação aos downloads de anime

As fontes online ganham na reprodução instantânea; para legendas em japonês automáticas do Jimaku, assinaturas por episódio e escolher você mesmo o lançamento, use os [downloads de anime](/faq/anime-download.pt-BR).

## Situações comuns

- **Nenhum stream reproduzível para este episódio**: nenhum dos streams do site para esse episódio pôde ser resolvido — tente outro stream, outra fonte ou "Abrir no site" para ver se o próprio site ainda está no ar.
- **Qualidade ruim / travando**: troque de stream no menu "Qualidade"; com um único stream, você recebe o que o site oferece.
- **A extensão da fonte de vídeo não está instalada ou está desativada**: os itens online na sua biblioteca dependem da extensão original — reinstale ou ative em "Navegar → Fontes → Extensões".
- **Verificação do site / nada encontrado**: veja [as situações comuns do artigo sobre extensões](/faq/mihon.pt-BR).
