---
title: "Dá para aprender japonês com o YouTube no Fushi? Posso consultar palavras em vídeos online?"
description: "Sim. Cole um link do YouTube em «Importar vídeo» no Fushi e ele toca no player integrado, em até 4K; as legendas em japonês do próprio vídeo (inclusive as geradas automaticamente) podem ser tocadas para consultar palavras e transformadas em cartões (revisão do Fushi por padrão, ou Anki) com o áudio original e o clipe da fala. Netflix, Bilibili e outros vídeos da web tocam por padrão no player do próprio Fushi e podem gerar legendas; as reprises de transmissões ao vivo do YouTube podem exibir o replay do chat."
category: "Vídeo"
order: 89
date: 2026-11-30
lang: pt-BR
---

O YouTube é um tesouro para aprender japonês: vlogs do dia a dia de YouTubers japoneses, comentários de gameplay, notícias, entrevistas, canais que ensinam japonês — uma variedade muito maior do que a de animes, e muitos vídeos têm legendas em japonês, enviadas pelo criador ou geradas automaticamente pelo YouTube. O Fushi toca vídeos do YouTube diretamente e transforma essas legendas em legendas nas quais você pode tocar para consultar palavras e criar cartões.

Primeiro, os limites: o Fushi **não é um cliente do YouTube** — não há busca, inscrições, recomendações, comentários nem login dentro do app. Você encontra o vídeo no YouTube e o **importa link por link**. Depois de importado, ele funciona de forma muito parecida com um vídeo local.

## Importar um vídeo do YouTube no Fushi

1. Encontre o vídeo no YouTube (web ou app de celular) e copie o link. `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` e `m.youtube.com/…` são todos reconhecidos.
2. Na biblioteca de vídeos do Fushi, toque em **Importar vídeo**, cole o link em **URL do stream de vídeo** e toque em **Importar**.
3. No desktop, você também pode **arrastar** o link da barra de endereços do navegador direto para a janela da biblioteca de vídeos do Fushi; a importação abre e termina automaticamente.
4. O vídeo é adicionado à biblioteca como uma entrada de streaming: o Fushi busca uma vez o título real e a miniatura para a capa. Não importa como o link foi escrito, o mesmo vídeo é reconhecido como uma única entrada, então não há duplicatas. Ao abri-lo depois pela biblioteca, a reprodução continua de onde você parou.

O Fushi resolve o stream do vídeo de novo toda vez que você o abre, então é preciso uma rede que acesse o YouTube normalmente; vídeos que foram excluídos, tornados privados ou bloqueados na sua região não abrem.

## Qualidade

O Fushi reproduz os streams de vídeo e áudio separados do YouTube, **em até 4K**. A qualidade padrão é definida em **Configurações → Vídeo → Reprodução → «Qualidade do YouTube»**: «Automático» prioriza a fluidez (até 1080p); escolha 2160p para 4K. Durante a reprodução, você também pode trocar temporariamente no menu de qualidade do player. Os poucos vídeos sem streams separados só tocam em 360p — é uma limitação do lado do YouTube.

## Legendas: escolha a faixa em japonês e toque nas palavras

Depois de abrir o vídeo, vá ao menu de **legendas** do player; cada faixa de legenda que o vídeo tem no YouTube ganha uma linha própria:

- **Legendas manuais** (enviadas pelo criador) vêm primeiro e mostram só o nome do idioma;
- **Legendas geradas automaticamente** levam a marca «(gerada automaticamente)» depois do nome do idioma — o YouTube as criou com reconhecimento de fala;
- **Legendas traduzidas** levam a marca «(traduzida)» depois do nome do idioma — é a tradução automática do YouTube.

Quando o vídeo abre, o Fushi anexa automaticamente primeiro a faixa mais adequada (as legendas manuais têm prioridade sobre as geradas automaticamente); se não for o idioma que você quer, troque no menu.

Escolha uma faixa em japonês e a legenda aparece na imagem: **toque nas palavras para consultá-las, toque no sinal de mais para criar um cartão**, exatamente como nos animes. Uma faixa só é baixada quando você a escolhe, então abrir um vídeo não puxa todos os idiomas de uma vez. Se uma faixa disser que não tem texto, tente outra.

Algumas dicas:

- **Prefira legendas manuais em japonês** — são as mais precisas. Muitos YouTubers japoneses legendam os próprios vídeos, principalmente os canais de ensino;
- **As legendas geradas automaticamente** são utilizáveis, mas têm caracteres errados e as quebras de linha nem sempre estão certas — servem se você só quer consultar algumas palavras; confira com o áudio antes de criar o cartão e corrija os erros no editor de cartões;
- As legendas traduzidas servem só para uma olhada rápida de referência — não aprenda com elas;
- Se um vídeo não tem nenhuma legenda em japonês, você ainda pode anexar um arquivo de legenda seu com **Importar arquivo de legenda…** no menu de legendas.

Ao criar um cartão, o áudio da frase e a imagem animada / clipe do cartão são cortados diretamente dos streams reais de vídeo e áudio do YouTube, usando o tempo da fala — não é gravação de tela —, então som e imagem ficam na qualidade original. Mais sobre criação de cartões: [como criar seu primeiro cartão](/faq/first-card.pt-BR); sobre o pop-up de consulta: [como usar o pop-up de consulta](/faq/lookup-popup.pt-BR).

