---
title: "O Fushi não acha um lançamento de anime ou mangá? Busque em romaji ou pelo título japonês"
description: "Em sites BT e indexadores, os títulos dos lançamentos quase sempre estão em romaji (Sousou no Frieren) e, depois, no original japonês; títulos traduzidos raramente batem. No Fushi você encontra primeiro a obra, e a busca de recursos usa automaticamente o título original / os apelidos dela; ao editar você mesmo os \"Termos de busca no BT\", tente romaji > kana / kanji > inglês, nunca um título localizado."
category: "Downloads"
order: 97
date: 2026-11-30
lang: pt-BR
---

Buscar um título traduzido e não achar nada não significa que não haja lançamento: **os sites de índice não indexam traduções**.

## Como são os títulos dos lançamentos

Os sites BT e indexadores Torznab que você adiciona ao Fushi (veja [o artigo sobre BitTorrent](/faq/bittorrent.pt-BR)) são, em sua maioria, alimentados por uploaders do mundo todo, e o nome da série no título é primeiro em **romaji**, depois em japonês:

```
[SubsPlease] Sousou no Frieren - 01 (1080p) [ABCD1234].mkv
[VCB-Studio] 葬送のフリーレン [01][Ma10p_1080p][x265_flac].mkv
Frieren - Beyond Journey's End S01E01 ...
```

A mesma série pode aparecer nas três grafias, mas **o romaji é de longe o mais comum**, e os lançamentos de fansubs quase sempre o usam. Um título localizado só aparece nos lançamentos de poucos grupos locais; buscar por ele deixa passar nove em cada dez.

## Buscando no Fushi

Baixar anime no Fushi sempre tem dois passos: primeiro achar a **obra**, depois os **lançamentos**.

1. O primeiro passo pesquisa bancos de metadados (a caixa de busca em **Navegar → Descobrir**, apoiada por AniList / TMDB e outros), que encontram entradas por título em inglês, japonês, romaji ou chinês;
2. na página da obra, «Buscar recursos» consulta os sites BT e indexadores que você adicionou usando o **título original / apelidos** da obra (romaji e japonês), sem precisar escrever consulta nenhuma. A caixa de diálogo «Download de anime», que abre quando você preenche os episódios de uma coleção, funciona do mesmo jeito: depois de selecionar a série, os **Termos de busca no BT** vêm preenchidos com o título original, então basta buscar.

Se houver resultados de menos ou ruído demais (na caixa «Download de anime»), edite a consulta você mesmo. Regras práticas:

- **Romaji primeiro**: `Sousou no Frieren`, `Kimetsu no Yaiba`. O título «Romaji» no AniList é a grafia mais usada pelos sites de índice.
- **Original japonês em segundo**: `葬送のフリーレン`; grupos japoneses de BD e alguns fansubbers o usam.
- **Título oficial em inglês em terceiro**: `Frieren: Beyond Journey's End`, comum em rips WEB de serviços de streaming.
- **Formas curtas acham mais**: `Frieren` retorna mais que o título completo; curto demais, entra coisa sem relação.
- **Deixe de fora a notação de temporada / episódio**: `Season 2`, `S2`, `第二季` são escritos de um jeito diferente por cada grupo; busque o título e filtre nos resultados.
- **Títulos traduzidos por último**: só quando você procura o lançamento legendado de um grupo local específico.

Lançamentos de mangá usam títulos em romaji / japonês da mesma forma; catálogos de livros e audiolivros são pesquisados no idioma que a fonte usa (o pareamento de legendas do Jimaku também passa pelo AniList, então, com a série certa, as legendas raramente erram).

## Escrevendo romaji

Não precisa aprender as regras, há dois atalhos:

- copiar o título da página do AniList / MAL;
- digitar os kana em um IME japonês e ler o romaji Hepburn: し = shi, ち = chi, つ = tsu, ふ = fu, ん = n; vogais longas normalmente são omitidas (東京 = Tokyo), の se escreve no e a partícula は, wa. Alguns títulos usam o estilo Kunrei, si / ti / tu; tente a outra grafia se nada aparecer.

## Situações comuns

- **Série encontrada, zero lançamentos**: tente uma consulta mais curta; séries muito antigas ou obscuras podem ter 0 seeders; veja [o artigo sobre BT](/faq/bittorrent.pt-BR).
- **Os resultados estão todos legendados**: escolha o filtro «Sem legenda» na caixa «Download de anime» ou acrescente `raw` à consulta.
- **O mangá mostra só capítulos da publicação seriada, sem volumes**: os volumes costumam ser escritos `第01巻` / `v01`; tente o título japonês mais `巻`.
- **Não aparece nada**: confira se você adicionou um site BT ou indexador Torznab e se o «Usar para» dele inclui a categoria certa (o Fushi não traz sites BT); veja [o artigo sobre BitTorrent](/faq/bittorrent.pt-BR).
