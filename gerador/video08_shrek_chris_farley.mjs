// Vídeo 08 — Quem quase foi a voz do Shrek?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, pessoa, fato, selo, fecho, capa, W, C, ease, easeOut, prog, lerp, roundRect, text, illoTag, ondas } from "./pecas.mjs";
const A = {};
function microfone(ctx, x, y, s, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  ctx.fillStyle = "#2A2F36"; roundRect(ctx, -70, -200, 140, 220, 70); ctx.fill();
  ctx.strokeStyle = "#5A626C"; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-60, -170 + i * 30); ctx.lineTo(60, -170 + i * 30); ctx.stroke(); }
  ctx.strokeStyle = "#8A929C"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -40, 110, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = "#8A929C"; ctx.fillRect(-8, 70, 16, 120); roundRect(ctx, -90, 185, 180, 24, 10); ctx.fill();
  ctx.restore();
}
function barra(ctx, t, ate, y = 1000) {
  const v = ate * ease(prog(t, 0.3, 1.2));
  card(ctx);
  function card() {}
  ctx.fillStyle = "#14191E"; roundRect(ctx, 140, y, 800, 50, 25); ctx.fill();
  ctx.fillStyle = C.orange; roundRect(ctx, 140, y, Math.max(50, 800 * v), 50, 25); ctx.fill();
}
export default {
  id: "video08_shrek_chris_farley", file: "CineK_08_Shrek_Chris_Farley.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [110, 164.81, 220, 261.63, 329.63],
  async prepare() { Object.assign(A, await artes("shrek", "floresta-nevoa")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "Quem quase foi a voz do Shrek?", keywords: ["voz", "Shrek"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "Shrek · Bastidores", "Quem quase foi a voz do Shrek?", ["voz"]) },
    { text: "Antes de Mike Myers, o ogro teve outro dono.", keywords: ["Mike", "Myers"],
      scene: (ctx, t) => { microfone(ctx, W / 2, 800, 1.2, easeOut(t / 0.4)); text(ctx, "?", W / 2 + 200, 600, { size: 120, font: "SegoeBold", color: C.orange, alpha: easeOut(prog(t, 0.5, 0.4)) }); illoTag(ctx); } },
    { reveal: true, text: "O primeiro escolhido foi Chris Farley, comediante do Saturday Night Live.", keywords: ["Chris", "Farley"],
      scene: (ctx, t) => { selo(ctx, t, "A primeira voz do Shrek"); pessoa("Chris Farley", "comediante do Saturday Night Live", (c, tt) => microfone(c, 880, 1060, 0.55, 0.6))(ctx, t); } },
    { text: "Ele chegou a gravar quase todas as falas: entre oitenta e noventa por cento, segundo a revista Time.", keywords: ["oitenta", "noventa"],
      scene: (ctx, t) => {
        text(ctx, "80–90%", W / 2, 620, { size: 150, font: "SegoeBold", color: C.orange, alpha: easeOut(t / 0.4) });
        kicker2(ctx, t);
        barra(ctx, t, 0.85, 820);
        ondas(ctx, 140, 1010, 800, 90, t, { alpha: 0.6 });
      } },
    { text: "Mas Farley morreu em 1997, antes de o filme ficar pronto.", keywords: ["1997"],
      scene: fato("1997", "Chris Farley morre", "aos 33 anos", "o filme ainda estava em produção") },
    { text: "Mike Myers assumiu o papel e gravou tudo de novo. O filme estreou em 2001.", keywords: ["Mike", "Myers", "2001"],
      scene: fecho(A, (ctx, t) => text(ctx, "Shrek · 2001 · voz de Mike Myers", W / 2, 1000, { size: 36, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(t, 0.4, 0.4)) })) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Shrek · Bastidores", "O Shrek quase teve outra voz", ["outra", "voz"])(ctx); },
};
function kicker2(ctx, t) { text(ctx, "das falas gravadas", W / 2, 730, { size: 34, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(t, 0.3, 0.4)) }); }
