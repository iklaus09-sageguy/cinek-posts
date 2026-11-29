// Vídeo 09 — De onde veio a ideia de Velozes e Furiosos?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, fato, selo, fecho, capa, W, C, easeOut, prog, lerp, roundRect, text, illoTag } from "./pecas.mjs";
const A = {};
function linhas(ctx, t, alpha = 1) { // linhas de velocidade
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = "rgba(255,107,10,0.5)"; ctx.lineWidth = 4;
  for (let i = 0; i < 14; i++) { const y = 500 + i * 50, x = ((t * 900 + i * 230) % 1400) - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180 + (i % 3) * 60, y); ctx.stroke(); }
  ctx.restore();
}
function revista(ctx, x, y, s, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a; ctx.rotate(-0.04);
  ctx.fillStyle = "#F3ECE2"; roundRect(ctx, -260, -340, 520, 680, 10); ctx.fill();
  ctx.fillStyle = "#14191E"; ctx.fillRect(-230, -310, 460, 110);
  text(ctx, "REVISTA · 1998", 0, -255, { size: 40, font: "SegoeBlack", color: "#F3ECE2", shadow: false });
  text(ctx, "Racer X", 0, -110, { size: 96, font: "SegoeBlack", color: "#14191E", shadow: false });
  ctx.fillStyle = "#C9BFAF"; for (let i = 0; i < 8; i++) ctx.fillRect(-220, i * 34, i % 3 === 2 ? 300 : 440, 14);
  ctx.restore();
}
export default {
  id: "video09_velozes_racer_x", file: "CineK_09_Velozes_Racer_X.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [92.5, 138.59, 185, 233.08, 277.18],
  async prepare() { Object.assign(A, await artes("velozes", "cidade-noturna")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "De onde veio a ideia de Velozes e Furiosos?", keywords: ["ideia"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: (ctx, t) => gancho(A, "Velozes e Furiosos · Bastidores", "De onde veio a ideia de Velozes e Furiosos?", ["ideia"])(ctx, t) },
    { text: "Antes dos carros voando, a saga começou com algo bem mais simples: uma reportagem.", keywords: ["reportagem"],
      scene: (ctx, t) => { linhas(ctx, t, 0.8); text(ctx, "?", W / 2, 800, { size: 160, font: "SegoeBold", color: C.orange, alpha: easeOut(prog(t, 0.5, 0.4)) }); } },
    { reveal: true, text: "Em 1998, a revista Vibe publicou o texto Racer X, do jornalista Ken Li.", keywords: ["Vibe", "Racer"],
      scene: (ctx, t) => { selo(ctx, t, "Revista Vibe · maio de 1998"); linhas(ctx, t, 0.3); revista(ctx, W / 2, 830, lerp(0.85, 0.95, easeOut(t / 0.6)), easeOut(t / 0.4)); illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É A REVISTA REAL"); } },
    { text: "Ele mostrava os rachas ilegais nas ruas de Nova York.", keywords: ["rachas", "Nova", "York"],
      scene: fato("O tema da reportagem", "rachas ilegais", "nas ruas", "Nova York · anos 1990", { desenho: (ctx, t) => linhas(ctx, t, 0.4) }) },
    { text: "Os produtores leram a reportagem e transformaram a história em filme. O primeiro saiu em 2001.", keywords: ["2001"],
      scene: (ctx, t) => fecho(A, (c, tt) => text(c, "Velozes e Furiosos · 2001", W / 2, 1000, { size: 40, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(tt, 0.4, 0.4)) }))(ctx, t) },
    { text: "Muitos apontam o corredor Rafael Estévez, citado na reportagem, como a inspiração para o Dominic Toretto.", keywords: ["Estévez", "Toretto"],
      scene: fato("A inspiração para o Dom", "Rafael Estévez", null, "corredor citado na reportagem", { desenho: (ctx, t) => linhas(ctx, t, 0.3) }) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Velozes e Furiosos · Bastidores", "A saga começou numa revista", ["revista"])(ctx); },
};
