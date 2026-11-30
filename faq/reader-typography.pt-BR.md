---
title: "Como defino texto vertical / horizontal, fontes, tamanho da fonte, espaçamento entre linhas e furigana no leitor do Fushi?"
description: "Todo o layout para ler light novels em japonês fica nas configurações do leitor: alterne entre texto vertical e horizontal com um toque, importe sua fonte Mincho ou Gothic favorita como fonte do corpo e ajuste tamanho, altura da linha, margens e páginas simples / duplas com pré-visualização ao vivo; o furigana pode ser exibido normalmente, revelado ao tocar, esmaecido ou totalmente oculto para praticar as leituras."
category: "Livros"
order: 63
date: 2026-11-30
lang: pt-BR
---

Com o mesmo EPUB, uma fonte diferente ou um pouco mais de espaçamento entre linhas faz muita diferença no cansaço da leitura. Todas as opções de layout do leitor do Fushi podem ser alteradas enquanto você lê; o texto é reorganizado imediatamente no novo estilo, sem sair do livro. Este artigo percorre direção → fontes → espaçamento → furigana → temas e estilos do livro, usando os mesmos nomes de configuração do app.

## Onde alterar

- **Durante a leitura**: toque num espaço vazio para abrir as barras de controle e toque em **Configurações do leitor**. O painel tem várias páginas: **Tema e fonte** (papel de leitura, fonte do corpo, tamanho da fonte, espessura da fonte, exibição do furigana), **Layout** (modo, direção, altura da linha, margens, opções avançadas), **Virar páginas e gestos**, **Audiolivro** e **Consulta**. Um pequeno texto de exemplo em japonês no painel mostra uma prévia das alterações enquanto você as faz.
- **Fora de um livro**: **Configurações → Leitura** tem as mesmas opções, em grupos como "Modo e orientação", "Páginas e páginas duplas", "Tipografia" e "Margens".

São configurações globais do leitor, um único conjunto compartilhado por todos os livros.

## Vertical ou horizontal

**Configurações do leitor → Layout → Mais usados → Direção da Escrita**: "Vertical" ou "Horizontal". O padrão é vertical, lido da direita para a esquerda como um bunkobon japonês; mude para horizontal em web novels horizontais, livros em inglês ou se o texto vertical simplesmente não for para você. A troca não faz você perder a posição de leitura.

O texto vertical tem algumas opções extras de ajuste fino em **Layout → Avançado** (ocultas ao mudar para horizontal):

- **Orientação do texto**: como letras latinas e dígitos são dispostos dentro do texto vertical. "Misto" (padrão) deita as letras de meia largura para correrem ao longo da linha; "Vertical" coloca cada letra em pé, empilhando-as para baixo como kanji.
- **Kerning (vertical)**: ativa o kerning vertical da própria fonte, deixando a pontuação e os kana pequenos mais justos.
- **VPAL (alt. vertical)**: ativa os glifos verticais proporcionais da fonte, dando um espaçamento de kana mais natural. Você só verá diferença se a fonte realmente incluir esses recursos OpenType.

Qualquer um dos três modos — paginado, rolagem, visual novel — pode ser combinado com qualquer direção; veja [Qual modo de leitura devo usar?](/faq/reader-modes.pt-BR).

## Fonte, tamanho e espessura

**Fonte do corpo** abre a **Biblioteca de fontes** de todo o app, onde você pode:

- **Importar Arquivo de Fonte**: escolher um arquivo de fonte TTF / OTF ou similar no seu dispositivo;
- **Importar de URL**: colar o endereço de download de um arquivo de fonte;
- **Adicionar Fonte do Sistema**: usar uma fonte já instalada no seu computador;
- **Fontes recomendadas**: algumas fontes chinesas / japonesas comuns, baixadas com um toque.

Para cada fonte você pode marcar suas "Funções das fontes" — "Fonte do texto do romance", "Fonte do dicionário", "Video Subtitle Font" e assim por diante são independentes entre si; arraste as fontes para definir a prioridade, de modo que as do topo sejam usadas primeiro e as seguintes só preencham os caracteres ausentes. O padrão é "Padrão (fonte do livro / do sistema)": nada é forçado, usam-se as fontes declaradas no próprio EPUB e, se não houver, a fonte do sistema.

A cadeia de fontes também depende do **idioma do conteúdo**: o mesmo kanji tem formas padrão diferentes em japonês, chinês simplificado e chinês tradicional, e o Fushi escolhe as fontes pelo idioma do livro. Se o EPUB declara seu idioma, ele é usado automaticamente; se estiver errado ou ausente, mantenha o livro pressionado em Livros e escolha "Idioma do conteúdo" para defini-lo manualmente. O padrão global fica em **Configurações → Geral → Idioma padrão do conteúdo**.

**Tamanho da fonte**: 8–128, padrão 22. Em celulares, 18–24 costuma ser confortável; tablets e computadores podem usar valores maiores. **Espessura da fonte**: 100–900, padrão 400 (normal); vá para 500–600 se a tela parecer desbotada ou a fonte for fina demais.

