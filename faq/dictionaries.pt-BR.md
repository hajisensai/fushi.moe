---
title: "Como importo dicionários (Yomitan / MDX)? Quais preciso para japonês?"
description: "O Fushi lê zips de dicionários Yomitan, MDict .mdx / .mdd, Lingvo .dsl e StarDict; o pacote recomendado já configura dicionários de vocabulário, de acento tonal e de frequência, além de uma biblioteca de pronúncia. Para adicionar os seus: um ou dois monolíngues, um bilíngue, um de acento tonal, um de frequência e um de gramática; dicionários demais só deixam as consultas mais lentas. A biblioteca de pronúncia usa o mesmo banco de dados do servidor de áudio local do Yomitan."
category: "Instalação e configuração"
order: 52
date: 2026-11-30
lang: pt-BR
---

O Fushi aceita estes formatos de dicionário, todos importados como estão, sem conversão:

- **Zips de dicionários Yomitan (Yomichan)**: o formato comum do ecossistema de consulta no navegador; qualquer coleção de dicionários preparada para o Yomitan funciona no Fushi;
- **MDict `.mdx`**: o formato da enorme biblioteca de dicionários do GoldenDict / Eudic / DictTango; os que têm imagens ou áudio vêm com um `.mdd` de mesmo nome, selecione-o também;
- **Lingvo `.dsl`**;
- **StarDict**.

Os dicionários Yomitan têm os campos estruturados mais ricos (acento tonal, frequência, flexões); o MDX ganha no volume: muitos dicionários monolíngues e bilíngues só existem em MDX.

## O que o pacote recomendado já oferece

Depois de instalar o [pacote recomendado](/faq/pack.pt-BR) (cerca de 9,5 GB) na configuração inicial, você tem:

- **Dicionários de vocabulário de japonês** (japonês–japonês / japonês–chinês);
- **um dicionário de acento tonal** (as marcas de acento no pop-up de consulta);
- **dicionários de frequência** (o selo de frequência ao lado das entradas; a [reordenação de cartões novos por frequência](/faq/anki-basics.pt-BR) depende deles);
- **bibliotecas de pronúncia locais** (japonês + inglês): o botão de alto-falante nas consultas e o áudio da palavra nos cartões.

Se você só assiste a animes e lê em japonês, o pacote dura muito tempo; não há pressa para adicionar mais.

## Adicionando os seus

**Configurações → Consulta → Dicionários**, importe de um arquivo (seleção múltipla funciona e a importação roda em segundo plano), ou arraste arquivos `.zip` / `.mdx` / `.dsl` direto para a página de dicionários (desde a 3.4.0 também dá para soltar pacotes `.7z` / `.rar`; os criptografados pedem a senha, e o rar precisa do 7-Zip, que o instalador do Windows inclui); o CSS que acompanha um dicionário MDX precisa ser importado junto com o pacote do dicionário. Os dicionários importados são agrupados por categoria (monolíngue / japonês–inglês / bilíngue / gramática / frequência / kanji / nomes / complementar) e cada um pode ser:

- **reordenado**: as definições aparecem no pop-up nessa ordem, então coloque primeiro os que você mais lê;
- **ocultado**: os que você não precisa por enquanto não são carregados e não custam tempo de consulta;
- **recolhido**: dobrado por padrão, abre ao tocar.

Não quer procurar arquivos? **Baixar Dicionários** no gerenciamento de dicionários permite escolher dicionários prontos por «Idioma de aprendizado» e «Seu idioma» e baixá-los de uma vez. Dicionários que declaram uma URL de atualização online (a maioria dos do Yomitan) podem ser todos atualizados com **Atualizar todos os dicionários**.

Quantos bastam? Usuários avançados do Yomitan chegam a setenta ou oitenta, mas cada dicionário extra deixa a consulta um pouco mais lenta e o pop-up um pouco mais longo. Um conjunto que leva longe:

| Categoria | Quantos | Para quê |
|---|---|---|
| Monolíngue (J–J) | 1–2 | O carro-chefe. Dicionários pequenos para estudantes têm definições simples e furigana; os médios cobrem mais palavras |
| Bilíngue | 1 | Recurso quando a entrada monolíngue te perde; você o usa menos com o tempo |
| Acento tonal | 1 | Marcas de alto/baixo no pop-up, necessárias para o shadowing |
| Frequência | 1–2 | Decidir se uma palavra merece um cartão, reordenar cartões novos |
| Gramática | 1 | Consulte padrões como 〜てならない sem abrir um livro de gramática |
| Kanji | 0–1 | Adicione quando quiser a ordem dos traços e as leituras on/kun |

Dicionários bilíngues e comerciais (物書堂 e afins) têm direitos autorais, então não indico onde obtê-los; os dicionários da comunidade Yomitan, mantidos livremente (a família JMdict, listas de frequência, dicionários de gramática, resumos da Wikipédia etc.), bastam para montar esse esqueleto. Já tem dicionários MDX dos tempos de GoldenDict ou Eudic? Arraste-os: não precisa procurar versões para Yomitan.

## De onde vem a pronúncia

**Configurações → Consulta → Gerenciar fontes de áudio**: várias fontes podem ser configuradas e são tentadas em ordem:

- **Banco de dados de áudio local**: a biblioteca de pronúncia do pacote recomendado é um deles; tem o **mesmo formato de banco de dados** do «servidor de áudio local» do Yomitan (o conjunto NHK / Shinmeikai / JPod / Forvo). Se você já baixou esses dados para o Yomitan, «Adicionar Banco de Dados de Áudio Local» apontando para o `entries.db` dele funciona direto, com a opção de referenciar o arquivo original sem copiar.
- **URL personalizada**: qualquer endereço http(s) que retorne áudio, com os marcadores `{term}` / `{reading}`.
- **Interconexão do Fushi**: use a biblioteca de pronúncia do desktop a partir do celular sem instalar os 9,5 GB, veja [interconexão](/faq/interconnect.pt-BR).

Com «Reproduzir áudio automaticamente ao consultar» ativado, o pop-up toca a pronúncia da primeira fonte assim que abre.

## Situações comuns

- **Formato de dicionário não reconhecido**: dicionários Yomitan precisam ser um zip (contendo `index.json`; os antigos do Yomichan também são aceitos); para MDX, selecione apenas o `.mdx` (mais o `.mdd` ao lado) e não descompacte nada antes.
- **Dicionário MDX sem imagens / áudio**: o `.mdd` de mesmo nome ficou de fora; importe-o de novo.
- **«Atualizar o formato dos dicionários?» após atualizar**: desde a 3.4.0 os dicionários usam um índice mais rápido, e os existentes são atualizados no local depois de perguntar (índice bem menor, correspondência exata por chave). Versões do Fushi mais antigas não leem dicionários atualizados, então voltar atrás exige importá-los de novo; se você escolher «Mais tarde», um aviso permanece na página de dicionários.
- **Frases longas não são encontradas / consultas parecem lentas**: «Tamanho da janela de varredura» em **Configurações → Consulta** define quantos caracteres a partir do cursor são tentados como candidato mais longo (8–32, padrão 16). Valores maiores encontram frases mais longas, mas deixam toda consulta mais lenta.
- **As consultas ficaram lentas / pop-up longo demais**: oculte os dicionários que você não usa ou recolha-os.
- **A mesma palavra repetida em vários dicionários**: mova os bilíngues para o fim e recolha-os; leia primeiro a entrada monolíngue.
- **Fontes, cores e layout no pop-up**: «Estilo do dicionário» em Configurações → Consulta, configurável por dicionário; «Unificar estilos dos dicionários» (ativado por padrão) recolore com a cor de destaque do tema atual as etiquetas, ênfases e bordas que os dicionários importados trazem; desative para manter a aparência própria de cada dicionário.
