---
title: "Dá para aprender japonês com músicas no Fushi? Como funcionam a biblioteca de música, a busca de letras e as letras animadas?"
description: "Sim. O módulo Música do Fushi é um player centrado nas letras. Adicione pastas de música locais, conecte um servidor Jellyfin / Emby / OpenSubsonic ou reproduza a biblioteca de outro dispositivo seu pela Interconexão do Fushi. Na página de letras você pode tocar nas palavras para consultá-las, repetir uma linha e criar cartões com aquela linha da música. Músicas sem letra podem receber legendas em japonês por reconhecimento de voz no próprio dispositivo. A versão 3.4 traz 18 estilos de letras animadas em tela cheia, faixas de MV, fila de reprodução, efeitos de áudio (EQ e mais) e importação / exportação de playlists .m3u. Disponível no Windows, macOS, Linux, Android e iOS."
category: "Método de estudo"
order: 405
date: 2026-11-30
lang: pt-BR
---

Sim. As letras de músicas são curtas e repetitivas, e você ouve as mesmas músicas várias vezes, o que ajuda a absorver vocabulário falado e a ter uma noção da língua. O Fushi tem um módulo **Música** na barra inferior. O que o diferencia de um player comum é que ele é **construído em torno das letras**: cada palavra delas pode ser consultada, uma linha consultada pode virar um cartão com o trecho da música anexado (na revisão do Fushi ou no Anki), e o tempo de escuta e os caracteres das letras entram nas suas estatísticas de estudo.

O módulo Música está disponível no Windows, macOS, Linux, Android e iOS. Se ele não aparecer na barra inferior, ative "Música" em **Configurações → Navegação e início → Módulos de funcionalidades**.

## De onde vem a música

- **Arquivos locais**: na página Música, use "Adicionar pasta de músicas" e o Fushi varre a pasta inteira para a biblioteca. Formatos sem perda como FLAC, ALAC e APE funcionam, assim como rips CUE + arquivo único. Arquivos de letras ao lado do áudio e letras embutidas são detectados automaticamente.
- **Servidores de mídia**: em "Fontes de música" na página Música, escolha "Adicionar fonte" → "Servidor Jellyfin / Emby / OpenSubsonic". Desde a 3.4, as bibliotecas de servidor têm álbuns, favoritos, letras do servidor e **downloads offline** (baixe no dispositivo e ouça sem conexão). Para configurar um servidor de anime, veja [como assistir anime do Jellyfin no Fushi](/faq/jellyfin-setup.pt-BR).
- **A biblioteca do seu outro dispositivo**: depois que o celular e o computador forem pareados pela [Interconexão do Fushi](/faq/interconnect.pt-BR), o módulo Música do celular ganha automaticamente uma fonte chamada "Dispositivo Fushi (interconexão)". Ela reproduz diretamente a biblioteca do computador, traz as letras, os MVs e as playlists, e pode baixar faixas para o celular.

## A página de letras: consulta, repetição, criação de cartões

Com algo tocando, toque na barra de reprodução atual para abrir a página do player / letras:

- **Toque em uma palavra** das letras para abrir o mesmo popup de consulta que você usa em livros e animes. Ative "Pausar ao consultar palavras" para parar a música enquanto consulta.
- **Repetir esta linha** quando você não entendeu, e use "Adicionar a próxima linha à repetição" para alongar o trecho repetido.
- **Crie cartões** com o sinal de mais no popup. A frase do cartão é a linha da letra de onde você consultou, o áudio é o trecho dessa linha na música (com uma pequena margem de cada lado) e a imagem é a capa do álbum.
- **Mostrar tradução / Mostrar romanização / Mostrar furigana** só funcionam quando a fonte das letras os inclui. O furigana sempre vem da fonte das letras; o Fushi nunca o gera.
- **Buscar nas letras** encontra uma palavra nas letras da música atual, e tocar em um resultado leva até aquela linha.
- **Fonte das letras**: quando não há letras locais, o Fushi procura uma correspondência exata em "Letras online (LRCLIB)" por título, artista, álbum e duração. Se falhar (uma versão cover, ou um título que na verdade é de vídeo), abra "Escolher fonte das letras" e busque com o título real da música. Se a sincronia estiver fora, ajuste com "Letras antes / Letras depois".

Com "Contar escuta como tempo de estudo" ativado em **Configurações → Geral → Cronômetro de estudo**, o tempo de escuta e os caracteres das letras (cada linha contada uma vez) entram nas suas [estatísticas de estudo](/faq/stats.pt-BR). Com a opção desativada, só contam os trechos em que você consultou uma palavra, criou um cartão ou repetiu uma linha na página de letras.

