---
title: "O que torna o agendamento RWKV melhor? Por que os cartões voltam toda hora e as revisões se acumulam?"
description: "O RWKV é o agendador padrão da revisão do Fushi. Ele prevê a lembrança claramente melhor que o FSRS e o SM-2 e não precisa de treino de parâmetros. Cartões que voltam o dia todo, sem espaço para cartões novos, milhares de revisões logo após a troca: quase sempre a retenção desejada está alta demais (por exemplo, copiada dos 90% padrão do Anki). Este artigo explica o porquê e o que mudar."
category: "Revisão e criação de cartões"
order: 55.6
date: 2026-11-30
lang: pt-BR
---

Os baralhos da [Revisão do Fushi](/faq/srs.pt-BR) são agendados pelo **RWKV** por padrão. Este artigo explica primeiro por que o recomendamos a todos e depois responde às dúvidas mais comuns depois da troca.

## Por que RWKV em vez de FSRS ou SM-2?

**O RWKV acompanha o seu cérebro**: ele aprende com todo o seu histórico de revisões como você lembra e como você esquece, enquanto o FSRS e o SM-2 calculam os intervalos com uma fórmula escrita de antemão.

Um agendador tem uma única função: **acertar se você ainda lembra de um cartão agora**. Se acerta, nenhum cartão necessário passa em branco e os que você já sabe não são repetidos à toa. O benchmark público [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) compara algoritmos com o histórico de revisões de dez mil usuários reais do Anki. Na tabela que inclui revisões no mesmo dia (519 milhões de revisões no total):

| Algoritmo | Log Loss (menor é melhor) | AUC (maior é melhor) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (otimizado com seus dados) | 0.3206 | 0.7475 |
| FSRS-7 (parâmetros padrão) | 0.3399 | 0.7283 |
| FSRS-6 (otimizado com seus dados; o FSRS do Anki, desativado por padrão e ativado bem no fundo das opções do baralho) | 0.3842 | 0.6830 |
| SM-2 (o que o Anki usa por padrão)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ As tabelas do README do srs-benchmark não listam o SM-2. Esta linha foi calculada a partir dos resultados por usuário no repositório dele (<code>result/SM2-short-secs.jsonl</code>), ponderados pelo número de revisões. O método difere um pouco do das linhas acima, mas a diferença é grande demais para mudar a conclusão.</p>

> A menos que você ative o FSRS por conta própria, o Anki ainda agenda com o SM-2: uma fórmula fixa de mais de 30 anos que não aprende nada com o seu histórico.

**Nem chega perto.** Da 6ª para a 7ª geração, o FSRS ganhou 0,065 de AUC; o RWKV está 0,098 à frente do FSRS-7, uma vez e meia uma geração inteira do FSRS, e sua vantagem em Log Loss também se aproxima de uma geração inteira. O FSRS segue ajustando os parâmetros de uma fórmula geração após geração; o RWKV toma um caminho totalmente diferente: em vez de ajustar uma curva de esquecimento por cartão, uma rede neural lê diretamente todo o seu histórico de revisões.

De onde vem a diferença:

- **Ele lê todo o seu histórico, não só este cartão.** O FSRS guarda dois ou três números por cartão (estabilidade, dificuldade) e só olha as revisões daquele cartão. O RWKV é uma rede neural que lê em ordem todas as revisões que você já fez e acompanha o cartão, os cartões irmãos da mesma nota, o baralho e o seu desempenho geral recente. Uma queda recente no geral, um baralho em geral difícil, um cartão irmão da mesma palavra que você acabou de errar: tudo conta.
- **Sem treino, preciso desde o primeiro dia.** O FSRS precisa de revisões suas suficientes antes de otimizar os parâmetros e, até lá, roda com os padrões. Os pesos do RWKV foram treinados com milhares de outros usuários; no benchmark acima **ele nunca viu os usuários em que foi avaliado** e ainda assim é mais preciso que o FSRS otimizado com os dados desses mesmos usuários.
- **Revisões no mesmo dia também são bem previstas.** A vantagem do RWKV é maior na tabela com revisões no mesmo dia: quando um cartão errado volta é calculado a partir da estimativa de lembrança dele, e não de etapas de aprendizado fixas.
- **Ele se adapta a como você está hoje.** Cada resposta o atualiza, e a forma como você responde aos outros cartões muda quando um cartão volta; as datas de vencimento não ficam fixadas no momento em que você responde.
- **Ele também considera quanto tempo você levou.** Um “Bom” lento e hesitante e um “Bom” instantâneo não são a mesma coisa para ele.

