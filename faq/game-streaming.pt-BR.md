---
title: "Posso jogar os galgames do meu PC pelo celular ou iPad e consultar palavras e criar cartões enquanto jogo?"
description: "Sim, com o streaming de jogos do Fushi (experimental): o jogo e o hook de texto ficam no PC com Windows, enquanto imagem, som e diálogos são transmitidos para um celular ou tablet pareado. Toque no diálogo para consultar palavras (usando os dicionários do PC) e criar cartões (o PC os cria e grava na própria revisão do Fushi ou no Anki); toques e comandos do controle voltam para o jogo, e você ainda pode iniciar jogos do PC remotamente pelo celular."
category: "Jogos"
order: 87.5
date: 2026-11-30
lang: pt-BR
---

O hook de texto de galgames só funciona no Windows (veja [Como faço o hook de um galgame no Fushi?](/faq/galgame.pt-BR)), mas muita gente prefere jogar deitada com um celular ou um iPad. O **streaming de jogos** do Fushi foi feito exatamente para isso: o jogo continua rodando no PC e o hook continua capturando os diálogos no PC, enquanto o Fushi envia a imagem e o som da janela do jogo, junto com os diálogos capturados, para outro dispositivo. Ali você assiste, ouve, toca nas palavras para consultá-las e criar cartões, e seus toques e comandos do controle são enviados de volta ao jogo no PC.

O recurso é atualmente **experimental**: áudio/vídeo, sincronização de diálogos e consulta já foram testados em jogos reais com dispositivos Android, mas as verificações de ponta a ponta da entrada realmente funcionando, da inicialização remota e da gravação real de cartões ainda não foram todas concluídas. Relatos de problemas são bem-vindos pelo [feedback](/faq/feedback.pt-BR).

## Como funciona e o que cada lado faz?

Entender a divisão evita muita confusão:

- **O PC com Windows (host)**: executa o jogo, injeta o hook, captura a imagem da janela do jogo e o som do jogo, guarda os dicionários — e cria os cartões, gravando-os no destino de criação de cartões do PC (a revisão do Fushi por padrão, ou o Anki conectado ao PC, se você usa Anki);
- **O celular / tablet (receptor)**: apenas exibe a imagem, reproduz o som, mostra o diálogo e envia a entrada. O receptor **não precisa ter nenhum dicionário instalado** — a palavra em que você toca é enviada ao PC, consultada nos dicionários do PC, e o resultado volta;
- **A conexão**: os dois dispositivos são pareados com o [Fushi Interconnect](/faq/interconnect.pt-BR), negociam por uma conexão criptografada e depois transmitem áudio e vídeo diretamente pela **rede local**. Transmitir pela internet não é suportado no momento (não há servidor de retransmissão), então o celular e o PC precisam estar na mesma rede local.

O que é transmitido é **aquela janela do jogo**, não a área de trabalho inteira: a transmissão continua mesmo quando outras janelas cobrem o jogo (minimizá-lo interrompe a transmissão). Uma transmissão atende um dispositivo receptor por vez.

## Quais dispositivos podem ser receptores?

O módulo Jogos tem duas formas, dependendo da plataforma:

- **Windows**: a biblioteca local de jogos mais a área de trabalho do hook de texto; a página do jogo também tem uma seção **Streaming**, então um PC com Windows pode atuar como receptor de outro PC com Windows;
- **Android, iOS / iPadOS, macOS** (e a versão para Linux): o módulo Jogos é o cliente de streaming, com o subtítulo “Inicie jogos no seu PC e transmita-os aqui”.

Ou seja, o host é sempre um PC com Windows, enquanto o receptor pode ser um celular, um tablet ou um Mac. Dispositivos Android com uma segunda tela (portáteis de tela dupla, como o AYN Thor, ou um celular com monitor externo) também podem definir “Segunda tela” como “Automático” em “Configurar controles”: o jogo ocupa esta tela, e a linha atual e o dicionário vão para a outra. A versão para iOS não tem alguns recursos online por conformidade com a App Store (veja [O que falta na versão para iOS?](/faq/ios-limits.pt-BR)), mas o cliente de streaming de jogos foi mantido.

## Como me conecto na primeira vez?

1. **Pareie**: pareie o celular e o PC como descrito em [Fushi Interconnect](/faq/interconnect.pt-BR). Se a página de jogos do receptor disser que ainda não há nenhum host Windows pareado, toque em **Abrir configurações do Interconnect** para fazer isso.
2. **Ative a criptografia no host**: nas configurações de interconexão no Windows, ative **Criptografia de interconexão (HTTPS/TLS)**. Sem isso, o receptor avisa que o host está com o HTTPS desativado.
3. **Mantenha o módulo Jogos ativado no host**: o lado Windows precisa ter o módulo “Jogos” ativado; caso contrário, o receptor informa que o host não tem biblioteca de jogos.
4. **Inicie o streaming no PC**: use **Iniciar e capturar** em um jogo como de costume (só é possível transmitir depois que o hook estiver conectado — caso contrário, você é avisado para iniciar primeiro um jogo com uma sessão de Hook ativa), depois toque em **Iniciar transmissão** na área de captura; o status muda para “A transmissão está ativada. Aguardando um dispositivo pareado.”
5. **Entre pelo celular**: abra a página **Jogos** do receptor. Ela lista cada host (“Online · N jogos”) e as sessões em **Transmitindo agora** — toque em **Entrar**.

Também há uma entrada “Entrar na transmissão do jogo” nas configurações de interconexão do Fushi.

## Iniciar jogos do PC direto pelo celular

