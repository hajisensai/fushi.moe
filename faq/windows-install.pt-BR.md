---
title: "Como instalar o Fushi no Windows? Instalador ou versão portátil?"
description: "No Windows, baixe o instalador fushi-…-windows-setup.exe. Ele não exige direitos de administrador, instala para o usuário atual, inclui a criação de cartões com áudio de Galgame e a consulta de texto na área de trabalho, e se atualiza sozinho de dentro do app. Aqui estão os passos de instalação, onde ficam seus dados, o que fazer com o SmartScreen e o que aconteceu com a versão portátil."
category: "Instalação e configuração"
order: 41.1
date: 2026-11-30
lang: pt-BR
---

Existe uma única forma recomendada de instalar o Fushi no Windows: na [página de download](/pt-br/download), clique em "Baixar" na linha do Windows, obtenha `fushi-<versão>-windows-setup.exe` e dê um clique duplo nele. A página de download descreve essa linha como "Inclui criação de cartões com áudio de Galgame e consulta de texto na área de trabalho" — a captura de texto e áudio de Galgame só existe no Windows.

## Instalador ou zip portátil?

**Agora só o instalador é publicado.** A página de download tinha uma linha "Windows (portátil)" para um `-windows-x64.zip` que bastava descompactar e executar (sem atalhos, sem associações de arquivo, sem atualização automática). Essa linha foi removida, e as versões atuais no GitHub Releases só trazem o `-windows-setup.exe`. Portanto não há o que escolher: use o instalador.

O instalador já é leve e evita aquilo com que as pessoas costumam se preocupar:

- **Não precisa de direitos de administrador.** Ele instala por usuário (sem aviso do UAC), coloca o programa em `%LOCALAPPDATA%\Fushi` por padrão e só grava no lado do registro do usuário atual.
- **Ele não toma o lugar do seu player padrão.** A etapa de "associação de arquivos" tem duas opções marcáveis: adicionar o Fushi à lista "Abrir com" do botão direito para vídeos mkv / mp4 e similares, e para arquivos de livros e mangás como epub / pdf / txt / cbz. Nas palavras do próprio instalador, "essas opções não alteram o seu player padrão".
- **O atalho na área de trabalho é opcional.** "Criar um atalho na área de trabalho" vem marcado por padrão; desmarque se não quiser. As atualizações automáticas futuras não o recriam e não movem um ícone que você já tenha posicionado.

Se você está atualizando do Hibiki (o nome do Fushi antes da mudança), basta executar o novo instalador — ele atualiza no próprio lugar e migra seus dados automaticamente.

## Passos de instalação

1. Na [página de download](/pt-br/download), escolha "Estável" (recomendado para o uso diário) ou "Debug" (os recursos mais novos chegam primeiro aqui; veja [Versões estável, beta e debug](/faq/channels.pt-BR)) e clique em "Baixar" na linha do Windows. A página baixa o arquivo em partes paralelas de várias fontes dentro do seu navegador e confere o SHA-256 depois; "SHA-256 verificado" significa que o arquivo está completo. Se o download estiver lento ou falhar, veja [O download está lento ou não abre](/faq/download.pt-BR).
2. Dê um clique duplo em `setup.exe`. O assistente de instalação segue o idioma de exibição do Windows; as páginas são, em ordem: local de instalação → (apenas em instalações novas) **local de armazenamento de dados** → atalhos e associações de arquivo → instalar.
3. Deixe "Iniciar o Fushi" marcado na última página. A primeira inicialização abre o assistente de boas-vindas: escolha seus recursos, instale o pacote recomendado, escolha "Como revisar" e pronto (o padrão é a **Revisão do Fushi**, sem nada mais para instalar; para continuar usando o Anki, clique em "Usar o Anki em vez disso…" e conecte o Anki, veja [Como conectar o Anki?](/faq/anki.pt-BR)). Veja [Fechei o assistente de boas-vindas no meio. Como reabri-lo?](/faq/onboarding.pt-BR)

## Onde fica o programa e onde ficam os meus dados?

São duas coisas diferentes, e o instalador pergunta sobre cada uma separadamente:

- O **local de instalação** guarda o programa em si, que é pequeno.
- O **local de armazenamento de dados** guarda livros, mangás, capas, legendas, dicionários e o banco de dados. O instalador avisa que "esses dados podem ser bem maiores que o próprio programa — escolha um local com bastante espaço". O padrão é uma pasta `Fushi` dentro de Documentos. Só o pacote recomendado (dicionários de japonês + biblioteca de áudio de pronúncia) já ocupa cerca de 9,5 GB; por isso, se o seu disco C: estiver apertado, escolha outro disco logo aqui.