O padrão do Fushi é um modelo menor da mesma linha, dimensionado para economizar memória nos celulares (seus autores mediram um Log Loss de cerca de 0,277 em usuários não vistos no treino, o mesmo nível da tabela; os conjuntos de teste diferem, então os dígitos não são diretamente comparáveis). Ele calcula resultados idênticos bit a bit nas cinco plataformas, de modo que dispositivos que sincronizam o mesmo histórico de revisões montam a mesma fila.

Os custos, ditos com clareza:

- Os cartões de revisão **não têm data de vencimento fixa**; quando aparecem muda com o seu estado geral, então “quantos amanhã” é menos óbvio do que com o FSRS.
- **A retenção desejada significa algo diferente do que no FSRS, e copiar a sua configuração do FSRS pode fazer as revisões explodirem em pouquíssimo tempo** — a maioria das perguntas abaixo vem daí.
- **Previsões precisas não significam menos revisões.** O benchmark mede apenas o quanto cada algoritmo acerta, então o RWKV não consegue aumentar sua nota agendando revisões extras. Ele também não promete menos revisões do que o FSRS, e não existe uma conversão do tipo “RWKV a 80% equivale a FSRS a 80%”.

## Como o RWKV decide quais cartões mostrar?

Entenda isto e o resto da página se encaixa:

1. Cada vez que monta a fila, o RWKV calcula para cada cartão de revisão **a probabilidade de você acertá-lo agora** (a lembrança).
2. Os cartões cuja lembrança está **igual ou abaixo da retenção desejada** são mostrados, do menor para o maior; os demais não. **Ele ignora as datas de vencimento.**
3. Um cartão que você já respondeu hoje só volta depois de **5 outras respostas no mesmo grupo de baralhos e 30 segundos** (os padrões de “Repetições no mesmo dia”).
4. Por padrão é **primeiro as revisões, depois os cartões novos**: os novos só vêm quando as revisões acabam.
5. “Revisões por dia” é o ponto de parada de hoje, contado em respostas por padrão.

O ponto-chave é o 1: a estimativa de lembrança do RWKV **não começa em 100% e decai**. Mesmo logo depois de você acertar, ele estima a lembrança perto da sua taxa real de acerto em cartões como esse.

## Os mesmos doze cartões voltam o dia todo e nunca chego aos novos. Por quê?

Quase sempre porque **a sua retenção desejada é maior do que a sua taxa real de acerto nesses cartões**.

O que fazer:

1. **Defina a retenção desejada entre 60% e 80%.** O benefício dos 90% é sobretudo psicológico: você raramente encontra um cartão que não consegue lembrar, então tem menos chance de se perguntar se há algo errado com a sua memória ou com o app. Mas não lembrar de dois a quatro cartões em dez na hora da revisão é normal, e deve acontecer — é exatamente o momento certo de revisar. Se você lembra de todos os cartões, está revisando cedo demais e gastando mais tempo do que precisa.
2. **Defina “Cartões novos e revisões” como “Misturado” ou “Novos primeiro”** (configurações do baralho) para que cartões novos continuem saindo em dias de muitas revisões. Os baralhos RWKV não cortam cartões novos por causa da carga de revisões; sempre mostram o “Cartões novos por dia” completo.
3. **Trate “Revisões por dia” como o ponto de parada de hoje**: pare ao atingi-lo e deixe o resto para amanhã.
4. Para o cartão ocasional que você simplesmente não consegue lembrar, **Suspenda** ou **Exclua**. Todo baralho tem alguns cartões que nunca fixam; isso é normal e acontece com todo mundo.

