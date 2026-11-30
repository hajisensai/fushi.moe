---
title: "O que é scraping e como funciona o scraping do Fushi?"
description: "Scraping = descobrir de qual série é um arquivo a partir do nome e buscar pôster, sinopse, nota e lista de episódios em um banco de dados online. Fontes de vídeo configuradas como \"Por série\" fazem scraping automaticamente — com o AniDB como fonte principal por padrão (seguindo a abordagem do Shoko) e o TMDB complementando, ou MAL / TMDB como principal, se preferir — e tudo o que for incerto fica em \"Aguardando confirmação\" para você escolher; livros, mangás e jogos também podem buscar capas e detalhes, no Bangumi, MangaBaka, VNDB, DLsite e outros."
category: "Vídeo"
order: 85
date: 2026-11-30
lang: pt-BR
---

## O que é scraping

Você tem um arquivo no disco chamado

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Para o computador, isso é só uma string. **Scraping** é: primeiro reconhecer pelo nome do arquivo que este é *Frieren: Beyond Journey's End*, episódio 1, e depois buscar em um banco de dados online o **pôster, a sinopse, a nota, as listas de temporadas e episódios e as datas de exibição** da série e guardá-los localmente. Depois disso, sua biblioteca de vídeos deixa de ser um monte de nomes de arquivo e vira uma parede de capas, e ao abrir uma série você vê o título e a miniatura de cada episódio.

