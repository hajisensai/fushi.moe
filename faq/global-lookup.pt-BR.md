---
title: "Posso consultar palavras em qualquer app do computador? Consulta global, bola flutuante e consulta pela área de transferência do Fushi"
description: "Sim. No Windows, macOS e Linux, selecione uma palavra em qualquer programa e pressione Ctrl+Alt+D (⌘⌥D no macOS): o cartão de consulta do Fushi abre ao lado do ponteiro, com consultas aninhadas, áudio da palavra e criação de cartões com um toque para a revisão do Fushi (ou o Anki), podendo levar junto a frase inteira e a última fala de voz antes da consulta. A bola flutuante acrescenta consulta pela área de transferência e OCR de tela fora do app. O Android usa o menu de texto do sistema, e as páginas da web têm a extensão do navegador."
category: "Consulta e dicionários"
order: 124
date: 2026-11-30
lang: pt-BR
---

Sim. Os dicionários do Fushi não ficam restritos ao leitor e ao player do próprio app: com o Fushi em execução, você pode consultar palavras no navegador, no leitor de PDF, em apps de chat, em jogos — em qualquer programa em que dê para selecionar texto — e o que aparece é exatamente o mesmo cartão de consulta de dentro do app: os mesmos dicionários, o mesmo pitch accent e a mesma frequência, o mesmo botão de mais para criar cartões.

Primeiro, as plataformas:

| Plataforma | O que você tem |
|---|---|
| **Windows** | Atalho de consulta global, bola flutuante fora do app (consulta pela área de transferência / OCR de tela), extensão do navegador |
| **macOS** | Igual ao Windows (conceda "Acessibilidade" na primeira vez) |
| **Linux** | Igual ao Windows (desde a 3.4.0; exige uma sessão X11 — o Flatpak roda via XWayland em desktops Wayland automaticamente); o OCR de tela também funciona no Modo Jogo do Steam Deck |
| **Android** | Consulta pelo menu de texto do sistema / Compartilhar, bola flutuante fora do app, extensão do navegador (Vivaldi) |
| **iOS** | O sistema não permite que apps apareçam sobre outros apps, então não há consulta fora do app; cole o texto na página de consulta do Fushi |

## Windows / macOS / Linux: selecione o texto e pressione o atalho

1. **Realce uma palavra** em qualquer programa e mantenha-a selecionada.
2. Pressione **Ctrl+Alt+D** (**⌘⌥D** no macOS).
3. O Fushi captura a seleção e abre um cartão de consulta **ao lado do ponteiro**.

O que importa:

- **O cartão não rouba o foco**: ele flutua sobre o programa atual, mas esse programa continua em primeiro plano, então a digitação e os comandos do jogo não são afetados. Pressione Esc ou clique fora do cartão para fechá-lo.
- **Pressionar de novo consulta a nova seleção**: selecione outra palavra e pressione o atalho; o cartão passa para a nova palavra sem precisar fechar antes.
- **Dá para continuar consultando dentro do cartão**: toque em uma palavra de uma definição e o próximo cartão abre ao lado; vá descendo camada por camada (consulta aninhada), como no popup dentro do app — veja [Como funciona o popup de consulta?](/faq/lookup-popup.pt-BR)
- **Áudio e criação de cartões funcionam**: o alto-falante toca o áudio da palavra, o botão de mais cria um cartão que vai para a [revisão do Fushi](/faq/srs.pt-BR) (padrão) ou para o Anki conforme o **Destino da mineração** em **Configurações → Criação de cartões**; se a palavra já foi minerada, o ✓ permite sobrescrever um cartão, ver / abrir na revisão do Fushi (abrir no Anki, se você usa o Anki) ou adicionar um duplicado.
- **O Fushi precisa estar em execução**: as consultas usam os dicionários do processo principal do Fushi; feche o Fushi e o atalho deixa de existir. Minimizado ou em segundo plano não tem problema.

### Mudar o atalho, usar botões laterais do mouse ou um gamepad

**Configurações → Geral → Teclado e gamepad → Atalhos → Global (externo ao app)** tem três entradas:

