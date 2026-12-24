---
title: "O que é mangá com voz? Como transformo um volume de mangá em uma versão em áudio com várias vozes no Fushi e ouço enquanto leio?"
description: "O mangá com voz é novidade do Fushi 3.4: pressione e segure um volume de mangá local na estante e abra a “Bancada de mangá em áudio”. Ela faz OCR dos diálogos, usa IA para ler as páginas e marcar quem diz cada fala, permite atribuir uma voz TTS a cada personagem e gera o volume inteiro, que você pode revisar e refazer fala por fala. As falas também podem reaproveitar um audiolivro correspondente da mesma obra ou ser recortadas de um drama CD / faixa de áudio de anime. Depois, toque em “Ler em voz alta” no leitor de mangá para ouvir enquanto lê, e os cartões que você criar levam a fala com voz. Funciona nas cinco plataformas; a marcação por IA exige seu próprio provedor de IA com um modelo que aceite imagens."
category: "Mangá"
order: 74
date: 2026-11-30
lang: pt-BR
---

O mangá com voz transforma um volume de mangá em uma **versão em áudio**. A reprodução avança página por página e destaca cada balão de fala à medida que é lido. Personagens diferentes recebem vozes diferentes, e as páginas sem diálogo ficam na tela por um instante para você apreciar a arte. Depois de pronto, você pode ouvir enquanto lê. As palavras das falas continuam podendo ser consultadas ao tocar e usadas para criar cartões, e o cartão leva o áudio da voz daquela fala.

Isso é novidade da versão 3.4. Para abrir, vá à estante e **pressione e segure (ou clique com o botão direito) em um volume de mangá → “Bancada de mangá em áudio”**. No desktop, a visualização rápida na barra lateral do mangá também mostra um botão “Adicionar áudio” nos volumes que ainda não têm áudio, e ele abre a mesma bancada.

## O que você precisa antes

| O quê | Observações |
|---|---|
| **Um volume de mangá local** | Só funcionam **volumes locais** (veja [como importar mangá local](/faq/manga-local.pt-BR)). Capítulos online que não foram baixados não podem receber voz. |
| **O texto dos diálogos (OCR)** | O primeiro passo da bancada executa OCR em todo o volume e pula as páginas que já foram feitas. Se o reconhecimento estiver ruim, veja [quando o OCR de mangá erra a leitura](/faq/manga-ocr-tips.pt-BR). |
| **Um provedor de IA** (apenas para a rota “marcação por IA + síntese”) | Configure um provedor em **Configurações → IA** e atribua-o ao recurso “Direção de áudio do mangá”. O modelo precisa aceitar imagens. Ao marcar um volume, o Fushi envia a esse provedor todas as páginas que têm texto, como JPEG reduzido, junto com o texto do OCR, e o provedor cobra de você pelas próprias tarifas. O Fushi pede seu consentimento na primeira vez e mostra uma contagem aproximada de requisições antes de cada execução. Se você recusar, nada é enviado. |
| **Vozes TTS** (apenas para a síntese) | São as mesmas vozes usadas na leitura em voz alta de audiolivros: a voz do sistema, serviços online como o Microsoft Edge e serviços executados na sua máquina ou na sua rede local, como VOICEVOX, GPT-SoVITS ou Irodori-TTS. No computador, o Fushi também pode instalar o Irodori-TTS para você em uma única etapa (Windows 64 bits, Mac com Apple silicon ou Linux 64 bits). Como os mecanismos se diferenciam e como instalá-los: [vozes de leitura em voz alta e mecanismos de TTS locais](/faq/tts-voices.pt-BR). |

A própria bancada funciona no Windows, macOS, Linux, Android e iOS. As vozes que você pode usar dependem da plataforma. O Irodori-TTS local é exclusivo para desktop, então os celulares geralmente dependem da voz do sistema, de vozes online ou de um serviço em outra máquina da rede local.

## Três maneiras de dar voz a um volume

Você pode escolher uma rota diferente para cada obra:

1. **Marcação por IA + síntese**: a rota geral, detalhada na próxima seção.
2. **Reaproveitar um audiolivro**: se o audiolivro do romance original está na sua biblioteca e alinhado, adicione-o em “Fonte de audiolivro” → “Adicionar audiolivro”. O Fushi procura cada fala do mangá no romance e usa esse trecho da gravação para cada fala encontrada. A “Política da fonte de áudio” tem três opções: **Audiolivro primeiro** (usa a gravação onde encontrar e sintetiza o resto), **Apenas audiolivro** (as falas não encontradas ficam em silêncio) e **Apenas sintetizar**. Com o motor Irodori local instalado, as falas sintetizadas usam a voz do narrador do audiolivro. Essa rota também precisa de um roteiro de interpretação, então marque o volume primeiro.
3. **Faixa de áudio de drama / anime**: em “Faixa de áudio de drama / anime”, adicione faixas de drama CD ou vídeos de anime na ordem de reprodução e toque em “Transcrever e associar”. O Fushi transcreve a fala no seu dispositivo e a associa ao volume página por página, de modo que as páginas passam sozinhas durante a reprodução. As partes que não correspondem continuam tocando, só que sem destaque. Essa rota precisa do modelo de reconhecimento de fala no dispositivo (baixado nas Configurações na primeira vez) e do FFmpeg, mas **não precisa de provedor de IA**.

