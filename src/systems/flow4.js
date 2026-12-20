// 4.0 · FLUXO DOS GRANDES MOMENTOS
// Uma regra só: quando a cutscene já mostrou o momento (despedida, Brilho/Apagão Duplo, coroação),
// a tela seguinte NÃO repete a cena. Ela só fecha o momento, com pouco texto e o próximo passo.
//   FLOW.cut = "elim" | "ds" | "dx" | "crown"  → marcado pelos ganchos do cine.js, limpo aqui depois do uso.
const FLOW = { cut: null };

// o palco depois da despedida: sem a segunda caminhada de saída
{
  const sc0 = scene;
  scene = function (k, o) {
    if (k == "elim" && o && FLOW.cut && FLOW.cut != "ds") arguments[1] = Object.assign({}, o, { gone: [] });
    return sc0.apply(this, arguments);
  };
}

// eliminação depois da cutscene.
// 4.2: a cutscene SUBSTITUI a apresentação antiga. Antes, o fim da cena voltava para o palco do veredito
// com o cartão de despedida por cima (parecia que a cena anterior continuava). Agora o estado da
// eliminação é aplicado (core/story/fx já rodaram) e o jogo segue direto para o próximo passo:
// Bastidores (ou o próximo episódio, assistindo) ou "Fim da jornada" quando quem saiu foi você.
// O Brilho Duplo continua na tela de reações e escolha (é uma decisão da jogadora, não uma repetição).
function flowAfterElim(w, l, t) {
  const cut = FLOW.cut;
  FLOW.cut = null;
  if (!S || (cut != "elim" && cut != "dx")) return;
  if (cut == "elim" && (t == "ds" || t == "dx" || l == null || !Q[l])) return;
  const gone = cut == "dx" ? (S.ls || []).slice() : [l],
    pl = gone.includes(S.me) && !S.spec;
  if (typeof shwCut == "function") shwCut(); // nenhuma narração antiga continua escrevendo no painel (d5Kill)
  if (pl) return over();
  return untuck();
}

// ---------- ENCERRAMENTO DA TEMPORADA: uma tela só ----------
function flowEnd(w, l) {
  if (!S || !Q[w]) return;
  TOAST = null;
  gm("full");
  INS = 0; // sem a barra de energia/moral/fama: a temporada acabou
  hudR();
  const me = S.me,
    t = S.th !== w && S.th !== l ? S.th : null,
    tm = typeof tmT == "function" && tmT() ? `${tmT().e} ${tmT().n}` : "",
    crownT = typeof tmCrown == "function" ? tmCrown() : "A Superstar da Temporada",
    place = (() => {
      try {
        const r = rk().find((x) => x[0] === me);
        return r ? r[1] : null;
      } catch (e) {
        return null;
      }
    })(),
    msg = S.spec && me != null && !S.qs.includes(me) && w !== me ? `Você assistiu ao fim da temporada. ${Q[me].n} terminou em ${place}º lugar.` : w === me ? "<b>Você venceu a temporada!</b> Seu nome já está no Mural da Fama." : me === l ? "Você foi <b>vice-campeã</b>. Que final!" : me === t ? "Você ficou em <b>3º lugar</b>. Que temporada!" : place ? `Você terminou em <b>${place}º lugar</b>.` : "",
    slot = (i, k, big) => (i == null || !Q[i] ? "" : `<div class="fe-pl fe-p${k}${i === me ? " fe-me" : ""}">${big ? '<div class=fe-cr aria-hidden="true">👑</div>' : ""}${av(Q[i], big ? 132 : 84, 1)}<b>${Q[i].n}</b><span>${k == 1 ? crownT : k + "º lugar"}</span></div>`);
  A.innerHTML = `<div class=fe><div class=fe-k>${snLbl()}${tm ? " · " + tm : ""}</div><h2 class=fe-h>Fim de temporada</h2><div class=fe-pod>${slot(l, 2)}${slot(w, 1, 1)}${slot(t, 3)}</div><p class=fe-msg>${msg}</p><div class="c fe-bt"><button class=btn onclick=pick()>💋 Nova temporada</button><button class="btn ghost" onclick=allst()>⭐ Montar All Stars</button></div><details class=fe-more><summary>📜 Prêmios e ranking completo</summary>${awd()}${tbl()}</details></div>`;
  try {
    const b = A.querySelector(".fe-bt .btn");
    b && b.focus({ preventScroll: true });
  } catch (e) {}
}

