---
title: "Quantos cartões novos por dia? Quanto tempo revisar? O que fazer com revisões acumuladas?"
description: "Ao criar cartões enquanto assiste a animes, 5–20 cartões novos por dia e 15–30 minutos de revisão bastam, e uma retenção desejada de 70–80% reduz bastante a carga de revisão. Os cartões novos definem a sua carga de revisão duas ou três semanas depois, e excesso deles é o principal motivo de desistência; com revisões acumuladas, pause os cartões novos e zere o atraso aos poucos a cada dia. Vale para a revisão integrada do Fushi e para o Anki."
category: "Método de estudo"
order: 403
date: 2026-11-30
lang: pt-BR
---

Quase todo mundo que começa com repetição espaçada ([revisão do Fushi](/faq/srs.pt-BR) ou Anki) comete o mesmo erro: num dia motivado, adiciona dezenas ou uma centena de cartões novos; duas ou três semanas depois, toda sessão começa com centenas de revisões vencidas, até que um dia a pessoa simplesmente para de abrir as revisões. Esta página explica quantos cartões adicionar, quanto tempo revisar e como se recuperar quando o acúmulo já aconteceu. As configurações de agendamento estão em [O que é a revisão do Fushi?](/faq/srs.pt-BR) e [O que torna o agendamento RWKV melhor?](/faq/rwkv.pt-BR) (para o Anki, veja [Como usar o Anki?](/faq/anki-basics.pt-BR)); aqui falamos só de volume.

## Quantos cartões novos por dia?

**A recomendação é de 5–20 cartões novos por dia** — a mesma faixa do [guia de imersão](/pt-br/immersion). Onde você se encaixa depende de quanto tempo de revisão você consegue reservar todos os dias:

- Pouco tempo ou acabou de começar: 5–10.
- Cerca de meia hora de revisão por dia: 10–20.
- Quer mais: mantenha-se estável por um ou dois meses, veja onde a carga de revisão se estabiliza e só então aumente aos poucos.

Nas configurações do baralho da revisão do Fushi, isso aparece como "Cartões novos por dia" (nas opções de baralho do Anki, é Novos cartões/dia, padrão 20). É um teto, não uma meta obrigatória: estudar só 5 hoje é perfeitamente normal.

Por que tanta moderação? Porque **a quantidade de cartões novos não define a carga de hoje, e sim a carga diária das semanas seguintes.** Depois que você aprende um cartão, ele volta várias vezes nas semanas seguintes, com intervalos crescentes. Cada cartão a mais que você adiciona hoje vira uma série de revisões espalhadas pelas próximas semanas. Por isso a carga de revisão sempre fica duas ou três semanas atrás dos cartões novos; quando você sente que "são revisões demais", os cartões extras já chegaram há muito tempo — e é por isso que cartões novos em excesso são o motivo pelo qual a maioria desiste de revisar.

## Quanto tempo revisar por dia?

**De 15 a 30 minutos por dia, com regularidade.** Isso vale mais do que uma sessão ocasional de duas horas, porque a repetição espaçada depende de revisar no dia em que o cartão vence — pular alguns dias prejudica muito mais do que fazer um pouco menos todo dia.

Alguns hábitos práticos:

- **Primeiro as revisões, depois os cartões novos.** Zere o que está vencido e só adicione cartões novos se ainda tiver energia.
- **Em um dia ruim, faça só cinco minutos.** Cinco minutos contam. Andar devagar não tem problema, desde que você não saia da estrada — quando o hábito quebra, voltar custa muito mais do que se imagina.
- **Não sofra durante a revisão.** "Errei" e "Bom" são todos os botões de que você precisa; se não lembrar do cartão, aperte Errei em vez de ficar meio minuto olhando para ele.
- **Observe o tempo por cartão.** Se um cartão demora muito sempre, o problema geralmente é o próprio cartão (frase difícil demais, definição longa demais), não a sua memória.

## Controle a carga com a retenção desejada

Os agendadores têm uma configuração de retenção: a proporção de cartões que você quer lembrar quando eles aparecem. Quanto maior o valor, mais seguido os cartões voltam e maior a carga; com um valor um pouco menor, os intervalos ficam mais longos e as revisões menos frequentes, ao custo de mais cartões que você não lembra quando aparecem.

O guia de imersão sugere **definir entre 70% e 80%**. O raciocínio: se você aprende assistindo, recebe uma enorme quantidade de input fora das revisões e vai reencontrar muitas dessas palavras em séries e livros, então as revisões não precisam sustentar sozinhas uma taxa de acerto altíssima em todos os cartões. Passe essa parte do trabalho para o input e a revisão fica bem mais leve. Quando o agendador assume o controle, pare de mexer no cronograma manualmente e confie nos intervalos que ele calcula.

**Revisão do Fushi** ([O que é a revisão do Fushi?](/faq/srs.pt-BR)): "Retenção desejada" nas configurações do baralho é esse parâmetro, e tanto o RWKV padrão quanto o FSRS-7 opcional agendam com base nele; "Cartões novos por dia" fica na mesma página. Baralhos FSRS-7 podem ativar "Ajustar cartões novos à carga de revisão", para que menos cartões novos apareçam quando há muita coisa vencida; baralhos RWKV não ajustam pela carga e sempre mostram o limite completo de cartões novos, e uma retenção desejada acima da sua taxa real de acerto faz as revisões explodirem — veja [O que torna o agendamento RWKV melhor?](/faq/rwkv.pt-BR).

