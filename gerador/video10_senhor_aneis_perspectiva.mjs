// Vídeo 10 — Como os hobbits pareciam tão pequenos?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, fato, selo, fecho, capa, W, C, ease, easeOut, prog, roundRect, text, illoTag } from "./pecas.mjs";
const A = {};
function boneco(ctx, x, y, h, cor, rot) { // silhueta simples
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = cor;
  ctx.beginPath(); ctx.arc(0, -h * 0.86, h * 0.12, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, -h * 0.16, -h * 0.72, h * 0.32, h * 0.72, h * 0.08); ctx.fill();
  if (rot) text(ctx, rot, 0, 40, { size: 32, font: "SegoeBold", color: C.white, shadow: false });
  ctx.restore();
}
// vista de cima: câmera, ator perto, ator longe, linhas de visão
function diagrama(ctx, t, p) {
  ctx.save(); ctx.globalAlpha *= p;
  ctx.fillStyle = "#14191E"; roundRect(ctx, 90, 520, 900, 520, 24); ctx.fill();
  ctx.fillStyle = C.orange; roundRect(ctx, 130, 740, 90, 70, 10); ctx.fill();
  ctx.beginPath(); ctx.moveTo(220, 760); ctx.lineTo(250, 740); ctx.lineTo(250, 810); ctx.lineTo(220, 790); ctx.fill();
  ctx.strokeStyle = "rgba(243,236,226,0.35)"; ctx.setLineDash([12, 10]); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(250, 775); ctx.lineTo(960, 560); ctx.moveTo(250, 775); ctx.lineTo(960, 990); ctx.stroke(); ctx.setLineDash([]);
  boneco(ctx, 430, 900, 260, "#9AA3B2", "perto");
  boneco(ctx, 850, 900, 140, "#C9A26B", "longe");
  text(ctx, "≈ 9 m", 640, 610, { size: 40, font: "SegoeBold", color: C.orange, shadow: false, alpha: ease(prog(t, 0.6, 0.4)) });
  ctx.restore();
}
export default {
  id: "video10_senhor_aneis_perspectiva", file: "CineK_10_Senhor_dos_Aneis_perspectiva.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [87.31, 130.81, 174.61, 220, 261.63],
  async prepare() { Object.assign(A, await artes("terra-media", "fantasia-montanhas")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "Como os hobbits pareciam tão pequenos em O Senhor dos Anéis?", keywords: ["hobbits", "pequenos"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "O Senhor dos Anéis · Bastidores", "Como os hobbits pareciam tão pequenos?", ["hobbits"]) },
    { text: "Os atores que fazem os hobbits têm altura normal. O truque estava na câmera.", keywords: ["altura", "câmera"],
      scene: (ctx, t) => { boneco(ctx, 420, 1080, 460, "#9AA3B2", "ator"); boneco(ctx, 660, 1080, 440, "#C9A26B", "ator"); illoTag(ctx); } },
    { text: "A técnica se chama perspectiva forçada: quem fica mais longe da câmera parece menor.", keywords: ["perspectiva", "forçada"],
      scene: (ctx, t) => { selo(ctx, t, "Perspectiva forçada"); diagrama(ctx, t, easeOut(t / 0.4)); illoTag(ctx); } },
    { reveal: true, text: "Numa cena de chá, o Bilbo estava uns nove metros atrás do Gandalf, mas na tela os dois parecem lado a lado.", keywords: ["nove", "metros"],
      scene: (ctx, t, d) => {
        selo(ctx, t, "Bilbo e Gandalf · cena do chá");
        const m = ease(prog(t, d * 0.45, 0.8));
        ctx.save(); ctx.globalAlpha = 1 - m; diagrama(ctx, t, 1); ctx.restore();
        ctx.save(); ctx.globalAlpha = m;
        ctx.fillStyle = "#14191E"; roundRect(ctx, 90, 520, 900, 520, 24); ctx.fill();
        text(ctx, "na tela", W / 2, 580, { size: 32, font: "SegoeBold", color: C.gray, shadow: false });
        boneco(ctx, 420, 960, 330, "#9AA3B2", "Gandalf"); boneco(ctx, 650, 960, 210, "#C9A26B", "Bilbo");
        ctx.restore();
        illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME");
      } },
    { text: "O cenário foi construído em duas partes, em tamanhos diferentes, alinhadas com a câmera.", keywords: ["duas", "partes"],
      scene: fato("O cenário", "duas metades", "em escalas diferentes", "alinhadas com a câmera") },
    { text: "Em alguns planos, o cenário se movia junto com a câmera, para o truque não quebrar.", keywords: ["movia", "câmera"],
      scene: fecho(A, (ctx, t) => text(ctx, "cenário móvel + câmera em movimento", W / 2, 1000, { size: 36, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(t, 0.4, 0.4)) })) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "O Senhor dos Anéis · Bastidores", "O truque que encolheu os hobbits", ["hobbits"])(ctx); },
};
