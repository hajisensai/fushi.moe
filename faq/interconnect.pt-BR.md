---
title: "Como conecto o celular e o PC com o Fushi Interconnect e uso a biblioteca do PC no celular?"
description: "Ative \"Serviço host\" no PC, toque no PC encontrado em \"Pareamento e dispositivos\" no celular (ou escaneie o QR code de pareamento do PC) e clique em Permitir no PC — pareado, e continua funcionando mesmo longe de casa. O celular passa a poder transmitir os animes, livros e mangás do PC, consultar palavras com os dicionários e a biblioteca de pronúncia do PC, enviar cartões para a revisão do Fushi (ou o Anki) do PC, e o progresso é sincronizado nos dois sentidos."
category: "Instalação e configuração"
order: 55
date: 2026-11-30
lang: pt-BR
---

O Fushi Interconnect é **uma conexão direta entre os seus próprios dispositivos** (pela rede local em casa, e ele consegue alcançar o PC quando você está fora): um dispositivo atua como **host** (compartilha a biblioteca) e os outros se conectam a ele como **clientes**. A configuração mais comum é o PC como host — os animes, livros, mangás, o pacote de dicionários de 9,5 GB e a biblioteca de revisão ficam todos lá — e o celular como cliente: assistir na cama, consultar palavras na rua, com os cartões indo para a revisão do Fushi do PC (ou para o Anki do PC, se você usa o Anki), e progresso e estatísticas andando juntos.

Um dispositivo pode ser host ou cliente em um dado momento, não os dois. O Interconnect e o backup na nuvem (Google Drive / WebDAV…) são canais separados e podem funcionar ao mesmo tempo.

## Antes de começar

- Para o primeiro pareamento, o ideal é que celular e PC estejam na **mesma rede Wi-Fi / LAN** (também é possível parear entre redes diferentes; veja "Fora da mesma rede local" abaixo).
- Os dois com o Fushi na mesma versão principal; uma versão antiga recebe a mensagem "O outro dispositivo é muito antigo".
- O host normalmente é um computador que fica ligado (Windows / macOS / Linux) ou um [servidor Fushi](/faq/server.pt-BR); celulares e tablets (Android / iOS) se conectam como clientes.

## Passo 1: ative o serviço host no PC

No PC: **Configurações → Fushi Interconnect**

1. Ative **Ativar interconexão**.
2. Abra **Serviço host** e ative **Ativar servidor de sincronização**. A porta padrão é **38765**, e um dispositivo que atua como host pela primeira vez ativa **Criptografia de interconexão (HTTPS/TLS)** por padrão — deixe ativada; recursos como "minerar para o host" e "sincronizar a configuração do serviço host" dependem dela.
3. Quando o status mostrar "Em execução · porta 38765", está pronto. O Windows exibe um aviso do firewall na primeira vez — permita em redes privadas.

O host é o lado passivo: ele nunca precisa apertar "sincronizar"; quem conduz tudo são os clientes.

## Passo 2: pareie o celular

No celular: **Configurações → Fushi Interconnect → Ativar interconexão → Pareamento e dispositivos**

- A lista **Dispositivos na rede local**, no final, encontra os PCs da mesma rede que estão atuando como host — **toque no seu**;
- uma "Solicitação de pareamento" aparece no PC; clique em **Permitir**;
- o celular mostra "Pareado, token preenchido automaticamente". Pronto.

O PC agora aparece em "Pares adicionados" no celular, e o celular em "Dispositivos pareados" no PC. O pareamento é feito uma única vez; depois disso eles se conectam automaticamente.

**Pareamento por QR code / link / NFC**: no serviço host do PC, aperte **Mostrar QR code de pareamento** e, no celular, **Escanear QR code** — pareado, sem clicar em Permitir no PC e sem digitar endereço (o código vale por 5 minutos e pareia um dispositivo). Dispositivos que não conseguem escanear usam "Copiar link de pareamento" + "Colar link de pareamento". Um celular Android já pareado também pode **Gravar tag NFC**; os outros celulares então encostam na tag para iniciar o pareamento (o host ainda precisa confirmar).

