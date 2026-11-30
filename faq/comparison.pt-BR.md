---
title: "Qual a diferença entre o Fushi e o asbplayer, Language Reactor, Migaku, Yomitan e Anki? Posso usá-los juntos?"
description: "O Yomitan é uma extensão de consulta para o navegador, o asbplayer e o Language Reactor adicionam principalmente legendas prontas para consulta aos vídeos no navegador, o Migaku é uma assinatura paga tudo-em-um e o Anki faz revisão com repetição espaçada. O Fushi é um app independente, gratuito e de código aberto que reúne anime, light novels, OCR de mangá, consulta em galgames, criação de cartões e revisão (integrada ou no Anki) — e funciona junto com todas essas ferramentas."
category: "Sobre o Fushi"
order: 25
date: 2026-11-30
lang: pt-BR
---

Se você aprende um idioma por imersão (veja [O que é aprendizado por imersão?](/pt-br/immersion)), sua caixa de ferramentas provavelmente já tem algumas coisas: Yomitan no navegador, Language Reactor ou asbplayer para a Netflix e Anki para os cartões. O Fushi não pede que você troque tudo isso; ele preenche o que essas ferramentas não cobrem. Esta página percorre cada ferramenta, mostra qual é a diferença e como combiná-las.

Primeiro, o que o Fushi é: **um app independente que você instala** (Windows, macOS, Android, iOS e Linux — veja [Quais plataformas são compatíveis?](/faq/platforms.pt-BR)), não uma extensão de navegador. Ele reúne em um só programa um player de vídeo local, um leitor de EPUB, um leitor de mangá, audiolivros, música, um hook de texto para galgames e consulta de dicionário, e transforma uma palavra consultada em cartão com um toque, para a revisão integrada do Fushi ou para o Anki. É de código aberto sob a GPLv3 e totalmente gratuito (veja [O Fushi é gratuito?](/faq/free.pt-BR)).

O que segue sobre as outras ferramentas se baseia em seus materiais públicos. Recursos e preços mudam, então confira o site de cada uma.

## As diferenças em resumo

| | Formato | Uso principal | Custo | Revisão (SRS) |
|---|---|---|---|---|
| **Fushi** | App independente (desktop + celular), mais uma extensão de navegador | Animes / vídeos locais, EPUBs de light novels, mangá, audiolivros, galgames, páginas da web | Gratuito, código aberto | Revisão integrada do Fushi, ou envio ao Anki |
| **Yomitan** | Extensão de navegador | Consulta ao passar o mouse em páginas da web | Gratuito, código aberto | Enviado ao Anki |
| **asbplayer** | Extensão de navegador + player web | Legendas e criação de cartões a partir de frases em sites de streaming e vídeos locais | Gratuito, código aberto | Enviado ao Anki |
| **Language Reactor** | Extensão de navegador | Legendas duplas e consulta na Netflix e no YouTube | Plano gratuito e Pro pago | Veja o site dele |
| **Migaku** | Extensão de navegador + app | Consulta e criação de cartões na web e em vídeos, controle de vocabulário | Assinatura paga | Integrada |
| **Anki** | App independente | Revisão com repetição espaçada | Desktop e AnkiDroid gratuitos, AnkiMobile pago | É o próprio SRS |

## Fushi e Yomitan

