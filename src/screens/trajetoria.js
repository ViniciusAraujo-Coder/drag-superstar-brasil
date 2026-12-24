// =====================================================================
// 🧭 TRAJETÓRIAS (4.0): a temporada inteira num "palco" de linhas do tempo
// Cada queen é uma linha; cada episódio é uma luz no caminho até a final.
// Vitória e top brilham em ouro e rosa; salva é um ponto discreto; bottom é
// vermelho; quem sai tem a luz apagada e o resto do caminho escurece.
// Tocar numa queen abre o cartão dela: resumo em ícones, o caminho grande e
// os momentos marcantes (crônica de story.js).
// Usado na aba 🧭 do painel e nas conversas da Grande Final.
// Carregado depois de story.js (usa syOf, syIn, nm1, bio, av).
// =====================================================================

// resultado do episódio → aparência da luz
const TL_RES = {
  WIN: { c: "win", t: "♛", n: "Venceu o desafio" },
  TOP2: { c: "win", t: "★", n: "Top 2 da final" },
  HIGH: { c: "top", t: "▲", n: "Entre as melhores" },
  SAFE: { c: "safe", t: "", n: "Salva" },
  LOW: { c: "low", t: "▼", n: "Entre as piores, mas salva" },
  BOTTOM: { c: "btm", t: "♪", n: "Venceu o Lip Sync de Sobrevivência" },
  ELIM: { c: "out", t: "✖", n: "Apagou a luz" },
  DES: { c: "out", t: "⚑", n: "Desistiu" },
  EXP: { c: "out", t: "⊘", n: "Expulsa" },
  "3º": { c: "brz", t: "3º", n: "3º lugar" },
  "4º": { c: "brz", t: "4º", n: "4º lugar" },
};
// ícone do temperamento (a personalidade de cada queen)
const TL_TEMP = { debochada: "😏", caótica: "🌪️", dramática: "🎭", vaidosa: "💅", misteriosa: "🔮", festeira: "🪩", raiz: "🌵", doce: "🍬" };
const tlTemp = (i) => {
  const t = (bio(i) || {}).temp || "doce";
  return `${TL_TEMP[t] || "✨"} ${t}`;
};
const tlOut = (r) => /^(ELIM|DES|EXP)$/.test(r || "");
// Sem spoiler: um episódio só aparece depois do veredito.
// Antes do próximo episódio começar, o resultado da semana só é público quando alguém já saiu
// (ou quando a temporada terminou).
function tlDone(k) {
  if (!S || !S.hist) return false;
  if (k < S.ep || S.win != null) return true;
  if (k > S.ep) return false;
  return Q.some((q) => tlOut((S.hist[q.id] || [])[k]));
}
const tlEps = () => {
  let n = 0;
  while (n <= S.ep && tlDone(n)) n++;
  return n;
};
// colunas do caminho: episódios já decididos + os que faltam até a final
const tlCols = () => Math.max(8, S.ep + 1);
const tlFin = (k) => (S.fn && k == S.ep) || (!S.fn && k == tlCols() - 1);
const tlEpOf = (e) => (e.ep >= 7 && S.fn ? S.ep : e.ep);
function tlTitle(k) {
  try {
    if (S.fn && k == S.ep) return "Grande Final";
    const e = S.epi && typeof EPOOL != "undefined" ? EPOOL[S.epi[k]] : null;
    return e ? e.t : "Episódio " + (k + 1);
  } catch (e) {
    return "Episódio " + (k + 1);
  }
}
function tlStats(i) {
  const N = tlEps(),
    h = (S.hist[i] || []).slice(0, N).filter((x) => x),
    n = (k) => h.filter((x) => x == k).length;
  return { w: n("WIN") + n("TOP2"), t: n("HIGH"), b: n("BOTTOM"), l: n("LOW"), s: (S.lsw || {})[i] || 0, out: h.some(tlOut) };
}
// posição atual entre quem segue na disputa (pelos pontos já anunciados)
function tlRank(i) {
  const N = tlEps(),
    pts = (x) => (S.hist[x] || []).slice(0, N).reduce((a, p) => a + (PT[p] || 0), 0);
  return 1 + S.qs.filter((x) => x != i && pts(x) > pts(i)).length;
}
function tlStatus(i) {
  const N = tlEps(),
    h = (S.hist[i] || []).slice(0, N),
    k = h.findIndex(tlOut);
  if (S.win === i) return { c: "crown", t: "👑 Campeã da temporada" };
  if (S.win != null && S.ru === i) return { c: "gold", t: "🥈 Vice-campeã" };
  if (S.win != null && S.th === i) return { c: "gold", t: "🥉 3º lugar" };
  if (k >= 0) return { c: "out", t: `${h[k] == "DES" ? "🏳️ Desistiu" : h[k] == "EXP" ? "🚫 Expulsa" : "💡 Apagou a luz"} · ep. ${k + 1}` };
  if (syIn(i)) return { c: "in", t: `✨ Na disputa · ${tlRank(i)}º lugar` };
  return { c: "out", t: "💡 Fora da disputa" };
}
// eventos marcantes já anunciados (a vitória já aparece como coroa no caminho)
const tlMoments = (i, min) => (typeof syOf == "function" ? syOf(i).filter((e) => e.imp >= (min || 4) && tlDone(tlEpOf(e)) && !/^(win|mywin)$/.test(e.k)) : []);

