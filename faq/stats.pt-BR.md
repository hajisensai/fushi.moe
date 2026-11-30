---
title: "Como funcionam as estatísticas de estudo do Fushi? Como são contados o tempo de leitura, os caracteres lidos, as consultas e os cartões?"
description: "Abra a “Central de estatísticas” (o ícone de gráfico de barras) na barra superior da tela inicial: as abas Visão geral / Ler / Assistir / Jogo mostram tempo de estudo, caracteres lidos, velocidade de leitura (car./h), consultas, cartões criados e favoritos, além de um calendário de estudo e todas as sessões de imersão; a aba Revisão aparece quando a revisão do Fushi está ativada. A leitura deixa de contar após 10 minutos sem interação (ajustável) e o vídeo só conta a primeira vez que você assiste; o horário em que o dia começa, a exclusão de registros errados e a sincronização entre dispositivos são configuráveis. Todas as estatísticas ficam no seu dispositivo."
category: "Método de estudo"
order: 404.5
date: 2026-11-30
lang: pt-BR
---

O que mais faz as pessoas desistirem da imersão é não sentir progresso. O Fushi faz essa contabilidade para você em segundo plano: quantos minutos de anime você assistiu, quantos caracteres de light novels leu, quantas palavras consultou, quantos cartões criou. Os números não servem para se exibir; eles permitem ver coisas como “li vinte mil caracteres a mais esta semana do que na anterior” ou “minha velocidade de leitura subiu de três mil para quatro mil caracteres por hora” — um progresso que você nunca perceberia só pela sensação.

Todas as estatísticas ficam no seu próprio dispositivo: sem conta, sem nada enviado (veja [Onde ficam armazenados os meus dados?](/faq/data.pt-BR)).

## Onde encontrar suas estatísticas

- **Barra superior da tela inicial → Central de estatísticas** (o ícone de gráfico de barras). É o ponto de entrada principal.
- **No leitor**: pressione `I` ou abra “Estatísticas do livro” no menu para ver a sessão atual, o tempo restante do capítulo / livro e o tempo total, os caracteres, as consultas e os cartões do livro; “Abrir registros completos” leva à aba Ler da Central de estatísticas.
- Se você desativou a tela inicial nos módulos de recursos: **Configurações → Sistema e sobre → Acesso rápido → Central de estatísticas**.

A Central de estatísticas tem quatro abas no topo: **Visão geral**, **Ler**, **Assistir** e **Jogo**. A Visão geral soma os três domínios; as outras três cobrem cada uma um tipo de mídia. Com a [revisão do Fushi](/faq/srs.pt-BR) ativada, há uma quinta aba **Revisão**, com contagem de revisões, retenção, calibração do modelo e gráficos UM+; ela usa seus próprios intervalos de tempo (1 mês / 3 meses / 1 ano / tudo), e a barra de intervalo e as regras de contagem abaixo não se aplicam a ela.

## O que há na Central de estatísticas

As quatro abas compartilham o mesmo layout, de cima para baixo:

1. **Calendário de estudo**: um calendário sombreado por dia — quanto mais escuro, mais você estudou; toque em um dia para ver os dados desse dia. A linha “Última semana” acima dele usa chamas para mostrar quais dos últimos 7 dias tiveram estudo.
2. **Barra de intervalo**: escolha **Dia / Semana / Mês / Ano / Todos / Personalizado** e avance ou volte com “Período anterior / Próximo período”; depois de voltar no tempo, um botão “Hoje / Esta semana / Este Mês / Este ano” leva você de volta. A semana começa na segunda-feira; “Personalizado” permite escolher qualquer data de início e de fim.
3. **Gráfico de tempo do intervalo**: um gráfico de barras com o tempo de estudo de cada dia do intervalo (por semana ou por mês quando o intervalo é longo).
4. Cartão **Intervalo selecionado**: **caracteres**, **tempo**, **dias ativos**, **consultas**, **cartões criados**, palavras **favoritas** e frases **favoritas** do intervalo; a aba Assistir mostra também os episódios concluídos, e a aba Jogo as sessões de jogo. Sempre que há leitura envolvida, você vê a **velocidade de leitura** em car./h.
5. **Análise** (uma seção recolhível nas abas Ler e Assistir): a aba Ler tem tendências, um resumo de velocidade (velocidade média ponderada, dia mais rápido / mais lento, dia típico) e um detalhamento por fonte (romances / mangá / PDF); a aba Assistir tem a distribuição por hora.
6. **Sessões recentes**: suas últimas sessões de estudo; “Todas as sessões” mostra o histórico completo.
7. **Detalhamento por título**: quanto tempo e quantos caracteres para cada livro, série e jogo, ordenável por tempo, caracteres ou velocidade; toque em uma linha para ver a lista de sessões daquele título.

