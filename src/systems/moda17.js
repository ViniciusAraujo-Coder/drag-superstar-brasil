// =====================================================================
// 12.0 · ESTRATÉGIA DE LOOK: categoria, tema e risco contam de verdade
// =====================================================================
// Toda roupa pertence a uma categoria. Três coisas pesam na nota da passarela:
//   tema      dentro, em parte ou fora (até +16 / −18)
//   categoria repetir a da semana passada custa 8; repetir uma antiga, 3; estrear uma nova vale 4
//   risco     o ousado passa por um teste de execução (talento + tema + peças que combinam).
//             Deu certo: teto alto. Deu errado: desastre. Não existe bônus automático.
// Os jurados (juri17.js) leem m17De(i): o comentário sempre bate com o que aconteceu na conta.
// =====================================================================
const M17C = {
  gala: ["👗", "Vestido de gala"],
  colado: ["🧜", "Silhueta colada"],
  curto: ["💃", "Look curto"],
  corpo: ["🩱", "Body e maiô"],
  alfaiate: ["🎩", "Alfaiataria"],
  pecas: ["👖", "Calça e duas peças"],
  escultura: ["🗿", "Peça escultural"],
};
const M17F = ["gala", "colado", "pecas", "pecas", "curto", "gala", "corpo", "alfaiate", "escultura", "curto", "gala", "colado", "corpo", "colado", "curto", "curto", "alfaiate", "escultura", "gala", "pecas"];
const m17Cat = (o) => M17F[((o && o.ft) | 0) % M17F.length];
const m17Hist = (i) => {
  S.cat17 = S.cat17 || {};
  return (S.cat17[i] = S.cat17[i] || []);
};
// quantas vezes já usou, se foi na última passarela, e quanto isso pesa
function m17Rep(i, cat) {
  const H = m17Hist(i),
    n = H.filter((h) => h.c == cat).length,
    ult = H.length ? H[H.length - 1].ep : -1,
    seg = H.some((h) => h.c == cat && h.ep == ult);
  return { n, seg, d: seg ? -8 : n ? -3 : H.length ? 4 : 0 };
}
const m17X = (i) => (Q[i].s.pas + Q[i].s.cos) / 2;
// arriscar nunca é certeza: nem a melhor passarela no melhor tema passa de 85%
const m17Chance = (x, fit, o) => Math.max(0.05, Math.min(0.85, (x + (fit - 0.6) * 50 - wdClash(o) * 250 - 68 + 4) / 32));
const m17Tema = (fit) => (fit - 0.55) * 36;
// nota esperada (para o conselho do ateliê)
function m17Esp(risco, x, fit, o) {
  if (risco == 0) return 60 + (x - 60) * 0.3 + m17Tema(fit);
  if (risco == 1) return 62 + (x - 60) * 0.4 + m17Tema(fit);
  const p = m17Chance(x, fit, o || {});
  return p * 77 + (1 - p) * 34 + (x - 60) * 0.3 + m17Tema(fit);
}
function m17Conta(i, risco, fit, o, th) {
  const x = m17X(i),
    cat = m17Cat(o),
    rp = m17Rep(i, cat),
    ok = risco < 2 || Math.random() < m17Chance(x, fit, o),
    b = risco == 0 ? 60 + (x - 60) * 0.3 + R(-6, 6) : risco == 1 ? 62 + (x - 60) * 0.4 + R(-12, 12) : (ok ? 74 + R(-4, 10) : 34 + R(-8, 8)) + (x - 60) * 0.3;
  return { cat: M17C[cat][1], c: cat, risco, tema: fit, rep: rp.n + 1, ok, th, v: Math.max(0, Math.min(100, b + m17Tema(fit) + rp.d)) };
}
const m17On = () => S.m17 && S.m17.ep === S.ep && S.m17.sn === S.sn;
// o look que VOCÊ escolheu (chamado por lkp, em ui.js)
function m17Val(l) {
  if (!m17On()) S.m17 = { ep: S.ep, sn: S.sn, eu: [], n: null };
  const u = m17Conta(S.me, l[2], l[4], l[1], l[5]);
  S.m17.eu.push(u);
  m17Hist(S.me).push({ ep: S.ep, c: u.c });
  return u.v;
}
// as outras seguem as mesmas regras; devolve quanto muda a passarela dela (chamado por run, em core.js)
function m17Npc(i) {
  if (!m17On()) S.m17 = { ep: S.ep, sn: S.sn, eu: [], n: null };
  const N = (S.m17.n = S.m17.n || {});
  if (N[i]) return N[i].d;
  wdDress();
  const o = S.wd && S.wd.lk[i];
  if (!o) return 0;
  const th = ce().ball ? "Fantasia" : ce().run,
    fit = ce().ball ? Math.max(...["Realness", "Fantasia", "Camp"].map((t) => wdFit(o, t))) : wdFit(o, th),
    ousa = [8, 10, 17, 18].includes(o.ft | 0) || (o.et | 0) >= 3,
    u = m17Conta(i, ousa ? 2 : fit > 0.75 ? 1 : 0, fit, o, th);
  u.d = Math.max(-9, Math.min(7, (u.v - 68) * 0.28));
  N[i] = u;
  m17Hist(i).push({ ep: S.ep, c: u.c });
  return u.d;
}
function m17De(i) {
  if (!m17On()) return null;
  if (i != S.me || S.spec) return (S.m17.n && S.m17.n[i]) || null;
  const L = S.m17.eu;
  if (!L.length) return null;
  // no Baile são três looks: os jurados falam do que mais chamou atenção
  return L.slice().sort((a, b) => Math.abs(b.v - 62) - Math.abs(a.v - 62))[0];
}

