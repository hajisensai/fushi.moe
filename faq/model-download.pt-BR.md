---
title: "Um modelo de reconhecimento de fala, o MOSS ou um mecanismo de TTS local não baixa — e agora?"
description: "Toque em baixar de novo e ele retoma de onde parou; nada recomeça do zero. O motivo real está no texto do erro (modelos de reconhecimento de fala, MOSS) ou no log de instalação (Irodori-TTS local, VOICEVOX, AivisSpeech). Se o erro mencionar um certificado, um handshake ou CERTIFICATE_VERIFY_FAILED, as causas habituais são a verificação HTTPS / proteção web do antivírus ou um relógio do sistema errado."
category: "Solução de problemas"
order: 312
date: 2026-11-30
lang: pt-BR
---

Algumas coisas no Fushi precisam ser baixadas para o seu dispositivo antes de funcionar: os [modelos de reconhecimento de fala](/faq/asr-subtitles.pt-BR) para legendas de vídeo e transcrição de audiolivros, o MOSS (o modelo de segmentação das legendas de vídeo em japonês) e os [mecanismos de TTS locais que você configura em uma única etapa](/faq/tts-voices.pt-BR) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Eles vão de algumas centenas de MB a bem mais de 10 GB, então um download que se interrompe no meio é o problema mais comum.

## Tente de novo primeiro: ele retoma

- **Modelos de reconhecimento de fala e MOSS**: a parte já baixada é mantida, e tocar de novo em **Baixar modelo** ou **Baixar MOSS** continua de onde parou. Durante o download, o Fushi também derruba e reabre a conexão sozinho quando ela trava ou fica lenta, e segue em frente. Em **Configurações → Modelos → Modelos de reconhecimento de fala**, um idioma que não terminou aparece marcado como **Baixado parcialmente**.
- **Mecanismos de TTS locais**: sob **Baixar e instalar** na página de configuração aparece “Downloads interrompidos são retomados de onde pararam”; o mesmo vale se você tocou em **Cancelar** — a próxima instalação continua.

Então, numa conexão instável, não é preciso apagar nada e recomeçar; tocar de novo algumas vezes geralmente resolve.

## Onde o motivo real aparece

A frase na tela nem sempre conta tudo. O erro bruto está aqui:

- **Modelos de reconhecimento de fala**: se você baixa pelo painel de gerar legendas ou pelo painel de Transcrição no dispositivo, o texto do erro aparece logo abaixo do botão de download; se baixa em **Configurações → Modelos → Modelos de reconhecimento de fala**, uma falha mostra “Falha no download:” seguido do motivo.
- **MOSS**: aparece em vermelho abaixo de **Segmentação** no painel de gerar legendas, ou na página **Configurações → Modelos → Legendas de vídeo em japonês**.
- **Irodori-TTS local, VOICEVOX, AivisSpeech**: uma mensagem vermelha aparece na página de configuração, e o erro bruto está em **Log de instalação**, abaixo de **Baixar e instalar** na mesma página — ele abre uma janela de log da qual você pode selecionar e copiar, com as linhas mais recentes embaixo.
- **GPT-SoVITS local**: a página de configuração mostra apenas a mensagem vermelha e não tem log de instalação. O que cada mensagem significa está no [artigo sobre os mecanismos de TTS locais](/faq/tts-voices.pt-BR).

Ao nos relatar um problema de download, cole esse texto de erro bruto — é muito mais fácil de investigar do que “o download falhou”.

## O erro menciona um certificado ou um handshake

Se o erro ou o log contiver palavras como `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificado ou handshake, a conexão HTTPS falhou ao verificar o certificado, antes de qualquer dado ser transferido. Causas comuns:

- **Verificação HTTPS ou proteção web do antivírus / software de segurança**: esses recursos interceptam conexões criptografadas e apresentam o próprio certificado para poder inspecionar o conteúdo; quando o downloader não aceita esse certificado, o handshake falha. Desative temporariamente opções como “verificação HTTPS”, “verificação de conexões criptografadas” ou “proteção web” no seu software de segurança, ou adicione o Fushi às exclusões dele, e reative-as depois do download.
- **Um relógio do sistema errado**: certificados têm uma data de início e uma de validade, e quando a data do computador está muito errada, um certificado perfeitamente válido é considerado “ainda não válido” ou “expirado”. Configure a hora do sistema para sincronizar automaticamente, confira o fuso horário e tente de novo.
- **Redes de trabalho ou escola**: algumas redes inspecionam o tráfego HTTPS, com o mesmo efeito da verificação acima. Tente outra rede (por exemplo, sua conexão doméstica ou o hotspot do celular).

Se o erro disser que o arquivo falhou na verificação (“O arquivo baixado falhou na verificação e foi excluído. Tente novamente.”), o arquivo terminou de baixar, mas o conteúdo estava errado, de novo geralmente porque algo o alterou no caminho; confira as mesmas coisas. O Fushi já excluiu o arquivo ruim, então basta baixar de novo.

## Outras situações comuns

- **Pouco espaço em disco**: o GPT-SoVITS precisa de cerca de 30 GB livres e o Irodori-TTS de cerca de 6–12 GB; o tamanho dos modelos de reconhecimento de fala e do MOSS aparece no botão de download ou nas Configurações. Downloads ou extração falham quando o espaço acaba.
- **Um arquivo de modelo danificado**: quando um modelo de reconhecimento de fala não pode ser lido, o Fushi o exclui automaticamente e pede que você o baixe de novo.
- **É só lento**: um modelo de vários GB simplesmente leva um tempo; se a barra de progresso está andando, tenha paciência. Fechar o painel não interrompe o download, e reabri-lo retoma o progresso.
