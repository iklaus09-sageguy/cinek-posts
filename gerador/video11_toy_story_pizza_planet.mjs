// Vídeo 11 — Que caminhão aparece em quase todos os filmes da Pixar?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, fato, selo, fecho, capa, W, C, ease, easeOut, prog, lerp, roundRect, text, illoTag } from "./pecas.mjs";
const A = {};
// picape amarela genérica com foguetinho no teto (ilustração)
function caminhao(ctx, x, y, s, t, { madeira = false, alpha = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  const corpo = madeira ? "#8A6642" : "#E8C33A", escuro = madeira ? "#5C3E26" : "#B8952A";
  ctx.fillStyle = corpo; roundRect(ctx, -300, -90, 600, 130, 22); ctx.fill();
  roundRect(ctx, -40, -200, 220, 120, 22); ctx.fill();
  ctx.fillStyle = madeira ? "#6B4A2E" : "#BFE3F2"; roundRect(ctx, -10, -180, 160, 80, 12); ctx.fill();
  ctx.fillStyle = escuro; ctx.fillRect(-300, -10, 600, 14);
  for (const wx of [-190, 190]) {
    ctx.fillStyle = "#1A1A1A"; ctx.beginPath(); ctx.arc(wx, 50, 58, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#9AA3B2"; ctx.beginPath(); ctx.arc(wx, 50, 24, 0, Math.PI * 2); ctx.fill();
  }
  // foguetinho no teto
  ctx.save(); ctx.translate(70, -235);
  ctx.fillStyle = madeira ? "#A8854F" : "#F3ECE2"; roundRect(ctx, -16, -60, 32, 70, 14); ctx.fill();
  ctx.fillStyle = C.orange; ctx.beginPath(); ctx.moveTo(-16, -40); ctx.lineTo(0, -85); ctx.lineTo(16, -40); ctx.fill();
  ctx.restore();
  ctx.restore();
}
export default {
  id: "video11_toy_story_pizza_planet", file: "CineK_11_Toy_Story_caminhao.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [110, 138.59, 164.81, 220, 277.18],
  async prepare() { Object.assign(A, await artes("toy-story", "animacao-quarto")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "Que caminhão aparece em quase todos os filmes da Pixar?", keywords: ["caminhão", "Pixar"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "Pixar · Easter egg", "Que caminhão aparece em quase todo filme da Pixar?", ["caminhão"]) },
    { text: "Ele aparece em Toy Story, de 1995: é o caminhão de entregas da Pizza Planet.", keywords: ["Toy", "Story", "Pizza", "Planet"],
      scene: (ctx, t) => { kicker2(ctx, "Toy Story · 1995"); caminhao(ctx, lerp(-200, W / 2, easeOut(t / 1.2)), 860, 1.05, t); illoTag(ctx); } },
    { text: "Depois disso, a Pixar passou a esconder esse caminhão nos filmes seguintes.", keywords: ["esconder"],
      scene: (ctx, t) => { for (let i = 0; i < 3; i++) caminhao(ctx, 250 + i * 290, 700 + i * 170, 0.42, t, { alpha: easeOut(prog(t, 0.2 + i * 0.4, 0.3)) }); illoTag(ctx); } },
    { reveal: true, text: "O caminhão amarelo da Pizza Planet aparece em quase todos os filmes do estúdio.", keywords: ["quase", "todos"],
      scene: (ctx, t) => { selo(ctx, t, "Caminhão da Pizza Planet"); caminhao(ctx, W / 2, 860, lerp(0.95, 1.1, easeOut(t / 2)), t); illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME"); } },
    { text: "Em Valente, que se passa na Idade Média, ele virou um entalhe de madeira.", keywords: ["Valente", "madeira"],
      scene: (ctx, t) => { kicker2(ctx, "Valente · 2012"); caminhao(ctx, W / 2, 860, 0.95, t, { madeira: true, alpha: easeOut(t / 0.5) }); illoTag(ctx); } },
    { text: "Na próxima vez, olhe o fundo da cena: ele costuma passar bem rápido.", keywords: ["fundo", "rápido"],
      scene: fecho(A, (ctx, t) => caminhao(ctx, lerp(1300, -300, prog(t, 0.3, 2.2)), 1010, 0.4, t)) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Pixar · Easter egg", "O caminhão escondido da Pixar", ["caminhão"])(ctx); },
};
function kicker2(ctx, s) { text(ctx, s.toUpperCase(), W / 2, 400, { size: 30, font: "SegoeBold", color: C.orange, shadow: false }); }
