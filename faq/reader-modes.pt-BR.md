---
title: "Paginado, rolagem ou visual novel (VN): qual é a diferença entre os modos de leitura do Fushi e qual devo usar?"
description: "O modo paginado vira página por página como um livro de papel e combina com light novels verticais; a rolagem é uma faixa contínua e longa, boa para web novels e para ler com uma mão no celular; o modo visual novel mostra um parágrafo ou algumas frases por tela com o texto surgindo como numa máquina de escrever, ideal para leitura intensiva e audiolivros. Os três permitem tocar para consultar e criar cartões, e você pode trocar a qualquer momento sem perder o ponto onde parou."
category: "Livros"
order: 62
date: 2026-11-30
lang: pt-BR
---

O leitor de novels do Fushi tem três formas de apresentar um livro: **Paginado**, **Rolagem** e **Visual novel**. Todos leem o mesmo EPUB com o mesmo progresso, e a consulta e a criação de cartões funcionam do mesmo jeito; a única diferença é como o texto é disposto na tela e como você avança. Este artigo explica como é cada modo, suas configurações próprias e quando usá-lo.

## Onde trocar

Há dois pontos de entrada que alteram a mesma configuração:

- Durante a leitura, abra **Configurações do leitor → Layout → Mais usados → Modo de leitura**; as três opções são "Paginado", "Rolagem" e "Visual novel";
- Fora de um livro, **Configurações → Leitura → Modo e orientação → Modo de leitura**.

É uma configuração global do leitor, compartilhada por todos os livros. Depois de trocar, o capítulo atual é redistribuído no novo modo e sua posição de leitura permanece no mesmo caractere — não volta ao início do capítulo. A direção de escrita (vertical / horizontal) é uma opção separada, e qualquer um dos três modos pode ser combinado com qualquer uma das direções. "Seguir o layout do livro" vem ativado por padrão: quando um livro declara sua direção de escrita e de páginas (metadados do EPUB), isso tem prioridade, e suas configurações valem apenas para o que o livro deixa sem declarar.

## Paginado: virar página por página como um livro de papel

O modo paginado é o padrão. O texto é cortado em páginas que cabem na tela; cada virada substitui a tela inteira, os limites das páginas ficam fixos e você sempre sabe onde uma página termina.

- **Como virar**: deslize para a esquerda / direita (no desktop, arrastar horizontalmente com o mouse também funciona), roda do mouse, setas do teclado ou PageUp / PageDown; no Android é possível ativar "Virar página com botão de volume". Se a direção parecer invertida, em **Configurações do leitor → Virar páginas e gestos → Direção de virada de página** há "Inverter direção do deslizar para virar páginas" e "Inverter a direção de virada de página das setas esquerda/direita". Se a roda vira páginas rápido demais, aumente "Intervalo de virada de página com a roda do mouse"; se o celular vira páginas sem querer, ajuste "Sensibilidade ao virar página deslizando".
- **Páginas lado a lado** (**Configurações do leitor → Layout → Mais usados**): apenas no modo paginado, com três opções: "Única", "Duas páginas" e "Automático". "Automático" dispõe duas páginas lado a lado, como um livro aberto, em um dobrável aberto ou em uma janela larga na horizontal; texto vertical em duas páginas exige um WebView recente. A opção não aparece nos modos rolagem e visual novel.
- **Modo de expansão**: para páginas de ilustração. Quando ativado (ou em "Automático"), duas ilustrações de página inteira adjacentes que formam um conjunto são exibidas lado a lado como uma única página dupla; "Direção de expansão" pode ser da direita para a esquerda (livros japoneses) ou da esquerda para a direita.

Ideal para: light novels japonesas verticais e bunkobon. O modo paginado é o mais próximo do ritmo de um livro impresso e dá a noção mais clara de "em que página estou".

## Rolagem: uma faixa longa e contínua

O modo rolagem dispõe um capítulo como uma faixa contínua, sem páginas; basta empurrar com o dedo e o texto corre.

- **O texto horizontal rola para cima e para baixo; o texto vertical rola para os lados** — a rolagem vertical é uma faixa horizontal que você empurra da direita para a esquerda.
- Há um pouco de espaço em branco no fim de cada capítulo, para que as últimas linhas possam ser levadas a uma posição confortável em vez de ficarem coladas na borda da tela; continue rolando para entrar no capítulo seguinte. Para evitar qualquer pausa entre capítulos, ative "Capítulos contínuos", que mantém os capítulos anterior e seguinte carregados, de modo que a rolagem atravessa os limites entre capítulos sem recarregar.
- Se você continuar rolando depois de uma consulta, o pop-up se fecha sozinho ("Fechar pop-up ao rolar" em **Configurações do leitor → Consulta → Fechar o pop-up**, funciona para texto horizontal e vertical), então você não precisa dispensá-lo a cada vez.

