---
title: "Como instalar o Fushi no Android? Qual arquitetura de APK escolher?"
description: "No Android, baixe o APK Android (arm64), que serve para quase todos os celulares, no Android 8.0 ou superior. Aparelhos antigos de 32 bits usam arm32, emuladores e tablets x86 usam x86_64, e o canal de depuração tem um único pacote arm64. Depois disso o app verifica atualizações e escolhe o pacote certo para o seu aparelho, e você já pode assistir a animes, ler light novels, consultar palavras, criar cartões e revisá-los."
category: "Instalação e configuração"
order: 41.2
date: 2026-11-30
lang: pt-BR
---

O Fushi para Android não está em nenhuma loja de apps; você baixa o APK na [página de download](/pt-br/download) e o instala. O mínimo é **Android 8.0 (API 26)**; sistemas mais antigos não conseguem instalá-lo (a versão 3.4.1 elevou o requisito do Android 7.0; aparelhos com Android 7.x ficam nas versões anteriores).

## Qual APK devo baixar?

Em "Estável", a página de download tem três linhas para Android. Elas diferem apenas na arquitetura da CPU:

| Linha na página de download | O nome do arquivo termina em | Para quem é |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | A maioria dos celulares |
| Android (arm32) | `-armeabi-v7a.apk` | Aparelhos antigos de 32 bits |
| Android (x86_64) | `-x86_64.apk` | Emuladores / tablets x86 |

Se não tiver certeza, escolha **arm64**: celulares, tablets e a maioria dos leitores e-ink dos últimos anos são ARM de 64 bits. Só se ele não instalar (o sistema diz que é incompatível com o aparelho, falha ao analisar o pacote etc.) tente o arm32. Se você usa o Fushi em um emulador Android no PC, escolha x86_64.

Mude para "Depuração" e o Android tem **um único pacote arm64** (nome de arquivo terminando em `-debug.apk`), então não há o que escolher; aparelhos antigos de 32 bits e emuladores x86 não conseguem instalar a versão de depuração e devem usar o pacote estável correspondente. Para a diferença entre os canais, veja [Versões estável, beta e de depuração](/faq/channels.pt-BR).

## Passos de instalação

1. Abra a [página de download](/pt-br/download) no navegador do celular e clique em "Baixar" na linha certa. A página baixa em partes paralelas e confere o SHA-256; "SHA-256 verificado" significa que o arquivo está completo. Em uma conexão lenta, use o "link direto do GitHub" ao lado; veja [O download está lento ou não abre](/faq/download.pt-BR). Você também pode baixar no computador e copiar para o celular.
2. Abra o APK baixado. Na primeira vez que você instala um app a partir de um navegador ou gerenciador de arquivos, o sistema pede permissão para "instalar apps desconhecidos"; siga o aviso para ativar, volte e toque em Instalar. A redação varia entre fabricantes, e alguns fazem uma verificação de segurança extra: escolha continuar a instalação.
3. Abra o Fushi. A primeira inicialização começa o assistente de introdução: escolha o idioma da interface e o tema, selecione os recursos desejados, baixe o pacote recomendado e escolha "Como revisar" (o padrão é **Revisão do Fushi**: nada mais para instalar, e os cartões que você cria vão direto para a revisão; para continuar usando o Anki, toque em "Usar o Anki em vez disso…" e conecte o AnkiDroid). Veja [Fechei o assistente de introdução no meio. Como reabri-lo?](/faq/onboarding.pt-BR)

O pacote recomendado (dicionários de japonês + biblioteca de áudio de pronúncia em japonês / inglês) tem cerca de 9,5 GB. Antes de baixá-lo no celular, confira se há espaço e, de preferência, esteja no Wi-Fi. Se você estuda outro idioma, pode pular essa etapa e importar seus próprios dicionários; veja [Serve só para japonês?](/faq/languages.pt-BR)

## Como funcionam as atualizações no Android?

Você não precisa voltar à página de download toda vez. O Fushi verifica novas versões sozinho; em **Configurações → Sistema e sobre → Atualizações do app** há:

- **Canal de atualização**: Estável / Beta / Depuração.
- **Fonte de download preferida**: Automático (recomendado) / Espelho Cloudflare / GitHub direto; se a escolhida estiver indisponível, ele usa outra automaticamente.
- **Verificar atualizações**: verifica agora; "Ver changelog" mostra o que mudou em cada versão.
- **Instalar atualizações automaticamente**: quando ativado, uma nova versão é baixada e o instalador é aberto automaticamente.

