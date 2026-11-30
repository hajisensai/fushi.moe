---
title: "Como instalar o áudio de palavras no Fushi? Como ouvi-lo nas consultas e colocá-lo nos cartões?"
description: "A pronúncia das palavras vem de fontes de áudio: a biblioteca de pronúncia local do pacote recomendado (japonês + inglês), um banco de dados de áudio no mesmo formato do Local Audio Server do Yomitan, um link online personalizado ou a biblioteca do seu computador via Fushi Interconnect. Depois de configurado, toque no alto-falante do pop-up de consulta para ouvir, e os cartões criados (revisão do Fushi ou Anki) recebem o áudio da palavra automaticamente."
category: "Consulta e dicionários"
order: 123
date: 2026-11-30
lang: pt-BR
---

Cada entrada do pop-up de consulta tem um **alto-falante** ao lado: toque nele para ouvir a pronúncia padrão da palavra. Em japonês isso importa muito: a leitura de uma palavra em kanji, o pitch, as vogais longas e as consoantes duplas são fáceis de errar só pelo kana e ficam óbvios depois de uma audição. Ao criar um cartão, esse trecho também vai para ele, e você o ouve ao revisar na revisão do Fushi (ou no Anki).

Só que o alto-falante não emite som sozinho: ele procura o áudio nas suas **fontes de áudio**. Esta página explica quais tipos existem, como instalá-los e como usá-los.

Primeiro, duas coisas distintas: o **áudio de palavra** é o "como esta palavra é dita" no nível do dicionário, um clipe curto por palavra; o **áudio da frase** é a fala original do anime ou audiolivro que você está consumindo, recortada da própria mídia. Esta página trata apenas do primeiro. O áudio da frase não exige configuração: o Fushi o recorta do que estiver tocando quando você cria o cartão.

## O jeito fácil: a biblioteca local do pacote recomendado

Depois de instalar o [pacote recomendado](/faq/pack.pt-BR) no assistente de introdução, você tem uma **biblioteca local de áudio de pronúncia** que cobre japonês e inglês. Ela fica no seu dispositivo, então as consultas não usam a rede nem esperam: toque no alto-falante e o áudio toca. Se você estuda só japonês ou inglês, o pacote é tudo de que precisa.

Se você estuda outro idioma, ou não quer o pacote (ele é grande), continue lendo para configurar tudo por conta própria.

## Tipos de fonte de áudio

Tudo fica em **Configurações → Consulta → Pronúncia e feedback → Gerenciar fontes de áudio** (a opção "Configurar áudio de pronúncia" do assistente de introdução abre a mesma caixa de diálogo). Você pode adicionar várias fontes; elas são tentadas na ordem da lista:

| Fonte | O que é | Indicada para |
|---|---|---|
| **Áudio local** | Um arquivo de banco de dados de áudio neste dispositivo | Uso offline, rápido, consultas frequentes |
| **Áudio remoto** | Um modelo de link http(s) que devolve um arquivo de áudio | Um serviço de pronúncia online que você já usa |
| **Fushi Interconnect** | A biblioteca de pronúncia de outro dispositivo pareado (geralmente o computador) | Celulares onde você não quer um arquivo grande |

### Banco de dados de áudio local

Toque em "**Adicionar Banco de Dados de Áudio Local**" e escolha um arquivo de banco de dados de áudio. O formato é **o mesmo** que o Local Audio Server do Yomitan usa: se você já baixou esses dados para o Yomitan (gravações da NHK, de dicionários, jpod, forvo e outras), basta escolher o arquivo do banco (`entries.db`; a versão para Android costuma usar `android.db`) e ele funciona sem conversão.

O seletor tem a opção "**Referenciar arquivo original (não copiar)**": o banco fica onde está e é lido do caminho original; a fonte quebra se o arquivo for movido ou apagado. Esses bancos costumam ter vários GB, então referenciar evita uma segunda cópia. No Android, se o sistema entregar ao Fushi apenas uma cópia temporária (sem caminho real), você verá uma mensagem informando que o arquivo selecionado é uma cópia temporária e que uma cópia persistente será importada no lugar: nesse caso, copiar é a única opção.

Um banco geralmente contém várias fontes de gravação (dicionários e locutores diferentes). Depois de adicioná-lo, use "**Editar fontes**" nessa fonte para marcar quais subfontes usar e definir a "**Prioridade das fontes**": por exemplo, coloque a NHK antes do forvo para que a leitura padrão do locutor prevaleça.

Se aparecer "Banco de dados de áudio indisponível. Selecione o arquivo DB original novamente.", é provável que você tenha movido ou apagado um arquivo referenciado; use "Selecionar o banco de dados de áudio novamente" para apontá-lo de volta. As configurações das subfontes são mantidas.

### Áudio remoto (link personalizado)

Digite um endereço http(s) usando `{term}` (palavra de entrada) e `{reading}` como marcadores; eles são substituídos pela palavra atual no momento da consulta. O link precisa ser http(s) e conter um marcador de termo ou de leitura, senão não pode ser salvo. O link pode devolver o próprio arquivo de áudio ou um JSON com lista de fontes de áudio no estilo Yomitan (o tipo que o servidor de áudio local do Yomitan devolve); ambos funcionam.

Links que apontam para este dispositivo (`127.0.0.1`, `localhost` etc.) geram um aviso: aponte-os de novo ao trocar de máquina. Você poderia, por exemplo, conectar assim um Yomitan Local Audio Server que você mesmo executa, mas, como o Fushi lê esse banco diretamente, o "Áudio local" acima é mais simples.

