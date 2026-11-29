// Peças prontas de cena no padrão aprovado (Cinema Editorial).
// Use nos roteiros novos para manter tudo igual aos modelos 01–06.
import { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA,
  loadAsset, blurredCover, imageCard, card, kicker, heading } from "./engine.mjs";

// Carrega a capa da saga e um ambiente; devolve { capa, amb, bgCapa, bgAmb }
export async function artes(capa, ambiente) {
  const a = {};
  a.capa = await loadAsset(`full/capas/${capa}.webp`);
  a.amb = await loadAsset(`full/ambientes/${ambiente}.webp`);
  a.bgCapa = blurredCover(a.capa, { bright: 0.34 });
  a.bgAmb = blurredCover(a.amb, { bright: 0.4 });
  return a;
}

// Cena 1: rótulo + capa da saga + pergunta com barra laranja (sem legenda)
export function gancho(A, rotulo, pergunta, hl = [], extra) {
  return (ctx, t) => {
    kicker(ctx, rotulo, 76, 350);
    imageCard(ctx, A.capa, 76, 400, 928, 620, { zoom: 1.0 + 0.012 * t, fy: 0.5 });
    if (extra) extra(ctx, t);
    heading(ctx, pergunta, 76, 1200, { size: 76, hl });
  };
}

// Cartão de pessoa (nome + função)
export function pessoa(nome, funcao, desenho) {
  return (ctx, t) => {
    const p = easeOut(t / 0.45);
    if (desenho) desenho(ctx, t);
    ctx.save(); ctx.translate(lerp(-80, 0, p), 0);
    card(ctx, 76, 640, 760, 230, { accent: true, alpha: p });
    text(ctx, nome, 120, 718, { size: 56, font: "SegoeBold", align: "left", alpha: p, shadow: false });
    text(ctx, funcao, 120, 790, { size: 38, font: "SegoeSemi", color: C.orange, align: "left", alpha: p, shadow: false });
    ctx.restore();
  };
}

// Cartão de fato (rótulo pequeno + 1 ou 2 linhas + linha laranja)
export function fato(rotulo, l1, l2, laranja, { desenho, y = 560 } = {}) {
  return (ctx, t) => {
    const p = easeOut(t / 0.45);
    if (desenho) desenho(ctx, t);
    const h = laranja ? 340 : 280;
    card(ctx, 140, y, 800, h, { accent: true, alpha: p });
    kicker(ctx, rotulo, 190, y + 70, { alpha: p, color: C.gray, size: 26 });
    text(ctx, l1, 190, y + 155, { size: 50, font: "SegoeBold", align: "left", alpha: p, shadow: false });
    if (l2) text(ctx, l2, 190, y + 225, { size: 50, font: "SegoeBold", align: "left", alpha: p, shadow: false });
    if (laranja) text(ctx, laranja, 190, y + (l2 ? 295 : 225), { size: 36, font: "SegoeSemi", align: "left", color: C.orange, alpha: p, shadow: false });
  };
}

// Selo de revelação no topo (cartão com filete laranja)
export function selo(ctx, t, textoSelo) {
  const p = easeOut(t / 0.5);
  card(ctx, 160, 378, 760, 92, { accent: true, alpha: p });
  kicker(ctx, textoSelo, W / 2 + 6, 424, { align: "center", color: C.white, size: 30 });
}

// Número grande que conta (ex.: 0 → 17.000)
export function numero(de, ate, prefixo, legenda, { desenho, y = 520 } = {}) {
  return (ctx, t, d) => {
    const n = Math.round(lerp(de, ate, ease(prog(t, 0.2, d * 0.55))));
    if (desenho) desenho(ctx, t, d);
    text(ctx, prefixo + n.toLocaleString("pt-BR"), W / 2, y, { size: 130, font: "SegoeBold", color: C.orange });
    kicker(ctx, legenda, W / 2, y + 100, { align: "center", color: C.soft, size: 26 });
  };
}

// Fecho: capa da saga de novo + desenho opcional
export function fecho(A, desenho) {
  return (ctx, t) => {
    imageCard(ctx, A.capa, 76, 400, 928, 520, { alpha: easeOut(t / 0.4), zoom: 1.05 + 0.01 * t, fy: 0.5 });
    if (desenho) desenho(ctx, t);
  };
}

// Capa do post
export function capa(A, rotulo, titulo, hl = [], extra) {
  return (ctx) => {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.drawImage(A.bgCapa, 0, 0);
    kicker(ctx, rotulo, 76, 380);
    imageCard(ctx, A.capa, 76, 430, 928, 700, { fy: 0.5 });
    if (extra) extra(ctx);
    heading(ctx, titulo, 76, 1290, { size: 80, hl });
  };
}

// Ondas sonoras (barras)
export function ondas(ctx, x, y, w, h, t, { seed = 1, color = C.orange, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
  const n = 46, bw = w / n;
  for (let i = 0; i < n; i++) {
    const v = Math.abs(Math.sin(i * 0.7 * seed + t * 6 * seed) * Math.sin(i * 0.23 + seed + t * 2));
    const bh = Math.max(6, v * h);
    roundRect(ctx, x + i * bw + 2, y - bh / 2, bw - 4, bh, 3); ctx.fill();
  }
  ctx.restore();
}

export { W, H, C, ease, easeOut, lerp, prog, roundRect, text, illoTag, hexA, card, kicker, heading, imageCard };
