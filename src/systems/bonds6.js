// ================= BONDS 6 (4.2) · vínculos, humor e consequência =================
// As queens deixam de girar só em torno das notas. Este arquivo NÃO cria um sistema paralelo:
// ele lê o que já existe (S.rel, S.rom, S.ally, S.riv, S.pa, S.pr, S.hd, S.qq, S.lph, S.hist, S.chr)
// e transforma os FATOS da temporada em:
//   · MARCOS na crônica (S.chr): perdeu a amiga, rival saiu, sem fazer as pazes, barraco, traição,
//     aliança desfeita, ciúmes, inveja, romance que esfriou / reacendeu;
//   · HUMOR por alguns episódios (S.bd.md): luto/saudade, remorso, alívio, euforia, inveja, abalada,
//     ciúmes, raiva, mágoa, pressão, crescendo, afastada, apaixonada, rejeitada;
//   · MUDANÇA duradoura depois de uma perda (S.bd.ch): "por ela", "fechada", "dura";
// e o humor muda as falas (qlLine, fala, Bastidores, provocações), o comportamento na Werk Room
// (chorar no canto, comemorar, emoji na cabeça, abraço com o nome de quem saiu), as reações na
// eliminação (cineGoneRx) e os eventos (barraco com motivo, "Situação da semana" no lugar do
// evento genérico da produção). Nada é inventado: toda fala nasce de um fato registrado.
// Carregado depois de recap5.js e wardrobe6.js.

// ---------- estado ----------
const BD = { open: 0, tries: 0, tm: 0 };
const bdS = () => (S.bd = S.bd || { ep: -1, md: {}, ch: {}, gr: [], gn: {}, sc: {}, sn: null, sit: null, last: {} });
const bdN = (i) => (i === "host" ? "Madame" : Q[i] ? nm1(i) : "?");
const bdIn = (i) => i != null && S && S.qs && S.qs.includes(i);
const bdMeOn = () => S && !S.spec && bdIn(S.me);
const bdH = (i, k) => ((S.hist && S.hist[i]) || [])[k];
const bdT = (i) => (typeof psT == "function" ? psT(i) : (bio(i) || {}).temp || "doce");
const bdSoft = (i) => /doce|dramática|raiz|festeira/.test(bdT(i));
const bdEpN = (k) => (k >= 7 ? "a final" : "o ep. " + (k + 1));
const bdC = (k) => {
  try {
    return typeof d5Tt == "function" ? d5Tt(k) : "o desafio";
  } catch (e) {
    return "o desafio";
  }
};
const bdCl = (v, a, b) => Math.max(a, Math.min(b, Math.round(v)));
const bdP = (L) => (L && L.length ? L[Math.floor(Math.random() * L.length)] : null);
function bdF(s, i, m) {
  m = m || {};
  return String(s)
    .replace(/\{me\}/g, S.me != null && Q[S.me] ? nm1(S.me) : "")
    .replace(/\{x\}/g, m.x != null && Q[m.x] ? nm1(m.x) : "")
    .replace(/\{y\}/g, m.y != null && Q[m.y] ? nm1(m.y) : "")
    .replace(/\{c\}/g, m.c || "")
    .replace(/\{h\}/g, m.h || "apagou a luz")
    .replace(/\{rw\}/g, m.r == "rom" ? "o meu amor aqui dentro" : "a minha parceira")
    .replace(/\{i\}/g, Q[i] ? nm1(i) : "");
}

// laço entre duas queens: rom | ally | riv | neu (o mesmo syRel do story.js + o clima S.qq entre NPCs)
function bdTie(a, b) {
  if (a == null || b == null || a === b || !Q[a] || !Q[b]) return "neu";
  let r = typeof syRel == "function" ? syRel(a, b) : "neu";
  if (r == "neu" && a !== S.me && b !== S.me && typeof qlQv == "function") {
    const v = qlQv(a, b);
    if (v >= 45) r = "ally";
    else if (v <= -45) r = "riv";
  }
  return r;
}
const bdHas = (k, a, b) => (S.chr || []).some((e) => e.k == k && ((e.a === a && e.b === b) || (e.a === b && e.b === a)));

// como uma queen saiu (fato): {t, y} · y = quem a tirou (lip sync ou batom)
function bdHow(x) {
  const k = (S.eep || {})[x],
    h = bdH(x, k);
  if (h == "EXP") return { t: "foi expulsa", y: null, k };
  if (h == "DES") return { t: "desistiu", y: null, k };
  const as = (S.chr || []).find((e) => e.k == "as" && e.a === x && e.ep == k);
  if (as && Q[as.b]) return { t: `foi escrita no batom por ${bdN(as.b)}`, y: as.b, k };
  const p = (S.lph || []).filter((p) => p[2] == k && p.slice(0, 2).includes(x)).pop();
  if (p) {
    const y = p[0] === x ? p[1] : p[0];
    if (p[3] === y && Q[y]) return { t: `perdeu o lip sync para ${bdN(y)}`, y, k };
  }
  return { t: "apagou a luz", y: null, k };
}

// ---------- humor ----------
function bdMood(i, k, o) {
  if (i == null || !Q[i]) return;
  const L = (bdS().md[i] = bdS().md[i] || []),
    m = Object.assign({ k, ep: S.ep, to: S.ep }, o || {}),
    j = L.findIndex((z) => z.k == k && z.x === m.x);
  if (j >= 0) L[j] = m;
  else L.push(m);
  if (L.length > 8) L.shift();
}
const BDPRI = ["ciume", "raiva", "magoa", "luto", "remorso", "rejeitada", "inveja", "abalada", "afastada", "euforia", "apaixonada", "pressao", "crescendo", "alivio"];
function bdMoods(i) {
  const L = ((S.bd && S.bd.md) || {})[i] || [];
  return L.filter((m) => m.ep <= S.ep && m.to >= S.ep).sort((a, b) => BDPRI.indexOf(a.k) - BDPRI.indexOf(b.k));
}
const bdMoodOf = (i, k) => bdMoods(i).find((m) => m.k == k);

// ---------- crônica: marcos novos ----------
try {
  Object.assign(SYK, {
    loss: ["🥀", 3], regret: ["🥀", 2], rivout: ["😏", 2], brig: ["💢", 2], betray: ["🗡️", 3], allyend: ["💔", 2],
    jeal: ["💚", 2], envy: ["😒", 1], romcold: ["🧊", 2], romback: ["💞", 2],
  });
} catch (e) {}
{
  const tx0 = syText;
  syText = function (e) {
    const a = e.a != null && Q[e.a] ? Q[e.a].n : "",
      b = e.b != null && Q[e.b] ? Q[e.b].n : "";
    switch (e.k) {
      case "loss": return `${a} perdeu ${e.r == "rom" ? "o seu amor" : "a parceira"} ${b}, que ${e.h || "apagou a luz"}`;
      case "regret": return `${a} viu ${b} sair sem que as duas fizessem as pazes`;
      case "rivout": return `${a} viu a rival ${b} ir embora`;
      case "brig": return `${a} e ${b} brigaram feio: ${e.w || "o clima explodiu"}`;
      case "betray": return `${a} entregou a aliada ${b} para a Madame`;
      case "allyend": return `${a} rompeu a aliança com ${b}`;
      case "jeal": return `${a} ficou com ciúmes de ${e.x != null && Q[e.x] ? Q[e.x].n : "alguém"} com ${b}`;
      case "envy": return `${a} não engoliu a vitória de ${b}${e.c ? " em “" + e.c + "”" : ""}`;
      case "romcold": return `O romance entre ${a} e ${b} esfriou`;
      case "romback": return `${a} e ${b} reacenderam o romance`;
    }
    return tx0.apply(this, arguments);
  };
}
const bdChr = (k, o) => (typeof syChr == "function" ? syChr(k, o) : null);

