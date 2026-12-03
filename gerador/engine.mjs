// Motor de montagem dos vídeos CineK (narração + legendas + visuais + trilha).
// Uso: node engine.mjs <arquivo-do-video.mjs>
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import ffmpegStatic from "ffmpeg-static";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

export const W = 1080, H = 1920, FPS = 30;
// Identidade "Cinema Editorial" (C:\CineK\Galeria_CineK_Cinema_Editorial.html)
export const C = {
  bg: "#070B0F", bg2: "#14191E", line: "#30383E", blue: "#2F6BFF", blueSoft: "#7DB4FF",
  orange: "#FF6B0A", white: "#F3ECE2", gray: "#92989D", soft: "#BEC0C2", dim: "#3A4458",
};
const HERE = path.dirname(fileURLToPath(import.meta.url));
// Artes da marca: gerador/marca (repositório) ou ../_marca (pasta antiga no PC)
const MARCA = fs.existsSync(path.join(HERE, "marca")) ? path.join(HERE, "marca") : path.resolve(HERE, "..", "_marca");
// ffmpeg: o do pacote ffmpeg-static ou, se faltar, o do sistema
const ffmpegPath = ffmpegStatic && fs.existsSync(ffmpegStatic) ? ffmpegStatic : "ffmpeg";
let LOGO = null, WORD = null;
export async function loadAsset(rel) { return loadImage(fs.readFileSync(path.join(MARCA, rel))); }

// Fontes livres (Noto, licença OFL) em gerador/fontes, usadas em qualquer computador ou na nuvem.
// Os nomes internos (SegoeBlack etc.) ficaram iguais para não mexer nos roteiros.
const FT = path.join(HERE, "fontes");
if (fs.existsSync(path.join(FT, "NotoSans-Black.ttf"))) {
  GlobalFonts.registerFromPath(path.join(FT, "NotoSans-Black.ttf"), "SegoeBlack");
  GlobalFonts.registerFromPath(path.join(FT, "NotoSans-Bold.ttf"), "SegoeBold");
  GlobalFonts.registerFromPath(path.join(FT, "NotoSans-SemiBold.ttf"), "SegoeSemi");
  GlobalFonts.registerFromPath(path.join(FT, "NotoSans-Regular.ttf"), "Segoe");
  GlobalFonts.registerFromPath(path.join(FT, "NotoSansJP-Bold.otf"), "YuGoth"); // caracteres japoneses
} else {
  const F = "C:/Windows/Fonts/";
  GlobalFonts.registerFromPath(F + "seguibl.ttf", "SegoeBlack");
  GlobalFonts.registerFromPath(F + "segoeuib.ttf", "SegoeBold");
  GlobalFonts.registerFromPath(F + "seguisb.ttf", "SegoeSemi");
  GlobalFonts.registerFromPath(F + "segoeui.ttf", "Segoe");
  GlobalFonts.registerFromPath(F + "YuGothB.ttc", "YuGoth");
}

// ---------- utilidades de desenho ----------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, start, dur) => clamp((t - start) / dur);

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export function text(ctx, str, x, y, { size = 60, font = "SegoeBlack", color = C.white, align = "center", alpha = 1, shadow = true } = {}) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  if (shadow) { ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4; }
  ctx.fillStyle = color; ctx.fillText(str, x, y);
  ctx.restore();
}

// Texto com quebra de linha; palavras em `hl` ficam laranja.
export function wrapLines(ctx, str, maxW) {
  const words = str.split(/\s+/); const lines = []; let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}

