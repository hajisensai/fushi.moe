---
title: "Legendas externas, embutidas e queimadas: em quais o Fushi consegue consultar palavras?"
description: "Externa = um arquivo de legenda separado ao lado do vídeo; embutida = uma faixa de legenda alternável dentro do mkv / mp4; queimada = texto pintado na imagem. Arquivos externos e faixas de texto embutidas podem ser tocados no Fushi na hora para consultar e criar cartões; faixas gráficas e legendas queimadas são só pixels e exigem ativar “Reconhecer texto na tela ao pausar” (OCR) antes de você poder tocar nas palavras."
category: "Legendas e vídeo: o básico"
order: 200
date: 2026-11-30
lang: pt-BR
---

Onde a legenda está decide se ela é “texto” ou “imagem”, e isso decide se o Fushi consegue consultar palavras e criar cartões a partir dela.

| | Onde | Alternável | É texto | Consulta no Fushi |
|---|---|---|---|---|
| **Externa** | Um arquivo separado ao lado do vídeo (`.srt` / `.ass`…) | Sim | Sim | ✅ |
| **Embutida** | Uma faixa de legenda dentro do contêiner mkv / mp4 | Sim | Geralmente | ✅ (faixa de texto) / consulta por OCR ao pausar (faixa gráfica) |
| **Queimada** | Pintada nos quadros do vídeo | Não | Não: pixels | Não diretamente; consulta por OCR ao pausar depois de ativada |

## Legendas externas

Um **arquivo de legenda separado** ao lado do vídeo, com o mesmo nome e outra extensão:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Ao abrir um vídeo, o Fushi procura automaticamente na mesma pasta um `.srt` / `.ass` / `.ssa` / `.vtt` com o mesmo nome. Arquivos com etiqueta de idioma têm prioridade (estudando japonês, primeiro `.ja.srt`), depois os sem etiqueta. Você também pode importar manualmente qualquer arquivo de legenda no player ou deixar o [Jimaku encontrar uma](/faq/anime-download.pt-BR); legendas importadas de qualquer uma das duas formas são copiadas para a pasta do próprio Fushi e lembradas entre episódios e reinicializações.

A externa é a mais flexível: trocar, ajustar o tempo ou corrigir legendas mexe só no arquivo pequeno, nunca no vídeo.

## Legendas embutidas

A legenda é **uma faixa empacotada dentro do contêiner**, junto com os fluxos de vídeo e áudio; o player pode alterná-la ou desativá-la. Um mesmo mkv costuma trazer várias: japonês completo, “Signs & Songs” só para texto na tela e letras de música, inglês, chinês…

Há dois tipos de faixa embutida, e a diferença é grande:

- **Faixas de texto** (ASS / SRT / WebVTT / mov_text): por baixo, continuam sendo texto. Ao abrir um vídeo, o Fushi lista todas as faixas de legenda do contêiner; selecione uma e ela é extraída com o ffmpeg e se comporta exatamente como um arquivo externo, consultas incluídas.
- **Faixas gráficas** (PGS, VobSub): legendas de Blu-ray e DVD são **imagens bitmap**, uma por linha, sem texto. O Fushi as exibe como legendas na tela, e o menu de legendas rotula essas faixas como “Legenda gráfica · exibida no vídeo · consulta ao pausar (OCR)”: **pause** e o Fushi faz OCR do texto na tela para você tocar e consultar. Esse reconhecimento vem desativado: na primeira vez que você pausar em uma legenda gráfica, o Fushi oferece “Ativar”, ou defina “Reconhecer texto na tela ao pausar” como “Somente legendas em imagem” no grupo “Legendas embutidas” em **Configurações → Vídeo → Legendas**. Para consultar durante a reprodução, “Converter em legendas de texto (OCR)” reconhece a faixa inteira uma vez e, depois, ela funciona como uma faixa de texto. “Gerar legendas” na “Bancada de legendas” do menu de legendas também pode criar uma legenda de texto a partir do áudio.

BDRips caseiros e mkvs de fansub trazem quase sempre faixas de texto; arquivos remuxados direto de um Blu-ray muitas vezes só têm PGS.

## Queimadas (hardsubs)

A legenda foi **pintada nos quadros durante a codificação** e é tão parte da imagem quanto os personagens e os cenários: não dá para desativar, trocar nem extrair, e não há texto para obter. Rips de streaming com legendas de tradução e vídeos de muitos sites online são assim.

Para o Fushi, uma legenda queimada é só uma imagem, então você não consegue tocar nela como numa legenda de texto. Para uma linha ocasional, defina **Configurações → Vídeo → Legendas → “Reconhecer texto na tela ao pausar”** como “Todos os vídeos”: ao pausar, o Fushi faz OCR do texto na imagem e você pode tocar para consultar (o botão “Reconhecer texto na tela” do player ou a tecla **O** executa uma vez, sob demanda). Para consultar palavras durante a reprodução, você precisa de uma legenda de texto separada: uma externa ([Jimaku](https://jimaku.cc) tem legendas em japonês para a maioria dos animes) ou uma gerada a partir do áudio com “Gerar legendas” na “Bancada de legendas” do menu de legendas. O texto original continua na imagem; se atrapalhar, a “Máscara de legendas” do mesmo grupo pode cobri-lo, e o posicionamento “Inteligente” só cobre enquanto houver texto. Mais em [legendas gráficas podem ser consultadas](/faq/graphic-subtitles.pt-BR).

## Por que os nomes se confundem

“Embutida” e “queimada” (em chinês, 内封 e 内嵌) são confundidas o tempo todo na internet: a “legenda embutida” de alguém muitas vezes é o tipo alternável do mkv. Um teste resolve: **se o player consegue desativar, é embutida; se não consegue, é queimada.**

## Escolhendo no Fushi

O menu de legendas do player lista juntos os arquivos externos da pasta e as faixas embutidas do contêiner; escolha qualquer uma. Estudando japonês, prefira a faixa de texto em japonês. Se legenda e imagem não combinam, veja [legendas fora de sincronia](/faq/subtitle-sync.pt-BR).
