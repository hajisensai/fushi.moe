---
title: "Como funciona o popup de consulta do Fushi? Toque para consultar, consulta ao passar o cursor, consultas dentro do popup, criar cartões com o plus"
description: "Toque numa palavra enquanto assiste a animes, lê light novels ou mangás e o popup de consulta abre: vários dicionários na sua ordem, verbos e adjetivos revertidos à forma de dicionário, palavras da definição que podem ser tocadas para uma nova consulta, um alto-falante para o áudio da palavra e um plus que cria um cartão na Revisão do Fushi (ou no Anki). Esta página explica cada botão e configuração."
category: "Consulta e dicionários"
order: 120
date: 2026-11-30
lang: pt-BR
---

Toda consulta no Fushi termina no mesmo lugar: o **popup de consulta**. O leitor, as legendas de vídeo, o texto OCR de mangá, a sobreposição de galgame, a página de consulta da tela inicial, a consulta global no desktop e a extensão do navegador abrem o mesmo popup — mesma ordem de dicionários, mesmo layout, mesmo botão plus para criar cartões. Aprenda uma vez e você sabe usar em qualquer lugar.

Se você ainda não instalou dicionários, leia primeiro [Como importo dicionários](/faq/dictionaries.pt-BR) ou instale o [pacote recomendado](/faq/pack.pt-BR); um popup vazio quase sempre significa que nenhum dicionário foi carregado ainda.

## Como acionar uma consulta: toque, passar o cursor, Shift

| Onde | Como |
|---|---|
| Texto do leitor, legendas de vídeo / anime, texto OCR de mangá, sobreposição de diálogos de galgame | **Toque** na palavra |
| Desktop (Windows / macOS / Linux) com “Pesquisar ao passar o cursor” ativado | **Pare** o mouse sobre um caractere — sem precisar clicar |
| Extensão do navegador (qualquer página web) | **Segure Shift** e passe sobre a palavra; veja [Como consulto palavras no navegador](/faq/browser-lookup.pt-BR) |
| Páginas web no módulo “Navegador” integrado do Fushi | **Toque** na palavra |
| A página de consulta da tela inicial | Digite ou cole um texto e toque numa palavra dele |

O que você toca é uma **posição**, não uma palavra: o Fushi pega um trecho de texto a partir do caractere tocado e o entrega ao mecanismo de dicionário para uma busca pela correspondência mais longa — a entrada mais longa que combina aparece primeiro. Toque no 食 de 食べられなかった e você obtém 食べる; toque no べ e a busca começa a partir de べ. Tocar no primeiro caractere da palavra dá os melhores resultados.

As configurações de acionamento ficam em **Configurações → Consulta → Gatilho da consulta**:

- **Pesquisar ao passar o cursor**: consulta automaticamente quando o mouse para sobre um caractere; sem clicar nem segurar Shift. Abre no máximo uma camada de popup. Somente no desktop. Desativado por padrão.
- **Retomar ao sair da consulta**: depois de uma consulta por cursor num vídeo, ao afastar o ponteiro da legenda o popup fecha e a reprodução continua. Ativado por padrão; vale apenas para consultas iniciadas pelo cursor.
- **Escanear texto não japonês**: quando desativado, a seleção para nos caracteres não japoneses em vez de engolir letras latinas ou dígitos vizinhos. Ativado por padrão. Mantenha ativado se você estuda outro idioma além do japonês.
- **Máximo de palavras-chave nos resultados do dicionário**: quantas palavras-chave uma consulta lista. Menos deixa o popup mais curto; mais mostra mais candidatos do tipo “também pode ser esta palavra”.

Além disso, “Pausar ao Consultar” em **Configurações → Consulta → Pronúncia e feedback** (ativado por padrão) pausa o vídeo / audiolivro enquanto você consulta e continua quando você fecha o popup.

## O que há no popup: vários dicionários, notas de flexão, tom, frequência

Uma entrada se lê mais ou menos de cima para baixo:

1. **Palavra-chave e leitura**, com um **alto-falante** (reproduzir o áudio da palavra) e um **plus** (criar um cartão) ao lado.
2. **Etiquetas de desflexão**: você tocou em 食べられなかった, a entrada é 食べる, e pequenas etiquetas no meio mostram por quais transformações passou (potencial, negativa, passado…). As etiquetas que têm explicação mostram uma prévia ao passar o cursor e fixam uma breve nota gramatical ao clicar.
3. **Acento tonal (pitch accent)**: somente com um dicionário de pitch instalado — linhas de alto/baixo desenhadas sobre a leitura, seguidas de números como `[0]` ou `[2]`; veja [Como mostro o pitch accent do japonês](/faq/pitch-accent.pt-BR).
4. **Frequência**: somente com um dicionário de frequência instalado — a posição da palavra em cada lista de frequência; veja [O que é um dicionário de frequência](/faq/frequency.pt-BR).
5. **Definições** de cada dicionário de termos, um dicionário após o outro, na ordem definida no gerenciamento de dicionários.

