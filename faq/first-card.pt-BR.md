---
title: "Instalei o Fushi: como crio cartões enquanto assisto a animes? Do guia inicial ao primeiro cartão"
description: "Siga o guia inicial para instalar os dicionários (o pacote recomendado) e escolher como você revisa (por padrão a revisão integrada do Fushi, ou o Anki, se preferir). Importe ou baixe animes para a biblioteca de vídeo, toque nas palavras das legendas para consultá-las e toque no mais ao lado da definição para criar um cartão com a frase, uma captura de tela e o áudio original. O fluxo é o mesmo no Windows, macOS, Linux, Android e iOS."
category: "Revisão e criação de cartões"
order: 58
date: 2026-11-30
lang: pt-BR
---

Muita gente trava no mesmo ponto depois de baixar o Fushi: ele está instalado, mas como dicionários, revisão e animes se encaixam? Aqui está o caminho do zero ao primeiro cartão, usando o japonês como exemplo.

## Passo 0: concluir o guia inicial

O guia abre automaticamente na primeira vez que você inicia o app e configura algumas coisas em ordem:

1. **Para que você quer usar o Fushi** — desmarque os módulos que não vai usar; eles somem da barra de navegação. Aprendendo com animes? Vídeo e Revisão bastam; você pode mudar a qualquer momento.
2. **Pacote recomendado** — dicionários japoneses de vocabulário, acento tonal e frequência, mais bibliotecas locais de pronúncia em japonês / inglês, cerca de 9,5 GB. Instale se você estuda japonês e evite escolher os dicionários um a um.
3. **Como você revisa** — para onde vão os cartões depois de criados:
   - **Revisão do Fushi** (recomendada, a primeira opção): a repetição espaçada integrada. Sem Anki, sem configuração; os cartões vão direto para a aba «Revisão» e são agendados por padrão com o RWKV. Veja [O que é a revisão do Fushi?](/faq/srs.pt-BR).
   - **Se você prefere continuar com o Anki**: toque em «Usar o Anki em vez disso…», que leva ao passo «Configurar Anki». No desktop, instale o Anki com o complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159) e mantenha o Anki aberto; o Android usa o AnkiDroid e o iOS usa o AnkiMobile. Depois de conectado, «Criar baralho Lapis» prepara o baralho com um toque; veja [Como conecto o Fushi ao Anki?](/faq/anki.pt-BR).

Você pode mudar isso depois em «Destino da mineração» em **Configurações → Criação de cartões**. Fechou o guia no meio e quer refazer? **Configurações → Geral → Guia de primeiros passos**.

## Passo 1: colocar animes no Fushi

Três maneiras:

- **Arquivos locais**: já tem arquivos de vídeo e legenda? É só importá-los para a biblioteca de vídeo (funciona nas cinco plataformas).
- **Servidor de mídia**: se você tem Jellyfin / Emby / Plex em casa, conecte-se e reproduza a partir dele; veja [servidores de mídia](/faq/media-servers.pt-BR).
- **Download no app** (Windows, macOS, Linux, Android): primeiro adicione seu próprio site BT ou indexador Torznab em **Configurações → Serviços online → Indexadores de recursos** (o Fushi não inclui sites BT); depois encontre a obra em **Navegar → Descobrir**, toque em «Buscar recursos» e baixe uma temporada inteira de uma vez; ela é adicionada à biblioteca automaticamente e pode ser assistida durante o download; assine e os novos episódios chegam sozinhos. O libtorrent já vem integrado, sem precisar de um cliente de download separado; veja [Assistir por streaming ou baixar animes?](/faq/anime-download.pt-BR). Com a IA configurada, você também pode apenas dizer o título ao [download por IA](/faq/ai-download.pt-BR).

## Passo 2: assistir e tocar em qualquer palavra desconhecida

As legendas são tocáveis durante a reprodução. Toque numa palavra e a entrada do dicionário aparece; há na definição uma palavra que você também não conhece? Continue tocando: as consultas se aninham. Feche o pop-up e continue assistindo — sem anotações nesta fase, e tudo bem pular o que você não entender. A imersão só funciona se você estiver assistindo a algo de que realmente gosta.

## Passo 3: vale a pena lembrar? Toque no mais

Ao lado da definição há um mais. Um toque e o cartão está criado, levando consigo o lugar onde nasceu:

- **a frase**: a linha de diálogo de onde veio a palavra;
- **a imagem**: uma captura de tela ou um clipe de vídeo da linha;
- **o áudio**: essa linha de diálogo, mais a pronúncia da própria palavra.

Com a revisão do Fushi, os cartões vão para o baralho padrão (o tipo de nota «Fushi Card»); se você mudou para o Anki, eles usam o tipo de nota Lapis e vão para o Anki conectado no passo 0. Quando você revisar depois, não verá uma palavra solta, e sim a cena em que a viu.

## Quais palavras merecem um cartão?

Uma regra aproximada, mas útil: **só uma palavra desconhecida na frase.** Uma frase que você não entende nada também não fixa como cartão — pule; uma frase a que falta exatamente uma palavra é o melhor cartão, porque o contexto já explica quase tudo.

Menos é melhor. Uma dezena de cartões novos por dia enquanto você continua assistindo vale mais do que cem num dia e nenhuma vontade de revisar no seguinte; veja [Quantos cartões novos por dia?](/faq/cards-per-day.pt-BR).

## Próximos passos

- Por que os cartões levam frase, imagem e áudio: [O que é sentence mining?](/faq/sentence-mining.pt-BR)
- Como as revisões são agendadas e que retenção-alvo usar: [O que é a revisão do Fushi?](/faq/srs.pt-BR), [O que torna o agendamento com RWKV melhor?](/faq/rwkv.pt-BR)
- Se você usa o Anki, o que vai em cada campo do cartão e como mudar o visual: [o modelo Lapis](/faq/lapis-template.pt-BR)
- O caminho completo da imersão (por que imersão, kana, Kaishi 1.5k): [guia de imersão](/pt-br/immersion)
