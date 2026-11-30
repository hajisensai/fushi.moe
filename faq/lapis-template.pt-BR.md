---
title: "O que é o modelo de cartão Lapis? O que vai em cada campo quando o Fushi cria um cartão e como eu mudo isso?"
description: "Lapis é o tipo de nota do Anki que o Fushi cria com um toque em Configurações → Criação de cartões quando o seu destino de criação é o Anki (inclui o Lapis 1.7.0; a revisão padrão do Fushi usa uma versão mais nova dele, o tipo de nota Fushi Card): a palavra, a leitura, o áudio da palavra, a frase de origem, o áudio da frase, a captura de tela ou animação, o acento tonal, a frequência e a fonte ganham cada um o seu próprio campo, e o tipo de cartão padrão é “palavra + frase”. Mude o mapeamento de campos em Configurações → Criação de cartões → Mapeamento de campos e altere o visual dos cartões em “Estilo do cartão Lapis” sem escrever CSS."
category: "Revisão e criação de cartões"
order: 59.5
date: 2026-11-30
lang: pt-BR
---

Quando você toca no botão de mais no Fushi, o cartão não é apenas um bloco de texto: o Fushi preenche um conjunto de campos separados, definidos por um tipo de nota do Anki (modelo de cartão) chamado **Lapis**. Quando você sabe o que vai em cada campo, entende por que o cartão tem essa aparência e onde ir para mudá-la. Por padrão, o Fushi usa a sua [Revisão do Fushi](/faq/srs.pt-BR) integrada, cujos cartões usam o Fushi Card, a versão mais nova do Lapis (veja o final deste artigo); este artigo é voltado principalmente a quem escolheu o Anki. Para os passos de configuração (instalar o Anki e conectá-lo ao Fushi), veja [Como conecto o Anki?](/faq/anki.pt-BR); para criar o seu primeiro cartão, veja [Como crio cartões enquanto assisto a animes?](/faq/first-card.pt-BR).

## O que é o Lapis?

O Lapis é um tipo de nota de código aberto do Anki, criado por Ruri, itokatsu e kuri (donkuri/lapis no GitHub), lançado sob a GPL-3.0. Ele foi feito para o fluxo de consultar e criar cartões: um único cartão reúne a palavra, a leitura, as definições, a frase de exemplo, o áudio da frase e uma imagem, e a frente mostra o mínimo possível — o quadro completo fica no verso.

O Fushi inclui a frente, o verso e a folha de estilos do Lapis **1.7.0** sem alterações, mais um pequeno bloco de CSS extra que corrige problemas de estilo (como uma caixa de etiqueta de acento tonal larga demais, ou listas de definições em cartões antigos com recuo excessivo). Ele não altera a estrutura original.

Para criá-lo: em **Configurações → Criação de cartões**, toque em **“Criar baralho Lapis”**. Isso adiciona ao Anki um tipo de nota chamado Lapis e um baralho chamado Lapis, e os seleciona como destino de criação; a etapa do Anki no assistente de boas-vindas faz o mesmo passo a passo. Se o Anki já tiver o Lapis, o Fushi diz “O tipo de nota e o baralho Lapis já existem — foram selecionados.” e não cria uma segunda cópia.

Um Lapis que você mesmo instalou também funciona: se o nome do tipo de nota contiver “lapis”, ou se ele tiver os três campos `Expression`, `MainDefinition` e `Sentence`, o Fushi o trata como Lapis e aplica o mapeamento padrão aos **campos que ainda não estão mapeados**. Campos que você já mapeou à mão são deixados como estão.

## O que o Fushi coloca em cada campo?

Este é o mapeamento de campos de fábrica do Fushi para o Lapis. A coluna da esquerda é o nome do campo no Anki; a do meio é o marcador do Fushi (escrito exatamente do mesmo jeito em **Configurações → Criação de cartões → Mapeamento de campos**):