Com muitos dicionários o popup fica longo. Algumas opções em **Configurações → Consulta → Conteúdo da entrada** foram feitas justamente para isso:

- **Recolher dicionários** (ativado por padrão): todo dicionário começa recolhido; toque no título para expandir. Combinado com “Expandir linhas automaticamente”, você pode manter expandidas a primeira ou as duas primeiras linhas e recolher o resto.
- **Máximo de colunas de dicionário (preenchimento automático)**: distribui as caixas de dicionário em várias colunas em telas largas; telas estreitas usam menos colunas automaticamente.
- **Glossários compactos**: mostra os itens do glossário em linha, separados por “ | ”, em vez de um por linha.
- **Mostrar tags de expressão**: mostra tags de classe gramatical / uso nas palavras-chave.

A ordem dos dicionários, o ocultar e o recolher por dicionário ficam em **Configurações → Consulta → Dicionários**; fontes e cores ficam em “Estilo do dicionário”, onde cada dicionário pode ter seu próprio estilo.

### Desflexão: por que uma palavra flexionada ainda encontra a forma de dicionário

Verbos e adjetivos japoneses flexionam muito e os dicionários listam apenas a forma base. O mecanismo de dicionário do Fushi traz **regras de desflexão**: ele percorre o texto tocado para trás, passo a passo (なかった → ない → radical antes da negação → forma base), consulta cada candidato, coloca os acertos no resultado e mostra o caminho nas etiquetas descritas acima.

E não é só japonês. O Fushi tem regras de desflexão para mais de uma dúzia de idiomas, incluindo japonês, inglês, alemão, francês, espanhol, coreano, árabe e latim; o inglês também trata formas irregulares e phrasal verbs (gave up → give up). Idiomas sem regras ainda podem ser consultados — você só precisa acertar a forma base. Quais idiomas você pode consultar depende dos dicionários que importar; veja [É só para japonês?](/faq/languages.pt-BR).

## Tocar em palavras dentro do popup: consulta recursiva (aninhada)

Uma definição contém outra palavra que você não conhece? **Toque nela ali mesmo, no popup.** O Fushi empilha um novo popup sobre o atual e consulta a nova palavra; você pode continuar tocando dentro dele e ir descendo camada por camada. Os usuários do Yomitan chamam isso de consulta recursiva.

- Enquanto um popup filho está aberto, tocar em qualquer lugar do popup pai (inclusive no texto da definição) primeiro **fecha os popups acima dele** e leva você de volta àquela camada; só depois disso tocar numa palavra do pai faz uma nova consulta. Um toque acidental numa camada inferior nunca descarta a camada que você está lendo.
- Os links de referência cruzada que dicionários MDX colocam nas definições (“→ ver …”) também refazem a consulta dentro do popup, em vez de tirá-lo do lugar.
- Em telas de consulta independentes, como a página de consulta da tela inicial ou a consulta da área de transferência, a barra superior do popup também tem os botões “Voltar” e “Avançar” para se mover entre as palavras consultadas.
- A consulta global no desktop (o cartão de consulta fora do Fushi) também suporta aninhamento; veja [Posso consultar palavras em qualquer app do meu computador?](/faq/global-lookup.pt-BR)

A única exceção é “Pesquisar ao passar o cursor”: passar o cursor abre no máximo uma camada de popup; caso contrário, varrer o mouse sobre uma definição dispararia uma cadeia de popups. Para continuar descendo, toque.

## Criar cartões com o plus: um toque, um cartão

O **plus** ao lado de uma entrada é o botão de criação de cartões. Por padrão, os cartões vão para a [Revisão do Fushi](/faq/srs.pt-BR) integrada, sem precisar do Anki; se você prefere continuar usando o Anki, defina **Destino da mineração** como **Anki** em **Configurações → Criação de cartões** e conecte-o (veja [Como conecto o Anki?](/faq/anki.pt-BR)) — a barra superior do popup de consulta também permite alterná-lo temporariamente. Um cartão leva automaticamente a palavra-chave, a leitura, a definição, o áudio da palavra, o pitch accent e a frequência, além da **frase** em que você estava, uma captura de tela ou clipe de vídeo e o áudio original — qual vai em qual campo é decidido por **Configurações → Criação de cartões → Mapeamento de campos**. O tipo de nota padrão “Fushi card” da Revisão do Fushi e o baralho Lapis que o Fushi cria para o Anki não precisam de configuração.

