---
title: "O que é BitTorrent e como o Fushi o usa para baixar animes? Preciso de um cliente separado?"
description: "BT é baixar sem um servidor central: todos que estão baixando um arquivo o compartilham entre si; o torrent / link magnet é o documento de identidade do arquivo, e mais seeders significam downloads mais rápidos. O Fushi tem um mecanismo libtorrent embutido no Windows, macOS, Linux e Android, então não precisa de um cliente separado, e também pode controlar um qBittorrent externo; as buscas passam pelos sites BT e indexadores Torznab que você mesmo adiciona (o Fushi não traz nenhum site BT), e os downloads concluídos recebem legendas, scraping e organização na estante automaticamente."
category: "Downloads"
order: 95
date: 2026-11-30
lang: pt-BR
---

## O que é BT

Um download comum é "um servidor envia, você recebe". O **BT** (BitTorrent) inverte isso: **não há servidor — todos que estão baixando o arquivo no momento enviam para os demais.** Cada pedaço que você recebe pode ser repassado imediatamente; você pega um pouco de dezenas de pessoas e monta o arquivo inteiro.

Alguns termos:

- **Torrent (.torrent) / link magnet (magnet:)**: não é o arquivo em si, e sim o seu "documento de identidade" — nome do arquivo, tamanho, uma soma de verificação de cada pedaço. Com ele você encontra quem tem o arquivo. Um link magnet condensa essas informações em uma linha de texto, mais fácil de compartilhar que um arquivo .torrent.
- **Seeding (semeadura)**: continuar online depois de terminar e seguir enviando. Mais **seeders** = mais rápido; uma versão antiga com 0 seeders não anda.
- **Leeching / razão de compartilhamento**: baixar sem enviar é leeching; razão de compartilhamento = enviado ÷ baixado. O BT só sobrevive do envio mútuo.
- **Tracker**: o servidor "lista telefônica" que ajuda a encontrar peers; o **DHT** é o jeito sem tracker, em que os peers perguntam uns aos outros — com os dois ativados você encontra mais gente.
- **Site de índice / site BT**: um site que lista quais torrents existem sem armazenar os arquivos. **Torznab** é uma API de índice unificada na qual ferramentas como Jackett / Prowlarr traduzem centenas de sites de índice.
- **Mapeamento de portas (UPnP / NAT-PMP)**: permite que o roteador encaminhe conexões de entrada para você, para que outros se conectem diretamente; o download funciona sem ele, só que mais devagar.
- **IPv6**: o esquema de endereçamento mais novo. No IPv4, a maioria das pessoas fica atrás de um roteador e não consegue se alcançar sem mapeamento de portas; no IPv6 cada dispositivo tem um endereço público e os seeders se conectam diretamente — ativar o IPv6 costuma revelar uma multidão extra de seeders.

O BT em si é apenas um protocolo de transporte; o que é transportado é outra questão — é a mesma coisa baixar uma imagem do Linux ou um episódio de anime.

## O que o Fushi integra

Você não precisa de um cliente de download separado; toda a cadeia está dentro do app:

| Etapa | No Fushi |
|---|---|
| Mecanismo de download | **libtorrent embutido** (Windows / macOS / Linux / Android); ou um **qBittorrent externo** (via WebUI) |
| Fontes de busca | Os **sites BT** e **indexadores Torznab** (Jackett / Prowlarr) que você mesmo adiciona; o Fushi não traz nenhum site BT |
| Identificação da obra | AniList para achar a obra, AniDB para confirmar a identidade; termos de busca preenchidos a partir de títulos originais / apelidos |
| Legendas | Escolha "Incluir legendas" para buscar legendas em japonês no **Jimaku**; OpenSubtitles e SubDL também estão integrados |
| Organização na estante | Download concluído → organizar e renomear → legendas → [scraping](/faq/scraping.pt-BR) → biblioteca de vídeos, tudo automático |
| Novos episódios | **Assinaturas**: verificadas a cada 15 minutos, os novos episódios são baixados sozinhos |
| Audiolivros | Os downloads do catálogo de audiolivros usam o mesmo mecanismo, depois pareados com arquivos de alinhamento da biblioteca de materiais |
| Interconexão | Assinaturas e downloads podem "rodar no host" — entregues ao PC ou NAS que executa o fushi_server |

## Como usar

### Mecanismo embutido: adicione uma fonte e pronto

O mecanismo em si não exige configuração; você só precisa antes adicionar uma fonte de busca, como descrito em "Indexadores Torznab e sites BT" abaixo. Depois, na barra inferior, vá em **Navegar → Descobrir**, encontre a obra, toque em **Buscar recursos** na página dela e baixe uma versão — ela entra na fila (o progresso fica em **Navegar → Downloads**). Na primeira vez, o app pergunta se você quer **ativar upload / seeding** — desligado por padrão; ligado, usa sua banda de upload, mas é mais gentil com o enxame.

- **Assistir enquanto baixa**: assim que uma tarefa começa, ela pode ser colocada na estante e aberta pela biblioteca de vídeos.
- Tem um link magnet ou arquivo .torrent? Use **Adicionar tarefa** no canto superior direito de **Navegar → Downloads** — cole o link magnet ou "Escolher arquivo torrent"; no desktop você também pode arrastar um `.torrent` para a janela.
- Os detalhes da tarefa mostram peers, status dos trackers e tempo de seeding.

