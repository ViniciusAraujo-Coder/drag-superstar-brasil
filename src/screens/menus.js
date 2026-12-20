// ================= TELAS 3.0 · abertura, cartela de episódio, coroação e HUD =================

// ---------- abertura: quatro queens dançando nas laterais, o menu no centro ----------
SCENES.title = function () {
  const xs = [28, 70, 250, 292],
    ids = Q.slice(0, 4).map((q) => q.id),
    cols = ["#ff2bd6", "#ffd24a", "#2fd4c4", "#9b6fff"];
  world({
    kind: "title",
    cine: 1,
    bg: bgStage,
    fx: fxStage,
    spots: (W) => W.ents.map((e, i) => [e.x, e.y + 2, cols[i % 4]]),
    ents: ids.map((i, k) => ({
      id: "t" + i,
      q: Q[i],
      bx: xs[k],
      x: xs[k],
      y: 106 + (k % 2) * 12,
      fixed: 1,
      sp: R(0, 2),
      amp: 7,
      auto: dance,
    })),
    tick: (W, dt) => {
      if (Math.random() < dt * 7) confetti(W, 1);
      if (Math.random() < dt * 0.25) fxHype(1.5);
    },
  });
};

// ---------- cartela de abertura de cada episódio ----------
let EPC = null;
function epCard() {
  if (!S || S.spec || !INS) return;
  const key = S.sn + "_" + S.ep;
  if (EPC == key) return;
  EPC = key;
  const e = ce(),
    el = $("#tcard");
  if (!el) return;
  el.innerHTML = `<div class=tc-in><small>${snLbl()}${typeof tmTag == "function" ? tmTag() : ""} · ${e.f ? "o último episódio" : "Episódio " + (S.ep + 1)}</small><b>${e.f ? "👑 GRANDE FINAL" : e.t}</b><i>${e.tag}</i><span class=tc-q>${S.qs.length} queens na disputa</span></div>`;
  el.classList.remove("show");
  void el.offsetWidth;
  el.classList.add("show");
  setTimeout(() => typeof sfx == "function" && sfx("win"), CFG.motion ? 650 : 0);
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), CFG.motion ? 3600 : 2600);
}

// ---------- trilha de episódios no topo (como a temporada está indo) ----------
function hudTrack() {
  if (!S || !S.hist || !S.hist[S.me]) return "";
  const n = Math.max(8, S.ep + 1),
    h = S.hist[S.me];
  let o = "";
  for (let i = 0; i < n; i++) {
    const p = h[i],
      last = i == n - 1;
    o += `<i class="${p ? "p " + p : ""}${i == S.ep ? " now" : ""}${last ? " fin" : ""}" title="${last ? "Grande Final" : "Episódio " + (i + 1)}${p ? ": " + p : ""}">${last ? "♛" : p ? LB[p].replace("t3", "3") : ""}</i>`;
  }
  return `<span class=htrk aria-label="progresso da temporada">${o}</span>`;
}

// ---------- coroação em duas etapas: cerimônia no palco, depois os resultados ----------
let CRW = "";
function crownRes() {
  // 4.0: um único encerramento (flow4.js); o HTML antigo fica só de reserva
  if (typeof flowEnd == "function" && S && S.win != null) return flowEnd(S.win, S.ru);
  gm("full");
  A.innerHTML = CRW;
}
{
  const cr0 = crown;
  crown = function (w, l) {
    // 3.1: um aviso de fofoca da Werk Room que ainda esteja na tela não pode invadir a coroação
    TOAST = null;
    cr0(w, l);
    CRW = A.innerHTML;
    // 4.0: se a coroação cinematográfica já aconteceu, ela é a cerimônia; vamos direto ao encerramento
    if (typeof FLOW != "undefined" && FLOW.cut == "crown") {
      FLOW.cut = null;
      return crownRes();
    }
    const q = Q[w],
      me = w == S.me;
    gm("dock");
    A.innerHTML = `<div class=dhd>👑 A coroação</div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
    sfx("roll");
    seq([
      [700, (e) => ap(e, `<p class=sub>Madame Lantejoula: “Com vocês, a Superstar desta temporada é…”</p>`)],
      [
        1500,
        (e) => {
          ap(
            e,
            `<div class="crw pop">${av(q, 120, 1)}<div><h1><span>${q.n}</span></h1><p>${me ? "<b>VOCÊ VENCEU A TEMPORADA!</b> Agora é brilhar até entrar para a história, querida." : S.me == l ? "Você foi vice-campeã. Que final!" : "Coroada sob chuva de glitter."}</p><p class=sub>“${q.c}”</p></div></div>`,
          );
          sfx("fan");
          fxFlash("#ffd24a", 0.55);
          fxHype(6);
          if (WD) confetti(WD, 90);
        },
      ],
      [
        900,
        () => {
          $("#nb").innerHTML = `<button class=btn onclick=crownRes()>📜 Resultados e prêmios</button><button class="btn ghost" onclick=pick()>💋 Nova temporada</button>`;
        },
      ],
    ]);
  };
}

// ---------- copiar resumo (antes falhava sem aviso) ----------
cpy = function () {
  const w = Q.reduce((a, b) => (S.pts[b.id] > S.pts[a.id] ? b : a)),
    t = `Drag Superstar Brasil · ${snLbl()}\nMinha queen: ${Q[S.me].n} (${S.pts[S.me]} pts, ${S.stars[S.me]} estrelas)\nMais pontos: ${w.n} (${S.pts[w.id]})${typeof arcOf == "function" && arcOf() ? "\nNarrativa: " + ARC[arcOf()].n : ""}`,
    ok = () => toast("Resumo copiado! Cole onde quiser.", "📋"),
    fb = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = t;
        ta.style.cssText = "position:fixed;opacity:0;top:0";
        document.body.appendChild(ta);
        ta.select();
        const r = document.execCommand("copy");
        ta.remove();
        r ? ok() : toast("Não deu para copiar automaticamente.", "⚠️");
      } catch (e) {
        toast("Não deu para copiar automaticamente.", "⚠️");
      }
    };
  try {
    navigator.clipboard.writeText(t).then(ok, fb);
  } catch (e) {
    fb();
  }
};

// ---------- entrada das telas ----------
{
  const gm0 = gm;
  gm = function (md) {
    const prev = GMODE;
    gm0(md);
    if (A && (md != prev || md == "full")) {
      A.classList.remove("in");
      void A.offsetWidth;
      A.classList.add("in");
    }
  };
  const wk0 = werk;
  werk = function () {
    wk0();
    setTimeout(epCard, CFG.motion ? 820 : 0);
  };
}