// ---------- o que aconteceu desde a última Werk Room vira humor e marco ----------
function bdTick() {
  const B = bdS(),
    E = S.ep,
    prev = E - 1,
    me = S.me,
    meOn = bdMeOn();
  B.ep = E;
  if (E >= 1) {
    // 1) quem saiu: amigas de luto, rivais aliviadas (ou com remorso), e quem a tirou vira alvo
    const gone = [...new Set(S.elo || [])].filter((x) => !bdIn(x) && !B.gn[x]);
    gone.forEach((x) => {
      B.gn[x] = 1;
      const hw = bdHow(x),
        ep = hw.k != null ? hw.k : prev;
      if (ep < prev - 1) return; // save antigo: o que saiu há semanas não vira luto agora
      S.qs.forEach((i) => {
        if (i === x || (i === me && !meOn)) return;
        const r = bdTie(i, x);
        if (r == "rom" || r == "ally") {
          bdMood(i, "luto", { x, y: hw.y, r, to: E + 1, h: hw.t });
          bdChr("loss", { a: i, b: x, ep, r, h: hw.t });
          if (!B.ch[i] && i !== me) B.ch[i] = { k: /doce|festeira|raiz/.test(bdT(i)) ? "porela" : /dramática|misteriosa/.test(bdT(i)) ? "fechada" : "dura", x, ep: E };
          // quem tirou a amiga dela vira alvo (o clima entre as duas azeda de verdade)
          if (hw.y != null && bdIn(hw.y) && hw.y !== i && i !== me && hw.y !== me && typeof qlQd == "function") qlQd(i, hw.y, -35);
          if (hw.y === me && i !== me) S.rel[i] = bdCl(S.rel[i] - 60, 0, 1000);
        } else if (r == "riv") {
          const was = bdHas("f2r", i, x) || bdHas("r2f", i, x);
          if (was || (bdSoft(i) && Math.random() < 0.6)) {
            bdMood(i, "remorso", { x, to: E });
            bdChr("regret", { a: i, b: x, ep });
          } else {
            bdMood(i, "alivio", { x, to: E });
            if (Math.random() < 0.6) bdChr("rivout", { a: i, b: x, ep });
          }
        }
      });
    });
    // 2) a semana passada: vitória (euforia/inveja), bottom (abalada), tendência (crescendo/pressão)
    const w = S.qs.find((i) => bdH(i, prev) == "WIN");
    if (w != null) {
      const c = typeof d5WinT == "function" ? d5WinT(w, prev) : bdC(prev);
      bdMood(w, "euforia", { c, to: E });
      let one = 0;
      S.qs.forEach((i) => {
        if (i === w || (i === me && !meOn)) return;
        const bad = /LOW|BOTTOM/.test(bdH(i, prev) || "");
        if (bdTie(i, w) == "riv" || (i !== me && typeof psComp == "function" && psComp(i, w) <= -2 && bad)) {
          bdMood(i, "inveja", { x: w, c, to: E });
          if (!one && i !== me) (one = 1), bdChr("envy", { a: i, b: w, ep: prev, c });
        }
      });
    }
    S.qs.forEach((i) => {
      const h1 = bdH(i, prev),
        h0 = bdH(i, prev - 1);
      if (h1 == "BOTTOM") {
        const p = (S.lph || []).filter((p) => p[2] == prev && p.slice(0, 2).includes(i)).pop();
        bdMood(i, "abalada", { x: p ? (p[0] === i ? p[1] : p[0]) : null, c: bdC(prev), to: E });
      }
      if (/WIN|HIGH/.test(h1 || "") && /LOW|BOTTOM/.test(h0 || "")) bdMood(i, "crescendo", { c: bdC(prev), to: E });
      if (/LOW|BOTTOM/.test(h1 || "") && /LOW|BOTTOM/.test(h0 || "")) bdMood(i, "pressao", { c: bdC(prev), to: E });
    });
    // 3) a jogadora: romance que esfria/reacende, ciúmes de amizade e de romance
    const sn = B.sn;
    if (sn && meOn) {
      S.qs.forEach((i) => {
        if (i === me) return;
        const r0 = sn.rom[i] || 0,
          r1 = S.rom[i] || 0;
        if (r0 >= 70 && r1 < 70) {
          bdChr("romcold", { a: me, b: i, ep: prev });
          bdMood(i, "afastada", { x: me, to: E + 1 });
        } else if (r0 < 70 && r1 >= 70 && bdHas("romcold", me, i)) {
          bdChr("romback", { a: me, b: i, ep: prev });
          bdMood(i, "apaixonada", { x: me, to: E });
        }
      });
      const nj = S.qs.filter((j) => j !== me && ((S.ally[j] && !sn.al.includes(j)) || (S.rel[j] >= 800 && (sn.rel[j] || 0) < 800)));
      let one = 0;
      nj.forEach((j) => {
        S.qs.forEach((i) => {
          if (one || i === me || i === j) return;
          const rom = (S.rom[i] || 0) >= 40,
            bff = S.rel[i] >= 750 && typeof psHas == "function" && psHas(S.pr, i, j);
          if (rom || bff) {
            one = 1;
            bdMood(i, "ciume", { x: j, r: rom ? "rom" : "ami", to: E });
            bdChr("jeal", { a: i, b: j, x: me, ep: prev, c: rom ? "rom" : "ami" });
          }
        });
      });
    }
  }
  bdSnap();
  bdScanChr();
}
function bdSnap() {
  const B = bdS();
  B.sn = { al: Object.keys(S.ally || {}).filter((k) => S.ally[k]).map(Number), rel: Object.assign({}, S.rel), rom: Object.assign({}, S.rom) };
}
// marcos de conflito registrados por outros sistemas viram humor (uma vez cada)
function bdScanChr() {
  const B = bdS();
  (S.chr || []).forEach((e) => {
    if (!/^(f2r|ask|brig|betray|allyend)$/.test(e.k) || e.ep < S.ep - 1) return;
    const key = e.k + "|" + e.ep + "|" + e.a + "|" + e.b;
    if (B.sc[key]) return;
    B.sc[key] = 1;
    const to = Math.max(S.ep, e.ep + 1);
    if (e.k == "f2r" || e.k == "betray" || e.k == "allyend") {
      bdMood(e.b, "magoa", { x: e.a, to, why: e.k });
      if (e.k == "f2r") bdMood(e.a, "magoa", { x: e.b, to, why: e.k });
    } else if (e.k == "ask" && e.b != null) bdMood(e.b, "raiva", { x: e.a, to, why: "ask" });
    else if (e.k == "brig") {
      bdMood(e.a, "raiva", { x: e.b, to, why: e.w });
      bdMood(e.b, "raiva", { x: e.a, to, why: e.w });
    }
  });
}