### Fushi Interconnect

Não quer vários GB de áudio no celular? Quando o computador executa um host do [Fushi Interconnect](/faq/interconnect.pt-BR) e o celular está pareado, adicione no celular uma fonte "**Fushi Interconnect**" e as consultas buscarão o áudio na biblioteca do computador. Com o computador desligado, essa fonte não responde, então vale colocar uma fonte remota depois dela como reserva.

## Ouvindo durante as consultas

- **Tocar no alto-falante**: reproduz a fonte padrão, a primeira da sua lista que tem a palavra.
- **Pressionar e segurar o alto-falante (toque) / clicar com o botão direito (desktop)**: abre um menu "escolher fonte de áudio" que lista todas as gravações que cada fonte ativada encontrou para esta palavra (nome da fonte + locutor / variante); toque em uma para reproduzir. Com o foco do teclado no alto-falante, Shift+F10 ou a tecla de menu também o abre. A escolha **afeta somente aquela reprodução**.
- **Atalho**: "Reproduzir áudio da palavra" no grupo "Popup do dicionário" funciona enquanto o ponteiro está sobre o pop-up; reatribua em Configurações → Geral → Teclado e gamepad → Atalhos.
- **Ler palavra automaticamente ao consultar** (Configurações → Consulta → Pronúncia e feedback, ativado por padrão): reproduz o áudio da primeira fonte assim que o pop-up abre. Desative se achar barulhento demais.
- **Volume do áudio de consulta**: um controle deslizante no mesmo grupo que ajusta só o volume do áudio de palavras, independente de vídeos e audiolivros.

Quando nada é encontrado, aparece "Nenhum áudio disponível" ao lado do alto-falante. Isso não é defeito: o banco não contém a palavra, ou a palavra de entrada / leitura não coincide (comum em nomes próprios, palavras novas e leituras incomuns).

### Síntese de voz como último recurso

Quando nem o áudio local nem o online têm a palavra, o Fushi recorre à síntese de voz (TTS) para gerar a pronúncia, e os cartões também a usam. Por padrão ela usa a **Voz do sistema** (o mecanismo de fala integrado de cada plataforma); no grupo "Pronúncia de reserva" em **Configurações → Modelos → Síntese de voz (TTS)** você pode escolher outra voz configurada em "Vozes de leitura em voz alta", ou "Não usar TTS", e definir uma "Velocidade da voz reserva" separada. Com uma voz online, o texto da entrada é enviado a esse serviço. Leituras sintetizadas não se comparam a gravações reais (o pitch accent, em especial, pode sair errado), então use apenas como reserva.

## Como o áudio da palavra vai para os cartões

Quando você cria um cartão com o botão de mais, o áudio da palavra vai para o cartão automaticamente. A [revisão do Fushi](/faq/srs.pt-BR) padrão usa o tipo de nota pronto "Cartão Fushi": o áudio entra direto e fica guardado na biblioteca de revisão, sem nada para configurar.

### Se você prefere continuar usando o Anki

O áudio da palavra preenche o campo mapeado para `{audio}`, e o arquivo de áudio é guardado na coleção de mídia do Anki: o cartão o reproduz mesmo fora do Fushi.

- Com o **deck Lapis** que o Fushi cria com um toque, `ExpressionAudio` já está mapeado para `{audio}`; não há nada a configurar.
- Com seu próprio tipo de nota, mapeie o campo de áudio para `{audio}` em **Configurações → Criação de cartões → Mapeamento de campos**.
- A criação usa a **fonte padrão** (o mesmo clipe que o alto-falante toca), não uma que você escolheu temporariamente no menu de pressionar e segurar. Para que os cartões sempre usem uma fonte de gravação específica, coloque-a no topo em "Gerenciar fontes de áudio" / "Editar fontes".
- O cartão também recebe o **áudio da frase** (`{sentence-audio}`, a fala original): não confunda os dois.

Se o áudio da palavra deve ficar na frente do cartão é uma questão de método de estudo; recomendamos deixá-lo fora da frente e ouvir no verso. Os motivos estão em [O que devo configurar no Anki depois de conectar?](/faq/anki-basics.pt-BR) (o mesmo raciocínio vale para a revisão do Fushi)

## Plataformas e problemas comuns

- **Pouco armazenamento no celular**: use "Referenciar arquivo original" para evitar a cópia, ou simplesmente use uma fonte "Fushi Interconnect" e deixe o celular consultar o computador.
- **Escolher um banco grande no Android é lento / falha**: confirme que escolheu o arquivo do banco em si, não um arquivo compactado; com "Referenciar arquivo original (não copiar)" marcado e um caminho de arquivo real disponível, o Fushi não faz outra cópia de vários GB.
- **Este arquivo não é um banco de dados de áudio utilizável**: arquivo errado (não é um banco do Local Audio Server, ou não tem áudio).
- **A fonte remota expira / não resolve o host**: o link está errado, o serviço não está em execução ou a rede não o alcança; exclua as fontes remotas que não usa para que as consultas não esperem por elas.
- **Só algumas palavras têm áudio**: nenhuma biblioteca cobre todas as palavras. Adicionar outra fonte (outro banco ou um online) preenche algumas lacunas, mas não persiga os 100%.
- Pitch accent e áudio funcionam melhor juntos; veja [Como mostrar o pitch accent do japonês](/faq/pitch-accent.pt-BR). Os outros botões do pop-up são explicados em [Como funciona o pop-up de consulta?](/faq/lookup-popup.pt-BR)
