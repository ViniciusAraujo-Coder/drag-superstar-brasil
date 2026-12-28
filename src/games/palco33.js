// =====================================================================================
// palco33.js · 33.0 · PROVAS COM CARA PRÓPRIA
// -------------------------------------------------------------------------------------
// Antes: Veneno na Língua, Comercial de TV e Lance sua Marca abriam a MESMA
// Sala de Roteiro. Agora cada uma tem cenário, regra e ritmo próprios, e entra uma prova nova:
//   veneno7           A Biblioteca: escolher quem ler, achar a leitura que é dela, segurar os óculos
//   comercial7        Publi ao Vivo: produto no enquadramento + comentários chegando ao mesmo tempo
//   marca7            Linha de Produto: montar a embalagem (estilo principal + um toque) e ver a vitrine
//   fantoche33        Teatro de Fantoches: qual frase é dela? E a boca do boneco no tempo
// Roast e Cozinha da Diva: humor35.js. Só Filme de Terror continua na Sala de Roteiro (humor7.js/roteiro26.js).
// Tela: o cenário fica livre; embaixo, uma faixa só, com UMA ordem e no máximo três respostas.
// Regra de arte: tudo em 1:1 no mundo 320×192, sem emoji voando nem confete.
// =====================================================================================

// ---------- o motor comum ----------
const P33TC = { arrowleft: "←", arrowright: "→", arrowup: "↑", arrowdown: "↓", e: "E" };
const p33Tecla = (k) => ({ a: "arrowleft", d: "arrowright", w: "arrowup", s: "arrowdown", " ": "e", enter: "e" }[k] || k);
const p33Q = (g, q, bom, ruim) => (g.Q.push(q), q >= 0.7 ? bom && g.ok.push(bom) : q < 0.5 && ruim && g.err.push(ruim));
const p33Rosto = (i) => {
  try {
    return `<img class="p33-r" src="${ret33(i, 0).toDataURL()}" alt="">`;
  } catch (e) {
    return "";
  }
};
const p33Outras = (n) => h7Sh(S.qs.filter((i) => i != S.me)).slice(0, n);