O widget **Meta diária** da tela inicial permite “Definir meta”: uma meta diária, semanal ou mensal em caracteres (ou palavras), somando leitura, legendas de vídeo e diálogos de galgame. Desde a versão 3.4, as metas podem ser definidas por idioma, contando apenas o conteúdo naquele idioma, e no Android a meta também pode ficar na tela inicial do aparelho como widget.

## Como cada número é contado

Conhecer as regras é o que permite ler os números corretamente.

**Tempo de leitura (romances / PDF / mangá)**

- O cronômetro só corre enquanto você realmente lê. Depois de um tempo sem virar páginas, rolar a tela etc., ele para de contar — configure em **Configurações → Geral → Cronômetro de estudo → Tempo de inatividade**; o padrão é 10 minutos.
- Mudar para outro aplicativo ou abrir um menu ou painel em tela cheia pausa o cronômetro; o pop-up de consulta e a caixa de diálogo do cartão não o pausam, pois fazem parte da leitura.
- **Início do cronômetro de leitura** (no mesmo grupo): **Ao abrir** (padrão), **Após virar a página** (abrir um livro ainda não conta; começa quando você passa da primeira página ou quando um audiolivro começa a tocar) ou **Manual**. Você pode pausar / retomar a qualquer momento com o botão do cronômetro no leitor ou com a tecla `P`.

**Caracteres / páginas lidos**

- Uma página conta como “lida” no momento em que você **sai** dela. Abrir um livro, dar uma olhada e fechá-lo não soma caracteres.
- Voltar a página retira a contagem; avançar de novo a restaura como uma união — ler a mesma página para frente e para trás conta uma vez, e as partes que você pulou não contam.
- Assim, a “velocidade de leitura (car./h)” reflete o quanto você realmente leu. A velocidade só é exibida quando há pelo menos 1 minuto de dados.

**Tempo assistindo (vídeo / anime)**

- Acompanha o estado da reprodução: reproduzindo conta, pausado não; se você mudar para outra janela enquanto o vídeo continua tocando, ainda conta.
- **Só conta a primeira vez que você vê um trecho**: repetir a fala anterior, arrastar para trás para rever ou assistir ao mesmo episódio de novo no dia seguinte não soma tempo; os trechos que você pula avançando também não contam. Assim, em um episódio de 24 minutos, por mais vezes que você o escute, o tempo assistido chega no máximo a 24 minutos. Repetir falas para escuta intensiva é um bom hábito — só não é contado duas vezes.
- Vídeos de servidores de mídia como Jellyfin / Emby e de pares da interconexão também são contados.

**Jogos**

- Os diálogos de galgame capturados pelo hook de texto no Windows contam como caracteres; o tempo de jogo é registrado por sessão de jogo, e sessões com menos de 60 segundos não são salvas.

**Música**

- Com “Contar escuta como tempo de estudo” ativado em **Configurações → Geral → Cronômetro de estudo**, o tempo de escuta e os caracteres da letra da [música](/faq/music.pt-BR) também contam (cada linha uma vez); com a opção desativada, só contam os trechos em que você consultou uma palavra, criou um cartão ou repetiu em loop na página da letra.

