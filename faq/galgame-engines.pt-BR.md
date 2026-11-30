---
title: "Quais engines o hook de texto de galgames do Fushi suporta? Como ele funciona e como o cartão de consulta aparece na tela do jogo?"
description: "No Windows, o Fushi captura os diálogos de galgames com um helper de injeção isolado e o LunaHook incluso, e usa adaptadores por engine para voz linha a linha e cartões de consulta dentro do jogo. O status de suporte segue o manifesto de suporte de engines: SiglusEngine e Unity IL2CPP estão verificados, KiriKiri, TyranoScript e outros são parciais, o restante está implementado mas não verificado."
category: "Jogos"
order: 87.6
date: 2026-11-30
lang: pt-BR
---

[Como faço para usar um galgame no Fushi com hook?](/faq/galgame.pt-BR) explica como usar o recurso; este artigo responde às perguntas de nível mais baixo: como o Fushi extrai o diálogo de um jogo, por que só funciona no Windows, quais engines são suportadas e em que grau, e como funciona “tocar no texto direto na tela do jogo para consultar”.

Resumindo: **o hook de texto é exclusivo do Windows**, e “suportado” tem vários graus — a lista de engines abaixo é copiada do manifesto de suporte de engines do repositório do Fushi (`native/galgame_hook/engine-support.yaml`), e tudo o que não foi verificado em um jogo real aparece como “não verificado”.

## Como funciona: helper de injeção + LunaHook + adaptadores de engine

Quando você pressiona **Iniciar e capturar** (ou **Vincular e capturar** para um jogo que já está em execução), o Fushi faz aproximadamente isto:

