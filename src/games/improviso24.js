// =====================================================================================
// improviso24.js · 17.1 · IMPROVISO RELÂMPAGO (substitui o Improviso das 4 cartas)
// -------------------------------------------------------------------------------------
// Antes: 3 rodadas iguais, 4 frases longas, escolher o "tipo" de reação pela seta. Lento e repetitivo.
// Agora: 6 momentos curtos e diferentes, com a ENERGIA DA CENA caindo em tempo real
// (pensar demais esfria a plateia; acertar e responder rápido reacende):
//   oferta   a parceira solta uma deixa: 3 respostas (aceitar e somar, virar a cena, bloquear…)
//   plateia  a plateia grita uma palavra: use-a na cena sem quebrar o clima
//   congela  "CONGELA!": a parceira para numa pose e você justifica a pose com uma cena nova
//   final    feche a cena; voltar a algo do começo (callback) é o fechamento de ouro
// Clique, 1–3 ou ← → + E. Nota = qualidade das respostas + energia no fim; a relação com a parceira muda.
// Reaproveita as cenas (IMPS), a leitura da cena pelos talentos (imHint) e a nota de resposta (p17Resp).
// =====================================================================================
const IM24K = { "Voo para Marte": "o piloto", "Salão de Beleza": "a franja torta", "Casamento no Brejo": "o bolo", "Delegacia do Glitter": "o glitter", "Vendas ao Vivo": "o batom que canta" };
const IM24W = ["abacaxi", "foguete", "pastel", "unicórnio", "guarda-chuva", "papagaio", "secador", "sapato de cristal"];
const IM24WG = ["E é por isso que eu nunca saio de casa sem o meu {w}!", "Calma, gente: o {w} resolve tudo!", "Esse {w} é a prova que faltava!", "Foi o {w}! Eu sempre soube que tinha sido o {w}!"];
const IM24POSE = [
  { ic: "🧎", d: "ajoelhada, com a mão estendida", o: [["Aceito! Mas só se o casamento for em Paris!", 1], ["Levanta, que o chão tá sujo!", 0.5], ["(vira de costas e lixa a unha)", 0]] },
  { ic: "🙌", d: "com os braços para cima, gritando", o: [["Gol! A seleção das drags venceu a copa!", 1], ["Calma! O que foi? Viu uma barata?", 0.5], ["Shhh. Silêncio, eu tô lendo.", 0]] },
  { ic: "🔭", d: "olhando por uma luneta imaginária", o: [["Terra à vista, capitã! É a ilha das perucas!", 1], ["Tá vendo o quê? Eu não vejo nada.", 0.5], ["Isso aí não é luneta, é rolo de papel.", 0]] },
  { ic: "👶", d: "ninando um bebê imaginário", o: [["Ai, que lindo! Tem os seus cílios!", 1], ["Acho que esse bebê tá com fome.", 0.5], ["Que bebê? Você tá segurando o ar.", 0]] },
  { ic: "🧊", d: "tremendo de frio, abraçada a si mesma", o: [["Eu disse que o polo norte não era lugar pra salto!", 1], ["Quer um casaco?", 0.5], ["Tá calor, para de drama.", 0]] },
];
const IM24TX = { sim: "🤝", vir: "🤯", dra: "😭", neg: "🙅" };

