---
title: "Como faço backup do Fushi? Como passo para um celular ou computador novo?"
description: "O Fushi guarda seus livros, dicionários, progresso de leitura, histórico de revisão e estatísticas de estudo no seu dispositivo. Há três formas de fazer backup: exportar um arquivo de backup .fushi.zip, sincronizar com Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, ou usar o Fushi Interconnect para manter os dados no seu próprio computador ou servidor. Esta página mostra passo a passo como migrar para um dispositivo novo."
category: "Solução de problemas"
order: 305
date: 2026-11-30
lang: pt-BR
---

O Fushi não exige conta, e por padrão todos os seus dados ficam nos seus próprios dispositivos (veja [Onde meus dados ficam armazenados?](/faq/data.pt-BR)). Isso é ótimo para a privacidade, mas também significa que, se o celular for perdido ou o computador for reinstalado sem que você tenha configurado nada, sua estante, seu progresso de leitura e suas estatísticas de estudo vão junto. Cinco minutos para configurar um canal de backup valem a pena.

Tudo sobre backup fica em **Configurações → Sincronização e backup** (subtítulo “Nuvem, P2P na rede local e backup local”), além de **Configurações → Fushi Interconnect**, que é separado. As seções abaixo percorrem cada um conforme a finalidade.

## Três formas de fazer backup: qual usar

| Método | Indicado para | O que é |
|---|---|---|
| **Arquivo de backup local** (Exportar backup) | Migrações pontuais, uma cópia de segurança de vez em quando | Reúne tudo em um único `fushi-backup-<data>.fushi.zip` que fica com você; sem rede |
| **Sincronização na nuvem** (escolha um backend de armazenamento em “Método de sincronização”) | Backup automático e contínuo | Escolha entre Google Drive, OneDrive, Dropbox, WebDAV, FTP, SFTP; as credenciais ficam no dispositivo |
| **Fushi Interconnect** | Você tem um computador ou NAS sempre ligado em casa | Os dados vão direto para o seu computador ou para um [servidor Fushi](/faq/server.pt-BR), sem passar por nenhum drive na nuvem |

Eles não entram em conflito: você pode deixar a sincronização na nuvem ligada no dia a dia e ainda exportar um arquivo de backup antes de trocar de dispositivo, só por garantia.

## Método 1: exportar / importar um arquivo de backup

### Exportação

**Configurações → Sincronização e backup → Backup local → Exportar backup**.

Primeiro aparece “Escolha o que exportar”, onde cada item pode ser marcado ou desmarcado:

- **Dicionários** (dicionários importados e seus arquivos)
- **Livros** (EPUB e conteúdo extraído) — “Escolher livros” permite empacotar só alguns
- **Áudio de audiolivros** (áudio dos audiolivros e alinhamento)
- **Fontes personalizadas**
- **Vídeos** (arquivos de vídeo locais) — também com “Escolher vídeos”
- **Bancos de áudio local** (bancos de dados locais de áudio de pronúncia)
- **Jogos** (biblioteca de jogos, fontes de metadados e capas)
- **Música** (playlists, fontes de letras escolhidas manualmente, links de MV e histórico de reprodução)
- **Revisão** (notas da [revisão do Fushi](/faq/srs.pt-BR), histórico de revisão e imagens e áudios dos cartões)
- **Progresso de leitura**, **Estatísticas**, **Configurações**, **Perfis**

Vídeos, audiolivros e os bancos de dados locais de pronúncia costumam ser os itens maiores. Se você só quer levar seus registros de leitura, desmarque-os e o backup fica bem menor; você pode copiar os arquivos grandes por conta própria e importá-los depois.

Atenção ao aviso na caixa de diálogo: **desmarcar Livros remove esses livros por completo — o conteúdo e os registros vão junto**. Ou seja, o backup também não levará o progresso desse livro. Para manter o progresso, inclua o livro no pacote.

Quando a exportação termina:

- **Android / iOS**: abre-se a folha de compartilhamento do sistema — salve em Arquivos, em um drive na nuvem ou envie para você mesmo;
- **Windows / macOS**: abre-se uma caixa de salvamento; escolha onde guardar o `.zip`.

Se os arquivos de origem de alguns dicionários não forem mais encontrados neste dispositivo, você verá “Exportado, mas N dicionário(s) foram ignorados”; todo o resto é exportado normalmente.

### Importação

Instale o Fushi no novo dispositivo ([página de download](/pt-br/download)), depois vá em **Configurações → Sincronização e backup → Backup local → Importar backup** e escolha o `.zip`. O Fushi verifica e mostra uma prévia do backup antes e então pergunta:

- **Modo de importação**:
  - **Mesclar na biblioteca atual** — use quando o novo dispositivo já tem livros; ele avisa “A mesclagem adicionará N livros e atualizará N posições de leitura”;
  - **Sobrescrever biblioteca inteira** — substitui todos os dados atuais pelo backup; para uma instalação nova. A biblioteca, o progresso de leitura e as estatísticas de antes da sobreposição ficam guardados como snapshot por 30 dias e depois são apagados automaticamente; se a sobreposição foi um engano, use “Restaurar a partir do snapshot” em “Recuperar biblioteca”, em **Configurações → Armazenamento**, para trazer de volta os livros e o progresso que o snapshot tem e a biblioteca atual não.
