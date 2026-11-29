// Vídeo 07 — Quantas caixas de varinha existem na loja do Olivaras?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, fato, selo, numero, fecho, capa, W, C, easeOut, prog, lerp, roundRect, text, illoTag } from "./pecas.mjs";
const A = {};
// prateleiras com caixinhas (ilustração)
function prateleira(ctx, t, { x = 140, y = 520, cols = 10, rows = 7, ate = 1, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  const bw = 80, bh = 46, total = cols * rows;
  ctx.fillStyle = "#3A2516"; ctx.fillRect(x - 20, y - 20, cols * bw + 40, rows * (bh + 14) + 40);
  for (let i = 0; i < Math.floor(total * ate); i++) {
    const c = i % cols, r = Math.floor(i / cols);
    const bx = x + c * bw + ((r % 2) * 10), by = y + r * (bh + 14);
    ctx.fillStyle = ["#6B4A2E", "#7D5A38", "#5C3E26", "#8A6642"][(i * 7) % 4];
    roundRect(ctx, bx, by, bw - 8, bh, 4); ctx.fill();
    ctx.fillStyle = "#E8DCC8"; ctx.fillRect(bx + 10, by + 15, bw - 30, 14);
  }
  ctx.restore();
}
export default {
  id: "video07_harry_potter_varinhas", file: "CineK_07_Harry_Potter_varinhas.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [98, 146.83, 196, 233.08, 293.66],
  async prepare() { Object.assign(A, await artes("mundo-bruxo", "magia-corredor")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "Quantas caixas de varinha existem na loja do Olivaras?", keywords: ["varinha", "Olivaras"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "Harry Potter · Bastidores", "Quantas caixas de varinha tem o Olivaras?", ["varinha"]) },
    { text: "Na saga Harry Potter, a loja de varinhas aparece com prateleiras lotadas até o teto.", keywords: ["prateleiras", "teto"],
      scene: (ctx, t) => { prateleira(ctx, t, { ate: Math.min(1, 0.2 + t / 3) }); illoTag(ctx); } },
    { text: "Essas caixas não eram só um desenho no fundo da cena: estavam todas lá, no cenário.", keywords: ["cenário"],
      scene: fato("No set de filmagem", "caixas de verdade,", "uma ao lado da outra", null, { desenho: (ctx, t) => prateleira(ctx, t, { y: 980, rows: 3, alpha: 0.5 }) }) },
    { reveal: true, text: "Segundo o estúdio da Warner em Londres, eram mais de dezessete mil caixas.", keywords: ["dezessete", "mil"],
      scene: (ctx, t, d) => { selo(ctx, t, "Loja do Olivaras"); numero(0, 17000, "+ de ", "caixas de varinha", { y: 620, desenho: (c, tt) => prateleira(c, tt, { y: 820, rows: 5, alpha: 0.85 }) })(ctx, t, d); illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME"); } },
    { text: "E cada uma recebeu uma etiqueta própria, feita uma por uma.", keywords: ["etiqueta", "própria"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.4);
        ctx.save(); ctx.translate(W / 2, 760); ctx.scale(lerp(0.8, 1, p), lerp(0.8, 1, p)); ctx.globalAlpha = p;
        ctx.fillStyle = "#6B4A2E"; roundRect(ctx, -360, -120, 720, 240, 18); ctx.fill();
        ctx.fillStyle = "#EFE6D6"; roundRect(ctx, -250, -55, 500, 110, 10); ctx.fill();
        text(ctx, "Nº 4.217", 0, 0, { size: 54, font: "SegoeBold", color: "#3A2516", shadow: false });
        ctx.restore(); illoTag(ctx);
      } },
    { text: "Hoje dá para ver esse cenário de perto no tour dos estúdios, em Londres.", keywords: ["tour", "Londres"],
      scene: fecho(A, (ctx, t) => text(ctx, "Warner Bros. Studio Tour · Londres", W / 2, 1000, { size: 36, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(t, 0.4, 0.4)) })) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Harry Potter · Bastidores", "Quantas varinhas cabem no Olivaras?", ["varinhas"])(ctx); },
};
