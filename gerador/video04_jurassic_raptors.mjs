// Vídeo 04 — De onde veio a voz dos velociraptors de Jurassic Park?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {};
const COLS = [C.orange, "#E8B04A", "#9DB86A", "#6FA8C9"];

// ondas sonoras desenhadas (camadas que se somam)
function wave(ctx, x, y, w, h, t, { seed = 1, color = C.orange, alpha = 1, amp = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
  const n = 46, bw = w / n;
  for (let i = 0; i < n; i++) {
    const v = Math.abs(Math.sin(i * 0.7 * seed + t * 6 * seed) * Math.sin(i * 0.23 + seed + t * 2));
    const bh = Math.max(6, v * h * amp);
    roundRect(ctx, x + i * bw + 2, y - bh / 2, bw - 4, bh, 3); ctx.fill();
  }
  ctx.restore();
}

// tartaruga estilizada (ilustração)
function tortoise(ctx, x, y, s, t, flip = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = "#7A8B5A"; ctx.beginPath(); ctx.ellipse(150, 20, 46, 32, 0.2 + Math.sin(t * 2) * 0.05, 0, Math.PI * 2); ctx.fill(); // cabeça
  ctx.fillStyle = "#6B7B4D";
  for (const lx of [-90, 70]) { roundRect(ctx, lx, 40, 44, 60, 16); ctx.fill(); }
  const g = ctx.createRadialGradient(-10, -40, 10, 0, 0, 170);
  g.addColorStop(0, "#A8854F"); g.addColorStop(1, "#5C4326");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 10, 150, 105, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(30,20,10,0.55)"; ctx.lineWidth = 6;
  for (const [cx, cy, r] of [[-60, -30, 36], [10, -55, 38], [75, -25, 34], [-15, -5, 30]]) {
    ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8); } ctx.closePath(); ctx.stroke();
  }
  ctx.fillStyle = "#1A1410"; ctx.beginPath(); ctx.arc(170, 10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

const reset = (ctx) => ctx.setTransform(1, 0, 0, 1, 0, 0);

export default {
  id: "video04_jurassic_raptors",
  file: "CineK_04_Jurassic_raptors.mp4",
  tint: C.orange,
  merge: [CTA_MERGE],
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [82.41, 123.47, 164.81, 196, 246.94],
  async prepare() {
    A.jur = await loadAsset("full/capas/jurassic.webp");
    A.floresta = await loadAsset("full/ambientes/floresta-nevoa.webp");
    A.bgJur = blurredCover(A.jur, { bright: 0.34 });
    A.bgFloresta = blurredCover(A.floresta, { bright: 0.4 });
  },
  bgImg: () => A.bgFloresta,
  segments: [
    {
      text: "De onde veio a voz dos velociraptors de Jurassic Park?",
      keywords: ["voz", "velociraptors"], hideCaptions: true,
      bgImg: () => A.bgJur,
      scene: (ctx, t) => {
        kicker(ctx, "Jurassic Park · Bastidores", 76, 350);
        imageCard(ctx, A.jur, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.45 });
        wave(ctx, 140, 930, 800, 120, t, { alpha: 0.9 });
        heading(ctx, "De onde veio a voz dos velociraptors?", 76, 1200, { size: 76, hl: ["voz"] });
      },
    },
    {
      text: "Dinossauro não deixou gravação. Então a equipe teve que inventar esse som.",
      keywords: ["gravação", "inventar"],
      scene: (ctx, t) => {
        kicker(ctx, "Jurassic Park · 1993", W / 2, 400, { align: "center" });
        const p = easeOut(t / 0.4);
        card(ctx, 140, 560, 800, 300, { alpha: p });
        // ondas "vazias": sem gravação
        ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = C.gray; ctx.lineWidth = 4; ctx.setLineDash([14, 12]);
        ctx.beginPath(); ctx.moveTo(200, 710); ctx.lineTo(880, 710); ctx.stroke(); ctx.restore();
        text(ctx, "sem gravação original", W / 2, 790, { size: 40, font: "SegoeBold", color: C.gray, alpha: p, shadow: false });
        text(ctx, "?", W / 2, 640, { size: 90, font: "SegoeBold", color: C.orange, alpha: easeOut(prog(t, 0.6, 0.4)) });
        illoTag(ctx);
      },
    },
    {
      text: "Quem cuidou disso foi Gary Rydstrom, o designer de som do filme.",
      keywords: ["Gary", "Rydstrom"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        wave(ctx, 140, 1040, 800, 90, t, { alpha: 0.35 });
        ctx.save(); ctx.translate(lerp(-80, 0, p), 0);
        card(ctx, 76, 640, 700, 230, { accent: true, alpha: p });
        text(ctx, "Gary Rydstrom", 120, 718, { size: 56, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "designer de som", 120, 790, { size: 38, font: "SegoeSemi", color: C.orange, align: "left", alpha: p, shadow: false });
        ctx.restore();
      },
    },
    {
      text: "Ele gravou animais de verdade e misturou as vozes, uma por cima da outra.",
      keywords: ["animais", "misturou"],
      scene: (ctx, t, d) => {
        kicker(ctx, "camadas de som", W / 2, 400, { align: "center" });
        for (let i = 0; i < 4; i++) {
          const a = easeOut(prog(t, 0.2 + i * 0.35, 0.3));
          const merge = ease(prog(t, d * 0.65, 0.6));
          const y = lerp(560 + i * 130, 800, merge);
          wave(ctx, 140, y, 800, 90, t, { seed: 1 + i * 0.37, color: COLS[i], alpha: a * lerp(1, 0.55, merge) });
        }
        illoTag(ctx);
      },
    },
    {
      reveal: true,
      text: "Num desses sons dos raptors, está a gravação de duas tartarugas acasalando.",
      keywords: ["tartarugas", "acasalando"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.5);
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "Tartarugas acasalando", W / 2 + 6, 424, { align: "center", color: C.white, size: 32 });
        tortoise(ctx, 400, 820, lerp(0.8, 0.95, p), t);
        tortoise(ctx, 690, 860, lerp(0.75, 0.9, p), t + 1, true);
        wave(ctx, 140, 1080, 800, 70, t, { alpha: 0.8 });
        illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME");
      },
    },
    {
      text: "Rydstrom contou essa história em entrevistas: a gravação foi feita num parque de animais na Califórnia.",
      keywords: ["entrevistas", "Califórnia"],
      bgImg: () => A.bgJur,
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        card(ctx, 140, 560, 800, 340, { accent: true, alpha: p });
        kicker(ctx, "Gravação de campo", 190, 630, { alpha: p, color: C.gray, size: 26 });
        text(ctx, "parque de animais", 190, 720, { size: 52, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "Califórnia, EUA", 190, 800, { size: 40, font: "SegoeSemi", align: "left", color: C.orange, alpha: p, shadow: false });
        wave(ctx, 190, 860, 700, 40, t, { alpha: 0.6 * p });
      },
    },
    {
      text: "Ou seja: o som mais assustador do filme tem uma origem bem menos assustadora.",
      keywords: ["assustador", "origem"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        imageCard(ctx, A.jur, 76, 400, 928, 520, { alpha: p, zoom: 1.05 + 0.01 * t, fy: 0.45 });
        tortoise(ctx, 820, 900, 0.5, t, true);
        wave(ctx, 140, 1060, 800, 80, t, { alpha: 0.7 });
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgJur, 0, 0);
    kicker(ctx, "Jurassic Park · Bastidores", 76, 380);
    imageCard(ctx, A.jur, 76, 430, 928, 700, { fy: 0.45 });
    wave(ctx, 140, 1030, 800, 130, 1.3, {});
    heading(ctx, "De onde veio a voz dos raptors?", 76, 1290, { size: 80, hl: ["raptors"] });
  },
};
