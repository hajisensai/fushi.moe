---
title: "Como usar o Anki? FSRS, os quatro botões e áudio na frente"
description: "Para quem revisa no Anki (o padrão do Fushi é a revisão Fushi integrada, com o agendamento já configurado). Três coisas a fazer uma vez depois de conectar o Anki: trocar o agendador para FSRS (vem desativado; o assistente de introdução tem os passos), usar só «Again» e «Good» ao revisar e deixar na frente do cartão apenas a palavra e a frase dela, nunca áudio. O Fushi também pode reordenar os cartões novos do Anki por frequência (AnkiConnect) e juntar várias linhas de legenda em um único cartão."
category: "Revisão e criação de cartões"
order: 59
date: 2026-11-30
lang: pt-BR
---

Por padrão, o Fushi usa a [revisão Fushi](/faq/srs.pt-BR) integrada, cujo agendamento usa RWKV por padrão, com FSRS-7 como opção, e não precisa de configuração extra; este artigo é para quem escolheu o Anki. Depois de [conectar o Anki](/faq/anki.pt-BR) e [criar seu primeiro cartão](/faq/first-card.pt-BR), vale acertar algumas coisas no próprio Anki desde o início. São configurações do Anki, não do Fushi.

## 1. Troque o algoritmo para FSRS

O Anki vem com o **FSRS**, um dos melhores algoritmos de repetição espaçada que existem, mas ele vem **desativado por padrão**; até você ativá-lo, o agendamento é feito pelo SM-2, um algoritmo de mais de trinta anos atrás. O FSRS prevê quando você vai esquecer com base no seu histórico real de revisões e alcança a mesma retenção com menos revisões.

O assistente de introdução do Fushi tem um passo justamente para isso (**Configurações → Geral → Guia de primeiros passos**, o passo «Configurar Anki» depois de escolher Anki em «Como revisar»):

1. No Anki para desktop, clique na engrenagem ao lado do baralho → **Opções** (AnkiDroid 2.17+ / AnkiMobile: pressione e segure o baralho → Opções);
2. role até o bloco **FSRS** no final e ative-o; ele vale para toda a coleção, basta fazer uma vez;
3. clique em **Otimizar** e salve. Com menos de cerca de mil revisões, os parâmetros padrão já superam o SM-2; otimize de novo quando tiver mais.

Com o FSRS ativado, **não mexa no agendamento**: um cartão empurrado por várias semanas é o que o algoritmo calculou; se você não confia nele, não o use. Se os tempos de «próxima revisão» nos botões influenciam suas respostas, oculte-os nas configurações do Anki.

## 2. Use só dois dos quatro botões

Lembre-se do verso olhando para a frente, vire para conferir e então aperte:

| Lembrança | Aperte |
|---|---|
| Não lembrei, ou lembrei errado | **Again** (botão 1) |
| Acertei, mas com muito esforço | Hard (botão 2); nunca aperte se errou |
| Acertei com certa facilidade | **Good** (botão 3), o que você mais vai usar |
| Sabia de cor | Easy (botão 4), raramente |

Na dúvida, use só **1 e 3**. Apertar «Hard» ou «Easy» por engano custa mais do que não usá-los. A revisão Fushi tem os mesmos quatro botões, e nas configurações do baralho é possível ativar «Ocultar os botões ‘Difícil’ e ‘Fácil’».

## 3. Sem áudio na frente

A frente tem **a palavra** e a **frase** de onde ela veio, e nenhum áudio. É o padrão do baralho Lapis que o Fushi cria: a palavra em cima e a frase embaixo como dica (os tipos de cartão são explicados em [o modelo Lapis](/faq/lapis-template.pt-BR)). Com áudio na frente, você estaria treinando «consigo lembrar o significado pelo som», e não «consigo lembrar a leitura e o significado ao ver a palavra», que é o que acontece nas legendas e nos livros. O áudio vai no verso; ouça depois de virar o cartão.

## 4. O que o Fushi pode fazer por você

- **Reordenar cartões novos por frequência**: em **Configurações → Criação de cartões** há «Reordenar cartões novos por frequência», que ordena os cartões novos conforme a frequência da palavra, usando seus dicionários de frequência (ou o campo FreqSort do Lapis): palavras comuns primeiro, raras depois. Execute depois de uma sessão de mineração e use «Desfazer última reordenação» se algo der errado; com «Reposicionar automaticamente após minerar» ativado, ele roda sozinho cerca de 30 segundos depois do seu último cartão. No lado do Anki, ambos precisam do AnkiConnect (Anki para desktop); com a revisão Fushi, basta definir a «Ordem dos cartões novos» do baralho como «Por frequência».
- **Várias linhas, um cartão**: quando uma fala se estende por duas ou três legendas, faça uma **seleção múltipla** na lista de legendas antes de minerar; a frase e o áudio cobrem todo o trecho. As consultas também juntam legendas adjacentes.
- **Quantos por dia**: quanto menos, melhor. Uns dez cartões novos por dia enquanto você continua assistindo valem mais do que cem num dia e nem abrir as revisões no seguinte. Quais palavras merecem um cartão: [o primeiro cartão](/faq/first-card.pt-BR).
- **O modelo**: o baralho que o Fushi cria usa o Lapis; o mapeamento de campos fica em **Configurações → Criação de cartões**, e você também pode mapear seu próprio tipo de nota.

## Situações comuns

- **Erro ao importar o baralho**: provavelmente um Anki desatualizado baixado de um site de terceiros; instale a versão oficial em [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Cartões caem no baralho errado / campos vazios**: confira o mapeamento de baralho e campos em **Configurações → Criação de cartões**; trocar o tipo de nota exige mapear de novo.
- **Cartões feitos no celular devem ir para o Anki do computador**: use «Minerar para dispositivo pareado» do [Fushi Interconnect](/faq/interconnect.pt-BR); para outras opções (cartões pendentes, sincronizar sem ter o Anki instalado), veja [Como conecto o Anki?](/faq/anki.pt-BR).
