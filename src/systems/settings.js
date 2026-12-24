// ================= CONFIGURAÇÕES, PAUSA E AVISOS (v3.0) =================
// Preferências do jogador ficam em localStorage ("dsb_cfg").
// speed: 0 = textos lentos, 1 = normal, 2 = rápidos · motion: transições e tremores · fx: flashes de tela.
const CFG = Object.assign(
  {
    mus: 0.7,
    sfx: 0.8,
    music: 1,
    motion: (() => {
      try {
        return matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
      } catch (e) {
        return 1;
      }
    })(),
    fx: 1,
    crt: 0,
    speed: 1,
  },
  (() => {
    try {
      return JSON.parse(localStorage.getItem("dsb_cfg")) || {};
    } catch (e) {
      return {};
    }
  })(),
);
const cfgSave = () => {
  try {
    localStorage.setItem("dsb_cfg", JSON.stringify(CFG));
  } catch (e) {}
};
MUS = CFG.music ? 1 : 0;

// ---------- avisos rápidos (canto superior) ----------
function toast(t, ic, cls) {
  const box = $("#toast");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "tst" + (cls ? " " + cls : "");
  el.innerHTML = `<span class=tic>${ic || "✨"}</span><span>${t}</span>`;
  box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  // 12.0: o aviso fica o tempo de ler (e espera, se o mouse estiver em cima)
  const ler = Math.max(3400, Math.min(8500, 1800 + el.textContent.length * 62));
  let em = 0;
  el.onmouseenter = () => (em = 1);
  el.onmouseleave = () => (em = 0);
  const sai = () => {
    if (em) return setTimeout(sai, 900);
    el.classList.add("out");
    setTimeout(() => el.remove(), 500);
  };
  setTimeout(sai, ler);
}

// ---------- velocidade dos textos: escala os intervalos das sequências narradas ----------
{
  const sq0 = seq;
  seq = function (st) {
    const f = [1.4, 1, 0.6][CFG.speed] || 1;
    return sq0(f == 1 ? st : st.map(([ms, fn]) => [Math.round(ms * f), fn]));
  };
}

// ---------- pausa ----------
let PZT = "jogo";
const pzOpen = () => {
  const p = $("#pause");
  return !!(p && !p.hidden);
};
function opts(tab) {
  const p = $("#pause");
  if (!p) return;
  if (tab) PZT = tab;
  const was = pzOpen();
  G.paused = 1;
  for (const k in KEY) delete KEY[k];
  p.hidden = false;
  p.innerHTML = pzHtml();
  if (!was) {
    typeof sfx == "function" && sfx("open");
    const f = p.querySelector(".pz-tabs .on");
    f && f.focus();
  }
  typeof auVol == "function" && auVol();
}
function optsClose() {
  const p = $("#pause");
  if (!p || p.hidden) return;
  p.hidden = true;
  p.innerHTML = "";
  G.paused = 0;
  typeof sfx == "function" && sfx("close");
  typeof auVol == "function" && auVol();
}
const pzTog = (k, l, d) =>
  `<button type=button class="pz-tog${CFG[k] ? " on" : ""}" onclick="cfgSet('${k}',${CFG[k] ? 0 : 1})" role=switch aria-checked=${!!CFG[k]}><span class=pz-l><b>${l}</b><small>${d}</small></span><i>${CFG[k] ? "LIGADO" : "DESLIGADO"}</i></button>`;
const pzSl = (k, l) =>
  `<label class=pz-sl><b>${l}</b><input type=range min=0 max=100 step=5 value=${Math.round(CFG[k] * 100)} oninput="cfgSet('${k}',this.value/100,1)" aria-label="${l}"><span id=pzv_${k}>${Math.round(CFG[k] * 100)}%</span></label>`;
