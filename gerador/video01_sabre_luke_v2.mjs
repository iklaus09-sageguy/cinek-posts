// Vídeo 01 (v2, identidade Cinema Editorial) — Que objeto virou o sabre de luz do Luke?
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading, ctaSegment, CTA_MERGE } from "./engine.mjs";

const A = {}; // artes da marca

// Desenho próprio (ilustração) do cabo / flash. Em pé, topo em y=0. Metal em tom quente.
function hilt(ctx, { grips = 1, bubbles = 1, reflector = 0, blade = 0, glow = 0, s = 1, dark = 0 } = {}) {
  ctx.save(); ctx.scale(s, s);
  const L = 560, R = 62;
  if (blade > 0) {
    const bl = 820 * blade;
    ctx.save(); ctx.shadowColor = C.blue; ctx.shadowBlur = 70;
    const g = ctx.createLinearGradient(-30, 0, 30, 0);
    g.addColorStop(0, hexA(C.blue, 0)); g.addColorStop(0.3, hexA(C.blue, 0.9)); g.addColorStop(0.5, "#EAF2FF");
    g.addColorStop(0.7, hexA(C.blue, 0.9)); g.addColorStop(1, hexA(C.blue, 0));
    ctx.fillStyle = g; roundRect(ctx, -30, -bl, 60, bl + 10, 30); ctx.fill(); ctx.restore();
  }
  const metal = ctx.createLinearGradient(-R, 0, R, 0);
  metal.addColorStop(0, "#4A423B"); metal.addColorStop(0.25, "#F3ECE2"); metal.addColorStop(0.45, "#A3988C");
  metal.addColorStop(0.75, "#D9CFC2"); metal.addColorStop(1, "#3D3631");
  ctx.fillStyle = metal; roundRect(ctx, -R, 0, R * 2, L, 14); ctx.fill();
  roundRect(ctx, -R - 8, -20, R * 2 + 16, 46, 10); ctx.fill();
  const cy = 120;
  ctx.fillStyle = "#211D1A"; roundRect(ctx, -R - 14, cy, R * 2 + 28, 120, 12); ctx.fill();
  const cm = ctx.createLinearGradient(-R, 0, R, 0); cm.addColorStop(0, "#3A332E"); cm.addColorStop(0.4, "#C4B8AA"); cm.addColorStop(1, "#3A332E");
  ctx.fillStyle = cm; roundRect(ctx, -R - 10, cy + 6, R * 2 + 20, 108, 10); ctx.fill();
  ctx.fillStyle = "#15120F"; roundRect(ctx, R + 6, cy + 20, 34, 80, 8); ctx.fill();
  ctx.fillStyle = "#C8102E"; ctx.beginPath(); ctx.arc(-R + 26, cy + 60, 16, 0, Math.PI * 2); ctx.fill();
  if (bubbles > 0) {
    ctx.save(); ctx.globalAlpha *= bubbles;
    ctx.fillStyle = "#0E0C0A"; roundRect(ctx, -14, cy + 14, 52, 92, 8); ctx.fill();
    for (let i = 0; i < 6; i++) {
      const bg = ctx.createRadialGradient(12, cy + 24 + i * 14, 1, 12, cy + 24 + i * 14, 8);
      bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(1, "#7A6A5A");
      ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(12, cy + 26 + i * 13.5, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  if (grips > 0) {
    ctx.save(); ctx.globalAlpha *= grips;
    for (let i = 0; i < 7; i++) {
      const y = 300 + i * 34;
      ctx.fillStyle = "#100E0C"; roundRect(ctx, -R - 6, y, R * 2 + 12, 20, 6); ctx.fill();
      ctx.fillStyle = "rgba(243,236,226,0.12)"; ctx.fillRect(-R, y + 3, R * 2, 3);
    }
    ctx.restore();
  }
  ctx.fillStyle = "#211D1A"; roundRect(ctx, -R - 4, L - 30, R * 2 + 8, 40, 8); ctx.fill();
  ctx.strokeStyle = "#C4B8AA"; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, L + 30, 24, Math.PI * 0.05, Math.PI * 0.95, true); ctx.stroke();
  if (reflector > 0) {
    ctx.save(); ctx.globalAlpha *= reflector;
    const rg = ctx.createLinearGradient(-200, 0, 200, 0);
    rg.addColorStop(0, "#6A5F55"); rg.addColorStop(0.5, "#F6F0E8"); rg.addColorStop(1, "#6A5F55");
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(-210, -190); ctx.quadraticCurveTo(0, -250, 210, -190); ctx.lineTo(40, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#E6DDD2"; ctx.beginPath(); ctx.ellipse(0, -196, 212, 46, 0, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = "#FFD9A8"; ctx.shadowBlur = 50 * glow + 8;
    ctx.fillStyle = `rgba(255,240,215,${0.55 + 0.45 * glow})`; ctx.beginPath(); ctx.arc(0, -150, 34, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (dark > 0) { // silhueta (pista sem revelar)
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = `rgba(7,11,15,${dark})`; ctx.fillRect(-400, -400, 800, 1100);
  }
  ctx.restore();
}

function box(ctx, open) {
  ctx.save();
  ctx.fillStyle = "#7A5C3C"; ctx.fillRect(-260, -60, 520, 300);
  ctx.fillStyle = "#5E4630"; ctx.fillRect(-260, -60, 520, 40);
  ctx.save(); ctx.translate(-260, -60); ctx.rotate(-0.9 * open); ctx.fillStyle = "#8C6C48"; ctx.fillRect(0, -10, 260, 26); ctx.restore();
  ctx.save(); ctx.translate(260, -60); ctx.rotate(0.9 * open); ctx.fillStyle = "#8C6C48"; ctx.fillRect(-260, -10, 260, 26); ctx.restore();
  ctx.restore();
}

const reset = (ctx) => ctx.setTransform(1, 0, 0, 1, 0, 0);

export default {
  id: "video01_sabre_luke_v2",
  file: "CineK_01_sabre_do_Luke_v2.mp4",
  tint: C.orange,
  merge: [CTA_MERGE],
  captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [98, 146.83, 196, 233.08, 293.66],
  async prepare() {
    A.sw = await loadAsset("full/capas/star-wars.webp");
    A.corredor = await loadAsset("full/ambientes/espaco-janela.webp");
    A.refletor = await loadAsset("full/apoio/refletor-duelo.webp");
    A.pelicula = await loadAsset("full/apoio/pelicula-cabecalho.webp");
    A.bgCorredor = blurredCover(A.corredor);
    A.bgSW = blurredCover(A.sw, { bright: 0.35 });
    A.bgRefletor = blurredCover(A.refletor, { bright: 0.55 });
  },
  bgImg: () => A.bgCorredor,
  segments: [
    {
      text: "Que objeto virou o sabre de luz do Luke?",
      keywords: ["objeto", "sabre"],
      hideCaptions: true,
      bgImg: () => A.bgSW,
      scene: (ctx, t) => {
        kicker(ctx, "Star Wars · Bastidores", 76, 350);
        imageCard(ctx, A.sw, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.35 });
        ctx.save(); ctx.translate(380, 880); ctx.rotate(Math.PI / 2 + 0.32);
        hilt(ctx, { blade: lerp(0.6, 0.9, easeOut(t / 0.5)), s: 0.5 }); ctx.restore();
        heading(ctx, "Que objeto virou o sabre do Luke?", 76, 1200, { size: 78, hl: ["objeto"] });
      },
    },
    {
      text: "Em Uma Nova Esperança, o cabo precisava parecer velho e usado.",
      keywords: ["velho", "usado"],
      scene: (ctx, t) => {
        const p = ease(t / 0.8);
        kicker(ctx, "Uma Nova Esperança · 1977", W / 2, 360, { align: "center" });
        ctx.translate(lerp(380, W / 2, p), lerp(880, 560, p)); ctx.rotate(lerp(Math.PI / 2 + 0.32, 0, p));
        hilt(ctx, { blade: lerp(0.9, 0, ease(t / 0.5)), s: lerp(0.5, 0.95, p) + 0.008 * t });
        reset(ctx); illoTag(ctx);
      },
    },
    {
      text: "Quem resolveu foi Roger Christian, da equipe de cenário.",
      keywords: ["Roger", "Christian"],
      scene: (ctx, t) => {
        const p = easeOut(t / 0.45);
        ctx.save(); ctx.translate(800, 520); hilt(ctx, { s: 0.78 }); ctx.restore();
        ctx.save(); ctx.translate(lerp(-80, 0, p), 0);
        card(ctx, 76, 700, 560, 230, { accent: true, alpha: p });
        text(ctx, "Roger Christian", 120, 778, { size: 52, font: "SegoeBold", align: "left", alpha: p, shadow: false });
        text(ctx, "decorador de set", 120, 846, { size: 38, font: "SegoeSemi", color: C.orange, align: "left", alpha: p, shadow: false });
        ctx.restore();
        illoTag(ctx);
      },
    },
    {
      text: "Numa loja de câmeras em Londres, ele achou a peça dentro de uma caixa.",
      keywords: ["câmeras", "Londres", "caixa"],
      scene: (ctx, t) => {
        kicker(ctx, "Londres · loja de câmeras", W / 2, 360, { align: "center" });
        ctx.translate(W / 2, 800);
        const o = ease(prog(t, 0.5, 0.7));
        ctx.save(); ctx.translate(0, lerp(120, -260, o));
        hilt(ctx, { reflector: 1, grips: 0, bubbles: 0, s: 0.55, dark: 0.92 }); ctx.restore();
        box(ctx, o);
        text(ctx, "?", 0, -560 + Math.sin(t * 3) * 6, { size: 120, color: C.orange, alpha: o, font: "SegoeBold" });
        reset(ctx); illoTag(ctx);
      },
    },
    {
      reveal: true,
      text: "Era parte de um flash de câmera antiga, da marca Graflex.",
      keywords: ["flash", "Graflex"],
      bgImg: () => A.bgRefletor,
      scene: (ctx, t) => {
        const p = easeOut(t / 0.5);
        const flash = Math.exp(-Math.pow((t - 0.7) / 0.14, 2));
        card(ctx, 190, 378, 700, 92, { accent: true, alpha: p });
        kicker(ctx, "Flash fotográfico Graflex", W / 2 + 6, 424, { align: "center", color: C.white, size: 32 });
        ctx.translate(W / 2, 740); hilt(ctx, { reflector: 1, glow: flash, grips: 0, bubbles: 0, s: lerp(0.62, 0.82, p) + 0.008 * t });
        reset(ctx);
        if (flash > 0.02) { ctx.fillStyle = `rgba(255,244,228,${0.35 * flash})`; ctx.fillRect(0, 0, W, H); }
        illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME");
      },
    },
    {
      text: "Para virar sabre, ganhou tiras das armas dos stormtroopers e uma tirinha de calculadora quebrada.",
      keywords: ["stormtroopers", "calculadora"],
      scene: (ctx, t, d) => {
        const r = ease(t / 0.6);
        const g = ease(prog(t, d * 0.15, 0.5));
        const b = ease(prog(t, d * 0.58, 0.5));
        ctx.save(); ctx.translate(330, 470); hilt(ctx, { reflector: 1 - r, grips: g, bubbles: b, s: 0.9 }); ctx.restore();
        ctx.save(); ctx.strokeStyle = C.orange; ctx.lineWidth = 4;
        ctx.globalAlpha = b; ctx.beginPath(); ctx.moveTo(375, 640); ctx.lineTo(480, 640); ctx.stroke();
        ctx.globalAlpha = g; ctx.beginPath(); ctx.moveTo(400, 830); ctx.lineTo(480, 830); ctx.stroke();
        ctx.restore();
        card(ctx, 480, 585, 470, 110, { accent: true, alpha: b });
        text(ctx, "tirinha de calculadora", 515, 640, { size: 34, font: "SegoeBold", align: "left", alpha: b, shadow: false });
        card(ctx, 480, 775, 470, 110, { accent: true, alpha: g });
        text(ctx, "tiras das armas dos", 515, 812, { size: 32, font: "SegoeBold", align: "left", alpha: g, shadow: false });
        text(ctx, "stormtroopers", 515, 852, { size: 32, font: "SegoeBold", align: "left", alpha: g, color: C.orange, shadow: false });
        illoTag(ctx);
      },
    },
    {
      text: "Ele fez cinco ou seis assim. Dois foram para as filmagens na Tunísia.",
      keywords: ["cinco", "seis", "Tunísia"],
      scene: (ctx, t, d) => {
        for (let i = 0; i < 6; i++) {
          const a = easeOut(prog(t, 0.1 + i * 0.12, 0.3));
          const go = i >= 4 ? ease(prog(t, d * 0.55, 0.6)) : 0;
          ctx.save(); ctx.globalAlpha = a * (i === 5 ? 0.55 : 1);
          ctx.translate(160 + i * 152, 520 + (1 - a) * 60 + go * 110);
          hilt(ctx, { s: 0.6 }); ctx.restore();
        }
        kicker(ctx, "5 ou 6 cabos", W / 2, 400, { align: "center" });
        const tA = ease(prog(t, d * 0.55, 0.4));
        card(ctx, 640, 1110, 300, 84, { accent: true, alpha: tA });
        text(ctx, "2 → Tunísia", 800, 1152, { size: 36, font: "SegoeBold", alpha: tA, shadow: false });
        illoTag(ctx);
      },
    },
    {
      text: "Pelas contas dele, o sabre saiu por cerca de doze libras.",
      keywords: ["doze", "libras"],
      scene: (ctx, t, d) => {
        const p = easeOut(t / 0.45);
        imageCard(ctx, A.pelicula, 76, 340, 928, 300, { alpha: 0.9 * p, zoom: 1.05 + 0.01 * t });
        text(ctx, "≈ £12", W / 2, 470, { size: 140, font: "SegoeBold", color: C.orange, alpha: p });
        kicker(ctx, "segundo Roger Christian", W / 2, 590, { align: "center", color: C.soft, size: 26, alpha: p });
        ctx.translate(W / 2, 830);
        hilt(ctx, { blade: 0.38 * ease(prog(t, d - 1.8, 0.4)), s: 0.6 + 0.008 * t });
        reset(ctx); illoTag(ctx);
      },
    },
    ctaSegment(),
  ],
  cover(ctx) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(A.bgSW, 0, 0);
    kicker(ctx, "Star Wars · Bastidores", 76, 380);
    imageCard(ctx, A.sw, 76, 430, 928, 700, { fy: 0.35 });
    ctx.save(); ctx.translate(420, 1010); ctx.rotate(Math.PI / 2 + 0.32); hilt(ctx, { blade: 0.8, s: 0.55 }); ctx.restore();
    heading(ctx, "De onde veio o sabre do Luke?", 76, 1290, { size: 84, hl: ["sabre"] });
  },
};
