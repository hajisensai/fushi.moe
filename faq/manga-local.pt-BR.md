---
title: "Como importo mangás locais (CBZ / ZIP / PDF / pastas de imagens) no Fushi, consulto palavras e crio cartões?"
description: "Na página Importar da biblioteca de mangás, use “Importar mangá” ou “Importar pasta”: há suporte a CBZ / ZIP / PDF / .mokuro / pastas de imagens, e CBR / RAR / CB7 exigem o 7-Zip. Depois da importação, o OCR de mangá no dispositivo lê os balões de fala para você tocar no texto, consultar palavras e criar cartões (por padrão na revisão do Fushi, ou no Anki) com a frase e a imagem da página."
category: "Mangá"
order: 71
date: 2026-11-30
lang: pt-BR
---

O mangá é um dos materiais mais fáceis de manter no estudo de japonês: as imagens ajudam a adivinhar o significado, os diálogos são curtos e coloquiais, e o vocabulário cresce de forma visível em um único volume. O problema é que as páginas de mangá são imagens, então não dá para selecionar o texto. A resposta do Fushi é executar primeiro o **OCR de mangá**: ele reconhece o texto dos balões e coloca uma camada de texto invisível sobre a página; a partir daí você toca nas palavras e cria cartões como em um e-book. Este artigo trata de mangás que você já tem: como importar, reconhecer e criar cartões a partir deles. Para mangás que você acompanha online, veja [Como leio mangá online e uso OCR no texto para criar cartões?](/faq/manga-online.pt-BR).

A importação e a leitura locais funcionam em todas as plataformas, inclusive no iOS (pelas regras da App Store, a versão para iOS só não tem fontes de mangá online).

## Quais formatos de mangá o Fushi aceita?

Um “volume” na biblioteca de mangás pode ser qualquer um dos itens abaixo; o Fushi decide pelo conteúdo do arquivo, não apenas pela extensão:

- **Pasta de imagens**: uma pasta com as páginas de um volume, em JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: imagens de página dentro de um arquivo compactado. `.zip` também é a extensão dos dicionários do Yomitan, por isso o Fushi abre o arquivo para conferir se ele realmente contém imagens de página antes de importá-lo como mangá.
- **CBR / RAR / CB7**: exigem o 7-Zip para serem descompactados. O instalador do Windows já o inclui; no macOS / Linux é preciso instalar `7z` ou `7za` e deixá-lo no PATH. Se não importarem no celular, converta-os para CBZ ou descompacte-os em uma pasta de imagens em um computador antes.
- **PDF**: mangás digitalizados costumam vir em um único PDF; a biblioteca de mangás o renderiza página por página em imagens. Observe que o mesmo PDF importado pela estante vira um livro em PDF no leitor de PDF — para lê-lo como mangá, importe-o pela biblioteca de mangás.
- **EPUB (digitalizado)**: um EPUB que contém apenas imagens de página também pode ser importado como mangá; um EPUB comum, com texto de verdade, vai para a estante — veja [o leitor de e-books](/faq/epub-reader.pt-BR).
- **.mokuro**: o arquivo de resultado de OCR gerado pela ferramenta mokuro. Importe-o junto com as imagens das páginas e o texto já estará lá, sem precisar reconhecer — veja [O que é o mokuro?](/faq/mokuro.pt-BR).

Se você importar um arquivo de mangá pela estante por engano, o Fushi mostra “Isso parece ser mangá”; toque em **Importar como mangá** para mudar para o fluxo de mangá. No Android, também dá para usar “Abrir com” o Fushi ou “Compartilhar” um CBZ / CBR / CB7 com o Fushi a partir de um gerenciador de arquivos ou de outro app para importá-lo diretamente.

## Como importar: um volume, um lote ou uma pasta que o Fushi continua verificando

Vá em **Mangá** na barra inferior → aba **Importar** no topo. Há três botões:

1. **Importar mangá**: abre a caixa de importação, onde você pode “Escolher arquivo de mangá” ou “Escolher pasta de mangá”, ou simplesmente arrastar arquivos para a caixa (desktop). Para um único volume, você pode preencher um título; deixe vazio para usar o nome do arquivo.
2. **Importar pasta**: depois de escolher uma pasta, o Fushi pergunta o que fazer com ela — **Adicionar como fonte da biblioteca** (continuar verificando a pasta em busca de novos mangás, bom para uma pasta à qual você sempre adiciona volumes) ou **Importar apenas uma vez**.
3. **Rede**: adiciona uma biblioteca remota SFTP / FTP / WebDAV como fonte, para mangás guardados em um NAS.

Regra da importação em lote: se a pasta escolhida não tiver imagens de página, mas contiver diretamente vários arquivos de volumes completos (CBZ / ZIP / EPUB / .mokuro etc.), o Fushi avisa que encontrou N arquivos de volume e que importará cada um como um livro próprio, com o nome do arquivo como título, e informa quantos foram importados, ignorados e falharam. Uma pasta que tem tanto imagens de página quanto arquivos de volume é tratada como pasta de imagens.

## Reconhecer durante a importação: o assistente de importação com OCR

No fim da caixa de importação há o botão **Importar mangá com OCR**, que abre o assistente de OCR: escolha uma pasta de imagens, preencha um título se quiser e depois escolha —

- **Executar OCR**: reconhece o volume inteiro primeiro e só então o adiciona à biblioteca, com o progresso exibido como “Página x / y”;
- **Importar sem OCR**: adiciona agora e reconhece depois, no leitor.

O assistente tem um botão **Configurações de OCR** que leva direto às configurações do motor, para que um modelo recém-baixado possa ser selecionado quando você voltar. Se a pasta já tiver um arquivo `.mokuro`, o assistente avisa para usar a importação normal; executar o assistente em um livro que já está na biblioteca se chama “Reconhecer texto do volume”, e, se todas as páginas já tiverem dados de OCR, ele avisa que não é preciso executar de novo (reexecutar sobrescreve os dados).

## Reconhecer o texto e tocar para consultar

O reconhecimento local precisa de um modelo na primeira vez: **Configurações → Mangá → OCR de mangá** (a mesma página de **Configurações → Modelos → OCR**); escolha um “Modelo de OCR local” e toque em **Baixar modelos**; se o download dentro do app não funcionar, use **Importar modelo local** para trazer arquivos que você mesmo baixou (ou um zip que os contenha). A escolha de modelos e motores é explicada em [O OCR de mangá erra o texto — o que posso fazer?](/faq/manga-ocr-tips.pt-BR). O “Motor de OCR padrão” de fábrica é o modelo local — totalmente offline, sem enviar nada; você também pode mudar para “OCR do dispositivo” ou para o Google Lens, que precisa de conexão com a internet e envia as imagens das páginas ao Google (ele pede seu consentimento antes de reconhecer). O reconhecimento de volumes inteiros entra em uma fila em segundo plano; **Tarefas de OCR** na barra superior da estante de mangás mostra o progresso e permite pausar ou retomar.

Há duas formas de iniciar o reconhecimento, em **Configurações do leitor → OCR** → “Acionamento do OCR”:

- **Ao abrir**: abrir um volume inicia o reconhecimento do volume inteiro em segundo plano a partir da página atual, com o progresso no canto superior direito;
- **Manual**: a barra de ferramentas ganha um botão **Reconhecer este volume** para quando você quiser.

Os resultados são gravados de volta nos dados do mangá (no mesmo formato que o mokuro usa), então, da próxima vez que você o abrir, nada precisa ser executado de novo. Depois de reconhecido:

- **toque no texto de um balão** para abrir o dicionário, como em um e-book;
- no desktop, mantenha **Shift** pressionado ao mover o mouse para consultar ao passar o cursor; com “Consultar texto OCR ao passar o mouse” ativado, o Shift não é necessário;
- ative “Mostrar regiões de texto reconhecidas” para ver o contorno de cada caixa de texto, o que ajuda a distinguir “não reconhecido” de “errei o toque”.

## Criar cartões: o que vai no cartão?

