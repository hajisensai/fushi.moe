---
title: "Como conecto um galgame ao Fushi para consultar palavras e criar cartões (Windows)?"
description: "No Windows, arraste o exe do jogo para a biblioteca de jogos e pressione \"Iniciar e capturar\": o Fushi captura o diálogo do jogo e o mostra numa janela flutuante — toque nos caracteres para consultar, toque no mais para criar o cartão, e o cartão leva automaticamente a voz dessa fala e uma captura de tela. Jogos que o hook não alcança podem usar o modo OCR para ler o diálogo na tela. Também é possível trocar a localidade automaticamente e ampliar a janela de jogos antigos com o Magpie; ainda de forma experimental, você pode transmitir jogos para o celular ou outros dispositivos para jogar e consultar palavras."
category: "Jogos"
order: 86
date: 2026-11-30
lang: pt-BR
---

Galgames são um material de imersão quase perfeito: som, imagem e texto, com o texto entregue uma fala por vez. Antes era preciso encadear Textractor + Yomitan + ShareX / GSM; o Fushi reúne essa cadeia em um único módulo (**somente Windows**).

## Passo 1: adicione o jogo

Barra inferior **Jogos** → **Adicionar jogo**, escolha o exe do jogo — ou arraste o exe direto para a biblioteca de jogos. Os jogos adicionados recebem uma capa automaticamente (da pasta do jogo ou do ícone do programa), e você pode usar **Buscar metadados** para trazer sinopse e capa do VNDB, Bangumi ou DLsite, ou colar o link de uma página de obra de um desses sites para escolher a entrada exata (veja [raspagem de dados](/faq/scraping.pt-BR)).

## Passo 2: inicie e capture

Pressione **Iniciar e capturar**: o Fushi abre o jogo, injeta seu componente de hook e começa a coletar o diálogo. Se o jogo já estiver em execução, use **Vincular e capturar**.

Ao iniciar, o Fushi cuida de duas coisas por conta própria:

- **Localidade japonesa**: ele avalia se o jogo precisa de troca de localidade (evidência de Shift-JIS na pasta / no executável) e, se precisar, inicia o jogo em localidade japonesa por meio do Locale Emulator embutido — somente jogos de 32 bits. Texto ilegível ou erros de script? Nas configurações do jogo, mude "Localidade japonesa" de "Automático" para "Sempre ligado" ou "Desligado"; versões com tradução para chinês / inglês devem usar "Desligado", ou o jogo trava ao iniciar.
- **Ampliação da janela**: jogos antigos têm resolução nativa baixa; defina "Upscaling da janela do jogo" como **Automático** nas configurações do jogo, e o Fushi usa o Magpie incluído para ampliar a janela para tela cheia (se o Magpie já estiver em execução no seu computador, o seu é usado; para usar apenas o seu próprio Magpie, escolha "Apenas se instalado"). Se não ativar sozinho, pressione **Win+Shift+A**. Usa a GPU e é configurado por jogo.

## Passo 3: escolha a linha de diálogo

A maioria dos engines gera várias **linhas de texto** (threads) no primeiro contato (diálogo, nomes de personagens, mensagens do sistema, artefatos de repetição caractere por caractere…); escolha a **linha de diálogo limpa** no painel da sessão e a captura começa de verdade. A marcada com "N falas com áudio" costuma ser o diálogo; ignore as marcadas como "artefato".

Para jogos que o engine não reconhece (injetado, mas sem texto antes do tempo limite), você pode colar um **código especial** (um H-code no estilo Textractor, como `/HQN4@4CE90:game.exe`, que costuma ser encontrado na comunidade; ele fica associado a esse exe e é reutilizado na próxima vez). Sem código também? O engine ainda não é compatível — aguarde uma atualização ou use o modo OCR abaixo.

## Passo 4: leia, consulte e crie cartões na janela flutuante

O diálogo aparece na **sobreposição de diálogo** flutuando sobre a janela do jogo:

- **toque num caractere para consultá-lo**, no mesmo popup do leitor;
- **mais para criar o cartão**: o cartão leva a fala, **a voz dela** e uma captura de tela desse momento, direto para a revisão do Fushi (ou para o Anki, se você usa o Anki);
- botões da sobreposição: seguir novas falas / travar posição / manter no topo / clique atravessa para o jogo / alternar fundo (transparente, estilo letras de desktop) / repetir a voz desta fala / regravar a voz (perdeu? repita a fala no jogo) / abrir a **bancada de captura** (revisar todas as falas desta sessão e criar cartões a partir dela);
- fonte, tamanho, cor, contorno e opacidade do fundo ficam nos grupos "Sobreposição de legendas" em **Configurações → Jogo**;
- para ouvir a fala atual lida por síntese de voz (útil para falas sem dublagem), associe o atalho global "Galgame: ler a fala atual em voz alta", que funciona com o jogo em primeiro plano (em **Configurações → Atalhos → Global (externo ao app)**).