export function title(ctx, str, y, { size = 76, alpha = 1, hl = [], maxW = 880, color = C.white } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${size}px SegoeBlack`; ctx.textBaseline = "middle";
  const lines = wrapLines(ctx, str, maxW); const lh = size * 1.12;
  lines.forEach((ln, i) => {
    const yy = y + (i - (lines.length - 1) / 2) * lh;
    drawRich(ctx, ln, W / 2, yy, size, hl, color);
  });
  ctx.restore();
}

function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, ""); }

function drawRich(ctx, line, cx, y, size, hl, base, align = "center", font = "SegoeBlack") {
  const words = line.split(" ");
  ctx.font = `${size}px ${font}`;
  const sp = ctx.measureText(" ").width;
  const widths = words.map((w) => ctx.measureText(w).width);
  const total = widths.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let x = align === "left" ? cx : cx - total / 2;
  const hs = hl.map(norm);
  words.forEach((w, i) => {
    ctx.save();
    ctx.textAlign = "left";
    ctx.lineJoin = "round"; ctx.lineWidth = size * 0.16; ctx.strokeStyle = "rgba(5,8,14,0.92)";
    ctx.strokeText(w, x, y);
    ctx.fillStyle = hs.includes(norm(w)) ? C.orange : base;
    ctx.fillText(w, x, y);
    ctx.restore();
    x += widths[i] + sp;
  });
}

// Fundo grafite com luz quente. `bgImg` (opcional) = arte da marca já desfocada e escurecida.
export function background(ctx, t, tint = C.orange, bgImg = null) {
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (bgImg) {
    const z = 1.04 + 0.006 * t;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z);
    ctx.drawImage(bgImg, -W / 2, -H / 2, W, H); ctx.restore();
  }
  const gx = W / 2 + Math.sin(t * 0.3) * 140, gy = 760 + Math.cos(t * 0.23) * 70;
  const rg = ctx.createRadialGradient(gx, gy, 0, gx, gy, 780);
  rg.addColorStop(0, hexA(tint, 0.16)); rg.addColorStop(1, hexA(tint, 0));
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  // vinheta: topo e base mais escuros (ajuda a ler logo e legenda)
  const v = ctx.createLinearGradient(0, 0, 0, H);
  v.addColorStop(0, "rgba(7,11,15,0.85)"); v.addColorStop(0.2, "rgba(7,11,15,0.1)");
  v.addColorStop(0.62, "rgba(7,11,15,0.2)"); v.addColorStop(1, "rgba(7,11,15,0.95)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// Arte em tela cheia, desfocada e escurecida (feita uma vez, reaproveitada em todos os quadros)
export function blurredCover(img, { blur = 22, bright = 0.42 } = {}) {
  const cv = createCanvas(W, H); const c = cv.getContext("2d");
  const s = Math.max(W / img.width, H / img.height) * 1.08;
  c.filter = `blur(${blur}px) brightness(${bright}) saturate(1.1)`;
  c.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
  return cv;
}

// Cartão com imagem (cantos arredondados, como nas capas do app)
export function imageCard(ctx, img, x, y, w, h, { r = 28, zoom = 1, alpha = 1, fx = 0.5, fy = 0.5 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, r); ctx.clip();
  const s = Math.max(w / img.width, h / img.height) * zoom;
  const iw = img.width * s, ih = img.height * s;
  ctx.drawImage(img, x + (w - iw) * fx, y + (h - ih) * fy, iw, ih);
  const g = ctx.createLinearGradient(0, y + h * 0.55, 0, y + h);
  g.addColorStop(0, "rgba(7,11,15,0)"); g.addColorStop(1, "rgba(7,11,15,0.75)");
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= alpha; roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = "rgba(243,236,226,0.14)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}

// Cartão escuro com borda fina (estilo dos botões e caixas do app)
export function card(ctx, x, y, w, h, { r = 22, alpha = 1, accent = false } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, r); ctx.fillStyle = "rgba(20,25,30,0.92)"; ctx.fill();
  ctx.strokeStyle = C.line; ctx.lineWidth = 2.5; ctx.stroke();
  if (accent) { ctx.fillStyle = C.orange; roundRect(ctx, x, y + 14, 7, h - 28, 3.5); ctx.fill(); }
  ctx.restore();
}

// Rótulo laranja em caixa alta e espaçado ("CINEK · BIBLIOTECA VISUAL")
export function kicker(ctx, str, x, y, { align = "left", alpha = 1, size = 28, color = C.orange } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${size}px SegoeBold`; ctx.textBaseline = "middle";
  const chars = str.toUpperCase().split(""); const sp = size * 0.2;
  const total = chars.reduce((a, ch) => a + ctx.measureText(ch).width + sp, -sp);
  let cx = align === "center" ? x - total / 2 : x;
  ctx.fillStyle = color; ctx.textAlign = "left";
  for (const ch of chars) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + sp; }
  ctx.restore();
}

