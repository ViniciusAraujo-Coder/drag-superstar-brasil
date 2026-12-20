// ================= HISTÓRIA 3.8 · autoridade da competição, crônica, cutscenes e narrativa =================
// Carrega por ÚLTIMO e passa a ser a única fonte de verdade para:
//  • o veredito do lip sync (fica / sai / Brilho Duplo / Apagão Duplo): S.vd, decidido UMA vez, no fim da dublagem;
//  • a frequência dos eventos especiais (no máximo 1 Brilho Duplo e 1 Apagão Duplo por temporada): S.cs;
//  • o que a interface pode mostrar: os resultados do episódio ficam guardados em S.pend até serem anunciados;
//  • a crônica da temporada (S.chr), usada no Diário, no "Anteriormente", nas reações, nos conselhos e na final.
// Regras da contagem (temporada clássica: episódios 0..6 + final):
//  • cada episódio normal elimina exatamente UMA queen (a perdedora do lip sync);
//  • a final aceita 3 ou 4 finalistas; Brilho Duplo só acontece se ainda couber na final, Apagão Duplo só se sobrar gente;
//  • o Retorno é bloqueado quando faria a final passar de 4.

const syIn = (i) => !!(S && S.qs && S.qs.includes(i));
const syNm = (i) => (i === "host" ? "Madame" : Q[i] ? nm1(i) : "?");
const syCl = (v, a, b) => Math.max(a, Math.min(b, v));
const syCS = () => (S.cs = S.cs || { dx: null, ds: null });
const syF = (s, m) => String(s).replace(/\{(\w+)\}/g, (_, k) => (m[k] != null ? m[k] : ""));
const syEpN = (ep) => (ep >= 7 ? "Grande Final" : "Ep. " + (ep + 1));
const SYDBG = [];
const syLog = (t) => {
  SYDBG.push(t);
  if (SYDBG.length > 200) SYDBG.shift();
};

// ---------- relação de x com y (para escolher falas) ----------
function syRel(x, y) {
  if (x === y || x == null || y == null) return "neu";
  if (x === S.me || y === S.me) {
    const o = x === S.me ? y : x;
    if ((S.rom[o] || 0) >= 70) return "rom";
    if (S.riv === o || S.rel[o] < 220) return "riv";
    if (S.ally[o] || S.rel[o] > 650) return "ally";
    return "neu";
  }
  const has = (L) => (L || []).some((p) => p.includes(x) && p.includes(y));
  if (S.hd && S.hd.includes(x) && S.hd.includes(y)) return "rom";
  return has(S.pa) ? "ally" : has(S.pr) ? "riv" : "neu";
}

// =====================================================================
// 📖 CRÔNICA DA TEMPORADA
// =====================================================================
const SYK = {
  win: ["👑", 2], mywin: ["👑", 3], elim: ["💡", 2], surv: ["💋", 2], ds: ["✨", 3], dx: ["💔", 3], ret: ["🔙", 3],
  exp: ["🚫", 3], des: ["😢", 3], r2f: ["🕊️", 3], f2r: ["💢", 2], riv: ["⚔️", 2], rom: ["💘", 2], ally: ["🤝", 1],
  fav: ["📣", 2], favlost: ["📉", 2], come: ["🔥", 3], arc: ["📺", 2], rivlip: ["⚔️", 3], crown: ["👑", 3], as: ["💄", 2],
};
function syText(e) {
  const a = e.a != null ? Q[e.a].n : "",
    b = e.b != null && Q[e.b] ? Q[e.b].n : "";
  switch (e.k) {
    case "win": return `${a} venceu ${e.c ? "“" + e.c + "”" : "o desafio"}`;
    case "mywin": return `Sua vitória em ${e.c ? "“" + e.c + "”" : "um desafio"}`;
    case "elim": return `${a} perdeu o lip sync para ${b} e apagou a luz`;
    case "as": return `${b} venceu o Lip Sync pelo Legado e escreveu ${a} no batom`;
    case "surv": return `${a} venceu o lip sync contra ${b}${e.n > 1 ? ` (${e.n}º lip sync que sobrevive)` : ""}`;
    case "rivlip": return `Lip sync entre rivais: ${a} venceu ${b}`;
    case "ds": return `BRILHO DUPLO: ${a} e ${b} foram salvas juntas pela Madame`;
    case "dx": return `APAGÃO DUPLO: ${a} e ${b} saíram juntas`;
    case "ret": return `${a} voltou à competição`;
    case "exp": return `${a} foi expulsa da competição`;
    case "des": return `${a} desistiu da competição`;
    case "r2f": return `${a} e ${b} deixaram a rivalidade para trás`;
    case "f2r": return `A amizade entre ${a} e ${b} azedou`;
    case "riv": return `${a} e ${b} viraram rivais declaradas`;
    case "rom": return `Clima de romance entre ${a} e ${b}`;
    case "ally": return `${a} e ${b} fecharam uma aliança`;
    case "fav": return `${a} virou a favorita do público`;
    case "favlost": return `${a} perdeu o posto de favorita do público`;
    case "come": return `${a} deu a volta por cima: do Bottom à vitória`;
    case "arc": return `A edição passou a mostrar ${a} como ${e.x}`;
    case "crown": return `${a} foi coroada a Superstar da Temporada`;
  }
  return e.k;
}
function syChr(k, o) {
  if (!S || !S.qs) return null;
  const L = (S.chr = S.chr || []),
    e = Object.assign({ ep: S.fn ? 7 : S.ep, k }, o || {});
  if (L.some((x) => x.k == e.k && x.ep == e.ep && x.a === e.a && x.b === e.b)) return null;
  e.t = e.t || syText(e);
  e.ic = (SYK[k] || ["✨"])[0];
  e.imp = (SYK[k] || [0, 1])[1];
  L.push(e);
  return e;
}
const syEv = (f) => (S.chr || []).filter(f);
const syOf = (i) => syEv((e) => e.a === i || e.b === i);

// categoria da sua relação com cada queen (para detectar viradas)
const syRC = (i) => {
  const r = S.rel[i];
  return S.riv === i || r < 220 ? "riv" : r > 800 ? "bff" : r > 600 ? "ami" : "neu";
};
const syPK = (p) => p.slice().sort((x, y) => x - y).join("-");
// compara o estado atual com a última foto e registra o que mudou
function syScan() {
  if (!S || !S.qs || !S.rel) return;
  const sn = S.sySnap,
    cur = { qs: S.qs.slice(), rc: {}, rom: {}, al: {}, pa: (S.pa || []).map(syPK), pr: (S.pr || []).map(syPK), riv: S.riv, arc: typeof arcOf == "function" ? arcOf() : null };
  S.qs.forEach((i) => {
    if (i == S.me) return;
    cur.rc[i] = syRC(i);
    cur.rom[i] = (S.rom[i] || 0) >= 70 ? 1 : 0;
    cur.al[i] = S.ally[i] ? 1 : 0;
  });
  if (sn) {
    cur.qs.forEach((i) => {
      if (!sn.qs.includes(i)) syChr("ret", { a: i });
    });
    sn.qs.forEach((i) => {
      if (cur.qs.includes(i)) return;
      const h = S.hist[i] || [];
      if (h.includes("EXP")) syChr("exp", { a: i });
      else if (h.includes("DES")) syChr("des", { a: i });
    });
    if (!S.spec && syIn(S.me))
      Object.keys(cur.rc).forEach((k) => {
        const i = +k,
          a = sn.rc[i],
          b = cur.rc[i];
        if (a == null) return;
        if (a == "riv" && (b == "ami" || b == "bff")) syChr("r2f", { a: S.me, b: i });
        else if ((a == "ami" || a == "bff") && b == "riv") syChr("f2r", { a: S.me, b: i });
        if (!sn.rom[i] && cur.rom[i]) syChr("rom", { a: S.me, b: i });
        if (!sn.al[i] && cur.al[i]) syChr("ally", { a: S.me, b: i });
      });
    if (cur.riv != null && cur.riv !== sn.riv && syIn(cur.riv)) syChr("riv", { a: S.me, b: cur.riv });
    cur.pa.forEach((p) => {
      if (sn.pa.includes(p)) return;
      const [a, b] = p.split("-").map(Number);
      if (!syIn(a) || !syIn(b)) return;
      syChr(sn.pr.includes(p) ? "r2f" : "ally", { a, b });
    });
    cur.pr.forEach((p) => {
      if (sn.pr.includes(p)) return;
      const [a, b] = p.split("-").map(Number);
      if (!syIn(a) || !syIn(b)) return;
      syChr(sn.pa.includes(p) ? "f2r" : "riv", { a, b });
    });
    if (cur.arc && cur.arc != sn.arc && typeof ARC != "undefined" && ARC[cur.arc]) syChr("arc", { a: S.me, x: ARC[cur.arc].ic + " " + ARC[cur.arc].n });
  }
  S.sySnap = cur;
}

// ---------- narrativa estável: uma vez assumida, só muda se outra passar à frente ----------
{
  const ao0 = arcOf;
  arcOf = function () {
    const a = S && S.arc;
    if (!a) return null;
    const cur = S.arcK && a[S.arcK] != null ? S.arcK : null,
      e = Object.entries(a).sort((x, y) => y[1] - x[1]);
    if (!e.length) return null;
    const [k, v] = e[0];
    if (cur) {
      if (k !== cur && v > a[cur]) S.arcK = k; // outra narrativa passou à frente de verdade
      return S.arcK;
    }
    const r = ao0();
    if (r) S.arcK = r;
    return r;
  };
}

// ---------- público: termômetro de fama com continuidade ----------
function syFavTick(ep) {
  if (!S || !S.qs || !S.fame) return;
  const H = (S.fameH = S.fameH || {});
  const snap = {};
  S.qs.forEach((i) => (snap[i] = Math.round(S.fame[i] || 0)));
  H[ep] = snap;
  const fav = S.qs.slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0))[0],
    old = S.favQ;
  if (fav == null) return;
  // a favorita só troca quando a nova passa com folga (evita vai-e-volta por 1 ponto)
  // desafiante precisa liderar 2 semanas seguidas (ou abrir 8+ de vantagem) para tomar o posto
  const gap = fav !== old && old != null ? (S.fame[fav] || 0) - (S.fame[old] || 0) : 0;
  if (gap >= 3) S.favC = S.favC && S.favC[0] == fav && S.favC[2] != ep ? [fav, S.favC[1] + 1, ep] : S.favC && S.favC[0] == fav ? S.favC : [fav, 1, ep];
  else S.favC = null;
  if (old == null || !syIn(old) || (gap >= 3 && (gap >= 8 || (S.favC && S.favC[1] >= 2)))) {
    S.favC = null;
    if (fav !== old) {
      syChr("fav", { a: fav });
      if (old != null && syIn(old)) syChr("favlost", { a: old });
      S.favQ = fav;
      (S.favH = S.favH || []).push([ep, fav]);
    }
  }
}
const syFamePrev = (i) => {
  const H = S.fameH || {},
    ks = Object.keys(H).map(Number).sort((a, b) => b - a),
    k = ks.find((x) => x < (S.ep || 0));
  return k != null && H[k] && H[k][i] != null ? H[k][i] : null;
};