function pzHtml() {
  const ins = !!(INS && S && S.qs && Q[S.me]),
    T = { jogo: "🎬 Jogo", audio: "🔊 Áudio", video: "🖥️ Vídeo", ajuda: "❓ Controles" };
  let b = "";
  if (PZT == "jogo") {
    b = `<div class=pz-act><button class="btn big" onclick=optsClose()>▶ Continuar</button>${
      ins && !S.spec && S.ph == "show"
        ? `<p class=sm>💾 Durante o episódio o jogo não salva. Ele salva sozinho no começo de cada episódio e quando você salva na Werk Room.</p><button class="btn ghost" onclick="optsClose();window.title()">🚪 Voltar ao menu (perde o progresso deste episódio)</button>`
        : ins && !S.spec
        ? `<button class=btn onclick="save();toast('Temporada salva no slot ${S.slot}.','💾')">💾 Salvar agora</button><button class="btn ghost" onclick="save();optsClose();window.title()">🚪 Salvar e voltar ao menu</button>`
        : INS
          ? `<button class="btn ghost" onclick="optsClose();window.title()">🚪 Voltar ao menu</button>`
          : ""
    }</div>${
      ins
        ? `<div class=pz-info>${av(Q[S.me], 48)}<div><b>${Q[S.me].n}</b><span class=sm>${snLbl()} · ${ce().f ? "Grande Final" : "episódio " + (S.ep + 1)} · ${S.qs.length} queens · ${["Normal", "Difícil", "Real"][S.dif || 0]}</span>${typeof arcTxt == "function" ? `<span class=sm>${arcTxt()}</span>` : ""}</div></div>`
        : ""
    }<div class=pz-grp><b class=pz-gt>Velocidade dos textos</b><div class=pz-seg>${["🐢 Lenta", "Normal", "⚡ Rápida"].map((t, i) => `<button type=button class="${CFG.speed == i ? "on" : ""}" onclick="cfgSet('speed',${i})">${t}</button>`).join("")}</div></div>`;
  } else if (PZT == "audio")
    b = `${pzTog("music", "Trilha sonora", "músicas por cena: menu, Werk Room, julgamento, coroação")}${pzSl("mus", "Volume da música")}${pzSl("sfx", "Volume dos efeitos")}<button type=button class="pz-tog${MUTE ? "" : " on"}" onclick="MUTE=!MUTE;auVol();hudR();opts()"><span class=pz-l><b>Som geral</b><small>silencia tudo de uma vez (também no botão 🔊)</small></span><i>${MUTE ? "MUDO" : "LIGADO"}</i></button>${INS ? "" : `<button class="btn sm ghost" onclick="optsClose();musV()">🎵 Minhas músicas (lip syncs com faixas suas)</button>`}`;
  else if (PZT == "video")
    b = `${pzTog("cine", "Cenas cinematográficas", "entradas do elenco, vitórias, críticas, eliminações e reviravoltas")}${pzTog("motion", "Transições e movimento", "cortinas entre cenas e tremor da câmera")}${pzTog("fx", "Flashes de palco", "clarões e flashes da plateia nos momentos de impacto")}${pzTog("crt", "Filtro de TV antiga", "linhas de varredura no estilo televisão de tubo")}<button type=button class="pz-tog${document.fullscreenElement ? " on" : ""}" onclick="fsTog()"><span class=pz-l><b>Tela cheia</b><small>também com a tecla F11 do navegador</small></span><i>${document.fullscreenElement ? "LIGADO" : "DESLIGADO"}</i></button>`;
  else
    b = `<div class=pz-keys><p><kbd>WASD</kbd> <kbd>↑←↓→</kbd> andar · ${"clique no chão também funciona"}</p><p><kbd>E</kbd> <kbd>Espaço</kbd> <kbd>Enter</kbd> interagir / confirmar nas provas</p><p><kbd>Esc</kbd> fecha menus · abre esta pausa</p><p>👥 📊 📋 📰 na barra de baixo: amizades, desempenho, acordos e diário.</p><p>🎥 Depois de cada eliminação você grava um <b>confessionário</b>: o tom que você escolhe muda sua fama, suas relações e a sua <b>narrativa</b> na temporada.</p><p>🔮 Conquistas liberam <b>talismãs</b>, que você leva para a próxima temporada.</p></div>`;
  return `<div class=pz-card role=dialog aria-modal=true aria-label="Pausa"><div class=pz-h><b>⏸ PAUSA</b><button class="btn sm ghost" onclick=optsClose() aria-label="fechar">✕</button></div><div class=pz-tabs role=tablist>${Object.entries(T)
    .map(([k, l]) => `<button type=button role=tab aria-selected=${PZT == k} class="${PZT == k ? "on" : ""}" onclick="opts('${k}')">${l}</button>`)
    .join("")}</div><div class=pz-b>${b}</div></div>`;
}
function cfgSet(k, v, live) {
  CFG[k] = v;
  cfgSave();
  if (k == "music") {
    if (v && !MUS) music();
    else if (!v && MUS) music();
    hudR();
  }
  if (k == "mus" || k == "sfx") {
    typeof auVol == "function" && auVol();
    const o = $("#pzv_" + k);
    if (o) o.textContent = Math.round(v * 100) + "%";
    if (k == "sfx" && typeof sfx == "function") sfx("hit");
  }
  if (k == "crt") document.body.classList.toggle("crt", !!v);
  if (!live) opts();
}
function fsTog() {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  } catch (e) {}
  setTimeout(() => pzOpen() && opts(), 250);
}
document.body.classList.toggle("crt", !!CFG.crt);

// o mundo congela enquanto a pausa está aberta
{
  const wu0 = wupd;
  wupd = function (W, dt) {
    if (G.paused) return;
    return wu0(W, dt);
  };
}
// Esc abre/fecha a pausa (antes dos outros atalhos, para não andar pelo cenário por trás)
window.addEventListener(
  "keydown",
  (e) => {
    const k = (e.key || "").toLowerCase();
    if (pzOpen()) {
      if (k == "escape") optsClose();
      if (k != "tab") e.stopPropagation();
      if (k == "escape" || k.startsWith("arrow") || k == " ") e.preventDefault();
      return;
    }
    if (k != "escape") return;
    const tg = e.target;
    if (tg && (tg.tagName == "INPUT" || tg.tagName == "TEXTAREA")) return;
    const m = $("#m");
    if ((m && m.innerHTML.trim()) || TAB) return; // o atalho antigo fecha esses primeiro
    // 10.0: guarda-roupa, mapa e treino livre também fecham antes de a pausa abrir
    if (typeof WDE != "undefined" && WDE && !WDE.pair && $("#wd6") && !$("#wd6").hidden) return;
    if (typeof G9 != "undefined" && G9.map) {
      g9MapClose();
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (typeof T15 != "undefined" && T15.ov && !T15.on) {
      T15.ovKey && T15.ovKey(k, e);
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (window.CX && CX.esc && CX.esc()) return; // 6.0: em tela interna, Esc é a seta de voltar
    opts();
  },
  true,
);
// pausa automática quando a aba perde o foco no meio de uma prova
document.addEventListener("visibilitychange", () => {
  if (document.hidden && WD && WD.cfg.kind == "game" && !pzOpen()) opts();
});