O [Yomitan](https://yomitan.wiki/) (sucessor do Yomichan) é um dicionário pop-up para o navegador: segure Shift, passe o mouse sobre uma palavra de uma página e a definição aparece, pronta para virar um cartão do Anki. É o padrão de fato para consulta na web, e o formato de dicionário dele virou o formato comum da comunidade.

Como ele se relaciona com o Fushi:

- **Mesmos dicionários**: o Fushi importa diretamente os zips de dicionário do Yomitan (e também MDict `.mdx` / `.mdd`, `.dsl` e StarDict) e usa as tabelas de transformação do Yomitan para a desflexão. Os dicionários que você juntou para o Yomitan funcionam como estão; veja [Como importo dicionários?](/faq/dictionaries.pt-BR)
- **Mesmo banco de áudio**: o banco usado pelo "servidor de áudio local" do Yomitan pode ser usado diretamente — aponte o "banco de áudio local" do Fushi para o `entries.db` dele.
- **Lugares diferentes**: o Yomitan vive no navegador; no Fushi você toca em uma palavra dentro do app, cobrindo o que fica fora do navegador — legendas de vídeos locais, EPUBs, texto dentro de imagens de mangá, diálogos de galgames — e funciona no celular também.
- **Funcionam juntos**: o Fushi traz a própria extensão de navegador, também com Shift para consultar, usando os dicionários do Fushi. Com as duas extensões instaladas, cada uma abre a própria janela, então mantenha só uma para consulta na web (veja [Como consulto palavras no navegador?](/faq/browser-lookup.pt-BR)). O Fushi também pode executar um "Servidor da Fushi API" que fala o protocolo yomitan-api, para que ferramentas feitas para o Yomitan consultem os dicionários do Fushi.

## Fushi, asbplayer e Language Reactor

O [asbplayer](https://github.com/asbplayer/asbplayer) é uma extensão de navegador e player web de código aberto que mostra legendas selecionáveis em sites de streaming e vídeos locais, funciona com o Yomitan para consulta e transforma a linha atual (com captura de tela e áudio) em um cartão do Anki. A parte de legendas de streaming da extensão de navegador do Fushi o usou como referência.

O [Language Reactor](https://www.languagereactor.com/) é uma extensão de navegador para Netflix e YouTube, conhecida por legendas duplas, dicionário pop-up e pausa automática. Tem um plano gratuito e um Pro pago com mais recursos.

A maior diferença em relação ao Fushi é **onde você assiste**:

- Eles funcionam principalmente em um navegador de desktop, em torno de sites de streaming;
- O player de vídeo do Fushi é um player local (baseado no mpv). Ele reproduz animes do seu disco, de um NAS, de um servidor de mídia Jellyfin / Emby / Plex (veja [servidores de mídia](/faq/media-servers.pt-BR)) ou de um computador pareado, e funciona também em celulares. Toque em uma palavra da legenda para consultá-la; há [legendas duplas / secundárias](/faq/secondary-subtitle.pt-BR), lista de legendas, repetição da linha atual e ajuste de sincronia das legendas, e os cartões criados recebem automaticamente a captura de tela ou o clipe da linha e o áudio original.
- Para vídeos na web, a extensão de navegador do Fushi também pode sobrepor legendas do Fushi prontas para consulta em sites como Netflix e YouTube e levar as legendas para um painel lateral.

**Posso usá-los juntos?** Sim. Uma divisão comum: continue usando o asbplayer ou o Language Reactor para streaming no navegador e use o Fushi para animes baixados e para assistir no celular. Só lembre que duas sobreposições de legenda e duas extensões de consulta com Shift na mesma página atrapalham uma à outra, então escolha uma por página.

## Fushi e Migaku

O [Migaku](https://migaku.com/) é uma ferramenta comercial de aprendizado tudo-em-um vendida por assinatura: a extensão de navegador cuida de consulta e criação de cartões em páginas da web e vídeos, ele tem o próprio sistema de revisão com flashcards e acompanha quais palavras você conhece e estima quanto de um conteúdo você vai entender.

Como o Fushi difere:

- **Custo e abertura**: o Migaku é uma assinatura comercial paga; o Fushi é gratuito, com código-fonte público e sem compras dentro do app.
- **Onde a revisão acontece**: o Migaku tem o próprio sistema de revisão; o Fushi também tem a [revisão do Fushi](/faq/srs.pt-BR) integrada (agendamento RWKV / FSRS-7, importação e exportação de .apkg do Anki), ou cada cartão pode ir para o Anki, com seus próprios baralhos, modelos e FSRS.
- **Foco no conteúdo**: o Fushi privilegia conteúdo local — animes locais, light novels em EPUB, OCR de mangá, audiolivros e um hook de texto para galgames no Windows.
- **Dados**: o Fushi não exige conta, e seus dados ficam nos seus dispositivos por padrão (veja [Onde meus dados ficam armazenados?](/faq/data.pt-BR)).

Se você já acumulou revisões no Migaku, não precisa movê-las para o Fushi; os dois sistemas de cartões são separados, e os cartões que o Fushi cria vão para a revisão do Fushi ou para o Anki.

## Fushi e o próprio Anki

O Anki é um software de revisão com repetição espaçada. O Fushi tem revisão própria integrada ([revisão do Fushi](/faq/srs.pt-BR)); é a forma padrão de revisar e não exige instalar o Anki. Se você prefere continuar com o Anki — por costume, ou porque quer especificamente o AnkiDroid / AnkiMobile / Anki desktop — o Fushi continua alimentando-o com cartões:

- No desktop, o Fushi se conecta ao Anki pelo complemento AnkiConnect, ao AnkiDroid no Android e ao AnkiMobile no iOS; você pode até dispensar a instalação do Anki e sincronizar direto com um servidor de sincronização do Anki (veja [Como conecto o Anki?](/faq/anki.pt-BR)).
- Toque no sinal de mais no pop-up de consulta e você tem um cartão com a frase original, uma captura de tela / clipe de vídeo, o áudio original e a pronúncia da palavra; o modelo Lapis integrado pode ser configurado com um toque.
- As consultas reconhecem palavras que já estão no Anki, para você não criar duplicatas.
- Com o Anki como destino dos cartões, revisão, agendamento e FSRS acontecem no Anki; a introdução do Fushi lembra você de ativar o FSRS lá.

Então "Fushi ou Anki" não é uma escolha: o Fushi cuida da entrada e da criação de cartões, e a revisão acontece por padrão na revisão do Fushi, ou no Anki, se você preferir (você escolhe um como destino dos cartões, e o .apkg move cartões entre eles).

## Quando o Fushi não é a melhor opção

Para ser honesto, algumas situações combinam mais com outras ferramentas:

- **Você só lê artigos no navegador**: o Yomitan basta; não há necessidade de instalar um app inteiro.
- **Você assiste principalmente à Netflix em um navegador de desktop**: a combinação asbplayer / Language Reactor a que você está acostumado continua funcionando bem; vale testar a extensão de navegador do Fushi, mas não é obrigatório.

Por outro lado, se seu conteúdo é principalmente animes locais, light novels, mangá ou galgames, ou se você quer a mesma consulta e criação de cartões no celular e no computador, é exatamente para isso que o Fushi foi feito. Instale pela [página de download](/pt-br/download) e siga a [introdução](/faq/onboarding.pt-BR) — seu primeiro cartão está a poucos minutos de distância.