function gImpro24(o, cb) {
  o = o || {};
  const AS = !!((S && S.as) || (typeof ASM != "undefined" && ASM)),
    sk = h7Sk("atu"),
    scn = (typeof IMPS != "undefined" && IMPS[o.sc != null ? o.sc : Math.floor(Math.random() * IMPS.length)]) || IMPS[0],
    oth = S.qs.filter((i) => i != S.me),
    pid = oth.length ? P(oth) : null,
    pnm = pid != null ? h7First(pid) : "a parceira",
    me = qE(S.me, { x: 134, y: 127, dir: 2, fixed: 1, tag: 1 }),
    pa = pid != null ? qE(pid, { x: 192, y: 127, dir: 1, fixed: 1, tag: 1 }) : { id: "pa", q: { o: JG[2].o }, x: 192, y: 127, dir: 1, fixed: 1, tag: 1, name: "Parceira" },
    host = { id: "host", q: { o: typeof PRODQ != "undefined" ? PRODQ.o : JG[0].o }, x: 40, y: 125, dir: 2, fixed: 1, tag: 1, name: "Tina Claquete" },
    plano = ["oferta", "plateia", "oferta", "congela", "oferta", "final"],
    g = { tt: -3, title: o.title || "Improviso relâmpago!", ph: "pre", k: -1, ob: -1, en: 55, sel: -1, Q: [], last: null, err: [], ok: [] };
  const DRENO = AS ? 4.6 : 3.4;
  let el = null;
  const fbk = (t, c) => {
    const f = el && el.querySelector(".h7-fb");
    if (f) {
      f.textContent = t;
      f.style.color = c;
      f.classList.remove("pop");
      void f.offsetWidth;
      f.classList.add("pop");
    }
  };
  const energia = () => {
    const b = el && el.querySelector(".im24-en i");
    if (b) {
      b.style.width = h7Cl(g.en, 0, 100) + "%";
      b.parentNode.classList.toggle("baixa", g.en < 25);
    }
  };
  const tela = (topo, ops) => {
    el = h7Root(g, "live im24");
    el.innerHTML = `<div class=h7-live><div class=im24-top><span>🎭 ${h7Esc(scn.t)}</span><div class=im24-en><i></i></div><small>energia da cena</small></div><div class=h7-say>${topo}</div>${ops ? `<div class="h7-hk im24-op">${ops.map((x, i) => `<button type=button class="h7-c" data-i=${i}><b class=h7-ic>${i + 1}</b><span class=h7-cn>${h7Esc(x)}</span></button>`).join("")}</div>` : ""}<div class=h7-fb></div><div class=h7-sc>${plano.map((_, i) => `<i class="${i < g.k ? "d" : i == g.k ? "n" : ""}"></i>`).join("")}</div></div>`;
    el.querySelectorAll(".im24-op .h7-c").forEach((b) => (b.onclick = (ev) => (ev.stopPropagation(), escolhe(+b.dataset.i))));
    energia();
  };
  // ---------- abertura ----------
  const abre = () => {
    g.ph = "abre";
    g.pt = 2.4;
    say("host", "Improviso! Valendo!", 1);
    tela(`<p class=hk><b>🎬</b>${h7Esc(scn.set)}</p><p class=im24-d>Pense rápido: a energia da cena cai enquanto você hesita.</p>`);
    el.onclick = () => g.ph == "abre" && (g.pt = 0);
  };
  const prox = () => {
    me.emo = pa.emo = null;
    me.pose = pa.pose = me.sfr = pa.sfr = 0;
    g.k++;
    if (g.k >= plano.length) return fim();
    g.sel = -1;
    g.at = 0;
    ({ oferta, plateia, congela, final })[plano[g.k]]();
  };
  // ---------- momentos ----------
  const oferta = () => {
    g.ob++;
    const b = scn.b[g.ob] || scn.b[0];
    g.b = b;
    const outros = ["sim", "vir", "dra"].filter((t) => t != b.hot);
    g.tns = h7Sh([b.hot, P(outros), "neg"]);
    g.ph = "escolha";
    g.tipo = "oferta";
    pa.pose = 4;
    say(pid != null ? pid : "pa", "💬", 1);
    const dica = typeof imHint == "function" ? imHint(b.hot) : "";
    tela(`<p><b>🎬</b><span class=who>${h7Esc(pnm)}:</span> “${h7Esc(b.l)}”</p>${dica ? `<p class=im24-d>${h7Esc(dica)}</p>` : ""}`, g.tns.map((t) => b.o[t]));
  };
  const plateia = () => {
    g.w = P(IM24W);
    const bom = P(IM24WG).split("{w}").join(g.w);
    g.ops = h7Sh([
      [bom, 1, "usou a palavra da plateia sem quebrar a cena"],
      ["Seguindo a cena… onde a gente estava mesmo?", 0.15, "ignorou a palavra da plateia"],
      [`${g.w[0].toUpperCase() + g.w.slice(1)}? Que palavra boba, gente. Próxima.`, 0.25, "debochou da plateia"],
    ]);
    g.ph = "escolha";
    g.tipo = "plateia";
    say("host", "A plateia manda!", 1);
    typeof snd == "function" && snd("tick");
    tela(`<p class=hk><b>📣</b>A plateia grita: “${h7Esc(g.w.toUpperCase())}!”</p>`, g.ops.map((x) => x[0]));
  };
  const congela = () => {
    g.pose = P(IM24POSE);
    g.ops = h7Sh(g.pose.o.map(([t, q]) => [t, q, q >= 1 ? "justificou a pose da parceira" : q > 0 ? "aceitou a pose, mas sem cena nova" : "negou a pose da parceira"]));
    g.ph = "escolha";
    g.tipo = "congela";
    pa.sfr = 34;
    pa.emo = () => g.pose.ic;
    say("host", "CONGELA!", 1);
    typeof fxShake == "function" && fxShake(2, 0.25);
    typeof snd == "function" && snd("miss");
    tela(`<p class=hk><b>🧊</b>CONGELA! ${h7Esc(pnm)} parou ${h7Esc(g.pose.d)}. Comece uma cena nova que explique a pose:</p>`, g.ops.map((x) => x[0]));
  };
  const final = () => {
    const k = IM24K[scn.t] || "isso tudo";
    g.ops = h7Sh([
      [`E pensar que tudo começou por causa d${k.startsWith("a ") ? "a" : "o"} ${k.replace(/^(o|a) /, "")}… Fim!`, 1, "fechou a cena voltando ao começo"],
      ["Bom… é isso. Tchau, gente!", 0.45, "fechamento morno"],
      ["Cansei. Acabou a cena.", 0.1, "largou a cena no meio"],
    ]);
    g.ph = "escolha";
    g.tipo = "final";
    say("host", "Fecha a cena!", 1);
    tela(`<p class=hk><b>🎬</b>Última fala! Feche a cena.</p>`, g.ops.map((x) => x[0]));
  };
  // ---------- resposta ----------
  const escolhe = (i) => {
    if (g.ph != "escolha") return;
    let q, porque, tn;
    if (i == null) {
      q = 0;
      porque = "travou na cena";
    } else if (g.tipo == "oferta") {
      tn = g.tns[i];
      const R7 = typeof p17Resp == "function" ? p17Resp({ tn, hot: g.b.hot, at: Math.min(g.at, 4), last: g.last }) : { v: tn == g.b.hot ? 80 : tn == "neg" ? 10 : 40, why: "" };
      q = h7Cl((R7.v - 10) / 75, 0, 1);
      porque = tn == "neg" ? "bloqueou a deixa da parceira" : q >= 0.6 ? "pegou a deixa e levou a cena adiante" : tn == g.last ? "repetiu o mesmo recurso" : "a resposta não era o que a cena pedia";
      g.last = tn;
    } else {
      q = g.ops[i][1];
      porque = g.ops[i][2];
    }
    // velocidade: até 1,5 s é ler a fala; depois disso, cada segundo pesa
    const vel = i == null ? 0 : h7Cl(1 - (g.at - 1.5) / 6, 0, 1);
    const d = Math.round(q >= 0.9 ? 18 + 8 * vel : q >= 0.6 ? 10 + 5 * vel : q >= 0.4 ? 2 : -14);
    g.en = h7Cl(g.en + d, 0, 100);
    g.Q.push(q);
    (q >= 0.6 ? g.ok : g.err).push(porque);
    const txt = i == null ? "" : g.tipo == "oferta" ? g.b.o[tn] : g.ops[i][0];
    if (txt) say(S.me, txt.length > 34 ? (tn ? IM24TX[tn] : "💬") : txt, 1);
    me.pose = q >= 0.6 ? 3 : 4;
    if (tn == "vir") me.sfr = 34;
    if (tn == "dra") me.sfr = 33;
    me.emo = () => (i == null ? "😶" : q >= 0.9 ? "😎" : q >= 0.6 ? "🙂" : "😬");
    pa.emo = () => (q >= 0.9 ? "😍" : q >= 0.6 ? "😄" : q <= 0.1 ? "💢" : "😮");
    pa.sfr = 0;
    pa.pose = q >= 0.6 ? 3 : 0;
    if (q >= 0.9 && typeof confetti == "function" && WD) confetti(WD, 16, 120, 210, 60);
    typeof snd == "function" && snd(q >= 0.9 ? "win" : q >= 0.4 ? "hit" : "miss");
    el.querySelectorAll(".im24-op .h7-c").forEach((b) => {
      b.disabled = true;
      b.classList.toggle("on", +b.dataset.i === i);
    });
    fbk(i == null ? "🦗 Travou! Cri… cri…" : q >= 0.9 ? P(["👏 A plateia veio abaixo!", "😂 Na lata!", "✨ Que improviso!"]) : q >= 0.6 ? "🙂 Segue a cena" : q >= 0.4 ? "😐 Morno…" : "😬 Climão…", q >= 0.9 ? "#ffd24a" : q >= 0.6 ? "#3ddc97" : "#ff9f43");
    g.ph = "reage";
    g.pt = 1.5;
  };
  // ---------- fim ----------
  const fim = () => {
    const med = g.Q.reduce((a, b) => a + b, 0) / Math.max(1, g.Q.length),
      p = Math.round(h7Cl(62 * med + 0.38 * g.en + 4 * sk, 0, 100)),
      dq = med >= 0.7 ? 12 : med < 0.4 ? -10 : 0;
    if (pid != null && S.rel && S.rel[pid] != null) S.rel[pid] = h7Cl(S.rel[pid] + dq, 0, 1000);
    const W = [...new Set(g.ok)].slice(0, 2).map((t) => [1, t]).concat([...new Set(g.err)].slice(0, 2).map((t) => [-1, t]));
    try {
      S.mx7 = { ep: S.ep, k: "impro", v: "relampago", p, notas: { improv: med * 100, plateia: g.en }, razoes: W };
    } catch (e) {}
    g.res = p;
    g.ph = "res";
    g.rt = 0;
    me.emo = pa.emo = null;
    me.sfr = p >= 70 ? 33 : 0;
    pa.sfr = p >= 70 ? 34 : 0;
    if (p >= 70 && typeof confetti == "function" && WD) confetti(WD, 50);
    say("host", p >= 75 ? "Que dupla! A plateia está de pé!" : p >= 50 ? "Uma cena honesta. Dava pra ousar mais." : "…a plateia tossiu. Fim da cena.", 1);
    el = h7Root(g, "res im24");
    el.innerHTML = `<div class=h7-ficha><small>🎭 Improviso · ${h7Esc(scn.t)} com ${h7Esc(pnm)}</small><h3>${p >= 75 ? "Gênio do improviso" : p >= 50 ? "Segurou a cena" : "Travou"}</h3>
<div class=h7-bars><div class=h7-bar><span>Respostas</span><i><u style="--w:${Math.round(med * 100)}%;--d:0s"></u></i></div><div class=h7-bar><span>Energia no fim</span><i><u style="--w:${Math.round(g.en)}%;--d:.08s"></u></i></div></div>
<ul class=h7-why>${W.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => (ev.stopPropagation(), sai());
  };
  const sai = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res, cb);
  };
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      F(X, 226, 62, 70, 22, "#a8801a");
      F(X, 228, 64, 66, 18, "#1a0626");
      ntext(X, "IMPROVISO", 261, 77, 5, "#ff9bf0", "#ff2bd6");
      // a luz do palco acompanha a energia da cena
      glow(X, 163, 120, 70, g.en < 25 ? "#4a6aff" : "#ffd890", 0.06 + 0.12 * (g.en / 100));
    },
    spots: () => [
      [me.x, me.y],
      [pa.x, pa.y, "#2fd4c4"],
    ],
    ents: [host, me, pa],
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (ev && ev.repeat && ok) return 1;
      if (g.ph == "abre" && ok) return (g.pt = 0), 1;
      if (g.ph == "res" && ok) return g.rt > 0.6 && sai(), 1;
      if (g.ph != "escolha") return 0;
      if (/^[1-3]$/.test(k)) return escolhe(+k - 1), 1;
      if (/^arrow|^[wasd]$/.test(k)) {
        g.sel = (g.sel + (k == "arrowleft" || k == "a" || k == "arrowup" || k == "w" ? 2 : 1) + 3) % 3;
        h7Sel(el, g.sel);
        typeof snd == "function" && snd("tick");
        return 1;
      }
      if (ok && g.sel >= 0) return escolhe(g.sel), 1;
      return 0;
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) {
        if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
        return;
      }
      if (H7.el) H7.el.classList.remove("blk");
      if (g.tt < 0) return;
      if (g.ph == "pre") return abre();
      if (H7.g !== g && g.ph != "end") return;
      if (g.ph == "escolha") {
        g.at += dt;
        if (g.at > 1.5) g.en = Math.max(0, g.en - DRENO * (1 - 0.25 * sk) * dt);
        energia();
        if (g.en <= 0 || g.at > 12) escolhe(null);
      } else if (g.ph == "abre" || g.ph == "reage") {
        g.pt -= dt;
        if (g.pt <= 0) prox();
      } else if (g.ph == "res") g.rt += dt;
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- registro ----------
GAMES.impro = (o, cb) => gImpro24(o, cb);
{
  if (typeof MG4S != "undefined" && MG4S.impro)
    Object.assign(MG4S.impro, {
      n: "Improviso Relâmpago",
      obj: "Responda rápido e mantenha a energia da cena lá em cima.",
      r: ["A energia da cena cai enquanto você pensa. Acertar e responder rápido reacende.", "Deixa da parceira, palavra da plateia, CONGELA! e fechamento: cada momento pede uma coisa.", "Aceite a ideia dela e some algo. Bloquear mata a cena."],
      k: [["mouse ou 1–3", "responder"], ["← → E", "escolher pelo teclado"]],
      go: "IMPROVISA!",
    });
  if (typeof G9T != "undefined") G9T.impro = ["Improviso relâmpago: deixa, plateia, congela e fechamento, com a energia da cena caindo.", ["aceitar a ideia", "rapidez", "fechamento"], "No CONGELA!, explique a pose dela com uma cena nova. No fim, voltar a algo do começo é ouro."];
  if (typeof SKMAP != "undefined") SKMAP.impro = ["atu", "a energia da cena cai mais devagar"];
  if (typeof MX7NM != "undefined") MX7NM.plateia = MX7NM.plateia || "plateia";
}