- **App-external lookup shortcut** (atalho de consulta fora do app): a ação acima, Ctrl+Alt+D por padrão. Troque por outra combinação ou associe um **botão lateral do mouse** (voltar / avançar) — os gatilhos de mouse aceitam apenas botões laterais, porque os outros botões mantêm o significado normal em outros apps e são recusados. Também dá para associar botões do gamepad (nenhum por padrão, porque a associação tem prioridade sobre os controles de gamepad dentro das páginas).
- **Trazer para frente e abrir a página de consulta**: Ctrl+Alt+F por padrão. Não captura seleção; só traz a janela principal do Fushi para a frente, na página de consulta, para você digitar ou colar.
- **OCR de tela (em qualquer lugar)**: Ctrl+Alt+O por padrão — o mesmo que "OCR da tela" na bola flutuante (veja abaixo), sem precisar clicar na bola antes.

No macOS, Ctrl vira ⌘ nos três.

O assistente de boas-vindas tem uma etapa "Consultar fora do Fushi" que demonstra isso e mostra a tecla que você tem associada no momento.

### Levar a frase inteira junto: Capturar contexto da seleção

Por padrão, o atalho obtém apenas os caracteres selecionados (o Fushi simula uma cópia para ler a seleção). Ative "**Capturar contexto da seleção**" em **Configurações → Consulta → Gatilho da consulta** e o Fushi também lê o texto ao redor da seleção no app em primeiro plano, mostra a frase atual no cartão de consulta e a usa como frase de exemplo ao criar o cartão (Windows / macOS / Linux).

Vem desativado por padrão: ele lê texto de janelas de outros programas, o que é sensível para a privacidade, então ative só se quiser. Programas que não expõem o texto por interfaces de acessibilidade voltam automaticamente a consultar apenas a seleção.

### Levar a voz junto: Capturar o áudio de outros apps

Quando você consulta algo assistindo a uma transmissão, jogando um jogo de celular ou ouvindo rádio, muitas vezes quer também o áudio dessa fala. Ative "**Capturar o áudio de outros apps**" no grupo "Voz do jogo" em **Configurações → Bola flutuante** (Windows e Android 10+): o Fushi mantém os últimos 60 segundos de som na memória, e os cartões criados a partir de consultas fora do app (atalho, bola flutuante, OCR de tela) recebem a fala de logo antes da consulta como áudio da frase; antes de criar o cartão, você pode ajustar o áudio da frase arrastando as duas pontas em torno da fala desejada. O Windows grava a mistura do sistema; o Android pede que você aprove o compartilhamento de tela a cada vez que ativa. Alguns jogos bloqueiam a captura e gravam silêncio.

### macOS: conceda "Acessibilidade" primeiro

O macOS exige acesso de Acessibilidade para ler o texto selecionado em outros apps; sem ele, o atalho consulta o texto atual da área de transferência. O Fushi pede isso na primeira vez que você pressiona o atalho, ou você pode usar "**Conceder permissão de Acessibilidade para consulta fora do app**" em **Configurações → Consulta → Gatilho da consulta**. Ative o Fushi em Privacidade e Segurança > Acessibilidade, nos Ajustes do Sistema, e pressione o atalho de novo.

### Manter o cartão fora de capturas de tela, gravações e transmissões

"**Bloquear captura de tela**" em **Configurações → Consulta → Janela de popup** exclui a janela de popup de consulta de capturas de tela, gravações de tela e transmissões ao vivo (Windows / macOS). Vem desativado por padrão, então as capturas de tela mostram o cartão; ative quando for transmitir ou gravar tutoriais e não quiser que os espectadores vejam suas consultas.

## A bola flutuante fora do app: consulta pela área de transferência, OCR de tela

Alguns textos não podem ser selecionados, ou você prefere tocar em um botão. Ative "**Mostrar sobre outros apps**" em **Configurações → Bola flutuante** e a bola continua flutuando sobre outros programas depois que você sai do Fushi. Expandida, ela pode conter estes botões:

- **Consulta fora do app**: consulta o texto selecionado no momento no programa em primeiro plano — o mesmo que o atalho.
- **Consultar área de transferência**: lê o texto da área de transferência e abre um cartão de consulta ao lado da bola. Útil para "copiar primeiro, consultar depois" — por exemplo, quando uma ferramenta como o Textractor copia as falas do jogo para a área de transferência, um toque na bola as consulta.
- **OCR da tela**: captura a tela em que a bola está, encontra o texto com o reconhecimento de texto embutido no sistema e coloca por cima uma cópia congelada da tela para você **tocar nos caracteres e consultá-los**. Texto em imagens, telas de jogos, quadros de vídeo e texto de interface que não dá para selecionar funcionam assim.
- **Consultar**: traz o Fushi para a frente e abre a página de consulta.
- **Abrir o Fushi**, sincronizar agora e assim por diante.

