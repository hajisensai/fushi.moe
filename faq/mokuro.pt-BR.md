---
title: "O que é o mokuro e como o Fushi lê mangá no formato .mokuro?"
description: "O mokuro é uma ferramenta de OCR de código aberto para mangá japonês que gera arquivos .mokuro com as caixas de texto e o texto de cada uma. O Fushi importa .mokuro e imagens das páginas diretamente, para consultar palavras com um toque e criar cartões no Anki, e guarda os resultados do próprio OCR de mangá no mesmo formato; no desktop ele pode chamar o mokuro que você instalou e, fora do iOS, um catálogo Mokuro integrado oferece volumes que já vêm com OCR."
category: "Mangá"
order: 72
date: 2026-10-12
lang: pt-BR
---

Se você já procurou em alguma comunidade de estudo de japonês "como consultar palavras em mangá", provavelmente já ouviu falar do mokuro. Este artigo explica o que ele é, o que há dentro de um arquivo `.mokuro` e as três coisas ligadas ao mokuro no Fushi: importar arquivos `.mokuro` existentes, chamar a sua própria ferramenta de linha de comando mokuro e navegar pelo catálogo Mokuro integrado.

## O que é o mokuro?

O [mokuro](https://github.com/kha-white/mokuro) é uma ferramenta de linha de comando de código aberto: você entrega a ela uma pasta com as imagens das páginas de um mangá, e ela detecta os balões de fala página por página no seu computador, reconhece o japonês dentro deles e grava os resultados. Se você abrir esses resultados no leitor que acompanha a ferramenta, num navegador, poderá selecionar o texto nas páginas do mangá e consultá-lo com um dicionário de navegador como o Yomitan.

O que ele faz é derrubar a barreira de que "mangá é só imagem, não dá para selecionar o texto". O custo é instalar um ambiente Python e modelos num computador, rodar o reconhecimento em cada volume inteiro e ter o reconhecimento, a consulta e a criação de cartões espalhados por ferramentas separadas.

As versões mais novas do mokuro (a partir da v0.2) gravam os resultados de um volume em um único arquivo `.mokuro`, que é basicamente JSON: o tamanho de cada página, a posição de cada caixa de texto, se ela é vertical e o texto de cada linha da caixa. As imagens das páginas em si não ficam dentro dele — normalmente estão numa pasta com o mesmo nome do arquivo `.mokuro`, e só os dois juntos formam um volume completo.

## Como o Fushi lê .mokuro?

O leitor de mangá do Fushi usa internamente o formato de dados do mokuro: seja o texto reconhecido pelo mokuro ou pelo OCR de mangá do próprio Fushi, os resultados caem na mesma estrutura, e o leitor a usa para colocar uma camada de texto invisível sobre a página — **toque no texto para consultá-lo**, toque no sinal de mais para criar um cartão (o cartão leva a frase inteira daquele balão e a imagem da página; veja [importar mangá local](/faq/manga-local.pt-BR)).

Para importar um volume do mokuro existente: barra inferior **Mangá** → **Importar** → **Importar mangá**, e depois qualquer uma destas opções:

- **Escolher o arquivo `.mokuro`**: o Fushi procura as imagens das páginas ao lado dele, usando os caminhos registrados no `.mokuro`;
- **Escolher a pasta que contém o `.mokuro` e a pasta de imagens das páginas**: quando a pasta tem exatamente um `.mokuro`, ela é importada como esse volume, com o OCR — não será confundida com uma simples pasta de imagens nem perderá o texto;
- **Escolher uma pasta com vários volumes**: quando ela contém diretamente vários arquivos `.mokuro`, é importada em lote, um livro por volume, cada um com o seu OCR;
- **CBZ / ZIP mais um `.mokuro` com o mesmo nome**: um `book.cbz` com um `book.mokuro` ao lado também é reconhecido.

**Uma observação sobre o iOS**: ao escolher um único arquivo `.mokuro` no iOS, não é possível trazer junto as imagens das páginas que estão ao lado (o sistema só concede acesso àquele único arquivo). Escolha a pasta inteira do volume (o .mokuro e a pasta de imagens das páginas) ou empacote o volume em um .zip / .cbz e importe-o.

Quando as imagens das páginas não correspondem, o Fushi não importa em silêncio um volume sem texto ou com páginas faltando; ele informa exatamente qual página não tem imagem, para que você confira a estrutura da pasta. Se você rodar o reconhecimento num volume assim depois de importá-lo, o assistente de OCR avisa que todas as páginas já têm dados de OCR e que não é preciso rodar de novo (rodar novamente sobrescreve os dados existentes).

## Você não precisa do mokuro para obter o texto: o OCR de mangá integrado do Fushi

Muita gente acha que o mangá precisa ser processado pelo mokuro antes de o Fushi conseguir lê-lo. Não precisa. O Fushi tem o seu próprio **OCR de mangá**: baixe um modelo local em **Configurações → Mangá → OCR de mangá**, e qualquer CBZ / ZIP / PDF / pasta de imagens que você importar poderá ser reconhecido direto no leitor, com os resultados guardados no formato mokuro, de modo que nada precise ser refeito na próxima vez. O reconhecimento roda no próprio dispositivo, o modelo local padrão funciona nas cinco plataformas e, se um celular for lento demais, você pode entregar o reconhecimento a um servidor Fushi Interconnect pareado (veja [Fushi Interconnect](/faq/interconnect.pt-BR)). As diferenças entre os motores e como ajustá-los estão em [O OCR de mangá erra o texto — o que posso fazer?](/faq/manga-ocr-tips.pt-BR).

Portanto, dentro do Fushi, o mokuro é mais um "motor externo opcional" e uma "fonte de dados prontos": uma biblioteca de mangá que você processou com o mokuro no passado pode ser trazida como está e continuar funcionando.

Como escolher entre os dois:

- **Você só lê no celular ou no tablet**: o reconhecimento integrado do Fushi basta — não precisa de computador, nem de terminar um volume inteiro antes: "Ao abrir" começa a reconhecer a partir da página que você está vendo, e o texto aparece conforme você lê;
- **Você já tem uma biblioteca inteira processada com o mokuro**: importe os arquivos `.mokuro` diretamente; centenas de volumes não precisam ser reconhecidos de novo;
- **Você prefere um reconhecedor específico**: no desktop dá para alternar entre os modelos integrados e o mokuro externo para comparar; reconhecer um volume de novo substitui os resultados pelos do novo motor;
- **Você não quer reconhecer as coisas repetidamente**: seja qual for o motor, os resultados são guardados nos dados do próprio mangá (no formato mokuro), então ele passa a abrir com texto e só roda de novo quando você escolhe "Refazer o OCR deste volume…".

## Chamando o mokuro instalado a partir do Fushi (somente desktop)

Se você já tem o mokuro instalado no computador e gosta dos resultados dele, o Fushi pode chamá-lo diretamente:

1. em **Configurações → Mangá → OCR de mangá**, no grupo "Ferramentas externas", preencha **Caminho do CLI externo do mokuro**; deixe vazio para detectar automaticamente (primeiro a variável de ambiente `FUSHI_MOKURO`, depois o `mokuro` no seu PATH);
2. toque em **Detectar** — se aparecer "Detectado: `<versão>`", ele foi encontrado;
3. defina **Motor de OCR padrão** como **mokuro externo** ("Chama uma linha de comando mokuro que você instalou. Apenas desktop.").

A partir daí, ao usar o assistente de importação com OCR ou o "Reconhecer este volume" do leitor, o Fushi roda o mokuro sobre a pasta de imagens e importa o `.mokuro` resultante. As falhas mais comuns têm, cada uma, uma mensagem clara — executável do mokuro não encontrado, o mokuro ficou muito tempo sem produzir saída e foi interrompido, o mokuro terminou com código diferente de zero, o mokuro terminou mas nenhuma saída .mokuro foi encontrada — então confira o caminho e se o próprio mokuro funciona na linha de comando.

## O catálogo Mokuro integrado: baixe volumes que já têm OCR

Entre as fontes de mangá há um **Catálogo Mokuro integrado** (por padrão, o catálogo em mokuro.moe), com mangás preparados pela comunidade que já vêm com dados de OCR `.mokuro`:

1. **Navegar → Fontes** (a aba "Fontes" da biblioteca de mangá funciona do mesmo jeito), escolha "Mangá" e abra o **Catálogo Mokuro integrado**;
2. encontre um título com "Buscar séries", marque os volumes que quiser e toque em **Baixar selecionados**;
3. cada volume passa por três etapas — baixar os dados de OCR, baixar o arquivo do volume e descompactar — arquivos grandes são retomados após interrupções, e falhas temporárias do servidor são repetidas automaticamente; o progresso fica em "Downloads do catálogo de mangá" na fila de downloads, e os volumes concluídos aparecem como "Importado".

Depois de baixado, é só ler e tocar — sem etapa de reconhecimento. Essa entrada fica na mesma lista das fontes de mangá fornecidas por extensões; desligue o interruptor à esquerda dela e ela some do Navegar. O endereço do site do catálogo pode ser alterado em **Configurações → Mangá**, no grupo "Catálogo online" ("URL do catálogo online"; vazio significa o site padrão).

**Limites por plataforma**: o catálogo Mokuro integrado conta como uma fonte de mangá online, portanto **a versão para iOS não o tem, por causa das regras da App Store** (assim como as fontes de extensões Mihon); ele está disponível no Android, Windows, macOS e Linux. Quem usa iOS ainda pode preparar arquivos `.mokuro` com as imagens das páginas num computador, empacotá-los como CBZ / ZIP e importá-los num iPhone / iPad; veja [O que falta na versão para iOS?](/faq/ios-limits.pt-BR).

Para mais fontes de mangá online, veja [O que são as extensões Mihon / Aniyomi?](/faq/mihon.pt-BR) e [ler mangá online](/faq/manga-online.pt-BR).