“Importar áudio de mangá”, na bancada e no menu do cartão do livro, registra um manifesto de áudio pronto que você já tenha.

## Marcação por IA + síntese, passo a passo

A bancada mostra quatro etapas, em uma barra lateral nas telas largas ou no topo nas estreitas, cada uma com seu progresso atual:

1. **Reconhecer falas**: OCR do volume inteiro. Continua em segundo plano se você sair da página.
2. **Roteiro de interpretação**: toque em “Anotar este volume”. A IA analisa as imagens das páginas e marca o **falante**, o **tipo** (narração, pensamento, fala, grito, murmúrio, ignorar…), o **tom** e a **ordem de leitura** de cada fala. O OCR costuma devolver blocos de texto fora da ordem de leitura, e esta etapa os coloca de volta na ordem. Efeitos sonoros e comentários manuscritos são marcados como ignorar. Em uma série com vários volumes, “Anotar a série inteira” leva os personagens de um volume para o seguinte. Depois use “Revisar as falas da página”, que lista primeiro os falantes “desconhecidos” e as falas que a IA marcou com “Baixa confiança”, e corrija os falantes conferindo com a página original. **As falas que você edita são mantidas quando o volume é anotado de novo.**
3. **Personagens e vozes**: toque em “Atribuir vozes” e escolha uma voz para cada personagem, incluindo a narração. As escolhas são salvas para a **série inteira** por padrão, então os volumes seguintes as aproveitam automaticamente. Ative “Apenas este volume” para alterar somente o volume atual.
4. **Prévia e exportação**: toque em “Gerar este volume” para sintetizar tudo, ou em “Processar a série inteira”. Depois, ouça as falas uma a uma no estúdio.

### Revisar e refazer falas individuais

- **Uma fala soa errada**: abra “Editar a voz desta fala” para mudar o falante, o tipo, o tom e a intensidade. Você também pode escrever uma “Nota de interpretação” (por exemplo 「おずおずと」), que as vozes que aceitam instruções vão encenar, ou usar “Digite o que ler” para corrigir um erro de OCR. Somente essa fala é regenerada, não o volume inteiro.
- **Você quer outra versão**: “Nova seed” gera uma versão nova, que você pode então “Manter” ou “Reverter”.
- **As falas que não foram sintetizadas** aparecem em “Falas sem voz” e ficam em silêncio no áudio final por enquanto. Use “Tentar com outra voz” (que percorre suas “Vozes de nova tentativa” em ordem), “Escolher uma voz” ou “Digitar o texto”.

A emoção também é usada na síntese. As vozes com controle de emoção a usam diretamente, e as outras a expressam alterando velocidade, tom e volume.

## Ouvir e criar cartões

- Quando o áudio estiver pronto, abra o volume e toque em “**Ler em voz alta**” na barra de ferramentas do leitor. Ele reproduz o áudio pronto, a partir da página em que você está. A barra de reprodução tem um controle deslizante e uma chave “Acompanhar páginas”: desative-a para virar as páginas por conta própria sem que o áudio pule.
- O áudio pronto usa o mesmo canal de reprodução dos audiolivros, então continua tocando em segundo plano.
- Consulte palavras e crie cartões normalmente durante a reprodução. O áudio da frase no cartão vem dessa fala com voz, quando houver.

Sem áudio pronto, “Ler em voz alta” funciona como antes: síntese de voz única na hora, sem precisar da bancada.

## Mudar para outro dispositivo: pacotes de áudio de mangá

“Exportar pacote de áudio de mangá” na bancada reúne as imagens das páginas, o OCR, o roteiro de interpretação, o áudio pronto e o elenco da série em um único arquivo. Execute “Importar pacote de áudio de mangá” em outro dispositivo (pela bancada ou pela janela de importação de mangá) e ele toca imediatamente, sem nada para regenerar. Esses pacotes servem apenas para levar o áudio entre **os seus próprios dispositivos**.

## Situações comuns

- **“Atribua primeiro um provedor de IA à direção de áudio do mangá em Configurações › IA”**: o recurso ainda não tem uma IA atribuída. Veja a tabela acima.
- **“O OCR foi executado novamente; o roteiro precisa ser anotado de novo”**: o roteiro está ancorado nos blocos de texto do OCR. Depois que você refaz o reconhecimento, os números dos blocos mudam, então anote de novo e depois regenere (as falas editadas à mão são mantidas).
- **A geração está lenta**: a velocidade depende totalmente do motor TTS. As vozes online e do sistema são rápidas. O modelo grande do Irodori local soa melhor, mas exige uma GPU dedicada com bastante VRAM, e um volume completo pode levar horas. A geração roda em uma fila em segundo plano, então você pode fazer outras coisas enquanto isso.
- **O Fushi não inclui vozes de personagens**: todas as vozes vêm de motores TTS ou pacotes de voz que você mesmo configura.
