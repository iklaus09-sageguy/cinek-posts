// Vídeo 05 — Em quem Johnny Depp se inspirou para criar o Jack Sparrow?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {};

// chapéu de pirata (ilustração)
function hat(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = "#2B2118";
  ctx.beginPath(); ctx.moveTo(-230, 40); ctx.quadraticCurveTo(-120, -30, 0, 10); ctx.quadraticCurveTo(120, -30, 230, 40);
  ctx.quadraticCurveTo(0, 90, -230, 40); ctx.fill();
  ctx.fillStyle = "#3A2C1F"; ctx.beginPath(); ctx.moveTo(-120, 10); ctx.quadraticCurveTo(0, -170, 120, 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#8C6A3C"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-200, 42); ctx.quadraticCurveTo(0, 80, 200, 42); ctx.stroke();
  ctx.restore();
}

// guitarra (ilustração) e coração (romântico)
function guitar(ctx, x, y, s, rot = -0.5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = "#B8452A"; ctx.beginPath(); ctx.ellipse(0, 60, 80, 70, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -20, 62, 54, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1A1410"; ctx.beginPath(); ctx.arc(0, 20, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4A3524"; ctx.fillRect(-10, -260, 20, 230);
  ctx.fillStyle = "#2B2118"; roundRect(ctx, -22, -300, 44, 50, 8); ctx.fill();
  ctx.strokeStyle = "#E8DCC8"; ctx.lineWidth = 2; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 5, -290); ctx.lineTo(k * 5, 90); ctx.stroke(); }
  ctx.restore();
}
function heart(ctx, x, y, s, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha; ctx.fillStyle = C.orange;
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -70, 0, -40); ctx.bezierCurveTo(40, -70, 60, -10, 0, 30); ctx.fill();
  ctx.restore();
}

const reset = (ctx) => ctx.setTransform(1, 0, 0, 1, 0, 0);

export default {
  id: "video05_piratas_jack_sparrow",
  file: "CineK_05_Piratas_Jack_Sparrow.mp4",
  tint: C.orange,
  merge: [CTA_MERGE],
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [98, 146.83, 196, 246.94, 293.66],
  async prepare() {
    A.pir = await loadAsset("full/capas/piratas.webp");
    A.mar = await loadAsset("full/ambientes/aventura-mar.webp");
    A.bgPir = blurredCover(A.pir, { bright: 0.34 });
    A.bgMar = blurredCover(A.mar, { bright: 0.4 });
  },
  bgImg: () => A.bgMar,
  segments: [
    {
      text: "Em quem Johnny Depp se inspirou para criar o Jack Sparrow?",
      keywords: ["Jack", "Sparrow"], hideCaptions: true,
      bgImg: () => A.bgPir,
      scene: (ctx, t) => {
        kicker(ctx, "Piratas do Caribe · Bastidores", 76, 350);
        imageCard(ctx, A.pir, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.5 });
        heading(ctx, "Em quem o Jack Sparrow foi inspirado?", 76, 1200, { size: 76, hl: ["Jack", "Sparrow"] });
      },
    },
    {
      text: "O capitão tem um jeito único: anda cambaleando, fala enrolado e nunca perde a pose.",
      keywords: ["cambaleando", "pose"],
      scene: (ctx, t) => {
        kicker(ctx, "Piratas do Caribe · 2003", W / 2, 400, { align: "center" });
        hat(ctx, W / 2, 720 + Math.sin(t * 2.4) * 10, 1.3, Math.sin(t * 2.4) * 0.12);
        const items = ["cambaleia", "fala enrolado", "nunca perde a pose"];
        items.forEach((s, i) => {
          const a = easeOut(prog(t, 0.4 + i * 0.6, 0.3));
          card(ctx, 190, 880 + i * 0 + 0, 700, 0, { alpha: 0 });
          text(ctx, "• " + s, W / 2, 900 + i * 70, { size: 40, font: "SegoeBold", alpha: a, color: i === 2 ? C.orange : C.white });
        });
        illoTag(ctx);
      },
    },
    {
      text: "Em 2011, no Festival de Cannes, Depp explicou de onde veio essa mistura.",
      keywords: ["Cannes", "mistura"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        card(ctx, 140, 560, 800, 340, { accent: true, alpha: p });
        kicker(ctx, "Festival de Cannes · 2011", 190, 630, { alpha: p, color: C.gray, size: 26 });
        text(ctx, "Johnny Depp", 190, 720, { size: 56, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "sobre o Jack Sparrow", 190, 800, { size: 40, font: "SegoeSemi", align: "left", color: C.orange, alpha: p, shadow: false });
        text(ctx, "= ? + ?", 190, 860, { size: 40, font: "SegoeBold", align: "left", color: C.gray, alpha: easeOut(prog(t, 0.8, 0.4)), shadow: false });
      },
    },
    {
      reveal: true,
      text: "Metade é um astro do rock do século 18, com a cara de Keith Richards, dos Rolling Stones.",
      keywords: ["Keith", "Richards"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.5);
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "Metade: Keith Richards", W / 2 + 6, 424, { align: "center", color: C.white, size: 32 });
        guitar(ctx, W / 2, 860, lerp(1.0, 1.15, p), -0.5 + Math.sin(t * 2) * 0.05);
        hat(ctx, W / 2 + 40, 560, 0.6, 0.15);
        text(ctx, "guitarrista dos Rolling Stones", W / 2, 1120, { size: 36, font: "SegoeSemi", color: C.soft, alpha: easeOut(prog(t, 0.8, 0.4)) });
        illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME");
      },
    },
    {
      text: "A outra metade é o Pepe Le Pew, o gambá romântico dos desenhos animados.",
      keywords: ["Pepe", "Pew", "romântico"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "Outra metade: Pepe Le Pew", W / 2 + 6, 424, { align: "center", color: C.white, size: 32 });
        for (let i = 0; i < 5; i++) {
          const a = easeOut(prog(t, 0.2 + i * 0.2, 0.3));
          heart(ctx, 300 + i * 120, 760 - Math.sin(t * 2 + i) * 40, 1.1 + (i % 2) * 0.4, a);
        }
        text(ctx, "o gambá romântico dos desenhos", W / 2, 960, { size: 40, font: "SegoeBold", alpha: p });
        illoTag(ctx);
      },
    },
    {
      text: "E Keith Richards entrou depois na própria saga: ele interpretou o pai do Jack.",
      keywords: ["pai", "Jack"],
      bgImg: () => A.bgPir,
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        imageCard(ctx, A.pir, 76, 400, 928, 460, { alpha: p, zoom: 1.05 + 0.01 * t, fy: 0.5 });
        card(ctx, 140, 900, 800, 200, { accent: true, alpha: easeOut(prog(t, 0.6, 0.4)) });
        text(ctx, "Keith Richards", 190, 965, { size: 50, font: "SegoeBold", align: "left", alpha: easeOut(prog(t, 0.6, 0.4)), shadow: false });
        text(ctx, "o pai do Jack na saga", 190, 1035, { size: 38, font: "SegoeSemi", align: "left", color: C.orange, alpha: easeOut(prog(t, 0.6, 0.4)), shadow: false });
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgPir, 0, 0);
    kicker(ctx, "Piratas do Caribe · Bastidores", 76, 380);
    imageCard(ctx, A.pir, 76, 430, 928, 700, { fy: 0.5 });
    heading(ctx, "A mistura por trás do Jack Sparrow", 76, 1290, { size: 80, hl: ["Jack", "Sparrow"] });
  },
};
