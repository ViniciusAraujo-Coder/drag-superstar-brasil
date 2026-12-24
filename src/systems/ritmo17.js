// 12.0 · RITMO: um controle só para tudo o que se lê
// =====================================================================
// Regra do jogo inteiro: a animação anda sozinha; a informação espera a jogadora.
//   · narrações em passos (seq): cada passo mostra o conteúdo, respira um instante e abre "Continuar ▸";
//   · cenas (cinePlay): o plano que tem texto para ler segura no fim até a jogadora seguir;
//   · balões: ficam no ar o tempo de ler o que está escrito.
// Avança com E, Espaço, Enter, toque no palco ou o botão. "Pular ⏩" continua valendo.
// Um passo pode ser { auto: 1 } (só animação ou suspense): esse segue sozinho.
// No simulador (sem tela) nada espera: valem os temporizadores de antes.
// =====================================================================
const R17 = { man: typeof HTMLElement != "undefined" && !!document.getElementById("game"), w: 0, t: 0, go: null, k: 0, min: 480 };
const r17Btn = (on) => `<button type=button class="btn r17-c${on ? " on" : ""}" onclick="r17Go()">Continuar ▸</button><button type=button class="btn ghost sm" onclick="skip()">Pular ⏩</button>`;
// tecla ou toque só valem para a narração quando nada está por cima dela
const r17Livre = () => R17.w && !CINE.on && !(typeof G != "undefined" && G.paused) && !T15.ov && !MG4.on && !pzOpen();
function r17Go() {
  if (!R17.w || CINE.on || performance.now() - R17.t < 160) return;
  const f = R17.go;
  R17.w = 0;
  R17.go = null;
  typeof sfx == "function" && sfx("tick");
  f && f();
}
{
  const sq0 = seq,
    sk0 = skip;
  seq = function (st) {
    if (!R17.man) return sq0.call(this, st.map(([ms, f]) => [ms, f]));
    const tk = ++SQ,
      vel = [1.3, 1, 0.7][CFG.speed] || 1;
    R17.w = 0;
    SQL = st.slice();
    const vivo = () => tk == SQ && SQL.length;
    const passo = () => {
      if (!vivo()) return;
      // uma cena (vitória, crítica) entrou no meio: a narração volta quando ela acabar
      if (CINE.on) return CINE.wait.push(passo);
      const [, fn, o] = SQL.shift(),
        el = $("#st");
      if (!el) return;
      const c0 = el.children.length,
        t0 = el.textContent;
      snd("tick");
      fn(el, o);
      if (!SQL.length) return;
      const leu = el.children.length != c0 || el.textContent != t0,
        nb = $("#nb");
      if (!leu || (o && o.auto) || !nb) return setTimeout(passo, SQL[0][0] * vel);
      nb.innerHTML = r17Btn(0);
      const abre = () => {
        if (!vivo()) return;
        if (CINE.on) return CINE.wait.push(abre);
        const b = $("#nb .r17-c");
        R17.w = 1;
        R17.t = performance.now();
        R17.go = passo;
        if (b) b.classList.add("on");
      };
      setTimeout(abre, Math.max(R17.min, (o && o.anim) || 0) * vel);
    };
    setTimeout(passo, Math.min(SQL.length ? SQL[0][0] : 0, 900) * vel);
  };
  skip = window.skip = function () {
    R17.w = 0;
    R17.go = null;
    return sk0.apply(this, arguments);
  };
}
window.addEventListener(
  "keydown",
  (e) => {
    if (!r17Livre() || e.repeat || /^(input|textarea|select)$/i.test((e.target && e.target.tagName) || "")) return;
    const k = (e.key || "").toLowerCase();
    if (k != "e" && k != " " && k != "enter" && k != "arrowright") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    r17Go();
  },
  true,
);
document.addEventListener("pointerdown", (e) => e.target && e.target.id == "gcv" && r17Livre() && r17Go(), true);

// ---------- cenas: o plano com texto espera ----------
// aberturas e desfiles são clipes: seguem no próprio ritmo
const R17CLIPE = /promo|passarela da madame|mural|abertura/i;
const r17Segura = (sh) => R17.man && !sh.auto && (sh.wait || (sh._ler | 0) >= 24) && !R17CLIPE.test(CINE.ttl || "");
{
  const cs0 = cineStep;
  cineStep = function (dt) {
    const sh = CINE.sh;
    // no fim do plano o relógio da cena continua (a queen respira), mas a troca de plano não acontece
    if (CINE.on && sh && r17Segura(sh)) {
      const d = sh.d;
      if (CINE.t + dt * cPace().ts >= d) {
        if (!sh._seg) {
          sh._seg = 1;
          const b = $("#cinebar .btn");
          if (b) (b.textContent = "Continuar ▸"), b.classList.add("r17-p");
        }
        sh.d = 1e9;
        cs0(dt);
        sh.d = d;
        return;
      }
    }
    return cs0(dt);
  };
  const cn0 = cineNext;
  cineNext = function () {
    const b = $("#cinebar .btn");
    if (b) (b.textContent = "⏭ Próxima"), b.classList.remove("r17-p");
    return cn0.apply(this, arguments);
  };
  // quanto texto o plano mostra: contado no próprio desenho
  const cd0 = cineDraw;
  cineDraw = function () {
    const X = G.X,
      sh = CINE.sh;
    let n = 0;
    const own = X.fillText;
    X.fillText = function (s) {
      n += String(s).trim().length > 3 ? String(s).trim().length : 0;
      return own.apply(X, arguments);
    };
    try {
      return cd0.apply(this, arguments);
    } finally {
      delete X.fillText;
      if (sh) sh._ler = Math.max(sh._ler | 0, n);
    }
  };
}
// ---------- acabou a narração: E também aperta o botão que apareceu ----------
window.addEventListener("keydown", (e) => {
  if (!R17.man || e.repeat || R17.w || CINE.on || T15.ov || pzOpen() || (typeof G != "undefined" && G.paused) || e.defaultPrevented) return;
  const k = (e.key || "").toLowerCase();
  if (k != "e" && k != "enter") return;
  if (document.activeElement && /^(button|input|textarea|select|a)$/i.test(document.activeElement.tagName)) return;
  const b = document.querySelector("#nb > .btn:not(.ghost):not(.r17-c)");
  if (b && $("#st") && WD && /judge|lip|line|elim/.test(WD.cfg.kind) && performance.now() - R17.t > 700) b.click();
});