// o caminho: uma luz por episódio, ligadas por uma linha; depois da saída, tudo apaga
function tlTrack(i, mode) {
  const N = tlEps(),
    C = tlCols(),
    h = S.hist[i] || [],
    ev = mode == "big" ? tlMoments(i) : [],
    alive = !h.slice(0, N).some(tlOut) && S.win == null;
  let out = "",
    gone = false;
  for (let k = 0; k < C; k++) {
    const r = k < N ? h[k] : null,
      R2 = TL_RES[r] || null,
      fin = tlFin(k),
      e1 = ev.find((e) => tlEpOf(e) == k);
    let cls = "tl-n",
      tip;
    if (gone) cls += " off";
    else if (R2) cls += " " + R2.c;
    else if (k < N) cls += " none";
    else cls += alive ? " todo" : " off";
    if (fin) cls += " fin";
    if (k == S.ep && !tlDone(k) && alive) cls += " now";
    tip = `${fin ? "Final" : "Ep. " + (k + 1)} · ${tlTitle(k)}: ${R2 ? R2.n : gone ? "—" : k < N ? "não competiu" : "ainda vai acontecer"}${e1 ? " · " + e1.t : ""}`;
    out += `<li class="${cls}" title="${tip.replace(/"/g, "'")}">${e1 ? `<i class=tl-ev aria-hidden=true>${e1.ic}</i>` : ""}<b>${R2 ? (mode == "big" ? LB[r] || R2.t : LBS[r] || R2.t) : fin && !gone ? "♛" : ""}</b>${mode == "big" ? `<small>${fin ? "F" : k + 1}</small>` : ""}<span class=sr>${tip}</span></li>`;
    if (R2 && R2.c == "out") gone = true;
  }
  return `<ol class="tl-track${mode == "big" ? " big" : ""}">${out}</ol>`;
}
// cartão de uma queen: quem é, como está, o caminho grande e os momentos
function tlCard(i, compact) {
  const s = tlStats(i),
    st = tlStatus(i),
    mo = tlMoments(i, 5)
      .sort((a, b) => b.imp - a.imp || b.ep - a.ep)
      .slice(0, compact ? 1 : 4)
      .sort((a, b) => a.ep - b.ep),
    ic = [
      ["♛", s.w, s.w == 1 ? "vitória" : "vitórias", "win"],
      ["▲", s.t, "no top", "top"],
      ["♪", s.b, s.b == 1 ? "lip sync" : "lip syncs", "btm"],
    ].filter((x) => x[1]);
  return `<div class="tl-card${compact ? " cmp" : ""} st-${st.c}"><div class=tl-hd>${av(Q[i], 64, S.win === i ? 1 : 0)}<div class=tl-hdt><b>${Q[i].n}${i == S.me ? " <em>você</em>" : ""}</b><span class=tl-tp>${tlTemp(i)}</span><span class="tl-stt ${st.c}">${st.t}</span></div></div>${
    ic.length ? `<div class=tl-sum>${ic.map(([a, n, l, c]) => `<span class="tl-k ${c}"><i>${a}</i><b>${n}</b><small>${l}</small></span>`).join("")}</div>` : `<p class=tl-none>${tlEps() ? "Uma temporada discreta até aqui: sem top e sem bottom." : "A temporada está só começando."}</p>`
  }${tlTrack(i, "big")}${mo.length ? `<ol class=tl-mo>${mo.map((e) => `<li><i>${e.ic}</i><small>${tlFin(tlEpOf(e)) ? "Final" : "Ep. " + (tlEpOf(e) + 1)}</small><span>${e.t || ""}</span></li>`).join("")}</ol>` : ""}</div>`;
}
const TL_LEG = `<p class=tl-leg aria-label="legenda"><span><i class="tl-n win"><b>♛</b></i>venceu</span><span><i class="tl-n top"><b>▲</b></i>top</span><span><i class="tl-n safe"><b></b></i>salva</span><span><i class="tl-n low"><b>▼</b></i>quase</span><span><i class="tl-n btm"><b>♪</b></i>lip sync</span><span><i class="tl-n out"><b>✖</b></i>saiu</span></p>`;

