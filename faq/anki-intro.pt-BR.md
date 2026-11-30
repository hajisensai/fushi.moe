---
title: "O que é o Anki? Qual instalar? Como é um cartão e como revisar?"
description: "O Fushi usa por padrão a revisão integrada, a Revisão do Fushi; o Anki é a alternativa. O Anki é um software gratuito de repetição espaçada (SRS): se você o escolher, o Fushi transforma as palavras que você consulta em cartões e o Anki agenda as revisões conforme a sua curva de esquecimento. No computador, instale a versão oficial de apps.ankiweb.net (downloads antigos de terceiros quebram a importação), o AnkiDroid no Android e o AnkiMobile, pago, no iOS. Inclui o que a frente e o verso do cartão Lapis mostram e a rotina diária de revisão."
category: "Revisão e criação de cartões"
order: 56.7
date: 2026-11-30
lang: pt-BR
---

## O que é o Anki

O **Anki** (do japonês 暗記, "memorização") é um software gratuito de **repetição espaçada** (SRS): você transforma o que quer lembrar em cartões, e ele mostra cada cartão de novo pouco antes de você esquecer. Os cartões que você domina aparecem cada vez menos, e os que você erra sempre voltam com frequência. Retenção máxima com o mínimo de tempo de revisão: a repetição espaçada é a única peça de "estudo ativo" de que o aprendizado por imersão não pode abrir mão, e é isso que a Revisão do Fushi (ou o Anki) faz.

Como ele se relaciona com o Fushi: quando você usa o Anki, **o Fushi cria os cartões e o Anki os revisa.** Enquanto você assiste ou lê, uma palavra consultada vira, com um toque no sinal de mais, um cartão com a frase, o áudio e uma captura de tela, enviado ao Anki; todo dia você abre o Anki e faz o que está vencido.

**O padrão do Fushi não é o Anki, e sim a Revisão do Fushi, integrada**: desde a 3.4 ela vem com o Fushi nas cinco plataformas (a aba "Revisão"), e com "Destino da mineração" em "Revisão do Fushi" você não precisa do Anki; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR). O Anki é a alternativa, e este artigo é para quem a escolhe: se você já está acostumado com o Anki, quer o AnkiWeb e baralhos compartilhados, ou simplesmente quer revisar no AnkiDroid / AnkiMobile / Anki para computador, instale-o como abaixo.

## Qual instalar

| Dispositivo | O que instalar | Observações |
|---|---|---|
| Windows / macOS / Linux | **Anki para computador** | No site oficial [apps.ankiweb.net](https://apps.ankiweb.net/), grátis; depois adicione o complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159), que o Fushi usa para enviar cartões |
| Android | **AnkiDroid** | Google Play ou [GitHub](https://github.com/ankidroid/Anki-Android/releases), grátis |
| iOS / iPadOS | **AnkiMobile** | App Store, pago com compra única (algumas dezenas de dólares): é assim que o projeto oficial financia o desenvolvimento |

**Baixe apenas do site oficial e dos lugares acima.** Os resultados de busca costumam levar a espelhos de terceiros com versões **de anos atrás**; as consequências clássicas: um baralho compartilhado (`.apkg`) não importa, o baralho Lapis criado pelo Fushi não é reconhecido, o botão do FSRS não aparece em lugar nenhum. Se isso aconteceu, desinstale e reinstale a partir do site oficial; seus dados sobrevivem (ficam em `collection.anki2`, que a reinstalação preserva; por garantia, exporte antes um backup em Arquivo → Exportar no Anki).

Vários dispositivos: crie uma conta gratuita no **AnkiWeb**, entre com ela no computador e no celular e sincronize após cada sessão. Assim, os cartões que o Fushi criou no PC podem ser revisados no celular.

Depois de instalar, conecte ao Fushi: [Como conecto o Anki?](/faq/anki.pt-BR)

## Como é um cartão

O baralho que o Fushi cria com um toque usa o tipo de nota **Lapis** (um dos modelos de cartão de japonês mais comuns na comunidade de imersão). Um cartão tem dois lados:

**Frente**: uma palavra, com a frase de onde você a extraiu logo abaixo, como dica (o tipo de cartão padrão do Fushi, "palavra + frase").

```
   気配
 （ふと誰かの気配を感じた。）
```

Sua tarefa: olhar a palavra e lembrar a leitura e o significado; a frase só lembra onde você a encontrou. **A frente não tem áudio nem definição de propósito**: quando você encontra a palavra em legendas ou em um livro, também só tem a palavra e a frase. Para uma frente só com a palavra, veja os tipos de cartão em [o modelo Lapis](/faq/lapis-template.pt-BR).

**Verso** (depois de virar, de cima para baixo):

- a palavra + furigana + marcas de **acento tonal** (onde o tom sobe e desce);
- **pronúncia**: o áudio da palavra, da sua biblioteca de pronúncia;
- **a frase**: a fala ou o texto de onde você a extraiu, com a palavra destacada, ao lado da **captura de tela** daquele momento e do **áudio** daquela fala;
- **definição**: o verbete do dicionário que você escolheu no pop-up de consulta ou, se não escolheu nenhum, do primeiro;
- frequência e outras informações de apoio.

Onde a frase, a imagem e o áudio ficam no verso e como são destacados é ajustado em **Configurações → Criação de cartões** do Fushi, em "Estilo de cartão Lapis"; não é preciso mexer no código do modelo do Anki. O Lapis também aceita "cartões de frase" (a frase inteira na frente, adivinhe a palavra em negrito); é uma chave de campo do modelo, para mais tarde.

## A revisão diária

1. Abra o Anki e toque no baralho que o Fushi criou.
2. Ele traz **os cartões que vencem hoje** e **um número fixo de cartões novos** (20 novos por dia por padrão, alterável nas opções do baralho; de 10 a 20 é uma boa faixa: constância vale mais que volume).
3. Para cada cartão: olhe a frente e lembre → vire → pressione "De novo" ou "Bom" (qual botão e quando: [Como uso o Anki?](/faq/anki-basics.pt-BR)).
4. Quando o baralho marcar 0, acabou: normalmente de 15 a 30 minutos. Criou cartões demais? Diminua os novos; só não pare.

**Os cartões sempre vêm do que você mesmo assiste e lê.** Não baixe o "baralho de vocabulário N1" de outra pessoa como dieta principal: essas palavras chegam sem o seu contexto e são um trabalho lento e chato; a única exceção é um baralho inicial para iniciantes absolutos como o [Kaishi 1.5k](/pt-br/immersion).

## Situações comuns

- **Erro ao importar baralho / "formato de arquivo não suportado"**: um Anki desatualizado de um site de terceiros; reinstale a versão mais recente a partir do site oficial.
- **O Fushi diz que não consegue alcançar o Anki**: no computador, o Anki precisa estar em execução com o AnkiConnect instalado; para celulares, veja [conectar o Anki](/faq/anki.pt-BR).
- **Os cartões chegam vazios / campos deslocados**: refaça o mapeamento dos campos em **Configurações → Criação de cartões** do Fushi, ou deixe o Fushi recriar o baralho Lapis.
- **As revisões acumularam centenas**: reduza os cartões novos, ative o [FSRS](/faq/anki-basics.pt-BR) e siga normalmente: acúmulo é a cara de um hábito quebrado, não um problema do software.
