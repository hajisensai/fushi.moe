---
title: "Como consultar palavras no navegador? O que é a consulta com Shift?"
description: "Com a extensão de navegador do Fushi instalada, segure Shift e passe o mouse sobre uma palavra em qualquer página da web: o dicionário do Fushi aparece, com criação de cartão em um clique para a revisão do Fushi (ou para o Anki) — o mesmo hábito do Yomitan. A extensão funciona em navegadores Chromium, como Chrome / Edge, no Windows, macOS e Linux, e no Vivaldi para Android; ou use o Navegador embutido do Fushi, onde você toca nas palavras das páginas para consultá-las. Inclui os passos de instalação."
category: "Extensão do navegador"
order: 110
date: 2026-11-30
lang: pt-BR
---

## Primeiro, a "consulta com Shift"

No leitor e no player de vídeo do Fushi, você consulta uma palavra **tocando** nela. Em uma página da web, porém, o clique segue links, aciona botões e seleciona texto, então não pode ser o gesto de consulta. As ferramentas de consulta para navegador ([Yomitan](https://yomitan.wiki/), antigo Yomichan) adotaram outro hábito:

> **Segure Shift e passe o mouse sobre uma palavra** — o dicionário aparece; solte o Shift ou afaste o mouse e ele fecha. Sem clicar, sem selecionar.

Quem usa o Yomitan já tem isso na memória muscular; quem vê pela primeira vez acha que a extensão está quebrada — ela só está esperando o Shift.

Três lugares no Fushi, três gatilhos:

| Onde | Como |
|---|---|
| Leitor do app, legendas de vídeo / anime, mangá | **Toque** na palavra (no computador você também pode ativar "Pesquisar ao passar o cursor" em Configurações → Consultar — deixar o mouse parado sobre uma palavra a consulta) |
| Páginas da web no módulo "Navegador" embutido do Fushi | **Toque** na palavra (a chave "Toque para consultar" na barra de ferramentas) |
| As **legendas do Fushi** que a extensão coloca sobre vídeos em sites de streaming | **Toque** e **Shift + passar o mouse** funcionam (ative a consulta automática das legendas sobrepostas nas configurações da extensão e você não precisa do Shift) |
| Extensão do navegador (texto de qualquer página da web) | **Shift + passar o mouse** |

## Extensão do navegador: consultas em qualquer página da web

O Fushi traz sua própria extensão de navegador, que permite consultar palavras e criar cartões em qualquer página da web com os dicionários do app. Nos computadores (Windows / macOS / Linux) ela entra em navegadores Chromium, como Chrome / Edge; no Android entra no Vivaldi (o Chrome para Android não oferece suporte a extensões); o iOS não tem extensão — use o Navegador embutido do app.

### Instalação

**Configurações → Serviços locais → Extensão**, siga o guia de instalação da página (os passos abaixo são para computadores):

1. Pressione **Preparar arquivos da extensão**. O Fushi ativa o serviço de consulta (o servidor da Fushi API), descompacta a extensão localmente e copia o caminho da pasta para a área de transferência.
2. Abra `chrome://extensions` na barra de endereços (`edge://extensions` no Edge).
3. Ative o **Modo do desenvolvedor** no canto superior direito.
4. Pressione **Carregar sem compactação**, cole o caminho copiado e selecione essa pasta.
5. De volta ao Fushi, pressione **Verificar conexão**; "Extensão conectada" significa que terminou. Não há mais nada a configurar — os dados de conexão são preenchidos automaticamente.

**Android**: os dois primeiros passos viram "Instale o Vivaldi" e "No Vivaldi, toque no botão Extensões na barra de endereços, escolha Gerenciar extensões e ative o Modo do desenvolvedor"; os arquivos da extensão vão para Download › Fushi (o Fushi precisa de acesso a todos os arquivos). A extensão conversa com o Fushi do próprio celular, então mantenha o Fushi em execução em segundo plano enquanto consulta.

Para conferir, pressione **Abrir a página de teste**: uma página servida pelo próprio Fushi; o ícone da extensão no canto superior direito deve abrir um painel, e segurar Shift sobre uma palavra da frase de exemplo deve exibir o dicionário.

### Como usar

- **Segure Shift e passe o mouse sobre uma palavra** → o mesmo popup de dicionário do app (mesmos dicionários, mesmo layout).
- Pressione o **mais** no popup para criar o cartão; a frase inteira é capturada e o cartão vai para a [revisão do Fushi](/faq/srs.pt-BR) (padrão) ou para o Anki que você conectou, conforme o **Destino da mineração** em **Configurações → Criação de cartões**.
- Outra palavra desconhecida na definição? Passe o Shift sobre ela — as consultas se aninham.
- O tamanho do popup fica em **Configurações → Consultar** ("Largura máxima do popup da extensão" / "Altura máxima do popup da extensão") e pode ser diferente do popup do app.

### Não instala / não reage

- **"Servidor de consulta desligado"**: ative "Servidor da Fushi API" na página da extensão ou pressione "Preparar arquivos da extensão" de novo.
- **Porta 19633 em uso**: provavelmente é o componente yomitan-api (um processo Python) iniciado por um Yomitan instalado antes. O Fushi avisa; encerre esse processo diretamente ou desative a API do Yomitan nas configurações avançadas dele e reinicie o servidor do Fushi.
- **"A extensão carregada no navegador não é a versão mais recente"**: uma atualização do Fushi renovou os arquivos da extensão; pressione "Recarregar" na extensão em `chrome://extensions`.
- **Algumas páginas não retornam palavras**: texto desenhado em canvas ou embutido em imagens (alguns sites de mangá, pré-visualizações de PDF) não pode ser lido pela extensão — é esperado.
- Fechar o Fushi desconecta a extensão — ela consulta os dicionários no seu Fushi local.

## Vídeo na web: as legendas do Fushi na extensão

Em sites de streaming, no YouTube e similares, a extensão permite assistir e consultar direto no navegador:

- **Mostrar as legendas do Fushi no vídeo**: a faixa de legenda atual é colocada sobre o vídeo; toque ou passe o Shift sobre uma palavra para consultá-la. Arraste as legendas para qualquer lugar e redimensione-as; para legendas palavra por palavra, como as automáticas do YouTube, "substituir as legendas nativas do site" mostra frases inteiras. A aparência das legendas (fonte, cor, fundo) é definida nas configurações da extensão, incluindo fontes da biblioteca de fontes do Fushi.
- **Barra lateral de legendas**: na Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japão) e Prime Video, as legendas do episódio inteiro são capturadas automaticamente para a lista de legendas — abra-a pelo menu da barra de ferramentas e clique em uma linha para ir até ela; os outros sites usam captura genérica. Também há um botão do Fushi nos controles do player do site.
- **O site não tem legendas em japonês?** Pesquise legendas online (Jimaku / OpenSubtitles / AJATT) no painel de legendas da extensão, ou arraste um arquivo SRT / ASS / VTT sobre o vídeo.
- **Criação de cartões**: crie cartões a partir do popup de consulta e o cartão entra na fila; depois gere os cartões da fila pelo menu da extensão (com a imagem e o áudio daquela linha).
- Assistir a vídeos na web conta para o seu tempo de imersão no Fushi.

Se preferir não instalar a extensão, abra o site de vídeo no **Navegador** do próprio Fushi (barra inferior): a página de reprodução é passada ao player do Fushi com legendas do Fushi, consultas e progresso de visualização; veja [dá para aprender japonês com o YouTube usando o Fushi](/faq/youtube.pt-BR).

## Já usa o Yomitan?

Os dois podem coexistir, ou você pode ficar com um só:

- **Mantenha o Yomitan para páginas da web** se quiser — a extensão do Fushi é apenas uma alternativa; ambos usam Shift, então com os dois instalados você verá dois popups; mantenha um só para consultas na web.
- Para que **ferramentas que falam o protocolo yomitan-api** (GameSentenceMiner e similares) consultem os dicionários do Fushi: ative o servidor da Fushi API em **Configurações → Serviços locais** (porta 19633, chave opcional) e aponte a ferramenta para ele.
- Ferramentas de captura de texto, como Textractor / LunaTranslator / mpv, podem enviar texto direto para o "Texthooker (receber texto)" do Fushi (conecte-se ao WebSocket delas no grupo "Integrações externas" de Configurações → Consultar) para consultar palavra por palavra e criar cartões dentro do Fushi — sem precisar de página de texthooker + Yomitan.

## Fora do navegador

- **Consulta global no Windows / macOS / Linux**: selecione uma palavra em qualquer aplicativo e pressione o "App-external lookup hotkey" (**Configurações → Geral → Teclado e gamepad → Atalhos → Global (externo ao app)**); o cartão de consulta abre ao lado do mouse. No macOS, conceda ao Fushi a permissão de Acessibilidade na primeira vez. O mesmo grupo tem "Trazer para frente e abrir a página de consulta".
- **Consulta global no Android**: toque e segure para selecionar texto em outro app, escolha o Fushi no menu de texto (ou por Compartilhar); o popup fica sobre o app original. A bolha flutuante do sistema também funciona.
