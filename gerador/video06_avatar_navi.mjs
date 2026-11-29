// Vídeo 06 — Quem criou a língua dos Na'vi em Avatar?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {};
const CYAN = "#5FD4E8";

// partículas bioluminescentes
function sparks(ctx, t, { n = 40, alpha = 1, top = 300, bottom = 1250 } = {}) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = (i * 197) % W, base = top + ((i * 331) % (bottom - top));
    const y = base - ((t * (18 + (i % 5) * 6)) % 200);
    const r = 3 + (i % 4) * 2, a = alpha * (0.35 + 0.35 * Math.sin(t * 2 + i));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    g.addColorStop(0, hexA(CYAN, a)); g.addColorStop(1, hexA(CYAN, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// dicionário aberto (ilustração) com palavras reais da língua
function dictionary(ctx, cx, cy, s, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = "#1E3A44"; roundRect(ctx, -420, -230, 840, 470, 18); ctx.fill();
  ctx.fillStyle = "#EFE6D6"; roundRect(ctx, -400, -210, 800, 430, 10); ctx.fill();
  ctx.fillStyle = "#CFC3AE"; ctx.fillRect(-3, -210, 6, 430);
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  const L = [["Kaltxì", "olá"], ["Oel ngati kameie", "eu vejo você"]];
  L.forEach(([nv, pt], i) => {
    ctx.font = "36px SegoeBold"; ctx.fillStyle = "#1E3A44"; ctx.fillText(nv, -370, -110 + i * 170);
    ctx.font = "34px SegoeSemi"; ctx.fillStyle = "#8A5A2A"; ctx.fillText("= " + pt, -370, -55 + i * 170);
  });
  ctx.font = "30px Segoe"; ctx.fillStyle = "#6A6258";
  ["substantivos", "verbos", "gramática", "pronúncia"].forEach((w, i) => ctx.fillText("· " + w, 50, -120 + i * 80));
  ctx.restore();
}

export default {
  id: "video06_avatar_navi",
  file: "CineK_06_Avatar_navi.mp4",
  tint: C.orange,
  merge: [CTA_MERGE, { seq: ["Navi"], show: "Na'vi" }],
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [92.5, 138.59, 185, 220, 277.18],
  async prepare() {
    A.av = await loadAsset("full/capas/avatar.webp");
    A.bio = await loadAsset("full/ambientes/alien-bioluminescencia.webp");
    A.bgAv = blurredCover(A.av, { bright: 0.34 });
    A.bgBio = blurredCover(A.bio, { bright: 0.4 });
  },
  bgImg: () => A.bgBio,
  segments: [
    {
      text: "Quem criou a língua dos Na'vi em Avatar?",
      say: "Quem criou a língua dos Navi em Avatar?",
      keywords: ["língua", "Na'vi"], hideCaptions: true,
      bgImg: () => A.bgAv,
      scene: (ctx, t) => {
        kicker(ctx, "Avatar · Bastidores", 76, 350);
        imageCard(ctx, A.av, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.5 });
        ctx.save(); roundRect(ctx, 76, 400, 928, 620, 28); ctx.clip(); sparks(ctx, t, { top: 400, bottom: 1020, alpha: 0.8 }); ctx.restore();
        heading(ctx, "Quem criou a língua dos Na'vi?", 76, 1200, { size: 78, hl: ["língua"] });
      },
    },
    {
      text: "James Cameron queria que os Na'vi tivessem um idioma completo, não só palavras soltas.",
      say: "James Cameron queria que os Navi tivessem um idioma completo, não só palavras soltas.",
      keywords: ["idioma", "completo"],
      scene: (ctx, t) => {
        sparks(ctx, t, { alpha: 0.6 });
        kicker(ctx, "Avatar · 2009", W / 2, 400, { align: "center" });
        const p = easeOut(t / 0.4);
        card(ctx, 140, 600, 800, 300, { accent: true, alpha: p });
        text(ctx, "um idioma completo", 190, 700, { size: 52, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "gramática · pronúncia · vocabulário", 190, 790, { size: 34, font: "SegoeSemi", align: "left", color: C.orange, alpha: easeOut(prog(t, 0.6, 0.4)), shadow: false });
      },
    },
    {
      text: "Em 2005, a produção procurou o departamento de linguística da Universidade do Sul da Califórnia.",
      keywords: ["2005", "linguística"],
      scene: (ctx, t) => {
        sparks(ctx, t, { alpha: 0.4 });
        const p = easeOut(t / 0.45);
        card(ctx, 140, 560, 800, 340, { accent: true, alpha: p });
        kicker(ctx, "2005 · Los Angeles", 190, 630, { alpha: p, color: C.gray, size: 26 });
        text(ctx, "Universidade do Sul", 190, 715, { size: 50, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "da Califórnia (USC)", 190, 785, { size: 50, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "departamento de linguística", 190, 855, { size: 36, font: "SegoeSemi", align: "left", color: C.orange, alpha: p, shadow: false });
      },
    },
    {
      reveal: true,
      text: "Quem aceitou foi Paul Frommer, professor da escola de negócios da USC e doutor em linguística.",
      keywords: ["Paul", "Frommer"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.5);
        sparks(ctx, t, { alpha: 0.7 });
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "O criador da língua", W / 2 + 6, 424, { align: "center", color: C.white, size: 32 });
        ctx.save(); ctx.translate(lerp(-80, 0, p), 0);
        card(ctx, 76, 600, 928, 260, { accent: true, alpha: p });
        text(ctx, "Paul Frommer", 120, 690, { size: 64, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "professor da USC · doutor em linguística", 120, 775, { size: 34, font: "SegoeSemi", align: "left", color: C.orange, alpha: p, shadow: false });
        ctx.restore();
      },
    },
    {
      text: "Quando o filme estreou, em 2009, o idioma tinha cerca de mil palavras.",
      keywords: ["mil", "palavras"],
      scene: (ctx, t, d) => {
        sparks(ctx, t, { alpha: 0.5 });
        const n = Math.round(1000 * ease(prog(t, 0.2, d * 0.6)));
        text(ctx, "≈ " + n.toLocaleString("pt-BR"), W / 2, 520, { size: 130, font: "SegoeBold", color: C.orange });
        kicker(ctx, "palavras na estreia · 2009", W / 2, 620, { align: "center", color: C.soft, size: 26 });
        dictionary(ctx, W / 2, 920, 0.95, easeOut(prog(t, 0.5, 0.5)));
        illoTag(ctx);
      },
    },
    {
      text: "Depois, ele ampliou o vocabulário para mais de duas mil e seiscentas palavras.",
      keywords: ["ampliou", "seiscentas"],
      bgImg: () => A.bgAv,
      scene: (ctx, t, d) => {
        const n = Math.round(lerp(1000, 2600, ease(prog(t, 0.2, d * 0.6))));
        imageCard(ctx, A.av, 76, 400, 928, 460, { alpha: easeOut(t / 0.4), zoom: 1.05 + 0.01 * t, fy: 0.5 });
        text(ctx, "+ de " + n.toLocaleString("pt-BR"), W / 2, 980, { size: 110, font: "SegoeBold", color: C.orange });
        kicker(ctx, "palavras depois da estreia", W / 2, 1080, { align: "center", color: C.soft, size: 26 });
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgAv, 0, 0);
    kicker(ctx, "Avatar · Bastidores", 76, 380);
    imageCard(ctx, A.av, 76, 430, 928, 700, { fy: 0.5 });
    ctx.save(); roundRect(ctx, 76, 430, 928, 700, 28); ctx.clip(); sparks(ctx, 1.5, { top: 430, bottom: 1130, alpha: 0.8 }); ctx.restore();
    heading(ctx, "Quem inventou a língua de Avatar?", 76, 1290, { size: 80, hl: ["língua"] });
  },
};