**O PC não aparece na lista?** Normalmente o roteador está com isolamento de AP ativado, ou o firewall do PC bloqueia o mDNS. Adicione o endereço do par manualmente: descubra o IP do PC na rede local (Windows: `ipconfig`; macOS: Ajustes do Sistema → Wi-Fi → Detalhes) e digite no celular

```
https://192.168.1.23:38765
```

Use `https://` se o host estiver com TLS ativado e `http://` se não estiver (um `IP:porta` solto é tratado como http) — se errar, o Fushi avisa qual usar.

### Fora da mesma rede local (na rua, Tailscale, redes públicas…)

Depois de pareado, o celular aprende automaticamente todos os endereços do PC (LAN, IPv6, adaptadores virtuais como o Tailscale e qualquer endereço público que você informar), testa todos de uma vez a cada conexão e usa o que funcionar — sem troca manual:

- se o PC tem um endereço público ou um domínio de proxy reverso, informe-o em **Endereços públicos / de proxy reverso** no serviço host e os dispositivos pareados o adotam;
- se nenhum dos lados tem IP público, ative **Permitir conexões remotas por túnel P2P**: quando nenhuma rota direta funciona, o tráfego passa por um túnel P2P (usando os servidores de relay e descoberta do iroh; o vídeo pode ficar mais lento por um relay; também é possível informar relays próprios).

