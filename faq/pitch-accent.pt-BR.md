---
title: "Como o Fushi mostra o acento tonal (pitch accent) do japonês? De qual dicionário preciso?"
description: "O acento tonal vem de um dicionário de tom: instale um dicionário de tom no formato Yomitan e o popup de consulta desenha linhas alto/baixo sobre a leitura, além da posição do acento, como [0] ou [1]. Ao criar um cartão, o tom e sua categoria (heiban / atamadaka / nakadaka / odaka) vão para o cartão, e os cartões Lapis colorem a palavra de acordo com o tipo."
category: "Consulta e dicionários"
order: 121
date: 2026-11-30
lang: pt-BR
---

O japonês é uma língua de **acento tonal (pitch accent)**: a mesma sequência de kana pode ser palavras diferentes conforme o ponto em que o tom sobe e desce — はし lido baixo-alto é "ponte", alto-baixo é "hashi (palitinhos)". Os livros didáticos raramente ensinam isso de forma sistemática e, quando você aprende com animes e light novels, só tem os ouvidos como guia — por isso muitos estudantes ainda soam "estrangeiros" depois de anos.

O Fushi pode desenhar o acento tonal de cada palavra direto no popup de consulta e levá-lo para o cartão quando você cria um ([revisão do Fushi](/faq/srs.pt-BR) ou Anki). Há um único pré-requisito: **instalar um dicionário de tom**.

## Alguns termos antes: núcleo do acento, heiban, atamadaka, nakadaka, odaka

O acento tonal do japonês de Tóquio (o idioma padrão) pode ser descrito por um único número: a **mora após a qual o tom cai** (o núcleo do acento).

| Número | Nome | Padrão | Exemplo |
|---|---|---|---|
| `[0]` | Heiban (plano) | Primeira mora baixa, depois alto até o fim; uma partícula seguinte continua alta | さくら [0] |
| `[1]` | Atamadaka (cabeça alta) | Primeira mora alta, cai a partir da segunda | いのち [1] |
| `[2]` ou mais, abaixo do número de moras | Nakadaka (meio alto) | Primeira mora baixa, sobe e cai depois de uma mora no meio | おかし [2] |
| Igual ao número de moras | Odaka (cauda alta) | Sobe como o heiban, mas uma partícula seguinte cai | はな (flor) [2] |

Verbos e adjetivos normalmente não são divididos nesses quatro tipos; são apenas com acento ou sem acento. Os com acento chamam-se **kifuku**, os sem acento são heiban.

As moras são contadas em kana: ゃゅょ pequenos não contam sozinhos e se unem ao kana anterior (きょ é uma mora), enquanto a marca de vogal longa ー, o っ pequeno e o ん contam, cada um, como uma mora.

Você não precisa decorar esta tabela — o Fushi transforma os números em linhas e categorias visíveis. Mas saber que `[0]` é heiban e `[1]` é atamadaka permite ler o popup num relance.

## De qual dicionário você precisa

Os dados de tom vêm de **dicionários de tom no formato Yomitan**: eles guardam registros `pitch` no `term_meta_bank` do Yomitan (palavra + leitura + posição do acento), e não um bloco de texto de definição. Depois de importados, o Fushi os coloca no grupo "Dicionários de tom" em **Configurações → Consulta → Dicionários**.

- Se você instalou o [pacote recomendado](/faq/pack.pt-BR), um dicionário de tom já está incluído.
- Para adicionar um por conta própria, procure um dicionário de tom mantido gratuitamente pela comunidade Yomitan (um zip) e importe-o no gerenciamento de dicionários; os passos estão em [Como importar dicionários](/faq/dictionaries.pt-BR). Um é suficiente; dois ou três podem se conferir mutuamente.
- **Dicionários MDX não fornecem tom estruturado**: alguns dicionários monolíngues MDX escrevem "［0］" ou marcas de tom nas definições, mas isso é só parte do texto da definição. O Fushi não o reconhece como dado de tom e nenhuma seção de tom aparece. Para ter as linhas alto/baixo, instale um dicionário de tom no formato Yomitan.
- **Dicionários IPA** pertencem à mesma família: o Yomitan tem um modo `ipa` (comum para inglês e outras línguas) que guarda transcrições fonéticas. O Fushi as mostra no mesmo lugar do acento tonal — uma etiqueta extra no estilo `[ˈwɔːtər]` ao lado da leitura — de modo que outras línguas recebem a pronúncia no mesmo local.

## Como o acento tonal aparece no popup

Com um dicionário de tom instalado, cada entrada ganha uma seção "Tom" sob a leitura:

- **A leitura é dividida em moras**, cada uma com uma linha acima ou abaixo: nas moras altas a linha fica em cima, nas baixas fica embaixo, e a mora em que o tom cai recebe um canto voltado para baixo. O que você vê é o contorno tonal da palavra.
- **Um número vem em seguida**, por exemplo `[0]` ou `[3]` — a posição do acento descrita acima.
- **Palavras com vários tons aceitos** (leituras mais antigas e mais novas, por exemplo) recebem várias linhas.
- **Cada linha é rotulada com o dicionário de origem.** Quando vários dicionários de tom dão exatamente o mesmo resultado, eles se fundem numa só linha com uma única etiqueta "Tom · N" (N = número de dicionários); passe o mouse para ver quais são, ou toque na tela sensível ao toque para expandir o nome de cada dicionário.

