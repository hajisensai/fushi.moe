---
title: "O que é o servidor Fushi (fushi_server) e como implantá-lo em um NAS ou servidor Linux?"
description: "O fushi_server é um host do Fushi sem interface gráfica, com uma interface web de administração (WebUI), pensado para NAS, servidor doméstico ou VPS. Depois que o celular e o computador são pareados com ele pelo Fushi Interconnect, eles podem transmitir seus animes, livros e mangás, consultar palavras nos dicionários dele e delegar a ele OCR de mangá, reconhecimento de legendas (ASR), downloads de anime e a revisão do Fushi. Há uma imagem Docker oficial; os passos de implantação no Linux e do systemd estão incluídos."
category: "Instalação e configuração"
order: 56
date: 2026-11-30
lang: pt-BR
---

O jeito habitual de usar o [Fushi Interconnect](/faq/interconnect.pt-BR) é "computador como host, celular como cliente". O problema é que o computador precisa ficar ligado: você está na rua, quer assistir ao anime que está no computador de casa, e ele entrou em suspensão. O **fushi_server** foi feito exatamente para isso: um processo host do Fushi sem interface gráfica, que roda em um NAS, servidor doméstico ou VPS e fica online 24 horas por dia.

Ele executa o **mesmo** código de host de interconexão que o Fushi para desktop usa quando atua como host. Por isso, o Fushi no celular ou no computador não precisa de nenhuma configuração extra: basta parear uma vez e, nas suas listas de fontes, ele aparece como um computador com o serviço de host ativado.

## O que ele faz

| Recurso | Descrição |
|---|---|
| **Host da biblioteca de mídia** | Varre as pastas de vídeo, livros, mangá e audiolivros do servidor; os clientes navegam, transmitem e sincronizam o progresso. Também pode armazenar pacotes de dicionários |
| **OCR de volumes inteiros de mangá** | Um cliente envia um volume de mangá; o servidor faz a detecção e o reconhecimento e devolve resultados em mokuro, de modo que o celular nunca baixa um modelo |
| **Reconhecimento de legendas (ASR)** | Transcreve uma faixa de áudio, ou um vídeo no servidor, em legendas SRT (com tempos por palavra); veja [fala para legendas](/faq/asr-subtitles.pt-BR) |
| **Downloads no servidor** | Motor BitTorrent integrado (ou um qBittorrent externo); animes, novels, mangás e audiolivros ficam no servidor e são adicionados à biblioteca automaticamente |
| **Assinaturas de conteúdo** | As assinaturas de séries em exibição ficam no servidor e são verificadas por ele (em sites BT / Torznab que você mesmo adiciona — o Fushi não tem sites BT integrados), então novos episódios continuam chegando com o celular desligado |
| **OCR de tela** | Um cliente envia uma captura de tela e recebe de volta o texto reconhecido, linha por linha |
| **Consulta remota** | Com o motor de dicionários incluído, palavras que o cliente não encontra localmente podem ser consultadas no servidor |
| **Revisão do Fushi** | Mantém a coleção de revisão do Fushi dos seus dispositivos pareados: os celulares podem usar a "revisão remota", e os baralhos RWKV também são agendados com RWKV no servidor. Um endpoint opcional compatível com AnkiConnect permite que o Yomitan e outros adicionem cartões à biblioteca de revisão (desativado por padrão). Escolha quais perfis atender na página de revisão da WebUI |
| **Entrega ao Anki** | Cartões criados em um celular sem Anki podem ser gravados no Anki pelo servidor e sincronizados com um servidor de sincronização do Anki (requer o componente de sincronização do Anki incluído) |
| **WebUI** | Reconstruída em M3E desde a 3.4.0. No navegador: status, PIN de pareamento, pastas da biblioteca, uploads, tarefas e downloads, modelos, configurações, logs |

O que ele **não** faz: não há biblioteca de jogos nem streaming de jogos; não há reprodução de pronúncia de palavras (os bancos de áudio locais só ficam armazenados lá para outros dispositivos buscarem); não há interface de descoberta — as assinaturas são criadas na página de descoberta de um cliente, ou na WebUI por termo de busca; e ainda não há biblioteca de música (não existe um `kind` `music`).

## Downloads e requisitos

