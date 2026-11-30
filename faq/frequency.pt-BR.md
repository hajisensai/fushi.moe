---
title: "O que é um dicionário de frequência e como ele me diz se vale a pena aprender uma palavra?"
description: "Um dicionário de frequência mostra o quanto uma palavra é comum em romances, animes e textos da web. Instale um e o popup de consulta do Fushi passa a exibir a posição de frequência, os cartões criados carregam esse valor em um campo, e os cartões novos na revisão do Fushi (ou no Anki) podem sair por frequência, das palavras comuns para as raras — seja você alguém que aprende japonês com anime ou com flashcards, você começa pelas palavras mais úteis."
category: "Consulta e dicionários"
order: 122
date: 2026-11-30
lang: pt-BR
---

O recurso mais escasso no aprendizado de um idioma é o tempo. Uma série de anime ou uma light novel traz centenas ou milhares de palavras desconhecidas; transformar todas em cartões soterra você de revisões, e não criar nenhum significa que você nunca as memoriza. Um **dicionário de frequência** responde à pergunta "qual primeiro": ele diz em que posição uma palavra aparece em um grande volume de texto real — quanto mais alta a posição, mais comum a palavra e mais vale a pena aprendê-la antes.

## O que é um dicionário de frequência

Um dicionário de frequência não é um dicionário de definições. Ele não explica nada; apenas atribui a cada palavra uma **posição** (ou uma contagem de ocorrências): pega-se um grande corpus — romances, legendas de anime, notícias, artigos da web, Wikipédia e assim por diante —, conta-se quantas vezes cada palavra aparece e ordena-se da mais para a menos frequente. する, ある e こと ficam no topo; palavras literárias obscuras ficam centenas de milhares de posições abaixo.

Para quem estuda, as posições são, em certos aspectos, mais úteis que as definições:

- **As palavras do topo são as que você vai continuar encontrando.** As primeiras milhares de palavras cobrem a maior parte dos textos do dia a dia; firme-as bem e a densidade de palavras desconhecidas cai rápido.
- **As palavras muito abaixo podem esperar.** Uma palavra além da posição 100.000 pode não aparecer de novo por um ano; fazer um cartão para ela só aumenta a carga de revisão.
- **Corpora diferentes dão frequências diferentes.** Corpora de romances, de animes e de notícias têm, cada um, suas inclinações: se você assiste mais anime, olhe as frequências de anime / legendas; se lê light novels, olhe as de romances. Comparar dois dicionários de frequência de corpora diferentes é mais preciso do que confiar em um só.

O Fushi usa dicionários de frequência no **formato Yomitan** (um zip contendo registros `freq` em `term_meta_bank`). A comunidade do Yomitan mantém muitas listas de frequência gratuitas, criadas a partir de romances, animes, Wikipédia, textos da web e outros corpora. Importe-as como qualquer outro dicionário — veja [Como importo dicionários](/faq/dictionaries.pt-BR) — e elas aparecerão no grupo "Frequência" em **Configurações → Consulta → Dicionários**. O [pacote recomendado](/faq/pack.pt-BR) já inclui dicionários de frequência.

## Lendo a frequência no popup de consulta

Com um dicionário de frequência instalado, cada entrada do popup ganha uma linha de frequência:

- **Por padrão, aparece uma única etiqueta "avg"** seguida de um número. Esse é o "**Agregar frequências de palavras**": o Fushi combina as posições dos seus dicionários de frequência em um único número usando a **média harmônica**. A média harmônica tende aos números menores — se um dicionário diz que a palavra é muito comum, o valor combinado não é puxado para longe por um número grande de outro dicionário.
- **Toque na etiqueta** para expandi-la nos valores próprios de cada dicionário de frequência (cada um precedido do nome do dicionário); toque de novo para recolher.
- Se você não quer o valor combinado, desative "**Agregar frequências de palavras**" (ativado por padrão) em **Configurações → Consulta → Conteúdo da entrada** e o popup listará diretamente o valor de cada dicionário.

