---
title: "O OCR de mangá do Fushi erra ou deixa passar texto — o que posso fazer? Como funcionam texto vertical/horizontal, modelos e motores?"
description: "Quando o OCR de mangá não está preciso, primeiro descubra que tipo de problema é: o Fushi trata texto vertical e horizontal automaticamente em cada caixa de texto; troque o modelo local (Manga CTC, Charspot e outros, ou importe seu próprio modelo PaddleOCR) ou o motor (local / dispositivo / Google Lens / mokuro externo / servidor de interconexão), deixe o “Reconhecimento por IA” reler o texto incerto e depois refaça o OCR do volume."
category: "Mangá"
order: 73
date: 2026-11-30
lang: pt-BR
---

O OCR de mangá tenta adivinhar o texto a partir de imagens: balões de fala irregulares, texto vertical e horizontal misturados, furigana espremido ao lado, escrita à mão e onomatopeias por toda a página — nenhum reconhecedor acerta 100%. Este artigo explica o que você pode ajustar no Fushi quando o reconhecimento falha e lista apenas opções que realmente existem no app. Se você ainda não usou o OCR de mangá, comece por [importar mangá local](/faq/manga-local.pt-BR) ou [ler mangá online](/faq/manga-online.pt-BR).

## Primeiro: o texto foi perdido ou lido errado?

Abra **Configurações do leitor → OCR** (a barra de ferramentas também tem um botão com o mesmo nome) e ative **Mostrar regiões de texto reconhecidas**. Cada caixa de texto reconhecida ganha um contorno:

- **Nenhuma caixa sobre um balão**: esse texto não foi detectado (caixa perdida). É comum com texto muito pequeno, texto colado à borda da página e letras de título muito estilizadas;
- **Há uma caixa, mas a consulta mostra a palavra errada**: o texto foi detectado, mas os caracteres foram lidos errado;
- **Há uma caixa com o texto certo, mas os toques não a acertam**: provavelmente você está tocando fora da caixa, ou, no desktop, está tentando consultar ao passar o mouse sem segurar Shift (ou ative “Consultar texto OCR ao passar o mouse”).

Se uma página inteira não tem caixas, ela simplesmente ainda não foi reconhecida. Com “Acionamento do OCR” em **Manual**, toque em **Reconhecer este volume** na barra de ferramentas; com **Ao abrir**, o reconhecimento roda em segundo plano a partir da página atual, com o progresso no canto superior direito.

## Preciso alternar entre texto vertical e horizontal?

Não — e nem existe essa opção. O Fushi decide a direção **para cada caixa de texto** automaticamente:

- uma caixa mais alta que larga (o típico balão de fala vertical) vai inteira para o reconhecedor principal;
- uma caixa pelo menos tão larga quanto alta (parágrafos horizontais, como sinopses de páginas de rosto, apresentações de personagens e notas do autor) é primeiro dividida em linhas, cada linha é reconhecida separadamente e o furigana é filtrado;
- um balão largo que na verdade tem duas ou três colunas de diálogo vertical é decidido por votação entre as linhas detectadas; se as linhas verticais vencerem, ele ainda é reconhecido inteiro como texto vertical, em vez de ser fatiado.

Portanto, problemas como “um parágrafo horizontal sai como lixo” ou “uma linha vertical é cortada ao meio” geralmente se resolvem trocando de reconhecedor, não procurando uma opção de direção.

## Trocar o modelo local: Manga CTC, Charspot e outros

**Configurações → Mangá → OCR de mangá** (a mesma página de **Configurações → Modelos → OCR**) oferece estas opções em “Modelo de OCR local”:

- **Manga CTC (rápido)**: o modelo padrão. Um modelo PP-OCRv6 ajustado para mangá (atualizado para Kellenok v0.3 na versão 3.4.0) que lê cada coluna de texto separadamente; download pequeno, rápido e **preciso mesmo em páginas cheias de furigana**;
- **Charspot small (japonês, preciso)**: lê um bloco inteiro de uma vez e é muito mais preciso que o padrão em mangá japonês, mas cerca de um terço mais lento e mais fraco em texto horizontal e blocos muito longos;
- **Charspot nano (japonês, mais rápido)**: um Charspot small em miniatura — download de 7 MB, cerca de quatro vezes mais rápido, um pouco menos preciso;
- **NAR small (japonês, download grande)**: quase tão preciso quanto o Charspot small, porém mais lento e com download de 213 MB; tocar nas palavras é menos preciso do que com os outros modelos;
- **PP-OCRv6 medium (chinês)** e **PP-OCRv5 coreano**: para mangás em chinês e coreano; piores que o padrão em mangá japonês;
- **Modelo personalizado**: “Adicionar modelo…” importa um modelo ONNX de reconhecimento de texto do PaddleOCR que você baixou, junto com seu dicionário (.yml ou .txt); o Fushi primeiro verifica se os dois combinam.

Os modelos Charspot e NAR têm licença não comercial (CC BY-NC-SA 4.0). Se o furigana continuar vazando para o texto, ative **Ignorar furigana** (afeta apenas modelos baseados em PaddleOCR, como o Manga CTC; o Charspot ignora o furigana por conta própria). A troca vale para as novas tarefas de OCR.

