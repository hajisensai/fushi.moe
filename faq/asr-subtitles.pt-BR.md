---
title: "Meu anime / vídeo não tem legendas em japonês — o reconhecimento de fala pode gerá-las?"
description: "Sim. No player do Fushi, menu de legendas → “Bancada de legendas” → “Gerar legendas” executa um modelo de fala no próprio dispositivo sobre o episódio inteiro e produz legendas em texto em que você pode tocar para consultar palavras e criar cartões do Anki. Nada é enviado; a primeira execução baixa um modelo (cerca de 625 MB para o modelo de vídeo em japonês) e funciona nas cinco plataformas — não só em vídeos locais, mas também em streams online, vídeos da web, DVD / Blu-ray e arquivos fora da biblioteca."
category: "Vídeo"
order: 83
date: 2026-11-30
lang: pt-BR
---

A combinação ideal para aprender japonês com anime é “vídeo original + legendas em japonês”: legendas em que você toca para consultar e transforma em cartões com o áudio e a imagem originais da fala. Mas muitos vídeos não têm legendas em japonês em lugar nenhum — animes antigos pouco conhecidos, dramas, programas de variedades, entrevistas salvas do YouTube, aulas que você mesmo gravou. A resposta do Fushi é deixar o próprio dispositivo “ouvir”: um modelo de reconhecimento automático de fala (ASR) no dispositivo transforma todo o diálogo do episódio em uma legenda de texto com marcação de tempo, que você usa como qualquer legenda externa.

A resposta curta: **funciona, roda inteiramente no seu dispositivo e nenhum áudio é enviado**; o custo é baixar um modelo na primeira vez, alguma espera por episódio e uma precisão inferior à de uma legenda feita por humanos. Se já existe uma legenda pronta, [procure-a primeiro](/faq/subtitle-download.pt-BR) — é mais rápido e mais preciso; transcreva quando não houver nada para encontrar.

## Gerar legendas a partir do player

1. Abra o vídeo, vá ao menu de **legendas** do player (o grupo de faixas de legenda) e toque em **Bancada de legendas**. Desde a 3.4.0 é uma página em tela cheia nas cinco plataformas: de um lado o material de referência (o quadro atual, uma tabela linha a linha de toda a legenda, legendas em outros idiomas no mesmo instante), do outro as ferramentas.
2. No topo das ferramentas fica **Gerar legendas**, com as opções embutidas direto na bancada:
   - **Destino**: o episódio atual;
   - **Salvar arquivo de legenda**: ativado por padrão; grava `<nome do vídeo>.<idioma>.srt` ao lado do vídeo para que outros players também possam usá-lo (em streams online, discos e outras fontes ao lado das quais não dá para gravar, ele vai para a pasta de legendas do próprio Fushi);
   - **Idioma**: apenas **Japonês** e **Mandarim**; o Fushi pré-seleciona um com base no idioma do conteúdo do vídeo, nas etiquetas da faixa de áudio ou nos metadados obtidos;
   - **Modelo de fala**: indica se o modelo de fala para vídeo deste idioma foi baixado; se não foi, toque em **Baixar modelo**;
   - **Segmentação**: veja “O que o MOSS faz em ‘Legendas de vídeo em japonês’?” abaixo;
   - **Revisão com IA**: veja abaixo.
3. Toque em **Iniciar**. O painel mostra o progresso etapa por etapa; você pode **Cancelar** no meio, e **Continuar** depois retoma a partir das etapas já concluídas.
4. Ao terminar, a legenda é anexada e selecionada como legenda externa, e uma nova entrada aparece na lista de faixas de legenda. Toque em uma palavra da legenda para consultá-la e toque no sinal de mais para [criar um cartão](/faq/first-card.pt-BR).

Em alguns casos (por exemplo, quando o áudio do título de Blu-ray atual não pode ser lido) a bancada não mostra opções embutidas, apenas uma linha **Gerar legendas**; ao tocar nela, o app explica o motivo ou abre diretamente o painel de transcrição descrito abaixo.

### Não é japonês nem mandarim? Desative “Salvar arquivo de legenda”

Com **Salvar arquivo de legenda** desativado, Gerar legendas mantém apenas **Destino**, **Salvar arquivo de legenda** e **Revisão com IA**, e **Iniciar** abre o painel **Transcrição no dispositivo**. Esse caminho é para uso dentro do Fushi e aceita mais idiomas de fala e mecanismos; depois você ainda pode salvar um arquivo com **Exportar arquivo de legenda** no painel de transcrição:

- **Idioma da fala**: o idioma falado no vídeo. Escolher o idioma errado produz texto sem sentido e é a causa mais comum de falha;
- **Modelo**: cada idioma tem um modelo padrão; o menu indica se é “Dedicado — mais preciso para este idioma” ou multilíngue, se serve para celulares ou desktops e qual o tamanho do download;
- **Aceleração**: “Automático” por padrão, ou “Somente CPU”.

Se o modelo ainda não foi baixado, toque em **Baixar modelo** e depois em **Iniciar transcrição**. O painel mostra o progresso, o tempo decorrido, o tempo restante estimado e a velocidade em relação ao tempo real. Você pode **Pausar** no meio; o progresso é salvo em pontos de verificação, e **Retomar transcrição** continua de onde parou em vez de recomeçar. A legenda gerada é salva por episódio, então continua lá na próxima vez que você abrir.

A lista de modelos do painel de transcrição também tem **Nuvem (Whisper API)**: ela envia o áudio ao provedor que você atribuiu a “Transcrição na nuvem” em “Configurações › IA”, que cobra por isso; se você não a escolher, nenhum áudio é enviado.

A **Revisão com IA** é opcional. Com Salvar arquivo de legenda ativado, ela primeiro monta um glossário dos nomes próprios da obra, depois corrige nomes e palavras mal ouvidas e adiciona pontuação; com o salvamento desativado, a IA corrige erros de digitação e pontuação após a transcrição. Nenhuma das duas altera o número de linhas nem o tempo; ambas enviam o texto reconhecido ao provedor que você atribuiu a “Revisão de legendas” em “Configurações › IA” e explicam o que enviam na primeira vez que você as ativa; deixe desativada e nada é enviado.

Quais vídeos funcionam: todo arquivo de vídeo local; desde a 3.4.0 também streams online, vídeos reproduzidos em páginas da web, discos DVD / Blu-ray e arquivos que não estão na biblioteca — o Fushi obtém o áudio completo do episódio e gera a legenda localmente.

Quando você assiste a um vídeo de outro dispositivo pelo [Fushi Interconnect](/faq/interconnect.pt-BR), há dois casos:

- **Salvar arquivo de legenda ativado** (o padrão): toda a geração roda no host que tem o vídeo, e o painel diz “Executa em `<host>`”. O modelo de fala, o MOSS e a revisão com IA são os do host (a revisão com IA usa o provedor atribuído a “Revisão de legendas” no host); a legenda é gravada ao lado do vídeo no host, depois é buscada de volta e anexada como legenda externa no seu dispositivo. Se o Fushi do host for antigo demais, o painel pede que você atualize o host primeiro.
- **Salvar arquivo de legenda desativado**: o host extrai a faixa de áudio completa atual do episódio e a envia, e ela é transcrita no painel de transcrição neste dispositivo.

Além disso, onde quer que o vídeo esteja, quando um host do Interconnect pareado oferece transcrição, o painel de transcrição ganha uma opção **Executar em**: **Este dispositivo** ou “`<host>` (host de interconexão)”, que entrega o áudio a esse host para transcrever.

## Outras ferramentas da bancada de legendas

- **Extrair japonês de legendas bilíngues**: se você só tem uma legenda bilíngue chinês–japonês, ela salva apenas as linhas em japonês como uma nova legenda e passa para ela, sem tocar na original;
- **Reajustar tempo com modelo de fala**: ajusta o tempo de cada linha ao seu áudio, veja “Reajustar o tempo” abaixo;
- **Alinhar às legendas embutidas**: alinha uma legenda externa à faixa de legenda de texto do próprio vídeo.

Se legendas chinesas gravadas na imagem atrapalham, a “Máscara de legendas” no grupo “Legendas embutidas” de **Configurações → Vídeo → Legendas** pode cobri-las; com o modo de posicionamento **Inteligente**, ela usa OCR no dispositivo para encontrar o texto gravado e o cobre apenas enquanto há texto na tela, e as legendas do próprio Fushi continuam aparecendo acima da máscara.

## Qual o tamanho dos modelos e onde ficam

Os modelos são divididos por idioma; você baixa apenas os que usa:

- **Japonês** em vídeo usa o NVIDIA Parakeet TDT-CTC 0.6B ja, um modelo dedicado ao japonês: em animes e outros áudios misturados com música e efeitos sonoros, sua taxa de erro de leitura é cerca de metade da do ReazonSpeech. Celulares e computadores sem GPU utilizável executam a versão quantizada em int8, com cerca de 625 MB; no Windows com uma GPU de pelo menos 4 GB de memória de vídeo é usada a versão fp32, com cerca de 2,5 GB. O k2-v2 do ReazonSpeech (cerca de 160 MB em int8) é o modelo de japonês para fala limpa, como audiolivros.
- **Inglês, mandarim, cantonês, coreano, russo, vietnamita e tailandês** têm cada um um modelo dedicado.
- **Alemão, espanhol, francês, italiano, holandês, português, turco, indonésio e árabe** compartilham um modelo multilíngue (Omnilingual, da ordem de 1 GB) — ampla cobertura, mas menos preciso por idioma que um modelo dedicado; o painel de transcrição o marca como “Grande — melhor em uma GPU de desktop”.

Os modelos baixados são gerenciados em **Configurações → Modelos → Modelos de reconhecimento de fala**: cada idioma mostra se foi baixado e quanto espaço ocupa, quanto precisa ou se o download está parcial. Exclua os que não usa para liberar espaço; você será convidado a baixar de novo na próxima vez que transcrever esse idioma. Se um arquivo de modelo for corrompido e não puder ser lido, o Fushi o remove automaticamente e pede que você o baixe de novo. Se um download falhar ou nunca terminar, veja [um modelo não baixa](/faq/model-download.pt-BR).

Se você gosta de mexer com modelos, o painel de transcrição também oferece **Adicionar modelo local…**: escolha uma pasta que contenha uma exportação do sherpa-onnx (o trio encoder / decoder / joiner, ou um único modelo CTC, mais tokens.txt). Os arquivos ficam onde estão e não são copiados.

## Quanto tempo leva um episódio

Depende do dispositivo e da aceleração. Aproximadamente:

- **Windows com GPU dedicada**: o modo Automático executa o modelo fp32 na GPU (DirectML), a combinação mais rápida. O painel de transcrição diz “Executando em …” para você ver se a GPU ou a CPU está em uso, e avisa quando a GPU não estava disponível e houve retorno à CPU;
- **macOS / Windows sem GPU / Linux**: o modo Automático usa int8 na CPU, o que é rápido o bastante. O macOS também oferece a opção de aceleração **CoreML (FP32)**, mas nos testes ela não foi necessariamente mais rápida que a CPU no modelo de japonês, por isso não é o padrão;
- **Android / iOS**: o modelo leve de japonês também roda em celulares, mas bem mais devagar e com mais consumo de bateria e aquecimento — conecte o carregador e deixe rodar. O modelo multilíngue grande é marcado como “Grande — roda em celulares, mas lentamente”.

O valor “×N velocidade” no painel de transcrição é a velocidade atual em relação à duração do áudio; basta um olhar para saber quanto você vai esperar.

No iOS 26 / macOS 26 a lista de modelos também tem **Fala do sistema (Apple)**: usa o modelo de fala do próprio sistema em vez de baixar o do Fushi, embora na primeira vez que você usa um idioma o sistema ainda baixe seus próprios recursos de idioma (mantidos pelo sistema e compartilhados entre apps). Esse mecanismo não pode pausar no meio do arquivo; parar descarta o progresso do arquivo atual.

## Qual a precisão e quando ela piora

O reconhecimento de fala não é transcrição humana — ajuste suas expectativas:

- Cenas com **diálogo claro e música baixa** (anime de cotidiano, dramas, entrevistas, conteúdo estilo podcast) saem precisas; o vocabulário do dia a dia está basicamente certo e é mais que suficiente para consultas e criação de cartões;
- Cenas com **muita música e efeitos sonoros** (batalhas, abertura / encerramento, canções inseridas) tendem a perder falas ou errar caracteres;
- **Falas sobrepostas, gritos, dialetos e murmúrios** também prejudicam;
- Nomes, nomes próprios e palavras inventadas costumam ser escritos como um homófono — de qualquer forma você não conseguiria consultá-los, então importa pouco;
- Não espere muito de músicas.

Dicas práticas:

- **Escolha o idioma certo** — o errado é o motivo habitual de “saiu texto sem sentido”;
- Em Blu-rays / filmes com várias faixas de áudio, mude primeiro o player para a faixa em japonês; o Fushi transcreve a faixa de áudio atualmente selecionada;
- Antes de criar o cartão, confira se a linha corresponde ao que você ouviu; se houver um caractere errado, corrija-o no editor de cartões antes de salvar em vez de memorizar um erro de reconhecimento;
- As linhas de uma legenda gerada são cortadas pelas pausas da fala, então seu comprimento difere de uma legenda feita por humanos — isso é normal.

