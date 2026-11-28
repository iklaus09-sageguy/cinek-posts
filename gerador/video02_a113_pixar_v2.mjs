// Vídeo 02 (v2, identidade Cinema Editorial) — O que significa o A113 dos filmes da Pixar?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {};
const INK = "#1E1A16";

function code(ctx, x, y, size, { alpha = 1, glow = 0.6 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${size}px SegoeBold`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.shadowColor = hexA(C.orange, 0.75); ctx.shadowBlur = 60 * glow;
  ctx.fillStyle = C.white; ctx.fillText("A113", x, y);
  ctx.restore();
}

function plate(ctx, x, y, s = 1, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  roundRect(ctx, -220, -110, 440, 220, 22); ctx.fillStyle = "#F3ECE2"; ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = "#3A332E"; ctx.stroke();
  ctx.fillStyle = C.orange; roundRect(ctx, -210, -100, 420, 40, 12); ctx.fill();
  ctx.font = "124px SegoeBold"; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("A113", 0, 32);
  ctx.restore();
}

function door(ctx, x, y, open = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "#1A1612"; ctx.fillRect(-220, -340, 440, 680);
  const lg = ctx.createLinearGradient(0, -330, 0, 330);
  lg.addColorStop(0, hexA(C.orange, 0.95)); lg.addColorStop(1, "rgba(255,217,168,0.95)");
  ctx.globalAlpha = open; ctx.fillStyle = lg; ctx.fillRect(-200, -320, 400, 660); ctx.globalAlpha = 1;
  const wdt = 400 * (1 - 0.55 * open);
  ctx.fillStyle = "#6B4A2E"; ctx.fillRect(-200, -320, wdt, 660);
  ctx.fillStyle = "#5A3D25";
  ctx.fillRect(-200 + 30 * (1 - open), -280, wdt - 60 * (1 - open), 240);
  ctx.fillRect(-200 + 30 * (1 - open), 0, wdt - 60 * (1 - open), 280);
  ctx.fillStyle = "#D9C9A8"; ctx.beginPath(); ctx.arc(-200 + wdt - 40, 20, 14, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, -150, -470, 300, 100, 14); ctx.fillStyle = "#F3ECE2"; ctx.fill();
  ctx.font = "72px SegoeBold"; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("A113", 0, -418);
  ctx.restore();
}

function screenObj(ctx, x, y, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  roundRect(ctx, -170, -110, 340, 210, 16); ctx.fillStyle = "#14191E"; ctx.fill(); ctx.strokeStyle = "#5A5048"; ctx.lineWidth = 8; ctx.stroke();
  ctx.fillStyle = "#5A5048"; ctx.fillRect(-30, 100, 60, 40); ctx.fillRect(-90, 136, 180, 14);
  ctx.font = "66px SegoeBold"; ctx.fillStyle = C.orange; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("A113", 0, -5);
  ctx.restore();
}
function boxObj(ctx, x, y, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = "#7A5C3C"; ctx.fillRect(-150, -110, 300, 220);
  ctx.fillStyle = "#F3ECE2"; ctx.fillRect(-100, -40, 200, 90);
  ctx.font = "56px SegoeBold"; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("A113", 0, 6);
  ctx.restore();
}

function nameCard(ctx, y, name, film, a, dx) {
  ctx.save(); ctx.translate(dx, 0);
  card(ctx, 76, y - 62, 928, 124, { accent: true, alpha: a });
  text(ctx, name, 120, y, { size: 44, font: "SegoeBold", align: "left", alpha: a, shadow: false });
  text(ctx, film, 970, y, { size: 34, font: "SegoeBold", align: "right", color: C.orange, alpha: a, shadow: false });
  ctx.restore();
}

export default {
  id: "video02_a113_pixar_v2",
  file: "CineK_02_A113_Pixar_v2.mp4",
  tint: C.orange,
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [110, 164.81, 220, 277.18, 329.63],
  merge: [{ seq: ["A", "um", "um", "três"], show: "A113" }, CTA_MERGE],
  async prepare() {
    A.toy = await loadAsset("full/capas/toy-story.webp");
    A.quarto = await loadAsset("full/ambientes/animacao-quarto.webp");
    A.bgToy = blurredCover(A.toy, { bright: 0.35 });
    A.bgQuarto = blurredCover(A.quarto, { bright: 0.4 });
  },
  bgImg: () => A.bgQuarto,
  segments: [
    {
      text: "O que significa esse A113 que aparece nos filmes da Pixar?",
      say: "O que significa esse A um um três, que aparece nos filmes da Pixar?",
      keywords: ["A113", "Pixar"], hideCaptions: true,
      bgImg: () => A.bgToy,
      scene: (ctx, t) => {
        kicker(ctx, "Pixar · Easter egg", 76, 350);
        imageCard(ctx, A.toy, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.55 });
        code(ctx, W / 2, 900, 190 + 6 * t, { glow: 0.6 + 0.3 * Math.sin(t * 4) });
        heading(ctx, "O que significa esse código?", 76, 1200, { size: 78, hl: ["código?"] });
      },
    },
    {
      text: "Ele aparece em quase todos os filmes do estúdio, escondido no cenário.",
      keywords: ["quase", "todos", "cenário"],
      scene: (ctx, t) => {
        plate(ctx, 320, 560, 0.75, easeOut(prog(t, 0.1, 0.3)));
        screenObj(ctx, 770, 560, easeOut(prog(t, 0.7, 0.3)));
        boxObj(ctx, 320, 920, easeOut(prog(t, 1.3, 0.3)));
        ctx.save(); ctx.translate(770, 940); ctx.scale(0.42, 0.42); ctx.globalAlpha = easeOut(prog(t, 1.9, 0.3));
        door(ctx, 0, 120, 0, 1); ctx.restore();
        illoTag(ctx, 1, "ILUSTRAÇÃO · EXEMPLOS GENÉRICOS");
      },
    },
    {
      text: "Mas não vem das histórias. A pista está numa faculdade da Califórnia: a CalArts.",
      keywords: ["CalArts", "Califórnia"],
      scene: (ctx, t, d) => {
        const p = easeOut(prog(t, d * 0.4, 0.45));
        code(ctx, W / 2, 620, 220, { alpha: 1 - 0.65 * p, glow: 0.2 });
        ctx.save(); ctx.globalAlpha = p;
        ctx.fillStyle = "#2A221C"; ctx.fillRect(250, 760, 580, 300);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { ctx.fillStyle = (r + c) % 3 ? "#F5C77A" : "#3A2F26"; ctx.fillRect(285 + c * 92, 790 + r * 85, 60, 50); }
        ctx.restore();
        kicker(ctx, "CalArts · Califórnia", W / 2, 400, { align: "center", alpha: p });
        illoTag(ctx, p);
      },
    },
    {
      reveal: true,
      text: "A113 era a sala de aula de animação de personagens.",
      say: "A um um três era a sala de aula de animação de personagens.",
      keywords: ["sala", "animação", "personagens"],
      scene: (ctx, t, d) => {
        door(ctx, W / 2, 790, ease(prog(t, 0.4, 1.0)), lerp(0.85, 1.0, ease(t / d)));
        const a = easeOut(prog(t, 0.8, 0.35));
        card(ctx, 220, 1100, 640, 90, { accent: true, alpha: a });
        kicker(ctx, "Animação de personagens", W / 2 + 6, 1145, { align: "center", color: C.white, size: 30, alpha: a });
        illoTag(ctx);
      },
    },
    {
      text: "Por ela passaram John Lasseter, Brad Bird, Andrew Stanton e Pete Docter, futuros diretores da Pixar.",
      keywords: ["Lasseter", "Bird", "Stanton", "Docter"],
      captionY: 1360,
      scene: (ctx, t, d) => {
        const cards = [["John Lasseter", "Toy Story"], ["Brad Bird", "Os Incríveis"], ["Andrew Stanton", "Procurando Nemo"], ["Pete Docter", "Divertida Mente"]];
        const step = (d - 1.0) / 4;
        cards.forEach(([n, f], i) => { const a = easeOut(prog(t, 0.1 + i * step * 0.8, 0.3)); nameCard(ctx, 460 + i * 160, n, f, a, (1 - a) * -60); });
        kicker(ctx, "ex-alunos da CalArts", 76, 380, { color: C.orange });
      },
    },
    {
      text: "Brad Bird usou o código pela primeira vez numa placa de carro, num episódio de TV dos anos 80.",
      keywords: ["primeira", "placa"],
      scene: (ctx, t, d) => {
        const a = easeOut(t / 0.35);
        plate(ctx, W / 2, 760, lerp(1.2, 1.4, ease(t / d)), a);
        kicker(ctx, "Brad Bird · TV, anos 80", W / 2, 400, { align: "center", alpha: a });
        illoTag(ctx);
      },
    },
    {
      text: "O número da sala virou uma homenagem. Em qual filme você já viu esse código?",
      keywords: ["homenagem", "filme"],
      bgImg: () => A.bgToy,
      scene: (ctx, t) => {
        code(ctx, W / 2, 760, 290 + 8 * t, { glow: 0.6 });
        kicker(ctx, "o número da sala de aula", W / 2, 960, { align: "center", color: C.soft, alpha: easeOut(t / 0.5) });
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgToy, 0, 0);
    kicker(ctx, "Pixar · Easter egg", 76, 380);
    imageCard(ctx, A.toy, 76, 430, 928, 700, { fy: 0.55 });
    code(ctx, W / 2, 960, 220, { glow: 0.8 });
    heading(ctx, "O código que a Pixar repete", 76, 1290, { size: 84, hl: ["código"] });
  },
};