Os três primeiros botões de consulta exigem o módulo "Consulta" ativado (**Configurações → Navegação e início → Módulos de funcionalidades**). Os botões da bola são escolhidos separadamente para cada contexto (leitor de livros, leitor de mangá, player de vídeo, outras páginas, fora do app).

Observe que o Fushi **não monitora a área de transferência em segundo plano**: ele lê a área de transferência uma única vez, somente quando você toca em "Consultar área de transferência". Para uma configuração de jogo em que cada linha copiada aparece automaticamente, use o text hook descrito abaixo.

## Android: o menu de texto e a bola flutuante

O Android entrega o texto selecionado ao Fushi pelo menu de texto ou pela folha Compartilhar:

1. **Mantenha pressionada uma palavra** em outro app e ajuste as alças para cobri-la.
2. Toque em **Fushi** no menu de texto, ou toque em Compartilhar e escolha o Fushi.
3. A consulta abre por cima do outro app; feche-a para voltar. Consultas aninhadas, áudio e criação de cartões também funcionam ali.

O Android também tem uma bola flutuante fora do app: ative "Mostrar sobre outros apps" em **Configurações → Bola flutuante**; ela precisa da permissão de exibição sobre outros apps para continuar na tela. No Android, a bola oferece "Consulta fora do app" (abre uma janela de consulta com barra de busca sem entrar no app principal), "Consultar área de transferência", "OCR da tela" e "Consulta por foto" (fotografe um livro de papel, uma placa ou a tela de outro dispositivo e toque no texto).

## Navegadores, jogos e outras ferramentas

- **Páginas da web**: segure Shift e passe o mouse sobre uma palavra em qualquer página usando a extensão de navegador do Fushi (Chrome, Edge e outros navegadores Chromium no computador, Vivaldi no Android) — ou abra a página no módulo Navegador embutido do Fushi e simplesmente toque nas palavras; os passos de instalação estão em [Como consulto palavras no navegador?](/faq/browser-lookup.pt-BR) Ela compartilha os dicionários com a consulta global e, em páginas da web, é mais fluida que o atalho.
- **Galgames**: no Windows, o Fushi pode fazer o hook direto dos diálogos do jogo e deixar você tocar nas palavras e criar cartões em uma sobreposição; veja [Como faço o hook de um galgame no Fushi?](/faq/galgame.pt-BR)
- **Ferramentas de captura de texto como Textractor / LunaTranslator / mpv**: "Texthooker (receber texto)" no grupo "Integrações externas" em **Configurações → Consulta** se conecta ao WebSocket delas; as linhas são enviadas ao Fushi, onde você toca nas palavras para consultá-las.
- **Ferramentas que falam o protocolo yomitan-api, como o GameSentenceMiner**: ative o "Servidor da Fushi API" em **Configurações → Serviços locais** para que elas consultem os dicionários do Fushi.
- **Referências cruzadas de dicionário nos cartões do Anki**: ao criar o cartão, o Fushi reescreve os links internos do dicionário nas definições como links `fushi://lookup`; no Windows e no Android, clicar em um deles abre o Fushi e consulta aquela palavra.

## Problemas comuns

- **O atalho não faz nada**: confirme que o Fushi está em execução e que o módulo "Consulta" não está desativado; o atalho pode conflitar com outro programa — escolha outra combinação em Configurações → Geral → Teclado e gamepad → Atalhos → Global (externo ao app).
- **Ele consulta outra palavra / o que copiei por último**: alguns programas não respondem à cópia simulada, então a seleção não foi capturada. Tente outro programa, ou copie manualmente e use "Consultar área de transferência" na bola flutuante.
- **No macOS ele só consulta a área de transferência**: a Acessibilidade não foi concedida; veja acima.
- **Sem frase de exemplo no cartão**: "Capturar contexto da seleção" vem desativado por padrão; se estiver ativado e ainda assim não aparecer nada, aquele programa não expõe o texto ao redor.
- **O OCR de tela não reconhece o texto**: o reconhecimento de texto do sistema tem dificuldade com texto minúsculo, fontes estilizadas e baixo contraste; quando o texto pode ser selecionado, prefira o atalho.
- **A consulta por atalho ou a bola flutuante não aparece no Linux**: elas exigem uma sessão X11. Para a sua própria compilação ou o tar.gz, inicie o Fushi com `GDK_BACKEND=x11` em um desktop Wayland (o Flatpak já faz isso); as diferenças entre plataformas estão em [Quais plataformas são compatíveis?](/faq/platforms.pt-BR)
