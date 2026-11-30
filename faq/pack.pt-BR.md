---
title: "O que é o pacote recomendado do Fushi? Preciso instalá-lo?"
description: "O pacote recomendado tem cerca de 9,5 GB de recursos de japonês: dicionários de vocabulário, de acento tonal e de frequência, além de bibliotecas locais de áudio de pronúncia em japonês / inglês. Recomendado para quem estuda japonês: toque em \"Baixar e importar\" na etapa \"Pacote recomendado\" do assistente inicial (baixa em segundo plano e pode ser retomado). Para outros idiomas, pule e importe seus próprios dicionários."
category: "Instalação e configuração"
order: 40
date: 2026-11-30
lang: pt-BR
---

O pacote recomendado tem cerca de 9,5 GB e inclui **dicionários japoneses de vocabulário, acento tonal e frequência**, além de **bibliotecas locais de áudio de pronúncia em japonês / inglês**. Se você estuda japonês, instale: definições, marcas de acento tonal, selos de frequência e áudio das palavras funcionam de imediato no pop-up de consulta, e você não precisa escolher os dicionários um a um. O que vem dentro e o que você pode adicionar por conta própria está em [Como importo dicionários?](/faq/dictionaries.pt-BR).

Se você não estuda japonês, pode pular: os idiomas que você consegue consultar dependem dos dicionários importados, veja [É só para japonês?](/faq/languages.pt-BR).

## Como instalar

O jeito mais fácil: na etapa "Pacote recomendado" do assistente inicial, toque em **Baixar e importar**. Ele baixa de várias fontes ao mesmo tempo em segundo plano e importa automaticamente ao terminar; você pode cancelar a qualquer momento e retomar depois. Como roda em segundo plano, você pode seguir em frente ou fechar o assistente e depois ver o progresso, cancelar ou importar pela linha "Pacote recomendado" em **Configurações → Geral → Desempenho e primeiros passos**.

Já tem o arquivo do pacote (por exemplo, baixado em um computador e copiado)? Toque em **Escolher um arquivo de pacote** na mesma etapa. O pacote passa pelo fluxo de importação de backup, então aparece uma caixa de confirmação com **"Mesclar na biblioteca atual"** já selecionado: isso apenas adiciona os dicionários e as bibliotecas de pronúncia, sem mexer nos seus livros, progresso e configurações. Não mude para "Sobrescrever biblioteca inteira", que substitui toda a sua biblioteca pelo pacote.

Pouco espaço no celular? Você pode instalar o pacote só no computador e fazer o celular usar os dicionários e o áudio desse computador pela [Interconexão do Fushi](/faq/interconnect.pt-BR).

## Download lento ou com falha

A seção do pacote recomendado na [página de download](/pt-br/download) oferece três opções:

- **Baixar o pacote completo no navegador** (Chrome / Edge no computador): ele pergunta onde salvar, baixa as 39 partes em ordem e confere o SHA-256 de cada uma. Mantenha a página aberta: o download pela web não pode ser retomado.
- **Arquivos em partes no GitHub**: entregue-os ao IDM / aria2 ou similar e depois una-os em ordem em um único arquivo (`copy /b` no Windows, `cat` no macOS / Linux; a página de download mostra o comando completo).
- **Pacote completo no Google Drive**.

Depois volte ao app, importe com "Escolher um arquivo de pacote" e mantenha "Mesclar na biblioteca atual" na caixa de diálogo.
