---
title: "O que são as extensões Mihon / Aniyomi? Como adiciono repositórios e instalo fontes?"
description: "Mangá, vídeo e romances compartilham um mesmo sistema de extensões de fontes online: extensões Mihon para mangá, extensões Aniyomi para vídeo (ambas são APKs) e plugins LNReader para romances. Todas são instaladas em «Navegar → Fontes → Extensões»: o Fushi não traz nenhum repositório, então primeiro adicione você mesmo a URL de um repositório (ou importe um APK local) e depois instale pela lista. Disponível no Windows, macOS, Linux e Android, não no iOS."
category: "Extensões (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: pt-BR
---

O Fushi tem um sistema de extensões integrado compatível com o [Mihon](https://mihon.app/), usado tanto por mangá quanto por vídeo, além de um sistema separado para romances:

- **Mangá**: instale APKs de extensões de fontes de mangá do Mihon (família Tachiyomi);
- **Vídeo**: instale APKs de extensões de fontes de vídeo do Aniyomi (extensions-lib 14–17); os episódios são reproduzidos no player integrado;
- **Romances**: instale plugins do [LNReader](https://github.com/LNReader/lnreader-plugins) para ler online ou baixar capítulos como EPUB para a sua estante.

Uma **extensão** é um APK que contém uma ou mais **fontes** (adaptadores para um site específico). Ao instalar uma extensão, as fontes dela aparecem na lista de fontes online; a busca e a obtenção das listas de capítulos / episódios são feitas pela fonte diretamente no site. As extensões não são mantidas pelo Fushi: elas vêm de **repositórios de extensões** da comunidade.

**Há suporte para Windows, macOS, Linux e Android; a versão para iOS não tem recursos de fontes online, por causa das regras da App Store.**

## Passo 1: abra a lista de extensões

Na barra inferior, **Navegar → Fontes**, mude para **Extensões** à direita e escolha romances / mangá / vídeo no alto. A aba «Fontes» no topo da biblioteca de mangá, da biblioteca de vídeo e da estante é a mesma página.

Nenhum dos três **traz um repositório de extensões integrado** (numa instalação nova a lista de repositórios está vazia; os repositórios que você usava antes de atualizar são mantidos como itens comuns que você pode excluir). Para instalar uma fonte, toque em **Repositórios** no cabeçalho e siga um destes dois caminhos:

- **Adicionar loja de extensões**: cole a URL de um repositório compatível com Mihon / Aniyomi (geralmente um link que termina em `index.min.json`). «This repository returned 0 extensions» quase sempre significa que a URL aponta para um índice no formato antigo; use a nova URL fornecida pelo repositório.
- **Importar APK local**: já tem o APK da extensão de uma fonte? Importe o arquivo diretamente.

## Passo 2: instale uma fonte

A lista de extensões pode ser filtrada por **idioma** (se você estuda japonês: filtre por japonês, geralmente `ja`) e ordenada por popularidade (número de downloads); cada extensão se expande para mostrar as fontes que ela contém.

- Toque em **Instalar**. A primeira extensão de um signatário mostra «Confiar no signatário da extensão?» com o SHA-256 do signatário: as extensões executam código com as permissões do Fushi, então instale apenas fontes em que você confia.
- Na dúvida, use primeiro a **Prévia**: ela executa a fonte antes da instalação e mostra os resultados de busca e as listas de capítulos / episódios; a prévia é somente leitura e não grava nada na sua biblioteca até você escolher instalar.
- Várias de uma vez? Use **Instalação em massa**; quando o repositório tiver versões mais novas, **Atualizar tudo**.

As fontes instaladas aparecem em **Navegar → Fontes → Fontes**; desative ou desinstale as extensões que você não usa. Preferências como qualidade e idioma ficam nas «Preferências da fonte» de cada extensão.

## Depois de instalar

- Mangá: encontrar → ler online ou adicionar à estante → reconhecer o texto; veja [Como leio mangá online e faço OCR do texto para criar cartões?](/faq/manga-online.pt-BR)
- Vídeo: encontrar → tocar em um episódio → reproduzir; veja [Como assisto a anime por streaming usando uma fonte de vídeo?](/faq/anime-online.pt-BR)
- Romances: «Ler online» na página da obra, ou «Baixar» um intervalo de capítulos como um único EPUB para a sua estante.

## Situações comuns

- **Verificação do site**: alguns sites ficam atrás do Cloudflare e mostram uma página de verificação; passe por ela uma vez lá dentro e o carregamento continua automaticamente.
- **Sites que exigem login**: a fonte tem «Entrar» — entre no site e toque em «Concluído» para manter a sessão; no desktop você também pode «Importar do navegador» uma sessão em que já está conectado.
- **Nada encontrado / falha ao carregar**: primeiro verifique se o próprio site abre. «Limpar dados da fonte» apaga as preferências e os cookies de uma fonte sem desinstalar a extensão.
- **Atualizações de extensões**: quando o repositório tem uma versão mais nova, a lista de extensões a destaca — toque em atualizar (com o lembrete de atualização de extensões de mangá ativado, a central de atualizações também avisa); mudar a URL do repositório não afeta as extensões instaladas.