Essa página **só aparece em uma instalação nova**. Atualizações, reinstalações e atualizações automáticas dentro do app nunca perguntam de novo e nunca mexem na sua biblioteca existente. Para mover seus dados depois, use **Configurações → Armazenamento → Local de armazenamento** — o Fushi faz a migração e reescreve os caminhos guardados no banco de dados. Não recorte e cole a pasta manualmente. Se os seus dados permanecem no seu computador é explicado em [Onde meus dados ficam armazenados? Algo é enviado para a nuvem?](/faq/data.pt-BR)

Desinstalar o Fushi (em "Configurações → Aplicativos" do Windows) remove a pasta do programa. O seu local de armazenamento de dados não fica dentro dela, então, para remover tudo, você mesmo precisa apagar essa pasta — antes, confirme que você tem os backups de que precisa.

## "O Windows protegeu seu computador" (SmartScreen) — e agora?

O instalador e os arquivos do programa Fushi para Windows são assinados digitalmente pelo pipeline de lançamento. Mas o SmartScreen não olha apenas as assinaturas; ele também considera quantas pessoas já baixaram um arquivo. Uma versão recém-lançada começa com zero downloads, então a tela azul "O Windows protegeu seu computador" ainda pode aparecer de vez em quando. Isso não significa que haja algo errado com o arquivo:

1. Confirme que você o obteve na página de download do fushi.moe ou no [GitHub Releases](https://github.com/hajisensai/Fushi/releases) e que a página de download mostrou "SHA-256 verificado".
2. Clique em "Mais informações" no aviso e depois em "Executar assim mesmo".

Os falsos positivos de antivírus funcionam do mesmo jeito: o componente de captura de Galgame (instalado com o programa, em `voice_hook` na pasta de instalação) injeta uma DLL no processo do jogo, e programas de segurança às vezes sinalizam esse comportamento. Ele só roda quando você usa a captura de Galgame; se for bloqueado, adicione a pasta de instalação do Fushi à lista de permissões do seu antivírus.

## Requisitos do sistema e armadilhas comuns

- **Windows de 64 bits**: o instalador é x64; recomenda-se Windows 10 / 11. O leitor, o pop-up de consulta e telas semelhantes usam o componente Edge WebView2 do sistema, que o Windows 10 / 11 normalmente já tem.
- **Atualização automática**: o Fushi verifica atualizações por conta própria. Em **Configurações → Sistema e sobre → Atualizações do app** você pode mudar o "Canal de atualização", escolher uma "Fonte de download preferida" e usar "Verificar atualizações" manualmente. Com "Instalar atualizações automaticamente" ativado, uma nova versão é baixada, instalada em silêncio e o Fushi reabre (o computador não reinicia). Para escolher um canal, veja [Versões estável, beta e debug](/faq/channels.pt-BR).
- **"Componente em uso" durante a atualização**: se um jogo estiver em execução com a captura de Galgame anexada, a atualização informa que o componente de captura de Galgame está em uso — feche o jogo e depois atualize. Se o componente do player `libmpv-2.dll` estiver preso, feche os processos restantes do Fushi que ele listar; se isso não resolver, reinicie o Windows uma vez e instale de novo.
- **Dados em unidade de rede ou removível**: você pode colocar o local de armazenamento de dados em uma unidade externa, mas, se essa unidade não estiver conectada na inicialização, o Fushi mostra "Local de dados não responde": quando a unidade estiver pronta, "Tentar novamente" volta aos seus dados, ou "Iniciar com local padrão" inicia esta sessão no local padrão; os dados do local original ficam intocados. Use apenas uma unidade que esteja sempre conectada.
- **Computador novo**: no antigo, exporte um backup em **Configurações → Sincronização e backup**, instale o Fushi no novo e importe; ou ative o backup na nuvem ou o [backup por interconexão](/faq/interconnect.pt-BR) para não precisar copiar arquivos manualmente.
- **Celulares e tablets**: para ler a mesma biblioteca no celular, transforme o PC Windows em host com a [Interconexão do Fushi](/faq/interconnect.pt-BR) em vez de importar tudo de novo em cada dispositivo.

Para outras plataformas, veja [Como instalar o Fushi no Android?](/faq/android-install.pt-BR) e [Como instalar o Fushi no macOS?](/faq/macos-install.pt-BR); para uma visão geral das diferenças entre plataformas, veja [Quais plataformas são compatíveis?](/faq/platforms.pt-BR)