(() => {
  const css = `
.fl-elim{display:flex;gap:16px;align-items:center;padding:6px 4px}
.fl-por{flex:none}
.fl-tx{min-width:0}
.fl-tx h3{margin:2px 0 4px;color:#fff;font-size:clamp(20px,3vw,26px)}
.fl-k{font:9px/1.6 'Press Start 2P','VT323',monospace;color:#ff2d55;letter-spacing:1px}
.fl-tx .bye{margin-top:6px}
@media(max-width:520px){.fl-elim{flex-direction:column;text-align:center}}
.fe{text-align:center}
.fe-k{font:9px/1.6 'Press Start 2P','VT323',monospace;color:#ffd24a;opacity:.9;letter-spacing:1px}
.fe-h{margin:6px 0 10px}
.fe-pod{display:flex;justify-content:center;align-items:flex-end;gap:clamp(8px,3vw,28px);margin:6px 0 4px}
.fe-pl{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px 8px;border:3px solid #000;background:#2a0845;box-shadow:inset 0 0 0 2px #7b2cff;min-width:0;max-width:30%}
.fe-pl b{font-size:clamp(16px,2.2vw,20px);line-height:1.05}
.fe-pl span{font-size:15px;opacity:.85}
.fe-p1{order:2;background:#3a1d08;box-shadow:inset 0 0 0 3px #ffd24a,0 0 26px #ffd24a55;padding-top:4px}
.fe-p1 b{color:#ffd24a;font-size:clamp(19px,2.8vw,26px)}
.fe-p2{order:1}.fe-p3{order:3}
.fe-me{outline:3px solid #ff2bd6;outline-offset:2px}
.fe-cr{font-size:30px;line-height:1;animation:feCr 2.4s ease-in-out infinite}
@keyframes feCr{50%{transform:translateY(-4px)}}
.fe-msg{margin:10px 0 4px;font-size:20px}
.fe-more{margin-top:10px;text-align:left}
.fe-more summary{cursor:pointer;text-align:center;color:#ffd24a;padding:6px;font-size:18px}
@media (prefers-reduced-motion:reduce){.fe-cr{animation:none}}`;
  const st = document.createElement("style");
  st.id = "flow4css";
  st.textContent = css;
  document.head.appendChild(st);
})();

// ---------- ritmo: as narrações do painel respiram um pouco mais (o modo ⚡ Rápida continua como estava) ----------
{
  const sq0 = seq;
  seq = function (st) {
    const f = (typeof CFG != "undefined" && [1.15, 1.2, 1][CFG.speed]) || 1;
    return sq0.call(this, f == 1 ? st : st.map(([ms, fn]) => [Math.round(ms * f), fn]));
  };
}

