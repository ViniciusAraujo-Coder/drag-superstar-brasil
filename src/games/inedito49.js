// =====================================================================================
// inedito49.js · 49.0 · DOIS MINIJOGOS INÉDITOS
// -------------------------------------------------------------------------------------
// 🛍️ BRECHÓ DE LUXO (brecho49) · leilão
//   A Tina é a leiloeira. O cliente pede um estilo (Glamour, Rock, Romântico ou Camp) e você tem
//   um orçamento em paetês. Os lotes passam um por um e duas colegas dão lance contra você.
//   E / clique = dar lance; o martelo conta "dou-lhe uma, dou-lhe duas… vendido!".
//   Nota = três peças do estilo pedido + paetês que sobraram; peça fora do estilo pesa contra.
//   Costura (cos) ajuda a adivinhar até onde as rivais vão.
// 🛼 ROLLER DISCO (roller49) · equilíbrio + ritmo
//   Você patina numa pista de disco. ← → mantêm o corpo no centro (a pista empurra para os lados);
//   E no tempo de cada marca do DJ. Passo dado fora de equilíbrio vale metade; cair custa caro.
//   Dança (dan) deixa o equilíbrio mais estável.
// Os dois são mini challenges: entram no rodízio (MG4MI) e viram a mini padrão de dois episódios.
// =====================================================================================
const BR49ST = {
  glam: { n: "Glamour", ic: "✨", p: [["👗", "Vestido de paetê dourado"], ["🧤", "Luvas de cetim"], ["💎", "Colar de strass"], ["👠", "Sandália espelhada"], ["🪶", "Estola de plumas"]] },
  rock: { n: "Rock", ic: "🎸", p: [["🧥", "Jaqueta de couro com tachas"], ["⛓️", "Corrente de prata"], ["🥾", "Coturno de plataforma"], ["🎸", "Bolsa de guitarra"], ["🕶️", "Óculos escuros de aro grosso"]] },
  roma: { n: "Romântico", ic: "🌹", p: [["🌹", "Corpete de rosas"], ["🎀", "Laço de veludo"], ["👒", "Chapéu de aba larga"], ["🩰", "Sapatilha de cetim"], ["💐", "Buquê de mão"]] },
  camp: { n: "Camp", ic: "🦩", p: [["🦩", "Bolsa de flamingo"], ["🍍", "Brinco de abacaxi"], ["🌈", "Peruca arco-íris"], ["🧁", "Saia de cupcake"], ["🪩", "Tiara de globo espelhado"]] },
};
const BR49CLI = ["uma cantora de cabaré", "a dona de uma boate", "uma noiva muito indecisa", "uma estrela de novela aposentada", "uma vocalista de banda", "uma influenciadora de festa"];

