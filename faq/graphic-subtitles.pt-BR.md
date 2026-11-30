---
title: "Posso consultar palavras em legendas de imagem, como PGS de Blu-ray ou VobSub de DVD?"
description: "Sim. Com “Reconhecer texto na tela ao pausar” ativado, o Fushi executa OCR quando você pausa sobre a imagem da legenda e coloca o texto de volta no lugar, para você tocar numa palavra, consultá-la e criar um cartão do Anki que ainda leva o áudio e o clipe da fala. “Converter em legendas de texto (OCR)” reconhece a faixa inteira de uma vez, para consultar durante a reprodução. PGS, VobSub e DVB são compatíveis, em reprodução local e remota."
category: "Vídeo"
order: 87
date: 2026-11-30
lang: pt-BR
---

As legendas de discos Blu-ray, BDRips e DVDs muitas vezes não são texto, e sim **imagens**: o Blu-ray usa PGS (`.sup`), o DVD usa VobSub (`dvd_subtitle`) e as transmissões de TV europeias usam legendas DVB. O player desenha essas imagens diretamente sobre o vídeo, então elas parecem legendas de texto, mas a faixa não contém nenhum dado de texto — players comuns conseguem exibi-las, mas não permitem selecioná-las nem consultar nada.

A solução do Fushi é o **OCR (reconhecimento óptico de caracteres)**: ler os caracteres da imagem da legenda e transformá-los em texto em que se pode tocar. Há duas formas de usar; escolha a que preferir. Para a diferença entre os próprios formatos, veja [formatos de legenda](/faq/subtitle-formats.pt-BR) e [legendas embutidas, externas e gravadas na imagem](/faq/subtitle-types.pt-BR).

## Como saber se é uma legenda de imagem

No menu de legendas do player, as faixas de legenda de imagem têm um ícone de imagem, e o texto diz “Legenda gráfica · exibida no vídeo · consulta ao pausar (OCR)” ou “Legendas de imagem são reconhecidas por OCR ao pausar; toque em uma palavra para consultá-la. Use "Converter em legendas de texto" abaixo para consultar durante a reprodução.” Depois de selecionada, o player continua desenhando a legenda sobre a imagem, como de costume.

Legendas de texto (SRT / ASS / WebVTT, faixas de texto dentro de um mkv) não precisam de nada disso — você toca nas palavras diretamente.

## Opção 1: pausar e tocar numa palavra

O reconhecimento ao pausar vem desativado por padrão (cada pausa executa OCR e, com o mecanismo Google Lens, o quadro é enviado), então ative-o uma vez: na primeira vez que você pausar sobre uma legenda de imagem, o Fushi mostra “Legendas em imagem precisam de OCR para tocar e consultar” — toque em **Ativar**. Ou defina “**Reconhecer texto na tela ao pausar**” como “Somente legendas em imagem” no grupo “Legendas embutidas” em **Configurações → Vídeo → Legendas** (“Todos os vídeos” também permite consultar texto gravado na imagem e letreiros dessa forma). Depois:

1. Selecione a faixa de legenda de imagem e assista normalmente;
2. Quando quiser consultar algo, **pause**. O Fushi captura o quadro atual junto com a imagem da legenda e executa OCR nele; “Lendo legenda…” aparece abaixo da barra superior;
3. Ao terminar, aparece “Legenda reconhecida · toque em uma palavra”, e o texto reconhecido é colocado sobre a imagem da legenda, na posição original. **Toque em qualquer caractere para iniciar a consulta a partir dele**, e aparece o mesmo popup de consulta das legendas comuns;
4. Toque no sinal de mais no popup para [criar um cartão](/faq/first-card.pt-BR). O cartão é igual ao feito a partir de uma legenda de texto: o **áudio da frase**, o clipe de vídeo / imagem animada sincronizado e a captura de tela são todos tirados dos tempos reais de início e fim dessa legenda na tela.

Se não houver legenda no quadro atual, aparece “Nenhum texto de legenda aqui”.

Este modo reconhece **apenas a fala de que você precisa, quando precisa**, então não há espera inicial; a desvantagem é que só dá para consultar com o vídeo pausado, e recursos que dependem de uma linha do tempo de texto completa — a lista de legendas, a pausa automática — não ficam disponíveis.

## Opção 2: converter a faixa inteira em texto e consultar durante a reprodução

Para ter exatamente a mesma experiência de uma legenda de texto — tocar nas palavras durante a reprodução, pular entre falas na lista de legendas, pausar automaticamente após cada fala — converta a faixa uma vez:

1. No menu de legendas, abaixo da faixa de legenda de imagem, há **Converter em legendas de texto (OCR)** (“Reconheça a faixa inteira uma vez; depois toque nas palavras para consultá-las durante a reprodução”);
2. Ele explica que todas as falas da faixa serão reconhecidas com suas configurações de OCR (compartilhadas com o OCR de mangá) e que arquivos grandes demoram para ser lidos. Toque em **Iniciar**; para trocar antes o mecanismo de reconhecimento, toque em **Configurações de OCR**;
3. Um cartão de progresso aparece no canto superior esquerdo: primeiro “Preparando o motor de OCR…”, depois ele reconhece enquanto lê a faixa de legendas (“Lendo x% · n falas prontas, reproduzindo junto”) e, por fim, “Reconhecendo x/y”. **As falas próximas ao ponto de reprodução são reconhecidas primeiro**, e cada fala reconhecida vira imediatamente uma legenda em que se pode tocar, então você pode começar a consultar antes de a faixa inteira terminar;
4. O cartão de progresso pode ser **recolhido** num pequeno ícone com um anel de progresso para não cobrir a imagem; toque em cancelar se quiser interromper;
5. Ao terminar, o resultado é anexado e selecionado como legenda externa de texto. A partir daí é uma legenda externa comum: toque nas palavras para consultá-las e use a [lista de legendas](/faq/video-shortcuts.pt-BR), a pausa automática, o ajuste de sincronia e as legendas secundárias.