// =====================================================================
// 🙈 SEM SPOILERS: o resultado do episódio só aparece depois do anúncio
// =====================================================================
{
  const r0 = run;
  run = function (perf) {
    const before = {};
    (S.qs || []).forEach((i) => (before[i] = S.pts[i] || 0));
    const out = r0.apply(this, arguments);
    try {
      syHold(before);
    } catch (e) {
      console.error("[story] hold", e);
    }
    return out;
  };
}
function syHold(before) {
  const ep = S.ep,
    P2 = { ep, h: {}, p: {} };
  S.qs.forEach((i) => {
    const h = S.hist[i];
    if (h && h[ep] != null) {
      P2.h[i] = h[ep];
      h.length = Math.min(h.length, ep);
    }
    P2.p[i] = (S.pts[i] || 0) - (before[i] || 0);
    S.pts[i] = before[i] || 0;
  });
  S.pend = P2;
  syRunRec();
}
function syReveal() {
  const P2 = S && S.pend;
  if (!P2) return;
  S.pend = null;
  Object.keys(P2.h).forEach((k) => {
    const h = (S.hist[+k] = S.hist[+k] || []);
    if (h[P2.ep] == null) h[P2.ep] = P2.h[k];
  });
  Object.keys(P2.p).forEach((k) => (S.pts[+k] = (S.pts[+k] || 0) + P2.p[k]));
  try {
    syAfterReveal(P2.ep);
  } catch (e) {
    console.error("[story] reveal", e);
  }
  typeof hudR == "function" && hudR();
}
function syAfterReveal(ep) {
  const e = ce();
  if (!e.f) {
    const w = (S.ord || []).find((i) => S.hist[i] && S.hist[i][ep] == "WIN");
    if (w != null) {
      syChr(w == S.me ? "mywin" : "win", { a: w, c: e.t });
      const prev = S.hist[w].slice(0, ep).filter((x) => x == "BOTTOM").length;
      if (prev >= 1 && S.hist[w].slice(Math.max(0, ep - 3), ep).includes("BOTTOM")) syChr("come", { a: w });
    }
  }
  syFavTick(ep);
  syScan();
}
// o anúncio acontece no fim do painel (antes do lip sync) e na coroação
{
  const ls0 = lsyn;
  lsyn = function () {
    syReveal();
    return ls0.apply(this, arguments);
  };
  const cr0 = crown;
  crown = function (w, l) {
    syReveal();
    try {
      if (S.hist[w] && S.hist[w][S.ep] == "3º") S.hist[w][S.ep] = "TOP2";
      syChr("crown", { a: w });
    } catch (e) {}
    return cr0.apply(this, arguments);
  };
}
// a ordem das conversas da final não entrega a classificação
finale = function () {
  gm("dock");
  const fs = S.qs.slice().sort(() => Math.random() - 0.5),
    four = fs.length >= 4;
  S.fin = { q: fs, k: -1, four };
  scene("line", { ids: fs }, 1);
  typeof auScene == "function" && auScene("ftalk");
  A.innerHTML = `<div class=dhd>👑 A Grande Final · ${four ? "TOP 4" : "TOP 3"}</div><p class=sm>Antes do veredito, a Madame Lantejoula relembra a temporada e conversa com cada finalista.</p><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  const R2 = syRetro(),
    st = R2.map((x, k) => [k ? 1700 : 700, (el) => (x.card ? ap(el, x.card) : (say("host", x.t, 1), ap(el, `<p class=sm><b>Madame Lantejoula:</b> ${x.t}</p>`)))]);
  st.push([1200, () => ($("#nb").innerHTML = '<button class=btn onclick=finTalk()>💬 Começar as conversas</button>')]);
  seq(st);
};
// a retrospectiva da Madame usa o que de fato aconteceu
function syRetro() {
  const C = S.chr || [],
    out = [],
    fin = S.qs.map((i) => Q[i].n.split(" ")[0]).join(", ");
  out.push({ t: P(["Que temporada, queridas. Antes de coroar alguém, eu quero olhar para trás.", "Chegamos ao fim. E que caminho foi esse até aqui.", "Antes da coroa, um minuto de memória. Esta temporada merece."]) });
  const pick = [];
  const add = (f, n) => C.filter(f).slice(0, n || 1).forEach((e) => !pick.includes(e) && pick.push(e));
  add((e) => e.k == "ds");
  add((e) => e.k == "dx");
  add((e) => e.k == "ret");
  add((e) => e.k == "exp" || e.k == "des");
  add((e) => e.k == "come");
  add((e) => e.k == "r2f", 1);
  add((e) => e.k == "rivlip", 1);
  add((e) => e.k == "favlost", 1);
  const shown = pick.slice(0, 3);
  if (shown.length) {
    out.push({ t: P(["Tivemos de tudo nesta temporada:", "Vocês me deram momentos que eu não vou esquecer:", "Olha só o que vivemos juntas:"]) });
    shown.forEach((e) => out.push({ card: syCard(e) }));
  } else out.push({ t: "Uma temporada de trabalho duro, sem atalhos. Cada uma aqui conquistou o seu lugar." });
  out.push({ t: `${fin}: vocês sobreviveram a tudo isso. Agora, uma a uma, vamos conversar.` });
  return out;
}

// =====================================================================
// ⚖️ VEREDITO ÚNICO DO LIP SYNC
// =====================================================================
let SYVS = null; // soma dos rounds da dublagem atual
{
  const v0 = wVS;
  wVS = function (ra, rb) {
    if (SYVS) {
      SYVS.a += +ra || 0;
      SYVS.b += +rb || 0;
      SYVS.n++;
    }
    return v0.apply(this, arguments);
  };
  const d0 = dols;
  dols = function () {
    SYVS = { a: 0, b: 0, n: 0, ls: (S.ls || []).slice() };
    S.vd = null;
    const r = d0.apply(this, arguments);
    try {
      syFaceoff();
    } catch (e) {}
    return r;
  };
  const le0 = wLipEnd;
  wLipEnd = function (w, l) {
    let t = 0;
    try {
      t = syVerdict(w, l);
    } catch (e) {
      console.error("[story] verdict", e);
    }
    if (!t) return le0.apply(this, arguments);
    syVerdictUI(t, w, l);
  };
}
// quantas finalistas sobrariam se este episódio eliminar só uma
const syF1 = () => S.qs.length - 1 - Math.max(0, 6 - S.ep);
function syAllowed(t) {
  if (!S || ce().f || S.as || S.fn) return false;
  const C = syCS(),
    F1 = syF1(),
    n = S.qs.length;
  const near = (k) => C[k] != null && Math.abs(S.ep - C[k]) < 3; // um choque de cada vez: ds e dx nunca colados
  if (t == "ds") return C.ds == null && !near("dx") && F1 + 1 <= 4 && n >= 5;
  if (t == "dx") return C.dx == null && !near("ds") && F1 - 1 >= 3 && n >= 6;
  return true;
}
function syDecide(w, l, aw, al) {
  const ep = S.ep,
    F1 = syF1(),
    lo = Math.min(aw, al),
    hi = Math.max(aw, al),
    d = Math.abs(aw - al),
    short = F1 < 3,
    myGood = S.ls.includes(S.me) && S.lpPerf != null && S.lpPerf >= 60;
  if (ep < 1 || ep > 5) return 0;
  // ✨ Brilho Duplo: as duas foram brilhantes e quase empatadas (ou a temporada perdeu gente fora do palco)
  if (syAllowed("ds") && ((lo >= 66 && d <= 7 && Math.random() < 0.55) || (short && lo >= 54 && d <= 12 && Math.random() < 0.7))) return "ds";
  // 💔 Apagão Duplo: as duas foram fracas e ainda sobra gente para a final
  if (syAllowed("dx") && !myGood && hi <= 54 && Math.random() < 0.5) return "dx";
  return 0;
}
function syVerdict(w, l) {
  if (!S || ce().f || S.as || S.smk || S.fn) return 0;
  const ls = S.ls || [];
  if (!ls.includes(w) || !ls.includes(l) || w === l) return 0;
  let aw = 60,
    al = 60;
  if (SYVS && SYVS.n) {
    const A1 = SYVS.a / SYVS.n,
      B1 = SYVS.b / SYVS.n;
    aw = ls[0] === w ? A1 : B1;
    al = ls[0] === w ? B1 : A1;
  }
  const t = syDecide(w, l, aw, al);
  S.vd = { ep: S.ep, t, w, l, aw: Math.round(aw), al: Math.round(al) };
  syLog(`veredito ep${S.ep + 1}: ${t || "normal"} (${Q[w].n} ${Math.round(aw)} × ${Q[l].n} ${Math.round(al)}) F1=${syF1()}`);
  return t;
}
function syVerdictUI(t, w, l) {
  const st = $("#st"),
    pans = st ? st.querySelectorAll(".pan.pop") : [],
    last = pans[pans.length - 1];
  if (last)
    last.innerHTML =
      t == "ds"
        ? `<div class=row style=justify-content:center>${av(Q[w], 64)}${av(Q[l], 64)}</div><h3>✋ A Madame Lantejoula levanta a mão e pede silêncio…</h3><p class=sm>“Eu tomei minha decisão… e ela não é a que vocês esperam.”</p>`
        : `<div class=row style=justify-content:center>${av(Q[w], 64, 2)}${av(Q[l], 64, 2)}</div><h3>😶 A Madame Lantejoula fica em silêncio por um longo tempo…</h3><p class=sm>“Eu esperei uma sobrevivente esta noite. Ela não apareceu.”</p>`;
  if (WD)
    [w, l].forEach((i) => {
      const e = WD.ents.find((x) => x.id === i);
      if (e) {
        e.auto = null;
        e.jy = 0;
        e.pose = 0;
        e.mov = 0;
        e.dir = 0;
        if (e.bx != null) e.x = e.bx;
        e.emo = () => (t == "ds" ? "😳" : "😨");
      }
    });
  typeof sfx == "function" && sfx("roll");
  setTimeout(() => {
    const nb = $("#nb");
    if (nb) nb.innerHTML = `<button class=btn onclick=fv()>${t == "ds" ? "✨" : "💔"} Ouvir a decisão</button>`;
  }, 0);
}
// a eliminação obedece ao veredito: quem vence o lip sync NUNCA sai.
// Brilho Duplo = as duas venceram (ninguém sai); Apagão Duplo = nenhuma venceu (as duas saem, sem vencedora anunciada)
evt = function (w, l) {
  const ls = (S.ls || []).slice();
  if (!ls.includes(w) || !ls.includes(l) || w === l) {
    syLog(`evt: par inválido (${w},${l}); usando o lip sync ${ls}`);
    w = ls[0];
    l = ls[1];
  }
  let t = 0;
  const vd = S.vd;
  if (vd && vd.ep === S.ep && !vd.used && vd.w === w && vd.l === l) {
    t = vd.t;
    vd.used = 1;
  }
  if (t && !syAllowed(t)) t = 0;
  if (t) syCS()[t] = S.ep;
  return elim(w, l, t);
};
// o Retorno não pode estourar a final; o Top 4 nasce da contagem real
function syTop4() {
  if (!S || !S.qs || S.fn) return;
  const F = S.qs.length - Math.max(0, 7 - S.ep);
  S.top4 = F >= 4 ? 1 : 0;
  S.t4ep = S.ep;
}
{
  const nx9 = nxt;
  nxt = function () {
    try {
      syReveal();
      syScan();
    } catch (e) {}
    let blk = 0;
    try {
      const e1 = S.ep + 1,
        F = S.qs.length + 1 - Math.max(0, 7 - e1);
      if (!S.rt && !S.as && e1 >= 3 && e1 <= 4 && F > 4) {
        blk = 1;
        S.rt = 1;
        syLog(`retorno bloqueado no ep${e1 + 1}: a final teria ${F}`);
      }
    } catch (e) {}
    const r = nx9.apply(this, arguments);
    if (blk && S.rt === 1 && !S.syRet) S.rt = 0; // pode tentar de novo no episódio seguinte
    try {
      syTop4();
      syGApply();
    } catch (e) {}
    return r;
  };
  const rt0 = retorno;
  retorno = function () {
    S.syRet = 1;
    return rt0.apply(this, arguments);
  };
}

// =====================================================================
// 🎬 ELIMINAÇÃO, BRILHO DUPLO E APAGÃO DUPLO
// =====================================================================
const SYL = {
  dsHost: [
    "Eu vi duas artistas dublando como se fosse a final. E eu me recuso a mandar qualquer uma de vocês para casa.",
    "Não houve diferença entre vocês. Nem um segundo. Seria um crime escolher.",
    "Esta noite o palco pegou fogo duas vezes. E fogo não se apaga.",
  ],
  dsShort: "Esta temporada já perdeu gente demais fora do palco. Hoje o palco decide: ninguém sai.",
  dsBig: "✨ BRILHO DUPLO ✨",
  dsAlly: ["{a} ficou! Eu gritei tanto que perdi a voz!", "Minha amiga {a} ainda tá aqui! Obrigada, Madame!", "Eu chorei, gente. {a} merecia demais."],
  dsRiv: ["Sério? As duas? Agora eu vou ter que vencer a {a} de novo?", "Brilho Duplo pra {a}… a Madame tá boazinha demais hoje.", "Eu respeito. Mas não gostei."],
  dsStrat: ["Ninguém saiu… então a próxima semana vai ser sangrenta.", "Uma vaga a menos na final. Isso muda tudo.", "Agora qualquer uma de nós pode ser a próxima. Inclusive eu."],
  dsNeu: ["Eu nunca vi isso acontecer! Tô arrepiada!", "Que lip sync, gente. As duas mereceram.", "Isso vai virar meme amanhã. Lindo."],
  dsPairAlly: ["Juntas até o fim, {b}!", "Eu sabia que a gente ia sair dessa juntas, {b}."],
  dsPairRiv: ["Não pensa que isso faz da gente amigas, {b}.", "Salvas juntas… que ironia, né, {b}?"],
  dsPairNeu: ["Obrigada por esse lip sync, {b}. Foi histórico.", "{b}, você me fez dar o meu melhor."],
  dxHost: [
    "Eu esperei que uma de vocês tomasse aquele palco. Nenhuma tomou.",
    "Isso não é castigo. É padrão. E esta noite nenhuma das duas alcançou.",
  ],
  dxRule: "Isso aconteceu uma vez nesta temporada. E só uma.",
  dxShock: ["As DUAS? Meu Deus…", "Eu tô tremendo. Isso pode acontecer com qualquer uma.", "Ninguém respira nessa sala agora.", "A Madame não está brincando."],
  goAlly: ["Eu vou sentir tanto a sua falta, {a}…", "Leva um pedaço de mim, {a}. E volta logo.", "Sem a {a} essa Werk Room vai ficar fria."],
  goRiv: ["Uma a menos. Não vou fingir que tô triste.", "Tchau, {a}. O espelho agora é meu.", "Eu avisei que ia ser assim, {a}."],
  goNeu: ["Vai fazer falta, {a}.", "Que pena, {a} tinha muito pra mostrar.", "Força, {a}. A estrada continua lá fora."],
  winRiv: ["Sorte de principiante.", "Hoje foi dela. Só hoje.", "Os jurados estavam generosos."],
  winAlly: ["Eu sabia! EU SABIA!", "Minha amiga arrasou! Merecido!", "Essa vitória é nossa também!"],
};
function syReact(kind, subj, n) {
  const others = S.qs.filter((x) => !subj.includes(x) && x != S.me).sort(() => Math.random() - 0.5),
    out = [];
  for (const x of others) {
    if (out.length >= (n || 3)) break;
    const rs = subj.map((y) => syRel(x, y)),
      a = subj[rs.indexOf("ally")] ?? subj[rs.indexOf("rom")] ?? subj[rs.indexOf("riv")] ?? subj[0],
      cat = rs.includes("ally") || rs.includes("rom") ? "Ally" : rs.includes("riv") ? "Riv" : null;
    let pool;
    if (kind == "ds") pool = cat ? SYL["ds" + cat] : out.length == 1 ? SYL.dsStrat : SYL.dsNeu;
    else if (kind == "dx") pool = SYL.dxShock;
    else pool = cat ? SYL["go" + cat] : SYL.goNeu;
    // 4.0: duas queens não repetem a mesma frase na mesma tela
    const used = out.map((o) => o[2]),
      fresh = pool.filter((p) => !used.includes(p));
    const ln = P(fresh.length ? fresh : pool);
    out.push([x, syF(ln, { a: nm1(a), me: nm1(S.me) }), ln]);
  }
  return out;
}
const syFeed = (L) => `<div class=feed>${L.map(([i, t]) => `<p><span>${av(Q[i], 30)}</span><span><b>${Q[i].n}:</b> ${t}</span></p>`).join("")}</div>`;
{
  const el0 = elim;
  elim = function (w, l, t) {
    syReveal();
    const ls = (S.ls || []).slice();
    const r = el0.apply(this, arguments);
    try {
      syAfterElim(w, l, t, ls);
    } catch (e) {
      console.error("[story] elim", e);
    }
    return r;
  };
}
function syAfterElim(w, l, t, ls) {
  const [a, b] = ls;
  if (t == "ds") {
    syChr("ds", { a, b });
    // as duas venceram o lip sync: as duas somam uma vitória de dublagem
    const sv2 = (S.lsw = S.lsw || {});
    [a, b].forEach((i) => (sv2[i] = (sv2[i] || 0) + 1));
    syDsCons(a, b);
    return syDsScene(a, b);
  }
  if (t == "dx") {
    syChr("dx", { a, b });
    return syDxScene(a, b);
  }
  if (t == "as") {
    syChr("as", { a: l, b: w });
    return;
  }
  // eliminação normal: registra, conta a sobrevivência e troca as reações genéricas
  syChr("elim", { a: l, b: w });
  const sv = (S.lsw = S.lsw || {});
  sv[w] = (sv[w] || 0) + 1;
  syChr("surv", { a: w, b: l, n: sv[w] });
  if (syRel(w, l) == "riv") syChr("rivlip", { a: w, b: l });
  (S.lph = S.lph || []).push([a, b, S.ep, w]);
  const f = A.querySelector(".feed");
  if (f) {
    const L = syReact("elim", [l], 2),
      wn = (S.hist[l] || []).filter((x) => x == "WIN").length;
    if (wn >= 2) L.unshift(["host", `Uma queen com ${wn} vitórias indo para casa. Isso mostra o nível desta temporada.`]);
    f.outerHTML = `<div class=feed>${L.map(([i, tx]) => (i === "host" ? `<p><span>🎙️</span><span><b>Madame Lantejoula:</b> ${tx}</span></p>` : `<p><span>${av(Q[i], 30)}</span><span><b>${Q[i].n}:</b> ${tx}</span></p>`)).join("")}</div>`;
  }
}
// consequências reais do Brilho Duplo
function syDsCons(a, b) {
  [a, b].forEach((i) => (S.fame[i] = Math.min(100, (S.fame[i] || 50) + 6)));
  if (a == S.me || b == S.me) {
    const o = a == S.me ? b : a;
    S.rel[o] = syCl(S.rel[o] + 120, 0, 1000);
    S.mo = Math.min(100, S.mo + 10);
  } else if (syRel(a, b) == "neu" && Math.random() < 0.6) (S.pa = S.pa || []).push([a, b]);
  lg(-1, `📣 Nas redes, o Brasil só fala do Brilho Duplo de ${Q[a].n} e ${Q[b].n}.`);
}
function syDsScene(a, b) {
  const me = [a, b].includes(S.me),
    o = a == S.me ? b : a,
    vd = S.vd || {},
    C = syCS(),
    lost = syEv((e) => e.k == "exp" || e.k == "des").length;
  scene("dsave", { ls: [a, b] }, 1);
  A.innerHTML = `<div class=dhd>✨ Brilho Duplo</div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  const ex = lost && syF1() < 3 ? SYL.dsShort : P(SYL.dsHost),
    pr = syRel(a, b),
    pl = syF(P(pr == "ally" || pr == "rom" ? SYL.dsPairAlly : pr == "riv" ? SYL.dsPairRiv : SYL.dsPairNeu), { b: nm1(b) }),
    R2 = syReact("ds", [a, b], 3),
    cut = typeof FLOW != "undefined" && FLOW.cut == "ds",
    st = [
      [900, (el) => ap(el, `<p class=sub>🥁 A Madame Lantejoula se levanta. Ninguém respira.</p>`)],
      [1800, (el) => (say("host", ex, 1), ap(el, `<p class=sm><b>Madame Lantejoula:</b> “${ex}”</p>`))],
      [
        2000,
        (el) => {
          ap(el, `<div class="pan pop sybig"><div class=row style=justify-content:center>${av(Q[a], 90, 1)}${av(Q[b], 90, 1)}</div><h2>${SYL.dsBig}</h2><h3>Vocês duas venceram este lip sync. ${Q[a].n} e ${Q[b].n}, fiquem e brilhem!</h3>${vd.aw ? `<p class=sm>Notas da dublagem: ${Math.round(Math.max(vd.aw, vd.al))} × ${Math.round(Math.min(vd.aw, vd.al))} · a Madame só fez isso uma vez nesta temporada.</p>` : ""}</div>`);
          if (WD) WD.syGo = 1;
          typeof sfx == "function" && sfx("fan");
        },
      ],
      [1600, (el) => (say(a, pl, 1), ap(el, syFeed([[a, pl]])))],
      [1500, (el) => (R2.forEach(([i, t], k) => say(i, t, 300 + k * 1400)), ap(el, syFeed(R2)))],
      [
        1200,
        (el) => {
          ap(el, `<p class=sm>📖 Momento registrado no Diário da Temporada.</p>`);
          const nb = $("#nb");
          if (S.spec || !syIn(S.me)) return (nb.innerHTML = '<button class=btn onclick=untuck()>🍷 Bastidores</button>');
          nb.innerHTML = me
            ? `<p class=sm>Você e ${Q[o].n} sobreviveram juntas. Como você reage?</p><div class=row><button class="btn sm" onclick="syDsPick(3)">🤗 Abraçar ${nm1(o)}</button><button class="btn sm" onclick="syDsPick(4)">🙏 Agradecer à Madame</button><button class="btn sm" onclick="syDsPick(5)">😤 “Eu merecia vencer sozinha”</button></div>`
            : `<p class=sm>Como você reage ao Brilho Duplo?</p><div class=row><button class="btn sm" onclick="syDsPick(0)">🎉 Comemorar com elas</button><button class="btn sm" onclick="syDsPick(1)">😒 Revirar os olhos</button><button class="btn sm" onclick="syDsPick(2)">🤔 Fazer as contas</button></div>`;
        },
      ],
    ];
  // 4.0: a cutscene já mostrou o anúncio; aqui ficam só as reações e a escolha
  if (cut) {
    st.splice(0, 3);
    if (WD) WD.syGo = 1;
    st[0][0] = 500;
  }
  seq(st);
}
function syDsPick(k) {
  const c = (S.chr || []).filter((e) => e.k == "ds").slice(-1)[0];
  if (!c) return untuck();
  const [a, b] = [c.a, c.b],
    o = a == S.me ? b : a,
    rr = (i, d) => (S.rel[i] = syCl(S.rel[i] + d, 0, 1000));
  if (k == 0) {
    rr(a, 50);
    rr(b, 50);
    S.mo = Math.min(100, S.mo + 3);
    say(S.me, "Isso é histórico! Vem cá, vocês duas!", 1);
    lg(a, "Obrigada por comemorar com a gente!");
  } else if (k == 1) {
    rr(a, -40);
    rr(b, -40);
    S.fame[S.me] = Math.min(100, S.fame[S.me] + 3);
    say(S.me, "Ah, pronto. Agora todo mundo é salvo?", 1);
    lg(P([a, b]), "Eu vi você revirando os olhos.");
  } else if (k == 2) {
    S.prep = Math.min(30, (S.prep || 0) + 4);
    say(S.me, "Uma vaga a menos. Semana que vem eu preciso brilhar mais.", 1);
    lg(-1, "🤔 Você já está pensando na próxima prova (+4 de ensaio).");
  } else if (k == 3) {
    rr(o, 100);
    S.mo = Math.min(100, S.mo + 6);
    say(S.me, `${nm1(o)}, a gente fez história!`, 1);
    lg(o, "Nunca vou esquecer essa noite com você.");
  } else if (k == 4) {
    S.fame[S.me] = Math.min(100, S.fame[S.me] + 4);
    say(S.me, "Obrigada, Madame. Eu não vou desperdiçar essa chance.", 1);
  } else {
    S.fame[S.me] = Math.min(100, S.fame[S.me] + 5);
    rr(o, -80);
    say(S.me, "Com todo respeito… eu merecia vencer sozinha.", 1);
    lg(o, "Ah, é? Então semana que vem a gente vê.");
  }
  setTimeout(untuck, 900);
}
function syDxScene(a, b) {
  const pl = [a, b].includes(S.me),
    R2 = syReact("dx", [a, b], 3),
    hx = P(SYL.dxHost),
    cut = typeof FLOW != "undefined" && FLOW.cut == "dx";
  // 4.0: depois da cutscene, as duas já saíram: o palco fica só com quem segue
  scene(cut ? "elim" : "dxout", cut ? { gone: [], ls: [a, b], t: "dx" } : { ls: [a, b] }, 1);
  A.innerHTML = `<div class=dhd>💔 Apagão Duplo</div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  const st = [
    [900, (el) => ap(el, `<p class=sub>As luzes do palco baixam devagar…</p>`)],
    [1800, (el) => (say("host", hx, 1), ap(el, `<p class=sm><b>Madame Lantejoula:</b> “${hx}”</p>`))],
    [
      1900,
      (el) => {
        ap(el, `<div class="pan pop"><div class=row style=justify-content:center>${[a, b].map((i) => `<div class=gray>${av(Q[i], 90, 2)}</div>`).join("")}</div><h3>Nenhuma de vocês venceu este lip sync. ${Q[a].n} e ${Q[b].n}, <b>apaguem a luz</b>.</h3><p class=sm>${SYL.dxRule}</p>${[a, b].map((i) => (i == S.me ? "" : `<p class=sm>“${Q[i].b}”</p>`)).join("")}</div>`);
        if (WD) WD.syGo = 1;
      },
    ],
    [1600, (el) => (R2.forEach(([i, t], k) => say(i, t, 300 + k * 1300)), ap(el, syFeed(R2)))],
    [1000, () => ($("#nb").innerHTML = pl ? "<button class=btn onclick=over()>Ver minha jornada</button>" : "<button class=btn onclick=untuck()>🍷 Bastidores</button>")],
  ];
  if (cut) {
    st.splice(0, 3);
    st[0][0] = 500;
  }
  seq(st);
}
// cenas: as duas na frente, o elenco reagindo atrás, a Madame à esquerda
SCENES.dsave = function (o) {
  const [a, b] = o.ls,
    back = S.qs.filter((i) => i != a && i != b),
    n = back.length,
    react = (i) => {
      const r = [a, b].map((y) => syRel(i, y));
      return r.includes("ally") || r.includes("rom") ? "😍" : r.includes("riv") ? "😒" : P(["😮", "🤯", "👏"]);
    };
  const ents = back
    .map((i, k) => {
      const em = react(i);
      return qE(i, { x: lineX(n, k, 26), y: 92, dir: 0, fixed: 1, emo: () => (WD && WD.syGo ? em : "😶"), auto: (e, dt, W) => (e.jy = W.syGo && em != "😒" ? Math.abs(Math.sin((W.t + k) * 6)) * 3 : 0) });
    })
    .concat([a, b].map((i, k) => qE(i, { x: k ? 186 : 134, y: 134, dir: 0, fixed: 1, tag: 1, emo: () => (WD && WD.syGo ? "🎉" : "🙏"), auto: (e, dt, W) => {
      if (W.syGo) {
        e.pose = 3;
        e.jy = Math.abs(Math.sin(W.t * 7 + k)) * 5;
      }
    } })))
    .concat([{ id: "host", q: { o: JG[0].o }, x: 44, y: 124, dir: 2, fixed: 1, tag: 1, name: "Madame Lantejoula" }]);
  world({
    kind: "dsave",
    cine: 1,
    bg: bgStage,
    fx: fxStage,
    top: topStage,
    spots: (W) => (W.syGo ? [[134, 134, "#ffd24a"], [186, 134, "#ffd24a"]] : [[160, 134, "#9aa0c8"]]),
    ents,
    tick: (W, dt) => {
      if (W.syGo && !W.syBoom) {
        W.syBoom = 1;
        W.flash = 0.35;
        confetti(W, 90);
        typeof fxHype == "function" && fxHype(4);
      }
      if (W.syGo && Math.random() < dt * 10) confetti(W, 1);
    },
  });
};
SCENES.dxout = function (o) {
  const [a, b] = o.ls,
    back = S.qs.filter((i) => i != a && i != b),
    n = back.length;
  const ents = back
    .map((i, k) => qE(i, { x: lineX(n, k, 26), y: 92, dir: 0, fixed: 1, emo: () => (WD && WD.syGo ? P(["😱", "😨"]) : "😶") }))
    .concat([a, b].map((i, k) => qE(i, { x: k ? 180 : 140, y: 134, dir: 0, fixed: 1, tag: 1, emo: () => "😢" })))
    .concat([{ id: "host", q: { o: JG[0].o }, x: 44, y: 124, dir: 2, fixed: 1, tag: 1, name: "Madame Lantejoula" }]);
  world({
    kind: "dxout",
    cine: 1,
    bg: bgStage,
    fx: fxStage,
    top: topStage,
    spots: () => [[160, 134, "#6a7bd8"]],
    ents,
    tick: (W, dt) => {
      if (W.syGo && !W.syOut) {
        W.syOut = 1;
        W.ents.forEach((e) => {
          if (e.id === a || e.id === b) {
            e.path = [[e.x, 136], [e.id === a ? -30 : 350, 136]];
            e.spd = 22;
            e.fixed = 0;
            e.fade = 0.25;
          }
        });
        typeof fxShake == "function" && fxShake(2.4, 0.6);
        typeof sfx == "function" && sfx("gasp");
      }
    },
  });
};
// bastidores e confessionário depois de um Brilho Duplo
{
  const ut1 = untuck;
  untuck = function () {
    const r = ut1.apply(this, arguments);
    try {
      const c = (S.chr || []).find((e) => e.k == "ds" && e.ep == S.ep);
      if (c && SCN == "unt") {
        [c.a, c.b].forEach((i, k) => {
          if (i == S.me || !syIn(i)) return;
          say(i, P(["Eu ainda não acredito que as duas ficaram!", "Brilho Duplo, gente! Vou emoldurar esse dia.", "Eu achei que era o meu fim… e virou o meu começo."]), 700 + k * 2200);
        });
      }
    } catch (e) {}
    return r;
  };
  if (typeof confSubj == "function") {
    const cs0 = confSubj;
    confSubj = function () {
      const L = cs0();
      try {
        const c = (S.chr || []).find((e) => (e.k == "ds" || e.k == "dx") && e.ep == S.ep);
        if (c && L.length < 5) {
          const x = c.a == S.me ? c.b : c.b == S.me ? c.a : c.a;
          if (c.k == "ds") L.splice(1, 0, { k: "g", x, t: c.a == S.me || c.b == S.me ? "Sobre o Brilho Duplo" : "Sobre o Brilho Duplo de hoje", ic: "✨" });
        }
      } catch (e) {}
      return L;
    };
  }
}

// =====================================================================
// 📺 "ANTERIORMENTE" + 💋 CARA A CARA DO LIP SYNC
// =====================================================================
const syCard = (e) =>
  `<div class="pan pop syc"><span class=syi>${e.ic}</span><span class=syav>${[e.a, e.b].filter((i) => i != null && Q[i]).map((i) => av(Q[i], 40, e.k == "elim" && i == e.a ? 2 : 0)).join("")}</span><p><small>${syEpN(e.ep)}</small>${e.t}</p></div>`;
function syEpEvents(ep) {
  return (S.chr || [])
    .filter((e) => e.ep == ep && e.k != "ally")
    .sort((a, b) => b.imp - a.imp)
    .slice(0, 5);
}
{
  const wk1 = werk;
  werk = function () {
    try {
      syTop4();
      syScan();
      syGApply();
      if (S && !S.spec && S.ep > 0 && S.rcp !== S.ep && syIn(S.me) && syEpEvents(S.ep - 1).length) return syRecap();
    } catch (e) {
      console.error("[story] werk", e);
    }
    return wk1.apply(this, arguments);
  };
}
function syRecap() {
  S.rcp = S.ep;
  gm("dock");
  const L = syEpEvents(S.ep - 1),
    ids = [...new Set(L.flatMap((e) => [e.a, e.b]).filter((i) => i != null && syIn(i)))].slice(0, 6);
  scene("line", { ids: ids.length ? ids : S.qs.slice(0, 5) }, 1);
  try {
    if (typeof FX != "undefined" && FX.tr) FX.tr.l = "ANTERIORMENTE";
  } catch (e) {}
  typeof auScene == "function" && auScene("recap");
  A.innerHTML = `<div class=dhd>📺 Anteriormente em Drag Superstar Brasil…</div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  const lines = syRecapLines(L);
  seq(
    L.slice(0, 3).map((e) => [1150, (el) => ap(el, syCard(e))])
      .concat([[900, (el) => (lines.forEach(([i, t], k) => say(i, t, 200 + k * 1500)), ap(el, syTeaser()))]])
      .concat([[500, () => ($("#nb").innerHTML = "<button class=btn onclick=werk()>🚪 Entrar na Werk Room</button>")]]),
  );
}
// quem esteve nos acontecimentos comenta
function syRecapLines(L) {
  const out = [];
  L.forEach((e) => {
    if (out.length >= 3) return;
    if ((e.k == "win" || e.k == "mywin") && syIn(e.a) && e.a != S.me) out.push([e.a, P(["Ainda tô nas nuvens com aquela vitória.", "Quero repetir essa semana. E a próxima também.", "Ganhei e já tô com medo de perder o posto."])]);
    if (e.k == "surv" && syIn(e.a) && e.a != S.me) out.push([e.a, P(["Eu dublei pela minha vida e ganhei. Ninguém me tira daqui.", "Aquele lip sync me acordou.", "Eu olhei pro bottom e disse: hoje não."])]);
    if (e.k == "ds") [e.a, e.b].forEach((i) => i != S.me && syIn(i) && out.push([i, "Brilho Duplo… ainda tô arrepiada."]));
    if (e.k == "riv" && e.a != S.me && syIn(e.a) && syIn(e.b)) out.push([e.a, `Eu e a ${nm1(e.b)}? Isso ainda vai render.`]);
    if (e.k == "ret" && syIn(e.a) && e.a != S.me) out.push([e.a, "Voltei. E voltei com fome."]);
  });
  return out;
}
function syTeaser() {
  const e = ce(),
    fav = S.favQ != null && syIn(S.favQ) ? S.favQ : null,
    risk = S.qs.filter((i) => (S.hist[i] || []).filter((x) => x == "BOTTOM").length >= 2),
    me = S.me;
  const L = [`🎬 <b>Nesta semana:</b> ${e.f ? "a Grande Final" : `${e.t} · ${e.tag}`}`];
  if (fav != null) L.push(`📣 <b>Favorita do público:</b> ${fav == me ? "você!" : Q[fav].n}`);
  if (risk.length) L.push(`🔥 <b>Na corda bamba:</b> ${risk.map((i) => (i == me ? "você" : nm1(i))).join(", ")} (2+ lip syncs)`);
  if (S.riv != null && syIn(S.riv)) L.push(`⚔️ <b>Sua rival:</b> ${Q[S.riv].n}`);
  return `<div class="pan pop syteaser">${L.map((x) => `<p class=sm>${x}</p>`).join("")}</div>`;
}
function syFaceoff() {
  const [a, b] = S.ls || [];
  if (a == null || b == null || !A) return;
  const h = A.querySelector("h2");
  if (!h) return;
  const sv = S.lsw || {},
    bt = (i) => (S.hist[i] || []).filter((x) => x == "BOTTOM").length,
    prev = (S.lph || []).filter((p) => (p[0] == a && p[1] == b) || (p[0] == b && p[1] == a)),
    rel = syRel(a, b),
    stat = (i) => (sv[i] ? `${sv[i]} lip ${sv[i] > 1 ? "syncs vencidos" : "sync vencido"}` : bt(i) > 1 ? `${bt(i)}º Bottom` : "primeiro lip sync"),
    tag = prev.length ? `🔁 Revanche! Da última vez venceu ${nm1(prev[prev.length - 1][3])}.` : rel == "riv" ? "⚔️ Rivais frente a frente." : rel == "ally" || rel == "rom" ? "💔 Amigas obrigadas a dublar uma contra a outra." : "";
  h.insertAdjacentHTML("afterend", `<div class=syfo><span>${av(Q[a], 40)}<b>${nm1(a)}</b><small>${stat(a)}</small></span><i>VS</i><span>${av(Q[b], 40)}<b>${nm1(b)}</b><small>${stat(b)}</small></span>${tag ? `<p class=sm>${tag}</p>` : ""}</div>`);
}