// 4.3 · NUMERAÇÃO DAS TEMPORADAS
// S.sn continua sendo o identificador único da temporada (chave do Hall da Fama, das relações etc.).
// O número que aparece na tela é próprio de cada formato: Temporada 1, 2… e All Stars 1, 2…
// Contadores separados: dsb_snr (regulares) e dsb_sna (All Stars). Entradas antigas sem "sl" são numeradas
// pela ordem em que aparecem no Hall da Fama, dentro do próprio formato.
function snOld(as) {
  const seen = {};
  hofl().forEach((x) => { if (!!x.as == !!as && x.sl == null) seen[x.ss || 0] = 1; });
  return Object.keys(seen).map(Number).sort((a, b) => a - b);
}
// 8.0 · o número novo é o menor que ninguém usa no mesmo formato: nem o Hall da Fama nem os saves guardados
// (o slot que vai ser sobrescrito não conta). Temporada abandonada não deixa buraco e nada se repete; os números
// já dados (sl) nunca mudam. O contador dsb_snr/dsb_sna fica só como registro do último número dado.
function snUsed(as, skip) {
  const u = new Set();
  try {
    hofl().forEach((x) => { if (!!x.as == !!as) u.add(+snN(x) || 0); });
    for (let n = 1; n <= 3; n++) {
      if (n == skip) continue;
      const d = load(n);
      if (d && d.S && !d.S.mm && !!d.S.as == !!as && d.S.sl != null) u.add(+d.S.sl);
    }
  } catch (e) {}
  return u;
}
function snPeek(as, skip) {
  const u = snUsed(as, skip);
  let n = 1;
  while (u.has(n)) n++;
  return n;
}
function snNext(as) {
  snFix();
  const n = snPeek(as, typeof CUR != "undefined" ? CUR : 0);
  try { localStorage.setItem(as ? "dsb_sna" : "dsb_snr", n); } catch (e) {}
  return n;
}
// número exibido de uma temporada (S) ou de uma entrada do Hall da Fama (x)
function snN(x) {
  x = x || S;
  if (!x) return 1;
  if (x.sl != null) return x.sl;
  if (x === S && S) {
    // save antigo sem sl: procura a própria temporada no Hall da Fama
    const e = hofl().find((h) => h.ss == S.sn && !!h.as == !!S.as && h.sl != null);
    if (e) return (S.sl = e.sl);
    // 8.0: save antigo que ainda não está no Hall: ganha agora um número livre (e fica com ele)
    if (S.qs && !S.mm) return (S.sl = snPeek(S.as, typeof CUR != "undefined" ? CUR : 0));
  }
  const ss = x.ss != null ? x.ss : x.sn,
    i = snOld(x.as).indexOf(ss || 0);
  return i >= 0 ? i + 1 : ss || 1;
}
// 8.0 · migração única: entradas antigas do Hall da Fama (sem "sl") ganham número fixo. Ficam com o número que
// já mostravam (a ordem no Hall) se ele estiver livre; se outra temporada já usa esse número, pegam o menor livre.
function snFix() {
  try {
    const h = hofl();
    let ch = 0;
    [false, true].forEach((as) => {
      const mine = h.filter((x) => !!x.as == as),
        taken = new Set(mine.filter((x) => x.sl != null).map((x) => +x.sl)),
        old = [...new Set(mine.filter((x) => x.sl == null).map((x) => x.ss || 0))].sort((a, b) => a - b);
      old.forEach((ss, i) => {
        let n = taken.has(i + 1) ? 1 : i + 1;
        while (taken.has(n)) n++;
        taken.add(n);
        mine.forEach((x) => { if ((x.ss || 0) == ss && x.sl == null) { x.sl = n; ch = 1; } });
      });
    });
    if (ch) localStorage.setItem("dsb_hof", JSON.stringify(h));
  } catch (e) {}
}
snFix();
const snLbl = (x) => ((x || S) && (x || S).as ? "All Stars " : "Temporada ") + snN(x);
const snTag = (x) => ((x || S) && (x || S).as ? "AS" : "T") + snN(x);
{
  const st0 = start;
  start = function () {
    const r = st0.apply(this, arguments);
    try { if (S && S.sl == null) { S.sl = snNext(S.as); save(); } } catch (e) {}
    return r;
  };
  const hf0 = hof;
  hof = function () {
    const r = hf0.apply(this, arguments);
    try {
      const h = hofl();
      let ch = 0;
      h.forEach((x) => { if (x.ss == S.sn && !!x.as == !!S.as && x.sl == null) { x.sl = snN(S); ch = 1; } });
      if (ch) localStorage.setItem("dsb_hof", JSON.stringify(h));
    } catch (e) {}
    return r;
  };
  const rs0 = rst;
  rst = function () {
    const r = rs0.apply(this, arguments);
    try { ["dsb_snr", "dsb_sna"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
    return r;
  };
}

// ---------- 4.4: as notas por critério do Maxi pesam à parte ----------
// Cada Maxi 7 guarda em S.mx7 as notas por critério (0–100). Além do p, o critério mais fraco
// e a regularidade contam: um ponto fraco gritante tira até ~5 pontos de prova; tudo acima de 70 soma 2.
const MX7NM = { tema: "tema", coer: "coerência", ousadia: "ousadia", exec: "execução", execucao: "execução", cria: "criatividade", tec: "técnica", harm: "harmonia", harmonia: "harmonia", orig: "originalidade", timing: "timing", improv: "improviso", combo: "combinação", talento: "talento", plateia: "plateia", semelhanca: "semelhança", escolha: "escolhas de cena", inten: "intensidade", arco: "arco da personagem", fuga: "fuga", acc: "afinação", pres: "presença", sync: "sincronia", dest: "destaque" };
function mx7Crit() {
  const m = S && S.mx7;
  if (!m || m.ep !== S.ep) return null;
  let n = m.notas;
  if (!n) {
    n = {};
    if (m.canto) Object.assign(n, { acc: m.canto.acc, pres: m.canto.pres });
    if (m.coreo) Object.assign(n, { exec: m.coreo.exec, sync: m.coreo.sync, cria: m.coreo.cria, dest: m.coreo.dest });
  }
  const L = Object.entries(n).filter(([, v]) => typeof v == "number" && isFinite(v));
  if (L.length < 2) return null;
  L.sort((a, b) => a[1] - b[1]);
  const [k, lo] = L[0],
    nm = MX7NM[k] || k;
  if (lo < 40) return { v: Math.max(-5, (lo - 40) * 0.12), t: `o ponto fraco foi ${nm} (${Math.round(lo)})` };
  if (lo >= 70) return { v: 2, t: `regular em tudo: nenhum critério abaixo de 70` };
  return { v: 0, t: `critério mais baixo: ${nm} (${Math.round(lo)})` };
}