Ideal para: web novels horizontais (especialmente os livros de capítulos longos e sem enfeites que você baixa por meio de [plugins do LNReader](/faq/novel-online.pt-BR)), leitura com uma mão no celular e quem gosta de avançar aos poucos com o touchpad ou a roda do mouse.

## Visual novel: um bloco por tela, revelado caractere por caractere

O modo visual novel (VN) imita a caixa de texto de um galgame: apenas um pequeno trecho de texto fica na tela por vez, e você passa para a próxima tela quando terminar de ler. Sua atenção fica nas poucas frases à sua frente, o que é ótimo para leitura intensiva, shadowing ou para acompanhar um audiolivro.

Ele tem um conjunto de configurações que só aparecem neste modo, em **Configurações do leitor → Layout → Configurações de visual novel**:

- **Conteúdo da tela**: "Um bloco" (padrão, um parágrafo por tela) ou "Frases".
- **Frases por tela**: aparece quando você escolhe "Frases"; de 1 a 12, o padrão é 1 frase por tela.
- **Manter diálogos juntos**: ao dividir por frase, uma fala inteira entre 「」 ou 『』 conta como uma frase — mesmo que contenha vários pontos finais, ela não é cortada no meio.
- **Velocidade de exibição do texto**: o texto de cada nova tela aparece caractere por caractere, como num jogo; o padrão é 45 caracteres por segundo, e 0 significa "Instantânea".
- **Toque em área vazia avança**: desativado por padrão. Quando ativado, tocar em um ponto vazio avança para a próxima tela; se as barras de controle estiverem ocultas nesse momento, o primeiro toque as traz de volta, e só um toque enquanto elas estão visíveis avança — assim você nunca fica sem acesso ao menu. Com esta opção desativada, avance deslizando, pelo teclado ou por um gamepad.
- **Manter a frase falada em uma só tela** (na página "Audiolivro"): com um audiolivro, evita que uma frase narrada seja dividida em duas telas, para que você sempre veja a frase inteira que está ouvindo.

Tocar para consultar e o botão de mais para criar cartões funcionam no modo VN como nos demais, e o furigana do livro é exibido normalmente.

Ideal para: mastigar o texto frase por frase, praticar shadowing com um audiolivro e jogadores acostumados ao ritmo dos galgames. Não é ótimo quando você quer ler por cima rapidamente ou voltar e avançar pelo texto anterior — para voltar, é mais rápido saltar por **Navegação → Sumário / Buscar**.

## Então, qual usar?

| Sua situação | Recomendado |
|---|---|
| Light novels japonesas verticais, com a sensação de livro de papel | Paginado |
| Tablet na horizontal ou desktop em tela cheia, tela muito larga | Paginado + Páginas lado a lado em "Duas páginas" ou "Automático" |
| Web novels horizontais com capítulos muito longos | Rolagem |
| Leitura com uma mão no celular nos momentos livres | Rolagem |
| Leitura intensiva, consultas frase por frase, criação de cartões por frase | Visual novel (Frases, 1–2 por tela) |
| Ler acompanhando um audiolivro | Visual novel (com "Manter a frase falada em uma só tela") ou Paginado |

Quando você está começando com livros japoneses nativos, o modo VN é o menos intimidador: uma ou duas frases por tela, você consulta essas poucas palavras e segue, e a sensação de progresso vem rápido. Quando a leitura estiver fluindo melhor, volte ao paginado ou à rolagem para ganhar velocidade. Alternar entre eles não faz perder nada, então escolha o que combinar com você naquele dia.

## Modo de letras para audiolivros

Livros com audiolivro também têm um **Modo de letras** (um modo próprio desde a versão 3.4.0): como a letra em um player de música, o texto é disposto frase por frase e rola junto com a narração, destacando a linha atual, com as ilustrações exibidas como cartões no meio; a posição de leitura e as estatísticas são contadas por frase. Ele não é um dos três modos acima; você o ativa nos controles de reprodução do audiolivro (ou associa o atalho "Alternar modo de letra"), e ele tem seu próprio "Tamanho da fonte das letras" na página **Modo de letras** das configurações do leitor. Veja [Como uso audiolivros?](/faq/audiobook.pt-BR).

## Configurações e artigos relacionados

- Tamanho da fonte, altura da linha, fontes, texto vertical / horizontal, furigana e mais: [Configurações de tipografia do leitor](/faq/reader-typography.pt-BR).
- Noções básicas do leitor, tocar para consultar e criar cartões: [Como leio light novels em EPUB no Fushi?](/faq/epub-reader.pt-BR).
- Ouvir enquanto lê com audiolivros: [Como uso audiolivros?](/faq/audiobook.pt-BR).
