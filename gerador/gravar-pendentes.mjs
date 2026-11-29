// Gravador do PC: roda de hora em hora pelo Agendador de Tarefas do Windows (sem o Claude).
// 1) baixa o repositório (git pull)
// 2) para cada pedido em gerador/pendentes/*.json cujo vídeo ainda não existe, grava o vídeo COM a voz aprovada
// 3) coloca em videos/<pasta>/ (video.mp4 + legenda.txt), move o pedido para pendentes/feitos/ e envia (commit + push)
//
// Formato do pedido (a rotina da nuvem cria):  gerador/pendentes/NN-slug.json
//   { "roteiro": "video14_tema.mjs", "pasta": "14-slug", "legenda": "texto do post\n\n#hashtags" }
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GER = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(GER, "..");
const PEND = path.join(GER, "pendentes");
const FEITOS = path.join(PEND, "feitos");
const LOG = path.join(GER, "out", "rotina-pc.log");
const TRAVA = path.join(GER, "out", "gravando.lock");
fs.mkdirSync(path.join(GER, "out"), { recursive: true });

function log(m) { const l = `[${new Date().toLocaleString("pt-BR")}] ${m}`; console.log(l); fs.appendFileSync(LOG, l + "\n"); }
function git(args, ok = false) {
  const r = spawnSync("git", args, { cwd: REPO, encoding: "utf8" });
  if (r.status !== 0 && !ok) throw new Error(`git ${args.join(" ")}: ${(r.stderr || r.stdout).slice(-400)}`);
  return r;
}

// trava: evita duas gravações ao mesmo tempo (a trava vence em 2 horas)
if (fs.existsSync(TRAVA) && Date.now() - fs.statSync(TRAVA).mtimeMs < 2 * 3600e3) { log("já existe uma gravação em andamento; saindo"); process.exit(0); }
fs.writeFileSync(TRAVA, String(process.pid));
try {
  git(["checkout", "--", "fila.json"], true); // o publicar.py pode ter mexido nele
  git(["pull", "--rebase", "--autostash", "-q"]);
  const pedidos = fs.existsSync(PEND) ? fs.readdirSync(PEND).filter((f) => f.endsWith(".json")).sort() : [];
  let feitos = 0;
  for (const f of pedidos) {
    const p = JSON.parse(fs.readFileSync(path.join(PEND, f), "utf8"));
    const destino = path.join(REPO, "videos", p.pasta);
    if (fs.existsSync(path.join(destino, "video.mp4"))) { log(`${p.pasta}: já gravado, só arquivando o pedido`); }
    else {
      log(`${p.pasta}: gravando ${p.roteiro}...`);
      let ok = false;
      for (let k = 0; k < 3 && !ok; k++) {
        const r = spawnSync(process.execPath, ["--max-old-space-size=900", "render.mjs", p.roteiro], { cwd: GER, encoding: "utf8", env: { ...process.env, CINEK_PREVIA: "" } });
        const m = /Pronto: (.+\.mp4)/.exec(r.stdout || "");
        if (r.status === 0 && m && fs.existsSync(m[1].trim())) {
          fs.mkdirSync(destino, { recursive: true });
          fs.copyFileSync(m[1].trim(), path.join(destino, "video.mp4"));
          fs.writeFileSync(path.join(destino, "legenda.txt"), p.legenda.trim() + "\n");
          ok = true;
        } else log(`${p.pasta}: falhou (tentativa ${k + 1}): ${((r.stderr || "") + (r.stdout || "")).slice(-300).replace(/\s+/g, " ")}`);
      }
      if (!ok) { log(`${p.pasta}: desisti nesta hora; tento de novo na próxima`); continue; }
    }
    fs.mkdirSync(FEITOS, { recursive: true });
    fs.renameSync(path.join(PEND, f), path.join(FEITOS, f));
    git(["add", "-A", "videos/" + p.pasta, "gerador/pendentes"]);
    git(["commit", "-q", "-m", `Fila: ${p.pasta} (gravado no PC com a voz aprovada)`]);
    for (let k = 0; k < 3; k++) {
      if (git(["push", "-q"], true).status === 0) break;
      git(["pull", "--rebase", "--autostash", "-q"], true);
    }
    feitos++;
    log(`${p.pasta}: enviado para a fila`);
  }
  if (!pedidos.length) log("nenhum roteiro pendente");
  else log(`fim: ${feitos} vídeo(s) gravado(s)`);
} catch (e) {
  log("ERRO: " + e.message);
} finally {
  fs.rmSync(TRAVA, { force: true });
}