Os pacotes de lançamento estão no repositório separado do GitHub [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

O número de versão é o mesmo do app Fushi, e os três canais são publicados automaticamente junto com o app: as versões finais são marcadas como Latest, as betas são pré-lançamentos e as builds de depuração ficam no lançamento contínuo `debug-rolling`. **Ao migrar para a 3.4, atualize o servidor junto com o app** — a biblioteca de revisão passou para o protocolo 4, e um servidor mais antigo não consegue mais sincronizar com ela.

Requisitos da máquina de destino:

- **Linux x86-64 com glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 ou posterior). O motor BitTorrent integrado e o onnxruntime (versão CPU) usado para OCR / ASR vêm no pacote, então não é preciso instalar libtorrent nem libssl.
- **ffmpeg / ffprobe**: usados para quadros de capa de vídeo, decodificação de áudio para ASR e remux após downloads. Se não estiverem no PATH, defina os caminhos `ffmpeg:` / `ffprobe:` no arquivo de configuração.
- **Opcional** `avahi-utils`: com o `avahi-publish` disponível, o servidor se anuncia na rede local e os celulares o encontram automaticamente; sem ele, ainda é possível parear digitando o endereço.

Vai rodar no meu NAS? Um NAS x86-64 serve, desde que possa oferecer um ambiente Linux com glibc ≥ 2.35 — o próprio sistema, ou uma máquina virtual ou contêiner Debian 12 / Ubuntu 22.04+ que você crie no NAS e no qual descompacte o pacote. Você também pode usar a imagem Docker oficial (veja a próxima seção). **NAS com ARM e Raspberry Pi não têm pacote pré-compilado, e a imagem Docker é somente amd64**; compile você mesmo com o Dart SDK (≥ 3.8) executando `dart pub get` e `dart build cli` em `packages/fushi_server` no código-fonte (não `dart compile exe` — ele não consegue incluir o sqlite3).

## Implantação com Docker

Cada lançamento publica a imagem oficial `ghcr.io/hajisensai/fushi-server` (somente linux/amd64, baseada em Debian, com ffmpeg / ffprobe / 7z incluídos). As tags seguem os canais: versões finais `latest` (mais `x.y.z` / `x.y` / `x`), betas `beta`, builds de depuração `debug`.

Em `packages/fushi_server/docker/` no código-fonte há uma configuração do Compose: copie `.env.example` para `.env`, preencha `PUID` / `PGID`, as portas e as pastas de configuração e mídia, defina `FUSHI_IMAGE` como `ghcr.io/hajisensai/fushi-server:latest` e execute `docker compose up -d`. Pontos principais:

- Todos os dados ficam no volume `/config` (o arquivo de configuração e `data/`), então essa única pasta é tudo o que você precisa copiar; monte sua mídia em `/media` e adicione bibliotecas na WebUI pelos caminhos dentro do contêiner (como `/media/anime`).
- O `admin_token` da primeira execução e o PIN de pareamento são exibidos em `docker compose logs fushi-server`.
- O contêiner não se anuncia na rede local; para parear, informe `<endereço do host>:38765` no Fushi.
- Para atualizar, baixe a nova imagem e recrie o contêiner; as atualizações remotas pelo app são recusadas dentro do contêiner. Depois que uma versão mais nova atualiza o banco de dados, não é possível voltar a uma imagem mais antiga, então faça backup de `/config` antes de trocar de versão.

Para Unraid, Synology e TrueNAS SCALE, consulte `docker/README.md` no código-fonte.

## Implantação no Linux

### 1. Descompactar e inicializar

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Editar o arquivo de configuração

Abra `fushi_server.yaml`. A parte principal é `libraries` — onde ficam seus animes, livros e mangás:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` pode ser `video`, `book`, `manga` ou `audiobook`. As pastas de mangá reconhecem volumes `.mokuro`, volumes de arquivo único (cbz / zip / cbr / rar / cb7; a família rar requer o 7-Zip) e pastas simples de imagens — PDF ainda não é suportado. Uma biblioteca de audiolivros trata cada pasta que contém áudio como um livro, opcionalmente com um EPUB / legendas.

A raspagem de animes (capas, sinopses, informações de episódios) usa as mesmas fontes de metadados do app (AniDB como fonte principal padrão, TMDB como complemento), mas o servidor **não tem a chave TMDB integrada do app** — para usar o TMDB, coloque sua própria `tmdb_api_key` na configuração. Para saber o que é a raspagem, veja [raspagem de animes](/faq/scraping.pt-BR).

### 3. Iniciar e fazer a primeira varredura

```bash
bin/fushi_server serve --scan
```

O terminal exibe a porta de interconexão, a impressão digital TLS e o endereço da WebUI. Abra `https://<endereço do servidor>:38780/` em um navegador (o certificado é autoassinado, então o navegador avisa uma vez) e entre na WebUI com o `admin_token` do arquivo de configuração. Esqueceu o token? Execute `fushi_server admin reset-token`.