Detalhes de uso (filtro de originais, só confiáveis, lotes, assinaturas): [Assistir animes por streaming ou baixar?](/faq/anime-download.pt-BR)

### qBittorrent externo

Se você já tem uma máquina sempre ligada rodando o qBittorrent (típico de um NAS) e quer que ela faça o download:

Em **Configurações → Downloads → Mecanismo e semeadura**, defina o mecanismo de download como **qBittorrent externo**, informe a **URL da WebUI do qBittorrent** (ex.: `http://192.168.1.10:8080`), usuário e senha, e opcionalmente uma **Categoria do qBittorrent** (as tarefas do Fushi são marcadas com ela para você distingui-las no qB).

Quando o qBittorrent roda em outra máquina, os caminhos que ele enxerga diferem dos deste dispositivo, então configure os **Mapeamentos de caminho do qBittorrent**: mapeie a raiz de downloads do qB (digamos `/downloads`) para um local que este dispositivo alcance (`\\nas\downloads` ou uma unidade montada), para que o Fushi encontre os arquivos e os coloque na estante ao terminar.

Os resultados de busca também oferecem **Enviar download** para entregar uma tarefa diretamente ao qB; o restante do fluxo é idêntico.

### Configurações de mecanismo e seeding

Tudo em **Configurações → Downloads → Mecanismo e semeadura**:

- **Upload / seeding**: interruptor, limite de upload, limite de razão de compartilhamento, limite de tempo de seeding — ative para retribuir; ele para sozinho ao atingir o limite.
- **Limites de velocidade**: download / upload em KB/s; por padrão eles **não se aplicam na LAN** (peers da interconexão vão em velocidade máxima).
- **Porta de escuta** (padrão 6881), mapeamento de portas **UPnP / NAT-PMP**, **DHT**, **Descoberta local de peers (LSD)**: os padrões são razoáveis; se você vê poucas conexões, verifique se o roteador bloqueia a porta.
- **Anti-leech**: bane clientes que só baixam ou falsificam o progresso.
- **Assinatura de trackers**: informe a URL de uma lista de trackers e as novas tarefas recebem esses trackers — ajuda versões antigas com poucos seeders.
- **Limite de memória**, **máximo de downloads / seeds ativos**: reduza em celulares.

### Indexadores Torznab e sites BT

O Fushi não traz sites BT; você adiciona cada fonte de busca em **Configurações → Serviços online → Indexadores de recursos**:

- **Sites BT**: toque em "Adicionar site BT" e informe o endereço do site; o Fushi descobre como pesquisá-lo ao adicionar. Em "Usar para", marque o que o site cobre (animes, filmes, séries, mangás, romances, audiolivros, jogos) e experimente "Testar busca". Sites que exigem login aceitam um cookie de login; para sites que o Fushi não reconhece, cole uma "Regra de análise" ("Como escrever uma regra" tem um modelo).
- **Indexadores Torznab**: "Adicionar indexador" e informe o endpoint e a chave de API do Jackett / Prowlarr, opcionalmente IDs de categoria e uma prioridade. As chaves nunca são exportadas nos backups e são sincronizadas com dispositivos pareados pela interconexão (dá para desativar).

Se você atualizou de uma versão antiga, as antigas fontes embutidas foram convertidas uma vez em sites BT seus (mantendo o estado ligado/desligado), e as assinaturas continuam. Sem nenhuma fonte, a página de uma obra mostra "Ainda não há fontes BT para este título. Adicione uma fonte BT para buscar recursos."

## Situações comuns

- **Não baixa / velocidade 0**: veja primeiro os seeders — 0 significa procurar outra versão; depois se o roteador bloqueia a porta de escuta e se o UPnP está ativo; tente ativar uma assinatura de trackers. Um detalhe fácil de esquecer: **o IPv6 está desligado**. Muitos seeders hoje só são acessíveis por IPv6; com o IPv6 ativado no roteador e no sistema (a maioria das operadoras oferece), o número de seeders aos quais você consegue se conectar costuma multiplicar — e peers IPv6 chegam até você sem nenhum mapeamento de portas.
- **Nada encontrado**: primeiro confirme que você adicionou um site BT / indexador Torznab e que o "Usar para" do site inclui a categoria certa (um site marcado só para animes não participa de buscas de filmes); para saber como escrever a consulta, veja [Não acha um anime?](/faq/search-tips.pt-BR).
- **Falha ao enviar para o qBittorrent**: endereço da WebUI, credenciais e se o qB está com a "Interface web do usuário" ativada; sem mapeamentos de caminho entre máquinas, os arquivos concluídos não são encontrados.
- **Parou de semear após renomear**: renomear / mover dentro do Fushi passa pelo mecanismo e mantém o seeding; renomear no gerenciador de arquivos o quebra.
- **iOS**: sem busca nem download, conforme as regras da App Store (todo o módulo Navegar está ausente).
- **"This install is missing the built-in engine runtime"**: pacote incompleto — reinstale com o instalador completo ou mude para um qB externo.
