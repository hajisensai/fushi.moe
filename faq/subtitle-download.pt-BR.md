---
title: "Como encontro legendas em japonês para anime? O Fushi consegue buscar e baixar legendas?"
description: "Sim. Toque em \"Buscar legendas online\" no menu de legendas do player e o Fushi pesquisa ao mesmo tempo no Jimaku, OpenSubtitles, SubDL e na biblioteca de legendas AJATT, associa os arquivos aos episódios e pode baixar uma temporada inteira em lote; as legendas baixadas são alinhadas automaticamente à faixa de legenda embutida do vídeo, prontas para consulta de palavras e para virar cartões de revisão do Fushi ou do Anki."
category: "Vídeo"
order: 84
date: 2026-11-30
lang: pt-BR
---

Quando você aprende japonês com anime, as legendas vêm em primeiro lugar: só com legendas em japonês é possível tocar nas palavras para consultá-las e criar cartões linha por linha. Os vídeos originais quase nunca trazem legendas em japonês, então é preciso uma legenda externa. O Fushi reúne toda a cadeia — buscar → baixar → associar aos episódios → alinhar o tempo — dentro do player, sem que você precise vasculhar sites, baixar, descompactar e renomear arquivos manualmente.

Este artigo explica como usar, quais fontes existem e o que cada uma exige, e o que fazer quando o tempo de uma legenda baixada está errado. Se não houver legendas em japonês em lugar nenhum, como último recurso você pode [gerar uma com reconhecimento de fala](/faq/asr-subtitles.pt-BR).

## Configure primeiro as fontes de legendas

As fontes de legendas são configuradas em um único lugar: **Configurações → Serviços online → Fontes de legendas**. São quatro:

| Fonte | Ideal para | O que exige |
|---|---|---|
| **Jimaku** | Legendas em japonês para anime e filmes/séries japoneses live action — a primeira escolha para quem estuda | Uma chave de API gratuita: cadastre-se ou entre no Jimaku, gere uma na página da conta (jimaku.cc/account) e cole aqui |
| **OpenSubtitles** | Legendas multilíngues para filmes e séries | Uma chave de API já vem embutida no app, então funciona de imediato; opcionalmente, entre com sua própria conta para usar sua cota pessoal de downloads, ou informe sua própria chave; você pode listar os idiomas desejados como códigos separados por vírgula, por exemplo `ja,en` |
| **SubDL** | Legendas em inglês e multilíngues para filmes e séries, associadas por id do IMDb / TMDB | Uma chave de API gratuita (subdl.com/panel/api); os downloads usam uma cota diária anônima por IP |
| **AJATT** | Uma biblioteca gratuita de legendas em japonês (um espelho do kitsunekko) | Nada — vem ativada por padrão; os arquivos de legenda são baixados do GitHub |

Cada fonte tem seu próprio interruptor; quando está desligada, não é pesquisada mesmo que você tenha preenchido uma chave. Além disso, em **Configurações → Vídeo → Legendas → Obtenção e alinhamento** há "**Idioma para busca de legendas**": por padrão ele segue o idioma do próprio vídeo (faixa de áudio / metadados obtidos); escolha um idioma para sempre dar preferência a ele — defina como japonês se é isso que você estuda, e os resultados em japonês aparecem primeiro.

As credenciais de API nunca são exportadas nos backups; se você usa a [Interconexão do Fushi](/faq/interconnect.pt-BR), elas podem ser sincronizadas com os dispositivos pareados para que você não precise digitá-las de novo no outro dispositivo.

## Buscar legendas de um episódio no player

1. Abra o episódio, vá ao menu de **legendas** do player, toque em **Buscar legendas online** para abrir a página de busca de legendas em tela cheia e escolha o escopo **Este episódio**.
2. O nome da série e o episódio já vêm preenchidos a partir do título e dos metadados obtidos; corrija se necessário: coloque o nome da obra em **Nome da série** (tente japonês, inglês ou romaji) e deixe **Episódio (opcional)** vazio para listar todos os episódios.
3. O Jimaku primeiro confirma a **Série** no AniList, para que temporadas diferentes com o mesmo nome não se misturem; quando não consegue confirmar, avisa que os resultados foram buscados diretamente pelo título e podem incluir outras temporadas da série.
4. Toque em **Buscar legendas**, escolha uma entrada de fonte abaixo e depois um arquivo dos resultados para baixar. Os resultados podem ser filtrados por **Idioma** e tipo, e você pode digitar uma palavra-chave em **Filtrar resultados (ex.: WEBRip, BD)** para filtrar por versão.
5. Quando o download termina, a legenda é anexada ao episódio e selecionada; a legenda externa aparece na lista de faixas de legenda e você pode tocar nas palavras para consultá-las.

Dica: os sites de legendas costumam ter um tempo para **BD** e outro para **WEB** do mesmo título; escolher o que corresponde à versão do seu vídeo poupa a maior parte do trabalho de alinhamento ([como ler nomes de release](/faq/release-names.pt-BR)). **Pacotes de temporada** publicados por grupos de fansub também funcionam: o Fushi extrai o episódio desejado do pacote pelo número do episódio. Pacotes ZIP são descompactados diretamente; pacotes RAR / 7z ainda não podem ser descompactados — baixe-os do site, extraia manualmente e anexe o arquivo com **Importar arquivo de legenda…**.