// Título com a barra laranja à esquerda (como "| Sagas" e "| Quem é o amigo ruivo…")
export function heading(ctx, str, x, y, { size = 78, maxW = 860, hl = [], alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${size}px SegoeBold`; ctx.textBaseline = "middle";
  const lines = wrapLines(ctx, str, maxW); const lh = size * 1.12;
  const top = y - (lines.length * lh) / 2;
  ctx.fillStyle = C.orange; roundRect(ctx, x, top + size * 0.12, 10, lines.length * lh - size * 0.24, 5); ctx.fill();
  lines.forEach((ln, i) => drawRich(ctx, ln, x + 40, top + lh * (i + 0.5), size, hl, C.white, "left", "SegoeBold"));
  ctx.restore();
}

export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// Selo "ILUSTRAÇÃO" (exigido sempre que o visual for desenho nosso, não frame do filme)
export function illoTag(ctx, alpha = 1, label = "ILUSTRAÇÃO") {
  ctx.save(); ctx.globalAlpha *= alpha * 0.85;
  ctx.font = "22px SegoeBold";
  const w = ctx.measureText(label).width + 36;
  roundRect(ctx, 66, 300, w, 42, 21);
  ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = C.gray; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(label, 66 + w / 2, 322);
  ctx.restore();
}

// Assinatura discreta da marca
// Assinatura: ícone do app (K em quadrado branco) + letreiro CineK oficiais
// Cena final padrão: convite para seguir o perfil (sem falar do app)
export const CTA_MERGE = { seq: ["Cine", "K"], show: "CineK" };
export function ctaSegment(extra = {}) {
  return {
    text: "Siga o CineK pra ver mais curiosidades de cinema.",
    say: "Siga o Cine K pra ver mais curiosidades de cinema.",
    keywords: ["CineK", "curiosidades"],
    hideCaptions: true, noSignature: true,
    pauseBefore: 0.25,
    scene: (ctx, t, d) => {
      const p = easeOut(t / 0.45);
      const cx = W / 2;
      // ícone grande
      const s = 220, y = 520 + (1 - p) * 40;
      ctx.save(); ctx.globalAlpha = p;
      ctx.shadowColor = hexA(C.orange, 0.35); ctx.shadowBlur = 60;
      roundRect(ctx, cx - s / 2, y, s, s, 48); ctx.fillStyle = "#FFFFFF"; ctx.fill();
      ctx.shadowBlur = 0;
      const k = (s * 0.78) / Math.max(LOGO.width, LOGO.height);
      ctx.drawImage(LOGO, cx - (LOGO.width * k) / 2, y + (s - LOGO.height * k) / 2, LOGO.width * k, LOGO.height * k);
      const wh = 92, ww = WORD.width * (wh / WORD.height);
      ctx.drawImage(WORD, cx - ww / 2, y + s + 50, ww, wh);
      ctx.restore();
      text(ctx, "Mais curiosidades de cinema", cx, 1010, { size: 50, font: "SegoeBold", alpha: easeOut(prog(t, 0.25, 0.4)), shadow: false });
      // botão "Seguir" no estilo do botão laranja do app, com um leve pulso
      const b = easeOut(prog(t, 0.45, 0.4)), pulse = 1 + 0.03 * Math.sin(Math.max(0, t - 0.9) * 6);
      ctx.save(); ctx.globalAlpha = b; ctx.translate(cx, 1150); ctx.scale(pulse, pulse);
      roundRect(ctx, -240, -58, 480, 116, 24); ctx.fillStyle = C.orange; ctx.fill();
      ctx.font = "52px SegoeBold"; ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("Seguir", 0, 3); ctx.restore();
    },
    ...extra,
  };
}

function signature(ctx) {
  if (!LOGO) return;
  ctx.save(); ctx.globalAlpha = 0.95;
  const x = 72, y = 232, s = 58;
  roundRect(ctx, x, y, s, s, 13); ctx.fillStyle = "#FFFFFF"; ctx.fill();
  const k = (s * 0.78) / Math.max(LOGO.width, LOGO.height);
  ctx.drawImage(LOGO, x + (s - LOGO.width * k) / 2, y + (s - LOGO.height * k) / 2, LOGO.width * k, LOGO.height * k);
  const wh = 40, ww = WORD.width * (wh / WORD.height);
  ctx.drawImage(WORD, x + s + 16, y + (s - wh) / 2, ww, wh);
  ctx.restore();
}

export function chip(ctx, str, x, y, { color = C.blue, size = 30, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${size}px SegoeBold`;
  const w = ctx.measureText(str).width + size * 1.3, h = size * 1.75;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
  ctx.fillStyle = hexA(color, 0.18); ctx.fill();
  ctx.strokeStyle = hexA(color, 0.8); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = C.white; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(str, x, y + 1);
  ctx.restore();
}

// ---------- narração ----------
async function tts(textStr, voice, rate, dir) {
  fs.mkdirSync(dir, { recursive: true });
  // Voz da eletriK (Piper "faber"), aprovada pelo dono em 03/12/2026 para a produção na nuvem.
  if (process.env.CINEK_VOZ === "piper") return ttsPiper(textStr, process.env.CINEK_VOZ_RATE || "+20%", dir);
  for (let i = 0; i < 4; i++) {
    try {
      const t = new MsEdgeTTS();
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      const keep = setInterval(() => {}, 1000);
      const r = await Promise.race([t.toFile(dir, textStr, { rate }), new Promise((_, rej) => setTimeout(() => rej(new Error("tempo esgotado na voz")), 25000))]).finally(() => clearInterval(keep));
      t.close?.();
      return r;
    } catch (e) { console.log("  voz: nova tentativa (" + e.message + ")"); if (i === 3) break; await new Promise((r) => setTimeout(r, 1500)); }
  }
  return ttsPiper(textStr, rate, dir);
}

// Voz reserva (Piper, offline) caso a voz da Microsoft não responda (ex.: rede da nuvem).
// Os tempos das palavras são estimados pelo tamanho de cada palavra.
function ttsPiper(textStr, rate, dir) {
  console.log("  voz: usando a voz reserva (Piper)");
  const model = path.join(HERE, "voices", "pt_BR-faber-medium.onnx");
  if (!fs.existsSync(model)) throw new Error("voz reserva não instalada: rode bash setup.sh");
  const pct = parseFloat(String(rate).replace("%", "")) || 0;
  // mesmo jeito de chamar o Piper que a eletriK usa (saída "raw", 22050 Hz, 16 bits)
  const raw = path.join(dir, "piper.raw");
  const py = spawnSync("python3", ["-m", "piper", "-m", model, "--output-raw", "--length-scale", String((1 / (1 + pct / 100)).toFixed(3)), "--sentence-silence", "0.15"], { input: Buffer.from(textStr, "utf8"), maxBuffer: 1 << 28 });
  if (py.status !== 0 || !py.stdout || !py.stdout.length) throw new Error("piper falhou: " + String(py.stderr || "").slice(-500));
  fs.writeFileSync(raw, py.stdout);
  // corta silêncio do começo e do fim e grava como mp3 (nome que o motor espera)
  run(["-y", "-f", "s16le", "-ar", "22050", "-ac", "1", "-i", raw, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", "-ar", "24000", "-ac", "1", path.join(dir, "audio.mp3")]);
  metaProporcional(textStr, durationOf(path.join(dir, "audio.mp3")), dir);
}

// Prévia sem voz (CINEK_PREVIA=1): silêncio com a duração estimada da fala.
// Serve para a nuvem conferir as cenas quando a rede bloqueia a voz.
function ttsMudo(textStr, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const dur = Math.max(1, textStr.length * 0.062);
  run(["-y", "-f", "lavfi", "-t", dur.toFixed(2), "-i", "anullsrc=r=24000:cl=mono", "-c:a", "libmp3lame", "-b:a", "48k", path.join(dir, "audio.mp3")]);
  metaProporcional(textStr, dur, dir);
}

function metaProporcional(textStr, dur, dir) {
  const words = textStr.split(/\s+/).map((w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")).filter(Boolean);
  const weight = (w) => w.length + 2;
  const total = words.reduce((a, w) => a + weight(w), 0);
  let acc = 0; const Metadata = [];
  for (const w of words) {
    const d = (dur * weight(w)) / total;
    Metadata.push({ Type: "WordBoundary", Data: { Offset: Math.round(acc * 1e7), Duration: Math.round(d * 0.85 * 1e7), text: { Text: w, Length: w.length, BoundaryType: "WordBoundary" } } });
    acc += d;
  }
  fs.writeFileSync(path.join(dir, "metadata.json"), JSON.stringify({ Metadata }));
}

function durationOf(file) {
  const r = spawnSync(ffmpegPath, ["-i", file], { encoding: "utf8" });
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr);
  return +m[1] * 3600 + +m[2] * 60 + +m[3];
}

// Troca uma sequência falada (ex.: "A um um três") pelo texto que deve aparecer na legenda ("A113")
function mergeWords(words, merges) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const m = merges.find((mg) => mg.seq.every((s, k) => words[i + k] && norm(words[i + k].text) === norm(s)));
    if (m) {
      const last = words[i + m.seq.length - 1];
      out.push({ text: last.text, start: words[i].start, end: last.end, display: m.show, span: m.seq.length });
      i += m.seq.length - 1;
    } else out.push(words[i]);
  }
  return out;
}

// Junta palavras em blocos de legenda (no máximo 2 linhas curtas)
function captionChunks(words, segText, maxChars = 30) {
  let cursor = 0;
  const toks = words.map((w) => {
    const idx = segText.indexOf(w.text, cursor);
    let after = "";
    if (idx >= 0) { cursor = idx + w.text.length; const m = /^[,.:;!?…]+/.exec(segText.slice(cursor)); if (m) after = m[0]; }
    return { ...w, show: (w.display || w.text) + (after.replace(/[.,;]/g, "")), brk: !!after };
  });
  const chunks = []; let cur = [];
  const len = (arr) => arr.map((x) => x.show).join(" ").length;
  for (const tk of toks) {
    if (cur.length && len([...cur, tk]) > maxChars) { chunks.push(cur); cur = []; }
    cur.push(tk);
    if (tk.brk && len(cur) >= 8) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  return chunks;
}

// ---------- montagem ----------
export async function build(spec, outDir) {
  const work = path.join(outDir, "_trabalho", spec.id);
  fs.mkdirSync(work, { recursive: true });
  const voice = spec.voice || "pt-BR-AntonioNeural";
  const rate = spec.rate || "+31%"; // aprovado: 0,95x da versão +38%
  const GAP = spec.gap ?? 0.16;
  LOGO = LOGO || await loadAsset("cinek-simbolo-k.png");
  WORD = WORD || await loadAsset("cinek-letreiro-fundo-escuro.png");
  if (spec.prepare) await spec.prepare();

  const PREVIA = process.env.CINEK_PREVIA === "1";
  if (PREVIA) console.log("  PRÉVIA SEM VOZ: só capa e quadros de conferência (o vídeo final é gravado no PC)");
  // 1) narração por trecho
  let t0 = 0.12; const segs = [];
  for (let i = 0; i < spec.segments.length; i++) {
    const s = spec.segments[i];
    const dir = path.join(work, "seg" + i);
    const cacheKey = path.join(dir, "key.txt");
    const key = (PREVIA ? "previa|" : "") + (process.env.CINEK_VOZ || "") + voice + rate + (s.say || s.text);
    if (!(fs.existsSync(cacheKey) && fs.readFileSync(cacheKey, "utf8") === key)) {
      fs.rmSync(dir, { recursive: true, force: true });
      if (PREVIA) ttsMudo(s.say || s.text, dir); else await tts(s.say || s.text, voice, rate, dir);
      fs.writeFileSync(cacheKey, key);
    }
    const audio = path.join(dir, "audio.mp3");
    const meta = JSON.parse(fs.readFileSync(path.join(dir, "metadata.json"), "utf8"));
    const words = meta.Metadata.filter((m) => m.Type === "WordBoundary").map((m) => ({
      text: m.Data.text.Text, start: t0 + m.Data.Offset / 1e7, end: t0 + (m.Data.Offset + m.Data.Duration) / 1e7,
    }));
    const dur = durationOf(audio);
    const pre = (s.pauseBefore || 0);
    // desloca se houver pausa antes
    words.forEach((w) => { w.start += pre; w.end += pre; });
    const start = t0 + pre;
    segs.push({ ...s, audio, words, start, end: start + dur, chunks: captionChunks(mergeWords(words, spec.merge || []), s.say || s.text) });
    t0 = start + dur + GAP;
  }
  const total = segs[segs.length - 1].end + (spec.tail ?? 1.4);
  // cada cena vai do início do seu trecho até o início do próximo
  segs.forEach((s, i) => { s.sceneStart = i === 0 ? 0 : s.start - 0.12; s.sceneEnd = i < segs.length - 1 ? segs[i + 1].start - 0.12 : total; });

  const canvas = createCanvas(W, H); const ctx = canvas.getContext("2d");
  const allChunks = segs.flatMap((s) => s.chunks.map((c, j) => ({ c, seg: s, next: s.chunks[j + 1] })));
  const outFile = path.join(outDir, spec.file);
  if (!PREVIA) {
  // 2) áudio: voz + trilha suave + efeitos
  const voiceMix = path.join(work, "mix.wav");
  const inputs = []; const filt = []; const labels = [];
  segs.forEach((s, i) => { inputs.push("-i", s.audio); filt.push(`[${i}:a]adelay=${Math.round(s.start * 1000)}|${Math.round(s.start * 1000)},volume=1.0[v${i}]`); labels.push(`[v${i}]`); });
  const n = segs.length;
  // trilha: acorde suave sintetizado (original, sem direitos de terceiros)
  const notes = spec.music || [110, 164.81, 220, 261.63, 329.63];
  const expr = notes.map((f, k) => `${(0.05 / (k + 1)).toFixed(3)}*sin(2*PI*${f}*t)*(0.6+0.4*sin(2*PI*${(0.07 + k * 0.03).toFixed(2)}*t))`).join("+");
  inputs.push("-f", "lavfi", "-t", total.toFixed(2), "-i", `aevalsrc='${expr}':s=24000`);
  filt.push(`[${n}:a]lowpass=f=900,volume=${spec.musicVol ?? 0.55},afade=t=in:d=0.8,afade=t=out:st=${(total - 1.5).toFixed(2)}:d=1.5[mus]`);
  // efeito "whoosh" na revelação
  let fxLabel = "";
  const rv = segs.find((s) => s.reveal);
  if (rv) {
    inputs.push("-f", "lavfi", "-t", "0.9", "-i", "anoisesrc=c=pink:a=0.5:r=24000");
    const d = Math.max(0, Math.round((rv.sceneStart + 0.0) * 1000));
    filt.push(`[${n + 1}:a]highpass=f=500,lowpass=f=3500,afade=t=in:d=0.45,afade=t=out:st=0.45:d=0.45,volume=0.22,adelay=${d}|${d}[fx]`);
    fxLabel = "[fx]";
  }
  filt.push(`${labels.join("")}amix=inputs=${n}:normalize=0[vox]`);
  filt.push(`[vox]asplit=2[vox1][vox2]`);
  filt.push(`[mus][vox2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck]`);
  filt.push(`[vox1][duck]${fxLabel}amix=inputs=${fxLabel ? 3 : 2}:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,apad,atrim=0:${total.toFixed(2)}[out]`);
  run(["-y", ...inputs, "-filter_complex", filt.join(";"), "-map", "[out]", "-ar", "48000", "-ac", "2", voiceMix]);

  // 3) vídeo: quadros salvos em disco (JPEG) e depois juntados; resiste a falta de memória
  const frameDir = path.join(work, "quadros");
  fs.rmSync(frameDir, { recursive: true, force: true }); fs.mkdirSync(frameDir, { recursive: true });
  const frames = Math.ceil(total * FPS);
  for (let f = 0; f < frames; f++) {
    drawFrame(ctx, f / FPS, segs, allChunks, spec, total);
    const file = path.join(frameDir, String(f).padStart(5, "0") + ".jpg");
    for (let k = 0; ; k++) {
      try { fs.writeFileSync(file, await canvas.encode("jpeg", 94)); break; }
      catch (err) { if (k > 8) throw err; await new Promise((r) => setTimeout(r, 1500)); }
    }
    if (f % 150 === 0) process.stdout.write(`  quadro ${f}/${frames}` + String.fromCharCode(10));
  }
  const tmpOut = outFile.replace(/.mp4$/, ".tmp.mp4");
  for (let k = 0; ; k++) {
    const r = spawnSync(ffmpegPath, ["-y", "-framerate", String(FPS), "-i", path.join(frameDir, "%05d.jpg"), "-i", voiceMix,
      "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-threads", "2", "-pix_fmt", "yuv420p", "-profile:v", "high",
      "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", "-f", "mp4", tmpOut], { encoding: "utf8", maxBuffer: 1 << 26 });
    if (r.status === 0) { fs.renameSync(tmpOut, outFile); break; }
    console.log("  gravação falhou, tentando de novo (" + (r.stderr || "").split(String.fromCharCode(10)).filter((l) => /rror|alloc/.test(l)).slice(-1)[0] + ")");
    if (k >= 5) throw new Error("ffmpeg falhou várias vezes");
    await new Promise((r2) => setTimeout(r2, 5000));
  }
  fs.rmSync(frameDir, { recursive: true, force: true });
  } // fim do "if (!PREVIA)"

  // 4) capa e quadros de conferência
  if (spec.cover) {
    const cv = createCanvas(W, H); const cc = cv.getContext("2d");
    spec.cover(cc); signature(cc);
    fs.writeFileSync(path.join(outDir, spec.file.replace(".mp4", "_capa.png")), cv.toBuffer("image/png"));
  }
  const checks = path.join(work, "conferencia"); fs.mkdirSync(checks, { recursive: true });
  segs.forEach((s, i) => {
    const tt = (s.start + s.end) / 2;
    drawFrame(ctx, tt, segs, allChunks, spec, total, true);
    fs.writeFileSync(path.join(checks, `cena${i + 1}.png`), canvas.toBuffer("image/png"));
  });
  // relatório de tempos
  const rep = segs.map((s, i) => `${fmt(s.start)}–${fmt(s.end)}  ${s.text}`).join("\n");
  fs.writeFileSync(path.join(work, "tempos.txt"), rep + `\nTOTAL ${fmt(total)}\n`);
  if (PREVIA) console.log(`\nPrévia pronta (sem vídeo): ${path.join(work, "conferencia")}  (≈ ${total.toFixed(1)} s)`);
  else console.log(`\nPronto: ${outFile}  (${total.toFixed(1)} s)`);
  return { total, segs };
}

function fmt(s) { return s.toFixed(2).padStart(5, "0") + "s"; }

function drawFrame(ctx, t, segs, allChunks, spec, total, safeGuide = false) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  let idx = segs.findIndex((s) => t >= s.sceneStart && t < s.sceneEnd); if (idx < 0) idx = segs.length - 1;
  const s = segs[idx];
  background(ctx, t, s.tint || spec.tint || C.orange, s.bgImg ? s.bgImg() : spec.bgImg ? spec.bgImg() : null);
  ctx.save();
  s.scene(ctx, t - s.sceneStart, s.sceneEnd - s.sceneStart, { t, seg: s, segs, idx });
  ctx.restore();
  // transição rápida entre cenas (flash escuro curto)
  const since = t - s.sceneStart;
  if (idx > 0 && since < 0.18) { ctx.fillStyle = `rgba(6,8,13,${0.55 * (1 - since / 0.18)})`; ctx.fillRect(0, 0, W, H); }
  if (!s.noSignature) signature(ctx);
  // legenda sincronizada
  const cur = allChunks.find((ch, j) => {
    const st = ch.c[0].start - 0.05;
    const nx = allChunks[j + 1];
    const en = nx && nx.seg === ch.seg ? nx.c[0].start - 0.05 : ch.c[ch.c.length - 1].end + 0.35;
    return t >= st && t < en;
  });
  if (cur && !(s.hideCaptions)) {
    const str = cur.c.map((w) => w.show).join(" ");
    const pop = easeOut((t - cur.c[0].start + 0.05) / 0.12);
    ctx.save();
    const cf = spec.captionFont || "SegoeBlack", cs = spec.captionSize || 64;
    ctx.font = `${cs}px ${cf}`;
    const lines = wrapLines(ctx, str, 820);
    const y0 = s.captionY || spec.captionY || 1300;
    ctx.globalAlpha = pop;
    lines.forEach((ln, i) => drawRich(ctx, ln, W / 2, y0 + (i - (lines.length - 1) / 2) * cs * 1.18, cs, s.keywords || [], C.white, "center", cf));
    ctx.restore();
  }
  // barra de progresso fina e discreta no topo da área segura
  if (safeGuide) {
    ctx.save(); ctx.strokeStyle = "rgba(255,0,0,0.5)"; ctx.setLineDash([12, 10]); ctx.lineWidth = 3;
    ctx.strokeRect(60, 220, W - 200, H - 220 - 420); ctx.restore();
  }
}

function run(args) {
  const r = spawnSync(ffmpegPath, args, { encoding: "utf8", maxBuffer: 1 << 26 });
  if (r.status !== 0) { console.error(r.stderr.slice(-4000)); throw new Error("ffmpeg falhou"); }
}


// Refaz só a capa de um vídeo (sem renderizar o vídeo de novo)
export async function buildCover(spec, outDir) {
  LOGO = LOGO || await loadAsset("cinek-simbolo-k.png");
  WORD = WORD || await loadAsset("cinek-letreiro-fundo-escuro.png");
  if (spec.prepare) await spec.prepare();
  const cv = createCanvas(W, H); const cc = cv.getContext("2d");
  spec.cover(cc); signature(cc);
  fs.mkdirSync(outDir, { recursive: true });
  const f = path.join(outDir, spec.file.replace(".mp4", "_capa.png"));
  fs.writeFileSync(f, cv.toBuffer("image/png"));
  console.log("Capa: " + f);
}