O termo vem de softwares de biblioteca de mídia como Jellyfin / Plex / Kodi (um "scraper" extrai informações de páginas da web); os bancos de dados são sites como [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) e [VNDB](https://vndb.org/).

## O que o Fushi busca

| Tipo | Fonte de dados | O que você recebe |
|---|---|---|
| **Vídeo** (anime, séries, filmes) | AniDB primeiro por padrão (títulos mais reconhecimento opcional por hash do arquivo), TMDB acrescenta pôsteres e sinopses; MAL ou TMDB podem ser a fonte principal | pôster, sinopse, nota, listas de temporadas / episódios, informações de exibição |
| **Livros, mangás** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (exige seu próprio ID de aplicativo) | capa (capas por volume para mangás) |
| **Jogos** (galgame) | VNDB, Bangumi, DLsite | capa, sinopse, data de lançamento e mais |

O vídeo é onde o scraping mais importa; o restante deste artigo trata principalmente dele.

## Vídeo: automático por padrão

Ao importar uma pasta local, há duas maneiras de organizá-la:

- **Por série** (padrão): reconhece séries e episódios pelos nomes dos arquivos e depois associa os dados da série — **é aqui que ocorre o scraping**.
- **Por pasta**: uma coleção por subpasta de primeiro nível, apenas organizando. Para pastas separadas por dificuldade, curso ou tema.

Com "Por série", o Fushi começa o scraping assim que a varredura termina (a opção "Buscar metadados após varredura" da fonte e a opção global de busca automática de detalhes dos itens vêm ativadas por padrão); os vídeos de downloads de anime também passam por scraping antes de entrar na biblioteca (`download → organização → legendas → scraping → biblioteca`). Há mais uma etapa: **Buscar legendas automaticamente após busca de metadados** pega uma legenda das suas fontes online configuradas para os vídeos que ainda não têm nenhuma.

O scraping funciona por **confiança**: só um **único resultado exato** para o título identificado é aplicado automaticamente; se houver vários candidatos com o mesmo nome, ou nenhum resultado, ele não chuta — o item vai para **Aguardando confirmação** para você decidir. A biblioteca de vídeos mostra um aviso "N séries ainda não tiveram a identidade confirmada" com um botão "Confirmar".

## Aguardando confirmação: escolha a série você mesmo

O painel **Tarefas em segundo plano** na página da fonte de vídeo tem três abas: **Tarefas atuais / Aguardando confirmação / Tarefas recentes**. Em "Aguardando confirmação", abra uma série:

- **Por título**: os resultados vêm com capas e anos; ao selecionar um, ele é associado;
- **Por ID**: escolha MAL, filme do TMDB ou série de TV do TMDB, digite o ID ou simplesmente cole a URL da página oficial da obra.

Uma série com scraping errado também pode ser corrigida: menu da coleção → **Buscar novamente detalhes e capa** → escolha a entrada certa. Uma associação manual fica protegida — execuções automáticas posteriores não a alteram; capas que você mesmo definiu (uma imagem local escolhida, um pôster que veio com a pasta) também nunca são sobrescritas.

Se um episódio específico cair na temporada / episódio errado, use **Fixar em temporada/episódio…** no menu desse episódio; a fixação é mantida em todos os scrapings seguintes. Várias temporadas misturadas em uma coleção? O menu da coleção tem **Dividir por temporada**.

## Como nomear os arquivos para serem reconhecidos

O analisador de nomes de arquivo do Fushi segue a linha do Jellyfin / anitomy: remove tags de fansub, qualidade e codec, e entende `S01E01`, `第2季`, `2nd Season`, `Season 2`. Uma estrutura confiável:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Algumas regras práticas:

- **uma pasta por série**; o número da temporada pode ficar só na subpasta (`Season 2` / `S02` / `第2季`);
- **complete os números de episódio com zero à esquerda** (`01`, não `1`) — saber se `Show 2.mkv` é a temporada 2 ou o episódio 2 é cara ou coroa, embora, para um lote como `Show 1 … Show 12` na mesma pasta, o Fushi descubra os números dos episódios comparando os arquivos vizinhos;
- **use o título original ou o título oficial em inglês**, em vez de um apelido inventado por você;
- se um nome de arquivo não for reconhecido e você não quiser renomeá-lo, use as **Regras de identificação** (abaixo) ou ative o reconhecimento de arquivos pelo AniDB.

## Configurações avançadas

A fonte principal, as palavras identificadoras e o idioma dos metadados ficam em **Configurações → Vídeo → Biblioteca**; a conta do AniDB e a chave de API do TMDB ficam em **Configurações → Serviços online → Coleta de metadados**; e cada fonte tem suas próprias **Configurações de busca da fonte**:

- **Fonte principal de metadados**: AniDB (identidade por hash + XML de anime) por padrão, com temporadas e episódios organizados à moda do AniDB e o TMDB sempre complementando; MAL (via Jikan) ou TMDB podem ser escolhidos no lugar. Quando a fonte principal não tem um único resultado exato ou está indisponível, outra fonte preenche automaticamente. Trocar a fonte principal não reidentifica obras já reconhecidas. O idioma dos metadados (sinopse, idioma do pôster do TMDB) pode ser definido por fonte.
- **Regras de identificação**: reescrevem os nomes de arquivo antes do reconhecimento, uma regra por linha — bloqueio é uma regex simples; substituição `A => B`; deslocamento de episódio `antes <> depois >> EP+1` (por exemplo, para trazer de volta a 1 uma segunda temporada numerada a partir de 13).
- **Identificar arquivos com AniDB ED2K**: identifica a série e o episódio pelo hash do arquivo no AniDB — funciona por mais bagunçado que esteja o nome. A opção vem ativada por padrão, mas só funciona depois que seu nome de usuário, sua senha e a **chave de API UDP do AniDB** (que você mesmo define no seu perfil do AniDB → Configurações → Conta) estiverem preenchidos. Só o tamanho e o hash do arquivo são enviados, o login UDP é criptografado de ponta a ponta e a chave em si nunca sai do seu dispositivo. "Testar login do AniDB" verifica a configuração.
- **Chave de API do TMDB**: já vem uma embutida; informe a sua só se o scraping quebrar ou se quiser sua própria cota.
- **Política de gravação de NFO e imagens**: os dados obtidos podem ser gravados como arquivos `.nfo` e `poster.jpg` ao lado dos vídeos — o Jellyfin / Kodi leem o mesmo formato. O padrão é "Gravar somente quando ausente"; arquivos de terceiros e os que você editou são protegidos e nunca sobrescritos.
- **Campos bloqueados**: bloqueie título, capa e outros campos nos detalhes da obra para que um novo scraping mantenha seus valores.
- **Limpar todos os registros de busca**: apaga detalhes, associações e os NFO / capas gerados pelo Fushi; arquivos de vídeo, progresso de reprodução e legendas permanecem.

## Livros, mangás, jogos

- **Livros / mangás**: **Buscar capa online** na caixa de edição: escolha uma fonte e pesquise por título / autor (o openBD exige um ISBN), depois "Usar" o resultado certo; para mangás, o MangaBaka também oferece capas por volume.
- **Jogos**: **Buscar metadados** no menu do cartão pesquisa no VNDB / Bangumi / DLsite pelo nome atual assim que abre; a caixa de busca também aceita um ID da fonte (como um número RJ do DLsite) para fixar a entrada exata, e jogos cujo nome de pasta contém um número RJ são buscados diretamente por esse número. Os candidatos mostram capas, e "Usar" grava capa e sinopse juntas.
- **Curadoria da biblioteca** (desde a 3.4.0): "Fazer a curadoria da biblioteca inteira agora" preenche metadados e capas ausentes, organiza coleções e vincula a mesma obra entre mídias, reunindo as correspondências incertas em uma única lista de pendências. Algumas etapas usam o provedor que você definiu em "Configurações › IA" e enviam a ele títulos, autores, anos e dados semelhantes; sem IA, só as etapas que não usam IA são executadas.
- **Buscar tudo** no menu da biblioteca roda em lote: vídeos são pontuados por título, ano e mais; livros e jogos exigem uma correspondência única e exata de título para serem aplicados automaticamente; o resto vai para a confirmação pendente.

## Com a interconexão

Quando um celular assiste a vídeos remotos de um host no PC, os dados obtidos no host são a referência e são sincronizados com o celular automaticamente; para uma série que ainda não passou por scraping, o celular pode escolher **Raspar no host** ou **Buscar localmente e gravar de volta no host**. Veja [Interconexão do Fushi](/faq/interconnect.pt-BR).

## Situações comuns

- **Série errada reconhecida**: escolha manualmente em aguardando confirmação / busque novamente; para um nome de arquivo que sempre falha, adicione uma regra de identificação.
- **Uma série dividida em várias**: geralmente é notação inconsistente de temporada / episódio nos nomes dos arquivos (`S02E01` aqui, `- 13` ali) — unifique-os ou use a regra de deslocamento de episódio; fixe episódios individuais com "Fixar em temporada/episódio…".
- **Pôster no idioma errado**: altere o "Idioma dos metadados" da fonte.
- **A busca falha / limite de requisições**: AniDB e MAL (via Jikan) têm limite de requisições, e o AniDB bane temporariamente clientes que pedem demais, então é normal o scraping em massa ser um pouco lento; se não for possível conectar agora, tente de novo daqui a pouco.
- **Scraping vs. "sincronização com o Bangumi"**: o scraping traz dados para dentro; a sincronização com o Bangumi envia seu progresso de visualização / leitura para sua conta do Bangumi.
