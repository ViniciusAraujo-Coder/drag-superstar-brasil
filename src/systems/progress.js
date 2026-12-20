// ================= CONQUISTAS E TALISMÃS (v3.0) =================
// Conquistas ficam salvas entre temporadas ("dsb_prog"). Algumas liberam um TALISMÃ:
// um bônus que você escolhe ao entrar na Werk Room (um por temporada).
const CHARM = {
  glam: { ic: "💄", n: "Estojo da Madrinha", d: "+6 de glam no começo de cada episódio." },
  salto: { ic: "👠", n: "Salto de Ferro", d: "+5 em todo lip sync." },
  mic: { ic: "🎤", n: "Microfone de Ouro", d: "+8 nas provas de humor e atuação." },
  coroa: { ic: "👑", n: "Coroa Reserva", d: "Começa com +12 de fama e +60 de amizade com todas." },
  espelho: { ic: "🪞", n: "Espelho Mágico", d: "+4 de ensaio por episódio e revela as favoritas de cada prova." },
  agenda: { ic: "📒", n: "Agenda Lotada", d: "+1 ação nos três primeiros episódios." },
};
const ACH = [
  { k: "win1", ic: "⭐", n: "Primeira Vitória", d: "Vença um desafio principal.", ch: "glam" },
  { k: "lip1", ic: "💋", n: "Sobrevivente", d: "Vença um Lip Sync de Sobrevivência.", ch: "salto" },
  { k: "conf8", ic: "🎥", n: "Estrela do Confessionário", d: "Grave 8 confessionários (somando todas as temporadas).", ch: "mic" },
  { k: "crown1", ic: "👑", n: "Superstar da Temporada", d: "Vença uma temporada.", ch: "coroa" },
  { k: "vet3", ic: "📺", n: "Veterana", d: "Termine 3 temporadas, vencendo ou não.", ch: "espelho" },
  { k: "ally3", ic: "🤝", n: "Diplomata", d: "Tenha 3 aliadas ao mesmo tempo.", ch: "agenda" },
  { k: "p100", ic: "💯", n: "Nota Máxima", d: "Tire 90 ou mais numa prova principal." },
  { k: "crown2", ic: "💎", n: "Bicampeã", d: "Vença duas temporadas." },
  { k: "vil", ic: "😈", n: "Vilã Assumida", d: "Chegue à Grande Final com a narrativa de Vilã." },
  { k: "que", ic: "😇", n: "Queridinha do Brasil", d: "Chegue à Grande Final com a narrativa de Queridinha." },
  { k: "couple", ic: "💘", n: "Romance de Reality", d: "Forme um casal na Werk Room." },
  { k: "phoenix", ic: "🔙", n: "Fênix", d: "Volte à competição no Retorno." },
  { k: "arcade", ic: "🕹️", n: "Rata de Fliperama", d: "Treine 5 vezes na sala de jogos." },
  { k: "allstar", ic: "🌟", n: "Lenda All Stars", d: "Vença uma temporada All Stars." },
];
const PG = Object.assign(
  { a: {}, n: { conf: 0, seasons: 0, crowns: 0, arcade: 0 }, sel: null },
  (() => {
    try {
      return JSON.parse(localStorage.getItem("dsb_prog")) || {};
    } catch (e) {
      return {};
    }
  })(),
);
const pgSave = () => {
  try {
    localStorage.setItem("dsb_prog", JSON.stringify(PG));
  } catch (e) {}
};
const achN = () => `${ACH.filter((a) => PG.a[a.k]).length}/${ACH.length}`;
const chUnl = (k) => ACH.some((a) => a.ch == k && PG.a[a.k]);
const chOn = (k) => !!(S && S.charm == k && S.qs && S.qs.includes(S.me) && !S.spec);
function achGive(k) {
  if (PG.a[k]) return;
  const a = ACH.find((x) => x.k == k);
  if (!a) return;
  PG.a[k] = Date.now();
  pgSave();
  typeof sfx == "function" && sfx("ach");
  toast(`Conquista: <b>${a.n}</b>`, a.ic, "ach");
  if (a.ch) setTimeout(() => toast(`Talismã liberado: <b>${CHARM[a.ch].n}</b> (escolha ao começar uma temporada)`, CHARM[a.ch].ic, "ach"), 900);
}
function achAdd(k) {
  PG.n[k] = (PG.n[k] || 0) + 1;
  pgSave();
  if (k == "conf" && PG.n.conf >= 8) achGive("conf8");
  if (k == "arcade" && PG.n.arcade >= 5) achGive("arcade");
}
function achSeasonEnd(won) {
  if (!S || S.pgc) return;
  S.pgc = 1;
  PG.n.seasons++;
  if (won) {
    PG.n.crowns++;
    achGive("crown1");
    if (PG.n.crowns >= 2) achGive("crown2");
    if (S.as) achGive("allstar");
  }
  pgSave();
  if (PG.n.seasons >= 3) achGive("vet3");
}