// D: {k,v,ti,sub,cor,bg,fx,ents,deco,top,abre(g),passo(g,dt),tecla(g,k),notas}
function p33(o, cb, D) {
  const g = { tt: -3, title: D.ti, ph: "pre", Q: [], ok: [], err: [], sel: -1, seg: 0, mini: !o.maxi, sk: h7Sk(D.sk || "hum"), nv: typeof nerv35 == "function" ? nerv35(D.sk || "hum") : 0, D };
  let el = null;
  const faixa = (cls, corpo) => {
    el = h7Root(g, "live p33 " + (cls || ""));
    el.style.setProperty("--k33", D.cor);
    el.innerHTML = `<div class=h7-live><div class=p33-h><b>${h7Esc(D.sub)}</b>${g.passos ? `<span class=p33-ps>${Array.from({ length: g.passos }, (_, i) => `<i class="${i < g.n ? "f" : i == g.n ? "a" : ""}"></i>`).join("")}</span>` : ""}<div class=p33-tp><i></i></div></div>${corpo}</div>`;
    return el;
  };
  const tempo = (v) => {
    const b = el && el.querySelector(".p33-tp");
    if (b) (b.style.visibility = v == null ? "hidden" : ""), v != null && ((b.firstChild.style.width = h7Cl(v, 0, 1) * 100 + "%"), b.classList.toggle("fim", v < 0.3));
  };
  // uma fala que passa sozinha (E adianta)
  g.diz = (html, s, fim) => {
    const u = g.ult;
    g.ult = null;
    faixa("", `<div class=h7-say>${u ? `<strong class="p33-re ${u[1] ? "y" : "n"}">${u[0]}</strong>` : ""}<p>${html}</p></div>`);
    tempo(null);
    g.ph = "diz";
    g.pt = s;
    g.fim = fim;
    el.onclick = () => g.ph == "diz" && g.dt > 0.25 && (g.pt = 0);
    g.dt = 0;
  };
  // pergunta com 2–3 respostas: ops = [html, ...]; fim(i | null)
  g.pede = (html, ops, s, fim, cls) => {
    faixa(cls, `<div class=h7-say><p>${html}</p></div><div class="h7-hk p33-op n${ops.length}">${ops.map((x, i) => `<button type=button class=h7-c data-i=${i}><b class=h7-ic>${i + 1}</b><span class=h7-cn>${x}</span></button>`).join("")}</div>`);
    el.onclick = null;
    el.querySelectorAll(".h7-c").forEach((b) => {
      b.onclick = (ev) => (ev.stopPropagation(), g.escolhe(+b.dataset.i));
      b.onmouseenter = () => g.ph == "pede" && ((g.sel = +b.dataset.i), h7Sel(el, g.sel), g.mira && g.mira(g.sel));
    });
    g.ph = "pede";
    g.nops = ops.length;
    g.sel = -1;
    g.tot = g.pt = s * (S.as ? 0.85 : 1) * (1 + 0.15 * g.sk);
    g.fim = fim;
    g.at = 0;
  };
  g.escolhe = (i) => {
    if (g.ph != "pede") return;
    g.ph = "x";
    el.querySelectorAll(".h7-c").forEach((b) => ((b.disabled = true), b.classList.toggle("on", +b.dataset.i === i)));
    typeof snd == "function" && snd("tick");
    g.fim(i);
  };
  // segurar E e soltar no dourado: fim(q)
  g.segura = (html, fim) => {
    if (g.talvez(() => g.segura(html, fim), () => fim(0.15))) return;
    faixa("", `<div class=h7-say><p>${html}</p></div><div class=p33-sg><kbd>E</kbd><div class=p33-br><s></s><i></i></div></div>`);
    tempo(null);
    g.zw = 0.14 * (1 + 0.5 * g.sk) * (S.as ? 0.8 : 1);
    g.zc = R(0.58, 0.84);
    const z = el.querySelector(".p33-br s");
    z.style.left = (g.zc - g.zw / 2) * 100 + "%";
    z.style.width = g.zw * 100 + "%";
    g.ph = "segura";
    g.v = 0;
    g.press = 0;
    g.at = 0;
    g.fim = fim;
    el.onclick = null;
    el.onpointerdown = (ev) => g.ph == "segura" && (ev.preventDefault(), (g.press = 1));
    el.onpointerup = () => g.solta();
  };
  g.solta = () => {
    if (g.ph != "segura" || !g.press) return;
    if (g.v < 0.08) return (g.press = 0), void (g.v = 0);
    g.ph = "x";
    g.press = 0;
    const d = Math.abs(g.v - g.zc) / (g.zw / 2);
    g.fim(d <= 1 ? 1 : d <= 2 ? 0.6 : 0.2);
  };
  // batidas: n marcas, um cursor; E em cima de cada uma
  g.batida = (html, n, fim) => {
    g.bt = Array.from({ length: n }, (_, i) => ({ t: 0.9 + i * 0.62 + (i % 3 == 2 ? 0.22 : 0), s: 0 }));
    g.bT = g.bt[n - 1].t + 0.6;
    faixa("", `<div class=h7-say><p>${html}</p></div><div class=p33-sg><kbd>E</kbd><div class="p33-br bt">${g.bt.map((b) => `<u style="left:${(b.t / g.bT) * 100}%"></u>`).join("")}<i></i></div></div>`);
    tempo(null);
    g.ph = "batida";
    g.v = 0;
    g.fim = fim;
    el.onclick = null;
    el.onpointerdown = (ev) => (ev.preventDefault(), g.bate());
    el.onpointerup = null;
  };
  g.bate = () => {
    if (g.ph != "batida") return;
    g.boca = 0.2;
    const j = 0.15 * (1 + 0.4 * g.sk),
      k = g.bt.findIndex((b) => !b.s && Math.abs(b.t - g.v) < j);
    typeof snd == "function" && snd(k < 0 ? "miss" : "hit");
    if (k < 0) return (g.sobra = (g.sobra || 0) + 1);
    g.bt[k].s = 1;
    el.querySelectorAll(".bt u")[k].className = "ok";
  };
  // o tempo da piada: um anel fecha em volta de alguém; E quando encostar no dourado. fim(1 | 0.6 | 0.15, cedo?)
  g.anel = (html, e, fim, dy) => {
    if (g.talvez(() => g.anel(html, e, fim, dy), () => fim(0.15, 0))) return;
    g.eT = R(1.55, 2.15) + 0.4 * g.sk;
    g.ec = R(0.55, 0.82);
    g.ew = 0.12 * (1 + 0.65 * g.sk) * (S.as ? 0.8 : 1);
    faixa("", `<div class=im34-l><span><button type=button data-k=e aria-label=E>E</button></span><b>${html}</b></div>`);
    tempo(null);
    el.onclick = null;
    el.querySelector("[data-k]").onpointerdown = (ev) => (ev.preventDefault(), g.fecha());
    g.ev = 0;
    g.eE = e;
    g.eY = dy == null ? 44 : dy;
    g.fim = fim;
    g.ph = "anel";
  };
  // onde o anel está: quem chega nervosa vê o anel tremer
  g.eu = () => h7Cl(g.ev / g.eT + (g.nv > 0.25 ? Math.sin(g.ev * 11) * 0.055 * g.nv : 0), 0, 1);
  // "deu branco": sem ensaio, a fala some e é preciso lembrar as setas a tempo. ok() segue; nao() perde a fala
  g.talvez = (ok, nao) => {
    if (g.lemb) return (g.lemb = 0), false;
    if (g.mini || typeof PR35 == "undefined" || PR35.br >= 3 || Math.random() > g.nv * 0.62) return false;
    PR35.br++;
    const L = Array.from({ length: g.nv > 0.6 ? 5 : 4 }, () => P(["arrowleft", "arrowup", "arrowdown", "arrowright"]));
    faixa("branco", `<div class=im34-l><span>${L.map((x) => `<button type=button data-k=${x} aria-label="${P33TC[x]}">${P33TC[x]}</button>`).join("")}</span><b>DEU BRANCO! Lembre a fala!</b></div>`);
    el.onclick = null;
    el.querySelectorAll("[data-k]").forEach((b) => (b.onpointerdown = (ev) => (ev.preventDefault(), g.lembra(b.dataset.k))));
    el.querySelector("[data-k]").className = "on";
    g.bL = L;
    g.bi = 0;
    g.bT0 = g.bT1 = 3.4 - 0.9 * g.nv;
    g.bOk = ok;
    g.bNao = nao;
    typeof snd == "function" && snd("miss");
    g.ph = "branco";
    return true;
  };
  g.lembra = (k) => {
    if (g.ph != "branco") return;
    const B = el.querySelectorAll("[data-k]");
    if (k != g.bL[g.bi]) return snd("miss"), (g.bT1 -= 0.5), typeof fxShake == "function" && fxShake(1.5, 0.12);
    B[g.bi].className = "ok";
    g.bi++;
    snd("tick");
    if (g.bi < g.bL.length) return void (B[g.bi].className = "on");
    g.ph = "x";
    g.lemb = 1;
    g.bOk();
  };
  g.fecha = () => {
    if (g.ph != "anel" || g.ev < 0.3) return;
    g.ph = "x";
    const d = Math.abs(g.eu() - g.ec) / (g.ew / 2),
      q = d <= 1 ? 1 : d <= 2.2 ? 0.6 : 0.15;
    typeof snd == "function" && snd(q == 1 ? "hit" : "tick");
    g.fim(q, g.eu() < g.ec);
  };
  const desAnel = (X) => {
    const roda = (z, c) => {
        for (let a = 0, n = Math.ceil(z * 6.4); a < n; a++) F(X, Math.round(g.eE.x + Math.cos((a / n) * 6.284) * z), Math.round(g.eE.y - g.eY + Math.sin((a / n) * 6.284) * z), 1, 1, c);
      },
      raio = (v) => 48 - 34 * h7Cl(v, 0, 1),
      u = g.eu(),
      c = Math.abs(u - g.ec) <= g.ew / 2 ? "#ffffff" : "#ff5fa8";
    for (let k = -1; k <= 1; k++) roda(raio(g.ec) + k, "#ffd24a");
    roda(raio(u) + 1, "#12031c"), roda(raio(u), c), roda(raio(u) - 1, c);
  };
  // teclas grandes na faixa (também no mouse): tk = ["arrowleft", ...]
  g.teclas = (tk, html) => {
    faixa("", `<div class=im34-l><span>${tk.map((x) => `<button type=button data-k=${x} aria-label="${P33TC[x]}">${P33TC[x]}</button>`).join("")}</span><b>${html}</b></div>`);
    el.onclick = null;
    tk.forEach((k) => delete KEY[k]);
    el.querySelectorAll("[data-k]").forEach((b) => {
      b.onpointerdown = (ev) => (ev.preventDefault(), (KEY[b.dataset.k] = 1), D.tecla && D.tecla(g, b.dataset.k));
      b.onpointerup = b.onpointerleave = () => delete KEY[b.dataset.k];
    });
  };
  g.tempo = tempo;
  g.marca = (html) => faixa("", html);
  g.el = () => el;
  g.reage = (t, bom) => {
    g.ult = [t, bom]; // sai na própria faixa, na fala seguinte: nada por cima dos rostos
    typeof snd == "function" && snd(bom ? "win" : "miss");
  };
  g.acaba = (tit, notas) => {
    const med = g.Q.reduce((a, b) => a + b, 0) / Math.max(1, g.Q.length),
      p = Math.round(h7Cl(4 + 92 * Math.pow(med, 1.25) + 3 * g.sk, 0, 100)), // 35.0: ir mais ou menos rende menos
      W = [...new Set(g.ok)].slice(0, 2).map((t) => [1, t]).concat([...new Set(g.err)].slice(0, 2).map((t) => [-1, t]));
    try {
      S.mx7 = { ep: S.ep, k: D.k, v: D.v, p, notas, razoes: W };
    } catch (e) {}
    g.res = p;
    g.ph = "res";
    g.rt = 0;
    el = h7Root(g, "res p33");
    el.style.setProperty("--k33", D.cor);
    el.innerHTML = `<div class="h7-ficha p33-f"><small>${h7Esc(D.sub)}</small><h3>${h7Esc(tit[p >= 75 ? 0 : p >= 50 ? 1 : 2])}</h3><div class=h7-bars>${Object.entries(notas).map(([k, v], i) => `<div class=h7-bar><span>${k}</span><i><u style="--w:${Math.round(h7Cl(v, 0, 100))}%;--d:${i * 0.08}s"></u></i></div>`).join("")}</div><ul class=h7-why>${W.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul><div class=h7-ft><button type=button class="btn h7-ok">Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => (ev.stopPropagation(), sai());
  };
  const sai = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res, cb);
  };
  D.monta && D.monta(g);
  const solta = (ev) => /^(e| |enter)$/i.test(ev.key || "") && g.solta();
  document.addEventListener("keyup", solta);
  world({
    kind: "game",
    cine: 1,
    cam: () => [160, 104],
    bg: D.bg,
    fx: (X, t, W) => D.fx && D.fx(X, t, W, g),
    top: (X, t, W) => (D.top && D.top(X, t, W, g), g.ph == "anel" && desAnel(X)),
    ents: D.ents,
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (g.ph == "segura" && ok) return (g.press = 1);
      if (ev && ev.repeat && ok) return 1;
      if (D.tecla && D.tecla(g, k, ev)) return 1;
      if (g.ph == "branco") return /^arrow|^[wasd]$/.test(k) && !(ev && ev.repeat) && g.lembra(p33Tecla(k)), 1;
      if (g.ph == "anel" && ok) return g.fecha(), 1;
      if (g.ph == "batida" && ok) return g.bate(), 1;
      if (g.ph == "diz" && ok) return g.dt > 0.25 && (g.pt = 0), 1;
      if (g.ph == "res" && ok) return g.rt > 0.6 && sai(), 1;
      if (g.ph != "pede") return 0;
      if (/^[1-3]$/.test(k) && +k <= g.nops) return g.escolhe(+k - 1), 1;
      if (/^arrow|^[wasd]$/.test(k)) {
        g.sel = (g.sel + (/left|up|^[aw]$/.test(k) ? (g.sel < 0 ? 0 : g.nops - 1) : 1) + g.nops) % g.nops;
        h7Sel(el, g.sel);
        g.mira && g.mira(g.sel);
        typeof snd == "function" && snd("tick");
        return 1;
      }
      if (ok && g.sel >= 0) return g.at > 0.4 && g.escolhe(g.sel), 1; // o Enter do tutorial não escolhe sem querer
      return 0;
    },
    tick: (W, dt) => {
      if (WD && WD.g !== g && WD.g) return document.removeEventListener("keyup", solta);
      if (gTick(g, dt)) {
        if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
        return;
      }
      if (H7.el) H7.el.classList.remove("blk");
      if (g.tt < 0) return;
      if (g.ph == "pre") return (g.ph = "x"), D.abre(g);
      if (H7.g !== g && g.ph != "end") return;
      if (g.boca > 0) g.boca -= dt;
      D.passo && D.passo(g, dt);
      if (g.ph == "branco") {
        tempo((g.bT1 -= dt) / g.bT0);
        if (g.bT1 <= 0) (g.ph = "x"), (g.foi = (g.foi || 0) + 1), g.err.push("deu branco no palco: faltou ensaio"), g.bNao();
      } else if (g.ph == "anel") {
        g.ev += dt;
        if (g.ev >= g.eT) g.fecha();
      } else if (g.ph == "diz") {
        g.dt += dt;
        if ((g.pt -= dt) <= 0) (g.ph = "x"), g.fim();
      } else if (g.ph == "pede") {
        g.at += dt;
        tempo((g.pt -= dt) / g.tot);
        if (g.pt <= 0) g.escolhe(null);
      } else if (g.ph == "segura") {
        g.at += dt;
        g.v = g.press ? g.v + dt * (0.66 - 0.14 * g.sk) : Math.max(0, g.v - dt);
        el.querySelector(".p33-br i").style.width = Math.min(1, g.v) * 100 + "%";
        if (g.v >= 1.02) (g.press = 1), g.solta();
        else if (g.at > 9) (g.ph = "x"), g.fim(0);
      } else if (g.ph == "batida") {
        g.v += dt;
        el.querySelector(".p33-br i").style.left = Math.min(1, g.v / g.bT) * 100 + "%";
        g.bt.forEach((b, i) => !b.s && g.v - b.t > 0.24 && ((b.s = -1), (el.querySelectorAll(".bt u")[i].className = "no")));
        if (g.v >= g.bT) (g.ph = "x"), g.fim(h7Cl(g.bt.filter((b) => b.s > 0).length / g.bt.length - 0.1 * Math.max(0, (g.sobra || 0) - 1), 0, 1)), (g.sobra = 0);
      } else if (g.ph == "res") g.rt += dt;
    },
    ui: (X, W, SP, u) => (D.ui && D.ui(X, W, SP, u, g), gOver(X, g)),
  });
  WD.g = g;
  WD.deco = D.deco ? D.deco(g) : null;
  return g;
}

// ---------- peças de cenário ----------
const p33Cort = (X, x, w, y, h, c) => {
  for (let k = 0; k < w; k++) F(X, x + k, y, 1, h, shd(c, [1, 0, 0, -1, -2, -1, 0, 1][k % 8]));
};
const p33Placa = (X, x, y, w, h, c) => (F(X, x - 2, y - 2, w + 4, h + 4, "#12031c"), F(X, x - 1, y - 1, w + 2, h + 2, "#c9902a"), F(X, x - 1, y - 1, w + 2, 1, "#ffe08a"), F(X, x, y, w, h, c));
const p33Luzes = (X, x, y, w, t) => {
  for (let k = 0; k * 8 <= w; k++) F(X, x + k * 8 - 1, y, 2, 2, (k + Math.floor(t * 3)) % 2 ? "#fff6d0" : "#d08a2a");
};
const p33Tabua = (X, y, h, a, b) => {
  for (let j = 0; j < h; j += 8) {
    F(X, 0, y + j, 320, 8, (j / 8) % 2 ? a : b);
    F(X, 0, y + j, 320, 1, shd(b, -1));
    for (let x = ((j / 8) % 3) * 17; x < 320; x += 52) F(X, x, y + j, 1, 8, shd(b, -1));
  }
};
const p33Tina = (x, y) => ({ id: "host", q: { o: typeof PRODQ != "undefined" ? PRODQ.o : JG[0].o }, x, y, dir: 2, fixed: 1, tag: 1, name: "Tina Claquete" });

// =====================================================================================
// 2. VENENO NA LÍNGUA · A Biblioteca
// =====================================================================================
// leituras curtas: uma linha, para ler de relance
const BB33 = {
  debochada: ["O áudio de {n} no zap vem com intervalo comercial.", "{n} não tem papas na língua. Tem anúncio."],
  caótica: ["O camarim de {n} já tem CEP e associação de moradores.", "{n} parece 47 abas abertas e uma tocando música."],
  dramática: ["{n} chora até em propaganda de margarina.", "{n} perde o ônibus e lança nota de pesar."],
  vaidosa: ["{n} curte a própria foto. Duas vezes. Com a conta da mãe.", "O filtro de {n} pediu demissão."],
  misteriosa: ["{n} posta “você sabe quem é” e nem ela sabe.", "Tão misteriosa que o entregador nunca achou {n}."],
  festeira: ["{n} não tem agenda, tem comanda.", "{n} saiu do Carnaval. O glitter ainda paga aluguel nela."],
  raiz: ["Na mala de {n}: queijo, farinha e um primo.", "{n} leva marmita até para jantar fora."],
  doce: ["{n} pede desculpa para a porta giratória.", "{n} dá bom dia no grupo e agradece o próprio bom dia."],
};
const BB33R = ["Ninguém aqui gosta de {n}.", "{n} não tem talento nenhum.", "{n} devia ir embora hoje."];
function gBiblio33(o, cb) {
  o = o || {};
  const ot = p33Outras(5),
    me = qE(S.me, { x: 78, y: 134, dir: 0, fixed: 1, tag: 0 }),
    host = p33Tina(24, 128),
    os = ot.map((i, k) => qE(i, { x: 146 + k * 36, y: 133 - (k % 2) * 7, dir: 0, fixed: 1, tag: 1 }));
  const livros = (X, x, y, w) => {
    const C = ["#a83244", "#2f6a8a", "#c98a2a", "#4a7a4a", "#7a4a8a", "#c9b48a", "#3a3a6a"];
    F(X, x, y - 15, w, 15, "#1c0c10");
    for (let a = x + 1, k = 0; a < x + w - 5; k++) {
      const l = 3 + ((k * 7 + y) % 3),
        h = 9 + ((k * 5 + x + y) % 5);
      if ((k * 3 + y) % 11 == 0) { a += 4; continue; }
      F(X, a, y - h, l, h, C[(k * 3 + x + y) % 7]);
      F(X, a, y - h + 2, l, 1, "#f0d890");
      F(X, a + l - 1, y - h, 1, h, "#00000044");
      a += l;
    }
    F(X, x - 2, y, w + 4, 3, "#8a5030"), F(X, x - 2, y, w + 4, 1, "#b87848");
  };
  const D = {
    k: "veneno7", v: "veneno", ti: o.title || "A biblioteca abriu!", sub: "A Biblioteca", cor: "#7dd65a", sk: "hum",
    ents: [host, me, ...os],
    bg(X) {
      F(X, 0, 0, 320, 122, "#4a2618");
      for (let c = 0; c < 4; c++) {
        const x = c * 80 + 4;
        for (let r = 0; r < 5; r++) livros(X, x + 2, 38 + r * 20, 68);
        F(X, x - 4, 16, 5, 106, "#6a3a22"), F(X, x - 4, 16, 1, 106, "#a06840"), F(X, x + 71, 16, 5, 106, "#6a3a22");
      }
      F(X, 0, 12, 320, 8, "#7a4628"), F(X, 0, 19, 320, 1, "#2a1008");
      p33Tabua(X, 121, 71, "#5a3020", "#643826");
      F(X, 122, 128, 196, 50, "#5a1230"), F(X, 124, 130, 192, 46, "#7a1a40"), F(X, 128, 134, 184, 1, "#c9902a");
      p33Placa(X, 104, 22, 112, 13, "#143a24");
    },
    fx: (X, t) => ntext(X, "A BIBLIOTECA", 160, 32, 6, "#ffe08a", "#7dd65a"),
    deco: (g) => [
      { y: 135, draw(X) {
        F(X, 62, 114, 32, 4, "#a06840"), F(X, 62, 113, 32, 1, "#d8a878"), F(X, 74, 118, 8, 24, "#6a3a22"), F(X, 66, 141, 24, 3, "#6a3a22");
        F(X, 66, 109, 24, 4, "#f4ecd8"), F(X, 77, 109, 1, 4, "#b8a88a"); // o livro aberto
      } },
      { y: 134.5, draw(X) { // os óculos: sobem quando ela segura a pausa
        const s = g.ph == "segura" ? Math.round(Math.min(1, g.v) * 5) : g.oc || 0,
          x = me.x, y = 86 + s - Math.round(me.jy || 0);
        [[-7, 0], [1, 0]].forEach(([a]) => (F(X, x + a, y, 6, 1, "#ff4fa8"), F(X, x + a, y + 4, 6, 1, "#ff4fa8"), F(X, x + a, y, 1, 5, "#ff4fa8"), F(X, x + a + 5, y, 1, 5, "#ff4fa8")));
        F(X, x - 1, y + 1, 2, 1, "#ff4fa8");
      } },
    ],
    passo(g, dt) {
      if (!g.fogo) return;
      const f = g.fogo;
      f.t += dt;
      // a queimada: pega fogo, vira carvão, volta indignada
      f.e.flt = f.t > 0.7 && f.t < 2.4 ? "brightness(0.18)" : "";
      f.e.jy = f.t < 0.7 ? Math.abs(Math.sin(f.t * 22)) * 6 : 0;
      if (f.t > 2.4) (f.e.flt = ""), (g.fogo = null);
    },
    top(X, t, W, g) {
      if (g.fogo) {
        const x = Math.round(g.fogo.e.x), y = g.fogo.e.y, T = g.fogo.t;
        if (T < 0.9) for (let k = 0; k < 9; k++) { const h = 12 + ((k * 7 + Math.floor(t * 14) * 5) % 26); F(X, x - 18 + k * 4, y - h, 4, h, "#ff5a1a"), F(X, x - 17 + k * 4, y - h * 0.6, 2, h * 0.6, "#ffd24a"); }
        else for (let k = 0; k < 4; k++) F(X, x - 10 + k * 6, y - 66 - ((Math.floor(t * 9) + k * 5) % 14), 4, 4, "#9a90a8");
        if (T > 0.7) F(X, x - 5, y - 47, 3, 3, "#ffffff"), F(X, x + 2, y - 47, 3, 3, "#ffffff");
      }
      if (!g.al) return;
      const y = g.al.y - 72 + (Math.floor(t * 3) % 2);
      F(X, g.al.x - 4, y, 9, 2, "#7dd65a"), F(X, g.al.x - 2, y + 2, 5, 2, "#7dd65a"), F(X, g.al.x, y + 4, 1, 2, "#7dd65a");
    },
    abre(g) {
      g.passos = Math.min(3, Math.max(1, os.length));
      g.n = 0;
      g.pau = [];
      say("host", "Silêncio! A biblioteca está aberta.", 1);
      g.diz("Ache a piada que é <b>a cara dela</b>.", 2, () => alvo(g));
    },
  };
  const alvo = (g) => {
    if (g.n >= g.passos) {
      const m = g.Q.filter((_, i) => i % 2 == 0);
      return g.acaba(["Leitura de cinema", "Leu bem, com alguns tropeços", "Livro devolvido"], { Leitura: (m.reduce((a, b) => a + b, 0) / Math.max(1, m.length)) * 100, "Pausa dramática": (g.pau.reduce((a, b) => a + b, 0) / Math.max(1, g.pau.length)) * 100 });
    }
    const liv = h7Sh(os.filter((e) => !e.lida)).slice(0, 3);
    if (!liv.length) return (g.n = g.passos), alvo(g);
    g.mira = (i) => (g.al = liv[i]);
    g.pede("Quem você vai ler agora?", liv.map((e) => `${p33Rosto(e.id)}<span>${h7Esc(e.name)}<small>${psT(e.id)}</small></span>`), 14, (i) => {
      g.mira = null;
      const e = liv[i == null ? 0 : i];
      e.lida = 1;
      g.al = e;
      le(g, e);
    }, "rostos");
  };
  const le = (g, e) => {
    const tp = psT(e.id),
      n = e.name,
      T = (s) => s.split("{n}").join(n),
      o1 = P(Object.keys(BB33).filter((k) => k != tp)),
      ops = h7Sh([[T(P(BB33[tp] || BB33.doce)), 1, "achou o detalhe que só a colega tem"], [T(P(BB33[o1])), 0.45, "leu uma colega com a piada de outra"], [T(P(BB33R)), 0.05, "ofendeu em vez de ler"]]);
    g.pede(`${h7Esc(n)} é <b>${tp}</b>. Qual leitura é a cara dela?`, ops.map((x) => x[0]), 17, (i) => {
      const r = i == null ? ["", 0, "esqueceu a leitura no meio"] : ops[i];
      p33Q(g, r[1], r[2], r[2]);
      if (i == null) return g.reage("Virou a página em branco", 0), fecha(g, e, 0, 0);
      g.segura("Abaixe os óculos devagar: <b>segure</b> e <b>solte</b> no dourado.", (q) => {
        g.Q.push(q);
        g.pau.push(q);
        g.oc = 5;
        say(S.me, r[0], 1);
        fecha(g, e, r[1], q);
      });
    }, "lg");
  };
  const fecha = (g, e, v, q) => {
    const cruel = v > 0 && v < 0.1;
    if (S.rel && S.rel[e.id] != null) S.rel[e.id] = h7Cl(S.rel[e.id] + (cruel ? -40 : v == 1 ? 10 : 0), 0, 1000);
    if (q >= 0.6) g.ok.push("segurou a pausa antes da piada");
    else if (v) g.err.push("soltou a piada fora do tempo");
    g.reage(cruel ? "Cri, cri, cri…" : v == 1 && q >= 0.6 ? "TORRADA!" : v == 1 ? "Boa, mas correu" : "Leram a pessoa errada", v == 1);
    e.pose = v == 1 ? 3 : 4;
    if (v == 1 && q >= 0.6) (g.fogo = { e, t: 0 }), typeof fxShake == "function" && fxShake(3, 0.3);
    os.forEach((x) => (x.sfr = v == 1 && x !== e ? 33 : 0));
    setTimeout(() => WD && WD.g === g && say(e.id, cruel ? "Isso não foi leitura. Foi maldade." : v == 1 ? P(["Chama o bombeiro!", "Fui lida e autenticada.", "Printei. Vou processar."]) : "Essa não era pra mim, era?", 1), 900);
    g.diz(cruel ? `${h7Esc(e.name)} fica séria. A relação de vocês esfria.` : v == 1 ? `${h7Esc(e.name)} virou carvão com classe.` : "Risadinha solta, no fundo da sala.", 3.2, () => {
      e.pose = 0;
      g.oc = 0;
      g.al = null;
      os.forEach((x) => (x.sfr = 0));
      g.n++;
      alvo(g);
    });
  };
  p33(o, cb, D);
}

// =====================================================================================
// 3. COMERCIAL DE TV · Publi ao Vivo
// =====================================================================================
const PB33 = [
  { n: "Cola Furacão", s: "cola de cílios", c: "#4ab8e8", f: "aguenta choro, chuva e ex", q: [["Isso arde no olho?", "Arde menos que o seu ex. E foi testada em choro de verdade."], ["Segura até de manhã?", "Segura até a missa de domingo, meu amor."]] },
  { n: "Bruma Camarim", s: "perfume", c: "#ff7ab8", f: "cheira a palco, dura a noite inteira", q: [["Cheira a quê?", "Flor, spray de cabelo e aplauso de pé."], ["É muito forte?", "Você entra no elevador e a fofoca sobe junto."]] },
  { n: "Laquê Monumento", s: "fixador de peruca", c: "#ffc93a", f: "a peruca só sai com alvará", q: [["Aguenta vento?", "Fui de moto. O capacete é que se mexeu."], ["Sai fácil na lavagem?", "Sai com água morna. O elogio é que não sai."]] },
];
const PB33C = [
  ["Tá caro, hein?", ["Dividido por festa, dá menos que a água com gás.", 1], ["Caro é ficar feia. Isso aqui é investimento.", 0.35], ["Tem versão menor, mas eu não recomendo.", 0.2]],
  ["Você usa mesmo ou é só publi?", ["Tô usando agora. Chega mais perto da tela!", 1], ["Uso muito! Quer dizer, vou usar.", 0.3], ["Eu só divulgo marca em que acredito, tá?", 0.45]],
  ["Manda beijo pra Caruaru!", ["Beijo, Caruaru! Comprem três e venham me buscar!", 1], ["Beijo pra Caruaru e pra todo o Nordeste!", 0.5], ["Beijo! Agora voltando ao assunto…", 0.35]],
  ["Preferia a outra apresentadora.", ["Eu também! Mas ela ficou presa sem o produto.", 1], ["Ela é ótima, inclusive me indicou o produto.", 0.45], ["Gosto é gosto, né, gente?", 0.25]],
];
const pbZ = (g) => (g.mini ? 0.34 : 0.27 * (1 + 0.3 * g.sk)); // a marca aperta para quem não ensaiou
function gPubli33(o, cb) {
  o = o || {};
  const me = { id: S.me, q: Q[S.me], o2: S.lk || null, x: 160, y: 130, hid: 1, fixed: 1, name: "" },
    NM = ["bia.lantejoula", "zeca_do_grave", "tia.neide", "luz.na.passarela", "glitter.sp", "dudu.cilios", "nanda.do.brega"],
    SOL = ["chegueiii", "que cílio é esse", "adorei", "print!", "a luz tá ótima", "quero", "minha mãe amou", "volta o zoom", "kkkkk"];
  const prod = (X, x, y, p, pr) => {
    F(X, x - 8, y - 13, 16, 27, "#12031c");
    if (pr == 0) F(X, x - 4, y - 12, 8, 7, "#e8e8f4"), F(X, x - 7, y - 5, 14, 18, p.c);
    else if (pr == 1) F(X, x - 3, y - 12, 6, 5, "#c9902a"), F(X, x - 7, y - 7, 14, 20, p.c), F(X, x - 5, y - 4, 4, 14, "#ffffff66");
    else F(X, x - 5, y - 12, 10, 4, "#d8d8e8"), F(X, x - 7, y - 8, 14, 21, p.c);
    F(X, x - 7, y, 14, 6, "#ffffff"), F(X, x - 4, y + 2, 8, 2, "#7a0f4a");
  };
  const D = {
    k: "comercial7", v: "comercial", ti: o.title || "Estamos ao vivo!", sub: "Publi ao Vivo", cor: "#4a9cff", sk: "hum",
    ents: [me],
    monta: (g) => ((g.x = 0), (g.vx = 0), (g.gente = 12), (g.quad = []), (g.chat = []), (g.ct = 0), (g.luz = 1)),
    bg(X) {
      // quarto montado para gravar: papel de parede, arara, pôster e cama
      for (let x = 0; x < 320; x += 10) F(X, x, 0, 10, 128, (x / 10) % 2 ? "#5a3a7a" : "#523270");
      F(X, 0, 118, 320, 5, "#c9b0e0"), F(X, 0, 123, 320, 1, "#2a1040");
      p33Tabua(X, 124, 68, "#6a4636", "#744e3c");
      F(X, 14, 40, 2, 88, "#c8c8d8"), F(X, 74, 40, 2, 88, "#c8c8d8"), F(X, 12, 40, 66, 2, "#e8e8f4");
      ["#ff5fa8", "#ffc93a", "#4ab8a8", "#e84a5a", "#8a7aff"].forEach((c, k) => (F(X, 19 + k * 11, 43, 9, 40 + ((k * 7) % 16), shd(c, -1)), F(X, 20 + k * 11, 43, 3, 40 + ((k * 7) % 16), c), F(X, 22 + k * 11, 41, 3, 2, "#e8e8f4")));
      p33Placa(X, 254, 36, 40, 52, "#241040"), F(X, 268, 44, 12, 12, "#ffc93a"), F(X, 262, 60, 24, 3, "#ff5fa8"), F(X, 262, 67, 24, 2, "#c9b0e0"), F(X, 262, 72, 16, 2, "#c9b0e0");
      F(X, 238, 104, 82, 36, "#12031c"), F(X, 239, 105, 81, 14, "#ff9bd0"), F(X, 239, 119, 81, 20, "#c94a86"), F(X, 288, 98, 28, 12, "#ffffff");
    },
    fx(X, t, W, g) {
      // tripé, luz de anel e o celular grande no meio
      F(X, 158, 134, 4, 40, "#2a2a36"), F(X, 140, 172, 40, 3, "#2a2a36");
      const on = g.luz && !(g.ph == "luz" && Math.floor(t * 8) % 3);
      for (let a = 0; a < 44; a++) F(X, 160 + Math.cos((a / 44) * 6.283) * 64 - 3, 84 + Math.sin((a / 44) * 6.283) * 62 - 3, 6, 6, on ? "#fff6e0" : "#4a4458");
      F(X, 121, 28, 78, 112, "#0a0612"), F(X, 122, 29, 76, 110, "#3a3448"), F(X, 124, 31, 72, 106, on ? "#c8a0d8" : "#3a2a48");
      for (let y = 31; y < 137; y += 12) F(X, 124, y, 72, 1, on ? "#d4b0e2" : "#443254");
      if (on) F(X, 132, 40, 56, 84, "#d8b4e4");
      try {
        X.drawImage(ret33(S.me, 0), 132, 81 + (Math.floor(t * 5) % 2 && g.ph != "x" ? 1 : 0));
      } catch (e) {}
      if (g.pr != null) {
        // a marca do enquadramento e o produto na mão
        const dentro = Math.abs(g.x) < pbZ(g),
          c = dentro ? "#7dffb0" : "#ffffff";
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => (F(X, 160 + a * 14 - (a > 0 ? 4 : 0), 62 + b * 18, 5, 1, c), F(X, 160 + a * 14, 62 + b * 18 - (b > 0 ? 4 : 0), 1, 5, c)));
        const px = Math.round(160 + g.x * 27);
        F(X, px - 2, 76, 5, 26, "#12031c"), F(X, px - 1, 76, 3, 26, SKH[(cQ(S.me).o.k | 0) % SKH.length] || "#c98d62");
        prod(X, px, 62, PB33[g.pr], g.pr);
      }
      if (!on) (X.globalAlpha = 0.45), F(X, 124, 31, 72, 106, "#0a0418"), (X.globalAlpha = 1);
      F(X, 126, 33, 22, 7, "#e0103a"), F(X, 128, 35, 3, 3, Math.floor(t * 2) % 2 ? "#ffffff" : "#ff8a9a");
      for (let k = 0; k < 4; k++) F(X, 134 + k * 3, 35, 2, 3, "#ffffff");
    },
    ui(X, W, SP, u, g) {
      const fs = Math.round(u * 4.4);
      X.textBaseline = "alphabetic";
      X.font = fs + "px VT323, monospace";
      let [x, y] = SP(194, 38.6);
      X.textAlign = "right";
      X.fillStyle = "#12031c";
      X.fillText(Math.round(g.gente).toLocaleString("pt-BR") + " vendo", x, y);
      // o chat sobe ao lado do celular, sem caixa por cima da imagem
      X.textAlign = "left";
      g.chat.slice(-5).forEach((c, k, L) => {
        [x, y] = SP(230, 130 - (L.length - 1 - k) * 9);
        X.globalAlpha = 1 - (L.length - 1 - k) * 0.17;
        const w = X.measureText(c[0] + "  " + c[1]).width + u * 3;
        X.fillStyle = "#12031ce0";
        X.fillRect(x - u * 1.5, y - fs * 0.85, w, fs * 1.15);
        X.fillStyle = "#ffb0d8";
        X.fillText(c[0], x, y);
        X.fillStyle = "#fff";
        X.fillText(c[1], x + X.measureText(c[0] + "  ").width, y);
      });
      X.globalAlpha = 1;
    },
    abre(g) {
      const L = h7Sh([0, 1, 2]);
      g.mira = (i) => (g.pr = L[i]);
      g.pede("Qual produto você vai vender?", L.map((i) => `${PB33[i].n}<small>${PB33[i].s}: ${PB33[i].f}</small>`), 20, (i) => {
        g.mira = null;
        g.pr = L[i == null ? 0 : i];
        const pr = PB33[g.pr];
        g.fila = h7Sh(pr.q.map(([q, r]) => [q, [r, 1], ["Depende da pele, do clima e da sua fé.", 0.3], ["Compra e me conta depois, amor!", 0.45]]).concat(PB33C)).slice(0, g.mini ? 3 : 5);
        g.passos = g.fila.length + (g.mini ? 0 : 1);
        g.n = 0;
        g.vivo = 1;
        g.diz(`<kbd>←</kbd> <kbd>→</kbd> Mantenha o produto <b>dentro da marca</b> enquanto responde ao chat.`, 3.4, () => prox(g));
      });
    },
    tecla: (g, k) => {
      if (g.ph == "luz" && /^(e| |enter)$/.test(k)) return bateLuz(g), 1;
      if (!g.vivo) return 0;
      if (/^(arrowleft|arrowright|a|d)$/.test(k)) return (KEY[k] = 1);
      return /^arrow|^[ws]$/.test(k) ? 1 : 0;
    },
    passo(g, dt) {
      if (!g.vivo || g.ph == "res") return;
      const e = KEY.arrowleft || KEY.a || g.emp == -1,
        d = KEY.arrowright || KEY.d || g.emp == 1;
      g.vt = (g.vt || 0) - dt;
      if (g.vt <= 0) (g.vt = R(0.7, 1.7)), (g.ven = P([-1, 1]) * R(0.45, 0.95) * (S.as ? 1.2 : 1) * (1 - 0.35 * g.sk));
      g.vx += ((g.ven || 0) + (e ? -1.9 : 0) + (d ? 1.9 : 0) - g.vx * 1.6) * dt;
      g.x += g.vx * dt;
      if (Math.abs(g.x) > 1) (g.x = Math.sign(g.x)), (g.vx = 0);
      const ok = Math.abs(g.x) < pbZ(g);
      g.quad.push(ok ? 1 : 0);
      g.gente = Math.max(3, g.gente + (ok ? 34 : -46) * dt * (g.gente > 400 ? 1.6 : 1));
      if ((g.ct -= dt) <= 0) (g.ct = R(1.4, 2.6)), g.chat.push([P(NM), ok ? P(SOL) : P(["cadê o produto?", "não tô vendo nada", "volta pro meio!"])]);
      if (g.ph == "luz" && (g.lt -= dt) <= 0) bateLuz(g, 1);
    },
  };
  const prox = (g) => {
    if (!g.mini && g.n == 2 && !g.caiu) {
      g.caiu = 1;
      g.ph = "luz";
      g.luz = 0;
      g.hits = 0;
      g.lt = 5;
      g.marca(`<div class=h7-say><p><kbd>E</kbd> A luz caiu ao vivo! Bata no refletor: <b class=p33-ct>0/4</b></p></div>`);
      g.el().onclick = () => bateLuz(g);
      typeof snd == "function" && snd("miss");
      return;
    }
    const c = g.fila.shift();
    if (!c) {
      g.vivo = 0;
      const enq = (g.quad.reduce((a, b) => a + b, 0) / Math.max(1, g.quad.length)) * 100,
        chat = (g.Q.reduce((a, b) => a + b, 0) / Math.max(1, g.Q.length)) * 100;
      // o enquadramento vale tanto quanto metade das respostas
      const n = Math.max(1, Math.round(g.Q.length / 2));
      for (let k = 0; k < n; k++) p33Q(g, h7Cl((enq - 15) / 70, 0, 1), "o produto ficou sempre no quadro", "o produto sumiu da imagem");
      return g.acaba(["Esgotou no meio da live", "Vendeu bem", "O link nem abriu"], { Chat: chat, Enquadramento: enq });
    }
    const ops = h7Sh(c.slice(1));
    g.chat.push([P(NM), c[0]]);
    g.pede(`<span class=who>No chat:</span> “${c[0]}”`, ops.map((x) => x[0]), 6.5, (i) => {
      const q = i == null ? 0 : ops[i][1];
      p33Q(g, q, "respondeu ao chat vendendo", i == null ? "deixou o chat falando sozinho" : "espantou quem ia comprar");
      g.gente = Math.max(3, g.gente * (q >= 0.7 ? 1.35 : 0.75) + (q >= 0.7 ? 60 : 0));
      g.reage(q >= 0.7 ? "O CHAT DISPAROU!" : i == null ? "Deixou no vácuo" : "Saíram da live", q >= 0.7);
      for (let k = 0; k < 3; k++) g.chat.push([P(NM), q >= 0.7 ? P(["COMPREI", "kkkkkkk", "rainha das vendas"]) : P(["eita", "tchau", "grossa"])]);
      g.n++;
      g.diz(q >= 0.7 ? "Os corações sobem. <kbd>←</kbd> <kbd>→</kbd> Segure o produto na marca!" : "Climão ao vivo. <kbd>←</kbd> <kbd>→</kbd> Segue o jogo!", 2, () => prox(g));
    });
  };
  const bateLuz = (g, fim) => {
    if (g.ph != "luz") return;
    if (!fim) {
      g.hits++;
      typeof snd == "function" && snd("hit");
      typeof fxShake == "function" && fxShake(1, 0.12);
      const c = g.el().querySelector(".p33-ct");
      if (c) c.textContent = g.hits + "/4";
      if (g.hits < 4) return;
    }
    g.luz = 1;
    p33Q(g, fim ? 0.1 : 1, "salvou a live quando a luz caiu", "ficou no escuro ao vivo");
    g.reage(fim ? "Voltou sozinha…" : "VOLTOU A LUZ!", !fim);
    g.ph = "x";
    g.n++;
    g.diz("“Quem é profissional brilha até no escuro!”", 1.8, () => prox(g));
  };
  p33(o, cb, D);
}

// =====================================================================================
// 4. LANCE SUA MARCA · a embalagem e a vitrine
// =====================================================================================
// quatro estilos; o pedido traz um principal e UM toque de outro
const MR33E = {
  luxo: { n: "luxo clássico", c: ["Vinho com dourado", "#6a1030", "#ffd24a"], f: ["Vidro lapidado", 0], s: ["Coroa em relevo", 0], t: ["Maison Veludo", "Para quem chega depois do tapete."] },
  pista: { n: "noite de pista", c: ["Rosa neon com ciano", "#ff2ba0", "#3ae8ff"], f: ["Globo espelhado", 1], s: ["Raio", 1], t: ["Grave Bom", "Passou, tocou, ferveu."] },
  feira: { n: "feira brasileira", c: ["Amarelo com verde", "#ffb820", "#1f8a4a"], f: ["Pote de geleia", 2], s: ["Caju", 2], t: ["Dona Fulô", "Um pouquinho e o bairro inteiro sabe."] },
  gotico: { n: "gótico romântico", c: ["Preto com lilás", "#1c1430", "#b88aff"], f: ["Frasco de poção", 3], s: ["Lua", 3], t: ["Meia-Noite", "Dura mais que a sua promessa."] },
};
const MR33P = [["Uma rede de camarins", "teatro lotado"], ["Uma loja de aeroporto", "gente com pressa e mala cara"], ["Uma feira de noivas", "alianças, choro e buquê"], ["Um bar de esquina", "karaokê até as três"]];
function mr33Desenha(X, x, y, m) {
  // x centro, y base; frasco de ~46×64
  const c1 = m.c ? MR33E[m.c].c[1] : "#b8b0c8",
    c2 = m.c ? MR33E[m.c].c[2] : "#e8e4f0",
    f = m.f ? MR33E[m.f].f[1] : -1,
    K = "#12031c",
    bola = (r, cy, c) => { for (let j = -r; j <= r; j++) { const k = Math.floor(Math.sqrt(r * r + r * 0.6 - j * j)); F(X, x - k, cy + j, k * 2 + 1, 1, c); } };
  if (f == 0) {
    F(X, x - 21, y - 45, 42, 45, K), F(X, x - 20, y - 44, 40, 43, c1), F(X, x - 20, y - 44, 7, 43, shd(c1, 2)), F(X, x + 13, y - 44, 7, 43, shd(c1, -1)), F(X, x - 7, y - 53, 14, 8, K), F(X, x - 6, y - 52, 12, 7, c2), F(X, x - 11, y - 66, 22, 13, K), F(X, x - 10, y - 65, 20, 11, c2), F(X, x - 10, y - 65, 5, 11, "#ffffff88");
  } else if (f == 1) {
    bola(24, y - 25, K), bola(23, y - 25, c1);
    for (let j = -20; j < 21; j += 6) for (let i = -20; i < 21; i += 6) if (i * i + j * j < 400) F(X, x + i, y - 25 + j, 5, 5, (i + j * 3 + 90) % 4 ? shd(c1, (i * 7 + j) % 3 ? 1 : -1) : c2);
    F(X, x - 6, y - 62, 12, 13, K), F(X, x - 5, y - 61, 10, 11, c2);
  } else if (f == 2) {
    F(X, x - 21, y - 40, 42, 40, K), F(X, x - 20, y - 39, 40, 38, c1), F(X, x - 18, y - 36, 4, 30, "#ffffff66"), F(X, x - 23, y - 53, 46, 13, K);
    for (let i = 0; i < 44; i += 4) for (let j = 0; j < 11; j += 4) F(X, x - 22 + i, y - 52 + j, 4, Math.min(4, 11 - j), (i + j) % 8 ? c2 : "#ffffff");
  } else if (f == 3) {
    bola(21, y - 21, K), bola(20, y - 21, c1), F(X, x - 8, y - 56, 16, 20, K), F(X, x - 7, y - 55, 14, 20, shd(c1, 1)), F(X, x - 12, y - 30, 4, 14, "#ffffff44"), F(X, x - 5, y - 65, 10, 10, K), F(X, x - 4, y - 64, 8, 9, "#8a5a3a"), F(X, x - 9, y - 44, 18, 3, c2);
  } else {
    F(X, x - 18, y - 46, 36, 46, K), F(X, x - 17, y - 45, 34, 44, "#d8d0e4"), F(X, x - 17, y - 45, 5, 44, "#ffffff");
  }
  if (m.t || m.s) F(X, x - 14, y - 31, 28, 22, K), F(X, x - 13, y - 30, 26, 20, "#fff6e4"), F(X, x - 13, y - 30, 26, 1, c2), F(X, x - 13, y - 11, 26, 1, c2);
  if (m.s) {
    const S1 = [["1010101", "1111111", "0111110", "0111110"], ["0001100", "0011000", "0111110", "0001100", "0011000", "0010000"], ["0000110", "0011100", "0111110", "0111100", "0011100", "0001000"], ["0011110", "0111000", "0110000", "0110000", "0111000", "0011110"]][MR33E[m.s].s[1]];
    S1.forEach((l, r) => [...l].forEach((v, k) => +v && F(X, x - 7 + k * 2, y - 28 + r * 2, 2, 2, c1 == "#fff6e4" ? K : shd(c1, -1))));
  }
  if (m.t) F(X, x - 9, y - 14, 18, 2, c1);
}
const mr33Foto = (m) => {
  const c = document.createElement("canvas");
  c.width = 56;
  c.height = 72;
  try {
    mr33Desenha(c.getContext("2d"), 28, 70, m);
    return `<img class=p33-fr src="${c.toDataURL()}" alt="">`;
  } catch (e) {
    return "";
  }
};
function gMarca33(o, cb) {
  o = o || {};
  const K = h7Sh(Object.keys(MR33E)),
    pri = K[0],
    toq = K[1],
    ped = P(MR33P),
    M = {},
    me = qE(S.me, { x: 76, y: 134, dir: 2, fixed: 1, tag: 1 }),
    host = p33Tina(30, 130),
    fre = p33Outras(4).map((i, k) => qE(i, { x: 400, y: 136, dir: 1, fixed: 1, tag: 0, alpha: 0 }));
  const D = {
    k: "marca7", v: "marca", ti: o.title || "Lance sua marca!", sub: "Linha de Produto", cor: "#ff9bd0", sk: "cos",
    ents: [host, me, ...fre],
    bg(X) {
      F(X, 0, 0, 320, 124, "#f0c8d8");
      for (let x = 0; x < 320; x += 20) F(X, x, 0, 10, 124, "#ecbccf");
      F(X, 0, 116, 320, 8, "#fff0f6"), F(X, 0, 116, 320, 1, "#c98aa8");
      for (let y = 0; y < 9; y++) for (let x = 0; x < 40; x++) F(X, x * 8, 124 + y * 8, 8, 8, (x + y) % 2 ? "#d8a0b8" : "#c088a4");
      // prateleiras com os potinhos da concorrência
      [44, 68, 92].forEach((y, r) => {
        F(X, 236, y, 78, 3, "#ffffff"), F(X, 236, y + 3, 78, 1, "#a86a88");
        for (let k = 0; k < 7; k++) { const h = 8 + ((k * 5 + r * 3) % 8), c = ["#ff7ab8", "#ffc93a", "#4ab8a8", "#8a7aff", "#ffffff"][(k + r * 2) % 5]; F(X, 239 + k * 11, y - h, 7, h, shd(c, -1)), F(X, 239 + k * 11, y - h, 3, h, c), F(X, 241 + k * 11, y - h - 3, 3, 3, "#7a4a5a"); }
      });
      p33Placa(X, 98, 22, 124, 13, "#7a1a4a");
      // vitrine: fundo claro, cortininhas e pedestal
      p33Placa(X, 122, 44, 76, 80, "#4a2a5a");
      for (let r = 34; r > 0; r -= 7) F(X, 160 - r, 86 - r, r * 2, r * 2, mixc("#8a5a9a", "#4a2a5a", r / 36));
      p33Cort(X, 122, 8, 44, 80, "#c94a86"), p33Cort(X, 190, 8, 44, 80, "#c94a86");
      F(X, 128, 116, 64, 8, "#ffffff"), F(X, 128, 122, 64, 2, "#c8b0c8");
    },
    fx(X, t, W, g) {
      ntext(X, "LANCE SUA MARCA", 160, 32, 6, "#ffe08a", "#ff9bd0");
      p33Luzes(X, 122, 40, 76, t);
      mr33Desenha(X, 160, 116, Object.assign({}, M, g.prova || {}));
    },
    passo(g, dt) {
      fre.forEach((e) => {
        if (e.tx == null) return;
        e.alpha = e.x > 314 ? 0 : 1; // só aparece quando entra na loja
        const d = e.tx - e.x;
        if (Math.abs(d) < 2) return (e.mov = 0), void (e.dir = 1);
        e.mov = 1;
        e.dir = d < 0 ? 1 : 2;
        e.ft = (e.ft || 0) + dt;
        e.x += Math.sign(d) * 80 * dt;
      });
    },
    abre(g) {
      g.passos = 5;
      g.n = 0;
      say("host", `${ped[0]} quer uma linha sua!`, 1);
      g.diz(`<b>O pedido:</b> ${MR33E[pri].n}, com <b>um toque</b> de ${MR33E[toq].n}. Pense em ${ped[1]}.`, 5.5, () => etapa(g));
    },
  };
  const ET = [["f", "Escolha o frasco."], ["c", "Agora a cor."], ["s", "O selo do rótulo."], ["t", "O nome da marca."], ["fr", "E a frase da campanha."]];
  const etapa = (g) => {
    if (g.n >= 5) return vitrine(g);
    const [k, t] = ET[g.n],
      L = h7Sh([pri, toq, P(K.slice(2))]),
      txt = (e) => (k == "fr" ? `“${MR33E[e].t[1]}”` : mr33Foto(Object.assign({}, M, { [k]: e })) + `<span>${MR33E[e][k][0]}</span>`);
    g.mira = (i) => (g.prova = { [k]: L[i] });
    g.pede(`${t} <small>${MR33E[pri].n} + um toque de ${MR33E[toq].n}</small>`, L.map(txt), g.mini ? 15 : 8, (i) => {
      g.mira = null;
      g.prova = null;
      M[k] = L[i == null ? P([0, 1, 2]) : i];
      typeof fxShake == "function" && fxShake(1, 0.1);
      g.n++;
      g.diz(i == null ? "O relógio escolheu por você." : k == "t" ? `Nasce a <b>${MR33E[M.t].t[0]}</b>.` : "Encaixou na bancada.", 0.9, () => etapa(g));
    }, k == "fr" ? "" : "rostos");
  };
  const vitrine = (g) => {
    const v = Object.values(M),
      a = v.filter((x) => x == pri).length,
      b = v.filter((x) => x == toq).length,
      fora = 5 - a - b,
      un = h7Cl((a - 1) / 3, 0, 1),
      tq = b == 1 ? 1 : b == 2 ? 0.55 : b ? 0.2 : 0.3;
    g.segura("Hora de apresentar! <b>Segure</b> o pano e <b>solte</b> no dourado para revelar.", (q) => {
      g.Q = [un, un, tq, fora ? 0 : 1, q];
      un >= 0.7 ? g.ok.push("as peças contam a mesma história") : g.err.push("cada peça parece de uma marca diferente");
      b == 1 ? g.ok.push("o toque diferente ficou na medida") : g.err.push(b ? "o toque tomou conta do produto" : "faltou o toque que o cliente pediu");
      if (fora) g.err.push("usou uma peça que ninguém pediu");
      if (q >= 0.7) g.ok.push("apresentou como quem já vendeu");
      const nota = (un * 2 + tq + (fora ? 0 : 1) + q) / 5,
        n = Math.round(nota * fre.length);
      me.pose = 3;
      say(S.me, MR33E[M.fr].t[1], 1);
      fre.slice(0, n).forEach((e, k) => (e.tx = 206 + k * 26));
      g.reage(nota >= 0.75 ? "FORMOU FILA!" : nota >= 0.45 ? "Pararam para olhar" : "Passaram reto", nota >= 0.45);
      g.diz(`<b>${MR33E[M.t].t[0]}</b> chega à vitrine. ${n > 2 ? "Elas querem levar tudo." : n ? "Tem gente interessada." : "A rua está vazia."}`, 4.2, () => g.acaba(["Marca de sucesso", "Vendeu bem", "Encalhou"], { "Tudo combina": un * 100, "O toque": tq * 100, Apresentação: q * 100 }));
    });
  };
  p33(o, cb, D);
}

// =====================================================================================
// 5. TEATRO DE FANTOCHES (mini)
// =====================================================================================
const p34Sol33 = (X, x, y) => {
  for (let a = 0; a < 8; a++) F(X, x + Math.round(Math.cos(a * 0.785) * 14) - 1, y + Math.round(Math.sin(a * 0.785) * 14) - 1, 3, 3, "#ffb03a");
  F(X, x - 6, y - 8, 12, 16, "#ffd24a"), F(X, x - 8, y - 6, 16, 12, "#ffd24a"), F(X, x - 4, y - 2, 2, 2, "#8a5030"), F(X, x + 2, y - 2, 2, 2, "#8a5030"), F(X, x - 2, y + 2, 4, 1, "#8a5030");
};
const FT33 = [
  ["win", "Ela acabou de ganhar a prova. O que o boneco diz?"],
  ["bottom", "Ela caiu na berlinda. E agora?"],
  ["named", "Uma colega votou nela. Como ela responde?"],
];
// o boneco: feltro, lã, olhos de bola, boca de dobradiça e mãos na vareta. x,y = barra da roupa.
// op: { b boca 0–1, t tempo, v para onde olha (-1/1), sl peruca fora do lugar (0–1), tp temperamento, ag agito dos braços }
const FT33C = { longa: [0, 2, 8, 12, 13, 16, 22, 26, 27], curta: [7], bob: [1, 9, 18, 19, 20], pom: [3, 10, 15, 21], alto: [4, 5, 6, 23, 24, 25] };
function fan33(X, i, x, y, op) {
  const o = cQ(i).o || {},
    K = "#12031c",
    pele = OP.k[1][(o.k | 0) % OP.k[1].length],
    la = OP.wc[1][(o.wc | 0) % 20],
    pano = OP.oc[1][(o.oc | 0) % OP.oc[1].length],
    bat = OP.lc[1][(o.lc | 0) % OP.lc[1].length],
    som = OP.ec[1][(o.ec | 0) % OP.ec[1].length],
    ws = o.ws | 0,
    tipo = Object.keys(FT33C).find((k) => FT33C[k].includes(ws)) || "rabos",
    t = op.t || 0,
    v = op.v || 0,
    ab = Math.round(h7Cl(op.b || 0, 0, 1) * 9),
    ag = op.ag || 0,
    f = (a, b, w, h, c) => F(X, Math.round(x + a), Math.round(y + b), w, h, c),
    bola = (a, b, w, h, c) => { // retângulo de cantos comidos: parece almofada
      f(a + 3, b, w - 6, h, c), f(a + 1, b + 1, w - 2, h - 2, c), f(a, b + 3, w, h - 6, c);
    },
    // almofada redonda (superelipse): e = 2 é oval, 3+ vai ficando quadrada
    ov = (a, b, w, h, c, e) => {
      for (let j = 0; j < h; j++) {
        const u = Math.abs((j + 0.5) / (h / 2) - 1),
          m = Math.max(1, Math.round((w / 2) * Math.pow(1 - Math.pow(u, e || 2.4), 1 / (e || 2.4))));
        f(a + w / 2 - m, b + j, m * 2, 1, c);
      }
    },
    clara = shd(pele, 1), funda = shd(pele, -1),
    la1 = shd(la, 1), la2 = shd(la, -1);
  // cabelo de lã por trás do corpo
  const T = -33, // base do queixo
    cx = -21, lw = 42,
    fio = (a, b, h) => (f(a, b, 3, h, la), f(a + 2, b, 1, h, la2), f(a, b, 1, Math.min(h, 9), la1)),
    S0 = Math.round((op.sl || 0) * -26), SX = Math.round((op.sl || 0) * 16),
    cab = (fn) => (X.save(), X.translate(SX, S0), fn(), X.restore()),
    novelo = (px, py, z) => (ov(px - z - 1, py - z - 1, z * 2 + 2, z * 2 + 2, K, 2), ov(px - z, py - z, z * 2, z * 2, la, 2), f(px - z * 0.5, py - z * 0.5, z, 1, la1), f(px - z * 0.6, py + 1, z * 1.2, 1, la2), f(px - z * 0.3, py + z * 0.5, z * 0.8, 1, la2)),
    Tp = T - 42 - ab; // alto da cabeça
  cab(() => {
    if (tipo == "longa" || tipo == "bob") {
      const h = tipo == "longa" ? 66 : 42, w = tipo == "longa" ? 58 : 56;
      ov(-w / 2 - 1, Tp - 6, w + 2, h + 2, K, 3.4), ov(-w / 2, Tp - 5, w, h, la, 3.4);
      for (let k = 0; k < w / 4 - 2; k++) f(-w / 2 + 5 + k * 4, Tp + 8 + (k % 3) * 2, 1, h - 20 - (k % 3) * 4, k % 2 ? la2 : la1);
      // pontas em cachinhos
      for (let k = 0; k < 7; k++) novelo(-w / 2 + 5 + k * ((w - 10) / 6), Tp + h - 6 + (k % 2) * 2, 4);
    } else if (tipo == "pom") {
      for (let k = 0; k < 11; k++) { const q = Math.PI * 0.86 + (k / 10) * Math.PI * 1.28; novelo(Math.cos(q) * 25, T - 24 - ab + Math.sin(q) * 23, 9); }
    } else if (tipo == "rabos") {
      [-1, 1].forEach((d) => {
        for (let k = 3; k >= 0; k--) novelo(d * (25 + (k % 2) * 3), T - 30 - ab + k * 11, 9 - k);
        ov(d * 23 - 4, T - 41 - ab, 8, 7, K), ov(d * 23 - 3, T - 40 - ab, 6, 5, "#ff2ba0");
      });
    } else if (tipo == "alto") {
      // colmeia: rolos de lã cada vez menores
      [[0, 19], [-9, 16], [-17, 12], [-24, 8]].forEach(([b, z]) => (ov(-z - 1, Tp - 10 + b, z * 2 + 2, 14, K, 2.2), ov(-z, Tp - 9 + b, z * 2, 12, la, 2.2), f(-z * 0.7, Tp - 6 + b, z, 1, la1), f(-z * 0.6, Tp - 2 + b, z * 1.3, 1, la2)));
    }
  });
  // braços: vareta fina e luva de feltro
  [-1, 1].forEach((d) => {
    const m = Math.round(Math.sin(t * (ag ? 14 : 2.6) + d) * (ag ? 8 : 3)), hx = d * 27, hy = -27 - m;
    f(hx, hy + 6, 1, 40, "#d8d8e8");
    for (let k = 0; k < 5; k++) f(d * (15 + k * 2) - 3, -20 + Math.round(((hy + 22) * k) / 5), 7, 7, K);
    for (let k = 0; k < 5; k++) f(d * (15 + k * 2) - 2, -19 + Math.round(((hy + 22) * k) / 5), 5, 5, shd(pano, k % 2 ? 0 : -1));
    bola(hx - 5, hy - 4, 11, 11, K), bola(hx - 4, hy - 3, 9, 9, pele), f(hx - d * 6, hy - 1, 4, 4, K), f(hx - d * 5, hy, 3, 2, pele);
  });
  // corpo: saco de pano com costura, franzido e botões
  bola(-19, -28, 38, 34, K), bola(-18, -27, 36, 33, pano);
  for (let k = -14; k <= 14; k += 7) f(k, -20, 1, 26, shd(pano, -1));
  for (let k = 0; k < 6; k++) f(0, -22 + k * 5, 1, 3, "#fff6d0");
  [-16, -8].forEach((b) => (f(4, b, 5, 5, K), f(5, b + 1, 3, 3, "#ffd24a")));
  for (let k = 0; k < 9; k++) f(-18 + k * 4, -30 + (k % 2) * 2, 4, 6, k % 2 ? "#ffffff" : shd(pano, 1));
  // pescoço e queixo (a parte de baixo da dobradiça)
  f(-7, T - 3, 14, 7, K), f(-6, T - 3, 12, 6, funda);
  ov(cx + 3, T - 13, lw - 6, 14, K, 2.6), ov(cx + 4, T - 12, lw - 8, 12, pele, 2.6), f(-9, T - 3, 18, 1, funda);
  // dentro da boca
  f(cx + 5, T - 13 - ab, lw - 10, ab + 5, K);
  if (ab > 1) f(cx + 6, T - 12 - ab, lw - 12, ab + 3, "#7a0f2a"), ov(-8, T - 10 - Math.min(3, ab - 2), 16, 6, "#ff7a9a", 2);
  f(cx + 5, T - 11, lw - 10, 3, bat), f(cx + 7, T - 8, lw - 14, 1, shd(bat, -1));
  // cabeça: bola de feltro
  const H = T - 11 - ab;
  ov(cx - 2, H - 34, lw + 4, 37, K, 2.7), ov(cx - 1, H - 33, lw + 2, 35, pele, 2.7), ov(cx + 5, H - 32, lw - 16, 5, clara, 2);
  f(cx + 5, H - 2, lw - 10, 1, K), f(cx + 5, H - 1, lw - 10, 3, bat), f(cx + 9, H - 1, 9, 1, shd(bat, 1)), f(-3, H - 2, 2, 1, bat), f(1, H - 2, 2, 1, bat);
  for (let k = 0; k < 5; k++) f(cx + 1, H - 24 + k * 4, 1, 2, funda), f(cx + lw - 2, H - 24 + k * 4, 1, 2, funda);
  [-18, 10].forEach((a) => (ov(a, H - 12, 8, 7, "#ff7aa8", 2), f(a + 2, H - 10, 2, 1, "#ffc0d8")));
  ov(-5, H - 15, 10, 10, K, 2), ov(-4, H - 14, 8, 8, "#ff5f7e", 2), f(-2, H - 12, 2, 2, "#ffd0dc");
  // olhos de bola com pálpebra pintada e cílio de papel
  const pisca = Math.floor(t * 5) % 17 == 0;
  [-1, 1].forEach((d) => {
    const a = d * 9 - 7;
    ov(a - 1, H - 31, 16, 18, K, 2.3), ov(a, H - 30, 14, 16, "#ffffff", 2.3);
    if (!pisca) f(a + 5 + v * 3, H - 22, 5, 6, K), f(a + 6 + v * 3, H - 21, 2, 2, "#ffffff");
    for (let j = 0; j < (pisca ? 13 : 5); j++) { const m = j < 1 ? 3 : j < 3 ? 5 : 7; f(a + 7 - m, H - 30 + j, m * 2, 1, som); }
    f(a, H - (pisca ? 17 : 25), 14, 2, K);
    for (let k = 0; k < 3; k++) f(a + (d < 0 ? k * 4 : 2 + k * 4), H - 33 + (d < 0 ? k : 2 - k), 2, 4, K);
  });
  // sobrancelha conta o temperamento
  const sb = { debochada: [3, 0], vaidosa: [3, 0], misteriosa: [2, 0], dramática: [0, 3], doce: [0, 1] }[op.tp] || [1, 1];
  [-1, 1].forEach((d) => { for (let k = 0; k < 4; k++) f(d < 0 ? -17 + k * 3 : 14 - k * 3, H - 37 + Math.round(sb[1] + ((sb[0] - sb[1]) * k) / 3), 3, 2, K); });
  // franja e acessório por cima
  cab(() => {
    // franja redonda de fios
    for (let k = 0; k < 14; k++) { const a = cx + k * 3, u = Math.abs(k - 6.5) / 6.5, tp = Math.round(u * u * u * 9); f(a - (k ? 0 : 1), H - 39 + tp, k == 13 ? 4 : 3, 9, K); }
    for (let k = 0; k < 14; k++) { const u = Math.abs(k - 6.5) / 6.5, tp = Math.round(u * u * u * 9); fio(cx + k * 3, H - 38 + tp, 6 + ((k * 5) % 3) + (u > 0.8 ? 4 : 0)); }
    if (o.ac == 1 || o.ac == 2) f(-12, H - 46, 24, 9, K), f(-11, H - 41, 22, 3, "#ffd24a"), [-11, -2, 7].forEach((a) => f(a, H - 45, 4, 5, "#ffd24a")), f(-1, H - 40, 2, 2, "#e0103a");
    else if (o.ac) ov(5, H - 43, 10, 10, K, 2), ov(14, H - 43, 10, 10, K, 2), ov(6, H - 42, 8, 8, "#ff2ba0", 2), ov(15, H - 42, 8, 8, "#ff2ba0", 2), ov(12, H - 40, 5, 5, "#ffd0ea", 2);
  });
}
const FT33F = {};
const fan33Foto = (i) => {
  if (!FT33F[i + JSON.stringify(cQ(i).o)]) {
    const c = document.createElement("canvas");
    (c.width = 84), (c.height = 104);
    fan33(c.getContext("2d"), i, 42, 104, { b: 0.4, tp: psT(i), t: 0.3 });
    FT33F[i + JSON.stringify(cQ(i).o)] = c.toDataURL();
  }
  return `<img class="p33-fan" src="${FT33F[i + JSON.stringify(cQ(i).o)]}" alt="">`;
};
function gFantoche33(o, cb) {
  o = o || {};
  const ot = p33Outras(5);
  let al = null,
    par = null;
  const plat = [S.me, ...ot].slice(0, 4).map((i, k) => qE(i, { x: [40, 18, 280, 302][k], y: [138, 130, 138, 130][k], dir: k < 2 ? 2 : 1, fixed: 1, tag: 1 }));
  const D = {
    k: "fantoche33", v: "fantoche", ti: o.title || "Teatro de Fantoches!", sub: "Teatro de Fantoches", cor: "#ffb03a", sk: "atu",
    ents: plat,
    monta: (g) => ((g.sb = 0), (g.boca = 0)),
    bg(X) {
      F(X, 0, 0, 320, 192, "#24123a");
      p33Tabua(X, 128, 64, "#3a1c30", "#43223a");
      for (let y = 0; y < 128; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < 320; x += 16) F(X, x, y, 2, 2, "#3a2058");
      // a barraca: telhadinho listrado, moldura e palco pequeno
      F(X, 64, 20, 192, 124, "#12031c"), F(X, 66, 22, 188, 120, "#1f5a6a");
      F(X, 74, 26, 172, 98, "#8ad0d8");
      for (let k = 0; k < 9; k++) F(X, 92 + k * 17, 40 + (k * 13) % 34, 2, 2, "#d8f4f8");
      p34Sol33(X, 226, 48);
      [[88, 50], [150, 40], [176, 66]].forEach(([x, y]) => (F(X, x, y, 22, 5, "#ffffff"), F(X, x + 5, y - 4, 11, 4, "#ffffff")));
      for (let x = 74; x < 246; x++) F(X, x, 112 - Math.round(Math.sin(x / 14) * 5), 1, 20, "#4a9a5a");
      for (let k = 0; k < 13; k++) { const c = k % 2 ? "#fff0d8" : "#e0304a"; F(X, 60 + k * 16, 6, 16, 14, c), F(X, 62 + k * 16, 20, 12, 4, c), F(X, 65 + k * 16, 24, 6, 2, c); }
      F(X, 60, 4, 208, 2, "#12031c"), F(X, 60, 6, 208, 2, "#ffffff55");
    },
    top(X, t, W, g) {
      const sobe = Math.round((1 - g.sb) * 100), br = g.ph == "briga", bal = Math.round(Math.sin(t * 3) * 1);
      const gx = br || g.brq != null ? 14 : 0, golpe = br && g.tt - (g.ult9 || -9) < 0.12;
      if (al != null) fan33(X, al, (par != null ? 118 : 160) + gx + (golpe ? 7 : 0), 130 + sobe + bal, { b: g.boca > 0 ? 1 : br ? 0.6 : 0, t, v: par != null ? 1 : 0, tp: psT(al), ag: br });
      if (par != null) fan33(X, par, 202 - gx + (golpe ? 6 : 0), 130 + sobe - bal, { b: (g.fp > 0 && Math.floor(t * 8) % 2) || golpe ? 1 : 0, t: t + 2, v: -1, tp: psT(par), ag: br, sl: g.sl || 0 });
      if (golpe) ntext(X, "PAF!", 160, 58, 9, "#ffe04a", "#e0103a"), [[-8, 0], [8, 2], [0, -6], [0, 8]].forEach(([a, b]) => F(X, 160 + a, 76 + b, 3, 3, "#ffffff"));
      // cortinas e a beirada do palco, sempre na frente dos bonecos
      p33Cort(X, 66, 16, 26, 116, "#b01f3a"), p33Cort(X, 238, 16, 26, 116, "#b01f3a");
      F(X, 66, 84, 16, 3, "#ffd24a"), F(X, 238, 84, 16, 3, "#ffd24a");
      F(X, 58, 126, 204, 66, "#12031c"), F(X, 60, 128, 200, 64, "#8a4a26"), F(X, 60, 128, 200, 3, "#d08a4a");
      for (let k = 0; k < 10; k++) F(X, 60 + k * 20, 131, 1, 61, "#6a3418");
      [90, 160, 230].forEach((x) => estrela33((c, a, b, w, h) => F(X, a, b, w, h, c), x, 137, "#ffd24a"));
    },
    tecla(g, k) {
      if (g.ph != "briga") return 0;
      const l = { arrowleft: -1, arrowright: 1 }[p33Tecla(k)];
      if (!l) return 0;
      if (l != g.bl && g.bn < 26) (g.bl = l), g.bn++, (g.ult9 = g.bn % 2 ? g.tt : g.ult9), snd(g.bn % 2 ? "hit" : "tick");
      return 1;
    },
    passo(g, dt) {
      g.sb = Math.min(1, g.sb + (al != null ? dt * 2.6 : 0));
      if (g.fp > 0) g.fp -= dt;
      if (g.ph != "briga") return;
      const a = g.bn / 26;
      g.sl += ((a >= 1 ? 1 : a * 0.35) - g.sl) * Math.min(1, dt * 9);
      g.tempo((g.bt9 -= dt) / 6);
      if (a >= 1 && !g.vo) (g.vo = 1), (g.bt9 = Math.min(g.bt9, 0.9)), fxShake(3, 0.2);
      if (g.bt9 <= 0) fimBriga(g);
    },
    abre(g) {
      if (!ot.length) return g.acaba(["", "", ""], {});
      const L = ot.slice(0, 3);
      g.passos = g.mini ? 3 : 4;
      g.n = 0;
      g.cs = h7Sh(FT33);
      g.mira = (i) => al !== L[i] && ((al = L[i]), (g.sb = 0));
      g.pede("O baú abriu! Qual colega vira seu fantoche?", L.map((i) => `${fan33Foto(i)}<span>${h7Esc(cNm(i).split(" ")[0])}<small>${psT(i)}</small></span>`), 20, (i) => {
        g.mira = null;
        al = L[i == null ? 0 : i];
        g.sb = 0;
        const r = ot.filter((x) => x != al);
        if (r.length) par = P(r);
        g.rit = [];
        g.diz(`Você é <b>${h7Esc(cNm(al))}</b>. Fale como ela: <b>${psT(al)}</b>.`, 3, () => cena(g));
      }, "rostos");
    },
  };
  // o encerramento: tapa de pano até a peruca da outra voar
  const briga = (g) => {
    say(al, "Ei, devolve o meu boneco!", 1);
    g.diz("Os bonecos se estranharam! <b>Alterne ← → e arranque a peruca de lã!</b>", 2.4, () => {
      for (const k in BUB) delete BUB[k];
      g.bn = 0;
      g.bl = 0;
      g.bt9 = 6;
      g.sl = 0;
      g.teclas(["arrowleft", "arrowright"], "Tapa de pano!");
      g.ph = "briga";
    });
  };
  const fimBriga = (g) => {
    g.ph = "x";
    g.brq = h7Cl(g.bn / 26, 0, 1);
    p33Q(g, g.brq, "venceu a briga de pano", "apanhou de um boneco");
    plat.forEach((e) => (e.pose = g.brq >= 0.6 ? 3 : 0));
    g.reage(g.brq >= 0.95 ? "A PERUCA VOOU!" : g.brq >= 0.5 ? "Que surra de feltro!" : "Apanhou de pano", g.brq >= 0.5);
    g.n++;
    g.diz(g.brq >= 0.95 ? "Só sobrou o feltro. A plateia está de pé." : "Fecha a cortina, antes que rasgue alguma coisa!", 2.4, () => cena(g));
  };
  const cena = (g) => {
    if (g.n == g.passos - 1 && par != null && g.brq == null) return briga(g);
    if (g.n >= g.passos || par == null && g.n == g.passos - 1) {
      const f = g.Q.slice(0, g.rit.length * 2).filter((_, i) => i % 2 == 0),
        r = g.rit,
        md = (L) => (L.reduce((a, b) => a + b, 0) / Math.max(1, L.length)) * 100;
      if (S.rel && S.rel[al] != null) S.rel[al] = h7Cl(S.rel[al] + (md(f) >= 70 ? 15 : -8), 0, 1000);
      return g.acaba(["O boneco roubou a cena", "Deu para reconhecer", "Só um pano falante"], Object.assign({ Imitação: md(f), "Boca no tempo": md(r) }, g.brq != null ? { "Briga de pano": g.brq * 100 } : {}));
    }
    const [k, t] = g.cs[g.n],
      tp = psT(al),
      nm = par != null ? cNm(par).split(" ")[0] : "amiga",
      F0 = (x) => P((PSN[x] || PSN.doce)[k] || PSN.doce[k]).split("{n}").join(nm).split("{me}").join(nm),
      out = h7Sh(Object.keys(PSN).filter((x) => x != tp && PSN[x][k])).slice(0, 2),
      ops = h7Sh([[F0(tp), 1], [F0(out[0]), 0.35], [F0(out[1]), 0.25]]);
    g.fp = 1.6;
    g.pede(t, ops.map((x) => x[0]), 15, (i) => {
      const q = i == null ? 0 : ops[i][1];
      p33Q(g, q, "pegou o jeito de falar da colega", "o boneco falou como outra pessoa");
      if (i == null) return (g.Q.push(0), g.rit.push(0), g.reage("O boneco dormiu", 0), (g.n++, g.diz("A plateia espera…", 1.4, () => cena(g))));
      const fala = ops[i][0],
        n = h7Cl(Math.round(fala.split(/\s+/).length / 1.6), 4, g.mini ? 5 : 7);
      g.batida(`“${h7Esc(fala)}” <small>Aperte em cada marca para mexer a boca.</small>`, n, (r) => {
        p33Q(g, r, "mexeu a boca do boneco no tempo", "a boca não acompanhou a fala");
        g.rit.push(r);
        plat.forEach((e) => (e.pose = q == 1 && r >= 0.6 ? 3 : 0));
        g.reage(q == 1 ? (r >= 0.6 ? "É ELA TODINHA!" : "A frase é dela!") : "Quem é essa?", q == 1);
        g.fp = 1.2;
        g.n++;
        g.diz(q == 1 ? `${h7Esc(cNm(al).split(" ")[0])} esconde o rosto na plateia, rindo.` : `${h7Esc(cNm(al).split(" ")[0])}: “Eu nunca falaria isso!”`, 2.3, () => (plat.forEach((e) => (e.pose = 0)), cena(g)));
      });
    }, "lg");
  };
  p33(o, cb, D);
}

// ---------- registro ----------
{
  GAMES.veneno7 = gBiblio33;
  GAMES.comercial7 = gPubli33;
  GAMES.marca7 = gMarca33;
  GAMES.fantoche33 = gFantoche33;
  const K3 = [["mouse ou 1–3", "responder"], ["segure E", "soltar no dourado"]],
    lim = (k, x) => (MG4S[k] = Object.assign({}, MG4S[k] || { cat: "atuacao", demo: "comedia7" }, x));
  lim("veneno7", { n: "A Biblioteca", ic: "📚", vk: "p33biblio", go: "ABRE O LIVRO!", obj: "Leia as colegas com humor, sem maldade.", r: ["Escolha quem ler e veja o temperamento dela.", "A boa leitura é sobre ela. Ofensa não é piada.", "Segure os óculos e solte no dourado."], k: K3, rk: ["Leitura de cinema", "Leu bem", "Livro devolvido"] });
  lim("comercial7", { n: "Publi ao Vivo", ic: "📱", vk: "p33publi", go: "AO VIVO!", obj: "Venda numa live sem tirar o produto do quadro.", r: ["Mantenha o produto dentro da marca o tempo todo.", "O chat pergunta: responda vendendo.", "Se algo der errado, resolva ao vivo."], k: [["← →", "centralizar o produto"], ["1–3 ou mouse", "responder ao chat"]], rk: ["Esgotou", "Vendeu bem", "Encalhou"] });
  lim("marca7", { n: "Lance sua Marca", ic: "💄", vk: "p33marca", go: "LANÇA A MARCA!", obj: "Monte um produto com a cara do pedido.", r: ["O pedido tem um estilo principal e um toque de outro.", "Um toque é UMA peça: mais que isso, bagunça.", "Revele a vitrine no dourado."], k: K3, rk: ["Marca de sucesso", "Vendeu bem", "Encalhou"] });
  lim("fantoche33", { n: "Teatro de Fantoches", ic: "🧸", cat: "atuacao", vk: "p33fant", go: "ABRE A CORTINA!", obj: "Faça o fantoche da colega falar como ela.", r: ["Escolha a colega e lembre do jeito dela.", "Só uma frase é a cara dela.", "Mexa a boca do boneco nas marcas."], k: [["mouse ou 1–3", "escolher a frase"], ["E", "mexer a boca"]], rk: ["Roubou a cena", "Deu para reconhecer", "Só um pano falante"] });
  SYFAM.fantoche33 = "fala";
  SKMAP.fantoche33 = ["atu", "mais tempo para responder e marcas mais largas"];
  SKMAP.veneno7 = SKMAP.comercial7 = ["hum", "mais tempo para responder e mais controle"];
  SKMAP.marca7 = ["cos", "mais tempo para montar e revelação mais fácil"];
  GFX_TALKGAMES.add("fantoche33");
  const TX = {
    veneno7: ["A Biblioteca: escolha uma colega, ache a leitura dela e segure a pausa.", ["leitura", "pausa dramática"], "O temperamento da colega entrega a piada certa. Ofensa pura derruba a nota e a amizade."],
    comercial7: ["Publi ao Vivo: produto no quadro e respostas para o chat, ao mesmo tempo.", ["chat", "enquadramento"], "Toques curtos em ← → seguram melhor o produto do que apertar sem parar."],
    marca7: ["Linha de Produto: frasco, cor, selo, nome e frase para um pedido.", ["tudo combina", "o toque", "apresentação"], "Escolha cedo onde vai o toque diferente. O resto é todo do estilo principal."],
    fantoche33: ["Teatro de Fantoches: qual frase é dela? E a boca no tempo.", ["imitação", "boca no tempo"], "Preste atenção no jeito das colegas durante a semana: é ele que cai na prova."],
  };
  if (typeof G9T != "undefined") Object.assign(G9T, TX);
  const gh0 = GH;
  GH = function (k) {
    return TX[k] ? TX[k][0] : gh0.apply(this, arguments);
  };
  // episódio novo da temporada
  const e = { t: "Teatro de Fantoches", tag: "Cada uma controla o boneco de uma colega", d: "Tirem uma colega do baú e façam o fantoche dela falar, reagir e aprontar como ela.", w: { hum: 0.45, atu: 0.4, pas: 0.15 }, rw: { cos: 0.35, pas: 0.35, atu: 0.3 }, run: "Camp", mi: { n: "A Biblioteca", d: "Leia as colegas com a piada certa e segure a pausa.", o: ["hum", "atu", "lip"] }, mk: ["veneno7", { v: "veneno" }], xk: ["fantoche33", {}] };
  // a Biblioteca é mini challenge: o episódio dela não é mais sorteado (temporadas salvas que já o têm seguem)
  PV21OFF.add("Veneno na Língua");
  if (!EPOOL.some((x) => x.t == e.t)) (e._sy0 = { mk: e.mk, xk: e.xk, mi: e.mi }), EPOOL.push(e);
}

// ---------- textos da semana, passo a passo da Tina e demonstração do cartão ----------
{
  const f = t25F;
  Object.assign(TUT25, {
    veneno7: [
      { ic: "📚", t: "Ler não é ofender", v: f(["🎯", "escolha a colega"], "→", ["📖", "ache a piada DELA", 1]), d: ["O temperamento dela dá a pista.", "Ofensa derruba a nota <b>e</b> a amizade."] },
      { ic: "👓", t: "Abaixe os óculos", v: f(["⌨️", "segure E"], "→", ["🟨", "solte no dourado", 1]), d: ["A pausa faz a piada. Nem cedo, nem tarde."] },
    ],
    comercial7: [
      { ic: "📱", t: "Produto no quadro", v: t25KS(["←", "puxa"], ["→", "empurra"]), d: ["A sua mão balança: use as setas para manter o produto <b>dentro da marca</b>."] },
      { ic: "💬", t: "O chat não espera", v: t25KS(["1", "resposta"], ["2", "resposta"], ["3", "resposta"]), d: ["Responda com <b>1, 2, 3</b> ou com o mouse, sem largar o produto.", "Boa resposta traz gente para a live."] },
    ],
    marca7: [
      { ic: "🧴", t: "O pedido", v: f(["👑", "4 peças: principal"], "→", ["⚡", "UM toque", 1]), d: ["O cliente pede um estilo e um toque de outro.", "Quatro peças no principal, <b>uma</b> no toque."] },
      { ic: "🎀", t: "A revelação", d: ["Passe o mouse ou as setas: o produto muda na vitrine.", "No fim, <b>segure E</b> e solte no dourado."] },
    ],
    fantoche33: [
      { ic: "🧸", t: "De quem é a frase?", v: f(["💬", "três frases"], "→", ["🧸", "uma é dela", 1]), d: ["Você controla o boneco de uma colega.", "Escolha o que <b>ela</b> diria."] },
      { ic: "👄", t: "Mexa a boca", v: f(["┃", "o risco passa"], "→", ["⌨️", "E em cada marca", 1]), d: ["Aperte <b>E</b> quando o risco cruzar cada marca."] },
    ],
  });
  ["comedia7", "veneno7", "comercial7", "marca7"].forEach((k) => T25SKIP.delete(k));
  Object.assign(T25NM.Principais, { comedia7: ["🎭", "Show de Imitações"], veneno7: ["📚", "A Biblioteca"], comercial7: ["📱", "Publi ao Vivo"], marca7: ["💄", "Lance sua Marca"], fantoche33: ["🧸", "Teatro de Fantoches"] });
  EQ16F["Teatro de Fantoches"] = ["ind", "Um boneco, uma mão: a sua."];
  EQ16F["Comercial de TV"] = ["hib", "A campanha é da equipe, mas cada uma segura o seu bloco ao vivo."];
  Object.assign(P17["Comercial de TV"], { f: "Esqueçam o estúdio. Hoje o comercial é ao vivo, do celular.", p: [["🧴", "Escolher o produto"], ["🎯", "Manter o produto no quadro"], ["💬", "Responder ao chat vendendo"]], t: "O chat não espera ninguém.", x: "Falar bonito com o produto fora da tela." });
  Object.assign(P17["Lance sua Marca"], { p: [["📝", "Ler o pedido do cliente"], ["🧴", "Montar a embalagem"], ["🎀", "Revelar na vitrine"]] });
  P17["Teatro de Fantoches"] = Object.assign({}, P17["Veneno na Língua"], { c: "#ffb03a", f: "Tem um baú de bonecos ali. Todos parecem com alguém desta sala. Azar de alguém.", p: [["🧸", "Tirar uma colega do baú"], ["💬", "Achar a frase que é dela"], ["👄", "Mexer a boca no tempo"]], t: "Três cenas curtas.", x: "O boneco falar igual a você." });

  if (typeof M4DEMO != "undefined" && typeof M4F == "function") {
    const barra = (X, u, bt) => (M4F(X, 40, 6, 90, 8, "#12031c"), bt ? [0.25, 0.5, 0.75].forEach((b) => M4F(X, 40 + b * 88, 6, 3, 8, u > b ? "#3ddc97" : "#ffd24a")) : (M4F(X, 104, 6, 14, 8, "#ffd24a"), M4F(X, 41, 8, Math.round(70 * u), 4, "#ff5fa8")), bt && M4F(X, 40 + u * 88, 4, 2, 12, "#ffffff"));
    const cartas = (X, s) => [0, 1, 2].forEach((k) => (M4F(X, 34 + k * 36, 5, 30, 14, "#12031c"), M4F(X, 35 + k * 36, 6, 28, 12, k == s ? "#ffd24a" : "#4a1a6e"), M4F(X, 39 + k * 36, 10, 20, 2, k == s ? "#7a0f4a" : "#c9b0e0"), M4F(X, 39 + k * 36, 13, 13, 2, k == s ? "#7a0f4a" : "#c9b0e0")));
    const duas = (X, t, a) => ((a = t % 5), a < 2.6 ? cartas(X, a > 1.4 ? 1 : -1) : barra(X, Math.min(1, (a - 2.6) / 1.5)), a);
    M4DEMO.p33b = (X, t, c) => {
      m4Stage(X, c);
      const a = duas(X, t);
      m4Q(X, 0, 54, 90, 0), m4Q(X, a > 4.1 ? 3 : 0, 112, 90, 0), M4F(X, 38, 72, 32, 4, "#a06840"), M4F(X, 44, 68, 20, 4, "#f4ecd8");
      return a < 2.6 ? 0 : 1;
    };
    M4DEMO.p33c = (X, t, c) => {
      m4Stage(X, c);
      const x = Math.round(Math.sin(t * 1.7) * 12);
      M4F(X, 58, 2, 52, 92, "#12031c"), M4F(X, 60, 4, 48, 88, "#c8a0d8"), m4Q(X, 0, 84, 112, 0), M4F(X, 74, 20, 20, 1, "#7dffb0"), M4F(X, 74, 46, 20, 1, "#7dffb0"), M4F(X, 78 + x, 24, 12, 18, "#ff5fa8"), M4F(X, 79 + x, 31, 10, 4, "#ffffff");
      for (let k = 0; k < 3; k++) M4F(X, 116, 50 + k * 12 - (Math.floor(t * 3) % 3), 30 + ((k * 7) % 14), 7, "#12031c");
      return 0;
    };
    M4DEMO.p33d = (X, t, c) => {
      m4Stage(X, c);
      const E = Object.keys(MR33E), n = Math.floor(t / 1.1) % 5, m = {};
      ["f", "c", "s", "t"].slice(0, n).forEach((k) => (m[k] = E[1]));
      M4F(X, 52, 84, 64, 8, "#ffffff"), mr33Desenha(X, 84, 84, m);
      return n < 4 ? 0 : 1;
    };
    M4DEMO.p33e = (X, t, c) => {
      m4Stage(X, c);
      const a = t % 5;
      a < 2.4 ? cartas(X, a > 1.3 ? 1 : -1) : barra(X, Math.min(1, (a - 2.4) / 2.4), 1);
      m4Q(X, 0, 66, 96, 0), m4Q(X, 0, 104, 96, 0), M4F(X, 20, 66, 128, 30, "#8a4a26"), M4F(X, 20, 66, 128, 3, "#d08a4a"), M4F(X, 20, 20, 12, 48, "#b01f3a"), M4F(X, 136, 20, 12, 48, "#b01f3a");
      return a < 2.4 ? 0 : 1;
    };
    [["veneno7", "b"], ["comercial7", "c"], ["marca7", "d"], ["fantoche33", "e"]].forEach(([k, d]) => (MG4S[k].demo = "p33" + d));
  }
}

// ---------- durante a prova, só a prova ----------
// Energia, moral, fama e as abas não servem para nada enquanto se joga: a barra de baixo sai e o palco cresce.
{
  const w0 = world;
  world = function (c) {
    const r = w0.apply(this, arguments),
      el = document.getElementById("game"),
      on = !!(c && c.kind == "game");
    if (el && el.classList && el.classList.contains("jogo33") !== on) {
      el.classList.toggle("jogo33", on);
      window.dispatchEvent && window.dispatchEvent(new Event("resize"));
    }
    return r;
  };
}