Toque no sinal de mais no pop-up de consulta para criar um cartão. Ele usa as mesmas configurações de criação de cartões de todos os outros tipos de mídia: por padrão, os cartões vão para a [revisão do Fushi](/faq/srs.pt-BR); se você preferir continuar usando o Anki, defina **Configurações → Criação de cartões → Destino da mineração** como Anki (se o Anki ainda não estiver conectado, leia [Como conecto o Anki?](/faq/anki.pt-BR)). Para um passo a passo do zero, veja [seu primeiro cartão](/faq/first-card.pt-BR):

- **Frase**: a frase inteira reconstruída a partir da geometria do OCR — o balão em que você tocou, não apenas a palavra isolada;
- **Imagem**: a página em que o texto tocado realmente está. Com duas páginas lado a lado, usa a página em que o texto está, e não simplesmente a primeira das duas;
- palavra, leitura, definições e os demais campos vêm do dicionário, como de costume.

O mangá não tem trilha de voz, então o cartão normalmente fica sem áudio da frase (exceto em volumes transformados em [mangá com voz](/faq/voiced-manga.pt-BR), em que as falas têm vozes); a pronúncia da própria palavra ainda pode ser adicionada como de costume, veja [áudio da palavra](/faq/word-audio.pt-BR).

## Ler com mais conforto: quadro a quadro, zoom nos balões, ampliação, leitura em voz alta

Os volumes reconhecidos ganham estes recursos de leitura no leitor (desde a versão 3.4.0):

- **Ler quadro a quadro**: percorre a página balão por balão, com o restante escurecido (a intensidade do escurecimento é ajustável); junto com a **Faixa de texto das falas**, que mostra as linhas reconhecidas da página como texto, letras pequenas ou manuscritas ficam fáceis de ler e de tocar. Com a **Navegação por quadros com IA** ativada, os quadros detectados recebem foco um a um antes de a página virar.
- **Ampliar os balões no lugar**: fique sobre um balão (no desktop, segure Ctrl ou aguarde, conforme sua escolha) para ampliar só aquele balão, sem dar zoom na página inteira.
- **Ampliação com IA para páginas de baixa resolução**: digitalizações de baixa resolução são ampliadas no seu dispositivo, com um modo leve e rápido e um modo de alta qualidade que exige uma GPU no Windows.
- **Ler em voz alta**: “Ler em voz alta” na barra de ferramentas fala as linhas reconhecidas uma a uma com síntese de voz, com controles de linha anterior / próxima.

## Configurações do leitor e problemas comuns

As configurações do leitor se dividem nas páginas “Modo / Filtros / OCR”. As mais usadas: **Direção de leitura** (escolha “Direita para esquerda” para mangá japonês), **Modo de leitura** (Dupla página / Webtoon / Páginas verticais etc.), **Deslocamento do spread** (se os pares de páginas estiverem errados, mude para “Capa sozinha” ou “Parear a partir da página 1”), **Páginas largas sozinhas**, **Cortar bordas**, **Dividir páginas largas**, além de filtros como brilho, contraste, Inverter cores e Escala de cinza. As configurações podem ser globais ou valer apenas para o título atual.

- **Nenhuma página após a importação**: confira se as imagens estão em um dos formatos listados acima; escolher o nível errado (uma pasta-mãe cheia de subpastas) também causa isso — escolha a pasta do volume específico ou use a importação em lote.
- **CBR / RAR não importa**: instale o 7-Zip no desktop (o Windows já o inclui) e converta para CBZ no celular.
- **Sem imagens de página ao escolher um .mokuro no iOS**: escolher um único arquivo .mokuro no iOS não traz junto as imagens das páginas ao lado dele. Escolha a pasta inteira do volume (o .mokuro mais a pasta com as imagens das páginas) ou empacote o volume em um .zip / .cbz e importe esse arquivo.
- **Tocar não faz nada**: primeiro confirme que a página foi reconhecida (“Mostrar regiões de texto reconhecidas” exibe as caixas). Sem caixas, ela não foi reconhecida ou o motor não está configurado; se aparecer que não há motor de OCR disponível, baixe um modelo ou troque de motor nas configurações de OCR de mangá.

Se você ainda não tem o Fushi, acesse a [página de download](/pt-br/download); para mais formas de aprender, veja [imersão](/pt-br/immersion).
