// ================= DIAMANTE 40 · a Edição Diamante (temporada só de campeãs) =================
//   Uma variação do All Stars: as mesmas regras (Lip Sync pelo Legado, batom, Bastidores, memória),
//   mas o elenco é só de queens que já foram coroadas. O que muda:
//   · SELEÇÃO: na tela do All Stars, um seletor "⭐ All Stars / 💎 Edição Diamante". No Diamante só
//     aparecem as campeãs do Hall da Fama (o resto da tela, filtros e sugestões, continua igual).
//   · ESTADO: S.dia = 1 (vem de DIAM, ligado só por asGo). O tema da abertura é "Realeza de Ouro".
//   · VISUAL: body.dia troca a paleta do jogo por prata, ouro e cristal (diamante40.css), com brilhos
//     discretos por cima do cenário. A tela do elenco vira a "Galeria das Coroas".
//   · LOOK: durante a temporada cada campeã usa joias (tiara, brincos candelabro, colar) se não tiver
//     as dela. O Hall da Fama guarda o look original: as joias são só desta edição.
//   · ARQUIVO: cada queen leva q.dia=1, então as entradas do Hall saem marcadas e o rótulo vira
//     "All Stars N · Diamante" (flow4.js, snLbl).
let DIAM = 0;
const DIA_MIN = 4; // campeãs necessárias para abrir a edição
const diaCamp = (g) => g && g.crowns > 0;
const diaN = () => {
  try {
    return Object.values(hofQ()).filter(diaCamp).length;
  } catch (e) {
    return 0;
  }
};
// a abertura do programa usa o tema 1 (Realeza de Ouro); durante a edição ele se apresenta como Diamante
const DIA_ID0 = typeof SHW_ID != "undefined" ? SHW_ID[1] : null,
  DIA_ID = DIA_ID0 && { ...DIA_ID0, n: "EDIÇÃO DIAMANTE", s: "Só campeãs. Só uma coroa.", a: "#e3ecff", b: "#0b0e1c" };
// o letreiro desenhado da abertura (videoteca9.js, VT.X.ED) também troca: "Edição / Diamante" em prata e cristal
const DIA_ED0 = window.VT && VT.X && VT.X.ED ? VT.X.ED[1] : null,
  DIA_ED = DIA_ED0 && { ...DIA_ED0, ln: [["Edição", 0.55], ["Diamante", 1]], r: ["#ffffff", "#e3ecff", "#9fb6d9", "#bfe8ff"], o: "#0b0e1c", x: "#4a5a80", d: "Só campeãs. Cada uma já teve a coroa; agora todas disputam a mesma." };
function diaSync() {
  try {
    const on = !!(DIAM || (typeof S != "undefined" && S && S.dia && S.qs));
    document.body.classList.toggle("dia", on);
    if (DIA_ID) SHW_ID[1] = on ? DIA_ID : DIA_ID0;
    if (DIA_ED) VT.X.ED[1] = on ? DIA_ED : DIA_ED0;
  } catch (e) {}
}

// letreiro do topo (canal10.js): prata com reflexo de ouro
try {
  if (window.CX && CX.LT) CX.LT.dia = { f: "Abril Fatface", r: ["#ffffff", "#e3ecff", "#9fb6d9", "#ffe08a"], o: "#0b0e1c", x: "#4a5a80" };
} catch (e) {}
// a tela vira uma "moldura" do canal10 com título e letreiro próprios (o h2 sai: o título sobe para a barra)
function diaMoldura(root, t, o, back) {
  if (!root) return;
  root.classList.add("cx");
  Object.assign(root.dataset, { k: "dia", t, o, l: "dia", th: 1, back });
  const h2 = root.querySelector("h2");
  h2 && h2.remove();
}

// ---------- 1. seleção ----------
{
  const al0 = allst;
  allst = window.allst = function () {
    const dia = !!AS39.dia,
      h0 = hofQ;
    DIAM = 0;
    if (dia) {
      // só as campeãs entram na tela (sugestões, abas e filtros usam a mesma lista)
      hofQ = function () {
        const G = h0.apply(this, arguments),
          O = {};
        Object.keys(G).forEach((k) => diaCamp(G[k]) && (O[k] = G[k]));
        return O;
      };
    }
    try {
      al0.apply(this, arguments);
    } finally {
      hofQ = h0;
    }
    document.body.classList.toggle("dia", dia);
    try {
      const r = A.querySelector(".as39");
      if (!r) return;
      const n = diaN(),
        h2 = r.querySelector("h2"),
        sub = r.querySelector(".sub");
      if (dia) {
        r.classList.add("dia40");
        if (h2) h2.innerHTML = "💎 Edição Diamante";
        if (sub) sub.innerHTML = `Só campeãs. Cada uma já levou uma coroa para casa, e agora todas disputam a mesma. As regras são as do All Stars: Lip Sync pelo Legado e batom. ${n < DIA_MIN ? `<b class=dia40-av>Você precisa de pelo menos ${DIA_MIN} campeãs no Hall da Fama (tem ${n}). Termine mais temporadas para abrir esta edição.</b>` : ""}`;
        const go = r.querySelector(".asbar .btn:not(.ghost)");
        if (go && SEL.length < DIA_MIN) {
          go.disabled = true;
          go.title = `Escolha pelo menos ${DIA_MIN} campeãs`;
        }
      }
      const sw = `<div class=dia40-sw role=tablist><button type=button class="${dia ? "" : "on"}" onclick="AS39.dia=0;SEL=[];allst()"><b>⭐ All Stars</b><small>veteranas de todas as temporadas</small></button><button type=button class="${dia ? "on" : ""}" onclick="AS39.dia=1;SEL=[];AS39.s='all';allst()"><b>💎 Edição Diamante</b><small>só campeãs · ${n} ${n == 1 ? "disponível" : "disponíveis"}</small></button></div>`;
      if (h2) h2.insertAdjacentHTML("afterend", sw);
      if (dia) diaMoldura(r, "Edição Diamante", "SÓ CAMPEÃS", "window.title()");
    } catch (e) {
      console.error("[dia] seleção", e);
    }
  };
}
{
  const go0 = asGo;
  asGo = window.asGo = function () {
    DIAM = AS39.dia ? 1 : 0;
    if (DIAM && SEL.length < DIA_MIN) return;
    return go0.apply(this, arguments);
  };
}
// no Diamante o elenco é só de campeãs: reset() não completa com queens sorteadas
{
  const rs0 = reset;
  reset = window.reset = function (h) {
    const r = rs0.apply(this, arguments);
    if (DIAM && Array.isArray(h) && h.length >= DIA_MIN && Q.length > h.length) Q.splice(h.length);
    return r;
  };
}
// sair da seleção pelo "Voltar" desliga o tema
{
  const t0 = window.title;
  window.title = function () {
    DIAM = 0;
    const r = t0.apply(this, arguments);
    diaSync();
    return r;
  };
}