// =====================================================================
// 💬 FINAL: a Madame conversa com base no que aconteceu de verdade
// =====================================================================
const SYR = {
  open: ["{n}, olha só onde você chegou. Lembra de quando entrou nessa Werk Room?", "{n}, querida, senta aqui comigo. Vamos relembrar a sua jornada.", "{n}… a Grande Final. Como você está se sentindo?", "{n}, eu tenho acompanhado cada passo seu. Vamos conversar de verdade.", "Venha, {n}. Hoje eu quero ouvir você."],
  hi: {
    doce: ["Eu ainda não acredito, Madame. Obrigada por tudo.", "Tô tentando não chorar… e falhando."],
    debochada: ["Sentindo? Que eu já devia estar com a coroa, Madame.", "Ótima. Sempre estive. Só faltava vocês perceberem."],
    dramática: ["Eu sinto que nasci para este exato minuto.", "Meu coração tá batendo no ritmo de uma ópera."],
    vaidosa: ["Linda. Nervosa, mas linda.", "Como uma rainha se sente na véspera da coroa? Assim."],
    misteriosa: ["As cartas disseram que eu chegaria aqui. Elas não mentem.", "Calma por fora. Um furacão por dentro."],
    festeira: ["Eu quero dançar até o sol nascer, Madame!", "Feliz demais! Já pensando na festa depois!"],
    raiz: ["Pensando na minha família lá em casa, Madame.", "Com o pé no chão e o coração na boca."],
    caótica: ["Sinceramente? Não sei como cheguei aqui. Mas cheguei!", "Eu tô bem. Acho. Perguntei pro meu cílio e ele disse que sim."],
  },
  me: ["Eu ainda não acredito, Madame. Parece um sonho.", "Parece que foi ontem que eu entrei por aquela porta.", "Eu tô tentando guardar cada segundo desta noite."],
};
const syTalkR = {
  ret: ["Eu voltei com fome, Madame.", "Sair me ensinou a ficar.", "Eu prometi para mim mesma que não ia desperdiçar a segunda chance."],
  ds: ["Eu ainda sonho com aquela noite.", "Aquele dia mudou tudo para mim.", "Eu e a {o} ficamos ligadas para sempre depois daquilo."],
  surv: ["O bottom virou a minha casa. E eu aprendi a decorar.", "Toda vez que a música começava, eu pensava na minha família.", "Eu não sei perder. Nunca aprendi."],
  come: ["Eu precisava cair para entender o que eu estava fazendo aqui.", "O começo foi um susto. Depois eu me encontrei.", "Eu parei de tentar agradar e comecei a ser eu."],
  r2f: ["A gente descobriu que era mais parecida do que imaginava.", "Às vezes a sua maior rival é quem mais te entende.", "Ela me viu no meu pior dia. E ficou."],
  f2r: ["Tem amizade que não aguenta competição.", "Eu ainda gosto dela. Mas não confio mais.", "Ela escolheu o lado dela. Eu escolhi o meu."],
  riv: ["Ela me fez melhor. Mas não conta pra ela.", "Rival boa é a que te obriga a crescer.", "Se não fosse ela, eu não estaria tão afiada."],
  favon: ["Ajuda. E pesa. Mas eu escolho a parte que ajuda.", "Eu não quero decepcionar ninguém lá fora.", "O público me deu força quando eu não tinha."],
  favoff: ["Eu parei de me mostrar por medo. Hoje eu volto a ser eu.", "Público é maré, Madame. Hoje a maré sobe.", "Eu aprendi que não dá pra agradar todo mundo o tempo todo."],
  ally: ["Ela está aqui comigo. Em cada passo.", "Eu prometi que ia chegar à final por nós duas.", "Sinto falta dela todo dia nessa Werk Room."],
  arc: ["A edição mostra um pedaço. Eu sou o resto também.", "Eu assumo. Mas tem muito mais aqui dentro.", "Eu mudei. E não tenho vergonha disso."],
  dx: ["Ali eu entendi que ninguém está segura.", "Eu dormi mal por uma semana.", "Aquele silêncio no palco eu nunca vou esquecer."],
  exp: ["A gente vive sob pressão. Mas tem limite.", "Foi assustador. Mas a Werk Room se uniu depois daquilo."],
};
finLines = function (i) {
  const b = bio(i),
    me = i == S.me,
    nm = nm1(i),
    h = (S.hist[i] || []).filter((x) => x),
    w = h.filter((x) => x == "WIN").length,
    hi = h.filter((x) => x == "HIGH").length,
    bt = h.filter((x) => x == "BOTTOM").length,
    tp = b.temp || "doce",
    L = [],
    H = "host",
    r = (k, m) => syF(P(syTalkR[k]), m || {});
  L.push([H, syF(P(SYR.open), { n: nm })]);
  L.push([i, me ? P(SYR.me) : P((SYR.hi[tp] || SYR.hi.doce))]);
  if (w) L.push([H, `${w} ${w > 1 ? "vitórias" : "vitória"} na temporada. ${w >= 3 ? "Você dominou esta competição." : w == 2 ? "Você mostrou que não foi sorte." : "E que vitória!"}`]);
  else if (hi) L.push([H, `Nenhuma vitória, mas ${hi} ${hi > 1 ? "vezes" : "vez"} entre as melhores. Consistência também é talento.`]);
  const T = [],
    mine = syOf(i),
    one = (k) => mine.filter((e) => e.k == k);
  // 1) voltou do Retorno
  const rt = mine.find((e) => e.k == "ret" && e.a === i);
  if (rt) {
    const out = (S.eep || {})[i];
    T.push({ imp: 9, q: `Você saiu${out != null && out < rt.ep ? ` no episódio ${out + 1}` : ""} e voltou pelo Retorno. Pouca gente ganha uma segunda chance — e você agarrou a sua.`, r: r("ret") });
  }
  // 2) Brilho Duplo
  const ds = one("ds")[0];
  if (ds) {
    const o = ds.a === i ? ds.b : ds.a;
    T.push({ imp: 9, q: `E aquele Brilho Duplo no episódio ${ds.ep + 1} com ${nm1(o)}? Eu não salvo qualquer uma.`, r: r("ds", { o: nm1(o) }) });
  }
  // 3) sobreviveu a vários lip syncs
  const sv = (S.lsw || {})[i] || 0;
  if (sv >= 2) T.push({ imp: 8, q: `Você encarou o Lip Sync de Sobrevivência ${sv} vezes e venceu todas. Isso não é sorte: é instinto.`, r: r("surv") });
  else if (bt && !sv) T.push({ imp: 3, q: `E não foi fácil: ${bt}x no Bottom. Você lutou e chegou aqui.`, r: r("surv") });
  // 4) virada depois de começo ruim
  const early = (S.hist[i] || []).slice(0, 3).filter((x) => x == "LOW" || x == "BOTTOM").length;
  if (one("come").length || (early >= 1 && w >= 1 && (S.hist[i] || []).slice(0, 3).indexOf("WIN") < 0)) T.push({ imp: 8, q: `Você começou tropeçando, ${nm}. ${early > 1 ? "Duas semanas na corda bamba" : "Uma semana na corda bamba"}… e depois virou o jogo.`, r: r("come") });
  // 5) rivais que viraram amigas / amizade rompida
  const rf = one("r2f").slice(-1)[0];
  if (rf) {
    const o = rf.a === i ? rf.b : rf.a;
    if (Q[o]) T.push({ imp: 8, q: `Quem diria: você e ${nm1(o)} começaram se estranhando e terminaram do mesmo lado.`, r: r("r2f") });
  }
  const fr = one("f2r").slice(-1)[0];
  if (fr) {
    const o = fr.a === i ? fr.b : fr.a;
    if (Q[o]) T.push({ imp: 6, q: `E a amizade com ${nm1(o)}? Azedou no meio do caminho. O que aconteceu?`, r: r("f2r") });
  }
  // 6) rivalidade que atravessou a temporada
  const rv = me ? (S.riv != null ? S.riv : null) : (S.pr || []).filter((p) => p.includes(i)).map((p) => (p[0] == i ? p[1] : p[0]))[0];
  if (rv != null && Q[rv]) {
    const lip = one("rivlip").length;
    T.push({ imp: syIn(rv) ? 7 : 5, q: syIn(rv) ? `E a ${nm1(rv)}… vocês duas chegaram até aqui se estranhando. Isso é que é final!` : `A guerra com ${nm1(rv)} marcou a sua temporada${lip ? ", inclusive num lip sync" : ""}.`, r: r("riv") });
  }
  // 7) público
  const fvOn = S.favQ === i,
    fvLost = syEv((e) => e.k == "favlost" && e.a === i).length;
  if (fvOn) T.push({ imp: 6, q: `Hoje você é a favorita do público. Isso pesa ou ajuda?`, r: r("favon") });
  else if (fvLost) {
    const f1 = syEv((e) => e.k == "fav" && e.a === i)[0];
    T.push({ imp: 7, q: `O público te colocou como favorita${f1 ? ` no episódio ${f1.ep + 1}` : ""}… e depois esfriou. O que aconteceu?`, r: r("favoff") });
  }
  // 8) aliada que ficou pelo caminho
  const lostAlly = (S.pa || []).filter((p) => p.includes(i)).map((p) => (p[0] == i ? p[1] : p[0])).find((x) => !syIn(x) && Q[x]);
  const lostMe = me ? Object.keys(S.ally || {}).map(Number).find((x) => S.ally[x] && !syIn(x)) : null;
  const la = lostMe != null ? lostMe : lostAlly;
  if (la != null) T.push({ imp: 5, q: `Você perdeu ${nm1(la)} no caminho. Ela era a sua parceira aqui dentro.`, r: r("ally") });
  // 9) a sua narrativa (só a sua queen) e mudanças de estratégia
  if (me) {
    const arcs = syEv((e) => e.k == "arc" && e.a === i);
    if (arcs.length >= 2) T.push({ imp: 7, q: `Você começou como ${arcs[0].x.replace(/^\S+ /, "")} e terminou como ${arcs[arcs.length - 1].x.replace(/^\S+ /, "")}. Quem é você, de verdade?`, r: r("arc") });
    else if (arcs.length) T.push({ imp: 5, q: `A edição te mostrou como ${arcs[0].x.replace(/^\S+ /, "")}. Você concorda?`, r: r("arc") });
  }
  // 10) o que a temporada fez com todo mundo
  const dx = syEv((e) => e.k == "dx")[0];
  if (dx) T.push({ imp: 3, q: `Você viu duas queens irem embora juntas no episódio ${dx.ep + 1}. Aquilo mudou alguma coisa em você?`, r: r("dx") });
  const ex = syEv((e) => e.k == "exp")[0];
  if (ex && ex.a !== i) T.push({ imp: 2, q: `E a expulsão de ${nm1(ex.a)}? Isso abalou a Werk Room inteira.`, r: r("exp") });
  // romance
  if (me) {
    const rm = Object.keys(S.rom || {}).map(Number).filter((x) => S.rom[x] >= 70);
    if (rm.length) T.push({ imp: 4, q: `Teve até romance com ${rm.map(nm1).join(" e ")}. Não pense que a produção não viu, viu?`, r: "A produção vê tudo, né? Mas valeu cada segundo." });
  } else if ((S.rom[i] || 0) >= 70) T.push({ imp: 4, q: `E esse romance com ${nm1(S.me)}? O Brasil inteiro está shippando.`, r: "Ai, Madame… não me faz corar em rede nacional." });
  T.sort((x, y) => y.imp - x.imp + (Math.random() - 0.5) * 0.6)
    .slice(0, 1)
    .forEach((t) => {
      L.push([H, t.q]);
      if (t.r && !me) L.push([i, t.r]);
      else if (t.r && me) L.push([i, t.r]);
    });
  if (!me && S.rel[i] > 780) L.push([i, `A ${nm1(S.me)} virou família para mim aqui dentro.`]);
  L.push([H, `Qual é o seu sonho, ${nm}?`]);
  L.push([i, me ? null : `Meu sonho é ${b.son}.`]);
  return L;
};
// cada finalista mostra os momentos marcantes dela (só o passado)
{
  const ft0 = finTalk;
  finTalk = function () {
    const r = ft0.apply(this, arguments);
    try {
      const F2 = S.fin,
        i = F2 && F2.q[F2.k],
        jb = A.querySelector(".jcb");
      if (i != null && jb) {
        const ev = syOf(i).filter((e) => e.imp >= 2).sort((a, b) => b.imp - a.imp || b.ep - a.ep).slice(0, 3);
        if (ev.length) jb.insertAdjacentHTML("beforeend", `<div class=chips style="justify-content:flex-start;margin-top:4px">${ev.map((e) => `<span class=chip title="${e.t}">${e.ic} ${syEpN(e.ep)}</span>`).join("")}</div>`);
      }
    } catch (e) {}
    return r;
  };
}