## É porque eu só aperto “Bom” e nunca “Fácil”?

**Basicamente não.** O RWKV aprende com os seus próprios hábitos de botão: se você só usa “De novo” e “Bom”, ele lê você por esses dois botões. Por isso o Fushi oferece “Ocultar os botões ‘Difícil’ e ‘Fácil’” — usar só dois botões é totalmente aceitável. A regra é: **aperte “Bom” se lembrou, “De novo” se não lembrou**. Não aperte “Fácil” só para o cartão sumir; isso o faz superestimar você. Do mesmo modo, **não use “Difícil” no lugar de “De novo”**: “Difícil” significa que você lembrou com esforço. Se você apertar “Difícil” quando na verdade não lembrou do cartão, o modelo vai achar que você lembrou.

O verdadeiro motivo de os cartões voltarem está na seção anterior.

## Aperto “De novo” muito. O RWKV acha que sou ruim e me afoga em revisões?

Meio certo. Além de cada cartão, o RWKV também acompanha o baralho inteiro e o seu desempenho geral recente. Muitos “De novo” em um baralho indicam a ele que o baralho é em geral difícil, então **a lembrança dos outros cartões desse baralho também é estimada mais baixa**, mais cartões ficam abaixo da meta e as revisões aumentam.

Ele não está punindo você; está estimando com honestidade que a sua chance de acertar esses cartões é baixa agora. Aperte “De novo” quando errar. Apertar “Bom” para reduzir a carga faz as estimativas dele ficarem erradas, e você perderá cartões justamente quando precisam de revisão. Quanto à carga em si, veja a seção anterior.

## Com o FSRS, dois “Bom” encerram um cartão no dia. Por que o RWKV continua mostrando depois de quatro ou cinco?

No FSRS um cartão termina no dia por causa das **etapas de aprendizado**: alguns “Bom” o levam pelas etapas, ele se forma e é agendado para dias depois. É uma regra fixa, sem relação com você realmente saber o cartão.

No momento em que se forma, a curva de esquecimento do FSRS começa em 100%: ele não considera se o cartão é difícil nem se você realmente o aprendeu. Alguns dias depois você pode muito bem errá-lo; só não vê isso hoje.

O RWKV não usa etapas. Ele estima com honestidade a chance de você ainda acertar o cartão um pouco mais tarde. Enquanto essa estimativa estiver abaixo da meta, o cartão pode voltar no mesmo dia (com pelo menos 5 outras respostas e 30 segundos de intervalo a cada vez). Ainda ver o cartão depois de quatro ou cinco “Bom” significa que, até onde ele consegue avaliar, você realmente ainda não o dominou.

Então a raiz do problema não é o algoritmo; são esses poucos cartões: difíceis demais, parecidos demais com outros ou com uma frase de exemplo fraca. Em vez de baixar a retenção desejada vez após vez, resolva os cartões — **Suspenda** ou **Exclua**, ou refaça com um exemplo melhor. Mantenha a retenção desejada entre 60% e 80%.

Além disso, para baralhos RWKV recomenda-se deixar **Etapas de aprendizado** e **Etapas de reaprendizado** vazias e deixar o RWKV decidir quando um cartão errado volta; baralhos que trouxeram etapas de uma predefinição do Anki mostram um aviso nas configurações.

## Acabei de trocar para o RWKV (ou abri o app pela primeira vez hoje) e apareceram centenas ou milhares de revisões. O que houve?

O RWKV **ignora as datas de vencimento antigas**. No instante da troca, todo cartão de revisão com lembrança abaixo da meta se qualifica de uma vez — inclusive cartões que o FSRS tinha agendado para dias ou semanas depois. Quanto maior a retenção desejada, mais aparecem de uma vez. Por isso quem trocou com 80% se assustou com o número de revisões.

O que fazer:

- Primeiro reduza a retenção desejada para 60–80%; o número cai na hora.
- Mantenha o limite diário de revisões (200 respostas por padrão) e pare a cada dia ao atingi-lo. O acúmulo se resolve em poucos dias, e os cartões do início da fila são sempre os que você tem mais chance de esquecer.
- “Mínimo de revisões por dia” (40 por padrão em baralhos novos) completa as revisões quando o RWKV acha que você lembra de tudo; não tem relação com uma enxurrada repentina.

## O número de vencidos muda a cada resposta e às vezes sobe. Por quê?

É esperado. O número de vencidos é **um retrato de agora**: após cada resposta, o RWKV reestima a recordação dos seus outros cartões a partir de como aquela resposta foi (“Atualizar a fila do RWKV a cada N respostas” nas configurações do baralho vem como 1, então ele recalcula em segundo plano após cada resposta e as novas estimativas valem a partir do próximo cartão). Responda melhor do que o esperado e alguns cartões sobem acima da meta e saem da fila sozinhos; responda pior e mais cartões caem abaixo dela e entram.

Então 3.000 vencidos não significa que você precisa responder 3.000 vezes para zerar: ele pode cair bem mais rápido que um por resposta, ou subir. Um salto de 1.000 para 3.000 também não quer dizer que sua carga real triplicou.

Trate o número de vencidos como uma referência, não como um número que você precisa zerar hoje: pare ao atingir “Revisões por dia” e deixe o resto para amanhã. Revisar menos pode significar lembrar de uma parcela menor dos seus cartões; como equilibrar tempo de revisão e retenção é decisão sua.

## Eu lembro de tudo, então por que ainda aparecem cartões?

Verifique **Mínimo de revisões por dia** nas configurações do baralho: até você revisar essa quantidade hoje, ele completa a partir dos cartões de menor lembrança mesmo que todos estejam acima da meta. Baralhos novos têm 40 por padrão (um quinto do limite diário de revisões); defina 0 se não quiser isso.

## A recordação de um cartão está abaixo da retenção desejada, mas ele não aparece. É normal?

Normalmente, sim. Confira primeiro estes casos:

- **Você não está vendo a recordação do RWKV.** A “Retenção” em “Navegar” é calculada pela curva de esquecimento do FSRS (o estado de memória FSRS-7 mantido atualizado em segundo plano), não pelo RWKV. Baralhos RWKV só ordenam pela estimativa do próprio RWKV, e as duas podem ser bem diferentes: o FSRS pode dizer 60% enquanto o RWKV estima 85%. Os números do RWKV ficam no painel RWKV da tela inicial, em “Recordação agora” e “Abaixo da meta”.
- **Você já respondeu a ele hoje.** “Repetições no mesmo dia” segura o cartão até haver 5 respostas a outros cartões nos baralhos com as mesmas configurações e passarem 30 segundos. Se falta só o tempo, ele aparece sozinho; se ainda faltam respostas, responda outros cartões primeiro.
- **As “Revisões por dia” de hoje acabaram** (o limite de um baralho superior também conta). Os cartões elegíveis saem da menor recordação para a maior, e o que passar do limite fica para amanhã.
- **O cartão está suspenso ou oculto** (“Suspender” / “Ocultar até amanhã”): ele não aparece, por mais baixa que seja a recordação.
- **Você está revisando outro baralho.** Uma revisão iniciada em um sub-baralho só mostra cartões desse sub-baralho.

## “Abaixo da meta” na tela inicial não bate com o número de vencidos do baralho, e dois dispositivos diferem por um ou dois cartões?

“Abaixo da meta” no painel RWKV da tela inicial é **quantos cartões estão abaixo da meta agora** — uma medição. O número de vencidos do baralho é **o que de fato está na fila hoje**: soma os cartões completados por “Mínimo de revisões por dia” e subtrai os cartões que você acabou de responder e estão em espera e os cortados pelo limite diário. Os dois números foram feitos para diferir.

Quando dois dispositivos diferem por um ou dois cartões, geralmente é um cartão exatamente sobre a linha da meta que uma pequena diferença de tempo empurra para o outro lado. Verifique também se os dois dispositivos usam o mesmo **Tamanho do modelo** nas configurações do baralho.