// ================= FALAS COM NOME, MOTIVO E CONTEXTO =================
const BDL = {
  luto1: {
    soft: ["O lugar da {x} no espelho ficou vazio. Eu ainda olho pra lá.", "A {x} {h}. Eu ainda não sei arrumar a bancada sem ela.", "Ensaiei a semana toda pensando na {x}. Ela era {rw}."],
    hard: ["Não me pergunta da {x}. Eu tô bem. Tô ótima.", "A {x} {h} e levou o único papo decente desta sala.", "Sem a {x} aqui, eu falo menos. Repararam?"],
  },
  luto2: {
    soft: ["Faz uma semana que a {x} saiu e eu ainda guardo o lugar dela.", "Mandei recado pra {x}: segura que eu chego na final.", "Hoje acordei sem chorar pela {x}. Acho que é um começo."],
    hard: ["A {x} ia rir de mim agora. Então eu vou ganhar por ela.", "Uma semana sem a {x}. Ainda me irrita o silêncio do lado de lá."],
  },
  lutoY: ["Quem mandou a {x} pra casa foi a {y}. Eu não esqueço.", "A {y} sorriu quando a {x} saiu. Eu vi."],
  remorso: ["Eu e a {x} nunca fizemos as pazes. Agora não dá mais.", "Briguei tanto com a {x}… e nem dei tchau.", "Achei que ia comemorar a saída da {x}. Não comemorei."],
  alivio: ["A {x} foi embora. A Werk Room respira melhor.", "Uma rival a menos. Não vou fingir tristeza pela {x}.", "Sem a {x} me olhando torto, até a make sai melhor."],
  euforia: ["Vencer “{c}” ainda não caiu a ficha!", "Dormi abraçada no troféu de “{c}”. Mentira. Quase.", "Depois de “{c}”, eu sei que dá. Eu sei!"],
  inveja: ["A {x} venceu “{c}” e agora anda como se fosse dona do espelho.", "“{c}” foi da {x}? Os jurados estavam generosos.", "Todo mundo bajulando a {x} desde “{c}”. Cansa."],
  abaladaX: ["Dublar contra a {x} me deixou tremendo até hoje.", "Eu fiquei, a {x} saiu. Não sei se comemoro ou se choro."],
  abalada: ["Ainda tô com a música daquele lip sync na cabeça.", "Depois do bottom em “{c}”, eu não posso errar."],
  pressao: ["Duas semanas entre as piores. Se eu errar de novo, apago a luz.", "Não dá mais pra ficar no fundo da tabela. Não dá."],
  crescendo: ["Do fundo da tabela pro topo em uma semana. Agora ninguém me segura.", "Semana passada eu chorei. Em “{c}”, os jurados me aplaudiram."],
  afastada: ["{me} sumiu essa semana. Achei que a gente tinha algo.", "Tudo bem, {me}. Eu entendo. Mais ou menos."],
  apaixonada: ["Senti falta de você, {me}. Ainda bem que voltou.", "{me}, não some mais assim, tá?"],
  ciumeRom: ["Você e a {x} estão grudadas, né, {me}? Só tô perguntando.", "A {x} de novo do seu lado, {me}? Que coincidência."],
  ciumeAmi: ["Agora a {x} é a sua melhor amiga, {me}? Logo ela?", "Achei que a gente era dupla, {me}. Aí apareceu a {x}."],
  magoa: ["Eu confiava na {x}. Não confio mais.", "A {x} escolheu o lado dela. Eu escolho o meu.", "Depois do que a {x} fez, eu sorrio, mas não esqueço."],
  raivaAsk: ["A {x} disse o meu nome pra Madame. Eu ouvi. Todo mundo ouviu.", "Na frente da Madame, {x}? Isso tem volta."],
  raiva: ["Depois daquele barraco com a {x}, nem olho pra cara dela.", "A {x} ainda me deve um pedido de desculpas."],
  rejeitada: ["Pedi uma coisa só pra {x}. Uma.", "Tudo bem. Cada uma por si, como a {x} quer."],
  porela: ["Cada passo que eu dou aqui é pela {x} também.", "A {x} me ensinou a fechar o corset. Hoje eu fecho sozinha, por ela."],
  fechada: ["Depois da {x}, eu parei de me apegar aqui dentro.", "Amizade aqui dura até o próximo lip sync. Aprendi com a {x}."],
  dura: ["Perdi a {x}. Agora eu jogo sozinha, e jogo pra ganhar.", "A {x} era meu ponto fraco. Não tenho mais nenhum."],
  memWin: ["Essa vitória é da {x} também.", "Queria que a {x} tivesse visto isso."],
  memRiv: ["Se a {x} me visse no bottom agora, ia rir até cair.", "Até da {x} eu sinto falta. Pelo menos ela me fazia ensaiar."],
  // os outros falando com você sobre o SEU humor
  meLuto: ["Sinto muito pela {x}, {me}. Ela gostava de você de verdade.", "{me}, se bater saudade da {x}, senta aqui comigo."],
  meLutoRiv: ["Perdeu a sua escudeira, {me}? Agora é você sozinha.", "Sem a {x} pra te defender, {me}, quero ver."],
};
// fala de humor da queen i (com quem ela fala: a jogadora). null se não tem nada de real para dizer
function bdMoodLine(i) {
  if (!S || i == null || !Q[i] || i === S.me) return null;
  const me = S.me,
    ms = bdMoods(i);
  // primeiro: o humor da jogadora visto pelas outras
  if (bdMeOn()) {
    const ml = bdMoodOf(me, "luto");
    if (ml && ml.x !== i && Math.random() < 0.5) {
      const r = bdTie(i, me);
      if (r == "riv" && /debochada|vaidosa|caótica|misteriosa/.test(bdT(i))) return bdF(bdP(BDL.meLutoRiv), i, ml);
      if (r != "riv") return bdF(bdP(BDL.meLuto), i, ml);
    }
  }
  for (const m of ms) {
    let L = null;
    if (m.k == "luto") L = m.y != null && bdIn(m.y) && !bdSoft(i) && Math.random() < 0.4 ? BDL.lutoY : (S.ep > m.ep ? BDL.luto2 : BDL.luto1)[bdSoft(i) ? "soft" : "hard"];
    else if (m.k == "abalada") L = m.x != null && Q[m.x] ? BDL.abaladaX : BDL.abalada;
    else if (m.k == "ciume") {
      if (m.r == "rom" && (S.rom[i] || 0) < 20) continue;
      L = m.r == "rom" ? BDL.ciumeRom : BDL.ciumeAmi;
    } else if (m.k == "raiva") L = m.why == "ask" ? BDL.raivaAsk : BDL.raiva;
    else if ((m.k == "afastada" || m.k == "apaixonada") && !bdMeOn()) continue;
    else L = BDL[m.k];
    if (L && L.length) return bdF(bdP(L), i, m);
  }
  // memória longa: quem perdeu alguém muda; rivais que saíram são lembradas mais tarde
  const ch = (S.bd && S.bd.ch[i]) || null,
    last = bdH(i, S.ep - 1);
  if (ch && Math.random() < 0.45) {
    if (last == "WIN") return bdF(bdP(BDL.memWin), i, ch);
    return bdF(bdP(BDL[ch.k]), i, ch);
  }
  if (/LOW|BOTTOM/.test(last || "") && Math.random() < 0.35) {
    const rv = (S.chr || []).filter((e) => (e.k == "rivout" || e.k == "regret") && e.a === i).pop();
    if (rv) return bdF(bdP(BDL.memRiv), i, { x: rv.b });
  }
  return null;
}
// a queen i fala sobre a queen o (conversa entre duas, na Werk Room)
function bdPairLines(a, b) {
  const la = (bdS().md[a] || []).find((m) => m.k == "luto" && m.ep <= S.ep && m.to >= S.ep),
    lb = (bdS().md[b] || []).find((m) => m.k == "luto" && m.ep <= S.ep && m.to >= S.ep);
  if (la && lb && la.x === lb.x) return [`Você também sente falta da ${bdN(la.x)}?`, "Todo dia. Ela ia rir dessa bagunça."];
  if (la && bdTie(a, b) != "riv") return [`Ainda não acredito que a ${bdN(la.x)} foi embora.`, `Ela vai torcer por você lá de fora, ${bdN(a)}.`];
  const iv = bdMoodOf(a, "inveja");
  if (iv && iv.x !== b && bdTie(a, b) != "riv") return [`Viu a ${bdN(iv.x)} desde “${iv.c}”? Insuportável.`, "Fala baixo… mas vi."];
  const mg = bdMoodOf(a, "magoa");
  if (mg && mg.x !== b) return [`Não confia na ${bdN(mg.x)}. Eu confiei.`, "O que ela fez com você?"];
  return null;
}
// provocação da rival com motivo real (substitui a lista genérica PROV)
function bdProv(i) {
  if (!S || i == null || !Q[i] || !bdMeOn()) return null;
  const me = nm1(S.me),
    prev = S.ep - 1,
    mr = bdH(S.me, prev),
    L = [];
  const lp = (S.lph || []).filter((p) => p.slice(0, 2).includes(i) && p.slice(0, 2).includes(S.me)).pop();
  if (lp) L.push(lp[3] === i ? `Lembra do nosso lip sync em ${bdEpN(lp[2])}, ${me}? Eu lembro. Fui eu que fiquei.` : `Você me venceu em ${bdEpN(lp[2])}, ${me}. Uma vez. Aproveita.`);
  const kill = (S.lph || []).find((p) => p[3] === S.me && p.slice(0, 2).some((x) => x !== S.me && !bdIn(x) && bdTie(i, x) != "riv" && bdHas("loss", i, x)));
  if (kill) {
    const x = kill[0] === S.me ? kill[1] : kill[0];
    L.push(`Você mandou a ${bdN(x)} pra casa, ${me}. Isso tem volta.`);
  }
  if (mr == "BOTTOM") L.push(`Dublou pela vida em “${bdC(prev)}” e ainda tá aqui, ${me}? Por enquanto.`);
  if (mr == "LOW") L.push(`Entre as piores em “${bdC(prev)}”, ${me}? Achei que você era a ameaça.`);
  if (mr == "WIN") L.push(`Uma vitória em “${bdC(prev)}” e já se acha a Madame, ${me}?`);
  const ml = bdMoodOf(S.me, "luto");
  if (ml) L.push(`Perdeu a ${bdN(ml.x)}, ${me}? Agora é você sozinha.`);
  const og = (S.chr || []).find((e) => e.k == "riv" && [e.a, e.b].includes(i) && [e.a, e.b].includes(S.me));
  if (og && og.ep < S.ep) L.push(`Desde ${bdEpN(og.ep)} você me olha torto, ${me}. Eu olho de volta.`);
  return L.length ? bdP(L) : null;
}

