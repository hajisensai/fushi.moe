---
title: "Glossário: o que significam SRS, mineração, raw, furigana, pitch accent e hook?"
description: "Imersão, SRS, mineração, raw, furigana, pitch accent, frequência, dicionário monolíngue, OCR, transcrição, hook, scraping, seeding, extensão / fonte / repositório, interconexão, build de depuração… agrupados por tema, uma linha cada. Volte aqui sempre que outro artigo usar uma palavra que você não conhece."
category: "Sobre o Fushi"
order: 35
date: 2026-11-30
lang: pt-BR
---

Agrupados por tema, uma ou duas frases cada. Os termos com link têm um artigo completo.

## Método de estudo

- **Imersão**: adquirir um idioma assistindo, ouvindo e lendo grandes quantidades de conteúdo de que você gosta nesse idioma, em vez de decorar regras e fazer exercícios. O app inteiro foi feito para isso; a teoria está no [guia de imersão](/pt-br/immersion).
- **Input compreensível / i+1**: conteúdo um pouco acima do seu nível atual — quase tudo entendido, algumas palavras novas — é o input mais eficaz. É a régua para escolher material.
- **Estudo ativo / imersão passiva**: ativo = consultar, minerar, revisar; passivo = anime tocando ao fundo. Você precisa dos dois: o primeiro pequeno e preciso, o segundo em volume.
- **SRS (repetição espaçada)**: revisar algo pouco antes de esquecer; a [revisão do Fushi](/faq/srs.pt-BR) integrada e o Anki são esse tipo de software.
- **Anki**: software de SRS gratuito e a alternativa à revisão do Fushi: os cartões criados pelo Fushi vão por padrão para a revisão do Fushi, ou podem ser enviados ao Anki para serem revisados lá. [O que é e qual instalar](/faq/anki-intro.pt-BR).
- **FSRS**: o algoritmo de agendamento mais novo do Anki, desativado por padrão — [ative manualmente](/faq/anki-basics.pt-BR); a revisão do Fushi também pode usar o FSRS-7.
- **RWKV**: o agendador padrão da revisão do Fushi; uma rede neural que estima, a partir de todo o seu histórico de revisões, o quanto você ainda lembra de cada cartão agora.
- **Mineração**: transformar palavras desconhecidas do que você está assistindo em cartões para a revisão do Fushi ou o Anki. No Fushi é o botão de mais no popup de consulta. [O que é sentence mining](/faq/sentence-mining.pt-BR).
- **Baralho**: um grupo de cartões, tanto na revisão do Fushi quanto no Anki; **tipo de nota / template**: quais campos o cartão tem e como seus dois lados são exibidos. A revisão do Fushi usa "Fushi card" por padrão; os cartões enviados ao Anki usam o template **Lapis** por padrão.
- **Kaishi 1.5k**: um baralho inicial de 1.500 palavras para iniciantes absolutos; quando você já conseguir ler frases simples, comece a se imergir.

## Japonês

- **Kana / gojūon**: hiragana e katakana, 46 sons básicos cada, a base do japonês escrito e a primeira coisa que você precisa memorizar.
- **Furigana**: pequenas leituras em kana impressas acima dos kanji. O leitor e os dicionários do Fushi podem exibi-las.
- **Pitch accent**: a subida e a descida do tom dentro de uma palavra — はし com tons diferentes é 箸 ou 橋. As marcas de acento no popup de consulta e o dicionário de pitch accent se referem a isso.
- **Frequência**: com que frequência uma palavra aparece em um corpus; número menor = mais comum. Serve para julgar se uma palavra merece um cartão e para [ordenar os cartões novos](/faq/anki-basics.pt-BR).
- **Monolíngue / bilíngue**: dicionários classificados pelo idioma das definições. O monolíngue (J–J) explica japonês em japonês; o bilíngue acrescenta uma tradução. A partir do nível intermediário, o monolíngue deve ser o seu principal.
- **Dicionário kokugo**: um dicionário de japonês feito para falantes de japonês (Meikyō, Daijisen, Shinmeikai e similares).
- **Romaji**: japonês escrito em letras latinas, `Sousou no Frieren`. [Use-o ao procurar lançamentos](/faq/search-tips.pt-BR).
- **Raw / subbed**: o original sem legendas traduzidas / uma versão com elas; para japonês, você quer raws. [Mais termos de nomes de lançamentos](/faq/release-names.pt-BR).

## Consultas e dicionários

