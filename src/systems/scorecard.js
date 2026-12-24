// ================= FICHA DE AVALIAÇÃO (3.1) =================
// Mostra à jogadora de onde veio a nota da semana, parcela por parcela.
// Os números vêm de S.card, gravado em run() (src/data/core.js) com a MESMA fórmula
// do cálculo: este módulo só lê e explica, nunca altera o resultado.
// O que outros módulos somam por fora (narrativa, talismãs, grupo, dupla, eventos)
// aparece numa linha própria, calculada pela diferença com a nota final.
// Assim a soma da ficha sempre fecha com a nota real.

// pesos da nota final: t = 0,7·(prova + fama) + 0,3·(passarela + fama) + momento·ef
const SC_W = { prova: 0.7, pas: 0.3 };
let SC_BACK = null;

// ao fechar o overlay, o foco volta para "📋 Ver minha ficha" (navegação por teclado)
const scClose0 = optsClose;
optsClose = function () {
  scClose0();
  if (SC_BACK && document.contains(SC_BACK)) SC_BACK.focus({ preventScroll: true });
  SC_BACK = null;
};

const scNota = (t) => Math.max(3, Math.min(10, (t - 35) / 5.5)); // mesma escala do painel de jurados
const scPesos = (w) =>
  Object.keys(w)
    .sort((a, b) => w[b] - w[a])
    .map((k) => `${L[k]} ${Math.round(w[k] * 100)}%`)
    .join(" · ");

// Monta as linhas da ficha. Cada linha: [ícone, rótulo, valor na nota final, explicação, chave da dica]
function scParts() {
  const c = S && S.card,
    x = S && S.res && S.res[S.me];
  if (!c || !x || c.ep !== S.ep || !c.ad) return null;
  const P = SC_W.prova,
    W = SC_W.pas,
    ef = c.ef;
  const secs = [
    {
      t: "🎬 Prova principal · vale 70%",
      rows: [
        ["🎓", "Talento para o desafio", c.m0 * P, "seus atributos, com os pesos da prova: " + scPesos(c.w), "base"],
        ["🎮", "Execução no minijogo", c.perf * P, "sua nota na prova (com bônus de narrativa e talismã); acima de 50 soma, abaixo tira", "perf"],
        ["📚", "Ensaio na Werk Room", c.prep * P, "ensaios e treinos feitos antes do palco", "prep"],
        ["⚡", "Vantagem da mini", c.mini * P, "vencer a mini challenge dá vantagem na prova"],
        ["🔋", "Energia", c.en * P, "energia acima de 50 ajuda; abaixo, pesa", "en"],
        ["🤝", "Clima com o elenco", c.syn * P, "média das amizades, menos as rivalidades abertas", "syn"],
        ["💞", "Romance", c.cpl * P, "um romance firme (paquera 70+) dá confiança"],
        ["🛡️", "Alianças ativas", c.al * P, "cada aliada ainda na competição ajuda um pouco"],
        ["👥", "Resultado da equipe", (c.eq || 0) * P, c.eqT || "a nota coletiva puxa todas, para cima ou para baixo"],
        ["🌟", "Sua contribuição", (c.ct || 0) * P, c.ctT || "o que você fez dentro da equipe"],
        ["🧩", "Critérios da prova", (c.crit || 0) * P, c.critT || "um critério muito fraco pesa; ser regular em tudo ajuda"],
        ["📏", "Limite de vantagens", (c.cap || 0) * P, "ensaio, energia e clima ajudam, mas não ganham a prova sozinhos"],
        ["🧨", "Sabotagem sofrida", c.sbm * P, "alguém mexeu nas suas coisas", "sab"],
      ],
    },
    {
      t: "👠 Passarela · vale 30%",
      rows: [
        ["👗", "Talento de passarela", c.r0 * W, "pesos do tema: " + scPesos(c.rw), "base"],
        ["💄", "Glamour do camarim", c.glam * W, "cuidado com maquiagem e cabelo antes de desfilar", "glam"],
        ["🤝", "Clima e romance", c.syr * W, "o astral do elenco também aparece no desfile"],
        ["👗", "Look escolhido", c.look * W, "o quanto o look combina com o tema", "look"],
        ["📸", "Pose final", c.pose * W, "a pose cronometrada no fim da passarela"],
        ["🎲", "Imprevisto na passarela", c.luck * W, "nervos, salto, plateia: varia até ±3,6 pontos"],
        ["🧨", "Sabotagem sofrida", c.sbr * W, "alguém mexeu no seu look", "sab"],
      ],
    },
    {
      t: "📈 Momento na temporada",
      rows: [
        ["⭐", "Fama", c.f, "fama acima de 50 pesa a favor"],
        ["🏁", "Trajetória", c.ad[0] * ef, "a média das suas semanas: vitórias e tops contam a favor, lows e bottoms contra"],
        ["📈", "Crescimento", c.ad.length == 4 ? c.ad[1] * ef : 0, "as duas últimas semanas comparadas com as anteriores"],
        ["🌡️", "Forma da semana", c.ad[c.ad.length == 4 ? 2 : 4] * ef, "o seu dia: metade vem da semana anterior"],
        ["🎲", "Imprevisto do dia", c.ad[c.ad.length == 4 ? 3 : 5] * ef, "sorte pura, limitada a ±5"],
      ],
    },
  ];
  let known = 0;
  secs.forEach((s) => s.rows.forEach((r) => (known += r[2])));
  const rest = x.t - known;
  if (Math.abs(rest) >= 0.05)
    secs[2].rows.push(["✨", "Narrativa, talismãs, grupo e eventos", rest, "bônus e efeitos aplicados por outras regras do episódio"]);
  return { secs, t: x.t };
}

