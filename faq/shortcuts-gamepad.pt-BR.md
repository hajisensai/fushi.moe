---
title: "O Fushi tem atalhos de teclado e suporte a controle? Como remapear teclas e consultar palavras com um controle?"
description: "Sim. O leitor, o mangá, o vídeo, a tela inicial e o popup do dicionário têm atalhos padrão de teclado e de controle, e todos podem ser remapeados, localizados por tecla e ter conflitos resolvidos em Configurações → Geral → Teclado e gamepad → Atalhos. Segure L1 no controle para ativar o \"Modo de consulta com controle\", mover um cursor de consulta e criar um cartão com X; ative a navegação por foco com teclado e controle e você dispensa mouse e tela sensível ao toque — assista a animes e leia light novels do sofá. Inclui tabelas de teclas padrão e diferenças entre plataformas."
category: "Instalação e configuração"
order: 57.9
date: 2026-11-30
lang: pt-BR
---

Sim. Os atalhos do Fushi formam um registro único: teclado, controle, botões do mouse e a roda do mouse podem ser associados à mesma ação, e quase todas as ações podem ser remapeadas. Usos típicos: virar páginas e consultar palavras com o teclado na mesa, ou ligar o computador à TV e assistir a animes e ler do sofá com um controle.

## Onde alterar os atalhos

**Configurações → Geral → Teclado e gamepad → Atalhos**.

A página é agrupada por escopo: **Global**, **Voltar / Sair**, **Global (externo ao app)**, **Início**, **Leitor**, **Audiolivro**, **Mangá**, **Vídeo**, o navegador integrado, **Música**, **Player de música**, **Revisão SRS**, **Navegação por foco**, **Modo de consulta com controle**, **Popup do dicionário**. Cada ação mostra seus atalhos atuais de teclado, controle e mouse; toque em um para gravar um novo atalho (Esc cancela).

Alguns recursos úteis:

- **Busca**: a caixa de busca no topo procura por nomes de ações ou por teclas.
- **Buscar pressionando uma tecla**: pressione uma tecla ou um botão do controle e a página lista as ações associadas a ele — a primeira coisa a tentar quando uma tecla parece não fazer nada.
- **Conflitos**: se a nova tecla já estiver em uso, o app informa qual ação a utiliza e você pode **Substituir** (move a tecla para a ação atual), **Trocar** ou **Manter ambos** (quando os dois estão ativos, a ordem dos escopos decide qual dispara).
- **Layout do controle**: além da lista, você pode alternar para um diagrama do controle que mostra a função de cada botão; "Estilo dos botões do controle" escolhe os rótulos de botões do Xbox, PlayStation ou Nintendo Switch.
- **Restaurar padrões**: por grupo, ou "Restaurar todos os padrões". As ações que você alterou aparecem marcadas como personalizadas.

No **macOS**, Ctrl nos atalhos padrão vira Cmd automaticamente, e algumas teclas que o sistema captura são trocadas por equivalentes livres: reproduzir / pausar o audiolivro é Option+Espaço, e a tela cheia da janela é Ctrl+Cmd+F.

## Atalhos padrão mais comuns (desktop)

### Leitor (EPUB / light novels)

| Ação | Teclado | Controle |
|---|---|---|
| Próxima página | PageDown / → / ↓ / Espaço | RB, direcional para a direita |
| Página anterior | PageUp / ← / ↑ / Shift+Espaço | LB, direcional para a esquerda |
| Mostrar / ocultar controles | M | Y |
| Entrar no cursor de consulta / consultar | Enter | Use o modo de consulta com controle (abaixo) |
| Criar um cartão a partir do popup | Ctrl+Enter | — |
| Abrir o menu de configurações | T | — |
| Abrir a navegação (sumário) | Ctrl+F | — |
| Abrir a galeria de ilustrações | G | — |
| Abrir as estatísticas de leitura | I | — |
| Abrir o painel do audiolivro | B | — |
| Pausar / retomar o cronômetro de leitura | P | — |
| Alternar furigana | — | R3 (clique no analógico direito) |

Em livros verticais da direita para a esquerda (o padrão japonês), ← avança a página e → volta, de acordo com a direção em que o livro vira.

