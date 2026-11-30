---
title: "Fushi estável vs. beta vs. debug: qual recebe os recursos mais novos?"
description: "As versões estáveis são testadas e saem a cada algumas semanas: a escolha recomendada para o uso diário. As compilações debug são geradas automaticamente após cada merge de código, então recursos novos e correções chegam primeiro lá, mas não são totalmente testados. A beta é uma pré-versão publicada manualmente antes de uma estável. A página de download oferece Estável e Debug; depois de instalado, você alterna entre as três em Configurações → Sistema e sobre → Atualizações do app → «Canal de atualização»."
category: "Instalação e configuração"
order: 42
date: 2026-11-30
lang: pt-BR
---

Para o uso diário, instale a **Estável**. Se você quer os recursos novos assim que existirem e não se importa em relatar um bug, instale a **Debug**. No topo da [página de download](/pt-br/download) você alterna entre esses dois canais.

| | Estável | Beta | Debug |
|---|---|---|---|
| Origem | Um conjunto de mudanças testado, publicado manualmente a cada algumas semanas | Uma pré-versão publicada manualmente antes da próxima estável | Gerada automaticamente após cada merge, quase todo dia |
| Recursos novos | Esperam a próxima estável | Um passo à frente da estável | **Chegam aqui primeiro** |
| Estabilidade | Passou por uma rodada de testes | Quase final, em período de teste | Não totalmente testada; você pode pegar um bug introduzido ontem |
| Onde obter | Página de download, «Estável» | Mude para «Beta» dentro do app | Página de download, «Debug», ou mude para «Debug» dentro do app |
| Para quem | Quem só quer assistir e ler em paz | Quem quer a próxima versão antes sem atualizar todo dia | Quem quer novidades já e vai relatar bugs |

Os números de versão debug contêm `debug` (por exemplo, `3.4.2-debug.33327`); os da beta contêm `beta`.

## Como alternar

- **Antes de instalar**: escolha «Estável» ou «Debug» no topo da [página de download](/pt-br/download) e baixe o pacote da sua plataforma. A Debug tem um único pacote arm64 no Android, veja [Como instalo o Fushi no Android?](/faq/android-install.pt-BR); no iOS, os dois canais passam pelo TestFlight.
- **Depois de instalar**: vá em **Configurações → Sistema e sobre → Atualizações do app** e escolha «Estável», «Beta» ou «Debug» em «Canal de atualização»; «Verificar atualizações» então procura novas versões nesse canal. O Flatpak do Linux segue o branch que você instalou: para trocar de canal, instale o outro branch, veja [O Fushi roda no Linux?](/faq/linux.pt-BR).

Exporte um backup em **Configurações → Sincronização e backup** antes de alternar. Normalmente seus dados são mantidos, mas uma compilação debug pode já ter atualizado o formato do banco de dados; compilações estáveis mais antigas não conseguem abrir um banco atualizado, e as atualizações dentro do app nunca levam você de volta a uma versão assim. Por isso, ao voltar da Debug para a Estável, muitas vezes você não recebe atualização até a próxima versão estável; no Android, também não é possível instalar uma versão mais antiga por cima de uma mais nova: para voltar, é preciso fazer backup, desinstalar, instalar a versão mais antiga e importar o backup.

## Dicas para quem usa debug

- Quando o FAQ diz que um recurso é «somente debug», ele ainda não chegou à estável; a próxima versão estável o incorpora automaticamente.
- Teve um problema? Primeiro confira se está na compilação mais recente: bugs da debug costumam ser corrigidos no dia seguinte, então atualize e tente de novo.
- Ao relatar, inclua a versão (Configurações → Sistema e sobre → Sobre) e os passos para reproduzir; o mais fácil é usar «Enviar feedback» no app, veja [Onde relato um bug?](/faq/feedback.pt-BR).
- Backups nunca fazem mal: exporte um em Configurações → Sincronização e backup, ou ative a sincronização na nuvem / o [Fushi Interconnect](/faq/interconnect.pt-BR).