## O RWKV lê o que está nos meus cartões?

Não. Ele lê apenas seus registros de revisão: qual botão você apertou, quanto tempo se passou desde a revisão anterior, quanto tempo você levou para responder, se o cartão estava em aprendizado ou em revisão, e a qual cartão, nota, baralho e predefinição cada resposta pertence. O texto, as imagens e o áudio dos seus cartões nunca são passados a ele.

Ele também não “treina” no seu dispositivo. Os pesos do modelo foram treinados antecipadamente; o Fushi apenas lê o seu histórico de revisões para atualizar o retrato da sua memória. Portanto não há espera para ele juntar dados suficientes nem para “aprender” você primeiro.

## As revisões de um baralho afetam outros baralhos?

Sim. O RWKV lê todas as revisões de todos os baralhos do mesmo perfil e sabe de qual baralho e predefinição cada uma veio. Isso permite usar o seu estado geral (por exemplo, uma fase ruim recente em tudo) e ainda distinguir um baralho difícil de um fácil. É também por isso que apertar “De novo” muitas vezes reduz a recordação de outros cartões do mesmo baralho, como descrito acima.

Isso faz parte do motivo de ele ser preciso, e normalmente você não precisa separar nada. Se você realmente quer que dois conjuntos de cartões não se afetem de jeito nenhum, coloque-os em perfis diferentes: cada perfil tem seus próprios cartões, histórico de revisões e estado do RWKV.

## Se eu voltar ao FSRS-7 por enquanto, perco alguma coisa?

Não. Os baralhos RWKV mantêm atualizados em segundo plano o estado de memória FSRS-7 e a data de vencimento de cada cartão; assim, depois de mudar o **Algoritmo de agendamento** do baralho para FSRS-7, ele agenda a partir dessas datas. Seu histórico de revisões é mantido por inteiro e, se você voltar ao RWKV, ele recalcula a partir de todo ele.

## Configurações recomendadas num relance

| Configuração (configurações do baralho) | Recomendação | Por quê |
|---|---|---|
| Retenção desejada | 60–80%; não use os 90% padrão do Anki | A recordação do RWKV não começa em 100% e decai; mesmo logo após uma resposta certa, ela fica perto da sua taxa real de acerto. Se você põe a meta acima disso, os cartões que acabou de responder continuam abaixo dela, o mesmo lote volta sem parar e as revisões explodem. Esquecer de dois a quatro em cada dez na revisão é o ritmo normal |
| Revisões por dia | Padrão 200 respostas, 10 vezes os cartões novos por dia padrão (20); se mudar o limite de cartões novos, ajuste este na mesma proporção | A contagem de pendentes do RWKV muda conforme você responde e cartões continuam caindo abaixo da meta; sem um limite, você pode seguir sem parar. O limite é o ponto de parada de hoje: os cartões saem do menor para o maior recall; pare ao atingi-lo e deixe o resto para amanhã |
| Etapas de aprendizado / Etapas de reaprendizado | Deixe vazio | As etapas são uma regra fixa: responda vezes suficientes e o cartão se gradua. Em geral só são usadas por agendadores por data de vencimento, como o FSRS. O RWKV estima por conta própria quando um cartão errado deve voltar; deixar as etapas vazias entrega esse momento totalmente a ele |
| Mínimo de revisões por dia | Padrão 40, um quinto do limite diário de revisões. Até fazer essa quantidade de revisões hoje, ele complementa com os cartões de menor recall, mesmo que todos estejam acima da meta; defina `0` se não quiser isso | O RWKV só atualiza suas estimativas a partir de novas respostas. Logo depois de zerar um acúmulo, por exemplo, ele pode mostrar apenas uma ou duas dezenas de cartões por dia; se você responder poucos, ele não recebe informação nova e os cartões seguintes também não aparecem. Responder pelo menos 25–50 cartões de menor recall por dia dá a ele uma amostra nova, e os cartões que precisam de revisão passam a surgir |
