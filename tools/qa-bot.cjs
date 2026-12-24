#!/usr/bin/env node
// ================= ROBÔ DE QA · Drag Superstar Brasil =================
// Joga sozinho no Chrome sem janela: clica botões, anda pela Werk Room, aperta teclas
// nos minijogos e registra todo erro de JavaScript (inclusive os que o jogo esconde
// atrás da tela "Ops! Algo saiu do roteiro").
//
// Uso:   npm i --no-save puppeteer-core     (uma vez; o projeto não tem dependências)
//        npm run qa                          (4 minutos)
//        node tools/qa-bot.cjs --secs 600 --shots qa-shots
//
// Opções: --secs N       duração (padrão 240)
//         --shots DIR    salva prints das telas novas e de travamentos em DIR
//         --chrome PATH  caminho do Chrome/Edge (ou variável CHROME_PATH)
// Sai com código 1 se encontrar erro, para servir em verificações automáticas.

const http = require("http");
const fs = require("fs");
const path = require("path");

let puppeteer;
try {
  puppeteer = require("puppeteer-core");
} catch (e) {
  console.error("Falta o puppeteer-core. Rode uma vez:  npm i --no-save puppeteer-core");
  process.exit(2);
}

const arg = (k, d) => {
  const i = process.argv.indexOf("--" + k);
  return i > 0 ? process.argv[i + 1] : d;
};
const SECS = +arg("secs", 240);
const SHOTS = arg("shots", "");
const ROOT = path.resolve(__dirname, "..");

