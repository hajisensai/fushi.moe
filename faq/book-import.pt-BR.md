---
title: "Quais formatos de livro o Fushi pode importar? Como coloco EPUB, PDF e TXT na minha estante?"
description: "Dá para importar EPUB, PDF e texto simples como TXT, HTML e Markdown (convertidos automaticamente para EPUB); também é possível ler texto colado diretamente, importar arquivos 7z / zip / rar inteiros (inclusive criptografados e em várias partes), criar um audiolivro só com legendas + áudio, escanear pastas inteiras e migrar de um backup do Hoshi Reader. MOBI / AZW3 e e-books com DRM não são compatíveis."
category: "Livros"
order: 65
date: 2026-11-30
lang: pt-BR
---

O primeiro passo para ler light novels no Fushi e consultar palavras com um toque é colocar os livros na sua estante. Este artigo explica **o que você pode importar, o que não pode, quais pontos de entrada usar**, e até onde cada formato leva você depois de importado.

## Formatos compatíveis

| Formato | No que se transforma | Toque para consultar | Observações |
|---|---|---|---|
| **EPUB** | O EPUB como está | Sim | Formato preferido: mantém o layout original, furigana, sumário e ilustrações |
| **PDF** | Um livro em PDF, exibido página por página | Sim, em PDFs com camada de texto | Progresso por número de página, com marcadores; PDFs escaneados não têm texto — veja abaixo |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, além de RST, Org, CSV, TSV, LOG, JSON, XML | Convertido automaticamente em EPUB | Sim | Apenas texto, sem o layout original |
| **Legendas (SRT / VTT / ASS / SSA / LRC) + áudio** | Um audiolivro reconstruído a partir do texto das legendas | Sim | Alternativa para quando você não tem o livro — veja [Como uso audiolivros?](/faq/audiobook.pt-BR) |

**Não compatíveis**: formatos Kindle como MOBI, AZW3 e KFX, FB2, documentos do Word (DOCX) e qualquer arquivo com **DRM** (proteção contra cópia). Formatos Kindle precisam ser convertidos para EPUB com outra ferramenta antes; livros com DRM não podem ser abertos pelo Fushi, e o Fushi não oferece nenhuma forma de remover DRM — ao comprar, prefira lojas que vendam EPUB sem DRM.

Quando o mesmo livro está disponível em vários formatos, **escolha EPUB**: é o único formato que mantém o layout vertical original, o furigana e o sumário e ainda permite mudar livremente o tamanho e a fonte do texto. O PDF serve para livros em que o layout da página é o conteúdo (livros didáticos, livros cheios de gráficos); o TXT serve para arquivos de web novels em texto puro — o mais simples de ler, mas consultas e criação de cartões funcionam do mesmo jeito.

Mangá não passa por aqui: se você escolher um arquivo de mangá, como um arquivo de imagens CBZ / ZIP ou um arquivo `.mokuro`, em "Importar Livro", o Fushi mostra "Isso parece ser mangá" e, depois que você confirma, entrega o arquivo ao importador de mangá.

## Ponto de entrada 1: Importar Livro (um por vez)

Na barra inferior, vá em **Livros → Importar** e toque em **Importar Livro** (com a estante vazia, "Ir para importação" também leva até aqui; a etapa "Importar livros e audiolivros" da introdução é a mesma janela):

1. **Escolher EPUB** (escolha o arquivo do livro): selecione um arquivo EPUB, PDF ou de texto; o título é preenchido com o nome do arquivo;
2. **Título do livro** e **Autor (opcional)** podem ser editados;
3. Para usar outra capa, toque em **Escolher Imagem de Capa**;
4. Se você só quer ler, já pode importar. Para um audiolivro, escolha também **Escolher arquivos de legendas** e **Escolher Arquivos de Áudio**, e o Fushi alinha as legendas com o texto.

