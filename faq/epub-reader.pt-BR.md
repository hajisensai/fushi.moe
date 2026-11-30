---
title: "Como ler light novels em EPUB no Fushi, consultar palavras com um toque e criar cartões?"
description: "Importe uma light novel em EPUB para Livros e ela abre em um leitor de texto vertical: toque em qualquer palavra para ver o dicionário, toque no sinal de mais para transformá-la em cartão com a frase e a capa do livro (e o áudio da narração, no caso de audiolivros). Por padrão o cartão vai para a revisão do Fushi, ou para o Anki, se você preferir. Modos paginado, rolagem e visual novel; progresso e velocidade de leitura são registrados automaticamente."
category: "Livros"
order: 61
date: 2026-11-30
lang: pt-BR
---

O chato de ler light novels em japonês não é a quantidade de palavras desconhecidas, e sim que **cada consulta tira você do livro**: abrir um aplicativo de dicionário, digitar o kana, voltar e achar o lugar onde parou. O leitor do Fushi reduz isso a um toque: o popup do dicionário flutua sobre o texto, você o fecha e continua lendo, e uma palavra que vale guardar vai para a revisão do Fushi (ou para o Anki) com mais um toque. Abaixo está o caminho completo: adicionar a Livros → abrir → consultar → criar cartão → acompanhar o progresso. Os exemplos são em japonês, mas livros em outros idiomas funcionam da mesma forma.

## Passo 1: coloque o livro em Livros

Na barra inferior, vá em **Livros → Importar**, toque em **Importar livro**, escolha seu `.epub` em **Escolher arquivo do livro**, preencha o título e importe. Uma pasta inteira de livros pode ser escaneada de uma só vez com **Importar pasta**; no computador você também pode arrastar arquivos direto para a janela. Além de EPUB, é possível importar PDF, texto simples como TXT e arquivos compactados inteiros, e, quando você só tem um trecho de texto, pode usar “Colar texto” e lê-lo diretamente — detalhes em [Quais formatos de livro o Fushi consegue importar?](/faq/book-import.pt-BR).

O Fushi só abre arquivos **sem DRM**. Se um livro comprado em uma loja de e-books tem proteção DRM (criptografado), o leitor não consegue abri-lo, e o Fushi não tem como contornar isso; ao comprar, prefira lojas que vendam EPUB sem DRM.

Ainda não tem livros e quer algumas web novels gratuitas para praticar? Veja [Como ler web novels online com plugins do LNReader?](/faq/novel-online.pt-BR).

## Passo 2: abra o livro e conheça o leitor

Toque em um livro em Livros para abrir o leitor. O padrão é o modo **paginado** com “Seguir o layout do livro” ativado: os EPUB de light novels japonesas normalmente declaram texto vertical da direita para a esquerda, então abrem como um bunkobon de papel; livros que não declaram nada usam a direção de escrita das suas configurações do leitor. Em telas largas e dobráveis abertos, **Páginas lado a lado** permite escolher Única, Duas páginas ou Automático.

Há barras de controle no topo e na base da tela. A “Barra de controle flutuante” vem ativada por padrão: deixe-a em paz por alguns segundos e ela se esconde sozinha; toque em um ponto vazio do texto para trazê-la de volta. Os botões que você mais vai usar:

- **Navegação**: três páginas — **Sumário** (ir para um capítulo), **Favoritos** (frases que você salvou), **Pesquisar** (pesquisar no livro inteiro ou ir direto a uma posição de caractere);
- **Navegar pelas ilustrações**: todas as ilustrações do livro em forma de mural; toque em uma para ir até lá;
- **Estatísticas de leitura**: quanto você leu nesta sessão, neste capítulo e neste livro, e o **Tempo para terminar** na sua velocidade atual;
- **Audiolivro**: abre o painel de reprodução quando o livro tem áudio de narração — veja [Como usar audiolivros?](/faq/audiobook.pt-BR);
- **Configurações do leitor**: tamanho da fonte, altura da linha, texto vertical / horizontal, tema e virada de página ficam aqui e são aplicados na hora — veja [Configurações de tipografia do leitor](/faq/reader-typography.pt-BR).

Há mais de um jeito de virar páginas: deslizar para a esquerda ou para a direita (no computador, arrastar horizontalmente com o mouse também funciona), a roda do mouse, as setas do teclado ou PageUp / PageDown; tocar em um ponto vazio do texto mostra / oculta as barras de controle. No Android você também pode ativar “Virar página com botão de volume” em **Configurações do leitor → Virar páginas e gestos**. Se o texto vertical paginado não combina com você, mude para o modo de rolagem ou de visual novel — as diferenças estão explicadas em [Paginado, rolagem ou visual novel: qual modo de leitura usar?](/faq/reader-modes.pt-BR).

## Passo 3: toque em uma palavra para consultá-la

Este é o coração do leitor. Você precisa de pelo menos um dicionário instalado (para japonês, basta instalar o pacote recomendado — veja [O que é o pacote recomendado?](/faq/pack.pt-BR)).