// ---------- tela de conquistas ----------
function achV() {
  gm("full");
  const got = ACH.filter((a) => PG.a[a.k]).length;
  A.innerHTML = `<h2>🏅 Conquistas</h2><p class=sub>${got} de ${ACH.length} · ${PG.n.seasons} temporada(s) jogada(s) · ${PG.n.crowns} coroa(s) · ${PG.n.conf} confessionário(s)</p><div class=prog><u><em style="width:${(got / ACH.length) * 100}%"></em></u></div><div class=achg>${ACH.map(
    (a) =>
      `<div class="ach${PG.a[a.k] ? " on" : ""}" tabindex=0><span class=aic>${PG.a[a.k] ? a.ic : "🔒"}</span><b>${a.n}</b><small>${a.d}</small>${a.ch ? `<em>${PG.a[a.k] ? "Liberou" : "Libera"}: ${CHARM[a.ch].ic} ${CHARM[a.ch].n}</em>` : ""}</div>`,
  ).join("")}</div><h3>🔮 Talismãs</h3><p class=sm>Leve um talismã liberado para a próxima temporada: a escolha aparece quando você seleciona sua queen.</p><div class=achg>${Object.entries(CHARM)
    .map(([k, c]) => `<div class="ach chm${chUnl(k) ? " on" : ""}"><span class=aic>${chUnl(k) ? c.ic : "🔒"}</span><b>${c.n}</b><small>${c.d}</small></div>`)
    .join("")}</div><div class=c><button class=btn onclick=window.title()>Voltar</button></div>`;
}

// ---------- escolha do talismã na seleção da queen ----------
function chPick(k) {
  PG.sel = PG.sel == k ? null : k;
  pgSave();
  const el = $("#chs");
  if (el) el.outerHTML = chHtml();
  typeof sfx == "function" && sfx("pop");
}
function chHtml() {
  const un = Object.keys(CHARM).filter(chUnl);
  if (PG.sel && !un.includes(PG.sel)) PG.sel = null;
  return `<div id=chs class=chs><b>🔮 Talismã da temporada</b>${
    un.length
      ? `<div class=row>${un.map((k) => `<button type=button class="chm${PG.sel == k ? " on" : ""}" onclick="chPick('${k}')" aria-pressed=${PG.sel == k}><span>${CHARM[k].ic}</span><b>${CHARM[k].n}</b><small>${CHARM[k].d}</small></button>`).join("")}</div>`
      : `<p class=sm>Nenhum talismã ainda. Conquistas liberam talismãs (veja 🏅 Conquistas no menu).</p>`
  }</div>`;
}
{
  const dt0 = det;
  det = function (i) {
    dt0(i);
    const c = document.querySelector("#det .detc > .c");
    if (c) c.insertAdjacentHTML("beforebegin", chHtml());
  };
  const st0 = start;
  start = function (me) {
    st0(me);
    S.charm = PG.sel && chUnl(PG.sel) ? PG.sel : null;
    if (!S.charm) return;
    const c = CHARM[S.charm];
    if (S.charm == "coroa") {
      S.fame[S.me] = Math.min(100, S.fame[S.me] + 12);
      S.qs.forEach((x) => x != S.me && (S.rel[x] = Math.min(1000, S.rel[x] + 60)));
    }
    chEp();
    lg(-1, `🔮 Talismã da temporada: ${c.ic} ${c.n}`);
    save();
    hudR();
  };
  const nx0 = nxt;
  nxt = function () {
    const r = nx0();
    chEp();
    pgCheck();
    return r;
  };
  const rn0 = run;
  run = function (perf) {
    const w = ce().w || {};
    const b = chOn("mic") && (w.hum || 0) + (w.atu || 0) >= 0.5 ? 8 : 0;
    const r = rn0(perf + b);
    if (b) {
      const h = A.querySelector("h2");
      h && h.insertAdjacentHTML("afterend", `<p class=sm>🎤 Microfone de Ouro: <b>+8</b> na sua prova.</p>`);
    }
    if (!S.spec && S.hist[S.me][S.ep] == "WIN") achGive("win1");
    if (!S.spec && perf >= 90) achGive("p100");
    return r;
  };
  const le0 = wLipEnd;
  wLipEnd = function (w, l) {
    le0(w, l);
    if (w == S.me && !ce().f && !S.as && S.bt && S.bt.includes(S.me)) achGive("lip1");
  };
  const cr0 = crown;
  crown = function (w, l) {
    if (S.qs.includes(S.me)) {
      const k = typeof arcOf == "function" && arcOf();
      if (k == "vil") achGive("vil");
      if (k == "que") achGive("que");
    }
    cr0(w, l);
    achSeasonEnd(w == S.me);
  };
  const ov0 = over;
  over = function () {
    ov0();
    achSeasonEnd(false);
  };
  const ar0 = arc;
  arc = function (g) {
    achAdd("arcade");
    return ar0(g);
  };
  const wk0 = werk;
  werk = function () {
    wk0();
    pgCheck();
  };
}
// bônus do talismã aplicados no começo de cada episódio
function chEp() {
  if (!S || !S.charm || S.spec || !S.qs.includes(S.me) || S.chE === S.ep) return;
  S.chE = S.ep;
  if (S.charm == "glam") S.glam = Math.min(25, S.glam + 6);
  if (S.charm == "agenda" && S.ep <= 2) S.ap = Math.max(S.ap, 5);
  if (S.charm == "espelho") {
    S.prep = Math.min(30, S.prep + 4);
    const w = ce().w || {},
      fav = S.qs
        .filter((x) => x != S.me)
        .map((x) => [x, Object.keys(w).reduce((a, k) => a + Q[x].s[k] * w[k], 0)])
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map((x) => Q[x[0]].n);
    if (fav.length) lg(-1, `🪞 Espelho Mágico: as favoritas de “${ce().t}” são ${fav.join(" e ")}.`);
  }
}
function pgCheck() {
  if (!S || S.spec || !S.qs || !S.qs.includes(S.me)) return;
  if (Object.keys(S.ally || {}).filter((x) => S.ally[x] && S.qs.includes(+x)).length >= 3) achGive("ally3");
  if (S.qs.some((x) => (S.rom[x] || 0) >= 70)) achGive("couple");
  if (S.rt && (S.elo || []).includes(S.me)) achGive("phoenix");
}