Se já houver na estante um livro com o mesmo nome, aparece o aviso "Livro duplicado": "Sim, adicionar sufixo" importa outra cópia com um sufixo numerado, e "Não, cancelar" ignora este livro. (Desde a 3.4.2, se os arquivos do livro que já está na estante sumiram, importar de novo o arquivo original o recompõe no lugar e mantém o progresso de leitura, as estatísticas e as coleções.)

**Arquivos inteiros**: desde a 3.4.0 você pode escolher um arquivo 7z / zip / rar em "Escolher EPUB"; o Fushi o descompacta, importa em lote todos os EPUB / PDF / TXT que houver dentro e termina com um único resumo (quantos foram importados, quantos já estavam na estante, quantos falharam). Arquivos criptografados pedem a senha (você pode marcar "Lembrar senha"), e em arquivos de várias partes você escolhe a primeira parte (`.001`), com as demais na mesma pasta. Um arquivo que contenha apenas imagens de páginas é encaminhado à importação de mangá. zip e 7z são descompactados nas cinco plataformas; rar precisa do 7-Zip (incluído no instalador do Windows; no macOS / Linux, `7z` ou `7za` precisa estar no seu PATH).

No desktop (Windows, macOS, Linux) você também pode **arrastar arquivos direto para a janela da estante**, o que abre a mesma janela de importação com o arquivo já preenchido. Os celulares também têm atalhos:

- **Android**: em um gerenciador de arquivos, navegador, app de mensagens ou qualquer outro app, use "Abrir com" o Fushi ou "Compartilhar" com o Fushi em um EPUB / PDF / TXT (ou um mangá CBZ / CBR / CB7), e ele é importado e aberto na hora;
- **iOS**: coloque os livros no app Arquivos, em No iPhone (ou iPad) › Fushi › Books, e depois toque em "Importar do app Arquivos" de volta no Fushi; veja [Como instalo o Fushi no iOS?](/faq/ios-limits.pt-BR).

## Sem nenhum arquivo: ler texto colado

Quando você só tem um texto (um artigo da web, um log de conversa, uma letra de música), vá em **Livros → Importar → Colar texto**: cole ou digite o texto, dê um título e toque em "Ler". O texto é salvo na sua biblioteca como um livro, com a posição de leitura guardada, e consultas e criação de cartões funcionam como em qualquer outro livro.

## Ponto de entrada 2: Importar pasta (em lote)

Para um diretório inteiro de livros, use **Livros → Importar → Importar pasta**, escolha o diretório e depois uma de duas opções:

- **Adicionar como fonte da biblioteca**: o Fushi memoriza o diretório e continua escaneando-o, então os livros novos que você colocar nele são adicionados automaticamente;
- **Importar apenas uma vez**: escaneia e importa, sem guardar o local escaneado.

O escaneamento de pastas só reconhece **EPUB e PDF** (importe TXT e outros arquivos de texto um por vez com "Importar Livro"). Arquivos de legenda e de áudio com o mesmo nome de um livro são associados a ele como material de audiolivro. Se você apagar um livro do diretório de uma fonte da biblioteca, o Fushi o remove da estante no próximo escaneamento (apenas a entrada da biblioteca é afetada — nenhum dos seus arquivos de origem é apagado); coloque o arquivo de volta e o próximo escaneamento o importa de novo.

Uma fonte da biblioteca também pode ser um diretório remoto: em **Adicionar fonte**, escolha **Rede** (biblioteca remota SFTP / FTP / WebDAV), e o Fushi baixa os livros remotos para o dispositivo antes de importá-los — útil se você guarda seus livros em um NAS.

## Ponto de entrada 3: migrar de outro leitor

Se você já usou o Hoshi Reader, seus livros, posições de leitura e estatísticas de leitura podem ser migrados juntos: no Hoshi Reader, faça o backup da biblioteca em "Settings › Backup" para obter um arquivo `Books_….hoshi`; depois, no Fushi, abra **Configurações → Sincronização e backup → Backup local → Importação de terceiros** e toque em **Escolher arquivo de backup**. Antes de importar, você vê uma prévia de quantos livros são novos e quantos já estão na sua biblioteca; livros que já estão lá não são importados duas vezes, e importar o mesmo backup de novo não duplica nada na contagem.

