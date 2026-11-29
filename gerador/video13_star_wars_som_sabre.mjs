// Vídeo 13 — De onde veio o zumbido do sabre de luz?
import { ctaSegment, CTA_MERGE } from "./engine.mjs";
import { artes, gancho, pessoa, fato, selo, fecho, capa, W, C, ease, easeOut, prog, lerp, roundRect, text, illoTag, ondas } from "./pecas.mjs";
const A = {};
function projetor(ctx, x, y, s, t, alpha = 1) { // projetor de cinema antigo (ilustração)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  for (const [rx, ry] of [[-90, -150], [110, -150]]) {
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(t * 3);
    ctx.fillStyle = "#3A414B"; ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#14191E"; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(Math.cos(k * 1.256) * 50, Math.sin(k * 1.256) * 50, 18, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  ctx.fillStyle = "#4A525C"; roundRect(ctx, -170, -40, 340, 170, 20); ctx.fill();
  ctx.fillStyle = "#2A2F36"; roundRect(ctx, 150, 10, 80, 70, 10); ctx.fill();
  ctx.restore();
}
function tv(ctx, x, y, s, t, alpha = 1) { // TV de tubo com chiado (ilustração)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  ctx.fillStyle = "#5C4326"; roundRect(ctx, -200, -150, 400, 300, 26); ctx.fill();
  ctx.fillStyle = "#14191E"; roundRect(ctx, -165, -120, 270, 240, 30); ctx.fill();
  for (let i = 0; i < 140; i++) { const v = (Math.sin(i * 91.7 + t * 40) + 1) / 2; ctx.fillStyle = `rgba(243,236,226,${v * 0.7})`; ctx.fillRect(-160 + ((i * 37) % 260), -115 + ((i * 53) % 230), 6, 4); }
  ctx.fillStyle = "#C9A26B"; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.arc(150, -60 + k * 80, 18, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
export default {
  id: "video13_star_wars_som_sabre", file: "CineK_13_Star_Wars_som_do_sabre.mp4", tint: C.orange,
  merge: [CTA_MERGE], captionFont: "SegoeBold", captionSize: 62, captionY: 1330,
  music: [98, 146.83, 196, 233.08, 293.66],
  async prepare() { Object.assign(A, await artes("star-wars", "espaco-janela")); },
  bgImg: () => A.bgAmb,
  segments: [
    { text: "De onde veio o zumbido do sabre de luz?", keywords: ["zumbido", "sabre"], hideCaptions: true, bgImg: () => A.bgCapa,
      scene: gancho(A, "Star Wars · Bastidores", "De onde veio o zumbido do sabre de luz?", ["zumbido"], (ctx, t) => ondas(ctx, 140, 930, 800, 110, t, { color: "#7DB4FF" })) },
    { text: "O som foi criado para Uma Nova Esperança, de 1977, pelo designer de som Ben Burtt.", keywords: ["Ben", "Burtt"],
      scene: pessoa("Ben Burtt", "designer de som de Star Wars", (ctx, t) => ondas(ctx, 140, 1040, 800, 90, t, { alpha: 0.35, color: "#7DB4FF" })) },
    { text: "A primeira parte veio de um projetor de cinema antigo: o motor fazia um zumbido constante.", keywords: ["projetor", "motor"],
      scene: (ctx, t) => { selo(ctx, t, "Parte 1: o projetor"); projetor(ctx, W / 2, 860, 1.2, t, easeOut(t / 0.4)); ondas(ctx, 140, 1110, 800, 60, t, { alpha: 0.7 }); illoTag(ctx); } },
    { reveal: true, text: "A segunda foi um acidente: um microfone passou perto de uma televisão e captou o chiado do aparelho.", keywords: ["acidente", "televisão"],
      scene: (ctx, t) => { selo(ctx, t, "Parte 2: o chiado da TV"); tv(ctx, W / 2, 800, 1.3, t, easeOut(t / 0.4)); ondas(ctx, 140, 1110, 800, 60, t, { seed: 1.7, color: "#E8B04A" }); illoTag(ctx, 1, "ILUSTRAÇÃO · NÃO É FRAME DO FILME"); } },
    { text: "Juntando os dois, nasceu o som que todo fã reconhece.", keywords: ["juntando"],
      scene: (ctx, t, d) => {
        const m = ease(prog(t, 0.3, d * 0.6));
        ondas(ctx, 140, lerp(640, 800, m), 800, 90, t, { alpha: lerp(1, 0.6, m) });
        ondas(ctx, 140, lerp(960, 800, m), 800, 90, t, { seed: 1.7, color: "#E8B04A", alpha: lerp(1, 0.6, m) });
        ondas(ctx, 140, 800, 800, 140, t, { seed: 1.3, color: "#7DB4FF", alpha: m });
        illoTag(ctx);
      } },
    { text: "Segundo o próprio Burtt, metade do som do sabre é aquele projetor.", keywords: ["metade", "projetor"],
      scene: fecho(A, (ctx, t) => text(ctx, "metade do som: o projetor", W / 2, 1000, { size: 44, font: "SegoeBold", color: C.orange, alpha: easeOut(prog(t, 0.4, 0.4)) })) },
    ctaSegment(),
  ],
  cover(ctx) { capa(A, "Star Wars · Bastidores", "O som do sabre veio de onde?", ["sabre"], (ctx) => ondas(ctx, 140, 1030, 800, 130, 1.1, { color: "#7DB4FF" }))(ctx); },
};