O mesmo volume pode sair diferente em modelos diferentes, então vale testar alguns. Volumes já reconhecidos não são refeitos automaticamente após a troca de modelo; use **Refazer o OCR deste volume…** no leitor para refazê-lo com o novo modelo.

Se um modelo não baixa, há **Importar modelo local**: toque em “Copiar links de download”, baixe os arquivos você mesmo em um navegador (ou compacte-os em um zip) e use “Escolher arquivos” / “Escolher pasta” para importá-los; um arquivo com tamanho errado é informado explicitamente, com os tamanhos esperado e real. Os modelos que você não usa podem ser removidos com **Excluir modelos** para liberar espaço.

## Trocar o motor: as vantagens e desvantagens de cada um

**Motor de OCR padrão** define quem faz o reconhecimento:

- **ONNX local** (exibido como “Local · nome do modelo”): o padrão de fábrica. Totalmente offline, usando o modelo local escolhido acima — o cavalo de batalha para mangá vertical;
- **Automático (nunca envia ao Lens)**: prefere um motor offline que você já configurou e nunca envia nada ao Lens por conta própria;
- **OCR do dispositivo**: o reconhecimento de texto embutido no sistema (ML Kit no Android, Apple Vision no iOS / macOS, o OCR do sistema no Windows). Sem download, totalmente offline, nada é enviado — mas bem mais fraco que o modelo local em balões verticais e escrita à mão, então use como alternativa. No Android depende dos serviços do Google Play e não funciona se estiverem ausentes ou desativados;
- **Google Lens**: precisa de internet e envia ao Google imagens de página reduzidas; antes de reconhecer, pede seu consentimento e nada é enviado sem a sua concordância. Rápido e sem download, mas com qualidade abaixo do modelo local, e não é uma API pública oficial, então pode parar de funcionar a qualquer momento. Tem a opção “Idioma de reconhecimento”;
- **mokuro externo**: executa a linha de comando do mokuro que você mesmo instalou, apenas no desktop; veja [O que é o mokuro?](/faq/mokuro.pt-BR);
- **Host pareado**: com um host do [Fushi Interconnect](/faq/interconnect.pt-BR) configurado, o servidor pareado faz o trabalho e este dispositivo não baixa nenhum modelo — desde que o servidor tenha baixado o modelo; caso contrário, você é avisado para baixá-lo primeiro no servidor.

Para a melhor precisão, prefira um modelo local; se o gargalo for o seu dispositivo, use o servidor de interconexão; para uma olhada rápida, o OCR do dispositivo ou o Google Lens dão menos trabalho.

## Deixe um modelo de IA reler o texto incerto

O grupo “Aprimoramento por IA” tem o **Reconhecimento por IA**, com três opções:

- **Desligado** (padrão);
- **Apenas texto incerto**: as caixas de texto continuam sendo detectadas e reconhecidas no dispositivo, e somente as caixas com baixa confiança são recortadas e enviadas a um modelo de visão para serem relidas. Esta opção exige um modelo local, porque os outros motores não informam a confiança;
- **Todo o texto**: o texto de todas as caixas vai para o modelo de IA.

As caixas de texto recortadas são enviadas ao provedor atribuído ao OCR de mangá em “Configurações › IA”, que cobra por elas; sem provedor atribuído, nada é enviado (o botão “Abrir configurações de IA” leva você até lá). A resposta do modelo precisa passar por verificações locais antes de substituir o texto original; se falhar, o resultado do dispositivo é mantido. Volumes reconhecidos antes de você ativar isso não têm registros de confiança, então “Apenas texto incerto” não os altera — reconheça esse volume primeiro com um modelo local.

## Velocidade, memória e outras verificações

- **Tarefas de OCR**: **Tarefas de OCR** na barra superior da aba Mangá lista o reconhecimento em andamento e na fila; você pode pausar, retomar ou cancelar por obra, ou usar “Pausar tudo”.
- **Tarefas de OCR paralelas**: o padrão é “Automático (1-2 tarefas)”; livros diferentes são reconhecidos ao mesmo tempo, enquanto os capítulos de um mesmo livro são processados em ordem. Mais tarefas usam mais memória; com o “Modo de pouca memória” ativado, no máximo uma tarefa roda por vez.
- **Status da GPU**: no Windows mostra “Aceleração de OCR: …” e, se a GPU não puder ser usada, informa para o que houve fallback e por quê.
- **Capítulos lidos online**: são reconhecidos enquanto você lê, mas os resultados não são guardados; para resultados estáveis do volume inteiro, baixe primeiro e depois reconheça.
- **Qualidade do scan**: páginas de baixa resolução ou muito comprimidas são difíceis para qualquer motor. Se existir uma versão mais nítida da mesma obra, trocar de versão ajuda mais do que mexer nas configurações; volumes que já vêm com bons dados de OCR em `.mokuro` também podem ser importados diretamente.
- **Onomatopeias manuscritas, fontes decorativas**: um ponto fraco de todos os reconhecedores, então algumas falhas aqui são esperadas.

Atualmente o leitor de mangá **não tem como desenhar uma caixa em uma área e reconhecer só aquela parte**; melhorar o reconhecimento se resume aos passos acima — trocar de modelo, trocar de motor, reler com IA e refazer o OCR. Depois que o texto é reconhecido, o fluxo é o de sempre: tocar para consultar e criar cartões; veja [seu primeiro cartão](/faq/first-card.pt-BR).