## Sem letras? Gere no dispositivo

Músicas de anime, drama CDs e ASMR muitas vezes não têm letras em lugar nenhum. Você pode pedir ao Fushi que **transcreva legendas em japonês no dispositivo** a partir de vários lugares: a página de letras (há um botão quando a música não tem letras, e também no menu de fontes), os detalhes da faixa, "Gerar legendas para este álbum" em um álbum, ou "Gerar legendas para esta fonte" em uma fonte de música. O resultado vira a fonte "Legendas geradas (ASR no dispositivo)", e você pode alternar entre ela e as letras online a qualquer momento. Ele usa os mesmos modelos da [geração de legendas de vídeo](/faq/asr-subtitles.pt-BR) e da transcrição de audiolivros, e nada é enviado para a internet. Músicas em servidores Jellyfin / Subsonic também podem ser transcritas.

Se você só tem **letras simples sem marcação de tempo**, use "Sincronizar letras automaticamente com o áudio". O Fushi separa os vocais, os transcreve, marca o tempo das letras simples linha por linha e salva o resultado como um LRC local.

## Letras animadas em tela cheia (novo na 3.4)

Pressione "**Letras animadas**" na barra de ferramentas da página de letras para passar às letras animadas em tela cheia, com **18 estilos**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet e outros. Escolha um no seletor ou ative "Estilo aleatório para cada música". A animação acompanha as batidas, a bateria e os vocais da música. Essa análise roda no seu dispositivo: sem os modelos de análise, usa uma análise leve, e fica mais precisa depois que você baixa os modelos em **Configurações → Música**. A "Intensidade da animação" vai de Calma, passando por Normal, até Caótica, e um "Tema de IA" pode gerar cores para cada música (atribua primeiro um provedor de IA a esse recurso em Configurações → IA).

Duas coisas a saber:

- As letras animadas **exigem letras sincronizadas com o tempo**. Letras simples não as abrem.
- A animação em tela cheia é **só para assistir**, então não dá para consultar palavras ali. Um toque, Esc ou a tecla voltar retorna à página de letras normal, onde você faz as consultas.

## Faixas de MV

Desde a 3.4, arquivos de vídeo dentro das pastas de música entram na biblioteca como **faixas de MV** (marcadas com "MV" nas listas), então mova antes para fora dessas pastas os vídeos que não são videoclipes. Em "Videoclipe" nos detalhes da faixa você pode "Encontrar MV local", "Vincular" um manualmente e "Reproduzir MV". Com "Mostrar o MV atrás das letras" ativado, a página de letras e as letras animadas reproduzem o MV da música sem som ao fundo, alinhado com o áudio da biblioteca.

Na biblioteca de vídeos você também pode usar "Ouvir (somente áudio)" em vídeos locais. Eles tocam como áudio no player de música, em segundo plano, e entram na biblioteca de Música como MVs. Adicione-os a uma playlist para manter uma lista de escuta.

## Fila de reprodução, efeitos de áudio, playlists

- **Fila de reprodução**: abra-a pela barra de reprodução atual ou pela página de letras para reorganizar o que toca em seguida.
- **Efeitos de áudio**: equalizador (EQ), graves / agudos, balanço de canais, largura estéreo, mono e um limitador anticlipping. Com tudo em zero, ou com "Ativar efeitos de áudio" desligado, nenhum filtro é inserido e a reprodução permanece bit-perfect.
- **Playlists**: use "Nova playlist". "Importar arquivo de playlist" aceita .m3u / .m3u8, e "Exportar como .m3u8" leva uma playlist para outros players.

## Não é o mesmo que o "Modo de Letras" dos audiolivros

Os audiolivros na estante têm um modo de leitura chamado "**Modo de Letras**" (modo de leitura próprio desde a 3.4). Ele distribui o texto frase por frase, mantém a frase atual centralizada e rola junto com a narração, e você também pode tocar nas palavras para consultá-las ali. Ele pertence aos [audiolivros](/faq/audiobook.pt-BR) e é separado da página de letras do módulo Música.

## Diferenças entre plataformas

- Reprodução, letras, consulta, criação de cartões, letras animadas, servidores de mídia e compartilhamento por interconexão estão disponíveis nas cinco plataformas.
- Os **plugins de fontes de música online** (fontes de terceiros instaladas a partir de arquivos .fushiplug) não estão disponíveis no iOS. Veja [os limites do iOS](/faq/ios-limits.pt-BR) para entender o motivo.
- Gerar letras exige reconhecimento de voz no dispositivo, e seus botões só aparecem em dispositivos que o suportam.