## Altura da linha, parágrafos e margens

- **Altura da linha**: 1–3×, padrão 1,65. No texto vertical, é o espaçamento entre colunas; com furigana, uma altura de linha muito pequena aperta as leituras, por isso sugerimos não ficar abaixo de 1,6.
- **Espaçamento entre parágrafos**: espaço extra entre parágrafos, 0–3em, padrão 0.
- **Recuo de parágrafo**: quantos caracteres recuar em cada parágrafo, padrão 0 (usa o recuo do próprio livro).
- **Justificação do texto**: alinha cada linha às duas bordas (superior e inferior no texto vertical).
- **Margem superior / inferior / esquerda / direita**: em porcentagem da tela, padrão 2% à esquerda e à direita e 0 em cima e embaixo. Diminua para caber mais texto no celular, aumente para ter mais espaço em branco no tablet.
- **Páginas lado a lado** (em **Layout → Mais usados**): somente no modo paginado, com "Única", "Duas páginas" e "Automático"; o padrão "Automático" dispõe duas páginas lado a lado em dobráveis abertos e em janelas largas na horizontal.

## Furigana (leituras em ruby)

A forma como as pequenas leituras acima dos kanji nos livros japoneses são exibidas é definida em **Configurações do leitor → Tema e fonte → Exibição do furigana** (também em **Configurações → Leitura → Modo e orientação**), com quatro opções:

- **Desligado** (padrão): nada é ocultado, o furigana é exibido normalmente;
- **Alternar**: o furigana fica oculto por padrão, mas mantém seu espaço (o espaçamento entre linhas não pula); tocar numa palavra revela apenas a leitura dessa palavra, e esse toque não aciona uma consulta — ótimo para tentar adivinhar a leitura primeiro e conferir depois;
- **Oculto**: o furigana não é exibido de forma alguma;
- **Esmaecido**: exibido normalmente, mas apagado para não competir com o texto; funciona nos temas claro e escuro.

Também há um atalho "Alternar furigana" (por padrão associado ao clique do direcional analógico direito, R3, no gamepad; não há tecla de teclado padrão, mas você pode associar uma — veja [Atalhos e gamepad](/faq/shortcuts-gamepad.pt-BR)): em "Alternar", ele revela / oculta de novo todas as leituras da página de uma vez; em "Esmaecido", restaura temporariamente o brilho total; em "Desligado" e "Oculto", não tem efeito. As consultas não dependem do furigana — mesmo com as leituras ocultas, tocar numa palavra ainda mostra a leitura dela.

## Temas, estilos do livro e ilustrações

- **Papel de leitura**: a página **Tema e fonte** (ou **Configurações → Aparência**) tem duas linhas, "Papel de leitura claro" e "Papel de leitura escuro", ambas em "Seguir tema" por padrão, que usa as cores do tema claro ou escuro atual do app. Você também pode escolher manualmente — Cru, Azul água ou Eye Care no modo claro; Cinza, Escuro ou Preto no modo escuro (o Preto economiza mais bateria em telas OLED). Quando o app alterna entre claro e escuro, o leitor muda para o papel correspondente.
- **Priorizar estilos do livro**: ativado por padrão, respeita o CSS do próprio EPUB (estilos de títulos, layouts especiais). Quando os estilos do livro brigam com suas configurações (por exemplo, um tamanho de fonte fixo no livro), desative para que as suas prevaleçam. Ainda não ficou bom? Mantenha o livro pressionado em Livros e escolha "Editar CSS do Livro" para editar diretamente a folha de estilos desse livro; se quebrar algo, "Redefinir Tudo" restaura.
- **Desfocar imagens (proteção contra spoiler)**: as ilustrações aparecem desfocadas até você tocar para revelá-las, para que páginas coloridas não estraguem nada enquanto você vira as páginas.
- **Mesclar páginas de ilustração no texto**: ativado por padrão; capítulos separados contendo apenas uma imagem são mesclados ao texto vizinho e exibidos de forma contínua, em vez de ocuparem uma página sozinhos.

## Situações comuns

- **Mudei a fonte, mas nada aconteceu**: primeiro verifique se "Priorizar estilos do livro" está ativado e se o CSS do livro fixa uma fonte; depois confira se a fonte está marcada como "Fonte do texto do romance" na biblioteca de fontes e se está perto do topo.
- **Os dígitos no texto vertical ficam deitados e estranhos**: defina "Orientação do texto" como "Vertical".
- **O furigana se sobrepõe à linha anterior**: aumente a altura da linha.
- **Os kanji do texto japonês parecem glifos de chinês simplificado**: o idioma do conteúdo do livro foi detectado errado; mantenha o livro pressionado, escolha "Idioma do conteúdo" e defina como japonês.

Para o restante do leitor (toque para consultar, criação de cartões, progresso), veja [Como leio light novels em EPUB no Fushi?](/faq/epub-reader.pt-BR); ainda não tem o Fushi? Vá para a [página de download](/pt-br/download).
