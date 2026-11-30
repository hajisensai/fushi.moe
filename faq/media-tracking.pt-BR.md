---
title: "O Fushi pode sincronizar o que assisto e leio com AniList, MangaBaka e Bangumi? Como ativo o acompanhamento de mídia e o que é enviado?"
description: "Sim. O «Rastreamento de mídia» é um módulo opcional adicionado no Fushi 3.4 e vem desativado por padrão. Ative em Configurações → Navegação e início → Módulos de funcionalidades e depois entre no Bangumi, AniList ou MangaBaka em Configurações → Rastreamento de mídia. A partir daí, os episódios que você assiste e os capítulos / volumes de mangá e romances que lê no Fushi são enviados automaticamente às suas listas nesses sites. Seu dispositivo se comunica diretamente com os sites, os logins ficam armazenados criptografados no dispositivo e obras marcadas como privadas nunca são enviadas. Os três sites funcionam no Windows, macOS, Linux e Android; no iOS só o Bangumi está disponível."
category: "Instalação e configuração"
order: 57.95
date: 2026-11-30
lang: pt-BR
---

Sim. Se você registra os animes que assiste e os livros que lê no Bangumi, AniList ou MangaBaka, o módulo **Rastreamento de mídia**, adicionado na versão 3.4, pode atualizar essas listas para você. Termine um episódio, um capítulo ou um volume no Fushi e o progresso vai automaticamente para a sua lista nesses sites, sem que você precise atualizá-la manualmente.

É um **módulo opcional e vem desativado por padrão**. Enquanto estiver desativado, nada é enviado a nenhum desses sites.

## Quais sites e o que é registrado

| Site | O que pode acompanhar | Tipos ativados por padrão | Login |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, mangá, romances, jogos | Todos | Token de acesso pessoal |
| **AniList** | Anime, mangá, light novels | Anime | Registre uma vez o seu próprio cliente de API do AniList e cole o token da página de autorização |
| **MangaBaka** | Mangá, romances | Mangá, romances | Token de acesso pessoal |

Em «Sites por tipo de mídia» você escolhe, para cada tipo de mídia, quais sites com login ativo recebem o seu progresso. Por exemplo, os animes podem ir apenas para o AniList, enquanto os mangás vão para o Bangumi e o MangaBaka.

O que é enviado é **até onde você chegou**: episódios para anime, capítulos ou volumes para mangá e romances, além do status na lista (assistindo, concluído etc.). O Fushi sempre segue algumas regras:

- **O progresso nunca diminui**: se um site já mostra mais progresso do que o Fushi, ele não é reduzido.
- **Cuidado com «concluído»**: uma entrada só é marcada como concluída quando você a terminou no Fushi e o total de episódios ou volumes do site foi atingido. Entradas já marcadas como concluídas ou em repetição no site mantêm o status.

## Como ativar

1. Vá em **Configurações → Navegação e início → Módulos de funcionalidades** e ative «Rastreamento de mídia».
2. Em **Configurações → Rastreamento de mídia** (no grupo «Conexões»), faça login:
   - **Bangumi**: siga o link para bgm.tv, crie um token de acesso pessoal com permissão de escrita e cole-o.
   - **AniList**: o AniList só emite tokens para clientes de API registrados, e o Fushi não inclui um próprio. Na primeira vez, registre um cliente no AniList (qualquer nome, com URL de redirecionamento `https://anilist.co/api/v2/oauth/pin`) e informe o ID do cliente no Fushi. Em seguida, o Fushi abre a página de autorização do AniList; aprove e cole de volta o token exibido na página. O ID do cliente fica salvo, então para entrar de novo mais tarde basta um novo token.
   - **MangaBaka**: entre em mangabaka.org, abra Settings › API and apps, crie um token de acesso pessoal (ele começa com `mb-` e é exibido uma única vez) e cole-o.
3. Depois é só assistir e ler normalmente.

O Bangumi aparece como «Integrado ao Fushi: você pode desativá-lo, mas não removê-lo». O AniList e o MangaBaka aparecem como «Incluído no Fushi: você pode desativá-lo ou removê-lo»; portanto, use «Remover» se não os quiser e «Adicionar de volta» se mudar de ideia depois. Depois de instalados e antes do login, eles mostram «Não será usado até você entrar», e nada é enviado enquanto isso.