Alguns dicionários de frequência mostram mais do que um número simples — um sufixo ou uma formatação especial, como marcas específicas de leitura. Para o valor combinado, o Fushi usa apenas os dígitos iniciais.

### Como ler o número

O número é uma **posição**: quanto menor, mais comum. Uma intuição aproximada (varia conforme o corpus e o dicionário):

| Posição | Significado aproximado |
|---|---|
| Top 1.000–2.000 | Palavras essenciais de alta frequência que você encontra quase todo dia; aprenda-as de imediato |
| Top 5.000–10.000 | O vocabulário de trabalho de romances e animes; crie cartões dessas primeiro |
| 10.000–30.000 | Frequência média, muitas vezes ligada a gêneros específicos; tudo bem esperar até encontrá-las duas ou três vezes |
| Além de 30.000 | Baixa frequência, termos técnicos, grafias raras; consulte-as sem aprendê-las, a menos que realmente queira |

São regras práticas, não regras rígidas. Uma palavra na posição 40.000 que aparece em todo episódio da série que você está assistindo é uma palavra de alta frequência para você — uma lista de frequência descreve o caso médio, e o seu próprio material tem a palavra final.

## Usando a frequência para decidir se vale criar um cartão

Uma rotina prática:

1. Consulte as palavras como de costume enquanto assiste e lê — **nem toda palavra consultada vira cartão**.
2. Dê uma olhada no número avg do popup: se a posição é alta e você não conhece a palavra, toque no sinal de mais e crie o cartão.
3. Deixe as de posição baixa por enquanto. Se continuar esbarrando em uma delas, crie o cartão então — a repetição no seu material já é prova de que ela importa para você.
4. Para manter sob controle o número de cartões novos por dia, veja [Quantos cartões devo criar por dia?](/faq/cards-per-day.pt-BR)

Cartões de frase fixam melhor do que cartões de palavra isolada, porque você lembra "vi isso naquela cena"; o sinal de mais do Fushi traz por padrão a frase original e o áudio — veja [Como faço meu primeiro cartão?](/faq/first-card.pt-BR)

## Frequência nos cartões: dois marcadores

Ao criar um cartão com o sinal de mais, a frequência gera dois valores de campo:

| Marcador | Conteúdo |
|---|---|
| `{frequencies}` | O valor de cada dicionário de frequência (HTML, bom para o verso do cartão) |
| `{frequency-harmonic-rank}` | A **posição única** após a média harmônica; 9999999 quando nenhuma frequência foi encontrada |

Com a revisão do Fushi, o tipo de nota padrão "Fushi Card" já vem mapeado: o campo `Frequency` recebe `{frequencies}` e `FrequencyRank` recebe `{frequency-harmonic-rank}`, sem nada para configurar.

Se você usa o Anki: no **deck Lapis** que o Fushi cria com um toque, o campo `Frequency` é mapeado para `{frequencies}` e `FreqSort` para `{frequency-harmonic-rank}`. O `FreqSort` existe para ordenação: um número simples que o recurso "Reordenar cartões novos por frequência" abaixo pode ler diretamente, sem consultar nada de novo. Em ambos os casos, com o seu próprio tipo de nota, mapeie os campos para esses marcadores em **Configurações → Criação de cartões → Mapeamento de campos**.

## Cartões novos por frequência: palavras comuns primeiro

Depois de uma sessão de criação, os cartões novos saem na ordem em que foram adicionados — uma palavra rara que você criou hoje a partir de um anime pode vir antes de uma palavra comum criada amanhã a partir de um livro. O Fushi pode enfileirá-los por frequência.

Com a **revisão do Fushi** é o mais simples: defina a "**Ordem dos cartões novos**" do baralho de revisão como "**Por frequência**" e os cartões novos saem pela posição de frequência guardada em cada cartão no momento da criação (FreqSort), das palavras comuns para as raras, sem reordenar manualmente; "Por posição" usa as posições gravadas por "Reordenar cartões novos por frequência", descrito abaixo.