Alguns detalhes fáceis de passar despercebidos:

- **Usar a definição de um dicionário específico como definição principal**: mantenha pressionado o título desse dicionário; ele fica em negrito na cor de destaque para mostrar que está selecionado. Crie o cartão agora e o campo da definição principal usará esse dicionário em vez do primeiro.
- **A palavra já foi criada**: o plus vira um ✓. Tocar nele oferece uma escolha: qual cartão existente sobrescrever, ver / abrir na Revisão do Fushi (abrir no Anki se você usa o Anki), adicionar um novo cartão duplicado ou cancelar.
- **Frase errada / quer mais uma**: “**Mineração avançada**” no popup abre um painel de criação onde você pode usar “Adicionar anterior”, “Adicionar seguinte” ou “Editar frase” — e ouvir uma prévia do áudio quando houver — e então tocar em “Confirmar”. Você também pode usar “Adicionar esta frase ao cartão” para várias frases e transformá-las em um único cartão.
- **Usando o Anki e ele não está aberto**: o cartão não se perde; ele espera na fila pendente e é enviado na próxima vez que o Anki estiver acessível.

O passo a passo completo do primeiro cartão está em [Como faço meu primeiro cartão?](/faq/first-card.pt-BR); a revisão é abordada em [Posso revisar sem o Anki?](/faq/srs.pt-BR); se você usa o Anki, as configurações recomendadas estão em [O que devo configurar no Anki depois de conectar?](/faq/anki-basics.pt-BR).

## Teclado, mouse e gamepad

- A **roda do mouse** rola o popup; **Alt + roda** pula para a entrada anterior / seguinte. A velocidade de rolagem é “Velocidade de rolagem do popup” em Configurações → Consulta.
- O grupo de atalhos “Popup do dicionário” (funciona enquanto o ponteiro está sobre um popup de dicionário) contém “Reproduzir áudio da palavra”, “Criar cartão (minerar)”, “Entrada anterior” e “Próxima entrada”; reatribua-os em **Configurações → Geral → Teclado e gamepad → Atalhos**.
- No gamepad, o D-pad para cima/baixo alterna entre as entradas por padrão.
- No celular você pode deslizar o popup para fechá-lo; se o deslize fecha, a sensibilidade do deslize e a “Animação de fechamento do popup” ficam em Configurações → Consulta → Janela de popup.

## Popup grande demais, pequeno demais ou cobrindo o texto

**Configurações → Consulta → Janela de popup**:

- **Largura máxima do popup / Altura máxima do pop-up**: tamanho do popup; no desktop, arrastar o canto inferior direito do popup também altera esses valores. Novels, mangás e vídeos os compartilham.
- **Popup fixo na parte inferior**: em vez de seguir a palavra, fixa o popup como um painel de largura total na parte inferior da tela. Pode ser ativado por contexto (Fixar embaixo em novels / Fixar embaixo em mangás / Fixar embaixo em vídeos / Fixar embaixo em jogos) — ótimo para ler novels no celular na vertical.
- **Rolagem instantânea do pop-up**: para telas e-ink; o popup salta uma distância fixa, sem animação de rolagem.
- Em novels verticais, o popup é posicionado à esquerda ou à direita da coluna atual para não cobrir a coluna que você está lendo.

## Problemas comuns

- **Tocar não faz nada / o popup está vazio**: confirme que há dicionários importados e não ocultos; digite uma palavra comum na página de consulta da tela inicial — se ela não achar nada, o problema é de dicionário.
- **O resultado é sempre um único caractere**: você provavelmente tocou no meio ou no fim da palavra — toque no primeiro caractere; ou falta um dicionário para esse tipo de palavra.
- **O texto do popup está pequeno demais**: a barra superior do popup tem botões para aumentar / diminuir o texto do dicionário, e as Configurações têm “Tamanho da fonte do dicionário”.
- **Vários dicionários repetem o mesmo conteúdo**: mova os que você raramente lê mais para baixo e recolha-os; veja [Como importo dicionários](/faq/dictionaries.pt-BR).