- **Popup de consulta**: a janela de dicionário que abre quando você toca em uma palavra — definições, pitch accent, frequência, áudio e o botão de mais ficam nela.
- **Yomitan**: a extensão de consulta para navegador (antes Yomichan); seu formato de dicionário virou o padrão de fato e o Fushi o lê diretamente. [O que é a consulta com Shift](/faq/browser-lookup.pt-BR).
- **Dicionários Yomitan / MDX / DSL / StarDict**: os formatos de dicionário que o Fushi aceita, [como importá-los](/faq/dictionaries.pt-BR).
- **Pacote recomendado**: o download de 9,5 GB com um toque no onboarding — dicionários, pitch accent, frequência, biblioteca de pronúncia. [Posso pular](/faq/pack.pt-BR).
- **Biblioteca de pronúncia / fontes de áudio**: de onde vem o áudio da palavra atrás do botão de alto-falante; é possível configurar bibliotecas locais e fontes online.
- **Consulta global**: selecione texto em outro app e chame a consulta do Fushi com um atalho (Windows / macOS / Linux) ou pelo menu de texto do sistema / bolha flutuante (Android). [Como usar](/faq/global-lookup.pt-BR).
- **Desflexão**: transformar 食べなかった de volta em 食べる antes de consultar. Os dicionários listam formas base; por isso qualquer forma flexionada ainda encontra o verbete.

## Legendas e vídeo

- **Externa / embutida / gravada na imagem**: um arquivo de legenda ao lado do vídeo / uma faixa dentro do mkv / texto pintado na imagem. [Quais podem ser consultadas](/faq/subtitle-types.pt-BR).
- **SRT / ASS / VTT**: três formatos de legenda em texto. [As diferenças](/faq/subtitle-formats.pt-BR).
- **Legenda primária / secundária**: as duas faixas de legenda que o Fushi exibe ao mesmo tempo — a primária para consultas, a secundária como referência de tradução. [Usar uma legenda secundária para fazer a transição](/faq/secondary-subtitle.pt-BR).
- **Sincronização / deslocamento**: adiantar ou atrasar toda a legenda para combinar com o som. [Quando está fora de sincronia](/faq/subtitle-sync.pt-BR).
- **Jimaku**: um site de legendas em japonês mantido pela comunidade; os downloads de anime do Fushi podem buscar nele automaticamente.
- **mkv / mp4, H.264 / HEVC, 1080p, bitrate**: contêiner, codec, resolução, nitidez. [Os termos de vídeo](/faq/video-basics.pt-BR).
- **BDRip / WEB-DL / TVRip, grupo de lançamento, batch**: de onde veio um lançamento e como foi publicado. [Como ler nomes de lançamentos](/faq/release-names.pt-BR).
- **Scraping**: reconhecer uma série pelo nome do arquivo e buscar pôster, sinopse e lista de episódios na web. [O que é e como usar](/faq/scraping.pt-BR).
- **Metadados**: os dados que o scraping traz. **NFO**: o formato de arquivo que os guarda ao lado do vídeo; o Jellyfin / Kodi também o leem.
- **Jellyfin / Emby / Plex**: servidores de mídia que ficam em um NAS e transmitem vídeo para seus dispositivos; o Fushi se conecta diretamente aos três. [O que são](/faq/media-servers.pt-BR), [como conectar](/faq/jellyfin-setup.pt-BR).
- **Streaming / transcodificação**: reproduzir enquanto transfere / o servidor converter o vídeo em tempo real em algo que o cliente consiga reproduzir.

## Mangá e livros

- **OCR**: reconhecer texto em imagens. O mangá precisa passar por OCR antes de você poder tocar nas palavras; o modelo integrado do Fushi roda no próprio dispositivo. [Ler mangá online](/faq/manga-online.pt-BR).
- **mokuro / .mokuro**: um formato de mangá que carrega os resultados do OCR (posição e conteúdo de cada linha em cada página) dos quais o toque em palavras do Fushi depende; o catálogo Mokuro integrado já traz títulos com isso pronto.
- **EPUB / TXT**: os formatos de ebook que o Fushi lê; converta os outros (mobi, azw3) com o Calibre.
- **Audiolivro / arquivo de alinhamento**: áudio narrado mais uma legenda que alinha o áudio ao texto. [Como os três se encaixam](/faq/audiobook.pt-BR).
- **Transcrição (ASR)**: fazer uma máquina ouvir o áudio e escrever o texto. O Fushi a usa para gerar arquivos de alinhamento de audiolivros sem legenda, inteiramente no dispositivo.
- **Taxa de correspondência**: a proporção das falas do audiolivro que encontraram seu lugar no texto; ajuste a janela de busca quando estiver baixa.

