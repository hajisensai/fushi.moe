---
title: "As legendas não batem com a imagem (adiantadas ou atrasadas): o que fazer?"
description: "Se a legenda está deslocada por alguns segundos fixos do início ao fim, legenda e vídeo são versões diferentes (BD vs. WEB, com ou sem a abertura); se o desvio cresce ao longo do episódio, as taxas de quadros são diferentes. O player do Fushi tem “Ajuste de legenda” com controle deslizante, alinhamento automático e alinhamento por forma de onda, lembrado por episódio; o menu de legendas também permite alinhar com as legendas embutidas ou reajustar o tempo linha a linha com um modelo de fala."
category: "Legendas e vídeo: o básico"
order: 240
date: 2026-11-30
lang: pt-BR
---

Uma legenda externa não foi feita para o seu arquivo de vídeo exato, então divergências são normais. Primeiro identifique que tipo de divergência é e depois corrija de acordo.

## Dois tipos de deslocamento

**Um deslocamento constante**: do começo ao fim a legenda aparece antes (ou depois) do som pelos mesmos poucos segundos. A causa são **versões diferentes** de legenda e vídeo:

- as edições em Blu-ray e de TV / WEB diferem: a versão BD pode ter segundos de tela preta a mais, não ter as transições dos intervalos comerciais ou começar com ou sem uma cena inicial antes da abertura (OP);
- uma versão cortou a OP / ED enquanto a legenda foi feita para a versão completa.

**Desvio crescente**: certa no começo, dois ou três segundos atrasada aos vinte minutos. Isso é a **taxa de quadros**: a legenda foi feita para uma versão PAL de 25 fps e o vídeo é de 23,976 fps, ou o contrário; alguns quadros por minuto se acumulam em segundos no final. Um deslocamento fixo não resolve; a legenda precisa ser esticada.

Há um terceiro caso: **só algumas linhas estão erradas**: a própria legenda foi mal sincronizada, arranje outra.

## Ajustando no Fushi

As configurações rápidas do player têm “Ajuste de legenda”:

- **Controle deslizante / passos**: arraste ou ajuste em passos de ±100 ms e semelhantes. Legenda adiantada → mova para positivo (atrasar); atrasada → negativo. Alinhe o momento em que a fala começa com o momento em que a legenda aparece e pronto.
- **Alinhar legenda**: deixe o Fushi calcular um deslocamento.
- **Alinhamento de forma de onda** (vídeos locais): abre a forma de onda completa do áudio com o início de cada fala desenhado como uma linha; arraste para os lados e coloque as linhas sobre os picos de voz. Fazer isso uma vez a olho é melhor do que tentar e errar com o controle deslizante; em celulares talvez não seja possível gerar a forma de onda, use o controle deslizante.

O deslocamento é **lembrado por episódio**: trocar de episódio ou reabrir o mantém. A criação de cartões também corta áudio e imagem com o deslocamento aplicado, então os cartões nunca pegam a linha vizinha.

A **Bancada de legendas** no menu de legendas do player (uma página em tela cheia desde a 3.4.0) tem mais duas ferramentas de alinhamento:

- **Alinhar às legendas embutidas** (vídeos locais): quando o vídeo traz sua própria faixa de legenda em texto (mesmo em inglês), o início de suas linhas serve de referência para sincronizar sua legenda externa. Se não combinarem (episódio errado, corte diferente), nada muda. Quando os downloads de anime associam legendas a um vídeo com faixa embutida, elas já foram alinhadas assim uma vez.
- **Reajustar tempo com modelo de fala**: o reconhecimento de fala no dispositivo escuta o episódio e reajusta o tempo de cada linha, gerando um novo arquivo de legenda; corrige deslocamentos fixos, além do desvio de taxa de quadros e dos deslocamentos de trechos descritos abaixo, sem mudar um único caractere do texto nem sua ordem. É preciso baixar antes um modelo de fala e escolher o idioma de fala correto, e um episódio inteiro leva um tempo.

## Ainda desvia depois de alinhar

Então é a taxa de quadros e um deslocamento fixo não resolve. Opções:

- experimente primeiro **Reajustar tempo com modelo de fala** na bancada de legendas: ele sincroniza cada linha em vez de depender de um único deslocamento;
- baixe uma legenda no [Jimaku](https://jimaku.cc) **para a versão do seu vídeo**: as entradas costumam listar as versões BD e WEB e o nome do arquivo diz qual é;
- ou consiga a versão do vídeo que combine com a legenda;
- para corrigir por conta própria, use o [Aegisub](https://aegisub.org/) ou o [Subtitle Edit](https://www.nikse.dk/subtitleedit): a “conversão de taxa de quadros” ou a “sincronização por dois pontos” estica a legenda até o comprimento certo; depois você a importa de volta.

## Escolher a versão certa de antemão evita o trabalho

Se a legenda que os downloads de anime do Fushi associaram com “Incluir legendas” não servir, adicione uma manualmente: veja se o nome do release diz **BDRip** ou **WEB-DL** ([como ler nomes de release](/faq/release-names.pt-BR)) e importe a versão correspondente do Jimaku.
