---
title: "Qual voz usar para ler em voz alta? Como instalar mecanismos de TTS locais como GPT-SoVITS, Irodori-TTS e VOICEVOX?"
description: "A leitura em voz alta de livros do Fushi, o mangá com voz e a pronúncia alternativa dos cartões compartilham uma única lista de “Vozes de leitura em voz alta”: a voz do sistema (nas cinco plataformas, funciona offline), serviços online da Microsoft e do Google, e serviços externos executados no seu computador ou na sua rede local. No computador, o Fushi também pode configurar em uma única etapa o GPT-SoVITS local (somente Windows, pacote de cerca de 11 GB), o Irodori-TTS (Windows / Mac com Apple silicon / Linux, ambiente de 2–6 GB mais um modelo de cerca de 3,5 GB), o VOICEVOX (cerca de 1,8 GB) e o AivisSpeech (cerca de 200–330 MB)."
category: "Livros"
order: 60.5
date: 2026-11-30
lang: pt-BR
---

Quando você tem um livro mas não um audiolivro narrado por uma pessoa, o Fushi pode lê-lo para você com síntese de voz (TTS): no leitor, toque em **Ouvir** → **Ler em voz alta a partir daqui**. A frase atual é destacada e as páginas acompanham, e, assim como num audiolivro gravado, você pode tocar em palavras para consultá-las e criar cartões. As “vozes” que leem em voz alta formam uma única lista para todo o app, e as mesmas vozes são usadas por **Criar audiolivro**, pelo [mangá com voz](/faq/voiced-manga.pt-BR) e pela [pronúncia alternativa dos cartões](/faq/word-audio.pt-BR) quando uma palavra não tem áudio gravado.

Você gerencia a lista em **Configurações → Modelos → Síntese de voz (TTS) → Vozes de leitura em voz alta** (a entrada **Vozes de leitura em voz alta** no menu **Ouvir** do leitor abre a mesma página). Toque em **Adicionar voz** e escolha um tipo em “Escolha um serviço de fala”; depois de criar a voz, toque em **Tocar um teste** na página de edição dela e, quando gostar, em **Usar para leitura em voz alta**.

## Três tipos de voz

| Tipo | O que é | Bom para |
|---|---|---|
| **Voz do sistema** | A voz integrada a este dispositivo, funciona offline. Disponível nas cinco plataformas; quais vozes você tem e como soam depende das vozes instaladas no sistema | Começar sem instalar nada |
| **Serviço online** | **Microsoft Edge**, **Microsoft Translator** e **Google Tradutor** não precisam de chave; **Microsoft Azure** e **Google Cloud** precisam da sua própria chave. Exigem conexão e o texto lido é enviado a esse serviço | Uma voz mais natural que a do sistema no celular |
| **Serviço externo** | Um serviço de fala executado neste computador ou na sua rede local; basta digitar o endereço dele | Você já executa seu próprio serviço de fala, ou quer clonar uma voz específica |

Depois de criar uma voz de serviço externo, escolha qual é em **Serviço** na página de edição dela. O Fushi traz estes integrados:

- **GPT-SoVITS** (endereço padrão `http://127.0.0.1:9880`), **Estúdio Irodori**, **Irodori-TTS (servidor oficial)** (padrão `:8088`);
- Mecanismos compatíveis com VOICEVOX: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (outros mecanismos compatíveis funcionam trocando o endereço);
- **Unsloth Studio**: um Unsloth Studio local com um modelo de texto para fala e suas vozes clonadas salvas (padrão `http://127.0.0.1:8888`);
- **API de fala compatível com OpenAI**: servidores locais ou auto-hospedados com `/v1/audio/speech`, como o VPTTS (padrão `http://127.0.0.1:8000`);
- **API HTTP personalizada**: qualquer TTS auto-hospedado que não se encaixe nos anteriores (forks do GPT-SoVITS e afins), com os placeholders `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: software pago, somente para computadores. O Fushi não pode baixá-lo para você: compre e instale pelo site oficial, depois toque em **Encontrar VOICEPEAK instalado**, ou escolha você mesmo o voicepeak.exe.

## Configurar um mecanismo local no computador em uma única etapa

Se você prefere não montar um serviço por conta própria, o Fushi pode instalar quatro mecanismos locais no computador em uma única etapa: ele baixa da fonte oficial, extrai e configura tudo, sem linha de comando. Depois de instalado, o mecanismo inicia sozinho ao ler em voz alta e para quando o Fushi é fechado. Há dois caminhos:

- No topo de “Escolha um serviço de fala” (a janela que **Adicionar voz** abre) você encontra “Configurar o GPT-SoVITS neste computador”, “Configurar o Irodori-TTS neste computador”, “Configurar o VOICEVOX neste computador” e “Configurar o AivisSpeech neste computador” (entradas que este computador não consegue executar não aparecem);
- **Configurações → Modelos → Síntese de voz (TTS)** também tem as linhas **GPT-SoVITS local** e **Irodori-TTS local**, que mostram se estão instalados e se o serviço está em execução.

Android e iOS não têm isso. No celular, use a voz do sistema, um serviço online ou um serviço que você executa em outra máquina da sua rede local.

| Mecanismo | Plataformas | Download e espaço | Hardware |
|---|---|---|---|
| **GPT-SoVITS local** | Somente Windows | Pacote oficial de cerca de 11 GB, cerca de 19 GB depois de extraído; precisa de cerca de 30 GB livres, o download é apagado após a extração | Placa de vídeo NVIDIA; sem ela roda na CPU, bem mais lento |
| **Irodori-TTS local** | Windows 64 bits, Mac com Apple silicon, Linux 64 bits | Python e PyTorch próprios (2–6 GB) mais o modelo v4.1 (cerca de 3,5 GB); precisa de cerca de 6–12 GB livres | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, somente Linux), Apple silicon (Metal) ou CPU |
| **VOICEVOX local** | Windows 64 bits, Mac com Apple silicon, Linux (x64 / ARM64) | Mecanismo oficial 0.26.0, cerca de 1,8 GB; a versão NVIDIA cerca de 3,3 GB | Roda na CPU; DirectML (qualquer placa de vídeo) no Windows, placa de vídeo NVIDIA (CUDA) no Windows e no Linux x64 |
| **AivisSpeech local** | Windows 64 bits, Mac com Apple silicon, Linux (x64 / ARM64) | Mecanismo oficial 1.2.0, cerca de 200–330 MB conforme a plataforma; a primeira inicialização também baixa o modelo de voz padrão | CPU |

Como é cada um:

- **GPT-SoVITS**: depois de instalado, basta uma amostra de voz de 3–10 segundos para ler com essa voz. A página de configuração detecta sua **Placa de vídeo** e escolhe a **Edição do pacote** correspondente (**Padrão** ou **Série RTX 50**); em **Fonte de download** você pode alternar entre **Hugging Face (oficial)** e **ModelScope (espelho na China continental)**. Se você já baixou e extraiu o pacote por conta própria, toque em **Usar um pacote extraído** e escolha essa pasta (ela deve conter runtime e api_v2.py) para pular o download.
- **Irodori-TTS**: envie um trecho limpo de um único falante (de alguns segundos a dois minutos) e ele lê com essa voz, ou descreva uma voz em palavras; sem envio, a voz integrada “none” também lê. O **Backend de computação** usa CUDA por padrão quando uma placa NVIDIA é detectada e a CPU caso contrário (aparece como Apple silicon (Metal) num Mac). Há três opções de **Modelo**: **v4.1 Small (melhor qualidade)**, **v4.1 Small MF (várias vezes mais rápido, bom para CPU)** e **v4 Large (pacotes de voz e produção offline; cerca de 13 GB, requer GPU com bastante VRAM)**. A **Fonte de download** pode ser **Hugging Face (oficial)** ou **hf-mirror.com (espelho na China continental)**.
- **VOICEVOX**: vozes gratuitas de personagens japoneses; depois da configuração, escolha um personagem e um estilo e toque um teste. Cada personagem tem seus próprios termos de uso, e ao publicar o áudio gerado você deve creditá-lo como “VOICEVOX:nome do personagem”.
- **AivisSpeech**: também vozes japonesas gratuitas; cada modelo de voz tem sua própria licença, então verifique-a antes de publicar o áudio gerado.

Depois de instalado, toque em **Criar uma voz com este serviço** na página de configuração e uma voz apontando para o serviço local aparece nas suas vozes de leitura. A primeira inicialização carrega os modelos e pode levar um ou dois minutos. Para se livrar de um mecanismo, toque em **Excluir GPT-SoVITS local** na página de configuração dele (os outros são “Excluir Irodori-TTS local” e assim por diante): ele para o serviço e apaga a pasta de instalação inteira. Se você apontou o GPT-SoVITS para um pacote que extraiu por conta própria, **Parar de usar este pacote** apenas faz o Fushi esquecê-lo e não apaga nenhum arquivo.

## Onde encontrar o log de instalação

O botão na página de configuração é **Baixar e instalar**. Você pode **Cancelar** um download, e tocar em **Baixar e instalar** de novo após uma interrupção retoma de onde parou.

- **Irodori-TTS local / VOICEVOX / AivisSpeech**: logo abaixo de **Baixar e instalar** há uma linha **Log de instalação**. Ela abre uma janela de log da qual você pode selecionar e copiar, com a saída mais recente embaixo. Quando a instalação falha, aparece uma mensagem vermelha na página e o texto real do erro está no log de instalação.
- **GPT-SoVITS local**: a página de configuração dele não tem log de instalação; uma falha mostra apenas a mensagem vermelha (veja a tabela abaixo).
- Se o serviço não iniciar após a instalação (“O serviço parou durante a inicialização. Verifique o log.” ou “O serviço não ficou pronto a tempo. Verifique o log.”), veja **Log do serviço** na página do mecanismo já instalado; os quatro mecanismos têm.

## O que significam as mensagens de falha na instalação

| Mensagem | O que significa e o que fazer |
|---|---|
| O download falhou. Verifique sua rede ou troque a fonte de download e tente novamente; ele retoma de onde parou. | Uma conexão interrompida, um tempo esgotado ou uma conexão HTTPS que não pôde ser estabelecida acabam aqui. Tentar de novo continua o download; GPT-SoVITS e Irodori-TTS também podem trocar para outra **Fonte de download**. VOICEVOX e AivisSpeech só baixam dos releases oficiais do GitHub, então não há fonte para trocar. |
| O arquivo baixado falhou na verificação e foi excluído. Tente novamente. | O arquivo terminou de baixar, mas a soma de verificação não bateu (danificado ou alterado no caminho). Ele foi excluído; basta baixar de novo. |
| Não é possível gravar no local de instalação | A pasta de instalação não permite gravação ou está em uso; escolha outro **Local de instalação**. |
| Falha na extração. Verifique se o disco tem espaço livre suficiente. | Normalmente falta de espaço; libere o que a tabela acima indica e tente de novo. |
| Esta versão do Windows não consegue extrair arquivos 7z… | O GPT-SoVITS extrai com uma ferramenta embutida no Windows que versões antigas não têm: atualize o Windows, ou extraia o pacote você mesmo e escolha **Usar um pacote extraído**. |
| Nenhuma ferramenta para descompactar o pacote foi encontrada… | VOICEVOX / AivisSpeech: no Linux, instale unzip (VOICEVOX) ou p7zip (AivisSpeech); no Windows, atualize o sistema. |
| Falha ao configurar o ambiente Python. Verifique o log de instalação e tente novamente. | O Irodori-TTS encontrou um erro ao instalar seu próprio Python e PyTorch; o motivo está no **Log de instalação**. |
| Este computador não é suportado / Não há pacote oficial para esta plataforma | O sistema ou a arquitetura deste computador não está na tabela acima (por exemplo, Windows em ARM). |

Se o download continuar falhando e o erro mencionar um certificado ou um handshake, veja [um modelo ou mecanismo de TTS local não baixa](/faq/model-download.pt-BR).

## Qual escolher

- **Começar a ouvir já**: a voz do sistema ou o **Microsoft Edge**, sem nada para configurar;
- **Vozes de personagens japoneses num computador modesto**: VOICEVOX ou AivisSpeech — downloads pequenos que rodam na CPU;
- **Ler com uma voz específica**: GPT-SoVITS (Windows + placa NVIDIA) ou Irodori-TTS — uma amostra de voz basta para cloná-la;
- **Produzir um livro inteiro ou um volume de mangá offline com a melhor qualidade**: o v4 Large do Irodori-TTS com pacotes de voz, mas ele exige uma GPU dedicada com bastante VRAM, e um volume completo pode levar horas.

O Fushi não inclui vozes de personagens; todas as vozes vêm de um mecanismo que você configura ou conecta por conta própria. Se você ainda não tem o Fushi, baixe-o na [página de download](/pt-br/download).