As atualizações dentro do app **escolhem o pacote da arquitetura do seu aparelho**: se você tem o arm64 instalado, continua recebendo o arm64, nunca o errado. Na primeira vez que você atualiza de dentro do app, o sistema mostra "Permitir instalar atualizações": o Android exige que cada app que instala APKs seja autorizado separadamente. Permita que o Fushi instale apps nas configurações do sistema, volte e toque em "Tentar instalação novamente".

## Funciona em tablets e leitores e-ink?

Sim. Tablets Android usam o mesmo APK; o layout se adapta à largura da tela, então tanto animes na horizontal quanto a leitura em duas colunas funcionam. Com um teclado ou controle conectado, você navega pela maioria das páginas com as setas e confirma.

Em leitores e-ink baseados em Android (Boox, iReader e similares), para light novels e mangás vá em **Configurações → Aparência → Tema** e ative "Modo e-ink": um tema totalmente preto e branco, sem animações e com destaques em linha, que reduz o efeito fantasma quando a tela e-ink é atualizada. As configurações de consulta também têm "Rolagem instantânea do pop-up"; juntos, eles reduzem muito as atualizações. Esses aparelhos também são, em sua maioria, ARM de 64 bits, então use o pacote arm64; alguns modelos mais antigos são de 32 bits: mude para o arm32 se ele não instalar.

## Perguntas comuns e armadilhas

- **Não é possível ter o estável e o de depuração instalados lado a lado.** São o mesmo app (mesmo nome de pacote): instalar o de depuração substitui o estável e mantém seus dados, e vice-versa.
- **Voltar para uma versão mais antiga não instala.** O Android não permite instalar um pacote com código de versão menor sobre um maior, então voltar de uma versão de depuração mais nova para uma estável mais antiga é recusado. A única saída é exportar um backup em **Configurações → Sincronização e backup**, desinstalar, instalar a versão mais antiga e importar o backup. É exatamente por isso que você deve exportar um backup antes de trocar de canal.
- **Desinstalar apaga seus dados.** No Android, o banco de dados do Fushi (progresso de leitura, registros de estudo, configurações) e os dicionários e livros importados ficam no armazenamento do próprio app e são apagados ao desinstalar; apenas os arquivos originais referenciados diretamente do armazenamento do celular, como vídeos, continuam onde estão. Sempre faça backup antes de desinstalar, ou deixe configurado o backup na nuvem / o [backup por interconexão](/faq/interconnect.pt-BR).
- **Onde fica a biblioteca**: por padrão no armazenamento interno do app, fora do alcance de gerenciadores de arquivos e apps de limpeza (o banco de dados sempre foi interno). A versão 3.4.0 colocou a biblioteca das novas instalações em `Android/data/…/files/data`, no armazenamento externo, uma pasta que gerenciadores de arquivos, computadores e apps de limpeza podem apagar por engano; desde a 3.4.1 ela volta a ser interna, e as instalações cuja biblioteca ainda está no externo recebem um aviso único na página inicial para movê-la de volta ao armazenamento interno, ou você pode movê-la depois em **Configurações → Armazenamento**. Para livros cujos arquivos já foram perdidos, importar novamente os arquivos originais os restaura no lugar desde a 3.4.2, com progresso e estatísticas intactos.
- **Abrir a partir de outros apps**: em um gerenciador de arquivos, navegador ou app de mensagens, use "Abrir com" o Fushi ou "Compartilhar" um EPUB / PDF / TXT / CBZ com o Fushi, e ele é importado e aberto imediatamente.
- **Qual revisão usar**: o padrão é a revisão integrada do Fushi; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR) **Se preferir continuar com o Anki**: no Android isso significa o AnkiDroid. Instale o AnkiDroid pela sua loja de apps primeiro, depois toque em "Usar o Anki em vez disso…" na introdução, ou mude "Destino da mineração" para Anki em **Configurações → Criação de cartões**, e conecte-o; veja [Como conecto o Anki?](/faq/anki.pt-BR)
- **Recursos exclusivos do desktop**: a captura de texto / voz de Galgame é exclusiva do Windows; no celular você pode jogar os jogos do seu PC por [streaming de jogos](/faq/game-streaming.pt-BR). Se a sua biblioteca é grande e você não quer importá-la de novo no celular, faça do computador um host da [Interconexão do Fushi](/faq/interconnect.pt-BR) e navegue e transmita pelo celular.

Para outras plataformas, veja [Como instalo o Fushi no Windows?](/faq/windows-install.pt-BR) e [Como instalo a versão para iOS e por que faltam alguns recursos?](/faq/ios-limits.pt-BR); para uma comparação de todas as plataformas, veja [Quais plataformas são compatíveis?](/faq/platforms.pt-BR)