// =====================================================================
// 📖 DIÁRIO DA TEMPORADA (aba do painel)
// =====================================================================
{
  const dia0 = PANE.dia;
  PSUB.dia = "a história da temporada até agora (sem spoilers)";
  PANE.dia = function () {
    const C = (S.chr || []).filter((e) => e.k != "ally" || e.a == S.me || e.b == S.me),
      eps = [...new Set(C.map((e) => e.ep))].sort((a, b) => b - a);
    return `${syTraj()}${syFavBoard()}<h3>📖 Episódio a episódio</h3>${
      eps.length
        ? eps.map((ep) => `<div class=syep><b>${ep >= 7 ? "Grande Final" : "Episódio " + (ep + 1)}</b>${C.filter((e) => e.ep == ep).sort((a, b) => b.imp - a.imp).map((e) => `<p class=sm><span class=syi2>${e.ic}</span>${e.t}</p>`).join("")}</div>`).join("")
        : "<p class=sm>A história desta temporada ainda vai começar.</p>"
    }<details><summary>📰 Tudo o que foi dito (registro completo)</summary>${dia0()}</details>`;
  };
}
function syTraj() {
  const me = S.me,
    h = (S.hist[me] || []).filter((x) => x),
    sv = (S.lsw || {})[me] || 0,
    best = S.qs.filter((x) => x != me).sort((a, b) => S.rel[b] - S.rel[a])[0],
    k = typeof arcOf == "function" ? arcOf() : null,
    L = [];
  L.push(`🏁 ${h.filter((x) => x == "WIN").length} vitórias · ${h.filter((x) => x == "HIGH").length} tops · ${h.filter((x) => x == "BOTTOM").length} bottoms${sv ? ` · 💋 ${sv} lip sync${sv > 1 ? "s" : ""} vencido${sv > 1 ? "s" : ""}` : ""}`);
  if (k && typeof ARC != "undefined") L.push(`📺 Narrativa: ${ARC[k].ic} ${ARC[k].n}`);
  if (best != null && S.rel[best] > 600) L.push(`💖 Mais próxima: ${Q[best].n}`);
  if (S.riv != null && syIn(S.riv)) L.push(`⚔️ Rival: ${Q[S.riv].n}`);
  return `<div class=pan><b>✨ Sua trajetória</b><div class=trk>${typeof pills == "function" ? pills(me) : ""}</div>${L.map((x) => `<p class=sm>${x}</p>`).join("")}</div>`;
}
function syFavBoard() {
  const L = S.qs.slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0)).slice(0, 5);
  return `<div class=pan><b>📣 Termômetro do público</b>${L.map((i, k) => {
    const p = syFamePrev(i),
      v = Math.round(S.fame[i] || 0),
      ar = p == null ? "" : v > p + 1 ? "<span style=color:#3ddc97>▲</span>" : v < p - 1 ? "<span style=color:#ff2d55>▼</span>" : "<span style=opacity:.6>•</span>";
    return `<div class=bar><span>${k + 1}º ${i == S.me ? "Você" : nm1(i)}${S.favQ === i ? " 📣" : ""}</span><u><em style="width:${v}%"></em></u><b>${v} ${ar}</b></div>`;
  }).join("")}<p class=sm>A favorita só muda quando outra queen passa com folga.</p></div>`;
}