- **Este backup contém**: lista todos os itens do backup; desmarque um para ignorá-lo.
- **Importar configurações e perfis**: ligado significa restauração completa (fontes, aparência e perfis vêm do backup); desligado mantém as fontes / aparência / perfis deste dispositivo e restaura apenas livros e dados de leitura.

Depois de confirmar, o app reinicia sozinho. As configurações de sincronização deste dispositivo (conta e credenciais) são mantidas — o backup não as sobrescreve.

Mensagens que você pode ver:

- **“Arquivo de backup inválido”**: arquivo errado ou download incompleto. Backups antigos `*.hibiki.zip` da época do Hibiki ainda são importados normalmente.
- **“Este backup requer uma versão mais recente do app”**: o backup foi exportado por um Fushi mais novo. Atualize antes o Fushi deste dispositivo para a mesma versão ou superior.
- Durante a importação a tela mostra “Restaurando seus dados. Por favor, não feche o app.” Um backup grande pode levar vários minutos; não saia no meio.

## Método 2: sincronização na nuvem (backup automático)

**Configurações → Sincronização e backup → Método de sincronização**, ative a sincronização na nuvem e escolha uma opção em “Backend de armazenamento”:

- **Google Drive / OneDrive / Dropbox**: toque em “Entrar” e autorize no navegador. No desktop, seu navegador padrão é aberto; se não abrir, ou se a página mostrar um erro, use “Copiar link de login” e abra-o em outro navegador.
- **WebDAV / FTP / SFTP**: abra “Configurações do servidor”, preencha o endereço do servidor, o nome de usuário e a senha (o SFTP também aceita uma chave privada) e toque em “Testar conexão”. Serve qualquer drive na nuvem com WebDAV, um NAS como o Synology ou o seu próprio servidor.

Depois veja os grupos abaixo:

**O que sincronizar**

- **Sincronizar estatísticas**: tempo de estudo, contagem de caracteres e outras estatísticas também são sincronizados.
- **Sincronizar configurações**: as preferências portáteis também são sincronizadas entre dispositivos (caminhos locais, layout de janela e afins ficam onde estão).
- **Sincronizar arquivos de livros**, **Enviar arquivos de mangá**, **Upload de arquivos de vídeo**, **Sincronizar arquivos de audiolivros**: enviam os próprios arquivos. Com essas opções desligadas, a nuvem guarda apenas progresso e registros, e você reimporta os livros no novo dispositivo; ligue-as para manter também os próprios livros na nuvem (isso consome espaço e banda da nuvem).

**Quando sincronizar**

- **Sincronização automática**: quando ligada, o Fushi envia os dados automaticamente ao abrir o app, ao ir para segundo plano ou ao fechar um livro;
- **Sincronizar agora**: executa manualmente uma sincronização completa nos dois sentidos;
- **Comparar dados**: mostra “Local vs. Remoto” lado a lado; para cada livro você pode usar o local, usar o remoto ou ignorar — útil quando dois dispositivos divergem quanto ao progresso.

**Transferência de dicionários e áudio local**

Dicionários, bancos de dados locais de pronúncia e fontes são grandes, por isso **não são sincronizados automaticamente**. Neste grupo, toque em “Transferir” e escolha “Enviar” (envia o que este dispositivo tem e o remoto não) ou “Baixar” (traz o que o remoto tem e este dispositivo não). Em um dispositivo novo, baixar seus dicionários aqui é a primeira coisa a fazer — é melhor do que baixar o pacote recomendado de novo.

Algumas observações:

- As credenciais da nuvem ficam só no dispositivo, e a restauração de um backup nunca as sobrescreve.
- Versões compiladas por você a partir do código-fonte podem não ter as credenciais de login do Google embutidas e exibir “As credenciais de sincronização do Google não estão configuradas nesta versão”; use WebDAV ou outro backend.
- Se o drive na nuvem estiver cheio, aparecerá “O armazenamento na nuvem está cheio (cota atingida)”; desative o envio de arquivos de mangá / vídeo / audiolivros ou limpe o drive.

## Método 3: manter tudo no seu computador com o Fushi Interconnect

Se você já pareou o celular e o computador seguindo o [guia do Interconnect](/faq/interconnect.pt-BR), pode dispensar totalmente os drives na nuvem:

- **Sincronização automática**: ao abrir o app, ao ir para segundo plano e periodicamente enquanto ele roda, o progresso de leitura / exibição, as estatísticas, os favoritos e as coleções são mesclados nos dois sentidos; “Compartilhar estatísticas” e “Compartilhar favoritos”, no grupo “Compartilhar com dispositivos pareados”, vêm ligados por padrão. Se um dispositivo morrer, o outro continua com o registro completo.
- **Upload para par da interconexão**: quatro chaves — enviar arquivos de livros / mangá / audiolivros / vídeo — todas desligadas por padrão; marque as que você quer copiar do celular para o computador. As linhas “Dicionários”, “Bancos de dados de áudio locais” e “Fontes e configurações de fontes” do mesmo grupo são transferidas manualmente: abra uma e envie ou baixe.
- **Usar o Interconnect como backend de backup**: toque em “Definir como backend de backup” nas configurações do Interconnect, e o backup e a sincronização que iam para um drive na nuvem passam a ir para o computador ou servidor pareado.
- **Arquivos de configuração**: “Enviar configuração ao host” / “Baixar configuração do host” leva um perfil inteiro (configurações do leitor, de consulta e de criação de cartões) para outro dispositivo, onde ele chega como um novo perfil, sem sobrescrever os existentes.

Não tem um computador que fique ligado? Rode um [servidor Fushi](/faq/server.pt-BR) em um NAS como essa “máquina em casa”.

## Migrando para um celular ou computador novo: passos recomendados

1. **No dispositivo antigo**: se você usa sincronização na nuvem ou Interconnect, execute “Sincronizar agora” uma vez e depois “Exportar backup” para guardar também um arquivo.
2. **No dispositivo novo**: instale o Fushi. Se pretende levar seus dicionários do dispositivo antigo, deixe o [pacote recomendado](/faq/pack.pt-BR) para depois que a restauração terminar e veja o que falta.
3. Restaure pelo método que você usa:
   - Arquivo de backup: **Importar backup → Sobrescrever biblioteca inteira** (quando o novo dispositivo ainda não tem dados);
   - Sincronização na nuvem: escolha o mesmo backend de armazenamento, entre na mesma conta, toque em “Sincronizar agora” e depois em “Baixar” seus dicionários e bancos de dados de pronúncia em “Transferência de dicionários e áudio local”;
   - Interconnect: depois do pareamento, a fonte Fushi Interconnect na sua estante / videoteca mostra o que há no computador, e o progresso é mesclado automaticamente.
4. Confira a revisão e a criação de cartões: com a [revisão do Fushi](/faq/srs.pt-BR) integrada, a biblioteca de revisão é o item “Revisão” do backup e também sincroniza entre dispositivos por um local de sincronização ou pelo Interconnect; se você escolheu o Anki, seus cartões ficam no Anki, não no backup do Fushi — no novo dispositivo, reconecte o Anki em **Configurações → Criação de cartões** (veja [Como conecto o Anki?](/faq/anki.pt-BR)) e mova os baralhos do Anki com a própria sincronização do Anki (AnkiWeb ou um servidor de sincronização próprio).
5. As configurações do provedor de IA são locais de cada dispositivo e não entram nos backups nem na sincronização; digite-as de novo em **Configurações → IA** no novo dispositivo.

### Vindo de outro leitor

- **Hoshi Reader**: **Configurações → Sincronização e backup → Backup local → Importação de terceiros**, depois escolha o backup de biblioteca `.hoshi` exportado pelo Hoshi Reader; livros, posições de leitura e estatísticas são importados, e importar o mesmo backup duas vezes não conta em dobro.
- **O antigo app Hibiki (Android)**: no Android, este grupo tem “Importar do Hibiki”, que importa dados exportados pelo antigo app Hibiki.

## Perguntas frequentes

- **Onde fica o arquivo de backup?** Onde você escolheu ao exportar; o Fushi não guarda uma cópia para você. Se um pacote temporário de exportação ficar para trás, ele aparece como “Arquivos de backup restantes” em **Configurações → Armazenamento**, onde você pode apagá-lo.
- **A pasta de dados pode ficar em outra unidade?** Sim — **Configurações → Armazenamento** (local dos dados e uso do disco). Se a unidade com o local dos dados ficar temporariamente inacessível, o Fushi exibe “Local de dados não responde”; você pode tentar de novo ou escolher “Iniciar com local padrão” — seus dados originais não são modificados.
- **Dois dispositivos mostram progressos diferentes**: resolva com “Comparar dados” ou toque em “Sincronizar agora” nos dois.
- **Os backups funcionam entre plataformas?** Sim. Um backup exportado no Android é importado no Windows / macOS / iOS, e vice-versa.
- **Suspeita de problema no banco de dados (estatísticas truncadas, lentidão crescente)?** **Verificar banco de dados**, no grupo “Manutenção do banco de dados” de **Configurações → Armazenamento**, verifica a integridade, repara dados ruins conhecidos e compacta o banco; antes disso ele grava um backup completo ao lado do banco e reverte se algum passo falhar. Um disco cheio agora é reportado como falta de espaço, em vez de ser confundido com corrupção do banco.
- **Pouco espaço em disco**: **Limpar todos os caches**, na mesma página, remove com um toque os caches que podem ser regenerados ou baixados de novo; não mexe em livros, dicionários, vídeos, capas, backups, configurações nem dados de aprendizado.
- **Livros da biblioteca aparecem com “arquivo ausente”**: desde a versão 3.4.2, importar de novo os arquivos originais (varredura da fonte da biblioteca, importação manual ou em lote) os preenche no lugar, mantendo progresso de leitura, estatísticas e coleções.