**Consultas, cartões e favoritos**

- Cada consulta, cartão e palavra ou frase favorita no leitor, no player de vídeo ou em um jogo é registrada no título e na data correspondentes.

## Quando começa o “hoje”?

Ficou acordado até as 2 da manhã assistindo anime — isso é hoje ou ontem? Toque em **Configurações de estatísticas**, na extremidade direita da barra de intervalo de qualquer aba de estatísticas, e defina **O dia começa às** (uma hora inteira de 0 a 23, padrão 0). Com 4, o estudo às 2 da manhã vai para o dia anterior.

Observe que somente os registros gravados depois da mudança usam o novo limite; o histórico existente não é reagrupado.

A mesma caixa de diálogo tem **Limpar estatísticas**, que limpa o domínio da aba atual (os três na Visão geral). Limpar as estatísticas não afeta suas palavras e frases favoritas, seus cartões (na revisão do Fushi ou no Anki) nem sua biblioteca de jogos, mas não pode ser desfeito.

## Corrigindo erros

- **Excluir uma sessão errada**: encontre-a em “Sessões recentes” ou na lista de sessões de um título e escolha **Excluir sessão** — por exemplo, quando você deixou um livro aberto, foi comer e tinha definido um tempo de inatividade muito longo.
- **Editar sessão**: altere a data de uma sessão (a sessão inteira se move; o horário permanece o mesmo) e a contagem de caracteres.
- **Excluir as estatísticas de um título**: “Excluir estatísticas” remove o tempo, os caracteres e as contagens de consultas / cartões daquele item; as palavras e frases favoritas são mantidas.
- “Limpar todas as sessões” apaga todos os registros de sessão e pede que você confirme duas vezes.

## Vários dispositivos e perfis

- **Os perfis são isolados**: ao trocar para outro perfil, a Central de estatísticas mostra apenas os números desse perfil (as configurações de estatísticas dizem “Mostrando estatísticas apenas do perfil …”). Útil para estudar dois idiomas no mesmo dispositivo ou compartilhá-lo com a família.
- **Com a Interconexão do Fushi**: “Compartilhar estatísticas” em “Compartilhar com dispositivos pareados” (tempo de leitura e de visualização, contagem de caracteres, contadores de consultas e de criação de cartões) vem ativado por padrão, de modo que as estatísticas do celular e do computador se mesclam nos dois sentidos (veja o [guia da Interconexão](/faq/interconnect.pt-BR)).
- **Com a sincronização na nuvem**: **Configurações → Sincronização e backup → O que sincronizar → Sincronizar estatísticas**. Os dois lados precisam ter um perfil com o mesmo nome para que as estatísticas se alinhem.
- As estatísticas de jogos nunca saem do dispositivo.
- Os arquivos de backup também podem incluir estatísticas; veja [Como faço backup e migro meus dados?](/faq/backup.pt-BR)
- Vindo do **Hoshi Reader**? A “Importação de terceiros” traz junto as estatísticas de leitura dele.

## Aproveitando os números

Algumas sugestões práticas:

- **Observe a tendência, não os dias isolados**: um dia com apenas 10 minutos não tem problema; veja se as barras da visualização mensal estão subindo no geral.
- **A velocidade de leitura é o melhor sinal de progresso**: em light novels de dificuldade semelhante, um aumento constante de car./h significa que sua leitura está se tornando automática.
- **Consultas ÷ caracteres** reflete de forma aproximada o quão difícil o conteúdo é para você: consultar menos à medida que avança na mesma obra é um progresso normal; se continuar alto, considere um conteúdo mais fácil — veja [input compreensível](/faq/comprehensible-input.pt-BR).
- **Não exagere nos cartões**: para saber quantos cartões por dia fazem sentido, veja [Quantos cartões devo criar por dia?](/faq/cards-per-day.pt-BR)
- Se quiser se comparar com outras pessoas, experimente o ranking experimental (“Classificação” na barra da tela inicial); nada é enviado até você se cadastrar.