// =====================================================================
// 👗 PASSARELA: conselhos com números reais
// =====================================================================
const SYTH = {
  Terror: "silhueta dramática (ombreiras) e cores escuras rendem mais que brilho",
  Camp: "humor e exagero: aqui o look 🔥 ousado costuma compensar",
  "Alta-Costura": "volume, ombros marcados e acabamento impecável",
  "Preto e Branco": "contraste forte; qualquer cor fora do P&B destoa",
  Realness: "credibilidade: um look 🛡️ coerente vale mais que um susto",
  Divas: "brilho, joias e peruca volumosa",
  "Anos 2000": "cores pop, óculos e acessórios divertidos",
  "Fantasia Futurista": "metálicos, óculos e silhueta geométrica",
  "Materiais Inusitados": "a criação do ateliê ✂️ é a mais coerente com o tema",
  Carnaval: "plumas, cor e cocar: aqui menos nunca é mais",
  Fantasia: "plumas e cores vivas; o 🔥 é bem-vindo",
};
const SYRK = ["🛡️ seguro", "⚖️ médio", "🔥 ousado"];
function syRunRec() {
  if (!S.res || !S.res[S.me] || S.spec || !syIn(S.me)) return;
  const r = S.res[S.me].r,
    oth = S.qs.filter((i) => i != S.me).map((i) => S.res[i].r),
    avg = oth.reduce((a, b) => a + b, 0) / Math.max(1, oth.length),
    lm = S.lkM || [];
  (S.rwy = S.rwy || []).push({ ep: S.ep, r, avg, rank: 1 + oth.filter((x) => x > r).length, n: S.qs.length, fit: lm.length ? lm.reduce((a, x) => a + x.fit, 0) / lm.length : null, risk: lm.map((x) => x.risk), pose: S.pose || 0, glam: S.glam || 0, th: S.lth, at: lm.some((x) => x.at) });
  S.lkM = [];
}
{
  const lk0 = lkp;
  lkp = function (k) {
    try {
      const l = S.l4 && S.l4[k];
      if (l) (S.lkM = S.lkM || []).push({ fit: l[4], risk: l[2], at: String(l[0]).startsWith("✂️") });
    } catch (e) {}
    const r = lk0.apply(this, arguments);
    // repetir o mesmo nível de risco três vezes seguidas cansa as juradas (a dica avisa antes)
    try {
      const R3 = (S.rwy || []).slice(-2).flatMap((x) => x.risk.slice(-1)).concat((S.lkM || []).slice(-1).map((x) => x.risk));
      const done = !(S.lkc || []).length; // no baile, só depois do terceiro look
      if (done && S.lkv != null && R3.length >= 3 && R3.every((x) => x === R3[0]) && S.syRep !== S.ep) {
        S.syRep = S.ep;
        S.lkv = Math.max(0, S.lkv - 4);
        lg(-1, `🥱 As juradas comentam: é o terceiro look ${SYRK[R3[0]]} seguido (−4 no look).`);
      }
    } catch (e) {}
    return r;
  };
  const lo0 = look;
  look = function (perf, ct) {
    if (!ct) S.lkM = [];
    const r = lo0.apply(this, arguments);
    try {
      if (!S.spec && !ct && syIn(S.me)) {
        const d = A.querySelector(".dhd");
        if (d) d.insertAdjacentHTML("afterend", syAdvice());
      }
    } catch (e) {
      console.error("[story] advice", e);
    }
    return r;
  };
}
function syAdvice() {
  const q = Q[S.me],
    x = (q.s.pas + q.s.cos) / 2,
    K = [0.25, 0.35, 0.5],
    ev = [61, 61.5, 57.5].map((b, k) => b + (x - 60) * K[k]),
    rg = [[50, 72], [35, 88], [15, 100]].map(([a, b], k) => [Math.round(a + (x - 60) * K[k]), Math.round(b + (x - 60) * K[k])]),
    best = ev.indexOf(Math.max(...ev)),
    H = (S.rwy || []).slice(-3),
    th = S.lth || ce().run,
    tips = [];
  // 1) histórico real da passarela
  const last2 = H.slice(-2);
  if (last2.length == 2 && last2.every((h) => h.r < h.avg - 3)) {
    const why = [];
    if (last2.some((h) => h.fit != null && h.fit < 0.55)) why.push("você vestiu looks fora do tema (o Curinga tira até 12 pontos)");
    if (last2.some((h) => h.risk.includes(2)) && x < 60) why.push(`o 🔥 com a sua média ${Math.round(x)} vira loteria`);
    if (last2.some((h) => h.pose < 0)) why.push("a pose final ficou longe do ✖");
    if (last2.every((h) => !h.glam)) why.push("você não passou na penteadeira (Glam soma direto na passarela)");
    tips.push(`📉 Suas duas últimas passarelas ficaram abaixo da média do elenco (${Math.round(last2[1].r)} × ${Math.round(last2[1].avg)}).${why.length ? " Provável motivo: " + why.slice(0, 2).join("; ") + "." : ""}`);
  } else if (last2.length == 2 && last2.every((h) => h.rank <= 2)) tips.push("🏆 Duas passarelas seguidas no topo. Para manter: fique 🎯 no tema e varie o risco, as juradas já esperam muito de você.");
  const R3 = H.flatMap((h) => h.risk.slice(-1));
  if (R3.length >= 2 && R3.slice(-2).every((r) => r === R3[R3.length - 1])) tips.push(`🔁 Você vestiu dois looks ${SYRK[R3[R3.length - 1]]} seguidos. Um terceiro igual cansa as juradas (−4): hora de inovar.`);
  // 2) estratégia de risco com a SUA média
  tips.push(`🎲 ${SYRK.map((n, k) => `${k == best ? "<b>" : ""}${n} ~${Math.round(ev[k])}${k == best ? "</b>" : ""}`).join(" · ")} · 🎯 tema até +18`);
  // 3) atributo/identidade e tema
  if (q.s.cos >= 75 && S.atLook && S.atLook.ep == S.ep) tips.push(`✂️ Sua Costura (${q.s.cos}) brilhou no ateliê: a sua criação está nos manequins${S.atLook.fit ? ` e vale como ${S.atLook.fit >= 0.85 ? "🎯 totalmente no tema" : "👍 dentro do tema"}` : ""}.`);
  else if (q.s.pas >= 80 && q.s.cos < 60) tips.push(`💃 Sua Passarela (${q.s.pas}) é a sua assinatura e segura um look simples; a pose final no ✖ vale até ±6.`);
  else if (q.s.pas < 55) tips.push(`🧭 Com Passarela ${q.s.pas}, o look carrega você: priorize 🎯 tema e o Glam da penteadeira antes de arriscar.`);
  if (SYTH[th]) tips.push(`🎨 Tema “${th}”: ${SYTH[th]}.`);
  return `<details class=syadv open><summary>💡 Conselho do ateliê</summary>${tips.slice(0, 2).map((t) => `<p class=sm>${t}</p>`).join("")}</details>`;
}

