---
title: "O download do Fushi está lento, falha sempre ou a página de download não abre: o que fazer?"
description: "A página de download do Fushi escolhe automaticamente uma fonte que funcione entre o espelho Cloudflare e o GitHub, e \"Baixar\" obtém o arquivo em partes paralelas e confere o SHA-256. Ainda lento? Use o link \"GitHub direto\" com IDM / aria2, ou baixe direto do GitHub Releases. Depois de instalar, as atualizações no app permitem escolher uma \"Fonte de download preferida\"."
category: "Solução de problemas"
order: 310
date: 2026-11-30
lang: pt-BR
---

Tente primeiro o que a [página de download](/pt-br/download) já oferece e, depois, troque de fonte:

1. **A página escolhe a fonte para você**: ao carregar, ela testa o espelho Cloudflare e o GitHub e usa o que responder (você também pode escolher "Espelho Cloudflare" ou "GitHub direto" por conta própria).
2. **"Baixar" obtém o arquivo em partes paralelas**: o navegador divide o arquivo em pedaços, baixa todos ao mesmo tempo, une tudo e confere o SHA-256 do manifesto da versão; "SHA-256 verificado" significa que o arquivo está completo. Navegadores que não conseguem fazer isso recorrem a um download normal.
3. **Ainda lento ou caindo toda hora**: use o link "GitHub direto" ao lado do botão e entregue-o a um gerenciador de downloads com várias conexões, como IDM ou aria2.
4. **A página de download não abre de jeito nenhum**: vá direto ao [GitHub Releases](https://github.com/hajisensai/Fushi/releases) e escolha o arquivo da sua plataforma (os nomes dos arquivos estão nos artigos de [Android](/faq/android-install.pt-BR), [Windows](/faq/windows-install.pt-BR), [macOS](/faq/macos-install.pt-BR) e [Linux](/faq/linux.pt-BR)). O iOS não tem arquivo para baixar: a instalação é pelo TestFlight, veja [Como instalo a versão para iOS?](/faq/ios-limits.pt-BR).

Depois que o Fushi estiver instalado, você não precisa mais da página de download: o Fushi verifica as atualizações sozinho e, em **Configurações → Sistema e sobre → Atualizações do app**, a "Fonte de download preferida" pode ser "Automático (recomendado)", "Espelho Cloudflare" ou "GitHub direto"; se essa fonte estiver indisponível, ele recorre automaticamente às outras.

O pacote recomendado de 9,5 GB tem links próprios para as partes e para o download do pacote completo, veja [O que é o pacote recomendado?](/faq/pack.pt-BR).
