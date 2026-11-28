// Vídeo 03 — De onde veio o código verde de Matrix?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {};
const GREEN = "#4DFF8F";
const KANA = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789".split("");

// chuva de caracteres (ilustração do efeito, não frame do filme)
function rain(ctx, t, { alpha = 1, cols = 16, top = 0, bottom = H, size = 44, seed = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${size}px YuGoth`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const cw = W / cols;
  for (let c = 0; c < cols; c++) {
    const sp = 260 + ((c * 97 * seed) % 180);
    const off = (c * 331 * seed) % (bottom - top);
    const headY = top + ((t * sp + off) % (bottom - top + 400)) - 200;
    for (let k = 0; k < 14; k++) {
      const y = headY - k * size * 1.05;
      if (y < top - size || y > bottom) continue;
      const ch = KANA[(c * 7 + k * 13 + Math.floor(t * 8 + c)) % KANA.length];
      ctx.fillStyle = k === 0 ? "#E8FFF0" : hexA(GREEN, Math.max(0, 0.9 - k * 0.065));
      if (k === 0) { ctx.shadowColor = GREEN; ctx.shadowBlur = 18; } else ctx.shadowBlur = 0;
      ctx.save(); ctx.translate(cw * (c + 0.5), y);
      if ((c + k) % 3 === 0) ctx.scale(-1, 1); // alguns caracteres espelhados, como no efeito
      ctx.fillText(ch, 0, 0); ctx.restore();
    }
  }
  ctx.restore();
}

// livro de receitas aberto (ilustração)
const LINES = ["にぎり寿司", "ご飯　二合", "米酢　大さじ三", "砂糖　小さじ二", "塩　少々", "まぐろ　サーモン"];
function cookbook(ctx, cx, cy, s, t, lift = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.ellipse(0, 300, 470, 40, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#5A3A22"; roundRect(ctx, -460, -290, 920, 590, 18); ctx.fill();
  const pg = ctx.createLinearGradient(-440, 0, 440, 0);
  pg.addColorStop(0, "#E9DFCC"); pg.addColorStop(0.48, "#F6EFE2"); pg.addColorStop(0.5, "#CFC3AE"); pg.addColorStop(0.52, "#F6EFE2"); pg.addColorStop(1, "#E9DFCC");
  ctx.fillStyle = pg; roundRect(ctx, -440, -270, 880, 550, 10); ctx.fill();
  // página esquerda: sushi desenhado
  ctx.save(); ctx.translate(-220, 20);
  for (let i = 0; i < 3; i++) {
    const x = -110 + i * 110;
    ctx.fillStyle = "#FBFAF5"; roundRect(ctx, x - 44, -10, 88, 56, 24); ctx.fill();
    ctx.fillStyle = i === 1 ? "#C8102E" : "#FF8A50"; roundRect(ctx, x - 50, -34, 100, 38, 18); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 4;
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x - 30 + j * 22, -30); ctx.lineTo(x - 18 + j * 22, 0); ctx.stroke(); }
  }
  ctx.restore();
  ctx.font = "44px YuGoth"; ctx.fillStyle = "#3A2A1C"; ctx.textAlign = "center"; ctx.fillText("寿司", -220, -170);
  // página direita: linhas da receita (sobem e viram código quando lift > 0)
  ctx.textAlign = "left"; ctx.font = "36px YuGoth";
  LINES.forEach((ln, i) => {
    const y = -180 + i * 72;
    const a = 1 - lift;
    ctx.fillStyle = `rgba(58,42,28,${a})`; ctx.fillText(ln, 40, y);
    if (lift > 0) {
      ctx.save(); ctx.fillStyle = hexA(GREEN, lift); ctx.shadowColor = GREEN; ctx.shadowBlur = 16 * lift;
      ctx.fillText(ln, 40 + Math.sin(i + t) * 20 * lift, y - lift * 430);
      ctx.restore();
    }
  });
  ctx.restore();
}

const reset = (ctx) => ctx.setTransform(1, 0, 0, 1, 0, 0);

export default {
  id: "video03_matrix_codigo",
  file: "CineK_03_Matrix_codigo.mp4",
  tint: C.orange,
  merge: [CTA_MERGE],
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [87.31, 130.81, 174.61, 207.65, 261.63],
  async prepare() {
    A.matrix = await loadAsset("full/capas/matrix.webp");
    A.cidade = await loadAsset("full/ambientes/cidade-noturna.webp");
    A.bgMatrix = blurredCover(A.matrix, { bright: 0.32 });
    A.bgCidade = blurredCover(A.cidade, { bright: 0.38 });
  },
  bgImg: () => A.bgMatrix,
  segments: [
    {
      text: "De onde veio o código verde de Matrix?",
      keywords: ["código", "Matrix"], hideCaptions: true,
      scene: (ctx, t) => {
        kicker(ctx, "Matrix · Bastidores", 76, 350);
        imageCard(ctx, A.matrix, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.5 });
        ctx.save(); roundRect(ctx, 76, 400, 928, 620, 28); ctx.clip(); rain(ctx, t, { alpha: 0.55, top: 400, bottom: 1020, size: 36, cols: 18 }); ctx.restore();
        heading(ctx, "De onde veio o código verde de Matrix?", 76, 1200, { size: 76, hl: ["código", "verde"] });
      },
    },
    {
      text: "Ele cai pelas telas desde a abertura do filme, em 1999.",
      keywords: ["abertura", "1999"],
      scene: (ctx, t) => {
        rain(ctx, t + 3, { alpha: easeOut(t / 0.4), top: 460, bottom: 1180 });
        kicker(ctx, "Matrix · 1999", W / 2, 400, { align: "center", color: C.white });
        illoTag(ctx, 1, "ILUSTRAÇÃO DO EFEITO");
      },
    },
    {
      text: "Quem criou esse visual foi Simon Whiteley, designer de produção do filme.",
      keywords: ["Simon", "Whiteley"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        rain(ctx, t + 6, { alpha: 0.22, top: 300, bottom: 1250 });
        ctx.save(); ctx.translate(lerp(-80, 0, p), 0);
        card(ctx, 76, 640, 700, 230, { accent: true, alpha: p });
        text(ctx, "Simon Whiteley", 120, 718, { size: 56, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "designer de produção", 120, 790, { size: 38, font: "SegoeSemi", color: C.orange, align: "left", alpha: p, shadow: false });
        ctx.restore();
      },
    },
    {
      text: "Em 2017, numa entrevista ao site CNET, ele contou de onde tirou os símbolos.",
      keywords: ["2017", "símbolos"],
      bgImg: () => A.bgCidade,
      scene: (ctx, t) => {
        const p = easeOut(t / 0.4);
        card(ctx, 140, 560, 800, 360, { alpha: p });
        kicker(ctx, "Entrevista · CNET · 2017", 190, 630, { alpha: p, color: C.gray, size: 26 });
        // "símbolos" borrados, ainda sem revelar
        ctx.save(); ctx.globalAlpha = p; ctx.filter = "blur(6px)"; ctx.font = "64px YuGoth"; ctx.fillStyle = C.white; ctx.textAlign = "left";
        ctx.fillText("にぎり寿司", 190, 740); ctx.fillText("米酢　大さじ", 190, 830); ctx.filter = "none"; ctx.restore();
        text(ctx, "?", 880, 790, { size: 110, font: "SegoeBold", color: C.orange, alpha: p });
      },
    },
    {
      reveal: true,
      text: "Dos livros de receitas japonesas da esposa dele.",
      keywords: ["receitas", "japonesas"],
      bgImg: () => A.bgCidade,
      scene: (ctx, t) => {
        const p = easeOut(t / 0.5);
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "Livro de receitas de sushi", W / 2 + 6, 424, { align: "center", color: C.white, size: 30 });
        cookbook(ctx, W / 2, 800, lerp(0.88, 0.98, ease(t / 3)), t);
        illoTag(ctx);
      },
    },
    {
      text: "Ele usou os caracteres das receitas de sushi, e eles viraram o código que cai na tela.",
      keywords: ["sushi", "código"],
      scene: (ctx, t, d) => {
        const l = ease(prog(t, 0.3, d * 0.55));
        cookbook(ctx, W / 2, 900, 0.98, t, l);
        rain(ctx, t, { alpha: ease(prog(t, d * 0.6, 0.8)) * 0.8, top: 300, bottom: 700 });
        illoTag(ctx);
      },
    },
    {
      text: "Nas palavras dele: sem aquele código, não existe Matrix.",
      keywords: ["código", "Matrix"],
      scene: (ctx, t) => {
        rain(ctx, t + 9, { alpha: 0.35, top: 280, bottom: 1250 });
        const p = easeOut(t / 0.45);
        card(ctx, 76, 620, 928, 300, { accent: true, alpha: p });
        text(ctx, "“Sem aquele código,", 130, 720, { size: 58, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "não existe Matrix.”", 130, 800, { size: 58, font: "SegoeBold", align: "left", color: C.orange, alpha: p, shadow: false });
        text(ctx, "Simon Whiteley, à CNET (tradução livre)", 130, 872, { size: 28, font: "Segoe", align: "left", color: C.gray, alpha: p, shadow: false });
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgMatrix, 0, 0);
    kicker(ctx, "Matrix · Bastidores", 76, 380);
    imageCard(ctx, A.matrix, 76, 430, 928, 700);
    ctx.save(); roundRect(ctx, 76, 430, 928, 700, 28); ctx.clip(); rain(ctx, 2.3, { alpha: 0.5, top: 430, bottom: 1130, size: 36, cols: 18 }); ctx.restore();
    heading(ctx, "A origem do código verde", 76, 1290, { size: 84, hl: ["código", "verde"] });
  },
};