"**Deduplicar acentos tonais**" em **Configurações → Consulta → Conteúdo da entrada** (ativado por padrão) define como as repetições são tratadas: ativado, cada padrão de tom é mostrado uma vez, e um segundo dicionário que também diz `[0]` não desenha outra linha; desativado, cada dicionário mostra o seu. Com um único dicionário de tom, a opção não faz diferença.

A fonte e as cores da seção de tom podem ser alteradas separadamente em **Configurações → Consulta → Estilo do dicionário** (o editor de estilo tem uma parte "Acento tonal").

## Como o tom vai para o cartão ao criá-lo

Quando você toca no sinal de mais para criar um cartão, o tom produz dois valores de campo que você pode usar:

| Marcador | Conteúdo |
|---|---|
| `{pitch-accent-positions}` | A lista de posições do acento (números como `[0]`, `[2]`; transcrições de dicionários IPA também são incorporadas) |
| `{pitch-accent-categories}` | As categorias: heiban, atamadaka, nakadaka, odaka, kifuku |

Há também um `{phonetic-transcriptions}` separado que traz apenas IPA.

Com o **deck Lapis** que o Fushi cria com um toque, isso já está mapeado: `PitchPosition` ← `{pitch-accent-positions}` e `PitchCategories` ← `{pitch-accent-categories}`; nada a configurar. Com seu próprio tipo de nota, mapeie os campos correspondentes a esses marcadores em **Configurações → Criação de cartões → Mapeamento de campos**.

Quando vários dicionários dão o mesmo tom, a criação usa o mesmo resultado mesclado que o popup mostra, então cinco dicionários de tom não colocam cinco `[0]` idênticos no seu cartão.

## Como aparece no cartão: gráficos de tom e cores do Lapis

O modelo de cartão Lapis lê o campo `PitchPosition`, **desenha a leitura como um gráfico de tom** no cartão (as mesmas linhas alto/baixo e o canto voltado para baixo do popup) e **colore a palavra conforme o tipo de tom** — tanto a palavra no topo do cartão quanto a palavra-alvo em negrito na frase de exemplo:

| Tipo | Cor |
|---|---|
| Heiban | Azul |
| Atamadaka | Vermelho |
| Nakadaka | Laranja |
| Odaka | Verde |
| Kifuku | Roxo |

Durante as revisões você não precisa do número; um olhar para a cor diz como a palavra é pronunciada e, com o tempo, cor e tom se fundem na sua cabeça. Para muitas pessoas essa é a forma que exige menos esforço de aprender o tom: **não decore, apenas veja passivamente todos os dias nas revisões**.

O Lapis também entende a notação de tom em kana escrita no campo (leituras com a marca de queda "＼") e alguns formatos que os dicionários colocam em suas definições; o caminho mais confiável continua sendo deixar o Fushi preencher `{pitch-accent-positions}`.

## Praticando o tom: combine com áudio e shadowing

Linhas sozinhas não bastam — o tom se aprende de ouvido:

- Toque no **alto-falante** durante uma consulta para ouvir a palavra (o pacote recomendado inclui uma biblioteca local de pronúncia) e escute algumas vezes enquanto olha as linhas; veja [Como instalo o áudio de palavras](/faq/word-audio.pt-BR).
- Coloque o áudio da palavra e o áudio da frase no verso do cartão; nas revisões, leia em voz alta primeiro e depois compare com o original.
- Quando uma fala de um anime vale a pena praticar, reproduza-a de novo e faça shadowing com o áudio de frase do Fushi. Crie o cartão com a frase inteira e o áudio original vai para o cartão.
- Os dicionários de tom descrevem uma palavra **dita isoladamente**. Na fala encadeada, partículas, compostos e entonação mudam o tom real, então não espere que todas as palavras de uma frase correspondam exatamente ao dicionário.

## Problemas comuns

- **Nenhuma seção de tom no popup**: nenhum dicionário de tom está instalado, ou ele está oculto; verifique o grupo "Dicionários de tom" no gerenciamento de dicionários.
- **Algumas palavras não têm tom**: o dicionário de tom não lista a palavra (comum em palavras emprestadas, nomes próprios e palavras raras), ou a leitura não coincide — o tom é pareado por palavra + leitura, então, se o dicionário listar uma leitura diferente, nada aparece.
- **Sem cores no cartão**: verifique se o campo `PitchPosition` está vazio; com um tipo de nota personalizado, a coloração é um recurso do modelo Lapis que outros modelos podem não ter.
- **O mesmo tom aparece duas vezes**: ative "Deduplicar acentos tonais".
- **Quero só o número, sem as linhas**: as linhas do popup fazem parte da sua renderização; se o cartão mostra um gráfico depende do modelo. O estilo do Lapis pode ser visualizado e alterado em **Configurações → Criação de cartões → Estilo de cartão Lapis**.
