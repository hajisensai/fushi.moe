---
title: "Como leio mangá japonês online no Fushi e uso o OCR para consultar palavras e criar cartões?"
description: "Com uma extensão de fonte de mangá instalada, encontre uma série em Navegar e toque em um capítulo para lê-lo online, ou adicione-a à estante e baixe os capítulos. Depois que o OCR no dispositivo ler os balões de fala, toque no texto para consultar palavras e criar cartões do Anki. Disponível no Windows, macOS, Android e Linux (o iOS não tem fontes de mangá online); se você não quiser se preocupar com extensões, o catálogo Mokuro integrado já vem com os dados de OCR."
category: "Mangá"
order: 70
date: 2026-11-30
lang: pt-BR
---

Primeiro você precisa ter pelo menos uma extensão de fonte de mangá instalada (veja [O que são as extensões Mihon / Aniyomi?](/faq/mihon.pt-BR)). Disponível no Windows, macOS, Android e Linux; pelas regras da App Store, a versão para iOS não tem fontes de mangá online.

## Encontrar → ler online ou adicionar à estante

Vá em **Navegar → Fontes** (a aba "Fontes" da biblioteca de mangá funciona do mesmo jeito), escolha "Mangá" e abra uma fonte: ela tem **Populares / Recentes / Buscar**; a página "Descobrir" também lista séries populares, mais bem avaliadas e em alta, e as compara com as fontes que você ativou.

Abra uma série e **toque em um capítulo para lê-lo online**, sem precisar baixar antes. Para as séries que você acompanha, use **Adicionar à estante de mangá**: ela passa a ficar na estante como um mangá local, e a lista de capítulos acompanha o site da fonte.

## Baixar capítulos

Para ler offline, ou para que capítulos inteiros sejam reconhecidos, baixe-os: "Baixar" ao lado de um capítulo, ou "Baixar tudo". Com "Baixar novos capítulos automaticamente" ativado, os capítulos novos são buscados assim que o site os publica. O progresso fica em **Navegar → Downloads**, e a fila de downloads pode ser pausada e retomada.

## Reconhecer o texto (OCR)

As páginas de mangá são imagens, então o texto dos balões precisa ser reconhecido antes que você possa tocar nele. O reconhecimento roda no dispositivo; na primeira vez, toque em "Baixar modelos" nas configurações de **OCR de mangá** (se o download não funcionar, também há "Importar modelos locais").

- **Capítulos baixados**: toque em **Reconhecer este capítulo** ou em "Reconhecer todos os baixados"; com "Reconhecer após o download" marcado, os capítulos são reconhecidos assim que terminam de baixar.
- **Reconhecer enquanto lê**: defina o "Acionamento do OCR" do leitor como **Ao abrir** e, ao abrir um volume ou capítulo, o reconhecimento começa em segundo plano a partir da página atual, com o progresso no canto superior direito. Os capítulos lidos online também são reconhecidos página a página a partir de onde você está, só que os resultados não são guardados; baixe o capítulo para fazer uma passada completa no volume.
- **Outros motores**: em "Motor de OCR padrão" você também pode escolher o OCR do próprio dispositivo (sem modelo para baixar, mas claramente pior em balões verticais e escrita à mão; no iOS / macOS, o Apple Vision cuida do texto vertical) ou o Google Lens (online: as imagens das páginas são enviadas ao Google). Com um host de [Interconexão do Fushi](/faq/interconnect.pt-BR) configurado, você pode passar o trabalho para o servidor de Interconexão do Fushi pareado, de modo que o celular não baixa modelo nenhum. No Windows, os modelos locais podem usar a GPU.

Depois de reconhecido, abra o capítulo e **toque no texto de um balão para consultá-lo**; o botão de mais cria um cartão com a imagem desta página. A leitura quadro a quadro, a faixa de texto das falas, o zoom no próprio balão, o aumento de resolução com IA e a leitura em voz alta funcionam como no mangá local, veja [o artigo sobre mangá local](/faq/manga-local.pt-BR); o progresso do OCR de volumes inteiros fica em **Tarefas de OCR**, na barra superior da estante de mangá.

## Sem extensões: o catálogo Mokuro integrado

Entre as fontes de mangá há um **catálogo Mokuro integrado**: mangás preparados pela comunidade que já vêm com dados de OCR (`.mokuro`). Escolha um volume, baixe e leia e toque na hora, sem etapa de reconhecimento.

## Situações comuns

- **O site exige login**: o menu da fonte tem "Entrar"; entre no site e depois toque em "Concluído" para manter a sessão. No desktop você também pode usar "Importar do navegador", que traz a sessão do navegador do sistema por meio da extensão de navegador do Fushi.
- **Capítulo bloqueado**: os capítulos que o site vende ou aluga ainda não podem ser desbloqueados fazendo login dentro do app.
- **O reconhecimento está bagunçado / balões perdidos**: escrita à mão vertical e fontes decorativas têm precisão limitada; experimente uma fonte com escaneamentos melhores ou veja se o catálogo Mokuro tem o mesmo título.
- **Verificação do site / nada encontrado**: veja [as situações comuns do artigo sobre extensões](/faq/mihon.pt-BR).