function findChrome() {
  const c = [
    arg("chrome", ""),
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return c.find((p) => fs.existsSync(p));
}

// servidor estático mínimo (o jogo não precisa de nada além de arquivos)
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
function serve() {
  return new Promise((ok) => {
    const sv = http.createServer((req, res) => {
      const u = decodeURIComponent(req.url.split("?")[0]);
      const f = path.join(ROOT, u === "/" ? "index.html" : u);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
        res.writeHead(404);
        return res.end();
      }
      res.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    sv.listen(0, "127.0.0.1", () => ok(sv));
  });
}

// botões que tiram o robô da temporada ou apagam dados
const AVOID = /^(🎵|🔊|🔇|⚙️|Menu)$|Zerar|Sair|menu principal|Excluir|Apagar|Madame|Configura|músicas|Como jogar|Conquistas|Hall da Fama|Copiar|tela cheia|Cancelar|Desligar|Trocar elenco|Voltar ao título|Voltar ao menu|Laboratório|Outras provas|Jogar de novo/i; // 17.1: o laboratório tem robô próprio

(async () => {
  const exe = findChrome();
  if (!exe) {
    console.error("Chrome/Edge não encontrado. Use --chrome CAMINHO ou CHROME_PATH.");
    process.exit(2);
  }
  const sv = await serve();
  const url = `http://127.0.0.1:${sv.address().port}/`;
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

  const br = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--mute-audio", "--autoplay-policy=no-user-gesture-required"] });
  const pg = await br.newPage();
  await pg.setViewport({ width: 1280, height: 800 });
  const errs = new Map();
  const add = (s) => errs.set(s, (errs.get(s) || 0) + 1);
  pg.on("pageerror", (e) => add("pageerror " + e.message));
  // cenas e quadros capturam os próprios erros e só avisam no console: contam como falha também
  pg.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && add("console " + m.text().slice(0, 200)));
  pg.on("requestfailed", (r) => !/fonts\.g/.test(r.url()) && add("arquivo não carregou " + r.url()));
  pg.on("dialog", (d) => d.accept());
  // o jogo usa window.onerror para mostrar "Ops!"; um ouvinte próprio ainda recebe o erro
  await pg.evaluateOnNewDocument(() => {
    window.__qa = [];
    addEventListener("error", (e) => __qa.push(`${e.message} @${(e.filename || "").split("/").pop()}:${e.lineno}:${e.colno}`));
    addEventListener("unhandledrejection", (e) => __qa.push("promise rejeitada: " + e.reason));
  });
  await pg.goto(url, { waitUntil: "networkidle0" });
  await pg.evaluate(() => localStorage.clear());
  await pg.reload({ waitUntil: "networkidle0" });

  const t0 = Date.now();
  const seen = new Set();
  let shots = 0,
    seasons = 0,
    last = "",
    stuck = 0,
    hadWin = false;
  while (Date.now() - t0 < SECS * 1000) {
    const st = await pg
      .evaluate((avoid) => {
        const AV = new RegExp(avoid, "i");
        const vis = (e) => {
          const r = e.getBoundingClientRect();
          if (r.width < 2 || r.height < 2) return false;
          const s = getComputedStyle(e);
          return s.visibility !== "hidden" && s.display !== "none" && !e.disabled && !e.closest("[hidden]");
        };
        const all = [...document.querySelectorAll("#game button,#game [onclick],#game [onmousedown],#game [style*=\"cursor:pointer\"]")].filter(vis).filter((e) => !AV.test(e.innerText) && !e.closest("#tctl") && !e.closest("#hud"));
        let bs = all.filter((e) => !e.closest("#bar"));
        if (!bs.length && Math.random() < 0.03) bs = all;
        // apresentações, aulas e cenas por cima do jogo: só elas respondem enquanto estão abertas
        let ov = null;
        try {
          ov = T15.ov;
          if (!ov && T15.d) T15.d.key("e");
        } catch (e) {}
        // quebra-cabeça: joga no teclado (o relógio só corre depois da primeira peça)
        if (!ov && document.querySelector(".jg") && Math.random() < 0.95) bs = [];
        if (ov && ov.querySelector(".g9ft-ring, canvas")) {
          // foto e ensaio: esperar o momento, como uma pessoa faria
          bs = [];
          if (Math.random() < 0.1) T15.ovKey("e");
        } else if (ov) {
          bs =
          bs = all.filter((e) => ov.contains(e));
          if (!bs.length || Math.random() < 0.6) {
            try {
              if (Math.random() < 0.4) T15.ovKey("arrowright");
              T15.ovKey("e");
            } catch (e) {}
            bs = [];
          }
        }
        let S_ = null;
        try {
          S_ = S ? { ep: S.ep, qs: S.qs.length, win: S.win, ap: S.ap } : null;
        } catch (e) {}
        const info = { mode: document.querySelector("#game").dataset.mode, txt: (document.querySelector("#app").innerText || "").slice(0, 70).replace(/\s+/g, " "), S: S_, n: bs.length, ov: !!ov, rel: ((document.querySelector(".jg-time i") || {}).style || {}).transform || "" };
        if (bs.length) {
          const e = bs[Math.floor(Math.random() * bs.length)];
          info.click = e.innerText.slice(0, 30).replace(/\s+/g, " ");
          if (e.getAttribute("onmousedown")) {
            // botões de "segurar e soltar" reagem a mousedown/mouseup, não a click
            e.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
            setTimeout(() => {
              e.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
              document.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
            }, 300 + Math.random() * 1500);
          } else e.click();
        }
        return info;
      }, AVOID.source)
      .catch((e) => ({ err: String(e) }));

    if (!st.n && !st.ov) {
      // sem botões: anda até algo interativo do cenário ou aperta teclas de minijogo
      const walked = await pg
        .evaluate(() => {
          try {
            if (!WD || wblk()) return 0;
            const W = WD;
            if (W.cfg.onE && Math.random() < 0.5) return wuse(), 1;
            if (W.near && Math.random() < 0.7) return wuse(), 1;
            if (W.ctrl && W.me && !W.me.path.length && !W.goal) {
              const t = [...W.props.filter((p) => p.use), ...W.ents.filter((e) => e !== W.me && e.use && !e.hid)];
              if (!t.length) return 0;
              const door = W.props.find((p) => p.use && /Porta do palco/.test(typeof p.label == "function" ? p.label() : p.label || ""));
              const g = door && S.ap <= 0 && Math.random() < 0.8 ? door : t[Math.floor(Math.random() * t.length)];
              if (g.q || g.w == null) wtap(W, g.x, g.y - 10);
              else wtap(W, g.x + g.w / 2, g.y + g.h / 2);
              return 1;
            }
          } catch (e) {}
          return 0;
        })
        .catch(() => 0);
      if (!walked) {
        const keys = [" ", "Enter", "e", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", " ", "Enter"];
        await pg.keyboard.press(keys[Math.floor(Math.random() * keys.length)]).catch(() => {});
      }
    }

    const ee = await pg.evaluate(() => __qa.splice(0)).catch(() => []);
    ee.forEach((x) => {
      add(x);
      console.log("!! ERRO:", x);
    });

    const key = `${st.mode}|${st.S ? st.S.ep : ""}|${(st.txt || "").slice(0, 28)}`;
    if (!seen.has(key)) {
      seen.add(key);
      console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s  ep ${st.S ? st.S.ep + 1 : "-"}  ${st.txt || "(cenário)"}${st.click ? "  → " + st.click : ""}`);
      if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, `${String(shots++).padStart(4, "0")}.png`) });
    }
    // conta só a passagem "sem vencedora" → "com vencedora" (S.win fica preenchido até a próxima temporada)
    const won = !!(st.S && st.S.win != null);
    if (won && !hadWin) {
      seasons++;
      console.log(`*** temporada ${seasons} terminou`);
    }
    if (st.S) hadWin = won;
    const sig = JSON.stringify([st.mode, st.txt, st.S && st.S.ep, st.rel]);
    stuck = sig === last ? stuck + 1 : 0;
    last = sig;
    if (stuck === 500) {
      add(`travou ~60 s na mesma tela: ${st.mode} | ${st.txt}`);
      console.log("!! TRAVOU:", st.txt);
    }
    if (SHOTS && stuck === 150) await pg.screenshot({ path: path.join(SHOTS, `travou-${shots++}.png`) });
    await new Promise((r) => setTimeout(r, 120));
  }

  await br.close();
  sv.close();
  console.log(`\n==== RESULTADO: ${seasons} temporada(s) completa(s), ${seen.size} telas distintas ====`);
  if (!seasons && SECS >= 400) add("nenhuma temporada chegou à coroação: aumente --secs ou veja os prints de travamento");
  if (!errs.size) {
    console.log("Nenhum erro de JavaScript.");
    process.exit(0);
  }
  for (const [k, v] of errs) console.log(`${v}x  ${k}`);
  process.exit(1);
})();