1. **Inicia um injetor isolado**: os componentes de injeção são helpers x86 e x64 compilados separadamente (um exe injetor e uma DLL de hook) que **não estão ligados ao programa do Fushi** — o programa principal apenas inicia o injetor como processo filho. Os dois helpers são colocados na pasta do programa pelo instalador do Windows na hora da compilação, e nada é baixado em tempo de execução. Jogos de 32 bits usam o conjunto x86 e jogos de 64 bits o x64; o Fushi escolhe por jogo.
2. **Injeta o hook no processo do jogo**: o helper inclui o LunaHook de código aberto (tirado de uma versão do [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 como o Fushi) para captura geral de texto. Ele conhece as funções de texto de uma enorme quantidade de engines e separa o que captura em “threads de texto”, e é por isso que, na primeira vez, você escolhe no painel da sessão a thread com o diálogo limpo.
3. **Completa o resto com adaptadores de engine**: o LunaHook só lida com texto. A voz linha a linha e a consulta no jogo dependem de adaptadores que o Fushi escreve para cada engine: obter a voz original de **esta linha** nos arquivos de voz do jogo ou no seu decodificador, ou capturar PCM na saída de áudio da engine (XAudio2 / DirectSound). Só quando nada disso funciona ele recorre à gravação da mixagem do sistema (loopback, que inclui trilha sonora e efeitos).
4. **Devolve tudo por memória compartilhada**: o helper escreve diálogo, voz e status na memória compartilhada; o programa principal do Fushi lê, une “esta linha + a voz desta linha + uma captura de tela deste momento” e permite que você toque nas palavras e crie cartões na sobreposição de diálogo.

As engines são reconhecidas pelas **suas próprias características estruturais** (funções exportadas, interfaces de plugin, módulos de runtime, formatos de arquivo e assim por diante), e não pelo nome de arquivo ou título de um jogo. Isso significa que outros jogos da mesma engine normalmente também se beneficiam — e, inversamente, uma versão mais nova ou empacotada da mesma engine que mude sua estrutura pode precisar de adaptação própria.

## Por que só no Windows?

A grande maioria dos galgames são programas de Windows, e o hook de texto consiste, no fundo, em injetar código no processo do jogo e interceptar suas chamadas de função — o que só pode acontecer no PC Windows em que o jogo roda. O hook, os helpers e os adaptadores de engine do Fushi são exclusivos do Windows (x86 / x64); Android, iOS, macOS e Linux não têm hook de texto e não se alega suporte neles.

Para jogar no celular ou no iPad, mantenha o jogo e o hook no PC Windows e use o **streaming de jogos** para enviar imagem, som e diálogo ao celular para consulta e criação de cartões — veja [Posso jogar os galgames do meu PC pelo celular ou iPad?](/faq/game-streaming.pt-BR).

## Quais engines são suportadas? O status real do manifesto

O manifesto classifica cada engine em quatro níveis:

- **Verificado**: as capacidades listadas foram verificadas no caminho de inicialização original de um jogo real; vale apenas para as versões e capacidades registradas;
- **Parcial**: pelo menos um caminho de captura foi verificado em um jogo real, mas capacidades-chave ainda são limitadas ou não verificadas;
- **Implementado, não verificado**: o código existe, mas não há evidência suficiente em jogos reais, então **não conta como suportado**;
- **Indisponível**: nada foi implementado ainda.

**Verificado** (“verified” no manifesto):

- **SiglusEngine**: em anemoi (versão completa, x86), foram verificados a voz linha a linha (entradas Ogg originais nos arquivos de voz OVK em koe, idênticas byte a byte à origem) e a captura DirectSound; a captura de texto e a consulta no jogo em si ainda estão marcadas como não verificadas.
- **Unity IL2CPP**: em manosaba (x64), foram verificados a captura genérica de texto do LunaHook, os eventos de texto do TextMeshPro e o pareamento de recursos de voz AudioClip. Unity Mono é uma entrada separada, veja abaixo.
- **Captura genérica XAudio2 / DirectSound**: não é uma engine, e sim a camada genérica de captura de áudio; capturou PCM não silencioso nas amostras KiriKiriZ e Siglus. Observe que o que ela captura pode ser toda a saída mixada por software, não necessariamente voz limpa.

**Parcial** (“partial”):

- **KiriKiri2 / KiriKiri Z**: a captura genérica obteve PCM, mas a amostra verificada mistura voz, trilha sonora e efeitos em uma única saída; os hooks de arquivo e de decodificador foram instalados em um trial oficial, mas nenhuma linha dublada chegou a ser reproduzida, então **voz limpa linha a linha não é garantida**.
- **TyranoScript / NW.js**: no jogo gratuito totalmente dublado “かえりみち” (x64), a voz exportada linha a linha coincidiu byte a byte com o recurso do jogo; só é reconhecida a convenção `data/sound/v_*` com arquivos OGG / M4A, não pastas de voz personalizadas nem arquivos criptografados.
- **Artemis Engine (PF8)**: no trial de “アマナツ” (x64), foi verificada voz Ogg em `sound/vo` do arquivo PF8; a análise de PF6 está implementada, mas ainda não foi executada em uma amostra real.
- **CatSystem2 (KIF / INT)**: verificado com Ogg em `pcm_*.int` não criptografado usando o oficial “CatSystem2 入門セット” e uma voz gerada localmente; arquivos comerciais criptografados com `__key__.dat` são deliberadamente rejeitados, e nenhuma alegação de voz é feita para títulos comerciais.
- **QLIE (FilePack)**: no trial de “美少女万華鏡 -理と迷宮の少女-” (x86), foi verificado PCM decodificado separado por fonte de áudio; cobre somente essa versão medida.

**Implementado, não verificado** (“implemented_unverified” — o código existe, mas a evidência não, então não é suporte): elf AI6, RealLive / VisualArt's antigo, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (um único perfil exato de WHITE ALBUM2, não a marca toda), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, engine Hy da Kogado, SoftPal ADV System, AliceSoft System 4 (novo na 3.4.0; apenas a geração SACT2 de 32 bits, sem pareamento de voz), Nitroplus N2System (novo na 3.4.0; apenas o Kikokugai de 2011 foi medido, sem consulta no jogo), LucaSystem, knife (o port para PC de Tsukihime -A piece of blue glass moon-), EntisGLS (somente texto). O adaptador de TyranoScript também chegou às versões estáveis com a 3.4.0 (status em “Parcial” acima).

**Quando o hook não consegue entrar**: jogos online, emuladores e jogos fora do manifesto que não geram texto podem usar o **modo OCR** (desde a 3.4.0) — sem injeção, ele reconhece continuamente a área de diálogo que você marcou na tela; veja [Como faço para usar um galgame no Fushi com hook?](/faq/galgame.pt-BR).

**Engines fora do manifesto**: a captura genérica de texto do LunaHook ainda tenta, e muitos jogos produzem texto assim — só não têm adaptador dedicado de voz ou consulta, então a voz recorre à captura genérica ou à mixagem do sistema. Se nenhum texto sair, tente um **código especial** (H-code); veja [Como faço para usar um galgame no Fushi com hook?](/faq/galgame.pt-BR).

## Como o cartão de consulta aparece na tela do jogo?

Além da sobreposição de diálogo, o Fushi está trabalhando na **consulta no jogo**: em vez de olhar a sobreposição, você toca no texto no próprio jogo e o cartão de consulta aparece sobre ele. Há duas partes difíceis:

1. **Saber onde cada caractere está na tela** (geometria). Há três fontes: as informações de layout em tempo de execução da engine, o layout interno exato de texto da engine e a **calibração manual** — em “Consulta no jogo”, no painel da sessão, pressione **Calibrar** e siga as instruções para clicar no primeiro caractere, em um do meio e no último dentro do jogo, e o Fushi registra a caixa de texto e a grade de caracteres. A consulta no jogo **não usa OCR** e, no momento, trata apenas texto horizontal do corpo. Os modos são “Automático / Somente camada calibrada / Somente nativo / Desativado”.
2. **Não avançar o jogo ao tocar para consultar**. Clicar na tela do jogo normalmente significa “próxima linha”, então o “escudo de entrada” do Fushi precisa engolir esse clique quando você está consultando algo; em jogos nos quais ele não consegue capturar tudo, um simples clique esquerdo pode avançar o diálogo ou acionar uma escolha ao mesmo tempo, e o painel sinaliza o risco de clique.

O cartão em si é renderizado pelo Fushi: em algumas engines (como KiriKiri) o hook desenha o cartão na própria camada do jogo; caso contrário, é uma janela do Fushi colocada sobre a janela do jogo que não tira o primeiro plano do jogo. Toques, toques longos e deslizes também não podem avançar o jogo nem roubar o primeiro plano — isso é uma parte obrigatória dos testes de adaptação.

**O status honesto**: para todas as engines do manifesto, a consulta no jogo (geometria, escudo de entrada, risco de clique) ainda é “implementada, não verificada”. Você pode experimentar, mas nenhuma engine garante nunca avançar a história quando você toca em uma palavra. A escolha segura continua sendo consultar na sobreposição de diálogo, ou salvar antes de experimentar.

## O que conta como uma adaptação bem-sucedida?

O Fushi tem uma definição clara de jogo “adaptado com sucesso”: **os quatro itens a seguir valem ao mesmo tempo** no caminho de inicialização real do usuário, e a falta de qualquer um faz dela apenas uma adaptação parcial:

1. **Texto**: o texto da linha atual é capturado e a thread selecionada é diálogo limpo;
2. **Áudio**: a voz correspondente a essa linha é obtida (de recursos da engine ou PCM da engine; a mixagem do sistema sozinha não conta);
3. **Consulta no jogo**: um cartão de consulta do Fushi aparece dentro da tela do jogo;
4. **Tocar para consultar não avança**: tocar em uma palavra com o mouse ou com toque do Windows não avança o jogo.

A adaptação também é feita somente **no nível da engine**: quando um jogo tem problema, a correção vai para os critérios gerais da engine, nunca para um caso especial fixo para esse jogo. Por isso, quando seu jogo não funciona, a informação mais útil é **o nome da engine, a versão do jogo, 32/64 bits e como você o inicia** — envie pelo [feedback no app](/faq/feedback.pt-BR).

Para problemas comuns (injeção bloqueada pelo antivírus, permissões, incompatibilidade de bits, texto corrompido), veja a seção “Situações comuns” de [Como faço para usar um galgame no Fushi com hook?](/faq/galgame.pt-BR); a versão para Windows está na [página de download](/pt-br/download).