Para o primeiro pareamento entre redes, o mais fácil é o QR code de pareamento; também é possível informar um endereço que o celular alcance (por exemplo, os dois com [Tailscale](https://tailscale.com/)), o que acrescenta um passo — um **PIN**: depois que o PC clica em "Permitir", um PIN de 6 dígitos fica na tela dele; digite-o no celular. O PIN nunca trafega pela rede; ele existe para impedir que alguém se passe pelo seu dispositivo.

Na primeira conexão, o celular memoriza a impressão digital do certificado do PC; se o certificado mudar depois (você reinstalou o Fushi no PC), aparece "Certificado alterado" — se foi uma reinstalação sua, escolha "Limpar a impressão digital armazenada e confiar novamente" e pareie de novo.

## Passo 3: o que o celular já pode fazer

Não há mais nada para configurar no celular; as coisas simplesmente aparecem nos lugares certos:

**Usar o que está no PC**

- Vídeo, livros e mangá ganham, cada um, uma fonte **Fushi Interconnect** nas respectivas listas de fontes — é a biblioteca do PC: os vídeos são transmitidos, os livros abrem, o mangá (inclusive o mokuro que o PC já processou com OCR) pode ser lido.
- Quer offline? **Baixar para este dispositivo**.
- Com conexão fraca, ative **Transcodificar vídeo para pares** nas configurações de interconexão do PC: o PC recodifica em tempo real para um bitrate menor enquanto o celular reproduz os vídeos (requer o ffmpeg e usa a CPU do PC).
- **Mostrar entradas remotas**, nas configurações de Sincronização (ativado por padrão), exibe os livros e vídeos que o PC tem e o celular não como cartões provisórios com um selo de nuvem, direto na estante — toque para transmitir ou baixar.

**Usar os dicionários e o áudio do PC**

- **Consultar → Servidores de dicionário**: escolha o PC pareado, e as palavras que o celular não encontra localmente são consultadas no PC. Sem o pacote de 9,5 GB no celular, mas com todos os dicionários instalados no PC à disposição.
- **Gerenciar fontes de áudio → Fushi Interconnect**: as pronúncias das palavras vêm da biblioteca local de pronúncia do PC.

**Os cartões vão para o PC**

- Ative **Minerar para dispositivo pareado** em **Fushi Interconnect → Delegar ao dispositivo pareado** no celular (o mesmo interruptor também está nas configurações de criação de cartões) e defina "Salvar em" como a [revisão do Fushi](/faq/srs.pt-BR) do PC (ou o Anki do PC, se você usa o Anki): os cartões criados no celular passam pelo PC e usam o baralho e as configurações de campos do PC. Não precisa de AnkiDroid / AnkiMobile no celular; se o PC estiver offline, os cartões ficam na fila no celular.
- O mecanismo de OCR de mangá também pode ser delegado ao **servidor Fushi Interconnect pareado**, de modo que o celular não baixa modelo nenhum.

**Deixe o PC fazer o trabalho**

- Aponte "Baixar em" / "Baixar no dispositivo" de um download para o PC e animes, livros etc. serão baixados lá; o [download por IA](/faq/ai-download.pt-BR) também pode ser delegado ao PC.
- Os galgames do PC podem ser [transmitidos para um celular Android](/faq/galgame.pt-BR) para jogar e consultar palavras.

**Progresso e estatísticas sincronizam sozinhos**

- Posição de leitura / reprodução, tempo de leitura e de vídeo, contagens de consultas e de cartões criados, palavras e frases favoritas são **mesclados nos dois sentidos** ("Sincronização automática" na página do Fushi Interconnect faz a mescla; "Compartilhar estatísticas" e "Compartilhar favoritos" em "Compartilhar com dispositivos pareados" vêm ativados por padrão).
- Desde a 3.4.0, o mangá dividido em capítulos (o tipo baixado de fontes online) sincroniza o progresso por capítulo, e os livros em PDF sincronizam junto com o progresso de leitura; itens de fontes online e livros transmitidos também sincronizam entre dispositivos.
- Se você usa a revisão do Fushi, a tela inicial da revisão mostra as árvores de baralhos dos seus dispositivos pareados; a biblioteca de revisão viaja com a sincronização e, após a atualização para o protocolo 4, todos os dispositivos e o servidor precisam estar na 3.4 para continuar sincronizando — veja [Posso revisar sem o Anki?](/faq/srs.pt-BR).
- Sua **biblioteca de músicas** também pode ser compartilhada com seus outros dispositivos pela interconexão, para que outro dispositivo toque as músicas do host.

**Do celular para o PC**

- **Upload para par da interconexão** tem quatro interruptores — enviar arquivos de livro / mangá / audiolivro / vídeo — **todos desativados por padrão**: marque os que você quer enviar do celular para o PC; as linhas de dicionários, bancos de áudio locais e fontes do mesmo grupo são enviadas ou baixadas manualmente.
- **Usar a interconexão como backend de backup**: aponte o canal de backup na nuvem para o PC em vez de um drive na nuvem.

## O PC também pode ser cliente

Os papéis não são fixos: o desktop como host, o notebook como cliente, e o notebook transmite os animes do desktop e usa os dicionários dele do mesmo jeito. A única regra é que um dispositivo não pode ser host e se conectar a outro host ao mesmo tempo — desative o serviço host antes de trocar de papel.

## Sem um PC sempre ligado? Use o servidor headless

Em um NAS / servidor doméstico / VPS você pode executar o [fushi_server](/faq/server.pt-BR): um host Fushi sem interface gráfica, com WebUI; celulares e PCs se conectam a ele como clientes. O pareamento é o mesmo (Configurações → Fushi Interconnect → Pareamento e dispositivos → adicione `<host>:38765` manualmente; o PIN aparece no terminal dele e na página "Pareamento" da WebUI), e ele pode assumir o OCR de volumes inteiros de mangá, a transcrição de legendas, downloads e assinaturas de anime, downloads de novels / mangás / audiolivros e o download por IA, além de hospedar uma biblioteca de audiolivros.

## Situações comuns

- **Dispositivos na rede local fica dizendo "Nenhum dispositivo encontrado"**: confirme que é o mesmo Wi-Fi e que o serviço host do PC realmente mostra "Em execução"; isolamento de AP / redes de convidados bloqueiam a descoberta — digite o endereço manualmente.
- **O endereço manual não conecta**: a porta 38765 está bloqueada pelo firewall do PC? `https://` / `http://` correspondem ao interruptor de TLS do host?
- **Você alternou o interruptor de TLS do host**: os dispositivos pareados precisam parear de novo (a página do host avisa).
- **O vídeo remoto não carrega**: o par está online? Um PC em suspensão significa um host parado. Não conecta quando você está fora? Verifique se o host tem um endereço público informado ou o túnel P2P ativado.
- **Remover um dispositivo**: no host, **Serviço host → Dispositivos pareados → Remover**; no cliente, exclua-o em "Pares adicionados".
- **"Parear novamente"**: todo dispositivo na lista de pares tem esse botão; se o token quebrar, um toque executa o pareamento de novo.