**Se você prefere continuar com o Anki**: se ainda estiver no algoritmo padrão antigo do Anki, a primeira coisa a fazer é mudar para o **FSRS** (passos em [Como usar o Anki?](/faq/anki-basics.pt-BR)). O FSRS prevê quando você vai esquecer a partir do seu próprio histórico de revisões e obtém a mesma retenção com menos revisões; no Anki, a configuração acima se chama "desired retention".

## Recursos do Fushi que ajudam a controlar o volume

- **Palavras comuns primeiro**: na revisão do Fushi, defina a "Ordem dos cartões novos" do baralho como "Por frequência" e os cartões novos saem pela posição de frequência gravada em cada cartão no momento da criação, com as palavras comuns primeiro. Assim, os cerca de dez cartões que você aprende por dia são sempre as palavras mais comuns, e as raras vão para o fim — aprendê-las depois, ou nunca, custa pouco. No Anki, "Reordenar cartões novos por frequência" em **Configurações → Criação de cartões** reescreve a ordem de aprendizado dos cartões novos de um baralho para que as palavras comuns venham primeiro; cartões de revisão nunca são tocados. A fonte de frequência pode ser os dicionários de frequência instalados ou o campo FreqSort do Lapis; você pode pré-visualizar antes e usar "Desfazer última reordenação" se precisar, e com "Reposicionar automaticamente após minerar" ativado, o Fushi reordena o baralho cerca de 30 segundos depois do último cartão criado. Do lado do Anki, ambos só funcionam com o AnkiConnect (Anki para desktop); além disso, se as opções do baralho no Anki usarem ordem aleatória para cartões novos, a reordenação não tem efeito — defina a ordem de coleta/ordenação de cartões novos como sequencial.
- **Criação em lote** (Anki): quando ativada, os cartões são salvos primeiro no dispositivo e enviados juntos ao Anki depois. Útil para criar cartões no celular enquanto assiste e cuidar deles de volta no computador — e para excluir cartões criados por impulso antes de serem enviados.
- **Várias linhas em um cartão**: quando uma fala se estende por várias legendas, selecione-as todas na lista de legendas e crie um cartão só, em vez de vários.
- **Crie menos**: o controle de volume mais eficaz acontece no momento em que você cria o cartão. Só crie cartões de frases em que exatamente uma palavra é desconhecida e ignore frases que você não entende de jeito nenhum — veja [O que é sentence mining?](/faq/sentence-mining.pt-BR)

## O que fazer com revisões acumuladas?

Centenas ou milhares de revisões acumuladas? Não entre em pânico e não apague o baralho para recomeçar. Resolva nesta ordem:

1. **Pare os cartões novos primeiro.** Por ora, defina o limite de cartões novos por dia do baralho como 0, ou pare de criar cartões no Fushi por um tempo. Enquanto os cartões novos continuarem chegando, o acúmulo só cresce.
2. **Defina uma quantidade diária de revisão** e zere o atraso ao longo de vários dias a uma ou duas semanas. Zerar centenas de cartões num único dia é exaustivo e leva a respostas descuidadas; o seu tempo normal de revisão já é suficiente.
3. **Comece pelos cartões vencidos mais recentemente.** Cartões muito atrasados provavelmente já foram esquecidos, e mais um ou dois dias fazem pouca diferença; os que acabaram de vencer se beneficiam mais de uma revisão em dia. Nos baralhos RWKV da revisão do Fushi, as datas de vencimento são ignoradas e os cartões que você tem mais chance de esquecer já aparecem primeiro, então você pode pular este passo.
4. **Aperte Errei quando não lembrar.** Depois de um acúmulo, muitos cartões não vão voltar à memória — é normal. Não aperte Bom só para parar de vê-los. O agendador (RWKV, FSRS) reagenda com base nas suas respostas reais.
5. **Cuide dos cartões inúteis.** Se um cartão não parecer mais valer a pena (raro demais, frase difícil demais, criado por acidente), suspenda ou exclua na revisão do Fushi (ou no Anki) em vez de gastar tempo de revisão com ele.
6. **Traga os cartões novos de volta depois que o acúmulo acabar**, começando com menos do que antes — se estava em 20, comece com 10 e aumente quando tudo estiver estável.

O acúmulo quase sempre vem de cartões novos demais ou de uma pausa de alguns dias. Depois de zerado, faça um pouco todo dia em vez de encher o limite de novo.

## Perguntas frequentes

- **Baralhos prontos e meus próprios cartões contam separadamente?** Conte-os juntos. Seja de um baralho para iniciantes como o Kaishi ou da criação de cartões a partir de animes, mantenha o total de cartões novos por dia entre 5 e 20. No começo, o baralho pronto pode ocupar a maior parte das vagas; quando o vocabulário básico estiver firme, vá cedendo espaço aos seus próprios cartões.
- **Posso estudar mais nos fins de semana?** Assista mais e receba mais input, claro — mas evite dobrar os cartões novos de uma vez: todos eles voltarão juntos em poucos dias, duas ou três semanas depois.
- **É normal o tempo de revisão continuar crescendo?** Por um tempo no começo, a carga de revisão sobe junto com os cartões novos e depois vai se estabilizando. Se continuar subindo além do que você aguenta, reduza o limite de cartões novos.
