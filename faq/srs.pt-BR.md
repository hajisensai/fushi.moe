---
title: "O que é a revisão do Fushi? Posso revisar sem o Anki?"
description: "A repetição espaçada integrada do Fushi (a aba «Revisão») é a forma recomendada de revisar por padrão: baralhos, agendamento com RWKV / FSRS-7 e sincronização entre dispositivos. Os cartões que você cria vão direto para a revisão, sem instalar o Anki, e você pode importar pacotes .apkg / .colpkg do Anki e arquivos CSV / TSV / TXT. Incluída nas versões estáveis desde a 3.4.0; o Anki continua disponível como alternativa."
category: "Revisão e criação de cartões"
order: 55.5
date: 2026-11-30
lang: pt-BR
---

Sim. O Fushi tem sua própria repetição espaçada, a aba **Revisão** na barra de navegação: os cartões que você cria enquanto consulta palavras vão direto para os baralhos e são agendados por padrão com o RWKV (você pode mudar um baralho para FSRS-7 nas configurações dele). Não precisa instalar o Anki nem configurar nada.

**A revisão do Fushi é a opção recomendada por padrão.** O Anki continua funcionando, para quem já o usa ou quer revisar especificamente no AnkiDroid / AnkiMobile / Anki para computador — veja «Se você prefere continuar usando o Anki» no final.

## Quais versões têm isso?

**As versões estáveis têm desde a 3.4.0**, nas cinco plataformas (incluindo iOS).

- **Instalação nova**: a introdução tem uma etapa «Como revisar», e **Revisão do Fushi** é a primeira opção. Escolhê-la ativa o módulo e o torna seu destino de criação de cartões; só «Usar o Anki em vez disso…» muda para o Anki, e a etapa seguinte conecta o Anki e escolhe um baralho e um tipo de nota (veja [Como conecto o Anki?](/faq/anki.pt-BR)).
- **Atualização de uma versão anterior**: o módulo de revisão começa desativado; ative «Revisão» em **Configurações → Navegação e início → Módulos de funcionalidades**.

## O que muda ao passar da 3.3 para a 3.4?

- **Atualização da biblioteca de revisão (protocolo 4)**: na primeira abertura, sua biblioteca de revisão é convertida uma única vez para o novo formato; cartões, histórico e configurações são mantidos. Assim que qualquer dispositivo com a 3.4 sincroniza com um local de sincronização, as versões mais antigas deixam de sincronizar ali e não conseguem abrir a biblioteca convertida — **atualize todos os dispositivos e o servidor do Fushi juntos**.
- **Gestos de revisão alterados**: deslizar para baixo desfaz; no lado da resposta, deslizar para a esquerda é Bom e para a direita é De novo; tocar não vira mais o cartão. As associações personalizadas são mantidas.
- **Os limites diários agora contam revisões por padrão**: os baralhos que contavam cartões recebem um aviso único, em que «Continuar contando cartões» mantém o comportamento antigo.
- **Mudança no modelo RWKV**: o modelo padrão agora é o sm98; os baralhos RWKV baixam os novos pesos e reprocessam seu histórico uma vez.

## O que ela faz?

- **Funciona de imediato**: um baralho padrão e o tipo de nota «Fushi Card» já estão prontos, e a frase, a captura de tela e o áudio da criação de cartões vão para o cartão como de costume.
- **Agendamento com RWKV (padrão)**: uma rede neural estima, a partir de todo o seu histórico de revisões, o quanto você ainda lembra de cada cartão neste momento; um modelo pequeno é baixado no primeiro uso. O **Algoritmo de agendamento** de um baralho pode ser mudado para **FSRS-7**, que otimiza seus parâmetros a partir do seu próprio histórico. Se você não quer quatro botões, ative «Ocultar os botões ‘Difícil’ e ‘Fácil’».
- **Ordem de exibição e limites diários**: a **Ordem de exibição** de um baralho pode ser personalizada, misturando revisões e cartões novos; a **Unidade do limite** de **Revisões por dia** pode ser Revisões, Cartões ou Minutos.
- **Cartões novos por frequência**: defina a **Ordem dos cartões novos** de um baralho como «Por frequência» e as palavras comuns vêm primeiro (usando o ranking de frequência guardado no cartão quando ele foi criado).
- **«Gerar com TTS» nos campos de áudio**: quando um cartão não tem áudio, você pode sintetizá-lo enquanto edita a nota.
- **Consulte palavras no próprio cartão de revisão**; o cartão segue o seu sistema de design atual.
- **Sincronização entre dispositivos**: baralhos e progresso de revisão viajam com a sincronização, então você pode revisar no celular e criar cartões no computador; se os dois lados mudaram o mesmo cartão, uma página de conflito deixa você escolher. A tela inicial da revisão também lista as árvores de baralhos dos dispositivos pareados, e o [servidor do Fushi](/faq/server.pt-BR) também pode executar a revisão do Fushi (revisão remota, agendamento com RWKV).
- **Estatísticas**: a central de estatísticas tem uma aba «Revisão», incluindo calibração do modelo e gráficos UM+.
- **Backups**: os dados de revisão são **salvos automaticamente em backup** após as alterações, e você pode «Restaurar para este ponto». Os backups ficam no dispositivo, então guarde uma cópia dos importantes em outro lugar.

## Para onde vão os cartões criados?

**Configurações → Criação de cartões → Destino da mineração** é uma coisa ou outra: **Revisão do Fushi** (recomendado) ou **Anki**. Um cartão vai para apenas um dos dois; a barra superior do pop-up de consulta permite alternar na hora.

## Já tenho muitos cartões no Anki, ou uma lista de palavras

Use **Importar** na lista de baralhos da aba Revisão e escolha um `.apkg` exportado do Anki, ou uma coleção inteira `.colpkg`:

- escolha se quer importar o agendamento (histórico de revisões, datas de vencimento) e a configuração das predefinições de baralho;
- o Anki substituiria toda a coleção por um `.colpkg`; **o Fushi, em vez disso, mescla** e nunca apaga nem substitui os cartões que você já tem;
- o histórico de revisões de cartões que você já apagou no Anki também é mantido;
- suas próprias listas de palavras podem ser importadas de **CSV / TSV / TXT**, mapeando cada coluna para um campo da nota;
- no sentido contrário, **Exportar (.apkg)** leva seus cartões de volta ao Anki.

## Se você prefere continuar usando o Anki

Pode; o Anki agora é a alternativa. Defina (ou deixe) o destino da mineração como **Anki**, ou simplesmente não ative o módulo de revisão, e tudo funciona como antes. Você também pode importar seus cartões para a revisão do Fushi a qualquer momento, como na seção anterior. Veja [Como conecto o Anki?](/faq/anki.pt-BR) e [Como uso o Anki?](/faq/anki-basics.pt-BR).
