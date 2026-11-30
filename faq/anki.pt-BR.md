---
title: "Como conectar o Fushi ao Anki? O que instalar no PC, no Android e no iPhone?"
description: "O Fushi usa por padrão a revisão integrada do Fushi, sem precisar do Anki. Se preferir continuar com o Anki: no Windows / macOS / Linux instale o Anki para computador e o complemento AnkiConnect, no Android instale o AnkiDroid, no iOS instale o AnkiMobile e depois toque em \"Criar baralho Lapis\" em Configurações → Criação de cartões no Fushi. Cartões criados com o Anki fechado ficam esperando em Cartões pendentes; você também pode sincronizar direto com um servidor Anki sem instalar o Anki."
category: "Revisão e criação de cartões"
order: 57
date: 2026-11-30
lang: pt-BR
---

Por padrão, o Fushi usa a [revisão do Fushi](/faq/srs.pt-BR) integrada: os cartões que você cria vão direto para os baralhos dela, sem instalar o Anki e sem conectar nada. Este artigo é para quem prefere continuar usando o Anki (AnkiDroid, AnkiMobile ou Anki para computador).

## Se você prefere continuar com o Anki

O Fushi envia cartões para três clientes do Anki; instale o do seu dispositivo:

- **Windows / macOS / Linux**: instale o Anki e depois o complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (com o Anki aberto, "Instalar AnkiConnect" nas configurações de criação de cartões do Fushi baixa o complemento e o entrega ao Anki; confirme e reinicie quando o Anki pedir). Mantenha o Anki aberto enquanto cria cartões, ou ative "Abrir o Anki quando o Fushi iniciar" nas configurações de criação de cartões para não precisar fazer isso.
- **Android**: instale o AnkiDroid.
- **iOS**: instale o AnkiMobile.

Toque em "Usar o Anki em vez disso…" na etapa "Como revisar" do assistente inicial, ou defina o "Destino da mineração" como **Anki** em **Configurações → Criação de cartões**; depois de conectado, "Criar baralho Lapis" configura com um toque um baralho com o tipo de nota Lapis integrado.

A partir daí, sempre que você consultar uma palavra enquanto assiste, lê ou joga, o botão de mais ao lado da definição cria um cartão com a frase original, uma captura de tela / clipe de vídeo e o áudio original.

Cartões com clipe de vídeo precisam de um tipo de nota que reproduza vídeo: se você usa um modelo próprio (Kiku e similares) em vez do baralho Lapis criado pelo Fushi, toque em "Ativar / atualizar" em "Adaptação de reprodução de vídeo" em **Configurações → Criação de cartões** para adaptá-lo (é feito um backup antes e o modelo original pode ser restaurado); tipos de nota não adaptados recorrem a GIF + áudio.

## E se o Anki estiver fechado ou inacessível?

Cartões criados enquanto o Anki está inacessível não se perdem: vão para os **Cartões pendentes** do dispositivo e são enviados automaticamente na próxima vez que o Anki estiver acessível; você também pode tocar em "Enviar todos" em **Configurações → Criação de cartões → Cartões pendentes**. Para juntar um lote e enviar de uma vez, ative "Mineração em lote".

Mais duas formas de criar cartões em um dispositivo sem o Anki:

- **Passar cartões para outro dispositivo**: depois de parear o celular pela [Interconexão do Fushi](/faq/interconnect.pt-BR), ative "Enviar cartões ao servidor de Interconexão do Fushi" e os cartões vão para o Anki do seu computador; enquanto o computador está desligado, eles esperam no celular e são entregues assim que ele estiver acessível. Com a sincronização na nuvem (Google Drive, WebDAV etc.), você pode, em vez disso, ativar "Receber cartões de outros dispositivos" no dispositivo que tem o Anki, e os cartões criados em outros lugares são entregues a ele pela sincronização.
- **Sincronizar direto com um servidor Anki**: **Configurações → Criação de cartões → Sincronização do Anki (sem precisar do Anki)** — ative "Sincronizar cartões diretamente com o Anki", informe seu servidor de sincronização próprio e sua conta e toque em "Entrar e baixar coleção". Deixar o servidor em branco significa AnkiWeb, mas os termos do AnkiWeb só permitem sincronização por clientes oficiais; o Fushi se identifica com honestidade, então o AnkiWeb pode recusar a conexão ou tomar medidas contra sua conta. Um servidor de sincronização próprio não tem essa restrição.

## Como volto para a revisão do Fushi?

O Fushi tem sua própria revisão com repetição espaçada (a aba **Revisão**). Escolha **Revisão do Fushi** como "Destino da mineração" em **Configurações → Criação de cartões** e os cartões vão direto para os baralhos do próprio Fushi. Funciona nas cinco plataformas, importa arquivos `.apkg` / `.colpkg` do Anki e exporta `.apkg`; veja [Posso revisar sem o Anki?](/faq/srs.pt-BR).