Mais duas formas que não envolvem importar arquivos:

- **Web novels online**: leia-as online com os plugins do LNReader, ou baixe um intervalo de capítulos como EPUB direto para a estante — veja [Como leio web novels online com os plugins do LNReader?](/faq/novel-online.pt-BR) (não disponível no iOS);
- **Livros em outro dispositivo**: depois que a [Interconexão do Fushi](/faq/interconnect.pt-BR) estiver configurada, os livros da biblioteca de um computador ou servidor podem ser lidos diretamente no celular.

## Como os formatos diferem depois de importados

**EPUB** oferece a experiência mais completa: texto vertical, furigana, o CSS do livro, ilustrações e sumário são todos preservados, e os três modos de leitura e todos os ajustes de tipografia estão disponíveis — veja [Como leio light novels em EPUB no Fushi?](/faq/epub-reader.pt-BR).

**PDF** é exibido página por página em um leitor de PDF separado, com o mesmo layout da edição impressa, mas você não pode mudar o tamanho da fonte nem alternar entre texto vertical e horizontal. Se o PDF tem camada de texto (exportado diretamente de texto), tocar no texto consulta palavras e cria cartões; um **PDF escaneado** (cada página é uma imagem) não contém texto, então não há nada em que tocar — mantenha o livro pressionado em Livros e escolha "Converter para mangá" para transformá-lo em mangá página por página, e, depois que o OCR de mangá reconhecer o texto, ele fica tocável; para voltar ao PDF, escolha "Converter de volta para livro". EPUBs baseados em imagens podem ser convertidos da mesma forma.

**TXT e outros textos simples** viram um EPUB simples: os parágrafos são separados nas linhas em branco e um novo capítulo começa mais ou menos a cada 30.000 caracteres (os capítulos se chamam "Capítulo 1", "Capítulo 2"… — títulos como 「第一章」 no original não são detectados); os títulos `#` do Markdown viram títulos no texto. Depois de importado, o layout depende inteiramente das suas configurações do leitor — veja [Configurações de tipografia](/faq/reader-typography.pt-BR).

Você não precisa escolher uma codificação: além de UTF-8 / UTF-16, **codificações legadas como Shift-JIS, EUC-JP, GBK, Big5 e EUC-KR são detectadas automaticamente nas cinco plataformas** (Android e iOS tentam primeiro a detecção de charset do sistema e, se ela não conseguir decidir, recorrem à detecção interna do Fushi, como nas versões para desktop). O raro arquivo que ainda assim não é identificado é decodificado como UTF-8 e sai com caracteres embaralhados; salve-o novamente como UTF-8 em um editor de texto e importe de novo.

## Situações comuns

- **"Formato de arquivo não compatível"**: a extensão não está na tabela acima — MOBI, AZW3 ou DOCX, por exemplo.
- **Um livro importado não abre**: muito provavelmente ele tem DRM, ou o próprio EPUB está corrompido.
- **Um TXT importado aparece com caracteres embaralhados**: a codificação não foi reconhecida; salve-o novamente como UTF-8 em um editor de texto e importe de novo.
- **Os arquivos TXT de uma pasta não foram reconhecidos**: o escaneamento de pastas só reconhece EPUB e PDF; use "Importar Livro" para TXT.
- **Adicionar um audiolivro a um livro que você já importou**: mantenha o livro pressionado em Livros e escolha "Importar Audiolivro" — veja [Como uso audiolivros?](/faq/audiobook.pt-BR).
- **Onde ficam os livros e os dados**: ao importar, o conteúdo do livro é copiado para a pasta do próprio Fushi, então um livro importado continua funcionando mesmo que você apague o arquivo original; detalhes em [Onde meus dados são armazenados?](/faq/data.pt-BR).

Ainda não instalou o Fushi? Escolha sua plataforma na [página de download](/pt-br/download).