O cursor de consulta é para quem usa teclado sem mouse: pressione Enter para exibir o cursor, mova-o até a palavra com as setas e confirme para consultar — sem precisar tocar. Enquanto o cursor está no popup do dicionário, `]` / `[` pulam para o dicionário seguinte / anterior e `.` / `,` para a entrada seguinte / anterior.

### Modo de consulta com controle (leitor, mangá, vídeo, letras e mais)

A consulta com controle funciona do mesmo jeito em todo lugar por meio do "Modo de consulta com controle": por padrão você **segura L1** para entrar nele (ou muda para "Select alterna" ou "Desligado" em **Configurações → Geral → Teclado e gamepad**). Teclas padrão dentro do modo:

| Ação | Controle |
|---|---|
| Mover o cursor uma palavra para a esquerda / direita (consulta assim que para) | Direcional ← / → |
| Linha anterior / seguinte (linha de legenda, de texto, de letra, bloco de OCR) | Direcional ↑ / ↓ |
| Alternar entre mover por palavra e por caractere | L3 |
| Diminuir / aumentar o fim da seleção em um caractere | Analógico direito ← / → |
| Criar um cartão | X |
| Reproduzir a pronúncia | Y |
| Entrada seguinte / anterior | RT / LT |
| Entrar nos resultados (escolher uma palavra no popup, consulta aninhada) | A |
| Fechar os resultados / sair do modo | B |

Tudo isso pode ser remapeado no grupo "Modo de consulta com controle" da página de atalhos. Com "Segurar L1", um toque rápido em L1 nas páginas que têm algo para consultar só executa a ação normal ao soltar (por exemplo, a virada de página com LB no leitor); se isso incomodar, mude para "Select alterna".

### Audiolivro (ouvir dentro do leitor)

| Ação | Teclado | Controle |
|---|---|---|
| Reproduzir / pausar | Ctrl+Espaço (Option+Espaço no macOS) | L3 (clique no analógico esquerdo) |
| Próxima frase | Ctrl+→ | X |
| Frase anterior | Ctrl+← | B |

Enquanto um audiolivro está ativo, a tecla Espaço sozinha também passa de "virar página" para "reproduzir / pausar", como na maioria dos players. Observe que, nesse caso, o botão B do controle pertence a "frase anterior" em vez de voltar — para sair do livro enquanto ouve, use Esc no teclado ou o botão de voltar na tela.

### Mangá

| Ação | Teclado | Controle |
|---|---|---|
| Página seguinte / anterior | PageDown, →, ↓, Espaço / PageUp, ←, ↑ | RB, direcional para a direita / LB, direcional para a esquerda |
| Alternar a interface do mangá | M | Y |
| Mover a imagem (com zoom) | Ctrl+setas | — |

Esquerda e direita são corrigidas automaticamente conforme a direção de leitura do mangá (da direita para a esquerda por padrão nos mangás japoneses).

### Vídeo

A página de vídeo tem muitos atalhos e segue em grande parte as convenções do asbplayer: Espaço / P reproduzir-pausar, ← / → avançar-retroceder, Ctrl+← / Ctrl+→ legenda anterior / seguinte, R repetir a linha atual, F tela cheia, L lista de legendas, B desfoque da legenda, S captura de tela. No controle: A reproduzir-pausar, X / Y linha anterior / seguinte, LB / RB avançar-retroceder, direcional para cima / baixo volume, RT tela cheia, Start abre a lista de legendas, LT repete a linha atual; para consultas, use o modo de consulta com controle (segure L1). A lista completa está em [Quais são os atalhos do vídeo?](/faq/video-shortcuts.pt-BR)

### Início e global

| Ação | Teclado | Controle |
|---|---|---|
| Voltar / sair um nível | Esc / Alt+← | B |
| Aba Estante / Dicionário / Configurações | Ctrl+1 / Ctrl+2 / Ctrl+3 | — |
| Aba anterior / seguinte | — | LT / RT |
| Focar a busca da tela inicial | Ctrl+K | Y |
| Buscar dentro de uma página da biblioteca | Ctrl+F ou / | — |
| Rolar uma tela para baixo / cima | PageDown / PageUp | RB / LB |
| Rolar uma linha para baixo / cima | ↓ / ↑ | — |
| Ir ao início / ao fim | Home / End | — |
| Alternar tela cheia | F11 (Ctrl+Cmd+F no macOS) | — |