O reconhecimento é rápido: cada imagem de legenda já é uma linha de texto recortada, então o Fushi a reconhece como “uma linha de texto” em vez de tratá-la como uma página inteira de mangá, executa várias sessões de reconhecimento em paralelo e reconhece cada imagem de legenda distinta apenas uma vez. Ler a faixa de legendas significa percorrer o arquivo de vídeo inteiro uma vez, então, em arquivos grandes, discos lentos ou um NAS, essa etapa demora um pouco.

## Precisão e mecanismos de reconhecimento

As configurações de OCR são compartilhadas com o OCR de mangá (**Configurações → Modelos → OCR**, ou toque em **Configurações de OCR** no cartão de progresso / na caixa de início para ir até lá). Opções:

- **Automático (nunca envia ao Lens)**: prefere um mecanismo offline que você já tenha configurado;
- **ONNX local**: totalmente offline; o modelo escolhido é baixado no primeiro uso, e a velocidade e a precisão dependem do modelo e do hardware;
- **OCR do dispositivo**: o reconhecimento de texto integrado ao sistema — sem download, totalmente offline, nada é enviado;
- **Google Lens**: precisa de conexão e envia a imagem ao Google, sem download de modelo;
- Com a [Interconexão do Fushi](/faq/interconnect.pt-BR), você também pode entregar o trabalho a um servidor de interconexão pareado.

As legendas são impressas e bem organizadas, então costumam ser mais fáceis de ler do que os balões de fala de mangá; mas letras estilizadas com contornos e sombras pesados, legendas de efeito e legendas sobre fundos movimentados podem gerar caracteres errados, e legendas com muito furigana merecem uma conferida mais atenta. Você também pode ativar o **Reconhecimento por IA** (também nas configurações de OCR, desativado por padrão): depois do reconhecimento local, os caracteres de que ele não teve certeza (ou todos eles) são enviados ao modelo de visão atribuído em “Configurações › IA” para uma nova leitura. A nova leitura nunca atrasa o resultado local — o texto local aparece primeiro e a nova leitura o substitui quando chega. Isso envia as imagens recortadas das legendas ao provedor que você atribuiu, com cobrança dele; sem provedor atribuído, nada é enviado.

Antes de criar o cartão, confira se a fala reconhecida corresponde à imagem; corrija os caracteres errados no editor de cartões antes de salvar.

## Reprodução remota, ocultar legendas e outros detalhes

- **Formatos compatíveis**: os três formatos de legenda de imagem — PGS, VobSub e DVB — funcionam tanto para consulta ao pausar quanto para a conversão da faixa inteira.
- **A reprodução remota também funciona**: quando você assiste a um vídeo em outro dispositivo pela Interconexão do Fushi, esse host extrai a faixa de legendas inteira e a envia de volta, então seu celular não precisa ler o filme todo; ao reproduzir de um [servidor de mídia](/faq/media-servers.pt-BR) ou de um endereço de rede, a faixa é extraída do fluxo. Cada fala tem horários reais de início e fim, então os cartões continuam levando o áudio da frase. Hosts de interconexão muito antigos não conseguem enviar faixas inteiras; nesse caso, a conversão da faixa inteira informa uma falha, enquanto a consulta ao pausar continua funcionando com os tempos registrados durante a reprodução.
- **Ocultar legendas**: a opção “Ocultar legendas” para treino de escuta (desfocar / ocultar) desfoca as legendas de imagem exatamente onde está a imagem da legenda, em vez de desfocar toda a parte inferior da tela — veja [usar legendas secundárias como ponte](/faq/secondary-subtitle.pt-BR).
- **O reconhecimento roda na CPU**: nos testes, a aceleração por GPU não trouxe benefício para imagens de legenda cuja largura varia a cada linha, então o OCR de legendas roda de propósito na CPU; a linha “Motor: …” no cartão de progresso mostra o mecanismo realmente em uso.
- **Conversões antigas têm falas duplicadas**: as primeiras versões da conversão da faixa inteira podiam repetir a mesma fala várias vezes, com fragmentos de furigana misturados. Isso já foi corrigido, mas uma legenda convertida antes mantém o resultado antigo — basta executar “Converter em legendas de texto” de novo.

## Prefira uma legenda de texto quando existir

Por mais preciso que seja, o OCR continua sendo reconhecimento. Se você encontrar uma legenda de texto em japonês para a mesma obra (a maioria dos animes tem uma no Jimaku), usá-la é mais simples — veja [como encontrar legendas em japonês para anime](/faq/subtitle-download.pt-BR).

Se você ainda não tem o Fushi, baixe-o na [página de download](/pt-br/download).