// ---------- 2. tela do elenco: a Galeria das Coroas ----------
{
  const sh0 = shw;
  shw = window.shw = function () {
    const r = sh0.apply(this, arguments);
    try {
      diaSync();
      if (!DIAM || !Array.isArray(Q) || !Q.length) return r;
      const G = hofQ(),
        cor = (q) => {
          const g = G[qKey(q)];
          return g ? g.crowns : 1;
        },
        tot = Q.reduce((a, q) => a + cor(q), 0),
        h2 = A.querySelector("h2");
      const html = `<div class=dia40-gal><span class=dia40-k>EDIÇÃO DIAMANTE</span><b>A Galeria das Coroas</b><p>${Q.length} campeãs, ${tot} coroas na mesma sala. Só uma sai com a próxima.</p></div>`;
      const c4 = A.querySelector(".c4");
      if (c4) {
        c4.insertAdjacentHTML("afterbegin", html);
        // "Novo elenco" sortearia queens que nunca venceram: no Diamante o elenco é o escolhido
        c4.querySelectorAll(".c4-tools button").forEach((b) => /pick\(\)/.test(b.getAttribute("onclick") || "") && b.remove());
        diaMoldura(c4, "Elenco · Edição Diamante", "ELENCO", "window.title()");
      } else if (h2) h2.insertAdjacentHTML("afterend", html);
    } catch (e) {
      console.error("[dia] galeria", e);
    }
    return r;
  };
}

// ---------- 3. começar a temporada ----------
const DIA_JOIA = { ac: 2, er: 4, nk: 1 }; // tiara, candelabro, colar dourado
{
  const st0 = start;
  start = window.start = function () {
    const nova = DIAM;
    diaSync(); // antes da abertura, que já roda dentro do start
    if (nova && window.VT) VT.theme = 1; // a abertura sorteia o tema dentro do start: aqui ele já vem escolhido
    const r = st0.apply(this, arguments);
    try {
      // a marca da edição fica em cada queen: o Hall copia a queen inteira, então a entrada sai com dia=1
      // (mesmo quando a gravação só entra no Hall depois, no lançamento). Quem veio do Hall com a marca
      // de um Diamante antigo perde a marca numa temporada comum.
      Q.forEach((q) => {
        delete q.dia;
        delete q.diaO;
      });
      if (nova && S && S.as) {
        S.dia = 1;
        S.thm = 1; // Realeza de Ouro
        if (S.promo) S.promo.id = 1;
        Q.forEach((q) => {
          q.dia = 1;
          const o = q.o || {},
            bk = {};
          Object.keys(DIA_JOIA).forEach((k) => {
            if (!(o[k] | 0)) {
              bk[k] = o[k];
              o[k] = DIA_JOIA[k];
            }
          });
          if (Object.keys(bk).length) q.diaO = bk;
        });
      }
    } catch (e) {
      console.error("[dia] start", e);
    }
    DIAM = 0;
    diaSync();
    return r;
  };
}
// carregar um save também acerta o tema
if (typeof cont == "function") {
  const c0 = cont;
  cont = window.cont = function () {
    const r = c0.apply(this, arguments);
    diaSync();
    return r;
  };
}

// ---------- 4. Hall da Fama: guarda o look original (as joias são só desta edição) ----------
{
  const h0 = hof;
  hof = window.hof = function () {
    const dia = S && S.dia,
      sv = [];
    if (dia)
      Q.forEach((q) => {
        if (!q.diaO) return;
        const cur = {};
        Object.keys(q.diaO).forEach((k) => {
          cur[k] = q.o[k];
          q.diaO[k] === undefined ? delete q.o[k] : (q.o[k] = q.diaO[k]);
        });
        const bk = q.diaO;
        delete q.diaO;
        sv.push([q, cur, bk]);
      });
    let r;
    try {
      r = h0.apply(this, arguments);
    } finally {
      // a temporada continua com as joias até o fim (hof roda na final)
      sv.forEach(([q, cur, bk]) => {
        Object.assign(q.o, cur);
        q.diaO = bk;
      });
    }
    return r;
  };
}