## Baixar uma temporada inteira de uma vez

Não é preciso pesquisar episódio por episódio quando você assiste a uma série completa. Na página de busca de legendas, mude o escopo para **Coleção inteira** (o menu de clique direito de uma coleção na biblioteca e a página de detalhes da coleção também têm a opção **Buscar legendas para coleção**):

- Vincule a série e escolha uma fonte de legendas; o Fushi associa cada episódio a um arquivo de legenda pelo número do episódio no nome do arquivo e divide automaticamente as legendas de pacotes de temporada;
- Toque em **Baixar tudo** para baixar e anexar cada episódio; ao terminar, ele informa quantos foram obtidos;
- **Configurações de legenda da coleção** permitem definir um **Idioma padrão de legenda** apenas para esta obra (vazio = seguir o idioma do próprio vídeo) e uma **Versão preferida** — os downloads em lote escolhem essa versão primeiro, de modo que a temporada inteira compartilhe o mesmo tempo, em vez de um episódio em BD e o seguinte em WEB.

## Sem vontade de buscar manualmente: legendas automáticas

Dois caminhos automáticos, ambos ativos somente depois que uma fonte de legendas for configurada:

- **Legendas junto com downloads de anime**: quando você [baixa anime](/faq/anime-download.pt-BR) com o Fushi e escolhe incluir legendas, as legendas em japonês são associadas pelo Jimaku após o download e emparelhadas episódio por episódio.
- **Buscar legendas automaticamente após a busca de metadados**: com "Buscar legendas automaticamente após busca de metadados" ativado em **Configurações → Vídeo → Legendas → Obtenção e alinhamento**, os vídeos que ainda não têm legenda após a [busca de metadados](/faq/scraping.pt-BR) recebem automaticamente uma das suas fontes de legendas online configuradas. Isso **nunca sobrescreve uma legenda existente**.

## Legenda baixada fora de sincronia: alinhar à faixa embutida

Uma legenda externa não foi feita para o seu arquivo de vídeo exato, então é comum ela adiantar ou atrasar alguns segundos. Muitos vídeos trazem uma faixa de legenda em texto própria (até mesmo em inglês ou chinês) cujos inícios de fala estão exatamente alinhados com este vídeo, e o Fushi a usa como referência:

- **Automático**: **Alinhar automaticamente legendas baixadas** em **Obtenção e alinhamento** (ativado por padrão) alinha as legendas baixadas à faixa de legenda do próprio vídeo — só altera algo quando as evidências são fortes; caso contrário, deixa a legenda como está;
- **Manual**: durante a reprodução, abra a **Bancada de legendas** pelo menu de legendas e toque em **Alinhar às legendas embutidas** em suas ferramentas. Se houver correspondência, uma nova legenda alinhada é salva (a original não é alterada); quando o resultado é incerto, uma caixa de diálogo mostra o deslocamento sugerido e deixa você decidir; se não houver correspondência (episódio errado, corte diferente), ele avisa e deixa tudo como estava;
- Se esta legenda foi alinhada automaticamente no momento do download, o mesmo botão oferece **Restaurar original**, que restaura o tempo original como uma nova legenda.

Se o vídeo não tem uma faixa de legenda em texto para servir de referência, use o controle deslizante de sincronização, **Alinhar legenda**, **Alinhamento de forma de onda** ou **Reajustar tempo com modelo de fala** para corrigir linha por linha — veja [as legendas não acompanham a imagem](/faq/subtitle-sync.pt-BR).

## Situações comuns

- **A busca diz que nenhuma fonte de legendas está configurada, ou que todas as fontes online estão desligadas**: vá a **Configurações → Serviços online → Fontes de legendas** e ative pelo menos uma. Para apenas experimentar, AJATT e OpenSubtitles não exigem nenhum preenchimento.
- **Uma fonte "rejeitou a chave de API"**: a chave está errada ou expirou; gere uma nova nesse serviço e cole novamente.
- **"Nenhuma legenda encontrada para o episódio N"**: limpe o campo de episódio para ver todos os resultados — alguns arquivos de legenda não têm número de episódio e o Fushi avisa que há arquivos sem identificação que você pode tentar; ou tente outra grafia do título (original japonês / inglês) ou outra fonte.
- **Os resultados são de outra temporada**: escolha a temporada certa no campo da série ou acrescente a temporada ao nome da série.
- **Quer chinês / inglês ao lado como referência**: baixe um como legenda secundária — veja [usar legendas secundárias (bilíngues) como ponte](/faq/secondary-subtitle.pt-BR).
- **Você já tem um arquivo de legenda localmente**: uma legenda externa na mesma pasta e com o mesmo nome é detectada automaticamente; para arquivos com nome diferente, use **Importar arquivo de legenda…** no menu de legendas. Para as diferenças entre os formatos de legenda, veja [formatos de legenda](/faq/subtitle-formats.pt-BR).
- **Legendas chinesas embutidas na imagem atrapalham as japonesas**: ative "Máscara de legendas" no grupo "Legendas embutidas" de **Configurações → Vídeo → Legendas** e defina seu posicionamento como **Inteligente**; ela usa OCR no próprio dispositivo para cobrir o texto embutido somente enquanto há texto na tela.

Se você ainda não tem o Fushi, baixe-o na [página de download](/pt-br/download).