// Dicas: os dois fatores controláveis que mais tiraram pontos
const SC_TIP = {
  perf: "Treine o minijogo no Arcade da Werk Room: cada 10 pontos a mais na prova valem cerca de +2,8 pontos (+0,5 na nota dos jurados).",
  prep: "Gaste ações ensaiando antes de ir ao palco: o ensaio soma direto na prova.",
  en: "Sua energia está baixa. Descansar no sofá antes do palco evita perder pontos.",
  syn: "O clima com o elenco está pesando. Faça as pazes ou evite brigas abertas.",
  glam: "Passe no camarim antes de desfilar: maquiagem e cabelo contam na passarela.",
  look: "No camarim, escolha peças que combinem com o tema da passarela.",
  sab: "Você foi sabotada. Na próxima semana, proteja suas coisas e desconfie de quem anda rondando.",
};
function scTips(secs) {
  const rows = [];
  secs.forEach((s) => s.rows.forEach((r) => r[4] && rows.push(r)));
  const tips = rows
    .filter((r) => r[2] < -0.4)
    .sort((a, b) => a[2] - b[2])
    .map((r) => SC_TIP[r[4]])
    .filter(Boolean);
  // ensaio zerado não aparece como negativo, mas é a alavanca mais fácil
  const prep = rows.find((r) => r[4] == "prep");
  if (prep && Math.abs(prep[2]) < 0.05) tips.push(SC_TIP.prep);
  return [...new Set(tips)].slice(0, 2);
}

const scFmt = (v) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1).replace(".", ",");

function scRow(r, max) {
  const [ic, lb, v, ds] = r,
    w = Math.min(100, (Math.abs(v) / max) * 100).toFixed(1),
    cls = v > 0.05 ? "sc-pos" : v < -0.05 ? "sc-neg" : "sc-zero";
  return `<li class="sc-row ${cls}"><span class=sc-ic aria-hidden=true>${ic}</span><span class=sc-lb><b>${lb}</b><small>${ds}</small></span><span class=sc-bar aria-hidden=true><i style="width:${v < 0 ? w : 0}%"></i><i style="width:${v > 0 ? w : 0}%"></i></span><span class=sc-v>${scFmt(v)}</span></li>`;
}