Um passo além é a **consulta no jogo**: dispensar a sobreposição e tocar nos caracteres direto na tela do jogo. Isso ainda é **experimental e não foi verificado em nenhum engine**: KiriKiri (krkr), SiglusEngine e outros têm implementação, o CMVS permite consultar com Shift pressionado, e o status real de cada engine está em [Quais engines o hook de texto de galgame do Fushi suporta?](/faq/galgame-engines.pt-BR). Alguns jogos exigem uma calibração única da área de texto (toque em três glifos de teste no jogo), e um clique esquerdo simples também pode avançar o diálogo ou acionar uma escolha, então fique atento a esse risco antes de usar. A seção "Consulta no jogo" do painel da sessão mostra o status do engine atual.

## Jogos que o hook não alcança: modo OCR

Jogos online, jogos rodando em emuladores e jogos cujo engine não é compatível e não têm código especial podem usar o **modo OCR** (desde a 3.4.0): em vez de injetar no jogo, o Fushi reconhece continuamente uma área fixa de diálogo na tela. Na bancada de captura, escolha **Ler falas com OCR** e arraste uma caixa sobre a janela de diálogo (você pode ajustá-la depois); as falas continuam chegando na sobreposição, onde você pode tocar para consultar e criar cartões. Se texto com contorno ou de baixo contraste for lido errado, ative "Binarizar texto", que é lembrado por jogo.

## De onde vem a voz

O áudio da frase nos cartões vem primeiro da própria voz do jogo (seus arquivos de recursos ou o buffer de reprodução do engine — limpo, sem BGM); só quando nenhum dos dois funciona é que se recorre à gravação da mixagem do sistema. Falas sem dublagem são capturadas normalmente, só que sem áudio.

## Jogando jogos de PC no celular

**Transmissão de jogos** (experimental): o jogo e o hook ficam no PC com Windows; imagem e som são transmitidos para outro dispositivo (Android, iOS / iPadOS, macOS, Linux ou outro PC com Windows) junto com o diálogo, que você pode tocar para consultar (usando os dicionários do PC) e para criar cartões (o PC cria o cartão e o coloca na revisão do Fushi ou no Anki), enquanto os comandos de toque e de controle voltam ao jogo.

1. Primeiro, pareie os dois com o [Fushi Interconnect](/faq/interconnect.pt-BR), na mesma rede local;
2. no PC, use "Iniciar e capturar" como de costume e pressione **Iniciar transmissão** no espaço de captura;
3. no dispositivo receptor, abra **Jogo** (em todas as plataformas exceto Windows é o cliente de transmissão; no Windows é a seção de transmissão da página do jogo): ela lista a biblioteca de jogos de cada host e as transmissões em andamento — toque em **Entrar**. Se o PC tiver "Permitir inicialização remota" ativado, você também pode iniciar um jogo a partir da visão da biblioteca no celular e transmiti-lo imediatamente.

Resolução, taxa de quadros, taxa de bits, codec e teclas do controle podem ser ajustados nas configurações da transmissão, e toque, mouse e controle funcionam. Para os passos completos de pareamento e como ajustar qualidade e entrada, veja [Posso jogar os galgames do meu PC pelo celular ou iPad?](/faq/game-streaming.pt-BR).

## Saúde

A seção **Status de saúde** do painel da sessão mostra, num relance, qual elo está faltando: processo do jogo / janela do jogo / fonte de texto / fonte de áudio / auxiliar de hook / ampliação da janela / saída para o Anki. O que estiver em vermelho, abra para ver o motivo.

## Situações comuns

- **Injeção bloqueada / componente sem resposta**: adicione o Fushi e o jogo à lista de exceções do antivírus e verifique a quarentena.
- **O jogo roda com privilégios mais altos**: inicie o Fushi como administrador e depois abra o jogo.
- **Incompatibilidade de bits / de versão**: feche o jogo por completo e abra de novo; se não resolver, execute novamente o instalador do Fushi (o jogo estava aberto na última atualização, então o arquivo do componente não pôde ser substituído).
- **Injetado, mas sem texto**: engine ainda não compatível — tente um código especial (passo 3); caso contrário, mude para o modo OCR ou aguarde o suporte.
- **Texto ilegível**: defina a localidade japonesa como "Sempre ligado"; jogos de 64 bits não podem ser trocados — instale uma localidade japonesa em todo o sistema.
- **Uma sessão de captura anterior continua pendente**: reinicie o jogo uma vez.
- **"Janela ainda não encontrada, não é possível capturar a tela"**: normal; ela é vinculada assim que a janela aparece.