| Campo do Lapis | Marcador | O que entra |
|---|---|---|
| Expression | `{expression}` | A palavra-chave em si (forma de dicionário, p. ex. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | A palavra-chave com furigana |
| ExpressionReading | `{reading}` | A leitura |
| ExpressionAudio | `{audio}` | **Áudio da palavra**, da biblioteca de áudio de palavras que você instalou |
| SelectionText | `{popup-selection-html}` | A parte de uma definição que você destacou no popup de consulta, mantendo as cores e o layout do próprio dicionário |
| MainDefinition | `{glossary-first}` | **Definição principal**: o dicionário em que você manteve o toque longo no popup, ou o primeiro se você não escolheu nenhum |
| Sentence | `{sentence}` | **Frase de origem**: a linha em que a palavra apareceu, com a palavra-alvo em negrito |
| SentenceAudio | `{sentence-audio}` | **Áudio da frase**: o áudio original dessa linha no vídeo, ou dessa frase de um audiolivro |
| Picture | `{card-image}` | **Imagem do cartão**: uma captura de tela ou animação no caso de vídeo, a capa no caso de livros |
| Glossary | `{glossary}` | Definições de todos os dicionários |
| PitchPosition | `{pitch-accent-positions}` | Posição do acento tonal (exige um dicionário de acento tonal) |
| PitchCategories | `{pitch-accent-categories}` | Padrão do acento tonal (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | As frequências informadas por cada dicionário de frequência |
| FreqSort | `{frequency-harmonic-rank}` | Uma posição de frequência agregada, usada por “Reordenar cartões novos por frequência” |
| MiscInfo | `{source-link} {clip-timestamp}` | **Fonte**: o título da obra (um link de volta ao ponto no Fushi) + o tempo do trecho |
| IsWordAndSentenceCard | `x` | Chave do tipo de cartão, veja a próxima seção |

**Campos deixados vazios de propósito**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard e IsAudioCard. Deixar SentenceFurigana vazio é o que o próprio Lapis recomenda (o furigana da frase mostraria as leituras na frente); os outros três campos `Is…` são chaves de tipo de cartão e só um deve estar preenchido por vez.

Mais alguns detalhes:

- **Captura de tela ou animação**: escolha em “Imagem do cartão de vídeo” em **Configurações → Criação de cartões → Mídia dos cartões**: “Captura de tela ao minerar”, “Captura de tela no início da legenda”, “GIF animado (clipe de legenda)” ou “Videoclipe com som”. O formato da animação pode ser AVIF, WebP ou GIF; “Qualidade de imagem / GIF” e “Qualidade do áudio” ficam na mesma página.
- **Videoclipe com som** exige um tipo de nota capaz de reproduzir vídeo: adapte o Lapis em “Adaptação de reprodução de vídeo”, na mesma página. Sem a adaptação, o Fushi recorre a GIF + áudio e avisa “Este tipo de nota não está adaptado para vídeo”. Se você revisa com o AnkiMobile no iPhone, defina “Formato do clipe de vídeo” como MP4 (o AnkiMobile não reproduz WebM).
- **Áudio da frase cortado no início ou no fim**: ajuste “Margem de áudio antes da frase” e “Margem de áudio depois da frase”. A margem nunca invade a linha anterior ou a seguinte.
- **Uma fala dividida em várias legendas**: selecione várias na lista de legendas antes de criar o cartão, e a frase e o seu áudio cobrirão todo o trecho.
- **Campos de acento tonal ou frequência vazios**: em geral, falta instalar o dicionário correspondente. O [pacote recomendado](/faq/pack.pt-BR) no assistente de boas-vindas inclui dicionários japoneses de acento tonal e de frequência.

## Como alterno entre os cinco tipos de cartão do Lapis?

O Lapis usa alguns campos-chave para decidir o que a frente mostra. A regra: **coloque qualquer coisa (por convenção `x`) em no máximo um deles e deixe os demais vazios.**

| Chave preenchida | A frente mostra |
|---|---|
| Nenhuma | **Cartão de palavra**: só a palavra |
| IsWordAndSentenceCard (padrão do Fushi) | **Cartão de palavra + frase**: a palavra, com a frase de origem embaixo como dica |
| IsSentenceCard | **Cartão de frase**: a frase inteira — você consegue entendê-la? |
| IsClickCard | **Cartão de clique**: primeiro a palavra; toque nela (ou pressione C) para passar para a frase |
| IsAudioCard | **Cartão de áudio**: a frase com o seu áudio, com a palavra-alvo em negrito substituída por [...] |

O padrão do Fushi é palavra + frase: sem áudio na frente, só a palavra e a frase de onde ela veio, de modo que a revisão testa “vendo esta palavra num contexto real, consigo lembrar da leitura e do significado?”. O motivo de o áudio ficar fora da frente é explicado em [Como uso o Anki?](/faq/anki-basics.pt-BR)

Para mudar o tipo de cartão, vá em **Configurações → Criação de cartões → Mapeamento de campos**, toque no campo e digite `x` na caixa de entrada ou apague o conteúdo. (Essa janela permite escolher um marcador da lista ou digitar texto diretamente — combinações como os dois marcadores de MiscInfo também são escritas ali.) O mapeamento de campos só afeta os cartões que você criar **daqui em diante**; os cartões que já estão no Anki precisam ser editados no navegador do Anki.

## Como altero o visual dos cartões Lapis no Fushi?

**Configurações → Criação de cartões → Estilo do cartão Lapis** é um editor que não exige escrever CSS. (Ele só aparece com AnkiConnect e AnkiDroid; o AnkiMobile não permite editar tipos de nota, então não há essa entrada no iPhone.)

- **Editor visual**: uma pré-visualização ao vivo do cartão Lapis na parte superior, alternável entre Frente e Verso. Toque em qualquer parte da pré-visualização (palavra, leitura, frase, caixa de definição, definição principal, …) para selecioná-la e ajuste abaixo o tamanho da fonte, a cor do texto, o destaque de fundo, o negrito, o alinhamento, a altura da linha, a margem e o preenchimento, a borda e o raio dos cantos.
- **Layout**: usa as chaves de layout do próprio Lapis, de modo que o Anki no computador e no celular as seguem — “Posição da imagem” (à esquerda da palavra / à direita da palavra / dentro da frase), “Posição da frase” (acima / abaixo das definições) e “Botões de áudio” (ao lado da leitura / dentro da frase / fixados na parte inferior).
- **Áreas personalizadas**: mostram campos já existentes em outro lugar do cartão (topo do cartão, abaixo da palavra, abaixo da frase, abaixo das definições, base do cartão). Apenas exibição: nenhum campo do Anki é adicionado ou excluído.
- **Escala de fonte do cartão**, **CSS personalizado**, **CSS avançado**: redimensione todas as fontes de uma vez ou acrescente o seu próprio CSS (ele vai para uma seção protegida do usuário na folha de estilos).

Nada chega ao Anki até você tocar em **“Aplicar estilo ao Anki”**, e o Fushi faz um backup antes. Se o Fushi perceber que o modelo Lapis no Anki foi editado à mão, ele pergunta antes (“Template alterado no Anki”) de sobrescrevê-lo. Se algo quebrar, há três caminhos de volta: **“Fazer backup do template Lapis”** para salvar uma cópia por conta própria, **“Restaurar de backup”** e **“Restaurar Lapis de fábrica”** (sobrescreve o estilo e os modelos de frente/verso com a versão integrada e redefine a escala de fonte, o CSS personalizado e as áreas personalizadas; os dados dos seus cartões não são tocados).

## Preciso usar o Lapis?

Não. Escolha outro baralho e tipo de nota em **Configurações → Criação de cartões** e depois atribua um marcador a cada campo em “Mapeamento de campos”. Todos os marcadores da tabela acima funcionam com qualquer tipo de nota, e há outros, como “Título do documento” e “Frase da legenda”. Tenha em mente:

- O **primeiro campo** do tipo de nota precisa estar mapeado, ou o Anki rejeita o cartão (“The first field of the selected note type is empty…”);
- depois de trocar de tipo de nota, se nenhum dos mapeamentos antigos pertencer ao novo, o Anki também rejeita o cartão — refaça o mapeamento;
- o editor “Estilo do cartão Lapis” só entende o Lapis; para outros modelos, altere o visual você mesmo no Anki.

Na dúvida com o Anki, use o Lapis: é o modelo padrão do Fushi para o Anki, o mapeamento de fábrica funciona sem ajustes, “Reordenar cartões novos por frequência” pode usar diretamente o campo FreqSort dele, e o editor de estilo e o backup/restauração existem apenas para ele.

## E a Revisão do Fushi?

Com o padrão, a revisão integrada do Fushi ([Posso revisar sem o Anki?](/faq/srs.pt-BR)), os cartões usam o tipo de nota **Fushi Card** — a versão mais nova do modelo Lapis, com campos que correspondem aos do Lapis pelo significado e um histórico de revisões que acompanha o cartão. Ao mover um baralho Lapis antigo do Anki para a Revisão do Fushi, você pode marcar “Converter notas Lapis antigas em Fushi card”.
