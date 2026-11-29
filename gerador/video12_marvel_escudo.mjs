// Vídeo 12 — O que o escudo do Capitão América faz no laboratório do Tony Stark?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, fato, selo, fecho, capa, W, C, ease, easeOut, prog, lerp, roundRect, text, illoTag } from "./pecas.mjs";
const A = {};
function escudo(ctx, x, y, s, rot = 0, alpha = 1, tilt = 1) { // escudo redondo (ilustração)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * tilt); ctx.globalAlpha *= alpha;
  const an = [[200, "#B8322A"], [160, "#E8E2D6"], [120, "#B8322A"], [80, "#2F4FA8"]];
  for (const [r, c] of an) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "#E8E2D6"; ctx.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 30 : 72; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
function bancada(ctx, t, nivel) { // aparelho torto sobre a bancada, nivelado pelo escudo
  ctx.fillStyle = "#2A2F36"; ctx.fillRect(100, 980, 880, 40);
  const tiltA = lerp(-0.12, 0, nivel);
  ctx.save(); ctx.translate(560, 900 - nivel * 40); ctx.rotate(tiltA);
  ctx.fillStyle = "#4A525C"; roundRect(ctx, -220, -110, 440, 160, 16); ctx.fill();
  ctx.strokeStyle = C.orange; ctx.lineWidth = 8; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-140 + i * 70, -30, 26, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
  escudo(ctx, lerp(1250, 560, nivel), 965, 0.7, 0, 1, 0.22);
}
export default {
  id: "video12_marvel_escudo", file: "CineK_12_Marvel_escudo.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [98, 146.83, 196, 246.94, 293.66],
  async prepare() { Object.assign(A, await artes("marvel", "cidade-noturna")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "O que o escudo do Capitão América faz no laboratório do Tony Stark?", keywords: ["escudo", "Tony"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "Marvel · Easter egg", "O que o escudo do Capitão faz na oficina do Tony?", ["escudo"]) },
    { text: "Em Homem de Ferro 2, de 2010, ele aparece num canto da oficina.", keywords: ["Homem", "Ferro"],
      scene: (ctx, t) => { text(ctx, "HOMEM DE FERRO 2 · 2010", W / 2, 400, { size: 30, font: "SegoeBold", color: C.orange, shadow: false }); escudo(ctx, W / 2, 780, lerp(0.9, 1.1, easeOut(t / 1.5)), t * 0.3); illoTag(ctx); } },
    { text: "O agente Coulson encontra o escudo e pergunta se o Tony sabe o que é aquilo.", keywords: ["Coulson"],
      scene: fato("Na oficina do Tony", "Coulson encontra", "o escudo", "e pergunta o que é aquilo", { desenho: (ctx, t) => escudo(ctx, 860, 1060, 0.45, 0, 0.6) }) },
    { reveal: true, text: "E o Tony usa o escudo para deixar um aparelho reto na bancada.", keywords: ["aparelho", "reto"],
      scene: (ctx, t) => { selo(ctx, t, "Escudo como calço"); bancada(ctx, t, ease(prog(t, 0.6, 1.2))); illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME"); } },
    { text: "O diretor Jon Favreau explicou a ligação: Howard Stark, pai do Tony, trabalhou no projeto que criou o Capitão.", keywords: ["Howard", "Stark"],
      scene: fato("Jon Favreau · MTV, 2010", "Howard Stark,", "pai do Tony", "trabalhou no projeto do Capitão") },
    { text: "Um ano depois, o próprio Capitão América ganhou o seu primeiro filme.", keywords: ["Capitão", "filme"],
      scene: fecho(A, (ctx, t) => escudo(ctx, 900, 1000, 0.4, t * 0.5, easeOut(prog(t, 0.4, 0.4)))) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Marvel · Easter egg", "O escudo escondido na oficina do Tony", ["escudo"])(ctx); },
};