// aba do painel: o elenco em linhas; toque numa queen para abrir o cartão dela
let TSEL = null;
function tlOrder() {
  const N = tlEps(),
    all = Q.map((q) => q.id).filter((i) => S.hist[i] && (syIn(i) || (S.hist[i] || []).some((x) => x))),
    outEp = (i) => {
      const k = (S.hist[i] || []).slice(0, N).findIndex(tlOut);
      return k < 0 ? 99 : k;
    },
    isIn = (i) => outEp(i) == 99 && (syIn(i) || S.win != null),
    pts = (x) => (S.hist[x] || []).slice(0, N).reduce((a, p) => a + (PT[p] || 0), 0),
    place = (i) => (S.win === i ? 0 : S.ru === i ? 1 : S.th === i ? 2 : 3),
    inn = all.filter(isIn).sort((a, b) => place(a) - place(b) || pts(b) - pts(a)),
    out = all.filter((i) => !isIn(i)).sort((a, b) => outEp(b) - outEp(a));
  return { inn, out };
}
function tlHead() {
  const C = tlCols(),
    N = tlEps();
  let o = "";
  for (let k = 0; k < C; k++) o += `<li class="${k < N ? "on" : ""}${k == S.ep ? " now" : ""}${tlFin(k) ? " fin" : ""}" title="${tlTitle(k).replace(/"/g, "'")}">${tlFin(k) ? "♛" : k + 1}</li>`;
  return `<div class=tl-row0><span>Episódio</span><ol>${o}</ol></div>`;
}
{
  PSUB.tra = "o caminho de cada queen até a final";
  PANE.tra = function () {
    const { inn, out } = tlOrder(),
      L = inn.concat(out);
    if (TSEL == null || !L.includes(TSEL)) TSEL = L.includes(S.me) ? S.me : L[0];
    const row = (i) => {
      const st = tlStatus(i);
      return `<li><button type=button class="tl-q${i == TSEL ? " on" : ""} st-${st.c}" aria-pressed=${i == TSEL} onclick="TSEL=${i};sideR()">${av(Q[i], 32, S.win === i ? 1 : 0)}<span class=tl-nm><b>${i == S.me ? "Você" : nm1(i)}</b><small>${st.c == "in" ? (tlEps() ? tlRank(i) + "º" : "") : st.c == "crown" ? "👑" : st.c == "gold" ? (S.ru === i ? "vice" : "3º") : ""}</small></span>${tlTrack(i)}</button></li>`;
    };
    return `<div class=tl-wrap><div class=tl-board>${tlHead()}${inn.length ? `<h4 class=tl-g>${S.win != null ? "A final" : "Na disputa"} <small>${inn.length}</small></h4><ol class=tl-list>${inn.map(row).join("")}</ol>` : ""}${
      out.length ? `<h4 class="tl-g off">Apagaram a luz <small>${out.length}</small></h4><ol class="tl-list gone">${out.map(row).join("")}</ol>` : ""
    }</div><aside class=tl-side>${TSEL != null ? tlCard(TSEL) : ""}${TL_LEG}</aside></div>`;
  };
}
// 4.1 · faixa da trajetória para a conversa da Grande Final: uma linha só (rosto, nome,
// situação, resumo e o caminho) e, embaixo, o momento mais marcante em uma linha.
// Fica acima da fala da Madame sem disputar espaço com ela.
function tlStrip(i) {
  const s = tlStats(i),
    st = tlStatus(i),
    mo = tlMoments(i, 5).sort((a, b) => b.imp - a.imp || b.ep - a.ep)[0],
    ic = [
      ["♛", s.w, s.w == 1 ? "vitória" : "vitórias", "win"],
      ["▲", s.t, "no top", "top"],
      ["♪", s.b, s.b == 1 ? "lip sync" : "lip syncs", "btm"],
    ].filter((x) => x[1]);
  return `<div class="tl-strip st-${st.c}">${av(Q[i], 48, S.win === i ? 1 : 0)}<div class=tl-sid><b>${Q[i].n}${i == S.me ? " <em>você</em>" : ""}</b><span class="tl-stt ${st.c}">${st.t}</span></div>${
    ic.length ? `<div class=tl-sum>${ic.map(([a, n, l, c]) => `<span class="tl-k ${c}" title="${n} ${l}"><i>${a}</i><b>${n}</b><small>${l}</small></span>`).join("")}</div>` : ""
  }${tlTrack(i, "big")}${mo ? `<p class=tl-smo><i>${mo.ic}</i><small>${tlFin(tlEpOf(mo)) ? "Final" : "Ep. " + (tlEpOf(mo) + 1)}</small><span>${mo.t || ""}</span></p>` : ""}</div>`;
}
// na Grande Final a conversa mostra a trajetória desenhada (a Madame não precisa narrar tudo)
{
  const ft1 = finTalk;
  finTalk = function () {
    const r = ft1.apply(this, arguments);
    try {
      const F2 = S.fin,
        i = F2 && F2.q[F2.k],
        jc = A.querySelector(".jc");
      if (i != null && jc) jc.outerHTML = tlStrip(i);
    } catch (e) {}
    return r;
  };
}