### 4. Iniciar com o sistema (systemd)

Crie `/etc/systemd/system/fushi_server.service`:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Depois execute `systemctl enable --now fushi_server`.

## Conectando o celular e o computador

No Fushi do celular ou do computador: **Configurações → Fushi Interconnect → Ativar interconexão → Pareamento e dispositivos**. Se o servidor aparecer na rede local, toque nele; se não, adicione manualmente o endereço `https://<endereço do servidor>:38765`. O servidor não tem pop-up em que tocar em "Permitir", então o pareamento usa um PIN: o PIN de 6 dígitos aparece no terminal do servidor e na página "Pareamento" da WebUI — digite-o no Fushi e pronto.

Depois disso, o cliente funciona exatamente como com um computador host: as fontes de vídeo / livros / mangá ganham uma fonte Fushi Interconnect; defina "Baixar no dispositivo" nas configurações de download como o servidor e os downloads de anime irão para o NAS; escolha a opção "Servidor de interconexão" como motor de OCR de mangá e o servidor pareado faz o trabalho, sem nada para baixar no celular.

Para acessar sua casa quando estiver fora: no cartão "Acesso remoto" da página de Configurações da WebUI, informe um endereço público / de proxy reverso / DDNS (`public_urls`) ou ative o túnel P2P (`p2p`). Os dispositivos pareados descobrem esses endereços automaticamente; ao salvar, o efeito é imediato, sem reiniciar.

## Gerenciamento no dia a dia

- **WebUI**: status, pareamento, pastas raiz das bibliotecas, uploads (em partes e retomáveis, com uma cota acumulada padrão de 50 GB para que não seja usado como armazenamento em nuvem), tarefas, downloads, assinaturas, modelos, configurações e logs ficam todos aqui. Alterações na porta, no TLS, no endereço de bind ou nas configurações de torrent exigem reiniciar o `serve`.
- **Linha de comando**: `fushi_server status` resume bibliotecas e pareamentos, `fushi_server pair ls` / `pair revoke <peerId>` gerenciam os dispositivos pareados, e `fushi_server models pull <language|ocr>` baixa antecipadamente os modelos de ASR / OCR. Para operar um servidor em execução, use `fushi_server ctl …` (por exemplo, `ctl scan` para varrer de novo, `ctl dl` para a fila de downloads, `ctl logs -f` para acompanhar os logs); comandos offline que abrem o banco de dados diretamente são recusados enquanto o `serve` está em execução, para que gravações simultâneas não o corrompam.
- **Backup e restauração**: com o serviço parado, `fushi_server backup create -o <arquivo>` grava um zip de backup do servidor inteiro (banco de dados, biblioteca de revisão, configuração, pareamentos e identidade TLS; livros e downloads também por padrão, `--no-documents` mantém apenas configurações e estado); com ele em execução, use `fushi_server ctl backup create`. Para restaurar, pare o serviço e execute `fushi_server backup restore <arquivo> --yes`; os dados atuais são movidos para o lado, não apagados. O backup contém credenciais como o `admin_token`, então guarde-o com o mesmo cuidado de uma chave.
- **Aceleração por GPU**: o pacote inclui a versão CPU do onnxruntime. Com uma placa NVIDIA, você pode trocar pela versão GPU (≥ 1.22, com CUDA 12.x + cuDNN 9), apontar `onnxruntime_library` para ela na configuração e, após reiniciar, `fushi_server models status` mostra `cuda`; se a detecção falhar, ele volta automaticamente para a CPU.

## Perguntas frequentes

- **Meu celular não encontra o servidor**: normalmente o avahi não está instalado, ou o roteador tem isolamento de AP / rede de convidados. Basta digitar `https://<IP>:38765` manualmente.
- **O TMDB está sempre indisponível**: o servidor não tem chave integrada; defina `tmdb_api_key` na configuração você mesmo e reinicie.
- **Roda no Windows?** Sim, existe um pacote `windows-x64`; mas um servidor doméstico sempre ligado costuma ser Linux / um NAS, por isso esta página usa o Linux.
- **Qual a diferença para o Fushi desktop como host?** Os recursos de host — biblioteca de mídia, interconexão, downloads — são o mesmo código; o servidor acrescenta uma WebUI e uma linha de comando e foi feito para ficar sempre ligado, mas não tem interface gráfica, biblioteca de jogos nem streaming de jogos.
- Para a lista completa de opções de configuração e comandos, veja o [README do fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) no código-fonte. Para mover e fazer backup dos dados, veja [Como faço backup e migro meus dados?](/faq/backup.pt-BR)