## Sem legendas em japonês? Gere-as

Desde a 3.4.0, streams online como o YouTube também podem **Gerar legendas** na **Bancada de legendas**: o Fushi baixa o áudio do episódio para o seu dispositivo, transcreve com o modelo de fala que roda no próprio aparelho e apaga o áudio temporário assim que a legenda é salva; veja [sem legendas em japonês — e agora?](/faq/asr-subtitles.pt-BR). **Alinhar às legendas embutidas**, na bancada, precisa extrair uma faixa de referência de um arquivo de vídeo local, então não funciona no YouTube; sempre que uma ferramenta não consegue obter o áudio ou o arquivo de que precisa, a bancada explica o motivo logo abaixo dela.

Para **reprises de transmissões ao vivo** que têm replay do chat, o player pode abrir um painel de **Replay do chat** cujas mensagens acompanham a posição da reprodução, com «Voltar ao agora» para retornar ao presente; em **Configurações → Vídeo** você pode escolher abrir o painel do chat automaticamente quando a reprise tiver chat e se os nomes dos usuários aparecem.

Todo o resto do player — pular de fala em fala, repetir a fala atual, pausa automática, a lista de legendas, velocidade — funciona como de costume; veja [controles eficientes para aprender com vídeo](/faq/video-shortcuts.pt-BR).

## E o Netflix, o Bilibili e outros sites de vídeo

Sites de vídeo que não são o YouTube (Netflix, Bilibili, niconico, Prime Video, TVer e assim por diante) entregam uma página com player web, e não um arquivo de vídeo. Desde a 3.4.0, esses vídeos da web **tocam por padrão no player do próprio Fushi**: abra o site no **Navegador** do Fushi (a aba «Navegador», nas cinco plataformas) e a página do vídeo é entregue ao player do Fushi, com as legendas do Fushi, consultas e progresso de visualização, e o Fushi controla a tela cheia e a rotação; se você não quiser isso para algum site, escolha «Parar de reproduzir os vídeos deste site no Fushi» no menu do site. No Windows, colar esse endereço em «Importar vídeo» também o abre no player web integrado (em outras plataformas, abra-o pelo Navegador). Os vídeos da web também podem gerar legendas na bancada de legendas, e a fila de criação de cartões mostra por que um cartão falhou e permite tentar de novo individualmente.

Você ainda pode usar a **extensão de navegador do Fushi**: reproduza o vídeo normalmente no navegador do computador, e a extensão sobrepõe as legendas ao vídeo para que você toque em uma palavra ou passe o mouse com Shift para consultá-la, com uma barra lateral de legendas do episódio inteiro, enquanto a criação de cartões fica por conta do app Fushi para desktop. Dá para assistir ao YouTube no navegador assim também, o que serve para vídeos que você prefere ver na web em vez de importar. Veja [consultar palavras com a extensão do navegador](/faq/browser-lookup.pt-BR).

Para sites em que você consegue obter diretamente o endereço do arquivo de vídeo (links diretos mp4, HLS / m3u8), cole-o em **URL do stream de vídeo** como se fosse um link do YouTube, preenchendo Referer / User-Agent em «Avançado (cabeçalhos anti-hotlink)» se necessário.

## Situações comuns

- **Fica carregando ou dá erro depois de importar**: primeiro confira em um navegador se o vídeo em si ainda toca (não excluído, não privado, sem restrição de região ou de idade) e depois se a rede atual abre o YouTube normalmente;
- **O menu de legendas não tem nenhuma faixa do YouTube**: o vídeo simplesmente não tem legendas no YouTube (nem mesmo geradas automaticamente); a única opção é importar um arquivo de legenda manualmente;
- **Reprodução travando**: em **Configurações → Vídeo → Reprodução → «Qualidade do YouTube»**, volte de 2160p para «Automático», ou baixe um nível temporariamente no menu de qualidade do player — o 4K exige muito da rede e da decodificação;
- **A biblioteca mostra uma capa provisória**: o download da miniatura falhou na importação (ele tenta mais uma vez e depois recorre a uma capa provisória); a reprodução não é afetada.

## Dicas para aprender japonês com o YouTube

- **Comece pelo conteúdo de que você já gosta**: gameplay, culinária, vlogs de viagem, canais de dubladores ou VTubers de que você gosta — conseguir continuar assistindo importa mais do que tudo;
- **Comece por vídeos com legendas manuais em japonês** e passe para vídeos só com legendas automáticas quando sua compreensão auditiva melhorar;
- Para quem fala rápido, pressione **[** para reduzir um nível de velocidade e combine com **Ctrl+Shift+P**, «Pausar após cada fala», para ouvir fala por fala;
- Criar alguns dos cartões mais úteis por vídeo é suficiente — não faça um cartão para cada palavra nova.

Se você ainda não tem o Fushi, baixe-o na [página de download](/pt-br/download); para saber mais sobre aprendizado por imersão, veja [imersão](/pt-br/immersion).