Existe apenas uma ação "Voltar / sair um nível": no leitor e no mangá ela fecha primeiro o popup do dicionário, se houver, e caso contrário sai do livro; no vídeo ela recua passo a passo (lista de legendas, painel lateral, tela cheia e assim por diante primeiro, a página por último). Reatribua-a uma vez e todas as páginas acompanham.

### Popup do dicionário

| Ação | Padrão |
|---|---|
| Entrada seguinte / anterior | Alt+roda para baixo / Alt+roda para cima; controle: direcional para baixo / cima |
| Criar cartão (botão de mais) | Ctrl+Enter; controle: X |
| Reproduzir o áudio da palavra | Controle: Y |

Eles funcionam enquanto o ponteiro está sobre o popup. A roda sozinha é sempre reservada para rolar o conteúdo do popup, por isso os atalhos de roda exigem uma tecla modificadora.

### Consulta fora do app (Windows / macOS / Linux)

Selecione texto em qualquer programa e pressione o "atalho de consulta fora do app" (Ctrl+Alt+D por padrão), e um cartão de consulta aparece ao lado do mouse; "Trazer para frente e abrir a página de consulta" vem com Ctrl+Alt+F e "OCR de tela (em qualquer lugar)" com Ctrl+Alt+O (no macOS, Ctrl vira Cmd novamente). Os gatilhos de mouse deste grupo aceitam apenas os botões laterais. Nos celulares, a consulta é acionada pelo sistema (menu de seleção de texto, compartilhar, bolha flutuante) e não pode ser remapeada. Veja [consulta global](/faq/global-lookup.pt-BR).

## Navegação por foco: sem mouse nenhum

**Configurações → Geral → Teclado e gamepad → Navegação por foco com teclado e controle**, desativada por padrão. Quando ativada:

- As setas ou o analógico do controle movem o foco, e o controle selecionado mostra um anel de foco;
- **Enter ou o botão A do controle confirma** (aciona botões, alterna interruptores); controles deslizantes e controles segmentados são ajustados com as setas;
- A tecla Espaço sozinha nunca ativa um botão — a confirmação sempre passa por Enter / A, para você não acionar nada sem querer enquanto lê;
- Para cima / para baixo dentro de um campo de texto tira você dele;
- Voltar é sempre Esc / Alt+← / botão B do controle.

Com a navegação por foco desativada, ↑ / ↓ continuam rolando a página e PageUp / PageDown continuam rolando uma tela por vez; só não há anel de foco.

## Suporte a controle por plataforma

- **Windows**: os controles são lidos pelo componente GameInput do sistema. Se em Atalhos de teclado aparecer "Componente GameInput não detectado — suporte a controle indisponível", instale o Windows Gaming Services.
- **macOS / iOS**: usa o framework de controles do sistema; pareie por Bluetooth e pronto.
- **Android**: o sistema entrega os botões do controle ao app como eventos de tecla; conecte um controle Bluetooth ou USB e pronto.
- **Linux**: lido a partir dos dispositivos de entrada do sistema.

Em celulares e tablets, os atalhos de teclado da tela inicial vêm desativados por padrão (só restam os do controle), mas os atalhos de teclado no leitor, no mangá e no vídeo, e o de "Voltar / sair um nível", continuam ativos — conecte um teclado Bluetooth para virar páginas e controlar a reprodução.

## Dúvidas comuns

- **Uma tecla não faz nada**: use "Buscar pressionando uma tecla" para ver qual ação é a dona dela. Uma tecla aciona só uma ação em cada página; um escopo anterior vence em silêncio sobre um posterior.
- **Associei Esc a outra ação e agora não consigo sair da página**: as teclas específicas da página têm prioridade sobre "Voltar / sair um nível", e essa substituição não gera aviso de conflito. Desfaça a mudança em Atalhos de teclado ou restaure os padrões.
- **Jogando galgames**: para consultar e criar cartões dentro do jogo, veja [consulta e criação de cartões em galgames](/faq/galgame.pt-BR); para jogar no celular com toque ou controle, veja [streaming de jogos](/faq/game-streaming.pt-BR).