### Reordenando manualmente: "Reordenar cartões novos por frequência" (o que os usuários do Anki usam)

O próprio Anki só mostra os cartões novos na ordem em que foram adicionados, então, com o Anki, este é o recurso a usar. Procure "**Reordenar cartões novos por frequência**" em **Configurações → Criação de cartões**:

1. Escolha um baralho (subbaralhos incluídos; cartões em baralhos filtrados são ignorados).
2. Escolha a "**Fonte de frequência**":
   - **Dicionários de frequência**: procura a palavra de cada cartão nos seus dicionários de frequência. Você pode marcar quais usar; dicionários de frequência ocultos não são carregados, então reexiba-os antes no gerenciamento de dicionários. Sem nenhum selecionado, usam-se todos os dicionários carregados.
   - **Campo da nota**: lê diretamente o campo mapeado para `{frequency-harmonic-rank}` (FreqSort no Lapis) — sem consulta a dicionários, a opção mais rápida.
3. Com vários dicionários, escolha como "**Combinar vários dicionários**": "Média harmônica" ou "Menor posição" (a melhor posição entre eles).
4. Para inverter, de modo que as palavras raras venham primeiro, marque "**Palavras raras primeiro**".
5. Toque primeiro em "**Pré-visualizar**": ele informa quantos cartões novos existem, quantos têm frequência, quantos não têm (esses ficam no final) e quantas posições vão mudar. Depois toque em "**Aplicar**".

Algumas regras:

- **Só cartões novos são alterados; cartões de revisão nunca.** Um cartão que deixa de ser novo durante a reordenação é ignorado.
- **Erros podem ser desfeitos**: "Desfazer última reordenação" restaura as posições salvas antes da última reordenação; cartões que você estudou desde então ficam onde estão.
- **A ordem dos cartões novos do baralho precisa ser sequencial**: se as opções do baralho reúnem / ordenam os cartões novos aleatoriamente, as posições gravadas são ignoradas. Defina a ordem de coleta / ordenação dos cartões novos como sequencial nas opções de baralho do Anki.
- Ative "**Reposicionar automaticamente após minerar**" e os cartões novos do baralho serão reordenados por frequência cerca de 30 segundos após o último cartão criado, sem precisar executar manualmente.
- **Backends compatíveis**: AnkiConnect em um computador conectado ao Anki desktop (a versão do AnkiConnect precisa oferecer a API nativa `scheduling.repositionNewCards`; versões mais antigas mostram "Esta versão do AnkiConnect não consegue reposicionar cartões novos" — atualize o AnkiConnect) e a [revisão do Fushi](/faq/srs.pt-BR) quando ela é o seu destino de criação. Não está disponível ao se conectar ao AnkiDroid / AnkiMobile; reordene no computador depois que os cartões sincronizarem.

As configurações da própria revisão estão em [O que é a revisão do Fushi?](/faq/srs.pt-BR); para o Anki, as configurações recomendadas (FSRS, como usar os botões) estão em [O que devo configurar no Anki depois de conectar?](/faq/anki-basics.pt-BR)

## Problemas comuns

- **Nenhuma frequência no popup**: nenhum dicionário de frequência está instalado, ou ele está oculto; confira o grupo "Frequência" no gerenciamento de dicionários.
- **Algumas palavras não têm frequência**: a lista não inclui a palavra, ou registra uma grafia / leitura diferente da que você encontrou (comum com grafias em kana e kanji variantes). Cartões sem frequência vão para o final na reordenação.
- **O número avg está longe do valor de um dicionário**: a média harmônica tende à posição menor (mais comum); toque na etiqueta para ver cada dicionário, ou desative "Agregar frequências de palavras".
- **A ordem no Anki não mudou após a reordenação**: verifique se as opções do baralho usam ordem aleatória para cartões novos.
- **"Disponível apenas com o AnkiConnect."**: você está conectado ao AnkiDroid / AnkiMobile; faça no computador conectado ao Anki desktop, ou, com a revisão do Fushi, use "Ordem dos cartões novos → Por frequência".