## Vinculando suas obras às entradas dos sites

O Fushi precisa saber qual entrada do site corresponde ao anime que você está assistindo ou ao livro que está lendo antes de enviar qualquer coisa.

- **Vínculos automáticos**: quando uma obra já foi [coletada (scraping)](/faq/scraping.pt-BR) e tem um ID de banco de dados de anime, ou o título é claro o bastante, o Fushi a vincula enquanto você assiste ou lê e mostra um aviso que você pode «Revisar» ou desfazer. Nada é enviado até esse aviso se fechar. Quando você vincula manualmente, clicar em um resultado de busca faz o vínculo e, de novo, nada é enviado enquanto você ainda pode desfazer.
- **Obras sem correspondência** aparecem em «Precisa de atenção» em **Configurações → Rastreamento de mídia → «Página de acompanhamento»**, cada uma com o motivo («Sem informações coletadas para comparar», «Várias correspondências possíveis», «O último envio falhou» etc.). Abra uma delas para buscar por título, ID ou link e vinculá-la manualmente.
- **Livros e mangás**: o menu do cartão do livro tem «Acompanhar», que mostra ou altera a entrada à qual um volume está vinculado e qual número de volume ele representa. A página de uma série de mangá guarda o vínculo da série inteira, então os volumes que você adicionar depois também são contados.
- **Coleções com várias temporadas**: os sites de acompanhamento listam cada temporada como uma entrada separada, então divida primeiro a coleção por temporada na página dela e vincule cada temporada.

Para deixar uma obra de fora, use «Não acompanhar» (ou «Não acompanhar a série»). Ela vai para «Ignorados» e nunca mais é enviada nem vinculada automaticamente.

A página de acompanhamento tem quatro abas: **Precisa de atenção**, **Vinculados**, **Atividade** (as últimas 500 atualizações enviadas, das mais recentes para as mais antigas) e **Ignorados**. As atualizações que falharem continuam na fila e são enviadas de novo quando a conexão voltar ou você entrar novamente. Você também pode tocar em «Sincronizar agora».

## Privacidade: para onde vão os dados

- **Somente para os sites em que você entrou**: seu dispositivo envia as requisições diretamente para as APIs do Bangumi / AniList / MangaBaka, e nada passa por um servidor do Fushi (o Fushi não tem servidor próprio). Os plugins do AniList e do MangaBaka rodam em um sandbox no seu dispositivo e só podem acessar os domínios dos sites que declaram, listados quando são instalados.
- **Os logins ficam no seu dispositivo**, armazenados de forma criptografada, e são apagados quando você remove o plugin ou sai da conta.
- **Só o progresso e o status são enviados**: qual entrada, até qual episódio / capítulo / volume você chegou e o status na lista. Suas anotações, consultas e cartões nunca são enviados.
- **Obras privadas nunca são enviadas**: o progresso das obras que você definir como **Privado** em «Privacidade» da obra ou da coleção não é enviado a esses sites, e essas obras não são usadas na busca de correspondências.
- **Pare quando quiser**: com o módulo «Rastreamento de mídia» desativado, nada é registrado nem enviado. Seus vínculos, atualizações na fila e logins são mantidos, então ao reativá-lo você continua de onde parou. Quando você desvincula uma obra ou remove um plugin, **o progresso já enviado permanece no site**; apague-o lá mesmo se quiser removê-lo.

Para saber o que mais o Fushi guarda no seu dispositivo e se algo disso é enviado, veja [onde meus dados ficam armazenados?](/faq/data.pt-BR).

## Diferenças entre plataformas

- **Windows, macOS, Linux, Android**: os três sites funcionam, e «Instalar de arquivo» adiciona plugins de acompanhamento de terceiros para outros sites (instale plugins apenas de pessoas em quem você confia).
- **iOS**: as regras da App Store não permitem executar plugins, então só o Bangumi integrado está disponível (informe o token de acesso e toque em «Conectar e verificar»). Não há AniList, MangaBaka nem instalação de plugins no iOS; veja [os limites no iOS](/faq/ios-limits.pt-BR) para entender o motivo.
