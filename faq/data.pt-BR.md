---
title: "Onde o Fushi guarda meus dados? Meus livros e meu histórico de estudo são enviados?"
description: "Por padrão, o Fushi mantém seus livros, dicionários, progresso de leitura, histórico de revisão e cartões no seu dispositivo: sem cadastro e sem enviar nada. A única coisa ativada por padrão é um relatório de uso uma vez por dia que você pode desativar (ID de instalação, versão, plataforma e similares; sem conteúdo da biblioteca nem de leitura; a versão para iOS não o envia). Recursos online como sincronização na nuvem, interconexão, ranking, IA e acompanhamento de mídia só funcionam se você ativá-los."
category: "Solução de problemas"
order: 300
date: 2026-11-30
lang: pt-BR
---

Por padrão, tudo fica no seu próprio dispositivo. O Fushi não exige cadastro e nunca envia seus livros, dicionários, progresso de leitura, histórico de revisão ou cartões a nenhum servidor. Em qual pasta os dados ficam e quanto espaço cada tipo ocupa aparece em **Configurações → Armazenamento**, onde você também pode movê-los, **Verificar banco de dados** e **Limpar todos os caches**; para backups e troca de dispositivo, veja [Como faço backup dos meus dados?](/faq/backup.pt-BR).

A única coisa ativada por padrão são as **estatísticas de uso**: uma vez por dia, as versões para Android, Windows, macOS e Linux enviam um relatório para fushi.moe com um ID de instalação gerado no dispositivo (derivado de forma unidirecional do identificador da máquina do sistema, então sobrevive à reinstalação; o identificador em si nunca sai do dispositivo), a versão do app, a plataforma, o canal de atualização, o idioma da interface, a arquitetura da CPU, a versão principal do sistema operacional e a origem da instalação (como uma loja de apps ou o instalador), para que possamos contar quantas pessoas usam o Fushi e quantas ainda estão em versões antigas. Ele não contém dados de conta, biblioteca ou leitura; o servidor não guarda seu endereço IP, apenas o país ou a região derivados dele. Enquanto estiver ativado, a verificação de avisos (a cada poucas horas) também é contada por data, versão, plataforma e país ou região. Para interromper, desative **Compartilhar estatísticas de uso** em **Configurações → Sistema e sobre → Privacidade**; os avisos continuam chegando, só não são contados. A versão para iOS não o envia.

Os recursos que de fato vão para a internet precisam ser ativados por você:

- **Sincronização e backup**: por serviços que você mesmo configura — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP ou a [Interconexão do Fushi](/faq/interconnect.pt-BR) (seu próprio computador ou um servidor Fushi); as credenciais ficam no dispositivo.
- **Conta Fushi e ranking** (experimental): nada é enviado até você se cadastrar com um código de verificação por e-mail. O que é enviado e tornado público: apelido, avatar, títulos, autores, capas e datas de conclusão das obras que você terminou ou está lendo, caracteres lidos e tempo gasto por obra, e caracteres lidos por dia. O e-mail serve só para receber códigos; o servidor guarda um hash irreversível, não o endereço. Obras individuais podem ser marcadas como não públicas.
- **Recursos de IA**: usam o provedor que você mesmo configura em **Configurações → IA**; o conteúdo relevante (a frase de uma consulta, uma caixa de texto de mangá, …) vai para esse provedor, que cobra de você — veja [O que é o download de IA?](/faq/ai-download.pt-BR).
- **Sincronização do Anki (sem precisar do Anki)**: sincroniza direto com o servidor de sincronização do Anki que você informar; usuário e senha ficam no dispositivo.
- **Acompanhamento de mídia** (módulo opcional, desativado por padrão): ao entrar no Bangumi / AniList / MangaBaka, o episódio, capítulo ou volume que você alcançou é enviado do seu dispositivo direto para esses sites, veja [acompanhamento de mídia](/faq/media-tracking.pt-BR).
- **Feedback**: ao enviar feedback pelo app, o que você escreve e o que escolher anexar (capturas de tela, vídeos, arquivos, logs, informações do dispositivo) vai para os desenvolvedores e é usado apenas para investigar problemas, veja [onde reportar](/faq/feedback.pt-BR). Com as informações do dispositivo anexadas e as estatísticas de uso ativadas, o ID de instalação também é enviado, para que os desenvolvedores vejam quais versões aquele dispositivo já usou e se recebeu uma correção. Os logs de falha só são enviados depois que o Fushi perguntar a você, a menos que você ative “Enviar logs de falha automaticamente”.

Detalhes na [política de privacidade](/privacy).