## O que o MOSS em “Legendas de vídeo em japonês” faz?

Antes que o modelo de fala possa transcrever um episódio, o áudio precisa ser cortado em trechos curtos. Essa etapa se chama **segmentação**. Você escolhe como ela é feita em **Configurações → Modelos → Legendas de vídeo em japonês**, e o painel de geração tem a mesma opção **Segmentação**:

- **Janela deslizante**: corta o áudio em janelas fixas de 15 segundos. Funciona em qualquer dispositivo, mas os cortes ignoram quem está falando e onde a frase termina;
- **MOSS**: um modelo separado, o MOSS-Transcribe-Diarize (executado via audio.cpp), escuta primeiro o episódio inteiro e o divide em frases marcadas por falante; depois o modelo de vídeo em japonês, o Parakeet, as transcreve uma a uma. O texto que o próprio MOSS ouviu é mantido como um segundo rascunho, com o qual a revisão por IA compara quando está ativada;
- **Automático** (o padrão): usa o MOSS quando este computador consegue executá-lo e os arquivos do MOSS já foram baixados; caso contrário, usa a janela deslizante, e o painel diz por que o MOSS não foi usado (por exemplo, “MOSS indisponível: o modelo MOSS não foi baixado”). Se você escolher **MOSS** explicitamente e ele não puder ser executado, a geração para com um erro em vez de recorrer silenciosamente a outro método.

O MOSS não se limita ao japonês: ele segmenta as duas opções de **Idioma** no painel de geração, **Japonês** e **Mandarim**. Em mandarim, as frases que o MOSS corta são transcritas pelo modelo X-ASR zipformer em vez do Parakeet.

Por que vale a pena: em testes com 12 episódios de anime, trocar a janela deslizante pela segmentação do MOSS foi o maior ganho de precisão isolado (a taxa de erro de leitura antes da revisão por IA caiu de cerca de 14% para cerca de 11%), e as linhas quebram onde o diálogo quebra.

Quais dispositivos podem usá-lo:

- **Windows com placa de vídeo NVIDIA**: série RTX 20 ou mais recente, com driver R580 ou mais novo; o modo Automático o executa em CUDA;
- **Linux (x64)**: quando uma GPU é detectada, o modo Automático o executa em Vulkan;
- No Windows com placa de vídeo AMD ou Intel, você pode escolher Vulkan manualmente em **Backend do MOSS** (não testado), ou CPU;
- **macOS, Android e iOS** não têm o MOSS e sempre usam a janela deslizante. Quando a geração é executada em um host pareado (o painel diz “Executa em …”), o uso do MOSS depende da placa de vídeo desse host.

O MOSS é um download separado e não acompanha o modelo de reconhecimento de fala: toque em **Baixar MOSS** em **Configurações → Modelos → Legendas de vídeo em japonês**, ou em **Segmentação** no painel de geração. No Windows com CUDA ocupa cerca de 2 GB, incluindo o runtime do CUDA; com Vulkan ou CPU, cerca de 1,2 GB. Se você deixar de usá-lo, **Excluir arquivos do MOSS** libera o espaço.

## Já tem uma legenda que só está dessincronizada? Use “Reajustar tempo”

Se você tem uma legenda em japonês cujo tempo não combina com esta versão do vídeo (cortes BD vs. WEB, ou diferença de taxa de quadros que se acumula com o tempo), não precisa transcrever do zero. **Reajustar tempo com modelo de fala** na bancada de legendas ouve o episódio e usa o reconhecimento como referência para corrigir o tempo de cada linha — **sem mudar um único caractere do texto nem sua ordem** — e salva o resultado como uma nova legenda, deixando o arquivo original intacto. Se apenas algumas linhas coincidirem, ele pede que você verifique o idioma falado e se essa legenda pertence a este episódio. Mais maneiras de corrigir o tempo: [as legendas não acompanham a imagem](/faq/subtitle-sync.pt-BR).

## Audiolivros usam a mesma transcrição

A mesma transcrição no dispositivo também alimenta os audiolivros: ao importar um audiolivro você pode gerar legendas no dispositivo, que depois são alinhadas ao texto para destacar linha a linha — veja [como funcionam os audiolivros](/faq/audiobook.pt-BR).

Se você ainda não tem o Fushi, baixe-o na [página de download](/pt-br/download); a transcrição no dispositivo funciona em Android, iOS, Windows, macOS (Apple Silicon) e Linux.
