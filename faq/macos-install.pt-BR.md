---
title: "Como instalo o Fushi no macOS? Ele roda em Macs com Intel?"
description: "O Fushi para macOS só oferece suporte a Apple Silicon (série M) e exige macOS 13.4 ou posterior; Macs com Intel não são mais suportados. Descompacte o download, arraste para Aplicativos e, se o Gatekeeper bloquear a primeira abertura, clique em «Abrir Mesmo Assim» em Privacidade e Segurança. Depois ele se atualiza sozinho, e assistir a animes, ler, consultar palavras, criar cartões e revisá-los funcionam como nas outras plataformas."
category: "Instalação e configuração"
order: 41.3
date: 2026-11-30
lang: pt-BR
---

Confira primeiro o seu chip: o Fushi para macOS **só oferece suporte a Apple Silicon** (M1 / M2 / M3 / M4 e outros chips da série M) — **Macs com Intel não são mais suportados**. Ele exige **macOS 13.4 ou posterior**.

Não sabe qual Mac você tem? Abra o menu Apple no canto superior esquerdo → «Sobre Este Mac». Se a linha «Chip» disser Apple M…, é Apple Silicon; se disser «Processador Intel …», é um Mac com Intel.

## Ainda posso instalar em um Mac com Intel?

Desde outubro de 2026, o próprio app do macOS e todos os componentes nativos que o acompanham (o P2P da interconexão, o motor BitTorrent integrado, a sincronização com o Anki, o ffmpeg reduzido, o runtime de extensões do Mihon e assim por diante) são compilados apenas para arm64, e o pipeline de lançamento tem uma verificação que garante que nenhuma outra arquitetura entre no app. As versões anteriores eram pacotes universais com código para Intel e Apple Silicon; essa linha foi encerrada. As versões novas não abrem em um Mac com Intel, e os scripts de compilação terminam com erro em um host Intel, então compilar por conta própria também não funciona.

A alternativa para quem tem um Mac com Intel é tornar outro dispositivo o principal: celulares e tablets ([Android](/faq/android-install.pt-BR) ou [iOS](/faq/ios-limits.pt-BR)) funcionam. Para uma biblioteca grande, mantenha-a em um PC com Windows ou no [servidor do Fushi](/faq/server.pt-BR) em um NAS e use a [interconexão do Fushi](/faq/interconnect.pt-BR) para navegar, transmitir e sincronizar o progresso pelo celular ou tablet. Note que a extensão de navegador do Fushi funciona em conjunto com o app Fushi para desktop em execução na mesma máquina (as consultas usam os dicionários do app), então ela também não ajuda em um Mac com Intel; veja [Como consulto palavras no navegador?](/faq/browser-lookup.pt-BR)

## Etapas de instalação

1. Na [página de download](/pt-br/download), escolha «Estável» ou «Depuração» (veja [Versões estável, beta e de depuração](/faq/channels.pt-BR)) e clique em «Baixar» na linha do macOS. Essa linha diz «Somente Apple Silicon (série M)»; você recebe um `.zip`, cujo SHA-256 é verificado quando o download termina.
2. Dê um clique duplo no zip para extrair `fushi.app`. **Arraste-o para a pasta Aplicativos** antes de abrir, em vez de executá-lo a partir de Downloads: as atualizações dentro do app o substituem onde quer que ele esteja, e Aplicativos é o lugar mais simples para isso.
3. A primeira abertura inicia o assistente de boas-vindas: escolha idioma e tema, selecione recursos, instale o pacote recomendado e escolha «Como revisar». O padrão é **Revisão do Fushi**: não há mais nada a instalar, e os cartões que você cria vão direto para a revisão; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR)
   - **Se preferir continuar com o Anki**: clique em «Usar o Anki em vez disso…» nessa etapa, e a etapa seguinte conecta o Anki e escolhe um baralho e um tipo de nota (em um Mac, isso significa Anki para desktop + o complemento AnkiConnect; veja [Como conecto o Anki?](/faq/anki.pt-BR)).