## Fontes online e downloads

- **Extensão / fonte / repositório**: uma extensão é um APK que contém uma ou mais fontes online (adaptadores para um site); um repositório é o endereço que lista as extensões instaláveis. O Fushi é compatível com extensões do **Mihon** (mangá) e do **Aniyomi** (vídeo), e usa plugins do **LNReader** para novels. [Como instalar](/faq/mihon.pt-BR).
- **Stream (hoster)**: as diferentes origens de reprodução do mesmo episódio em uma fonte de vídeo, variando em qualidade e disponibilidade.
- **BT / torrent / link magnet / seeding / tracker / DHT**: tudo explicado no [artigo sobre BT](/faq/bittorrent.pt-BR).
- **Site de BT**: um site de índice que lista torrents. O Fushi não inclui sites de BT; você adiciona os seus em Configurações → Serviços online → Indexadores de recursos. **Torznab**: uma API unificada de sites de índice fornecida por Jackett / Prowlarr, adicionada no mesmo lugar.
- **Explorar**: um módulo da barra inferior que reúne Descobrir, fontes online, extensões e tarefas de download (ausente no iOS).
- **Download com IA**: diga o título a uma IA e ela encontra a obra, escolhe um lançamento e baixa ou assina, usando um provedor de IA que você configura. [Como funciona](/faq/ai-download.pt-BR).
- **qBittorrent**: um cliente de BT comum que o Fushi pode controlar externamente.
- **Assinatura**: fazer o Fushi verificar novos episódios periodicamente e baixá-los automaticamente.
- **AniList / MAL / AniDB / VNDB / Bangumi**: bancos de dados de obras que o Fushi usa para identificar séries, buscar detalhes e registrar o progresso.

## Galgame

- **Galgame / visual novel (VN)**: jogos que avançam por texto, arte de personagens e dublagem — o material de imersão mais rico que existe. [Como conectar um ao Fushi com hook](/faq/galgame.pt-BR).
- **Hook / texthooker**: extrair do processo do jogo o diálogo exibido no momento. **Código especial (H-code)**: uma regra de captura escrita à mão para um jogo específico, usada quando o motor não é reconhecido.
- **Thread de texto**: os vários fluxos de texto que um hook captura; você escolhe o que tem o diálogo limpo.
- **Troca de localidade / Locale Emulator**: iniciar jogos antigos em localidade japonesa sem mudar o idioma do sistema, para evitar texto corrompido.
- **Upscaling / Magpie**: uma ferramenta que amplia a janela de um jogo de baixa resolução para tela cheia.

## Recursos do próprio Fushi

- **Interconexão**: conexão direta entre dispositivos Fushi, um como **host** compartilhando sua biblioteca, os outros como **clientes**; LAN em casa e, de fora, ele escolhe automaticamente uma rota que funcione ou passa por um túnel P2P. [Como configurar](/faq/interconnect.pt-BR).
- **fushi_server / servidor Fushi**: um host Fushi sem interface gráfica, executado em um NAS ou servidor, que baixa, transcreve, faz OCR e executa a revisão do Fushi para seus dispositivos. [Como implantar](/faq/server.pt-BR).
- **Estável / debug**: os dois canais de download; o debug recebe os novos recursos primeiro. [A diferença](/faq/channels.pt-BR).
- **Onboarding**: o assistente de configuração na primeira execução; execute-o novamente em Configurações → Geral → Guia de primeiros passos. [Os passos](/faq/onboarding.pt-BR).
- **Mangá com voz**: transformar um volume de mangá em uma versão em áudio com várias vozes que você pode ouvir enquanto lê. [Como fazer](/faq/voiced-manga.pt-BR).
- **Acompanhamento de mídia**: um módulo opcional que sincroniza o que você assiste e lê no Fushi com o AniList, MangaBaka e Bangumi. [Como ativar](/faq/media-tracking.pt-BR).
- **Extensão do navegador**: a extensão própria do Fushi para consultas em qualquer página da web. [Consulta com Shift](/faq/browser-lookup.pt-BR).
- **Backup na nuvem / Sincronização e backup**: fazer backup dos dados no Google Drive / WebDAV ou em um arquivo local, [onde ficam seus dados](/faq/data.pt-BR).
