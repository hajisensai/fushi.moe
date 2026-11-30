---
title: "SRT, ASS, VTT: qual é a diferença entre os formatos de legenda?"
description: "SRT é só tempos e texto, o mais simples e universal; ASS acrescenta fontes, cores, posições e efeitos e é o padrão dos fansubs; VTT é a versão web do SRT. O Fushi lê todos, e a consulta e os cartões usam o texto simples, sem estilos."
category: "Legendas e vídeo: o básico"
order: 210
date: 2026-11-30
lang: pt-BR
---

Toda legenda de texto é, no fundo, uma tabela: **esta linha aparece deste segundo até aquele.** Os formatos diferem no quanto mais essa tabela consegue guardar.

| Formato | Extensão | Pode conter | Origem típica |
|---|---|---|---|
| SubRip | `.srt` | tempos + texto, no máximo negrito / itálico | rips de streaming, Jimaku, geradas automaticamente |
| SubStation Alpha | `.ass` / `.ssa` | fontes, cores, contornos, posições, animação, karaokê | grupos de fansub, BDRips |
| WebVTT | `.vtt` | tempos + texto, um pouco de estilo | players web, fontes online |

## SRT: o mais simples

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Índice, horário de início e fim, texto: só isso. Sem fontes, sem posições; a aparência fica inteiramente por conta do player. Como não carrega nada extra, **funciona em qualquer lugar e qualquer pessoa pode editar**: corrigir um erro de digitação ou deslocar tudo em dois segundos é serviço para o Bloco de Notas.

As legendas em japonês do Jimaku e as extraídas da Netflix e de outros serviços de streaming são, na maioria, SRT.

## ASS: o padrão dos fansubs

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Um arquivo ASS primeiro define **estilos** (fonte, tamanho, cor, contorno, sombra) e cada linha faz referência a um deles; o texto também pode conter **tags de substituição** como `{\an8}`: colocar a linha no topo da tela, mudar a cor, aparecer e sumir gradualmente, colorir o karaokê caractere por caractere. A tradução de placas, mensagens de texto e letras de OP/ED depende disso, por isso quase todo lançamento de fansub é ASS. `.ssa` é a versão mais antiga; qualquer player que leia um lê o outro.

O preço é que ele exige mais do player: um mesmo arquivo ASS pode ficar diferente em players diferentes, e uma fonte ausente é trocada por uma padrão.

## VTT: o SRT da web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Quase idêntico ao SRT, projetado para o elemento `<video>` do navegador (ponto em vez de vírgula nos tempos e um cabeçalho `WEBVTT`). Players web e as faixas de legenda que acompanham as fontes online do Aniyomi são quase sempre VTT.

## Qual é a diferença no Fushi?

**Nenhuma que importe**: o Fushi lê os quatro (SRT, ASS, SSA, VTT), seja como arquivo externo ou como faixa incorporada no mkv. **LRC** (o formato de letras: só marcas de tempo e texto) também é compatível, mas para audiolivros e música, não para legendas de vídeo.

A primeira coisa que o Fushi faz com uma legenda é **separar o estilo do texto**: a consulta, a criação de cartões e o que é gravado no cartão (na revisão do Fushi ou no Anki) são texto simples; tags como `{\an8}` nunca vazam para uma frase. Parte do estilo ASS é renderizada (alinhamento `\an`, `\pos`, itálico e negrito, cor, tamanho, quebras de linha); karaokê, animação e desenho vetorial são descartados em silêncio: as legendas do Fushi são uma camada de caracteres tocáveis e não podem ser pintadas na imagem como faz o mpv, senão o toque deixaria de funcionar.

Por isso, em japonês, **não escolha pelo formato**, escolha pelo conteúdo: uma legenda japonesa cujas linhas combinam com o diálogo vale mais do que qualquer efeito. O ASS em inglês bem estilizado de um grupo de fansub serve só de referência; para criar cartões você precisa da japonesa.

## À parte: legendas gráficas

PGS (Blu-ray) e VobSub (DVD) não são texto, e sim bitmaps, e não têm um «formato» propriamente dito: o Fushi as exibe e, ao pausar, aplica OCR para que você toque e consulte, ou converte a faixa inteira em legenda de texto com OCR; veja [legendas externas, incorporadas e gravadas no vídeo](/faq/subtitle-types.pt-BR).