// ================= WERK ROOM: falas, comportamento e emoções =================
{
  const ql0 = qlLine;
  qlLine = function (i) {
    try {
      if (Math.random() < 0.6) {
        const t = bdMoodLine(i);
        if (t && t !== (bdS().last[i] || "")) return (bdS().last[i] = t);
      }
    } catch (e) {
      console.error("[bonds] fala", e);
    }
    return ql0.apply(this, arguments);
  };
}
{
  const fa0 = fala;
  fala = function (i) {
    try {
      if (Math.random() < 0.5) {
        const t = bdMoodLine(i);
        if (t && t !== (bdS().last[i] || "")) return (bdS().last[i] = t);
      }
    } catch (e) {}
    return fa0.apply(this, arguments);
  };
}
// o humor decide o que ela faz: luto chora no canto, euforia tira selfie, a "dura" ensaia sozinha
{
  const qc0 = qlChoose;
  qlChoose = function (W, e) {
    try {
      const ms = bdMoods(e.id),
        k = ms[0] && ms[0].k,
        crier = Object.values(QL.act).some((a) => a.k == "chorar");
      if (/luto|remorso|pressao|afastada|rejeitada/.test(k || "") && !crier && Math.random() < 0.45) return "chorar";
      if (k == "euforia" && Math.random() < 0.4) return "selfie";
      if (/inveja|raiva|ciume|magoa/.test(k || "") && Math.random() < 0.35) return P(["espelho", "quadro"]);
      const ch = S.bd && S.bd.ch[e.id];
      if (ch && ch.k == "dura" && Math.random() < 0.3) return "ensaio";
    } catch (x) {}
    return qc0.apply(this, arguments);
  };
}
const BDEMO = { luto: "🥀", remorso: "😔", alivio: "😮‍💨", euforia: "✨", inveja: "😒", abalada: "😰", pressao: "😣", crescendo: "🔥", ciume: "💚", raiva: "💢", magoa: "💔", afastada: "🥺", apaixonada: "💞", rejeitada: "😤" };
{
  const es0 = qlEpStart;
  qlEpStart = function (W) {
    const r = es0.apply(this, arguments);
    try {
      if (S.ep >= 1 && !S.spec)
        W.ents.forEach((e) => {
          if (typeof e.id != "number" || e.me) return;
          const m = bdMoods(e.id)[0];
          if (!m) return;
          e.qlEmo = { em: BDEMO[m.k] || "💭", u: qlNow() + 16000 };
          if (m.k == "luto" && m.ep === S.ep && !Object.values(QL.act).some((a) => a.k == "chorar")) {
            const f = qlFreeSpot(W, "chorar");
            if (f) qlStart(W, e, "chorar", f[0], f[1]);
          }
        });
    } catch (x) {
      console.error("[bonds] werk", x);
    }
    return r;
  };
}
// conversas e abraços com o nome de quem faz falta
{
  const pt0 = qlPairTalk;
  qlPairTalk = function (W, e) {
    const r = pt0.apply(this, arguments);
    try {
      const a = QL.act[e.id],
        o = a && qlEnt(W, a.pa);
      if (o && a.k == "conversa" && Math.random() < 0.7) {
        const L = bdPairLines(e.id, o.id);
        if (L) {
          if (BUB[e.id]) BUB[e.id].t = L[0];
          if (BUB[o.id]) BUB[o.id].t = L[1];
        }
      }
    } catch (x) {}
    return r;
  };
}
{
  const er0 = qlEvRun;
  qlEvRun = function (W, dt) {
    const ev = QL.ev,
      st = ev && ev.st;
    const r = er0.apply(this, arguments);
    try {
      if (ev && st === 0 && ev.st === 1) {
        if (ev.k == "abraco") {
          const [c, f] = ev.ids,
            m = bdMoodOf(c, "luto");
          if (m && m.x !== f) {
            if (BUB[f]) BUB[f].t = `A ${bdN(m.x)} ia odiar ver você assim. Vem cá.`;
            if (BUB[c]) BUB[c].t = `Ela devia estar aqui, sabe? A ${bdN(m.x)}.`;
          }
        } else if (ev.k == "briga") {
          const [a, b] = ev.ids,
            t = bdTension(a, b);
          if (t && BUB[a] && BUB[b]) {
            const L = bdFightLines(t);
            BUB[a].t = L[0][1];
            BUB[b].t = L[1][1];
          }
        }
      }
    } catch (x) {}
    return r;
  };
}

// ================= ELIMINAÇÃO: a sala reage pelo laço com quem sai =================
cineGoneRx = function (l, l2) {
  const gone = [l, l2].filter((x) => x != null),
    w = typeof D5 != "undefined" && D5.el ? D5.el.w : null,
    ids = S.qs.filter((i) => !gone.includes(i)),
    out = [];
  const one = (i) => {
    for (const x of gone) {
      const r = bdTie(i, x),
        n = bdN(x),
        al = (S.chr || []).find((e) => /^(ally|r2f|rom)$/.test(e.k) && [e.a, e.b].includes(i) && [e.a, e.b].includes(x));
      if (r == "rom") return [0, i, "💔", `Não… a ${n} não. Meu coração foi junto.`];
      if (r == "ally") return [1, i, "😭", al ? `${n} era a minha dupla desde ${bdEpN(al.ep)}.` : `Ela era a minha dupla aqui dentro.`];
      if (r == "riv" && (bdHas("f2r", i, x) || bdHas("r2f", i, x))) return [2, i, "😶", `A gente nunca fez as pazes, ${n}…`];
      if (i === w && r == "riv") return [2, i, "😏", "Eu avisei que ia te mandar pra casa."];
      if (i === w) return [3, i, "😮‍💨", `Desculpa, ${n}. Era eu ou você.`];
      if (r == "riv") return [4, i, P(["💅", "😏"]), P([`Uma rival a menos. Tchau, ${n}.`, "Era questão de tempo."])];
    }
    return [9, i, P(["😢", "😶", "😮"]), P(["Que pesado…", "Eu não esperava.", "Pode ser qualquer uma."])];
  };
  ids.forEach((i) => out.push(one(i)));
  return out
    .sort((a, b) => a[0] - b[0] || Math.random() - 0.5)
    .slice(0, 3)
    .map((x) => x.slice(1));
};

