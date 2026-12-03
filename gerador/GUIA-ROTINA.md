# Guia da produção de vídeos do CineK (nuvem)

O perfil @100porcentocinema posta curiosidades e easter eggs de filmes famosos para formar audiência enquanto o app CineK está em desenvolvimento. O perfil tem que valer a pena por si só.

**Meta da fila:** sempre **10 ou mais vídeos pendentes** em `videos/`. Os vídeos saem 1 por dia às 19h30, e os carrosséis 1 por dia às 11h30.

## Regras de conteúdo (não negociáveis)
- Português do Brasil, no tom de um fã contando uma descoberta. Frases curtas, sem voz de trailer e sem exageros como "ninguém percebeu", "99% não sabem" ou "segredo que muda tudo".
- **Nunca mencionar o app CineK**: nada de baixar, lista de espera, link, data ou "está chegando".
- Todo vídeo termina com `ctaSegment()`, a cena "Siga o CineK pra ver mais curiosidades de cinema" com o botão "Seguir". Esse é o único convite do vídeo.
- Estrutura: PERGUNTA → CONTEXTO CURTO → PISTA → REVELAÇÃO → DETALHE FINAL → CTA. A resposta vem completa no mesmo vídeo.
- **Só fatos verificados.** Confirme a afirmação central numa fonte confiável: entrevista de quem participou, site oficial ou making of. Se a fonte primária não abrir, use 2 veículos independentes que a citem e anote a ressalva. Se não der para confirmar, marque a pauta como `descartada` e escolha outra.
- Não invente falas, valores, datas nem intenções. Não use teoria de fã. Evite spoiler de final.
- Use de 60 a 100 palavras narradas. O vídeo fica com 30 a 40 s.
- Leia `COMENTARIOS.md`: são pedidos do dono e valem sempre.

## Identidade visual (aprovada)
- Galeria "Cinema Editorial": grafite #070B0F, creme #F3ECE2, laranja #FF6B0A. Tudo isso já está no `engine.mjs` (`C`, `background`, `kicker`, `heading`, `card`, `imageCard`, `blurredCover`, `illoTag`, `ctaSegment`).
- Artes da marca ficam em `gerador/marca/full/` (capas/, ambientes/, apoio/):
  - no gancho, a capa da saga entra como `imageCard`;
  - no fundo, entra um ambiente desfocado com `blurredCover`;
  - as artes são pequenas, então nunca use uma delas nítida em tela cheia.
- Nunca use frames ou cartazes de filmes. Desenhos próprios levam `illoTag` ("ILUSTRAÇÃO").
- Gancho: `kicker` "SAGA · BASTIDORES/EASTER EGG", cartão com a capa da saga e `heading` com a pergunta. Use `hideCaptions: true` na cena 1.
- Voz: desde 03/12/2026 a produção na nuvem usa a **voz da eletriK** (Piper "faber"), com `CINEK_VOZ=piper` (taxa +20%), aprovada pelo dono. A voz Microsoft "Antonio" só funciona no PC (os vídeos 01 a 13 usaram essa voz).
- Modelos aprovados pelo dono para copiar: `video01_sabre_luke_v2.mjs`, `video02_a113_pixar_v2.mjs`, `video03_matrix_codigo.mjs`, `video04_jurassic_raptors.mjs`, `video05_piratas_jack_sparrow.mjs`, `video06_avatar_navi.mjs` e de `video07` a `video13` (estes usam `pecas.mjs`, as peças prontas do padrão).

## Divisão do trabalho (desde 29/11/2026)
- **Nuvem:** pesquisa, roteiro, cenas e conferência visual. A rede da nuvem bloqueia a voz, então ela faz só uma **prévia sem voz** e deixa um **pedido de gravação** em `gerador/pendentes/`.
- **PC do dono:** o Agendador do Windows roda `gerador/gravar-pendentes.cmd` de hora em hora (aos :37). Ele grava cada pedido com a voz aprovada, cria `videos/NN-slug/` (video.mp4 + legenda.txt), move o pedido para `pendentes/feitos/` e faz o push. Não usa o Claude.
- **Vídeos na fila** = pastas em `videos/` ainda não publicadas + pedidos em `pendentes/*.json`. A meta (10) considera os dois.

## Como produzir na nuvem (dentro de `gerador/`)
1. `bash setup.sh`, só na primeira vez de cada sessão.
2. Escolha uma pauta `verificar` em `PAUTAS.md`, de saga diferente da do vídeo anterior, e confirme as fontes (WebSearch + leitura das páginas).
3. Crie `videoNN_<tema>.mjs`:
   - NN é o próximo número depois do maior entre `videos/`, `pendentes/` e os `video*.mjs`;
   - use as peças de `pecas.mjs`, com as artes num `const A = {}` preenchido por `Object.assign` no `prepare`;
   - use `merge` para palavras que a voz fala diferente da legenda e inclua sempre `CTA_MERGE`.
4. Prévia sem voz: `CINEK_PREVIA=1 node --max-old-space-size=1500 render.mjs videoNN_<tema>.mjs`. Ela leva segundos e gera só a capa (`out/`) e os quadros de conferência (`out/_trabalho/<id>/conferencia/`). Para refazer só a capa: `node capa.mjs videoNN_<tema>.mjs`.
5. Abra os quadros de conferência e confira texto cortado, sobreposto ou ilegível (o tracejado vermelho marca a área segura). Se houver problema, corrija e rode a prévia de novo.
6. Crie o pedido `gerador/pendentes/NN-slug.json`: `{ "roteiro": "videoNN_<tema>.mjs", "pasta": "NN-slug", "legenda": "texto do post com contexto e fonte\n\naté 5 hashtags" }`. O começo da legenda não pode repetir o de outro post.
7. Em `PAUTAS.md`, marque `feito (AAAA-MM-DD, videos/NN-slug)`. Em `gerador/LEGENDAS/NN-slug.md`, registre narração, fontes com links e ressalvas.
8. Commit e push **depois de cada roteiro** (`git add gerador`). Não mexa em `videos/`, `fila.json`, `publicar.py` nem `carrosseis/`.

## Gravar no PC (quando for preciso fazer na mão)
- `node render.mjs videoNN_<tema>.mjs` grava o vídeo completo com voz.
- `node gravar-pendentes.mjs` grava todos os pedidos pendentes e envia para a fila.