// =====================================================================
// 📋 RESUMO DA SEMANA (no fim do painel de jurados)
// =====================================================================
{
  const sb0 = scBtn;
  scBtn = function () {
    const h = sb0.apply(this, arguments);
    try {
      syWeek();
    } catch (e) {
      console.error("[story] week", e);
    }
    return h;
  };
}
const SYPOS = { perf: "Execução no minijogo", prep: "Ensaio na Werk Room", mini: "Vantagem da mini", en: "Energia", syn: "Clima com o elenco", cpl: "Romance", al: "Alianças", glam: "Glamour", look: "Look escolhido", pose: "Pose final", sab: "Sabotagem" };
function syWeek() {
  if (!S || S.spec || !syIn(S.me) || S.wkc === S.ep || typeof scParts != "function") return;
  const d = scParts(),
    st = $("#st");
  if (!d || !st) return;
  S.wkc = S.ep;
  const rows = d.secs.flatMap((s) => s.rows).filter((r) => r[4] != "base" && Math.abs(r[2]) >= 0.4),
    good = rows.filter((r) => r[2] > 0).sort((a, b) => b[2] - a[2]).slice(0, 2),
    bad = rows.filter((r) => r[2] < 0).sort((a, b) => a[2] - b[2]).slice(0, 2),
    e = ce(),
    w = Object.entries(e.w).sort((a, b) => b[1] - a[1]).slice(0, 2),
    oth = S.qs.filter((i) => i != S.me),
    avgS = (k) => Math.round(oth.reduce((a, i) => a + Q[i].s[k], 0) / Math.max(1, oth.length)),
    me = Q[S.me],
    o = S.ord || [],
    pos = o.indexOf(S.me) + 1,
    pv = (i) => (S.pts[i] || 0) + ((S.pend && S.pend.p[i]) || 0),
    rk = (f) => 1 + S.qs.filter((i) => i != S.me && f(i) > f(S.me)).length,
    r0 = rk((i) => S.pts[i] || 0),
    r1 = rk(pv),
    f0 = syFamePrev(S.me),
    f1 = Math.round(S.fame[S.me]),
    fr = 1 + S.qs.filter((i) => i != S.me && (S.fame[i] || 0) > S.fame[S.me]).length,
    al = oth.filter((i) => S.rel[i] > 650).length,
    rv = oth.filter((i) => S.rel[i] < 220).length,
    tag = (S.res[S.me] || {}).p,
    tip = typeof scTips == "function" ? scTips(d.secs)[0] : null,
    att = w.map(([k, p]) => {
      const v = me.s[k],
        a = avgS(k);
      return `${L[k]} pesou ${Math.round(p * 100)}%: sua ${v} × média ${a} → ${v >= a + 8 ? "<b style=color:#3ddc97>vantagem</b>" : v <= a - 8 ? "<b style=color:#ff9f43>desvantagem</b>" : "equilíbrio"}`;
    });
  const reac = (() => {
    const x = oth.find((i) => S.rel[i] > 650 || S.rel[i] < 220);
    if (x == null) return "";
    const fr2 = S.rel[x] > 650;
    const t = tag == "WIN" || tag == "HIGH" ? P(fr2 ? SYL.winAlly : SYL.winRiv) : tag == "BOTTOM" ? (fr2 ? "Força, amiga. Você é maior que essa semana." : "Finalmente. Já tava na hora.") : fr2 ? "Semana que vem é sua, eu sinto." : "Nem fede, nem cheira.";
    return `<p class=sm>${av(Q[x], 30)} <b>${nm1(x)}:</b> “${t}”</p>`;
  })();
  st.insertAdjacentHTML(
    "beforeend",
    // resumo em uma olhada: colocação + o que ajudou/pesou + 1 dica; o detalhe fica recolhido
    `<div class="pan pop syrep"><b>📋 Sua semana</b> ${tag ? `<span class="pill ${tag}">${tag}</span>` : ""} <span class=sm>${pos}º de ${o.length} · temporada ${r1}º${r1 < r0 ? ` <span style=color:#3ddc97>▲${r0 - r1}</span>` : r1 > r0 ? ` <span style=color:#ff2d55>▼${r1 - r0}</span>` : ""}</span>
<div class=chips style="justify-content:flex-start;margin-top:4px">${good.map((r) => `<span class=chip style=background:#3ddc97>${r[0]} ${r[1]} +${r[2].toFixed(1)}</span>`).join("")}${bad.map((r) => `<span class=chip style=background:#ff9f43>${r[0]} ${r[1]} ${r[2].toFixed(1)}</span>`).join("")}</div>
${tip ? `<p class=sm>🎯 ${tip}</p>` : ""}<details><summary class=sm>Mais detalhes</summary><div class=syg>
<div><h4>🎓 Seus atributos</h4>${att.map((t) => `<p class=sm>${t}</p>`).join("")}</div>
<div><h4>📣 Público e elenco</h4><p class=sm>Fama ${f1}${f0 != null ? ` (${f1 - f0 >= 0 ? "+" : ""}${f1 - f0})` : ""} · ${fr}º no termômetro</p><p class=sm>🤝 ${al} aliada${al == 1 ? "" : "s"} · 🔥 ${rv} desafeto${rv == 1 ? "" : "s"}</p>${reac}</div>
</div></details></div>`,
  );
}

// =====================================================================
// 🎮 VARIEDADE DE MINIGAMES: rodízio por temporada
// =====================================================================
const SYFAM = { danca: "mov", memo: "mov", fio: "mov", salto: "mov", tips: "mov", pose: "foto", luz: "foto", papa: "foto", piada: "fala", stand: "fala", talk: "fala", impro: "ator", novela: "ator", cena: "ator", atelie: "moda", look: "moda", make: "moda", canto: "voz" };
const SYEPS = () => EPOOL.concat([EP[7]]);
SYEPS().forEach((e) => {
  if (!("_sy0" in e)) e._sy0 = { mk: e.mk, xk: e.xk, mi: e.mi };
});
// catálogo: combinações reais (jogo + opções + descrição da mini) que já existem nos episódios
const SYCAT = { m: [], x: [] };
SYEPS().forEach((e) => {
  if (e.f) return;
  const m = mkOf(e),
    x = xkOf(e);
  if (m && GAMES[m[0]] && !SYCAT.m.some((c) => c.k[0] == m[0] && JSON.stringify(c.k[1]) == JSON.stringify(m[1]))) SYCAT.m.push({ k: m, mi: e.mi });
  if (x && GAMES[x[0]] && !SYCAT.x.some((c) => c.k[0] == x[0] && JSON.stringify(c.k[1]) == JSON.stringify(x[1]))) SYCAT.x.push({ k: x });
});
function syGRestore() {
  SYEPS().forEach((e) => {
    if (!e._sy0) return;
    e.mk = e._sy0.mk;
    e.xk = e._sy0.xk;
    e.mi = e._sy0.mi;
    if (e.mk === undefined) delete e.mk;
    if (e.xk === undefined) delete e.xk;
  });
}
function syGPlan() {
  if (!S || !S.epi || S.gPlan) return;
  syGRestore();
  const cnt = {},
    plan = {},
    use = (k) => (cnt[k] = (cnt[k] || 0) + 1),
    cap = (k) => (k == "danca" ? 1 : 2);
  let prev = [];
  for (let ep = 0; ep < 7; ep++) {
    const e = EPOOL[S.epi[ep]];
    if (!e) continue;
    let m = mkOf(e),
      x = xkOf(e),
      mi = e.mi;
    const bad = (k, other) => prev.includes(k) || k == other || (cnt[k] || 0) >= cap(k);
    const pick = (L, cur, other, extra) => {
      const C = L.filter((c) => GAMES[c.k[0]] && !bad(c.k[0], other) && !extra.includes(c.k[0])).sort((a, b) => (SYFAM[a.k[0]] == SYFAM[cur] ? 0 : 1) - (SYFAM[b.k[0]] == SYFAM[cur] ? 0 : 1) || (cnt[a.k[0]] || 0) - (cnt[b.k[0]] || 0) || Math.random() - 0.5);
      return C[0] || null;
    };
    const o = {};
    if (x && bad(x[0], null)) {
      const c = pick(SYCAT.x, x[0], m && m[0], []) || pick(SYCAT.m, x[0], m && m[0], []);
      if (c) {
        o.xk = c.k;
        x = c.k;
      }
    }
    if (m && bad(m[0], x && x[0])) {
      const c = pick(SYCAT.m, m[0], x && x[0], []);
      if (c) {
        o.mk = c.k;
        o.mi = c.mi;
        m = c.k;
        mi = c.mi;
      }
    }
    if (m) use(m[0]);
    if (x) use(x[0]);
    if (o.mk || o.xk) plan[ep] = o;
    prev = [m && m[0], x && x[0]].filter(Boolean);
  }
  S.gPlan = plan;
  syLog("plano de jogos: " + JSON.stringify(Object.fromEntries(Object.entries(plan).map(([k, v]) => [k, [v.mk && v.mk[0], v.xk && v.xk[0]]]))));
}
function syGApply() {
  if (!S || !S.epi) return;
  if (!S.gPlan) syGPlan();
  syGRestore();
  if (S.fn) return;
  const o = S.gPlan && S.gPlan[S.ep],
    e = EPOOL[S.epi[S.ep]];
  if (!o || !e) return;
  if (o.mk) e.mk = o.mk;
  if (o.xk) e.xk = o.xk;
  if (o.mi) e.mi = o.mi;
}
{
  const st9 = start;
  start = function (me) {
    syGRestore();
    const r = st9.apply(this, arguments);
    try {
      S.cs = { dx: null, ds: null };
      S.chr = [];
      syGPlan();
      syGApply();
      S.sySnap = null; // a foto inicial vem depois das relações herdadas de outras temporadas
      syScan();
    } catch (e) {
      console.error("[story] start", e);
    }
    return r;
  };
  const ct9 = cont;
  cont = function (n) {
    const d = load(n);
    if (d && d.S) {
      S = d.S;
      try {
        syGApply();
      } catch (e) {}
    }
    return ct9.apply(this, arguments);
  };
  const mg9 = miniGo,
    mr9 = mround;
  miniGo = function () {
    SYLIP = 0;
    syGApply();
    return mg9.apply(this, arguments);
  };
  mround = function () {
    SYLIP = 0;
    syGApply();
    return mr9.apply(this, arguments);
  };
  const mi9 = mini;
  mini = function () {
    syGApply();
    return mi9.apply(this, arguments);
  };
}
// conta cada jogo realmente jogado na temporada
let SYLIP = 0;
Object.keys(GAMES).forEach((k) => {
  const f0 = GAMES[k];
  if (f0._sy) return;
  const f1 = function (o, cb) {
    try {
      if (S && S.qs && INS) {
        (S.gk = S.gk || {})[k] = (S.gk[k] || 0) + 1;
        (S.gkH = S.gkH || []).push([S.ep, k, SYLIP ? "lip" : "prova"]);
      }
    } catch (e) {}
    return f0.apply(this, arguments);
  };
  f1._sy = 1;
  GAMES[k] = f1;
});
// lip sync: escolhe o estilo menos usado, nunca o último nem o da prova da semana; o das setas pesa mais
lipPick = function () {
  const used = [(xkOf(ce()) || [])[0], (mkOf(ce()) || [])[0]],
    H = (S.lsH = S.lsH || []),
    last = H[H.length - 1],
    ALL = ["danca", "canto", "tips", "memo"].filter((m) => GAMES[m] || m == "danca"),
    cnt = (k) => H.filter((x) => x == k).length + ((S.gk || {})[k] || 0) * 0.5 + (k == "danca" ? 1 : 0);
  let pool = ALL.filter((m) => m != last && !used.includes(m));
  if (!pool.length) pool = ALL.filter((m) => m != last);
  pool.sort((a, b) => cnt(a) - cnt(b) || Math.random() - 0.5);
  const m = pool[0];
  H.push(m);
  return m;
};
lipGame = function (opp, title, hdr, n, cb) {
  SYLIP = 1;
  const m = lipPick(),
    help = {
      danca: GH("danca") + skTxt("danca"),
      canto: `<b>Dublagem:</b> ${TOUCH ? "segure ▲ subir / ▼ descer" : "segure ▲/▼ (ou W/S)"} para manter o microfone na linha dourada da letra.`,
      tips: `<b>Domine a Plateia:</b> ande até o setor que está pedindo e faça o gesto que ele quer (▲, ▼ ou E).`,
      memo: `<b>Espelho:</b> a coreógrafa mostra os passos; repita a sequência inteira ${TOUCH ? "tocando nas direções" : "com as setas"}.`,
    }[m];
  A.innerHTML = `<div class=dhd>💋 ${hdr}</div><p class=sm>Contra ${Q[opp].n}. ${help}<br>⭐ Aqui conta a sua habilidade de <b>Lip Sync</b> (${Q[S.me].s.lip}).</p>${m == "danca" || m == "memo" ? gpad() : m == "canto" ? gpadV() : gpadFor("tips")}`;
  // o jogo é chamado direto (fora de GAMES): avisa ao motor qual jogo é, senão o "Como jogar", a categoria e a câmera ficam com o jogo anterior
  const go = (f, o) => {
    try { GFX.k = m; GFX.o = o; } catch (e) {}
    f(o, cb);
  };
  if (m == "danca") go(gDanca, { n, fast: 1, lip: 1, opp, title });
  else if (m == "canto") go(gCanto, { t: n > 30 ? 26 : 22, lip: 1, opp, title: "Dublagem: siga a letra!" });
  else if (m == "memo") GAMES.memo({ n: n > 30 ? 5 : 4, lip: 1, opp, title: "Espelho: copie a coreografia!" }, cb);
  else go(gTips, { t: n > 30 ? 26 : 22, opp, title: "Plateia em êxtase!" });
};

// =====================================================================
// 🎵 TRILHAS: uma música para cada momento, com transição suave
// =====================================================================
Object.assign(TR2, {
  werk2: { b: 104, prog: [[57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]], sty: "funk", n: "Camarim em Chamas" },
  samba: { b: 102, prog: [[60, 64, 67], [57, 60, 64], [62, 65, 69], [55, 59, 62]], sty: "samba", n: "Batuque de Lantejoula" },
  prep: { b: 116, prog: [[64, 67, 71], [60, 64, 67], [62, 65, 69], [59, 62, 67]], sty: "pop", n: "Contagem Regressiva" },
  game: { b: 132, prog: [[60, 64, 67], [65, 69, 72], [62, 65, 69], [67, 71, 74]], sty: "chip", n: "Arcade de Strass" },
  game2: { b: 124, prog: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], sty: "chip", n: "Pixel Purpurina" },
  runway: { b: 124, prog: [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 60, 64]], sty: "house", n: "Passarela Elétrica" },
  cine: { b: 80, prog: [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]], sty: "cine", n: "Suspense" },
  dsave: { b: 120, prog: [[60, 64, 67, 72], [65, 69, 72, 76], [57, 60, 64, 69], [67, 71, 74, 79]], sty: "disco", n: "Brilho Duplo" },
  dx: { b: 60, prog: [[57, 60, 64], [53, 57, 60], [52, 55, 59], [52, 56, 59]], sty: "ballad", n: "Apagão" },
  unt: { b: 88, prog: [[62, 65, 69, 72], [67, 71, 74, 77], [60, 64, 67, 71], [57, 60, 64, 67]], sty: "lounge", n: "Bastidores" },
  finale: { b: 72, prog: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], sty: "ballad", n: "Grande Final" },
  l5: { b: 118, prog: [[62, 65, 69], [57, 60, 64], [60, 64, 67], [55, 59, 62]], sty: "samba", n: "Avenida de Strass" },
  l6: { b: 126, prog: [[64, 67, 71], [62, 65, 69], [60, 64, 67], [59, 62, 66]], sty: "house", n: "Peruca ao Vento" },
  l7: { b: 100, prog: [[57, 60, 64], [55, 58, 62], [53, 57, 60], [52, 56, 59]], sty: "funk", n: "Batom de Fogo" },
});
{
  const ms9 = mStep;
  mStep = function (s, t) {
    const T3 = MU.trk;
    if (!T3 || !["samba", "chip", "cine"].includes(T3.sty)) return ms9(s, t);
    const q = s % 16,
      bar = Math.floor(s / 16) % 4,
      ch = T3.prog[bar],
      r = ch[0],
      ph = Math.floor(s / 64) % 2,
      six = 60 / T3.b / 4;
    if (T3.sty == "samba") {
      if (q == 0 || q == 8) vKick(t, 0.3);
      if (q == 4 || q == 12) vKick(t, 0.75); // surdo de primeira
      vNoise(t, 0.018, 6000, q % 4 == 0 ? 0.07 : 0.035); // ganzá
      if ([0, 3, 6, 10, 12].includes(q)) vOsc(t, 2350, 0.03, "square", 0.025, 5000); // tamborim
      if (q == 2 || q == 10) vOsc(t, mf2(r + 19), 0.09, "triangle", 0.05);
      if (q == 6 || q == 14) vOsc(t, mf2(r + 24), 0.09, "triangle", 0.04); // agogô
      if (q % 4 == 0) vOsc(t, mf2(r - 24 + (q == 8 ? 7 : 0)), six * 3, "triangle", 0.18, 600);
      if ([0, 6, 8, 14].includes(q)) ch.forEach((n) => vOsc(t, mf2(n), six * 1.2, "triangle", 0.028, 2200)); // cavaquinho
      if (ph && [0, 3, 6, 10].includes(q)) vOsc(t, mf2(ch[(s >> 1) % ch.length] + 12), six * 1.6, "square", 0.03, 3000);
    } else if (T3.sty == "chip") {
      if (q % 4 == 0) vKick(t, 0.5);
      if (q == 4 || q == 12) vNoise(t, 0.06, 3000, 0.12);
      if (q % 2 == 1) vNoise(t, 0.02, 9000, 0.04);
      vOsc(t, mf2(ch[q % ch.length] + 12 + (ph ? 12 : 0)), six * 0.9, "square", 0.032, 4000);
      if (q % 8 == 0) vOsc(t, mf2(r - 12), six * 7, "triangle", 0.12, 900);
    } else {
      if (q == 0) {
        vOsc(t, mf2(r - 24), six * 16, "sawtooth", 0.06, 300);
        ch.forEach((n) => vOsc(t, mf2(n), six * 16, "sine", 0.03));
      }
      if (q % 4 == 0) vKick(t, 0.22 + (bar == 3 ? 0.2 : 0));
      if (q % 2 == 0) vOsc(t, mf2(r + 12 + (q % 8 == 0 ? 0 : 7)), six * 0.6, "triangle", 0.022, 2000);
      if (bar == 3 && q >= 12) vNoise(t, 0.04, 4000, 0.03 + (q - 12) * 0.02);
    }
  };
}
Object.assign(MUSK, { mini: "prep", unt: "unt", ftalk: "finale", recap: "cine", dsave: "dsave", dxout: "dx", game: "game" });
{
  const au9 = auScene;
  auScene = function (kind, o) {
    let k = kind;
    try {
      if (kind == "werk" && S && S.qs) {
        const run = (ce() || {}).run;
        k = run == "Carnaval" || run == "Festa Junina" ? "samba" : ["werk", "werk2", "samba"][S.ep % 3];
        MUSK.werkX = k;
        k = "werkX";
      }
      if (kind == "line" && o && o.k == "run") {
        MUSK.runX = "runway";
        k = "runX";
      }
      if (kind == "game") {
        MUSK.gX = S && S.ep % 2 ? "game2" : "game";
        k = "gX";
      }
    } catch (e) {}
    return au9(k, o && o.k == "run" ? {} : o);
  };
  // transição suave: abaixa a música, troca e volta (sem corte seco)
  const mp9 = mPlay;
  let tok = 0;
  mPlay = function (k) {
    const my = ++tok;
    if (AU.cur && AU.cur != k && AU.mus && MU.ctx && !MUTE) {
      AU.mus.gain.setTargetAtTime(0, MU.ctx.currentTime, 0.07);
      AU.cur = k;
      setTimeout(() => {
        if (my != tok) return;
        mp9(k);
        auVol();
      }, 240);
      return;
    }
    return mp9(k);
  };
  // os lip syncs tocam faixas variadas, sem repetir a última
  let last = null;
  trackPick = function () {
    if (MU.user.length) {
      const u = P(MU.user);
      return { b: u.bpm || 120, name: u.name, start: () => !MUTE && playUser(u) };
    }
    const k = P(["l1", "l2", "l3", "l4", "l5", "l6", "l7"].filter((x) => TR2[x] && x != last));
    last = k;
    return { b: TR2[k].b, name: TR2[k].n + " (original)", start: () => mPlay(k) };
  };
  // minigames (fora do lip sync) ganham trilha própria
  const w9 = world;
  world = function (cfg) {
    const W = w9.apply(this, arguments);
    try {
      if (cfg && cfg.kind == "game" && !SYLIP) auScene("game");
    } catch (e) {}
    return W;
  };
}

// ---------- ateliê 3.8: o tutorial novo aparece uma vez (a mecânica de corte é nova) e o toque ganha ▲ ▼ ----------
{
  const tk0 = gfxTutKey;
  gfxTutKey = function (k, o) {
    return k == "atelie" ? "atelie38:" + ((o && o.v) || "") : tk0(k, o);
  };
  ["lixo", "ball", "cozinha", "marca", ""].forEach((v) => (GTUT_V["atelie38:" + v] = GTUT.atelie));
  const gp0 = gpadFor;
  gpadFor = (k, o) => (k == "atelie" && TOUCH ? gpadV() : gp0(k, o));
}

// ---------- estilos ----------
try {
  document.head.insertAdjacentHTML(
    "beforeend",
    `<style>
.syc{display:flex;align-items:center;gap:8px;text-align:left;padding:6px 10px;margin:6px 0}
.syc p{margin:0;flex:1}.syc small{display:block;opacity:.65;font-size:14px}
.syi{font-size:26px;flex:none}.syav{display:flex;gap:2px;flex:none}
.syteaser{text-align:left;border-left:6px solid var(--gd)}.syteaser p{margin:2px 0}
.sybig{text-align:center;box-shadow:inset 0 0 0 3px var(--gd),5px 5px 0 #000}.sybig h2{margin:4px 0;color:var(--gd)}
.syfo{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:4px 0 6px}
.syfo>span{display:flex;align-items:center;gap:6px;background:#2a0845;border:2px solid #000;padding:2px 8px}
.syfo>span small{opacity:.75;font-size:14px}.syfo>i{font-style:normal;color:var(--gd);font-size:20px}.syfo>p{flex-basis:100%;text-align:center;margin:0}
.syadv{background:#2a0845;border:3px solid #000;box-shadow:3px 3px 0 #000;padding:4px 10px;margin:6px 0;text-align:left}
.syadv summary{cursor:pointer;color:var(--gd)}.syadv p{margin:4px 0}
.syrep{text-align:left}.syg{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px 12px;margin-top:4px}
.syg h4{margin:4px 0 2px;color:var(--gd);font-size:17px}.syg p{margin:2px 0}
.syep{border-left:4px solid var(--pk);padding:2px 8px;margin:6px 0}.syep p{margin:2px 0}.syi2{display:inline-block;width:26px}
</style>`,
  );
} catch (e) {}