// ---------- tela de escolha: o que cada look tem a favor e contra ----------
const M17T = (f) => (f >= 0.85 ? "Dentro do tema" : f >= 0.55 ? "Em parte no tema" : "Fora do tema");
function m17Frase(l) {
  const f = l.fit,
    p = l.risk == 2 ? m17Chance(m17X(S.me), f, l.o) : 1;
  if (l.risk == 2) {
    if (f < 0.55) return "Ideia forte, mas longe do tema. Ousar no assunto errado dói em dobro.";
    return p >= 0.8 ? "Difícil de fazer, e você tem mão para isso." : p >= 0.4 ? "Se sair como no desenho, é a noite. Se não, todo mundo vê." : "Pede mais técnica do que você tem hoje.";
  }
  if (f < 0.55) return "Bonito, só que é resposta para outra pergunta.";
  if (l.risk == 0) return f >= 0.85 ? "Limpo e no tema. Não assusta, não tropeça." : "Não compromete. Também não marca.";
  return f >= 0.85 ? "Conversa com o tema e ainda tem assinatura." : "Tem o tema na barra e o resto é gosto seu.";
}
function m17Cap() {
  const c = ATL;
  if (!c || c.mode != "look") return;
  const it = c.items[c.sel],
    cap = A.querySelector(".atl-cap"),
    mt = cap && cap.querySelector(".atl-meta"),
    d = cap && cap.querySelector(".atl-d");
  if (!mt || !it.o) return;
  const k = m17Cat(it.o),
    r = m17Rep(S.me, k),
    ch = m17Hist(S.me).length;
  const f = mt.querySelector(".atl-fit");
  if (f) f.innerHTML = f.innerHTML.replace(/ .*/, " " + M17T(it.fit || 0));
  mt.insertAdjacentHTML("beforeend", `<span class="m17-c${r.seg ? " mal" : r.n ? " meh" : ""}">${M17C[k][0]} ${M17C[k][1]}${r.seg ? " · repetida" : r.n ? " · já usada" : ch ? " · estreia" : ""}</span>`);
  if (d) d.textContent = r.seg ? "Mesma categoria da última passarela. Os jurados têm memória." : m17Frase(it);
}
if (typeof atlUpd == "function") {
  const au0 = atlUpd;
  atlUpd = window.atlUpd = function () {
    const r = au0.apply(this, arguments);
    try {
      m17Cap();
      if (typeof HTMLElement != "undefined" && typeof atlFit == "function") {
        atlFit();
        requestAnimationFrame(atlFit);
        document.fonts && document.fonts.status != "loaded" && document.fonts.ready.then(atlFit);
      }
    } catch (e) {
      console.error("[moda17]", e);
    }
    return r;
  };
}
