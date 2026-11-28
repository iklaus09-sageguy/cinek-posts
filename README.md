# cinek-posts

Mídias dos posts do Instagram do CineK (curiosidades de cinema). Os arquivos daqui são públicos, porque o Instagram baixa os vídeos por link na hora de publicar.

Regra do perfil: nenhum post fala do app CineK.

## Fila de publicação (automática)

- `fila.json` guarda os itens e o status de cada um: `pendente`, `publicado`, `pausado` ou `erro`.
- `publicar.py` publica o próximo item `pendente`. É a mesma lógica do eletrik-posts.
- Conta: @100porcentocinema, ID 17841480915773202 (já preenchido em `IG_USER`).
- **Para adicionar um vídeo:** só depois que o Klaus aprovar, faça push de uma pasta `videos/NN-slug/` com `video.mp4` e `legenda.txt`. Ela entra na fila sozinha, na ordem do nome da pasta.
- **Agenda (combinada em 28/11/2026):** 1 carrossel e 1 vídeo por dia. A tarefa de nuvem "Postagem CineK" roda `publicar.py --agenda` várias vezes por dia: o carrossel sai a partir das 11h30 e o vídeo a partir das 19h30 (horário de Brasília). Se uma execução falhar, a seguinte recupera. Não troca de tipo: se faltar vídeo, a noite fica sem post.
- **Carrosséis:** pasta `carrosseis/NNN-slug/` com `01.jpg` a `10.jpg` (1080x1350) e `legenda.txt`. Cada legenda começa com "Desafio NNN · ", para ser única (o script confere no Instagram o que já saiu comparando o começo das legendas).
- **Para segurar um item:** mude o status dele para `pausado` no `fila.json`.