Se você não quer ir até o PC e tocar em “Iniciar e capturar” toda vez, ative **Permitir inicialização remota** nas configurações de interconexão no Windows (desativado por padrão): os dispositivos pareados poderão então escolher um jogo da biblioteca do host e iniciá-lo e transmiti-lo diretamente. O celular mostra, em sequência, “Iniciando o jogo…”, “Aguardando a janela do jogo…” e “Conectando à transmissão…”.

Algumas mensagens comuns:

- “A inicialização remota está desativada neste host”: ative a opção acima no PC; mesmo sem ela, você ainda pode entrar em transmissões iniciadas no PC;
- “O host já está executando outro jogo”: só um jogo roda por vez — feche-o no PC ou simplesmente entre na transmissão dele;
- “O host não tem o auxiliar de captura”: o Fushi no PC precisa ser reinstalado ou atualizado;
- “O jogo iniciou, mas a janela dele não apareceu a tempo”: jogos com launcher, aviso de atualização ou carregamento lento fazem isso; vá dar uma olhada no PC.

Uma sessão iniciada remotamente fica reservada para o dispositivo que a iniciou.

## Como jogo, consulto e crio cartões no celular?

- **Diálogo**: ao lado da imagem fica o painel **Linha atual** — uma barra lateral na horizontal, um painel inferior na vertical. Você pode arrastar para redimensioná-lo ou recolhê-lo com “Mostrar ou ocultar dicionário” para ver só a imagem.
- **Consulta**: toque em um caractere da linha e o texto a partir desse ponto é enviado aos dicionários do PC; o pop-up é o mesmo usado nas legendas de vídeo. Com um teclado conectado, você também pode mover o cursor pela linha e pressionar Enter para consultar.
- **Criação de cartões**: toque no sinal de mais no resultado da consulta e o cartão é criado **pelo PC** e gravado **no destino de criação de cartões do PC** (revisão do Fushi ou Anki) — você verá “Cartão criado no host”. O cartão usa a captura de tela feita para aquela linha e a voz dela (se houver); sem voz correspondente, o cartão é gravado sem áudio da frase, nunca com a voz de outra linha. Se a linha passou há muito tempo, você é avisado de que ela expirou no host e de que deve consultar a linha atual.
- **Toque**: há dois modos, alternados pelo menu — **toque direto** (onde você toca é onde se clica no jogo; um toque com dois dedos é um clique direito, e arrastar com dois dedos rola a tela) e **trackpad** (mova o cursor como no trackpad de um notebook, toque para clicar com o botão esquerdo).
- **Controle**: é possível exibir um controle na tela (“Mostrar ou ocultar controles”), e **Configurar controles** permite remapear botões apenas para esta sessão de streaming; controles físicos e teclados de hardware também funcionam, e há um teclado virtual. Alguns jogos não aceitam cliques por toque; nesse caso você é orientado a usar os botões do controle. O botão “Jogo / Consulta” na tela alterna o que o controle faz: no modo **Consulta**, ←→ percorre a linha, A consulta, ↑↓ troca de entrada, Y cria o cartão, X reproduz o áudio e B volta ao jogo.
- **Som**: silencie ou reproduza o áudio do jogo a qualquer momento; as configurações da transmissão também têm **Volume do streaming** (aumenta o áudio baixo do jogo apenas neste dispositivo) e **Silenciar o PC host** (silencia os alto-falantes do PC enquanto a transmissão mantém o som).

## Imagem travando ou entrada sem resposta — o que posso ajustar?

As **Configurações da transmissão** (com um botão “Recomendado” para restaurar tudo) permitem ajustar:

- **Limite de resolução**: de 360p a 4K, padrão 1080p, nunca ampliada além do tamanho da janela do jogo no host;
- **Taxa de quadros**: 30 / 60 / 90 / 120, padrão 60; as telas de galgames são em sua maioria estáticas, então 30 geralmente basta;
- **Taxa de bits**: 0,5–150 Mbps, padrão 20 Mbps; a **Taxa de bits adaptativa** vem ativada por padrão, começa na metade da taxa e vai subindo;
- **Quando a largura de banda é insuficiente**: Equilibrado / Manter taxa de quadros / Manter resolução, padrão Manter resolução — em jogos com muito texto, manter a resolução preserva a nitidez do texto;
- **Codec de vídeo**: Automático / H.264 / VP8 / VP9 / AV1, aplicado a partir da próxima conexão e com retorno automático caso o dispositivo não consiga decodificá-lo;
- **Entrada na janela do jogo**: o padrão é **Somente janela** (o jogo pode ficar em segundo plano e a entrada vai direto para a janela dele); alguns motores ignoram a entrada em segundo plano, então, se o toque não fizer nada, mude para **Trazer para frente**.

Ative “Mostrar estatísticas de desempenho” para ver a resolução, a taxa de quadros, a taxa de bits, a perda de pacotes e os quadros descartados reais. Quando aparecer “A entrada não foi entregue”, veja o motivo que vem a seguir: a janela do jogo está minimizada ou oculta, ou precisa ser trazida para a frente. A transmissão para automaticamente quando a janela é minimizada no PC, o jogo é fechado, a sessão de hook termina ou nenhum receptor fica ativo por 10 minutos.

Ainda não tem o Fushi? Tanto o host para Windows quanto os apps de celular estão na [página de download](/pt-br/download). Se você prefere que o cartão de consulta apareça direto na tela do jogo no PC, veja [Quais engines o hook de texto de galgames do Fushi suporta?](/faq/galgame-engines.pt-BR).
