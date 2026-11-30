---
title: "Como usar audiolivros no Fushi? Como sincronizar um audiolivro japonês com o texto do EPUB e ler acompanhando?"
description: "No Fushi, um audiolivro = o texto do livro (EPUB / TXT / PDF) + o áudio da narração + um arquivo de legendas (SRT / VTT / ASS / LRC etc.) que alinha os dois. Com os três você pode ler acompanhando: a frase atual fica destacada, tocar numa frase leva o áudio até ela, e os cartões criados levam a narração dessa frase. Sem legendas? Gere uma com a transcrição no dispositivo. Sem livro? Use só legendas + áudio."
category: "Livros"
order: 60
date: 2026-11-30
lang: pt-BR
---

## O que cada peça faz

Um "audiolivro" no Fushi é a junção de três coisas:

| | O que é | Para que serve |
|---|---|---|
| **Livro** | EPUB (ou TXT e outros formatos convertíveis em texto; desde a 3.4.0 também PDFs com camada de texto) | O texto: layout, furigana, capítulos; a consulta de palavras depende dele |
| **Áudio** | Narração em MP3 / M4B / M4A, um arquivo por capítulo ou um só para o livro inteiro | O som |
| **Legendas** (arquivo de alinhamento) | SRT / VTT / ASS / SSA / LRC — o mesmo tipo de arquivo das legendas de vídeo e das letras de música | **Liga o som ao texto**: do segundo X ao segundo Y, esta frase está sendo lida |

O livro e o áudio não se conhecem — o livro é só texto, o áudio é só som. As legendas são a ponte: cada trecho tem um tempo e uma frase; o Fushi encontra essa frase no EPUB e passa a saber **em que segundo do áudio ela está**.

De onde vêm as legendas? Ao contrário dos vídeos, os audiolivros raramente trazem uma. Ou o pacote que você obteve já inclui um SRT alinhado junto do áudio (as comunidades costumam compartilhá-los juntos), ou você gera um com a transcrição do Fushi (veja "Sem legendas: transcreva uma" abaixo).

## Modo audiolivro: ler e ouvir ao mesmo tempo

Com os três itens prontos, abra o painel de audiolivro no leitor (atalho / barra inferior) e você estará "ouvindo enquanto lê":

- a **frase atual fica destacada** durante a reprodução e as páginas viram sozinhas;
- **toque em qualquer frase** e o áudio pula para lá; os botões de frase anterior / seguinte, os atalhos e as teclas de volume do celular avançam frase a frase;
- as palavras da frase continuam com **consulta ao toque e criação de cartão com o botão de mais**; o cartão leva **o áudio dessa frase**;
- selecione um trecho para **exportar um vídeo-clipe** (o áudio + o texto desse trecho, até 5 minutos);
- se a voz e o destaque estiverem sempre desencontrados (sempre um pouco adiantados ou atrasados), a **Sincronia A/V** ajusta o deslocamento geral deste livro (passos de ±50 ms / ±1 s), aplicado na hora ao destaque, ao pulo por toque e aos clipes de criação de cartões;
- **Modo de Letras** (modo próprio desde a 3.4.0): o texto é disposto frase por frase e rola junto com a narração, com a posição de leitura e as estatísticas contadas por frase — útil para dar uma olhada na linha atual enquanto você mais ouve; veja [o artigo sobre os modos de leitura](/faq/reader-modes.pt-BR);
- **Livros em PDF** também podem ter audiolivro: durante a reprodução a frase atual é destacada na página do PDF, frases que ocupam duas páginas são desenhadas nas duas, e as páginas viram automaticamente;
- com **Continuar após sair** ativado, a reprodução continua em segundo plano quando você sai do leitor; junto com a **legenda flutuante** (a frase atual flutuando sobre outros apps, tocável para consultas, ativada nas configurações de "Audição") e a notificação de mídia, serve como material de escuta pura.

### Importação

A janela **Importar Livro** da biblioteca (a etapa "Importar um livro com áudio" da introdução é a mesma) aceita os três de uma vez: **Escolher EPUB**, **Escolher arquivos de legendas**, **Escolher Arquivos de Áudio** / **Escolher Diretório de Áudio** (seleção múltipla, associados aos capítulos pela ordem dos nomes de arquivo). Para anexar áudio a um livro que já está na biblioteca, **mantenha o livro pressionado na estante → Importar Audiolivro** e escolha o áudio e o arquivo de alinhamento.

- Por padrão o áudio é copiado para a pasta do próprio Fushi; marque **Referenciar arquivos originais** para tocar a partir do caminho original sem copiar — economiza espaço, mas se os arquivos mudarem de lugar o livro quebra (dá para corrigir com "Realocar arquivo").
- Logo após a importação o Fushi faz a **correspondência**: encontra onde cada trecho cai no texto e mostra a taxa de correspondência no painel. Acima de 80% é tranquilo; abaixo disso, veja a seguir.

### Taxa de correspondência baixa

A aba **Recursos** do painel de audiolivro tem "Corresponder novamente":

- **Janela de Busca**: quantos caracteres à frente no texto cada trecho pode procurar. Os padrões servem quando legendas e texto seguem a mesma ordem; se a narração pulou um prólogo ou faltam trechos nas legendas, aumente; larga demais e trechos curtos de ruído ("はい", "ええ") desviam o cursor.
- **Limite de Similaridade**: a similaridade mínima para correspondências aproximadas. Diminua quando a narração se afasta do texto (números, variantes de kanji, edições coloquiais); baixo demais gera correspondências erradas.
- **Correspondência Automática**: testa várias janelas e mantém a de melhor taxa de acerto.