function gBrecho49(o, cb) {
  o = o || {};
  const AS = !!((S && S.as) || (typeof ASM != "undefined" && ASM)),
    sk = h7Sk("cos"),
    ks = Object.keys(BR49ST),
    alvo = o.st && BR49ST[o.st] ? o.st : P(ks),
    oth = h7Sh(S.qs.filter((i) => i != S.me)).slice(0, 2),
    me = qE(S.me, { x: 70, y: 130, dir: 2, fixed: 1, tag: 1 }),
    host = { id: "host", q: { o: typeof PRODQ != "undefined" ? PRODQ.o : JG[0].o }, x: 162, y: 112, dir: 0, fixed: 1, tag: 1, name: "Tina Claquete" },
    RV = oth.map((id, k) => ({ id, nm: h7First(id), e: qE(id, { x: 214 + k * 40, y: 130, dir: 1, fixed: 1, tag: 1 }), gosta: P(ks), got: [] })),
    BUD = AS ? 100 : 120,
    STEP = 5,
    g = { tt: -3, title: o.title || "Brechó de Luxo!", ph: "pre", k: -1, bud: BUD, got: [], L: [], cli: P(BR49CLI), log: [] };
  // 7 lotes: 4 do estilo pedido + 3 de outros (com uma peça do gosto de cada rival, para elas brigarem por elas)
  {
    const mine = h7Sh(BR49ST[alvo].p.slice()).slice(0, 4).map((p) => ({ ic: p[0], n: p[1], st: alvo })),
      out = [];
    for (let i = 0; i < 3; i++) {
      const s = P(ks.filter((x) => x != alvo)),
        p = P(BR49ST[s].p);
      if (!out.some((x) => x.n == p[1])) out.push({ ic: p[0], n: p[1], st: s });
    }
    g.L = h7Sh(mine.concat(out));
    // o primeiro lote nunca é do estilo pedido: dá tempo de entender o leilão
    const f = g.L.findIndex((x) => x.st != alvo);
    if (f > 0) [g.L[0], g.L[f]] = [g.L[f], g.L[0]];
  }
  let el = null;
  const me1 = () => g.got.filter((x) => x.st == alvo).length;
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
  const topo = () => `<div class=br49-top><span>🛍️ Pedido: <b>${BR49ST[alvo].ic} ${h7Esc(BR49ST[alvo].n)}</b> para ${h7Esc(g.cli)}</span><span class=br49-bud>💰 <b>${g.bud}</b> paetês</span></div>
<div class=br49-got>${[0, 1, 2].map((i) => { const x = g.got.filter((y) => y.st == alvo)[i]; return `<i class="${x ? "y" : ""}">${x ? x.ic : "?"}</i>`; }).join("")}${g.got.filter((y) => y.st != alvo).map((x) => `<i class=n title="fora do estilo">${x.ic}</i>`).join("")}</div>`;
  // ---------- abertura ----------
  const abre = () => {
    g.ph = "abre";
    g.pt = 3;
    say("host", "Bem-vindas ao leilão!", 1);
    el = h7Root(g, "live br49");
    el.innerHTML = `<div class=h7-live>${topo()}<div class=h7-say><p class=hk><b>🔨</b>Sete lotes vão a leilão. Arremate <b>três peças ${h7Esc(BR49ST[alvo].n)}</b> e guarde paetês: o que sobrar também conta.</p><p class=br49-d>E ou clique para dar lance (+${STEP}). Quem der o último lance antes do “vendido!” leva.</p></div><div class=h7-fb></div></div>`;
    el.onclick = () => g.ph == "abre" && (g.pt = 0);
  };
  const prox = () => {
    me.emo = null;
    me.pose = 0;
    RV.forEach((r) => (r.e.emo = null));
    g.k++;
    if (g.k >= g.L.length || me1() >= 3 || g.bud < STEP * 2) return fim();
    const x = g.L[g.k];
    g.lote = x;
    g.preco = 10;
    g.lider = null;
    g.t = 0;
    g.pass = 0;
    g.marca = 0;
    // até onde cada rival vai: mais se a peça for do gosto dela
    RV.forEach((r) => {
      r.max = Math.round((8 + Math.random() * 26 + (r.gosta == x.st ? 14 : 0)) / STEP) * STEP;
      r.cd = 0.5 + Math.random() * 0.9;
    });
    // a dica: costura boa = estimativa mais certa
    const mx = Math.max(...RV.map((r) => r.max)),
      err = Math.round((12 - 9 * h7Cl(sk, 0, 1)) * (Math.random() * 2 - 1));
    g.est = Math.max(10, Math.round((mx + err) / STEP) * STEP);
    g.ph = "leilao";
    typeof snd == "function" && snd("tick");
    say("host", `Lote ${g.k + 1}! ${x.n}!`, 1);
    el = h7Root(g, "live br49");
    const meu = x.st == alvo;
    el.innerHTML = `<div class=h7-live>${topo()}<div class="br49-lote ${meu ? "alvo" : ""}"><b class=br49-ic>${x.ic}</b><div><small>Lote ${g.k + 1} de ${g.L.length} · ${BR49ST[x.st].ic} ${h7Esc(BR49ST[x.st].n)}${meu ? " · <em>é do pedido!</em>" : ""}</small><h3>${h7Esc(x.n)}</h3><p class=br49-d>🧵 Seu olho de costureira: as rivais devem ir até uns <b>${g.est}</b>.</p></div><div class=br49-pr><small>lance atual</small><b class=br49-v>${g.preco}</b><span class=br49-ld>sem lance</span></div></div>
<div class=br49-mt><i></i><span class=br49-cnt>Aguardando lances…</span></div>
<div class=br49-bt><button type=button class="btn br49-lance">🙋 Dar lance <small>E</small></button><button type=button class="btn ghost br49-passa">🙅 Deixar passar <small>P</small></button></div><div class=h7-fb></div></div>`;
    el.querySelector(".br49-lance").onclick = (ev) => (ev.stopPropagation(), lance());
    el.querySelector(".br49-passa").onclick = (ev) => (ev.stopPropagation(), passa());
    pinta();
  };
  const pinta = () => {
    if (!el || g.ph != "leilao") return;
    const v = el.querySelector(".br49-v"),
      ld = el.querySelector(".br49-ld"),
      mt = el.querySelector(".br49-mt i"),
      ct = el.querySelector(".br49-cnt"),
      bt = el.querySelector(".br49-lance");
    if (v) v.textContent = g.preco;
    if (ld) (ld.textContent = g.lider == null ? "sem lance" : g.lider == "me" ? "✋ é seu!" : "✋ " + RV[g.lider].nm), ld.classList.toggle("eu", g.lider == "me");
    if (mt) mt.style.width = Math.round(h7Cl(g.t / 3.9, 0, 1) * 100) + "%";
    if (ct) ct.textContent = g.lider == null ? (g.t > 2.6 ? "Ninguém? Última chance…" : "Aguardando lances…") : g.t > 2.6 ? "🔨 Dou-lhe duas…" : g.t > 1.4 ? "🔨 Dou-lhe uma…" : "Lance na mesa!";
    if (bt) bt.disabled = g.lider == "me" || g.bud < prox1();
    const pb = el.querySelector(".br49-passa");
    if (pb) pb.disabled = g.lider == "me" || !!g.pass;
  };
  const prox1 = () => (g.lider == null ? g.preco : g.preco + STEP);
  const lance = () => {
    if (g.ph != "leilao" || g.lider == "me") return;
    const v = prox1();
    if (v > g.bud) return fbk("💸 Faltam paetês!", "#ff5a6b");
    g.preco = v;
    g.lider = "me";
    g.t = 0;
    g.pass = 0;
    me.pose = 3;
    say(S.me, v + "!", 1);
    typeof snd == "function" && snd("hit");
    RV.forEach((r) => (r.cd = 0.45 + Math.random() * 1.6));
    pinta();
  };
  const passa = () => {
    if (g.ph != "leilao" || g.lider == "me") return;
    g.pass = 1;
    me.emo = () => "🙅";
    fbk("Deixou passar…", "#c9b0e0");
  };
  const vende = () => {
    const x = g.lote;
    let msg, cor;
    if (g.lider == "me") {
      g.bud -= g.preco;
      g.got.push(x);
      const ok = x.st == alvo;
      g.log.push([ok ? 1 : -1, ok ? `arrematou ${x.n.toLowerCase()} por ${g.preco}` : `comprou ${x.n.toLowerCase()}, fora do pedido`]);
      msg = ok ? `🔨 Vendido para você! ${x.ic}` : `🔨 É seu… mas não é ${BR49ST[alvo].n}.`;
      cor = ok ? "#3ddc97" : "#ff9f43";
      me.emo = () => (ok ? "🤩" : "😬");
      if (ok && typeof confetti == "function" && WD) confetti(WD, 14, me.x, me.y - 30, 40);
      typeof snd == "function" && snd(ok ? "win" : "miss");
    } else if (g.lider != null) {
      const r = RV[g.lider];
      r.got.push(x);
      r.e.emo = () => "😎";
      if (x.st == alvo) g.perdeu = (g.perdeu || 0) + 1;
      msg = `🔨 Vendido para ${r.nm} por ${g.preco}.`;
      cor = x.st == alvo ? "#ff9f43" : "#c9b0e0";
      me.emo = () => (x.st == alvo ? "😤" : "🙂");
    } else {
      msg = "🔨 Ninguém quis. Volta para a arara!";
      cor = "#c9b0e0";
    }
    say("host", "Vendido!", 1);
    typeof fxShake == "function" && fxShake(1, 0.15);
    g.ph = "vendeu";
    g.pt = 1.6;
    const b = el && el.querySelector(".br49-bt");
    if (b) b.querySelectorAll("button").forEach((x) => (x.disabled = true));
    const c = el && el.querySelector(".br49-cnt");
    if (c) c.textContent = "🔨 VENDIDO!";
    fbk(msg, cor);
  };
  // ---------- fim ----------
  const fim = () => {
    const m = me1(),
      off = g.got.length - m,
      coer = Math.min(m, 3) / 3,
      sob = g.bud / BUD,
      p = Math.round(h7Cl(52 * coer + 30 * coer * Math.min(1, g.bud / (BUD * 0.42)) + (m >= 3 ? 10 : 0) - 9 * off + 4 * sk, 0, 100));
    if (m < 3) g.log.push([-1, m ? `faltou${3 - m > 1 ? "ram" : ""} ${3 - m} peça${3 - m > 1 ? "s" : ""} do pedido` : "não arrematou nenhuma peça do pedido"]);
    if (m >= 3 && sob >= 0.4) g.log.push([1, "fechou o look e ainda sobrou dinheiro"]);
    if (m >= 3 && sob < 0.15) g.log.push([-1, "gastou quase tudo"]);
    const W = g.log.filter((x) => x[0] > 0).slice(0, 2).concat(g.log.filter((x) => x[0] < 0).slice(0, 2));
    try {
      S.mx7 = { ep: S.ep, k: "brecho49", v: alvo, p, notas: { coer: coer * 100, orcamento: sob * 100 }, razoes: W };
    } catch (e) {}
    g.res = p;
    g.ph = "res";
    g.rt = 0;
    me.emo = null;
    me.sfr = p >= 70 ? 33 : 0;
    if (p >= 70 && typeof confetti == "function" && WD) confetti(WD, 50);
    say("host", p >= 75 ? "Olho de garimpeira! O cliente vai amar." : p >= 50 ? "Montou o look, mas o bolso sentiu." : "Isso não é um look, é uma liquidação.", 1);
    el = h7Root(g, "res br49");
    el.innerHTML = `<div class=h7-ficha><small>🛍️ Brechó de Luxo · ${BR49ST[alvo].ic} ${h7Esc(BR49ST[alvo].n)} para ${h7Esc(g.cli)}</small><h3>${p >= 75 ? "Garimpo de ouro" : p >= 50 ? "Look montado" : "Sacola furada"}</h3>
<div class=br49-got>${g.got.map((x) => `<i class="${x.st == alvo ? "y" : "n"}">${x.ic}</i>`).join("") || "<em>sacola vazia</em>"}</div>
<div class=h7-bars><div class=h7-bar><span>Peças do pedido</span><i><u style="--w:${Math.round(coer * 100)}%;--d:0s"></u></i></div><div class=h7-bar><span>Paetês que sobraram</span><i><u style="--w:${Math.round(sob * 100)}%;--d:.08s"></u></i></div></div>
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
      F(X, 140, 96, 44, 4, "#a8801a");
      F(X, 144, 100, 36, 18, "#3a1a0e");
      F(X, 146, 102, 32, 2, "#6a3a1e");
      F(X, 226, 36, 70, 20, "#a8801a");
      F(X, 228, 38, 66, 16, "#1a0626");
      ntext(X, "BRECHÓ", 261, 50, 5, "#ffd24a", "#ff8a1a");
      if (g.ph == "leilao" && g.lider != null) glow(X, g.lider == "me" ? me.x : RV[g.lider].e.x, 110, 26, "#ffd890", 0.16);
    },
    spots: () => [[me.x, me.y], [host.x, host.y, "#ffd24a"]],
    ents: [host, me].concat(RV.map((r) => r.e)),
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (ev && ev.repeat && ok) return 1;
      if (g.ph == "abre" && ok) return (g.pt = 0), 1;
      if (g.ph == "res" && ok) return g.rt > 0.6 && sai(), 1;
      if (g.ph != "leilao") return 0;
      if (ok || k == "1") return lance(), 1;
      if (k == "p" || k == "2") return passa(), 1;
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
      if (g.ph == "leilao") {
        g.t += dt * (g.pass ? 3 : 1);
        // as rivais: cobrem o lance enquanto a peça vale para elas; às vezes esperam o "dou-lhe duas"
        RV.forEach((r, i) => {
          if (g.lider === i) return;
          const v = prox1();
          r.e.emo = v > r.max ? () => "🤷" : v >= r.max - STEP ? () => "😰" : null;
          if (v > r.max) return;
          r.cd -= dt * (g.pass ? 3 : 1);
          if (r.cd > 0) return;
          g.preco = v;
          g.lider = i;
          g.t = 0;
          r.e.pose = 3;
          say(r.id, v + "!", 1);
          typeof snd == "function" && snd("tick");
          RV.forEach((q) => (q.cd = 0.5 + Math.random() * (q === r ? 1 : 2.2)));
        });
        if (g.t >= 3.9) vende();
        pinta();
      } else if (g.ph == "abre" || g.ph == "vendeu") {
        g.pt -= dt;
        if (g.pt <= 0) prox();
      } else if (g.ph == "res") g.rt += dt;
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// =====================================================================================
// 🛼 ROLLER DISCO
// =====================================================================================
function gRoller49(o, cb) {
  o = o || {};
  const AS = !!((S && S.as) || (typeof ASM != "undefined" && ASM)),
    sk = h7Sk("dan"),
    T = o.t || (AS ? 30 : 34),
    GAP = AS ? 1.25 : 1.45,
    me = qE(S.me, { x: 160, y: 132, dir: 2, fixed: 1, tag: 1 }),
    host = { id: "host", q: { o: typeof PRODQ != "undefined" ? PRODQ.o : JG[0].o }, x: 30, y: 116, dir: 2, fixed: 1, tag: 1, name: "Tina Claquete" },
    g = { tt: -3, title: o.title || "Roller Disco!", ph: "pre", t: 0, b: 0, v: 0, w: 0, ph0: Math.random() * 6, M: [], hits: [], quedas: 0, bom: 0, tot: 0, stun: 0, combo: 0, best: 0 };
  // marcas do DJ: regulares, com algumas "duplas" (duas marcas coladas) e giros (★)
  for (let t = 2.4; t < T - 1.5; t += GAP * (0.85 + Math.random() * 0.4)) {
    g.M.push({ t, gi: Math.random() < 0.22 });
    if (Math.random() < 0.18 && t > 6) g.M.push({ t: (t += GAP * 0.5) });
  }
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
  const ZONA = 0.42,
    L0 = 10,
    PX = 26; // % da pista por segundo
  const abre = () => {
    g.ph = "abre";
    g.pt = 3;
    say("host", "Patins nos pés! Solta o som!", 1);
    el = h7Root(g, "live rl49");
    el.innerHTML = `<div class=h7-live><div class=h7-say><p class=hk><b>🛼</b>A pista empurra você para os lados. Use <b>← →</b> para manter o corpo no centro e aperte <b>E</b> quando cada marca do DJ chegar na linha.</p><p class=rl49-d>Passo dado fora de equilíbrio vale metade. Cair custa caro. ★ é giro: vale mais.</p></div><div class=h7-fb></div></div>`;
    el.onclick = () => g.ph == "abre" && (g.pt = 0);
  };
  const pista = () => {
    g.ph = "roda";
    el = h7Root(g, "live rl49");
    el.innerHTML = `<div class=h7-live><div class=rl49-top><span>🪩 Roller Disco</span><span class=rl49-cb></span><span class=rl49-tm></span></div>
<div class=rl49-lane><b class=rl49-ln></b>${g.M.map((m, i) => `<i class="rl49-m${m.gi ? " gi" : ""}" data-i=${i}>${m.gi ? "★" : "♪"}</i>`).join("")}</div>
<div class=rl49-bal><b class=rl49-z style="left:${50 - ZONA * 50}%;width:${ZONA * 100}%"></b><i class=rl49-n></i><span>⬅ equilíbrio ➡</span></div><div class=h7-fb></div></div>`;
    g.ms = [...el.querySelectorAll(".rl49-m")];
  };
  const pinta = () => {
    if (!el || g.ph != "roda") return;
    g.ms.forEach((d, i) => {
      const m = g.M[i],
        x = L0 + (m.t - g.t) * PX;
      if (x > 104 || x < -6) return void (d.style.display = "none");
      d.style.display = "";
      d.style.left = x + "%";
      d.className = "rl49-m" + (m.gi ? " gi" : "") + (m.q != null ? (m.q > 0.55 ? " ok" : m.q > 0 ? " mei" : " err") : "");
    });
    const n = el.querySelector(".rl49-n");
    if (n) (n.style.left = 50 + h7Cl(g.b, -1, 1) * 50 + "%"), n.classList.toggle("fora", Math.abs(g.b) > ZONA), n.classList.toggle("cai", g.stun > 0);
    const tm = el.querySelector(".rl49-tm");
    if (tm) tm.textContent = "⏱ " + Math.max(0, Math.ceil(T - g.t));
    const cb = el.querySelector(".rl49-cb");
    if (cb) cb.textContent = g.combo >= 3 ? `🔥 combo ×${g.combo}` : g.quedas ? `💫 ${g.quedas} queda${g.quedas > 1 ? "s" : ""}` : "";
  };
  const pisa = () => {
    if (g.ph != "roda" || g.stun > 0) return;
    let best = -1,
      bd = 9;
    g.M.forEach((m, i) => {
      const d = Math.abs(m.t - g.t);
      if (m.q == null && d < bd) (bd = d), (best = i);
    });
    if (best < 0 || bd > 0.32) {
      g.combo = 0;
      me.emo = () => "😵";
      typeof snd == "function" && snd("miss");
      g.b += (Math.random() < 0.5 ? -1 : 1) * 0.12; // pisar no vazio desequilibra
      return fbk("Fora do tempo!", "#ff9f43");
    }
    const m = g.M[best],
      eq = Math.abs(g.b) <= ZONA,
      t0 = bd < 0.11 ? 1 : bd < 0.22 ? 0.7 : 0.4;
    m.q = t0 * (eq ? 1 : 0.5) * (m.gi ? 1.15 : 1);
    g.combo = m.q > 0.55 ? g.combo + 1 : 0;
    g.best = Math.max(g.best, g.combo);
    me.pose = m.q > 0.55 ? 3 : 4;
    me.sfr = m.gi && eq ? 34 : 0;
    me.emo = () => (m.q > 0.9 ? "🤩" : m.q > 0.55 ? "😄" : "😬");
    if (m.gi && eq) g.b *= 0.5; // um giro limpo recentra
    typeof snd == "function" && snd(m.q > 0.55 ? "hit" : "tick");
    fbk(!eq ? "Passo torto! (fora de equilíbrio)" : m.q > 0.9 ? (m.gi ? "★ Giro perfeito!" : "✨ Perfeito!") : t0 >= 0.7 ? "🙂 Boa!" : "😐 Atrasou…", !eq ? "#ff9f43" : m.q > 0.9 ? "#ffd24a" : "#3ddc97");
  };
  const fim = () => {
    const n = g.M.length,
      tq = g.M.reduce((a, m) => a + Math.min(1, m.q || 0), 0) / Math.max(1, n),
      bal = g.bom / Math.max(1, g.tot),
      p = Math.round(h7Cl(58 * tq + 36 * bal - 7 * g.quedas + Math.min(6, g.best * 0.6) + 4 * sk, 0, 100)),
      W = [];
    if (tq >= 0.7) W.push([1, "pisou nas marcas do DJ"]);
    if (bal >= 0.75) W.push([1, "patinou no centro, firme"]);
    if (g.best >= 6) W.push([1, `emendou ${g.best} passos seguidos`]);
    if (g.quedas) W.push([-1, `caiu ${g.quedas > 1 ? g.quedas + " vezes" : "uma vez"}`]);
    if (tq < 0.45) W.push([-1, "perdeu o tempo da música"]);
    if (bal < 0.5) W.push([-1, "patinou desequilibrada"]);
    try {
      S.mx7 = { ep: S.ep, k: "roller49", v: "disco", p, notas: { timing: tq * 100, equilibrio: bal * 100 }, razoes: W.slice(0, 4) };
    } catch (e) {}
    g.res = p;
    g.ph = "res";
    g.rt = 0;
    me.emo = null;
    me.x = 160;
    me.sfr = p >= 70 ? 33 : 0;
    if (p >= 70 && typeof confetti == "function" && WD) confetti(WD, 50);
    say("host", p >= 75 ? "Rainha da pista! A bola espelhada é sua." : p >= 50 ? "Rodou bonito, mas balançou." : "…alguém chama o socorro da pista?", 1);
    el = h7Root(g, "res rl49");
    el.innerHTML = `<div class=h7-ficha><small>🛼 Roller Disco</small><h3>${p >= 75 ? "Rainha da pista" : p >= 50 ? "Rodou bonito" : "Beijou o chão"}</h3>
<div class=h7-bars><div class=h7-bar><span>Passos no tempo</span><i><u style="--w:${Math.round(tq * 100)}%;--d:0s"></u></i></div><div class=h7-bar><span>Equilíbrio</span><i><u style="--w:${Math.round(bal * 100)}%;--d:.08s"></u></i></div></div>
<ul class=h7-why>${W.slice(0, 4).map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => (ev.stopPropagation(), sai());
  };
  const sai = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res, cb);
  };
  const DISCO = ["#ff2bd6", "#2fd4c4", "#ffd24a", "#9a5aff"];
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      // bola espelhada e luzes que giram
      const c = DISCO[Math.floor(t * 2) % 4];
      F(X, 261, 34, 1, 10, "#888");
      F(X, 257, 44, 9, 9, "#d8d8e8");
      F(X, 258, 45 + (Math.floor(t * 4) % 2) * 3, 2, 2, "#ffffff");
      F(X, 262, 48 - (Math.floor(t * 4) % 2) * 3, 2, 2, "#ffffff");
      glow(X, 160 + Math.sin(t * 1.3) * 90, 128, 40, c, 0.1);
      glow(X, 160 - Math.sin(t * 1.1) * 90, 128, 36, DISCO[(Math.floor(t * 2) + 2) % 4], 0.08);
      F(X, 226, 62, 70, 22, "#a8801a");
      F(X, 228, 64, 66, 18, "#1a0626");
      ntext(X, "DISCO", 261, 77, 5, "#9bf0ff", "#2b9bff");
    },
    spots: () => [[me.x, me.y, "#ff9bf0"]],
    ents: [host, me],
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (ev && ev.repeat && ok) return 1;
      if (g.ph == "abre" && ok) return (g.pt = 0), 1;
      if (g.ph == "res" && ok) return g.rt > 0.6 && sai(), 1;
      if (g.ph != "roda") return 0;
      if (ok) return pisa(), 1;
      if (/^arrow|^[ad]$/.test(k)) return 1;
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
      if (g.ph == "abre") {
        g.pt -= dt;
        if (g.pt <= 0) pista();
        return;
      }
      if (g.ph == "res") return void (g.rt += dt);
      if (g.ph != "roda") return;
      g.t += dt;
      // equilíbrio: a pista empurra (onda + vento aleatório) e o corpo tende a cair para o lado em que já pende
      const K = typeof KEY != "undefined" ? KEY : {},
        inp = g.stun > 0 ? 0 : (K["arrowright"] || K["d"] ? 1 : 0) - (K["arrowleft"] || K["a"] ? 1 : 0);
      g.w = h7Cl(g.w + (Math.random() - 0.5) * dt * 4, -1, 1);
      const f = (Math.sin(g.t * 0.85 + g.ph0) * 0.55 + g.w * 0.5) * (1 - 0.3 * h7Cl(sk, 0, 1)) * (AS ? 1.15 : 1);
      g.v += (f + g.b * 0.8 + inp * 2.4) * dt;
      g.v -= g.v * 2.2 * dt;
      g.b += g.v * dt;
      if (g.stun > 0) {
        g.stun -= dt;
        g.b *= 0.9;
        g.v = 0;
        if (g.stun <= 0) (me.emo = null), (me.sfr = 0);
      } else if (Math.abs(g.b) >= 1) {
        g.quedas++;
        g.stun = 1.3;
        g.combo = 0;
        me.emo = () => "💫";
        me.pose = 4;
        typeof fxShake == "function" && fxShake(3, 0.3);
        typeof snd == "function" && snd("miss");
        say("host", P(["Ui! Levanta, levanta!", "Caiu, mas caiu com classe!", "Alguém segura essa menina!"]), 1);
        fbk("💫 Caiu!", "#ff5a6b");
      }
      g.tot += dt;
      if (Math.abs(g.b) <= ZONA && g.stun <= 0) g.bom += dt;
      // marcas que passaram sem passo
      g.M.forEach((m) => {
        if (m.q == null && g.t - m.t > 0.32) (m.q = 0), (g.combo = 0);
      });
      // a queen patina de um lado para o outro e se inclina com o equilíbrio
      const nx = 160 + Math.sin(g.t * 0.9) * 80;
      me.dir = nx > me.x ? 2 : 1;
      me.x = nx;
      me.y = 132 + Math.round(Math.abs(g.b) * 2);
      pinta();
      if (g.t >= T) fim();
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- registro ----------
GAMES.brecho49 = (o, cb) => gBrecho49(o, cb);
GAMES.roller49 = (o, cb) => gRoller49(o, cb);
try {
  const MI = {
    brecho49: { n: "Brechó de Luxo", d: "Arrematem no leilão as peças que combinam com o pedido, sem torrar todos os paetês.", o: ["cos", "pas", "hum"] },
    roller49: { n: "Roller Disco", d: "Patinem no ritmo do DJ sem perder o equilíbrio.", o: ["dan", "pas", "lip"] },
  };
  if (typeof MG4S != "undefined") {
    MG4S.brecho49 = { ic: "🛍️", n: "Brechó de Luxo", cat: "decisao", obj: "Arremate três peças do estilo pedido e guarde paetês.", r: ["Cada lote vai a leilão contra duas colegas.", "Dê o último lance antes do “vendido!”.", "Peça fora do estilo pesa contra. Paetê que sobra conta a favor."], k: [["E / clique", "dar lance"], ["P", "deixar passar"]], go: "DOU-LHE UMA!", rk: ["Garimpo de ouro", "Look montado", "Sacola furada"] };
    MG4S.roller49 = { ic: "🛼", n: "Roller Disco", cat: "habilidade", obj: "Fique no centro e pise nas marcas do DJ.", r: ["A pista empurra você para os lados: ← → corrigem.", "Aperte E quando a marca chegar na linha.", "Passo fora de equilíbrio vale metade. ★ é giro e recentra."], k: [["← →", "equilíbrio"], ["E", "passo no tempo"]], go: "SOLTA O SOM!", rk: ["Rainha da pista", "Rodou bonito", "Beijou o chão"] };
  }
  if (typeof MG4MI != "undefined") {
    MG4MI.brecho49 = [["brecho49", {}], MI.brecho49];
    MG4MI.roller49 = [["roller49", {}], MI.roller49];
  }
  if (typeof SYFAM != "undefined") Object.assign(SYFAM, { brecho49: "moda", roller49: "mov" });
  if (typeof SYCAT != "undefined") {
    SYCAT.m.push({ k: ["brecho49", {}], mi: MI.brecho49 });
    SYCAT.m.push({ k: ["roller49", {}], mi: MI.roller49 });
  }
  if (typeof SKMAP != "undefined") {
    SKMAP.brecho49 = ["cos", "você calcula melhor até onde as rivais vão"];
    SKMAP.roller49 = ["dan", "a pista empurra menos"];
  }
  if (typeof MX7NM != "undefined") Object.assign(MX7NM, { orcamento: "orçamento", equilibrio: "equilíbrio" });
  const TX = {
    brecho49: ["Brechó de Luxo: leilão de peças contra duas colegas, com orçamento curto.", ["peças do pedido", "orçamento"], "Não brigue por toda peça: deixe a rival levar a cara e espere a próxima do seu estilo."],
    roller49: ["Roller Disco: equilíbrio com ← → e passos no tempo com E.", ["passos no tempo", "equilíbrio"], "Toques curtos nas setas seguram melhor do que apertar sem parar. O giro ★ recentra o corpo."],
  };
  if (typeof G9T != "undefined") Object.assign(G9T, TX);
  if (typeof GH == "function") {
    const gh0 = GH;
    GH = function (k) {
      return TX[k] ? TX[k][0] : gh0.apply(this, arguments);
    };
  }
  if (typeof TUT25 != "undefined") {
    TUT25.brecho49 = [
      { ic: "🛍️", t: "O pedido", d: ["O cliente quer <b>um estilo</b>: arremate três peças dele.", "Peça de outro estilo pesa contra."] },
      { ic: "🔨", t: "O leilão", d: ["Aperte <b>E</b> para cobrir o lance.", "Quem der o último lance antes do <b>vendido!</b> leva.", "Os paetês que sobrarem também contam."] },
    ];
    TUT25.roller49 = [
      { ic: "🛼", t: "No centro", d: ["A pista empurra você para os lados.", "Use <b>← →</b> para manter a agulha na faixa verde."] },
      { ic: "🪩", t: "No tempo", d: ["Aperte <b>E</b> quando a marca do DJ chegar na linha.", "Passo fora de equilíbrio vale metade. ★ é giro."] },
    ];
  }
  if (typeof T25NM != "undefined") Object.assign(T25NM.Minis, { brecho49: ["🛍️", "Brechó de Luxo"], roller49: ["🛼", "Roller Disco"] });
  // viram a mini padrão de dois episódios (o rodízio da temporada ainda pode trocar)
  if (typeof EPOOL != "undefined") {
    const usa = (t, k) => {
      const e = EPOOL.find((x) => x.t == t);
      if (!e) return;
      e.mk = [k, {}];
      e.mi = MI[k];
      e._sy0 = Object.assign({}, e._sy0 || {}, { mk: e.mk, mi: e.mi });
      if (!("xk" in e._sy0)) e._sy0.xk = e.xk;
    };
    usa("Design Challenge", "brecho49");
    usa("Girl Group", "roller49");
  }
} catch (e) {
  console.error("[inedito49] registro", e);
}
