---
title: "Como ler web novels online no Fushi com plugins do LNReader e baixá-las como EPUB para a estante?"
description: "O Fushi é compatível com plugins de novels do LNReader: adicione você mesmo um repositório de plugins, instale fontes de novels e depois pesquise e leia web novels online com consulta ao toque e criação de cartões; ou baixe um intervalo de capítulos como EPUB, com sumário e ilustrações, para ler offline pela estante. Disponível no Windows, macOS, Android e Linux; o iOS não tem este recurso."
category: "Livros"
order: 64
date: 2026-11-30
lang: pt-BR
---

Quer praticar leitura com web novels em japonês sem copiar páginas da web à mão? O Fushi tem um runtime integrado para plugins do [LNReader](https://github.com/LNReader/lnreader-plugins): cada plugin corresponde a um site de novels e, depois de instalado, você pode pesquisar, navegar pela lista de capítulos e ler online dentro do próprio Fushi. Ao ler, você **toca nas palavras para consultá-las e toca no mais para criar cartões**, como em um EPUB comum, e a posição de leitura e as estatísticas são registradas normalmente. Para ler offline, baixe um intervalo de capítulos como um único EPUB para a sua estante.

## Primeiro, confira a sua plataforma

- **Windows, macOS, Android**: disponível.
- **Linux**: disponível; os plugins rodam no WPE WebKit (incluído no Flatpak; a versão tar.gz usa o WPE instalado no seu sistema e, se esse componente estiver faltando, a página de fontes de novels informa o que falta e o que instalar).
- **iOS**: **não disponível**. Pelas regras de revisão da App Store, a versão para iOS não traz nenhuma fonte online (nem de mangá, nem de vídeo, nem de novels); a estante, a leitura de livros locais, as consultas e a criação de cartões não são afetadas. Para ler web novels no iOS, baixe-as como EPUB em um computador e importe-as, ou leia-as a partir do computador pela [Interconexão do Fushi](/faq/interconnect.pt-BR).

## Passo 1: adicione um repositório de plugins (o Fushi não inclui nenhum)

Os plugins do LNReader são scripts de terceiros que buscam conteúdo em sites; o Fushi não os mantém. **O Fushi não inclui nenhum repositório de plugins de novels**: a lista está vazia na primeira vez que você a abre, e você precisa adicionar um repositório em que confie.

1. Abra **Navegar → Extensões** na barra inferior e escolha **Romances** como tipo de conteúdo no topo. A subaba «Extensões» de Livros é a mesma página.
2. Toque em **Repositórios** no cabeçalho e depois em **Adicionar loja de extensões**.
3. Cole a URL do índice do repositório. O índice de um repositório do LNReader é um arquivo JSON (geralmente chamado `plugins.min.json`) fornecido pelo autor do repositório; se o endereço estiver errado ou o conteúdo não for um índice de plugins do LNReader, você recebe um erro e nada é adicionado. Antes de adicionar, o Fushi avisa para «adicionar apenas repositórios em que você confia»: os plugins são scripts que rodam no seu dispositivo e acessam sites em seu nome, então não adicione repositórios de origem desconhecida.

Depois, toque em **Atualizar lojas** quando um repositório tiver novidades; se o endereço dele mudar, use **Editar URL do repositório**; quando não precisar mais dele, **Remover loja de extensões**.

Uma observação para quem usa há muito tempo: versões antigas traziam o repositório oficial do LNReader embutido. Se você instalou plugins dele naquela época, após a atualização ele é mantido como uma entrada de repositório comum, que você pode excluir como qualquer outra que adicionou; se nunca o usou, ele não aparecerá mais.

Não encontra Navegar na barra inferior? «Navegar» é um módulo de funcionalidades que você pode ativar e desativar; habilite-o em **Configurações → Navegação e início → Módulos de funcionalidades**. As subabas «Fontes» e «Extensões» da página Livros não dependem desse interruptor.

## Passo 2: instale fontes de novels

Depois de adicionar um repositório, a lista de extensões mostra os plugins que ele oferece. Você pode filtrar por **Idioma** (escolha japonês se estiver aprendendo japonês) e pesquisar pelo nome do plugin.

- Toque em **Instalar** para um único plugin, ou em **Instalação em massa** para vários de uma vez;
- Quando o repositório tiver uma versão mais nova, toque em **Atualizar** ou em **Atualizar tudo**.

Os plugins instalados aparecem em **Navegar → Fontes** (escolha «Romances») e na subaba «Fontes» de Livros. Fixe os que você mais usa com **Fixar no topo**; se um plugin guarda dados, como tokens de login, e você quer apagá-los, use **Limpar dados da fonte** (o plugin em si continua instalado).

## Passo 3: pesquise e leia online

Abra uma fonte:

- **Populares / Recentes** permitem ver os rankings do site, e **Pesquisar novels**, no topo, encontra obras por palavra-chave; se o plugin for compatível, também há **Filtros** (gênero, status etc.).
- Ao tocar em uma obra, abre-se a página de detalhes: capa, autor, status (Em andamento, Concluída, Em hiato…), sinopse e a lista completa de **Capítulos**.

Toque em **Ler online** para abri-la no leitor do Fushi. Na primeira vez que você abre uma obra online, o Fushi cria o livro na sua estante com sumário e capa, e só busca o texto de um capítulo no site quando você chega a esse capítulo, então não há espera pelo livro inteiro. Os capítulos já lidos ficam em cache; se você estiver offline e abrir um capítulo que não foi carregado, verá «Este capítulo ainda não foi carregado» — reabra o capítulo quando voltar a ficar online.

Um livro lido online é apenas um livro comum na sua estante: os modos paginado / rolagem / visual novel, o texto vertical e horizontal, as fontes e os tamanhos funcionam normalmente (veja [Qual modo de leitura devo usar?](/faq/reader-modes.pt-BR) e [Configurações de tipografia](/faq/reader-typography.pt-BR)), e as consultas, a criação de cartões e as estatísticas de leitura são exatamente as mesmas de um EPUB comum — veja [Como ler light novels em EPUB no Fushi?](/faq/epub-reader.pt-BR).

Para acompanhar uma obra a longo prazo, toque em **Adicionar à estante** na página de detalhes; para obras que já estão na estante, o botão principal passa a ser **Continuar lendo**. Não quer mais? Toque em **Remover da estante** — isso também apaga os capítulos em cache e o seu progresso de leitura.

## Passo 4: baixe um intervalo de capítulos como EPUB

A leitura online depende do site. Para ficar totalmente offline ou ler em outro dispositivo, faça o download:

1. Toque em **Baixar** na página de detalhes para abrir a caixa de diálogo **Baixar capítulos**;
2. Arraste o controle deslizante de intervalo para escolher o primeiro e o último capítulo; a caixa mostra «Os capítulos X–Y (N) serão salvos na sua estante como um único EPUB»; para a obra inteira, toque em **Todos os capítulos**;
3. Toque em **Baixar**; o progresso mostra qual capítulo está sendo buscado e depois «Gerando EPUB…»; quando terminar, você é avisado de que ele foi adicionado à estante.

Você também pode tocar em «Baixar a partir deste capítulo» ao lado de um capítulo da lista para iniciar o intervalo ali mesmo.

O resultado é um EPUB padrão: **o título de cada capítulo entra no sumário**, e a capa e as ilustrações dos capítulos são incluídas. A partir daí é exatamente como um livro que você mesmo importou — sem depender mais do site, e você pode até combiná-lo com um audiolivro. Se um capítulo falhar durante o download, você é informado de qual foi, para baixar de novo a partir dele; cancelar no meio não deixa meio livro para trás.

## Situações comuns

- **Aviso de verificação do site**: o site usa uma verificação humana, como a do Cloudflare, e as requisições do plugin foram bloqueadas. Toque no botão «Verificação do site» que aparece e passe pela verificação na página que se abre; as requisições seguintes levam o resultado automaticamente. O Fushi nunca abre páginas de verificação em segundo plano — só quando você toca no botão.
- **O site exige login**: toque em **Entrar** no menu «⋯» da lista de fontes ou no menu da página da obra e faça login na página que se abre; as requisições seguintes do plugin levam o seu login automaticamente. No computador, você também pode usar «Importar do navegador» para trazer uma sessão do navegador do sistema por meio da extensão de navegador do Fushi.
- **A página Fontes diz que ainda não há fontes de novels**: nenhum plugin está instalado; instale um primeiro em «Extensões».
- **A lista de extensões está vazia**: nenhum repositório foi adicionado ainda — veja o passo 1.
- **Nada encontrado / os capítulos não carregam**: geralmente o site mudou e o plugin ainda não acompanhou; aguarde o repositório atualizar o plugin e toque em «Atualizar». Você também pode usar «Abrir no site» no menu da página de detalhes para verificar se o próprio site está funcionando.
- **Direitos autorais**: os plugins apenas ajudam você a acessar sites; o conteúdo vem dos sites de origem. Siga os termos de uso de cada site e dê preferência a plataformas em que os autores publicam as próprias obras.

Mangá e vídeo têm extensões de fontes online semelhantes; para saber como funcionam, veja [O que são as extensões Mihon / Aniyomi?](/faq/mihon.pt-BR). Ainda não instalou o Fushi? Escolha a sua plataforma na [página de download](/pt-br/download).