"Todas as janelas deram 0" geralmente significa que **as legendas e o livro não combinam** — outra edição, ou um EPUB sem texto nos capítulos (imagens escaneadas).

## Sem legendas: transcreva uma

Só tem livro e áudio, sem arquivo de alinhamento? Deixe o Fushi **ouvir o áudio e escrever as legendas**. Escolha **Gerado por transcrição no dispositivo** como fonte das legendas ao importar, ou toque em **Gerar legendas no dispositivo** no painel:

1. Escolha o **idioma da fala** (ja para japonês); na primeira vez você **baixa um modelo**: o modelo leve roda tanto em celulares quanto em desktops; o modelo grande é mais preciso — recomendado no desktop, melhor ainda com uma GPU dedicada. A GPU é usada automaticamente, e a CPU pode ser forçada; no Mac / iOS você também pode escolher **Fala do sistema (Apple)** e dispensar o modelo do Fushi.
2. **Iniciar transcrição**. Um livro inteiro leva um tempo — várias vezes o tempo real numa GPU de desktop, possivelmente mais lento que o tempo real num celular. Você pode **Pausar**; o progresso é mantido, e escolher os mesmos arquivos de áudio depois retoma de onde parou.
3. Ao terminar, **Usar legendas** para corresponder logo ao texto; **Exportar arquivo de legenda** guarda uma cópia ou compartilha. Num audiolivro já configurado, você também pode exportar depois as legendas que ele está usando como arquivo.

A transcrição roda inteiramente no dispositivo; nada é enviado. Com um host da [Interconexão do Fushi](/faq/interconnect.pt-BR) configurado, **Executar em** pode ser o host, deixando o PC (ou o fushi_server num NAS) fazer o trabalho pelo celular.

O texto transcrito em si importa pouco — serve apenas para **localizar** as frases; o que você lê continua sendo o original do EPUB. Alguns erros de reconhecimento não prejudicam a taxa de correspondência.

Audiolivros baixados costumam vir só com áudio. Ative "Transcrever automaticamente audiolivros baixados" em **Configurações → Audição** e esses downloads entram numa fila de transcrição no dispositivo e depois são adicionados à biblioteca automaticamente (alinhados se houver texto do livro, senão criados como livro de legendas; um modelo de fala ausente é baixado automaticamente), com o progresso nas tarefas em **Navegar → Downloads**.

## Sem livro: só legendas + áudio

O caminho inverso — áudio e legendas, mas sem EPUB — também dá para ler: em "Importar Livro" selecione só as legendas e o áudio e dê um título, e o Fushi **reconstrói um livro a partir do texto das legendas** (arquivado em "Audiolivros com Legendas"). Paginação, destaque, consultas e criação de cartões funcionam; só se perdem o layout original e o furigana, e erros de digitação nas legendas aparecem como estão. Se conseguir o EPUB depois, você pode trocar pelo livro de verdade no menu do livro e corresponder de novo; legendas novas se aplicam com "Reimportar", que reconstrói o texto.

## Sem audiolivro: só ler

O livro sozinho é perfeitamente utilizável: importe o EPUB e leia normalmente — consultas, criação de cartões e sincronização de progresso funcionam, só faltam o som e o acompanhamento por frase. Adicione áudio e legendas depois, ou adicione o áudio e transcreva — seu progresso e os cartões já criados permanecem.

## À parte: pareamento em lote

Se você mantém uma pasta de arquivos de legendas / texto, adicione-a em **Configurações → Audição → Biblioteca de materiais de audiolivro** com arquivos nomeados pelo ID da obra; a partir daí, sempre que o download de um audiolivro terminar, o Fushi procura ali as legendas e o texto correspondentes e os pareia, sem importação manual livro a livro.

## Onde conseguir material

O Fushi lê EPUB / TXT **sem DRM** e arquivos de áudio comuns. As fontes legais se dividem em três grupos:

- **Comprar**: os arquivos das grandes lojas de e-books e audiolivros (BookWalker, Kindle, honto, Audible…) quase sempre têm DRM, que o Fushi não abre; antes de comprar, confirme que dá para baixar EPUB e áudio **sem DRM** — por exemplo obras no BOOTH ou nas lojas próprias de algumas editoras.
- **Domínio público**: [Aozora Bunko](https://www.aozora.gr.jp/) para o texto, mais [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) para a narração — a maioria dos clássicos está lá, ideal para praticar a transcrição e o alinhamento.
- **Fazer você mesmo**: qualquer livro com qualquer narração (até um amigo lendo) pode ser alinhado por transcrição.

## Situações comuns

- **"Só áudio — ainda é preciso um arquivo de alinhamento (legendas) para abrir como livro"**: o download trouxe só o áudio; toque em "Adicionar arquivo de alinhamento" e escolha uma legenda, ou transcreva uma.
- **Arquivo de áudio ausente**: no modo de referência, os arquivos originais foram movidos; use "Realocar arquivo" para apontar para eles de novo.
- **O destaque pula para outro parágrafo durante a reprodução**: taxa de correspondência baixa demais — corresponda de novo pela aba Recursos, ou as legendas e o livro são de edições diferentes.
- **Excluir audiobook** remove apenas o áudio e as legendas de alinhamento que o Fushi copiou; o livro em si, seu progresso de leitura e os arquivos originais que você selecionou na importação permanecem.

Mangá também pode ganhar uma versão dublada — veja [O que é mangá dublado?](/faq/voiced-manga.pt-BR).