// ================= BARRACO COM MOTIVO =================
// tensão REAL entre a e b (opcionalmente fixando o par): {a, b, k, why, x}
function bdTensions() {
  const prev = S.ep - 1,
    me = S.me,
    o = S.qs.filter((x) => x !== me),
    L = [];
  // quem tirou a amiga dela no lip sync
  (S.lph || []).forEach((p) => {
    if (p[2] != prev || p[3] == null) return;
    const y = p[3],
      x = p[0] === y ? p[1] : p[0];
    if (bdIn(x) || !bdIn(y) || y === me) return;
    o.forEach((i) => {
      if (i !== y && /ally|rom/.test(bdTie(i, x))) L.push({ w: 5, a: i, b: y, k: "lip", x, why: `${bdN(y)} venceu o lip sync que tirou ${bdN(x)}, amiga de ${bdN(i)}` });
    });
  });
  // quem disse o nome de quem para a Madame
  (S.chr || []).forEach((e) => {
    if (e.k == "ask" && e.ep >= prev - 1 && e.a !== me && e.b !== me && bdIn(e.a) && bdIn(e.b)) L.push({ w: 4, a: e.b, b: e.a, k: "ask", why: `${bdN(e.a)} disse à Madame que ${bdN(e.b)} deveria ir para casa` });
    if ((e.k == "f2r" || e.k == "betray") && e.ep >= prev - 1 && e.a !== me && e.b !== me && bdIn(e.a) && bdIn(e.b)) L.push({ w: 3.5, a: e.b, b: e.a, k: "f2r", why: e.k == "betray" ? `${bdN(e.a)} entregou ${bdN(e.b)} para a Madame` : `a amizade entre as duas azedou` });
  });
  // inveja da vitória
  const w = o.find((i) => bdH(i, prev) == "WIN");
  if (w != null)
    o.forEach((i) => {
      if (i !== w && /LOW|BOTTOM/.test(bdH(i, prev) || "") && (bdTie(i, w) == "riv" || (typeof psComp == "function" && psComp(i, w) <= -2))) L.push({ w: 3, a: i, b: w, k: "envy", c: bdC(prev), why: `${bdN(i)} não engoliu a vitória de ${bdN(w)} em “${bdC(prev)}”` });
    });
  // rivalidade declarada (com a origem)
  (S.pr || []).forEach(([a, b]) => {
    if (!bdIn(a) || !bdIn(b) || a === me || b === me) return;
    const og = (S.chr || []).find((e) => e.k == "riv" && [e.a, e.b].includes(a) && [e.a, e.b].includes(b));
    L.push({ w: 2, a, b, k: "riv", why: og ? `a rivalidade entre as duas vem desde ${bdEpN(og.ep)}` : "os temperamentos das duas não batem desde o primeiro dia" });
  });
  return L;
}
// a mesma dupla não briga de novo logo em seguida (a briga recente pesa menos)
const bdRecentBrig = (a, b) => (S.chr || []).some((e) => e.k == "brig" && e.ep >= S.ep - 2 && [e.a, e.b].includes(a) && [e.a, e.b].includes(b));
function bdTension(a, b) {
  const L = bdTensions().filter((t) => a == null || ((t.a === a && t.b === b) || (t.a === b && t.b === a)));
  if (!L.length) return null;
  L.sort((x, y) => y.w - x.w);
  return L[0];
}
function bdFightLines(t) {
  const a = t.a,
    b = t.b,
    na = bdN(a),
    nb = bdN(b);
  if (t.k == "lip") return [[a, `${nb}, você dançou em cima da ${bdN(t.x)} e ainda sorriu!`], [b, `Era um lip sync, ${na}! Ela perdeu. Eu não.`]];
  if (t.k == "ask") return [[a, `${nb}, você disse o meu nome pra Madame!`], [b, "Disse e repito. Foi o que eu vi no palco."]];
  if (t.k == "envy") return [[a, `Parabéns por “${t.c}”, ${nb}. Os jurados estavam generosos.`], [b, `Inveja não combina com essa peruca, ${na}.`]];
  if (t.k == "f2r") return [[a, `Eu confiava em você, ${nb}!`], [b, `E eu confiava em você, ${na}. Olha onde a gente tá.`]];
  return [[a, `${nb}, de novo no meu caminho?`], [b, `O caminho é público, ${na}. O talento é que é particular.`]];
}
// o evento do começo do episódio: barraco só com motivo, recados com contexto
{
  const ev0 = event;
  event = function () {
    const n0 = (S.log || []).length,
      r0 = Object.assign({}, S.rel);
    const r = ev0.apply(this, arguments);
    try {
      bdEventFix(n0, r0);
    } catch (e) {
      console.error("[bonds] evento", e);
    }
    return r;
  };
}
function bdEventFix(n0, r0) {
  const add = S.log.slice(n0),
    keep = [];
  const T = bdTensions()
    .map((t) => ((t.w2 = t.w + R(-1, 1) - (bdRecentBrig(t.a, t.b) ? 4 : 0)), t))
    .sort((x, y) => y.w2 - x.w2);
  add.forEach(([i, t]) => {
    if (i === -1 && /jogou shade em .* no espelho/.test(t)) {
      const z = T[0];
      if (z) keep.push([-1, `🎬 Clima pesado no espelho: ${z.why}.`]);
    } else if (/^Confessionário:/.test(t)) {
      const m = bdMoods(i)[0];
      if (m && m.x != null && Q[m.x]) {
        const L = {
          luto: `Confessionário: sem a ${bdN(m.x)}, eu tô jogando por duas.`,
          inveja: `Confessionário: a ${bdN(m.x)} ganhou e todo mundo virou fã. Eu não.`,
          raiva: `Confessionário: a ${bdN(m.x)} vai ouvir de mim. Pode escrever.`,
          magoa: `Confessionário: eu confiava na ${bdN(m.x)}. Erro meu.`,
          remorso: `Confessionário: queria ter feito as pazes com a ${bdN(m.x)}.`,
          alivio: `Confessionário: sem a ${bdN(m.x)}, a Werk Room ficou mais leve.`,
        }[m.k];
        if (L) keep.push([i, L]);
      } else if (/nervosa/.test(t)) keep.push([i, t]);
    } else if (/rouba cena em todo ensaio/.test(t)) {
      const p = bdProv(i);
      if (p && (S.riv === i || bdTie(i, S.me) == "riv" || bdMoodOf(i, "inveja"))) keep.push([i, p]);
      else if (r0[i] != null) S.rel[i] = r0[i]; // sem motivo real: nem a fala nem o castigo
    } else keep.push([i, t]);
  });
  S.log.splice(n0, add.length, ...keep);
  // barraco: só entre duas que têm um motivo de verdade
  S.drw = null;
  if (S.dr) {
    const z = T.find((t) => t.a !== S.me && t.b !== S.me);
    if (z) {
      S.dr = [z.a, z.b];
      S.drw = { a: z.a, b: z.b, k: z.k, why: z.why, x: z.x, c: z.c };
    } else S.dr = null;
  }
}
// o painel do barraco e a cena no chão da Werk Room dizem o porquê
{
  const wk6 = werk;
  werk = function () {
    try {
      if (S && S.qs && !S.fin && (!S.bd || S.bd.ep !== S.ep)) bdTick();
    } catch (e) {
      console.error("[bonds] tick", e);
    }
    const r = wk6.apply(this, arguments);
    try {
      bdScanChr();
      if (S.dr && S.drw && S.drw.a === S.dr[0] && A && A.innerHTML.includes("estão brigando feio.")) A.innerHTML = A.innerHTML.replace("estão brigando feio.", `estão brigando feio. O motivo: ${S.drw.why}.`);
      bdSitLater();
    } catch (e) {
      console.error("[bonds] werk", e);
    }
    return r;
  };
}
{
  const ds0 = drStage;
  drStage = function (W, dt) {
    const was = S.drs;
    const r = ds0.apply(this, arguments);
    try {
      if (S.drs === S.ep && was !== S.ep && S.drw && S.dr) {
        const [a, b] = S.dr,
          L = bdFightLines(S.drw),
          n = performance.now();
        BUB[a] = { t: L[0][1], s: n + 300, u: n + 4300 };
        BUB[b] = { t: L[1][1], s: n + 2300, u: n + 6300 };
      }
    } catch (x) {}
    return r;
  };
}
{
  const dr0 = dr;
  dr = function (k) {
    const p = S.dr && S.dr.slice(),
      z = S.drw;
    const r = dr0.apply(this, arguments);
    try {
      if (p && z) {
        bdChr("brig", { a: p[0], b: p[1], w: z.why });
        if (typeof qlQd == "function") qlQd(p[0], p[1], -20);
        if (k < 2 && bdMeOn()) bdS().gr.push({ a: p[1 - k], b: S.me, k: "side", w: p[k], ep: S.ep });
        bdScanChr();
      }
    } catch (x) {}
    return r;
  };
}
// Pergunta da Madame: entregar a própria aliada é traição; dizer um nome cria uma cobrança
{
  const pa0 = pgApply;
  pgApply = function (n, x, bt) {
    const al = x >= 0 && (n === S.me ? !!S.ally[x] : typeof psHas == "function" && psHas(S.pa, n, x));
    const r = pa0.apply(this, arguments);
    try {
      if (al) bdChr("betray", { a: n, b: x });
      if (n === S.me && x >= 0 && x !== S.me) bdS().gr.push({ a: x, b: S.me, k: "ask", ep: S.ep });
      bdScanChr();
    } catch (e) {}
    return r;
  };
}
{
  const dl0 = dl;
  dl = function (k, i) {
    const was = k == "al" && S.ally && S.ally[i];
    const r = dl0.apply(this, arguments);
    try {
      if (was) {
        bdChr("allyend", { a: S.me, b: +i });
        bdS().gr.push({ a: +i, b: S.me, k: "allyend", ep: S.ep });
        bdScanChr();
      }
    } catch (e) {}
    return r;
  };
}