- **Celular / tablet**: toque em uma palavra. O Fushi pega um trecho de texto começando no caractere em que você tocou e deixa o dicionário encontrar a correspondência mais longa, então você nunca precisa selecionar nada à mão — toque no primeiro caractere de 「食べられなかった」 e o dicionário o resolve para 「食べる」 e explica a conjugação.
- **Computador**: clicar funciona do mesmo jeito; você também pode segurar **Shift** e passar o mouse sobre o texto para abrir o popup diretamente. Se segurar Shift é incômodo, ative “Pesquisar ao passar o cursor” em **Configurações do leitor → Consulta** e basta deixar o mouse sobre um caractere para consultá-lo (somente no desktop).
- **Teclado / controle**: o atalho “Ativar cursor de pesquisa” coloca um cursor no texto; mova-o um caractere por vez com as setas e pressione confirmar para consultar — você consegue terminar um livro inteiro sem tocar no mouse.

Palavras desconhecidas dentro de uma definição? **Continue tocando dentro do popup** e consulte camada por camada; quando terminar, toque fora do popup ou deslize-o para dispensar. Se o popup flutuante cobre o texto ao ler novels, ative “Fixar embaixo em novels” nas configurações de consulta: o popup vira um painel de largura total fixado na parte inferior da tela. Essa opção afeta apenas novels; mangá e jogos têm as suas próprias. Com “Ler palavra automaticamente ao consultar” ativado, cada consulta também reproduz a pronúncia da palavra.

Se o livro tem furigana (leituras em ruby) e você configurou o furigana como “Alternar”, tocar em uma leitura oculta apenas revela a leitura daquela palavra sem acionar uma consulta — útil para tentar adivinhar a leitura primeiro e depois conferir.

## Passo 4: toque no sinal de mais para criar um cartão de uma palavra que vale guardar

Ao lado de cada entrada do popup há um sinal de mais. Toque nele e a palavra vira um cartão. Por padrão o cartão vai para a revisão integrada do Fushi, sem nada mais para instalar — veja [O que é a revisão do Fushi? Dá para revisar sem o Anki?](/faq/srs.pt-BR).

Se você prefere continuar usando o Anki: defina **Configurações → Criação de cartões → Destino da mineração** como **Anki**; se ainda não conectou o Anki, leia primeiro [Como conectar o Anki?](/faq/anki.pt-BR).

Um cartão criado a partir de um livro traz:

- **A frase**: a frase em que você consultou a palavra, com a palavra em negrito;
- **Uma imagem**: a capa do livro, para que, durante as revisões, você reconheça de relance de qual livro ele veio;
- **Áudio da frase**: quando o livro tem um audiolivro e essa frase está alinhada ao áudio, o cartão inclui a narração dessa frase;
- **Áudio da palavra**: adicionado automaticamente quando há uma biblioteca de áudio de pronúncia instalada.

Os cartões na revisão do Fushi usam o tipo de nota integrado “Fushi Card”; os cartões enviados ao Anki usam por padrão o modelo Lapis integrado. Para saber quais palavras vale a pena criar e quantas por dia, veja os conselhos em [Instalei — como crio cartões enquanto assisto a animes?](/faq/first-card.pt-BR).

## Passo 5: progresso, estatísticas e troca de dispositivo

- **A posição de leitura é salva automaticamente**, até o caractere; feche o aplicativo, abra de novo e você volta à mesma frase.
- **Estatísticas de leitura**: o tempo e a velocidade de leitura (caracteres/h) são registrados por livro e por dia; as “Estatísticas de leitura” do leitor mostram este livro, e a página de estatísticas mostra as tendências de longo prazo.
- **Vários dispositivos**: com a [Interconexão do Fushi](/faq/interconnect.pt-BR) ou a sincronização configurada, continue no computador de onde parou no celular.

## Situações comuns

- **Tocar em uma palavra não faz nada / o popup está vazio**: provavelmente ainda não há dicionário instalado, ou o idioma do dicionário não corresponde ao do livro.
- **“Falha ao abrir o livro” logo de cara**: o arquivo pode ter DRM, ou o próprio EPUB está corrompido; se outros leitores também não o abrem, o problema é o arquivo.
- **O livro inteiro é de imagens e nada é tocável**: é um livro escaneado (cada página é uma imagem) sem texto dentro. Pressione e segure o livro em Livros e escolha “Converter para mangá”; depois que o OCR de mangá o reconhecer, o texto fica tocável — veja [Como ler mangá online e usar OCR no texto para criar cartões?](/faq/manga-online.pt-BR).
- **Insatisfeito com a fonte, o tamanho ou o layout vertical / horizontal**: está tudo em **Configurações do leitor** — veja [Configurações de tipografia do leitor](/faq/reader-typography.pt-BR).

O Fushi é gratuito e de código aberto; o leitor funciona no Windows, macOS (Apple Silicon), Android, iOS e Linux. Escolha sua plataforma na [página de download](/pt-br/download).
