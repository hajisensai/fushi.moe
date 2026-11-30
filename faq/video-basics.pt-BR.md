---
title: "MKV, MP4, H.264, HEVC, 1080p… o que significam esses termos de vídeo?"
description: "O contêiner (mkv / mp4) é a caixa onde tudo vem empacotado, o codec (H.264 / HEVC / AV1) é como a imagem é comprimida, 1080p é a resolução, e o bitrate decide a nitidez e o tamanho do arquivo. Saber isso basta para escolher releases."
category: "Legendas e vídeo: o básico"
order: 220
date: 2026-09-20
lang: pt-BR
---

Um arquivo de vídeo é, na verdade, várias coisas empacotadas juntas: **imagem**, **som**, **legendas** e a **caixa** que as contém. A sequência de abreviações no nome de um release diz qual tipo de cada um foi usado.

## Contêiner: mkv e mp4 são caixas

A extensão do arquivo indica o **contêiner**, o formato que reúne os fluxos de vídeo, as faixas de áudio, as faixas de legenda e os capítulos. Ela não diz nada sobre a qualidade da imagem.

- **MKV** (Matroska): aceita de tudo, qualquer quantidade de faixas de áudio e de legenda, fontes anexadas, capítulos. Os BDRips de anime e os releases de fansubs são quase todos mkv.
- **MP4**: o mais compatível (celulares, navegadores e TVs o reproduzem diretamente), mas o suporte a legendas é fraco e só alguns formatos de legenda cabem dentro. Vídeos de streaming e de sites online são em sua maioria mp4.
- **WebM**: um mkv enxuto para a web, que contém apenas codecs abertos como VP9 / AV1.

O mkv e o mp4 da mesma série podem ter a imagem idêntica; só a caixa muda.

## Codec: H.264, HEVC e AV1 são métodos de compressão

O vídeo bruto é grande demais para armazenar; um **codec** é o algoritmo que o reduz. Codecs mais novos geram arquivos menores com a mesma qualidade, mas exigem mais CPU / GPU para decodificar.

| Codec | Também conhecido como | Observações |
|---|---|---|
| H.264 | AVC, x264 | Antigo e universal; todo dispositivo o decodifica por hardware |
| H.265 | HEVC, x265 | 30–40% menor que o H.264 com a mesma qualidade; o padrão dos BDRips |
| AV1 | — | Menor ainda, aberto e livre de royalties; dispositivos mais antigos não conseguem decodificá-lo |

**x264 / x265** no nome de um release são os nomes dos codificadores e significam H.264 / HEVC. **Hi10P / 10-bit** quer dizer que cada componente de cor é armazenado com 10 bits, de modo que os gradientes (céus, sombras) não apresentam faixas; os codificadores de anime adoram, mas celulares antigos podem não ter decodificação por hardware para H.264 de 10 bits e travar.

## Resolução: 1080p, 720p, 4K

As dimensões em pixels da imagem. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; o p significa progressivo, e o i de **1080i** significa entrelaçado, comum em gravações de TV.

Observe que a maior parte dos animes japoneses é, na verdade, produzida em algum ponto entre 720p e 900p, e o «Blu-ray 1080p» é ampliado: um BDRip em 720p geralmente é mais do que suficiente para assistir; o 1080p traz principalmente estabilidade de imagem e legendas mais nítidas.

## Bitrate: nitidez e tamanho

O **bitrate** é a quantidade de dados por segundo gasta com a imagem, em Mbps. Com o mesmo 1080p, um stream de 2 Mbps e um BDRip de 15 Mbps têm aparência visivelmente diferente: cenas escuras que viram uma pasta e movimentos rápidos que se quebram em blocos são ambos sinais de bitrate insuficiente.

Tamanho do arquivo ≈ bitrate × duração: um episódio de 24 minutos tem algumas centenas de MB como WEB rip de streaming e um ou dois GB como BDRip, e toda a diferença é o bitrate.

## Taxa de quadros: 23,976 e 24

Quadros por segundo. O anime é quase sempre **23,976 fps** (herança dos padrões de TV); alguns releases indicam 24. A diferença é de 0,1%, mas se uma legenda foi feita para a outra taxa de quadros, ela **se desloca vários segundos ao longo de um episódio**, uma das causas comuns de [legendas dessincronizadas](/faq/subtitle-sync.pt-BR).

## Áudio: FLAC, AAC, 2.0 / 5.1

- **FLAC**: sem perdas, comum em BDRips, grande; **AAC / Opus**: com perdas, usado em streaming e em encodes pequenos; **AC3 / DTS**: formatos surround mais antigos.
- **2.0** é estéreo, **5.1** é surround. Um mkv pode conter tanto a faixa em japonês quanto a dublagem em inglês, alternadas no player.

Para aprender japonês, só importa a faixa original em japonês; o formato não faz diferença.

## Um exemplo

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Contêiner mkv, 1080p, 10 bits (Ma10p), HEVC (x265), áudio FLAC sem perdas. Veja mais sobre as outras partes do nome de um release em [como ler nomes de releases](/faq/release-names.pt-BR).

## O que importa para o Fushi

O player do Fushi é baseado no libmpv e reproduz praticamente todos os contêineres e codecs acima. O que merece atenção ao escolher um release são as **legendas**: há uma faixa de texto em japonês no mkv, há um `.srt` / `.ass` ao lado? Veja [legendas externas, embutidas e gravadas na imagem](/faq/subtitle-types.pt-BR).