// ================= BASTIDORES: as falas genéricas ganham nome e motivo =================
const BD_UNT = {
  win: ["Eu mereci! Chorei de emoção no camarim.", "Ganhei e ainda tenho energia pra dançar!"],
  bot: ["Eu não mereci estar no Bottom, gente.", "Vou voltar mais forte, podem anotar."],
  misc: ["Alguém aqui está jogando sujo, eu sinto!", "Essa semana foi tensa, hein…"],
};
function bdUntNew(i, t) {
  const ep = S.ep,
    out = S.qs.length ? [...new Set(S.elo || [])].filter((x) => (S.eep || {})[x] === ep && !bdIn(x)) : [],
    l = out[0],
    c = bdC(ep);
  if (BD_UNT.win.includes(t)) {
    if (l != null && /ally|rom/.test(bdTie(i, l))) return `Ganhei “${c}”, mas sem a ${bdN(l)} não tem graça.`;
    if (/LOW|BOTTOM/.test(bdH(i, ep - 1) || "")) return `Semana passada no fundo da tabela. Hoje, vencedora de “${c}”.`;
    return null;
  }
  if (BD_UNT.bot.includes(t)) {
    if (l == null) return null;
    const r = bdTie(i, l);
    if (r == "ally" || r == "rom") return `Dublei contra a ${bdN(l)} e fiquei. Mas doeu: ela era minha amiga.`;
    if (r == "riv") return `Mandei a ${bdN(l)} pra casa. Não vou fingir que tô triste.`;
    return `Eu e a ${bdN(l)} naquele palco… só uma voltava. Fui eu.`;
  }
  const m = t.match(/^(\S+), querida, aquela passarela foi… corajosa\.$/);
  if (m) {
    const b = S.qs.find((x) => Q[x] && nm1(x) == m[1]),
      p = b != null && S.res && S.res[b] ? S.res[b].p : null;
    if (p == "WIN" || p == "HIGH") return `${m[1]}, os jurados te amam, né? Que sorte a sua.`;
    if (p == "SAFE") return `${m[1]}, salva de novo? Você é o bege da temporada.`;
    return null; // LOW/BOTTOM: a fala original já é verdadeira
  }
  if (i === S.riv) return bdProv(i);
  if (BD_UNT.misc.includes(t)) {
    if (l != null && /ally|rom/.test(bdTie(i, l))) return `Alguém viu a ${bdN(l)} saindo? Eu não consegui olhar.`;
    const g = bdMoods(i).find((x) => /raiva|magoa|inveja/.test(x.k) && x.x != null && bdIn(x.x));
    if (g) return `Tô de olho em você, ${bdN(g.x)}. Só isso.`;
  }
  return null;
}
{
  const ut6 = untuck;
  untuck = function () {
    const n0 = (S && S.log && S.log.length) || 0;
    const r = ut6.apply(this, arguments);
    try {
      if (S && SCN == "unt") {
        for (let k = n0; k < S.log.length; k++) {
          const [i, t] = S.log[k];
          if (i == null || i < 0) continue;
          const nt = bdUntNew(i, t);
          if (!nt) continue;
          S.log[k][1] = nt;
          if (BUB[i] && BUB[i].t === t) BUB[i].t = nt;
        }
      }
    } catch (e) {
      console.error("[bonds] bastidores", e);
    }
    return r;
  };
}
// a rival que vem provocar fala do que aconteceu de verdade
{
  const ra0 = rivApproach;
  rivApproach = function (W, dt) {
    const had = S.ask;
    const r = ra0.apply(this, arguments);
    try {
      if (S.ask && S.ask !== had && S.ask.riv && !S.ask.bd) {
        S.ask.bd = 1;
        const t = bdProv(S.ask.i);
        if (t) {
          S.ask.L = t;
          if (BUB[S.ask.i]) BUB[S.ask.i].t = t;
        }
      }
    } catch (e) {}
    return r;
  };
}

