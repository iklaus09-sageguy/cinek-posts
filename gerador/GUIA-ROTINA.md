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
- Voz: padrão do engine (Microsoft "Antonio", taxa +31%). Se ela não responder, o engine usa sozinho a voz reserva (Piper).
- Modelos aprovados pelo dono para copiar: `video01_sabre_luke_v2.mjs`, `video02_a113_pixar_v2.mjs`, `video03_matrix_codigo.mjs`, `video04_jurassic_raptors.mjs`, `video05_piratas_jack_sparrow.mjs`, `video06_avatar_navi.mjs` e de `video07` a `video13` (estes usam `pecas.mjs`, as peças prontas do padrão).

## Como produzir (dentro de `gerador/`)
1. `bash setup.sh`, só na primeira vez de cada sessão.
2. Escolha uma pauta `verificar` em `PAUTAS.md`, de saga diferente da do vídeo anterior, e confirme as fontes (WebSearch + leitura das páginas).
3. Crie `videoNN_<tema>.mjs`, numerando depois do maior número existente. Use `merge` para palavras que a voz fala diferente da legenda e inclua sempre `CTA_MERGE`.
4. `node --max-old-space-size=1500 render.mjs videoNN_<tema>.mjs`. Para refazer só a capa: `node capa.mjs videoNN_<tema>.mjs`. O resultado sai em `out/`: o .mp4, a `_capa.png` e os quadros de conferência em `out/_trabalho/<id>/conferencia/`.
5. Abra os quadros de conferência e confira texto cortado, sobreposto ou ilegível (o tracejado vermelho marca a área segura). Se houver problema, corrija e renderize de novo.
6. Coloque o vídeo na fila:
   - crie `videos/NN-slug/` (próximo número depois da maior pasta);
   - coloque `video.mp4` e `legenda.txt` (texto do post com contexto e fonte, uma linha em branco e até 5 hashtags);
   - o começo da legenda não pode repetir o de outro post.
7. Em `PAUTAS.md`, marque `feito (AAAA-MM-DD, videos/NN-slug)`. Em `gerador/LEGENDAS/NN-slug.md`, registre narração, fontes com links e ressalvas.
8. Commit e push **depois de cada vídeo**, para nada se perder se a sessão cair. Não mexa em `fila.json`, `publicar.py` nem `carrosseis/`.
