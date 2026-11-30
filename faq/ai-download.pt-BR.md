---
title: "O que é o download com IA no Fushi? Como faço a IA baixar animes para mim e preciso de uma IA própria?"
description: "Diga um título à IA: ela encontra a obra, escolhe um lançamento e baixa ou assina, com as legendas associadas automaticamente. Primeiro você configura seu próprio provedor de IA em «Configurações → IA» (cobrança pelos preços desse provedor; um modelo local também funciona). Sem provedor, todo o resto continua funcionando. Não disponível no iOS."
category: "Downloads"
order: 92
date: 2026-11-30
lang: pt-BR
---

O **download com IA** entrega a uma IA o caminho «encontrar a obra → escolher um lançamento → baixar / assinar → associar legendas»: diga «Spy x Family temporada 2» e ela encontra a obra, escolhe um lançamento adequado e, depois que você confirmar, baixa ou assina, com as legendas associadas automaticamente. Séries inteiras também funcionam: ela lista todas as temporadas e filmes, «Série completa» baixa tudo junto e assina o que ainda está no ar.

O Fushi não oferece um serviço de IA; ele usa **um provedor de IA que você mesmo configura**, então é preciso configurar um uma vez. A versão para iOS não tem recursos de download por causa das regras da App Store, e por isso também não tem download com IA.

## Passo 1: configurar um provedor de IA

**Configurações → IA** (se essa linha não aparecer, ative primeiro «IA» em **Configurações → Navegação e início → Módulos de funcionalidades**; desativar oculta todas as entradas de IA e interrompe todas as solicitações de IA):

1. **Configuração de provedores** → **Adicionar provedor**: há vários predefinidos embutidos, ou você pode informar qualquer endpoint de API compatível com Chat Completions. Preencha a chave de API, toque em «Buscar modelos», escolha um modelo e execute «Testar conexão». Para um servidor de modelos na sua própria máquina (`http://localhost`), ative «Permitir HTTP simples».
2. **Provedores por recurso** → defina-o como **Provedor padrão**. Todos os recursos de IA o usam, a menos que outro seja atribuído; para usar um provedor diferente em um recurso, ou nenhuma IA, altere apenas esse recurso.

O provedor escolhido cobra de você pelos próprios preços; o Fushi não participa. Se nenhum provedor estiver configurado, tocar em uma entrada de IA leva você primeiro para cá.

## Passo 2: diga à IA o que você quer

A IA escolhe lançamentos nas fontes de recursos que você mesmo configurou: o Fushi não inclui sites BT, então, antes de baixar vídeo, adicione um site BT ou um indexador Torznab em **Configurações → Serviços online → Indexadores de recursos** (veja [o artigo sobre BitTorrent](/faq/bittorrent.pt-BR)); caso contrário, a IA encontra a obra, mas não tem lançamentos para escolher.


- **Vídeo**: o botão ✨ ao lado da caixa de busca em **Navegar → Descobrir** (a aba «Descobrir» da biblioteca de vídeo funciona igual) ou **Pedir à IA para baixar uma obra** no menu «⋯» da página de detalhes de uma obra.
- **Romances, mangás, jogos**: o botão ✨ **Download com IA** no fim da linha de busca nas respectivas páginas Descobrir. Ele recomenda até três resultados e você confirma cada um com «Baixar».

Uma conversa de vídeo acontece mais ou menos assim:

1. Diga o título. Com uma única correspondência, ela é escolhida direto; com várias, a IA escolhe uma quando tem confiança e avisa você, caso contrário lista os candidatos para você tocar.
2. Ela pergunta só o que falta: para uma série ainda no ar, «Baixar agora» ou «Assinar»; séries concluídas são simplesmente baixadas. A qualidade e o idioma das legendas são perguntados na primeira vez; marque «Usar como padrão daqui em diante» e não será perguntado de novo.
3. Ela mostra um resumo do lançamento escolhido; «Usar esta» inicia, «Outra versão» mostra o próximo lançamento.

Para identificar as obras, o próprio Fushi busca artigos em fontes de «conhecimento da web» como Wikipedia, Moegirlpedia e Anime News Network e os entrega à IA (o provedor não precisa de acesso à web), e cada obra listada é conferida nas fontes de metadados.

## Qualidade, fonte e legendas padrão

Tudo em **Configurações → IA → Download de vídeo com IA**: qualidade padrão («a mais alta disponível» ou «perguntar sempre» também são opções), fonte preferida (por exemplo, Blu-ray primeiro), bitrate, idioma das legendas (por padrão, o idioma original da obra) e pular extras (PVs, CMs, NCOP/NCED e similares não são baixados).

## Deixe o computador fazer o download

Depois que o celular estiver pareado pela [interconexão do Fushi](/faq/interconnect.pt-BR), escolha um computador pareado ou um servidor Fushi em «Executar em um computador pareado» em **Configurações → IA** (é a mesma configuração de «Baixar no dispositivo» nas configurações de download) e o download com IA será executado lá: usa a atribuição de IA e os downloads desse dispositivo, os arquivos ficam lá e o celular só mantém a conversa.

## Outros recursos de IA

O mesmo provedor também pode: escolher o verbete de dicionário certo para a frase durante a consulta (o ✨ na barra superior do pop-up), reler com um modelo de visão os textos dos balões de mangá, ajudar a escolher a obra quando o scraping não tem certeza, reordenar os resultados da busca de legendas para o preenchimento de legendas em segundo plano, gerar estilos de pop-up do dicionário / estilos de cartão Lapis / temas personalizados a partir de uma descrição e escrever regras de limpeza para o texto do hook de galgames. Cada um pode ser desativado individualmente em «Provedores por recurso».