As versões mais recentes no GitHub Releases também trazem, ao lado do zip, um `.dmg` com o mesmo nome: abra-o e arraste fushi.app para o ícone de Aplicativos ao lado. Ele instala o mesmo app.

## «A Apple não pôde verificar…» na primeira abertura: e agora?

A versão para macOS ainda não é notarizada pela Apple (ela é assinada ad hoc), então o Gatekeeper bloqueia a primeira abertura com «A Apple não pôde verificar se “fushi.app” está livre de malware que possa danificar o Mac ou comprometer sua privacidade». O pacote não está quebrado; basta permitir uma vez, de uma destas duas formas:

1. Arraste fushi.app para Aplicativos e dê um clique duplo uma vez (ele será bloqueado). Depois abra **Ajustes do Sistema → Privacidade e Segurança**, role para baixo, encontre fushi, clique em «Abrir Mesmo Assim» e confirme.
2. Ou execute isto no Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Depois, dê clique duplo como de costume.

Só é preciso fazer isso uma vez; as atualizações posteriores dentro do app não precisam disso de novo. O dmg inclui um arquivo «打开说明 How to open.txt» com os mesmos passos.

## Quais permissões do sistema ele precisa?

O Fushi só pede quando você usa o recurso que as exige; se você não os usar, não precisa conceder nenhuma:

- **Acessibilidade**: a consulta fora do app (selecionar texto em outro app e pressionar o atalho para consultá-lo) precisa ler o texto selecionado em outros apps, então ative o Fushi em «Privacidade e Segurança → Acessibilidade». Sem isso, o atalho só consulta o texto da área de transferência. Veja a [consulta global](/faq/global-lookup.pt-BR) para saber como usar.
- **Gravação de Tela**: o OCR de tela da bolinha flutuante exige que o Fushi esteja permitido em «Ajustes do Sistema → Privacidade e Segurança → Gravação de Tela».

Essas permissões persistem após as atualizações dentro do app, então você não precisa marcá-las de novo a cada atualização.

## Atualizações e outras observações

- **Atualizações dentro do app**: **Configurações → Sistema e sobre → Atualizações do app** permite trocar o «Canal de atualização», escolher uma «Fonte de download preferida» e «Verificar atualizações». Com «Instalar atualizações automaticamente» ativado, uma versão nova é baixada, substitui fushi.app em `/Applications` e reabre; se a substituição falhar, ele volta para a versão antiga, então você nunca fica com um app meio instalado que não abre.
- **Atualizar de uma versão antiga exige uma etapa manual**: quando as versões passaram a ser só para Apple Silicon, o nome do pacote mudou de `-macos.zip` para `-macos-arm64.zip`. O atualizador das versões antigas só reconhece o nome antigo, então pode dizer «Você está na versão mais recente». Nesse caso, baixe a versão nova uma vez na página de download e coloque-a em Aplicativos por cima da antiga; a partir daí as atualizações automáticas funcionam normalmente.
- **Local de armazenamento dos dados**: no desktop, **Configurações → Armazenamento → Local de armazenamento** move livros, mangás, dicionários e o banco de dados para um disco externo ou outra pasta, e o Fushi migra junto os caminhos guardados no banco de dados. O pacote recomendado tem cerca de 9,5 GB, então vale considerar isso se o disco interno do seu Mac for pequeno.
- **A captura de galgames é só para Windows**: em um Mac, a página «Jogos» é um cliente de streaming: ela pode iniciar jogos em um PC com Windows pareado e transmiti-los; veja [streaming de jogos](/faq/game-streaming.pt-BR).

Para outras plataformas, veja [Como instalo o Fushi no Windows?](/faq/windows-install.pt-BR) e [Como instalo a versão para iOS, e por que faltam alguns recursos?](/faq/ios-limits.pt-BR); para todas as diferenças entre plataformas, veja [Quais plataformas são suportadas?](/faq/platforms.pt-BR)