// ================= SITUAÇÃO DA SEMANA (pop-up no padrão do Ateliê) =================
// Uma por episódio, no lugar do evento genérico da produção, e só quando há um fato que a justifique.
function bdSitCands() {
  if (!bdMeOn() || S.ep < 1 || S.fn || ce().f) return [];
  const me = S.me,
    prev = S.ep - 1,
    mr = bdH(me, prev),
    o = S.qs.filter((x) => x !== me),
    C = [],
    shade = (i) => (typeof psP == "function" ? psP(i).shade : 0.4),
    warm = (i) => (typeof psP == "function" ? psP(i).warm : 0.5);
  const ml = bdMoodOf(me, "luto");
  if (ml) {
    const f = o.filter((i) => i !== ml.x && S.rel[i] >= 450).sort((a, b) => warm(b) - warm(a) + (S.rel[b] - S.rel[a]) / 500)[0];
    if (f != null) C.push({ w: 5, k: "consolo", i: f, x: ml.x, r: ml.r, h: ml.h });
  }
  o.forEach((i) => {
    const c = bdMoodOf(i, "ciume");
    if (c && bdIn(c.x) && ((c.r == "rom" && (S.rom[i] || 0) >= 40) || c.r == "ami")) C.push({ w: 5, k: "jealous", i, x: c.x, r: c.r });
  });
  bdS().gr.forEach((g, n) => {
    if (!g.used && bdIn(g.a) && S.ep - g.ep <= 2 && S.ep > g.ep) C.push({ w: 4.5, k: "accuse", i: g.a, g: n, gk: g.k, x: g.w });
  });
  o.forEach((i) => {
    const l = bdMoodOf(i, "luto");
    if (l && !S.ally[i] && bdTie(i, me) != "riv" && S.rel[i] >= 380) C.push({ w: 4.2, k: "ally", i, x: l.x, h: l.h });
    else if (l && bdTie(i, me) != "riv") C.push({ w: 3.5, k: "mourn", i, x: l.x, r: l.r, h: l.h });
  });
  if (/LOW|BOTTOM/.test(mr || "")) {
    const i = o.filter((i) => shade(i) >= 0.4 && S.rel[i] < 450 && !S.ally[i]).sort((a, b) => (b === S.riv) - (a === S.riv) || S.rel[a] - S.rel[b])[0];
    if (i != null) C.push({ w: 4 + (i === S.riv ? 1 : 0), k: "prov", i, m: mr });
  }
  if (mr == "WIN") {
    const i = o.filter((i) => bdTie(i, me) == "riv" || (/vaidosa|debochada|misteriosa/.test(bdT(i)) && S.rel[i] < 500) || bdMoodOf(i, "inveja")).sort(() => Math.random() - 0.5)[0];
    if (i != null) C.push({ w: 4, k: "envy", i });
  }
  if (S.riv != null && bdIn(S.riv)) {
    const f = o.filter((i) => i !== S.riv && (S.rel[i] >= 600 || S.ally[i])).sort((a, b) => S.rel[b] - S.rel[a])[0];
    if (f != null) C.push({ w: 2.5, k: "rivtalk", i: f, x: S.riv });
  }
  if (mr) {
    const i = o.filter((i) => /caótica|debochada|festeira|vaidosa/.test(bdT(i)) && S.rel[i] >= 260 && S.rel[i] <= 720).sort(() => Math.random() - 0.5)[0];
    if (i != null) C.push({ w: 2, k: "joke", i, m: mr });
  }
  // variedade: o mesmo tipo seguido pesa menos; a mesma situação com a mesma queen não volta
  const lastK = (bdS().sitK || [])[0],
    H = bdS().sitH || [];
  C.forEach((c) => (c.w += R(0, 1.5) - (c.k === lastK ? 2.5 : 0) - (H.includes(c.k + "|" + c.i) ? 9 : 0)));
  return C.filter((c) => c.w > 0).sort((a, b) => b.w - a.w);
}
// o pop-up de cada tipo: fala, contexto (o fato) e 3 escolhas com consequência
function bdSitBuild(s) {
  const me = nm1(S.me),
    i = s.i,
    n = bdN(i),
    x = s.x,
    nx = x != null && Q[x] ? bdN(x) : "",
    prev = S.ep - 1,
    c = bdC(prev),
    rv = (d) => ({ rel: { [i]: d } });
  const B = {
    consolo: () => ({
      tag: "🫂 CONSOLO",
      line: `Eu sei que a ${nx} era ${s.r == "rom" ? "o seu amor" : "a sua parceira"}, ${me}. Se quiser chorar, eu seguro o rímel.`,
      why: `${nx} ${s.h || "apagou a luz"}. ${n} viu você sozinha na bancada.`,
      op: [
        ["🫂 Aceitar o abraço", "aproxima vocês duas", () => [Object.assign(rv(60), { mo: 8 }), "Vem cá. Hoje a gente chora junto."]],
        ["🎯 “Tô bem. Vou fazer por ela.”", "foco no ensaio", () => [{ prep: 4, mo: 3 }, "Então eu vou estar na primeira fila."]],
        ["🚪 “Prefiro ficar sozinha.”", "ela respeita, mas se afasta um pouco", () => [Object.assign(rv(-10), { mo: 2 }), "Tudo bem. Tô aqui se mudar de ideia."]],
      ],
    }),
    jealous: () => ({
      tag: "💚 CIÚMES",
      line: s.r == "rom" ? `Você e a ${nx} estão grudadas, né, ${me}? Só tô perguntando.` : `Agora a ${nx} é a sua melhor amiga, ${me}? Logo ela?`,
      why: s.r == "rom" ? `${n} vive um clima de romance com você, e você se aproximou de ${nx}.` : `${n} é sua amiga e não suporta ${nx}. Vocês duas ficaram próximas.`,
      op: [
        ["💗 Tranquilizar", "acalma o ciúme", () => [s.r == "rom" ? { rel: { [i]: 30 }, rom: { [i]: 10 } } : rv(40), "…Tá. Desculpa. Eu fico insegura."]],
        ["🙄 “Ciúme não combina com você.”", "fere o laço", () => [s.r == "rom" ? { rel: { [i]: -40 }, rom: { [i]: -20 } } : rv(-60), "Ah, é? Então tá."]],
        ["🥂 Chamar as duas para conversar", `aproxima você de ${nx}`, () => [{ rel: { [i]: 10, [x]: 25 }, rom: s.r == "rom" ? { [i]: -5 } : null }, "Hm. Tá. Mas eu sento do seu lado."]],
      ],
    }),
    accuse: () => {
      const L = {
        side: [`Você ficou do lado da ${nx} no barraco, ${me}. Eu não esqueci.`, `No barraco com ${nx}, você apoiou ${nx}.`, "Eu achei que ela tinha razão."],
        ask: [`Você disse o meu nome pra Madame, ${me}. Na frente de todo mundo.`, `Na Pergunta da Madame, você disse que ${n} deveria ir para casa.`, "Eu falei o que vi no palco."],
        allyend: [`Você rompeu a nossa aliança como se não fosse nada, ${me}.`, `Você desfez a aliança com ${n}.`, "Era estratégia. Não foi pessoal."],
      }[s.gk] || ["Eu sei o que você fez, " + me + ".", "", "Não fiz nada de errado."];
      return {
        tag: "⚖️ ACUSAÇÃO",
        line: L[0],
        why: L[1],
        op: [
          ["🛡️ “" + L[2] + "”", "defende a sua decisão", () => [Object.assign(rv(-20), { fame: 2 }), "Você acredita mesmo nisso? Ok."]],
          ["🙏 Pedir desculpas", "ela amolece; a sua imagem sofre um pouco", () => [Object.assign(rv(70), { mo: -2, fame: -1 }), "…Tá. Mas não faz de novo."]],
          ["🔥 “Faria de novo.”", "vira conflito aberto", () => [Object.assign(rv(-80), { fame: 4, brig: s.gk == "ask" ? "o nome dito para a Madame" : s.gk == "side" ? "o lado escolhido no barraco" : "a aliança desfeita" }), "Então agora é guerra, querida."]],
        ],
      };
    },
    ally: () => ({
      tag: "🤝 ALIANÇA",
      line: `Desde que a ${nx} saiu, eu tô sozinha aqui, ${me}. Fecha comigo até a final?`,
      why: `${n} perdeu a parceira: ${nx} ${s.h || "apagou a luz"}.`,
      op: [
        ["🤝 Selar a aliança", "ganha uma aliada; as rivais dela notam", () => [Object.assign(rv(80), { ally: i }), "Até a final. Por mim e pela " + nx + "."]],
        ["⏳ “Até o top 4.”", "aproxima sem compromisso", () => [rv(25), "Justo. Gosto de gente sincera."]],
        ["🙅 Recusar com carinho", "ela se sente rejeitada", () => [Object.assign(rv(-40), { mood: [i, "rejeitada", S.me] }), "Entendi. Cada uma por si, então."]],
      ],
    }),
    mourn: () => ({
      tag: "🥀 LUTO NA WERK ROOM",
      line: bdF(bdP(BDL.luto1[bdSoft(i) ? "soft" : "hard"]), i, { x, r: s.r, h: s.h }),
      why: `${n} está sozinha num canto desde que ${nx} ${s.h || "apagou a luz"}. As duas eram ${s.r == "rom" ? "um casal" : "parceiras"}.`,
      op: [
        ["🫂 Consolar", "ela não vai esquecer", () => [rv(70), "Obrigada… eu precisava disso."]],
        ["🤫 Deixar ela quieta", "respeito", () => [{ mo: 1 }, "(ela agradece com um aceno)"]],
        [`🧠 Perguntar da estratégia da ${nx}`, "informação útil, mas é frio", () => [Object.assign(rv(-60), { prep: 4, fame: 1 }), "Sério? Agora? Você não tem coração."]],
      ],
    }),
    prov: () => ({
      tag: "💅 PROVOCAÇÃO",
      line: s.m == "BOTTOM" ? `${me}, dublar pela vida em “${c}” e ainda andar de queixo em pé? Coragem.` : `Entre as piores em “${c}”, ${me}? Achei que você era a ameaça.`,
      why: `Você ficou ${s.m == "BOTTOM" ? "no bottom" : "entre as piores"} em “${c}”. ${n} ${i === S.riv ? "é sua rival declarada" : "não vai com a sua cara"}.`,
      op: [
        ["💅 Responder à altura", "fama sobe, relação desce", () => [Object.assign(rv(-50), { fame: 3 }), P(["Ui. Guarda isso pro lip sync.", "Ah, é assim? Vamos ver."])]],
        ["😌 Ignorar com classe", "moral sobe", () => [Object.assign(rv(shadeOf(i) >= 0.7 ? -10 : 10), { mo: 5 }), shadeOf(i) >= 0.7 ? "Nem uma resposta? Que audácia." : "…Tá. Respeito."]],
        s.m == "BOTTOM"
          ? ["🎤 “Eu dublei e fiquei. E você?”", "resposta com fato", () => [Object.assign(rv(-20), { fame: 4 }), "Hm. Ponto pra você."]]
          : ["🎭 “Semana que vem você vê.”", "promessa", () => [Object.assign(rv(-10), { prep: 2 }), "Tô esperando."]],
      ],
    }),
    envy: () => ({
      tag: "😒 INVEJA",
      line: /vaidosa/.test(bdT(i)) ? `Venceu “${c}”? Com aquele acabamento? Ok, ${me}…` : `Parabéns por “${c}”, ${me}. Os jurados estavam bem generosos, né?`,
      why: `Você venceu “${c}”. ${n} ${bdTie(i, S.me) == "riv" ? "é sua rival" : "não aplaudiu"}.`,
      op: [
        ["🙏 Agradecer e elogiar ela", "desarma", () => [rv(warm(i) >= 0.5 ? 65 : 45), "…Obrigada. Não esperava isso."]],
        ["👑 “Inveja não fica bem em você.”", "fama sobe, vira briga", () => [Object.assign(rv(-60), { fame: 4, envy: 1 }), "Inveja? De você? Me poupe."]],
        ["🤝 Convidar para ensaiar junto", "pode aproximar", () => (S.rel[i] >= 300 || warm(i) >= 0.4 ? [rv(70), "…Tá. Mas eu escolho a música."] : [rv(-15), "Ensaiar com você? Passo."])],
      ],
    }),
    rivtalk: () => ({
      tag: "⚔️ CONVERSA SOBRE A RIVAL",
      line: `${me}, a ${nx} passou a semana falando de você no espelho. Quer que eu fique de olho?`,
      why: `${nx} é sua rival declarada. ${n} é sua amiga.`,
      op: [
        ["🤝 “Fica de olho, sim.”", "aproxima vocês duas, afasta ela da rival", () => [Object.assign(rv(40), { ally: S.rel[i] >= 700 ? i : null, qq: [i, x, -25] }), "Combinado. Somos duas contra uma."]],
        ["🕊️ “Deixa ela. Não quero guerra.”", "moral sobe; a rival amolece", () => [{ mo: 4, rel: { [x]: 30 } }, "Você é mais calma que eu."]],
        [`🔥 Ir tirar satisfação com a ${nx}`, "fama sobe, a rivalidade explode", () => [{ rel: { [x]: -70 }, fame: 4, brig: "o falatório no espelho", bx: x }, `Vai lá. Eu seguro a sua bolsa.`]],
      ],
    }),
    joke: () => {
      const L = {
        WIN: `Abram alas, a vencedora de “${c}” vai passar… pro lanche!`,
        TOP2: `Abram alas, a vencedora de “${c}” vai passar… pro lanche!`,
        HIGH: `Quase venceu “${c}”, ${me}! Quase é meu sobrenome também.`,
        SAFE: `“${c}” e você no meio da tabela de novo, ${me}. Você é o bege da temporada!`,
        LOW: `${me}, aquele look de “${c}” foi cortina de vó ou toalha de mesa?`,
        BOTTOM: `${me}, aquele look de “${c}” foi cortina de vó ou toalha de mesa?`,
      }[s.m] || `${me}, você viu a sua cara no ensaio? Eu vi.`;
      return {
        tag: /LOW|BOTTOM/.test(s.m) ? "🧵 CRÍTICA AO LOOK" : "😂 PIADA",
        line: L,
        why: `${n} é ${bdT(i)} e adora uma piada. O alvo de hoje: você em “${c}”.`,
        op: [
          ["😂 Rir junto", "ela gosta de você", () => [rv(40), "Viu? Você tem humor!"]],
          ["🎭 Devolver a piada", "pode dar certo… ou virar discussão", () => (Math.random() < 0.55 ? [Object.assign(rv(25), { fame: 2 }), "HAHA! Essa doeu. Gostei!"] : [Object.assign(rv(-55), { brig: "uma piada que virou discussão" }), "Ah, agora é pessoal?"])],
          ["😤 “Não teve graça.”", "ela se ofende", () => [Object.assign(rv(-30), { mo: -2 }), "Nossa, que sensível."]],
        ],
      };
    },
  };
  const shadeOf = (q) => (typeof psP == "function" ? psP(q).shade : 0.4),
    warm = (q) => (typeof psP == "function" ? psP(q).warm : 0.5);
  return B[s.k] ? B[s.k]() : null;
}
// aplica as consequências e devolve os selos que a jogadora vê
function bdApply(f, s) {
  const chips = [],
    me = S.me;
  Object.entries(f.rel || {}).forEach(([k, d]) => {
    const i = +k;
    if (!d || S.rel[i] == null) return;
    S.rel[i] = bdCl(S.rel[i] + d, 0, 1000);
    chips.push([d > 0 ? "up" : "dn", `${d > 0 ? "💗" : "💔"} ${bdN(i)} ${d > 0 ? "▲" : "▼"}`]);
  });
  Object.entries(f.rom || {}).forEach(([k, d]) => {
    const i = +k,
      r0 = S.rom[i] || 0;
    if (!d) return;
    S.rom[i] = bdCl(r0 + d, 0, 100);
    chips.push([d > 0 ? "up" : "dn", `💘 Romance ${d > 0 ? "▲" : "▼"}`]);
    if (r0 >= 70 && S.rom[i] < 70) bdChr("romcold", { a: me, b: i });
  });
  if (f.fame) {
    S.fame[me] = bdCl((S.fame[me] || 0) + f.fame, 0, 100);
    chips.push([f.fame > 0 ? "up" : "dn", `⭐ Fama ${f.fame > 0 ? "+" : ""}${f.fame}`]);
  }
  if (f.mo) {
    S.mo = bdCl(S.mo + f.mo, 0, 100);
    chips.push([f.mo > 0 ? "up" : "dn", `🙂 Moral ${f.mo > 0 ? "▲" : "▼"}`]);
  }
  if (f.prep) {
    S.prep = Math.min(30, (S.prep || 0) + f.prep);
    chips.push(["up", `🎭 Ensaio +${f.prep}`]);
  }
  if (f.ally != null && bdIn(f.ally) && !S.ally[f.ally]) {
    S.ally[f.ally] = 1;
    if (S.riv === f.ally) S.riv = null;
    chips.push(["up", `🤝 Aliança com ${bdN(f.ally)}`]);
    // as rivais dela não gostam
    (S.pr || []).filter((p) => p.includes(f.ally)).forEach((p) => {
      const o = p[0] === f.ally ? p[1] : p[0];
      if (bdIn(o) && o !== me) {
        S.rel[o] = bdCl(S.rel[o] - 30, 0, 1000);
        chips.push(["dn", `⚠️ ${bdN(o)} não gostou`]);
      }
    });
  }
  if (f.qq && typeof qlQd == "function") qlQd(f.qq[0], f.qq[1], f.qq[2]);
  if (f.mood) bdMood(f.mood[0], f.mood[1], { x: f.mood[2], to: S.ep + 1 });
  if (f.brig) {
    const b = f.bx != null ? f.bx : s.i;
    bdChr("brig", { a: me, b, w: f.brig });
    bdMood(b, "raiva", { x: me, to: S.ep + 1, why: f.brig });
    chips.push(["dn", `💢 Briga com ${bdN(b)}`]);
  }
  if (f.envy) bdChr("envy", { a: s.i, b: me, c: bdC(S.ep - 1) });
  if (f.rel && f.rel[s.i] > 0 && s.k == "consolo") bdMood(me, "porela", { x: s.x, to: S.ep });
  return chips;
}
function bdSitHTML(s, d, res) {
  const q = Q[s.i];
  return `<div class="pie bd-pop pop"><div class=bd-k>${d.tag}<span>Situação da semana</span></div><div class=bd-h>${av(q, 64, 0)}<div class=bd-q><b>${q.n}</b><p>“${res ? res.reply : d.line}”</p></div></div>${
    res
      ? `<div class=bd-fx>${res.chips.map(([k, t]) => `<span class="bd-ch ${k}">${t}</span>`).join("") || '<span class="bd-ch">Nada mudou… por enquanto.</span>'}</div><div class=bd-end><button class="btn sm" onclick="bdClose()">Continuar ⏎</button></div>`
      : `<p class=bd-why>${d.why}</p><div class=bd-o>${d.op.map((o, k) => `<button class="btn sm" onclick="bdPick(${k})"><b>${o[0]}</b><small>${o[1]}</small></button>`).join("")}</div>`
  }</div>`;
}
function bdSitShow() {
  BD.tm = 0;
  const B = S && S.bd,
    s = B && B.sit;
  if (!s || s.ep !== S.ep || s.done || !bdIn(s.i)) return;
  const m = $("#m");
  // não abre por cima de outro painel com escolha (barraco, pedido do batom, produção)
  if (!m || CINE.on || S.ask || S.dr || S.pp || SCN.indexOf("werk") < 0 || GMODE != "dock" || TAB || (m.innerHTML.trim() && !BD.open)) {
    if (BD.tries++ < 12) BD.tm = setTimeout(bdSitShow, 2500);
    return;
  }
  const d = bdSitBuild(s);
  if (!d) return (s.done = 1);
  BD.open = 1;
  BD.d = d;
  m.innerHTML = bdSitHTML(s, d);
  say(s.i, d.line, 1);
}
function bdSitLater() {
  if (!S || S.spec || S.ep < 1 || !S.bd || !S.bd.sit || S.bd.sit.ep !== S.ep || S.bd.sit.done || BD.open) return;
  clearTimeout(BD.tm);
  BD.tries = 0;
  BD.tm = setTimeout(bdSitShow, 2600);
}
function bdPick(k) {
  const s = S.bd && S.bd.sit,
    d = BD.d;
  if (!s || s.done || !d || !d.op[k]) return;
  s.done = 1;
  const [f, reply] = d.op[k][2](),
    chips = bdApply(f || {}, s);
  if (s.k == "accuse" && S.bd.gr[s.g]) S.bd.gr[s.g].used = 1;
  (S.bd.sitH = S.bd.sitH || []).push(s.k + "|" + s.i);
  (S.bd.sitK = S.bd.sitK || []).unshift(s.k);
  S.bd.sitK.length = Math.min(S.bd.sitK.length, 3);
  const q = d.op[k][0].match(/“([^”]+)”/);
  if (q) lg(S.me, q[1]); // só vira fala o que é fala (o rótulo da ação não vira balão)
  lg(s.i, reply);
  const m = $("#m");
  if (m) m.innerHTML = bdSitHTML(s, d, { reply, chips });
  typeof hudR == "function" && hudR();
  if (typeof TAB != "undefined" && TAB && typeof sideR == "function") sideR();
}
function bdClose() {
  BD.open = 0;
  const m = $("#m");
  if (m && m.querySelector(".bd-pop")) m.innerHTML = "";
  else if (m && /bd-pop/.test(m.innerHTML)) m.innerHTML = "";
}
// o evento da produção vira a situação da semana quando existe um fato para ela
{
  const pe0 = prodEv;
  prodEv = function () {
    try {
      if (S && !S.spec && S.ep >= 1 && A) {
        const B = bdS();
        if (!B.sit || B.sit.ep !== S.ep) {
          const c = Math.random() < 0.85 ? bdSitCands()[0] : null;
          B.sit = c ? Object.assign({ ep: S.ep }, c) : { ep: S.ep, none: 1 };
        }
        if (!B.sit.none) {
          if (!S.prod || S.prod.ep !== S.ep) S.prod = { ep: S.ep, done: 1 };
          return;
        }
      }
    } catch (e) {
      console.error("[bonds] situação", e);
    }
    return pe0.apply(this, arguments);
  };
}
// sair da Werk Room fecha o pop-up (a escolha que não foi feita não vale)
["mini", "maxi", "arcade"].forEach((k) => {
  const f0 = window[k];
  if (typeof f0 != "function") return;
  window[k] = function () {
    if (BD.open) {
      BD.open = 0;
      const m = $("#m");
      if (m) m.innerHTML = "";
    }
    return f0.apply(this, arguments);
  };
});

// ---------- console: bdTest('sit') mostra a melhor situação; bdTest('sit:consolo') força um tipo; bdTest('md') lista os humores ----------
function bdTest(k) {
  if (!S || !S.qs) return "comece uma temporada";
  if (k == "md") return S.qs.map((i) => `${bdN(i)}: ${bdMoods(i).map((m) => m.k + (m.x != null ? "(" + bdN(m.x) + ")" : "")).join(", ") || "-"}`).join("\n");
  if (k && k.startsWith("sit")) {
    const C = bdSitCands(),
      want = k.split(":")[1],
      c = want ? C.find((x) => x.k == want) : C[0];
    if (!c) return "sem situação real para isso agora: " + C.map((x) => x.k).join(",");
    S.bd.sit = Object.assign({ ep: S.ep }, c);
    BD.open = 0;
    BD.tries = 0;
    const m = $("#m");
    if (m) m.innerHTML = "";
    bdSitShow();
    return c.k;
  }
  return "?";
}