// posição, distância para a vitória e para o Bottom
function scPlace() {
  const o = S.ord || [],
    pos = o.indexOf(S.me),
    n = o.length,
    t = (i) => S.res[i].t,
    me = t(S.me),
    tag = S.res[S.me].p || "";
  const out = [`Você ficou em <b>${pos + 1}º de ${n}</b>${tag ? ` · <span class="pill ${tag}">${LB[tag] || tag}</span>` : ""}`];
  if (ce().f && pos >= 2) out.push(`Faltaram <b>${(t(o[1]) - me).toFixed(1).replace(".", ",")}</b> pontos para o Top 2`);
  else if (!ce().f && pos > 0) out.push(`Faltaram <b>${(t(o[0]) - me).toFixed(1).replace(".", ",")}</b> pontos para a 1ª colocada`);
  // limite do Bottom: as duas últimas vão ao lip sync (fora da final)
  if (!(ce().f || S.as) && n >= 4) {
    const cut = t(o[n - 3]);
    if (pos >= n - 2) out.push(`Faltaram <b>${(cut - me).toFixed(1).replace(".", ",")}</b> pontos para escapar do Bottom`);
    else out.push(`Você ficou <b>${(me - t(o[n - 2])).toFixed(1).replace(".", ",")}</b> pontos acima do Bottom`);
  }
  return out.map((s) => `<span>${s}</span>`).join("");
}

// botão inserido no fim do painel de jurados (veja judge() em core.js)
function scBtn() {
  if (!scParts()) return "";
  return `<button class="btn ghost sm sc-open" onclick=scOpen()>📋 Ver minha ficha</button>`;
}

function scOpen() {
  const d = scParts(),
    p = $("#pause");
  if (!d || !p) return;
  // o talento-base (~20 a 40 pontos) ficaria enorme e achataria o resto: a escala usa as outras linhas
  const max = Math.max(4, ...d.secs.flatMap((s) => s.rows.filter((r) => r[4] != "base").map((r) => Math.abs(r[2])))),
    tips = scTips(d.secs);
  const body = d.secs
    .map((s) => {
      const rows = s.rows.filter((r) => Math.abs(r[2]) >= 0.05 || r[4] == "prep"),
        sub = rows.reduce((a, r) => a + r[2], 0);
      return rows.length
        ? `<section class=sc-sec><h3><span>${s.t}</span><b>${scFmt(sub)}</b></h3><ul>${rows.map((r) => scRow(r, max)).join("")}</ul></section>`
        : "";
    })
    .join("");
  SC_BACK = document.activeElement; // devolve o foco ao botão quando a ficha fechar
  G.paused = 1;
  for (const k in KEY) delete KEY[k];
  p.hidden = false;
  p.innerHTML = `<div class="pz-card sc-card" role=dialog aria-modal=true aria-labelledby=sc-h><div class=pz-h><b id=sc-h>📋 Ficha de avaliação</b><button class="btn sm ghost" onclick=optsClose() aria-label="Fechar ficha">✕</button></div><div class=pz-b><div class=sc-top><div class=sc-score><small>NOTA DOS JURADOS</small><strong>${scNota(d.t).toFixed(1).replace(".", ",")}</strong><small>${d.t.toFixed(1).replace(".", ",")} pontos</small></div><div class=sc-place>${scPlace()}</div></div>${body}${tips.length ? `<div class=sc-tip><b>💡 Para a próxima semana</b>${tips.map((t) => `<p>${t}</p>`).join("")}</div>` : ""}<p class=sc-note>A ficha mostra só a sua nota. As rivais seguem as mesmas regras: talento, forma, trajetória e imprevistos.</p><div class=pz-act><button class=btn onclick=optsClose()>Voltar ao painel</button></div></div></div>`;
  typeof sfx == "function" && sfx("open");
  const f = p.querySelector(".pz-act .btn");
  f && f.focus({ preventScroll: true }); // foco no botão sem rolar: a nota no topo é o que importa primeiro
  const b = p.querySelector(".pz-b");
  b && (b.scrollTop = 0);
  typeof auVol == "function" && auVol();
}
