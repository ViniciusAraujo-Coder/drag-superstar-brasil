// 6.0 · O CANAL (ver DEVELOPMENT_LOG.md)
// =====================================================================
// Leva a linguagem da videoteca para o jogo inteiro. Cada tela interna é um programa do mesmo canal.
//  1 letreiros   títulos viram lettering de pixel, nas fontes das capas
//  2 moldura     cenário vivo, seta de voltar fixa e título no topo (#cxbar), vidro da TV
//  3 vinhetas    passagem temática ao abrir Hall da Fama, Conquistas, Manual e Músicas
//  4 Hall da Fama · 5 Conquistas · 6 Manual · 7 Ajustes · 8 Zerar, Músicas, Modo Madame
// Nada aqui muda regra, save ou requisito: só a apresentação (as funções de dados são as de sempre).
// =====================================================================
(() => {
  const X8 = window.PXB8 || {},
    V = (window.VT && VT.X) || {},
    esc = V.esc || String,
    UP = (s) => X8.up(s),
    has = !!(X8.T && typeof MutationObserver != "undefined" && typeof document != "undefined" && document.createElement("canvas").getContext),
    cv = (w, h, fn) => {
      const c = X8.cv(w, h),
        g = c.getContext("2d", { willReadFrequently: true });
      g.imageSmoothingEnabled = false;
      fn && fn(g);
      return c;
    };

  // ================= 1. LETREIROS =================
  const LT = {
    ouro: { f: "Abril Fatface", r: ["#fffbe0", "#ffd24a", "#c47a12", "#ffe680"], o: "#1a0a05", x: "#6a3208" },
    rosa: { f: "Shrikhand", r: ["#ffffff", "#ffc9f6", "#ff5ad8"], o: "#14031f", x: "#6a0a5a" },
    placa: { f: "Bungee", r: ["#fff6c8", "#ffd24a", "#ff9f1a"], o: "#14031f", x: "#7a1060" },
    tv: { f: "Audiowide", r: ["#ffffff", "#bfe6ff"], o: "#000a3a", x: "#0a2a9a" },
    papel: { f: "Abril Fatface", r: ["#e8203a", "#b01030"], o: "#f4efe4", x: "#d8cdb4" },
    gelo: { f: "Berkshire Swash", r: ["#fffbe0", "#bfffe6", "#2fd4c4"], o: "#04141a", x: "#0a5a5a" },
  };
  const EMO = /^[\s]*((?:[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D\u{1F1E6}-\u{1F1FF}]|[✕✖▶◀])+)\s*/u;
  // desenha um texto curto como letreiro; w é a largura máxima em pixels da tela
  function sign(txt, T, h, w, z) {
    const c = V.clone(V.fit(txt, T, Math.max(24, Math.floor(w / z)), h));
    c.className = "cxt";
    c.style.zoom = z;
    return c;
  }
  // títulos do jogo (h2, h3, .dhd…) viram letreiro; o texto continua no HTML, para leitura de tela e para o código
  function inkify(root) {
    if (!has || !root) return;
    root.querySelectorAll("h2,h3,.dhd,.tc-in b,.atl-t > b,.cxh").forEach((el) => {
      if (el.closest("#mg,.cx-no,.atl-tip")) return;
      const was = el.querySelector("canvas.cxt");
      if (was) {
        if (was._cx) return;
        was.remove(); // HTML reescrito: o canvas voltou vazio
        const old = el.querySelector(".cx-sr");
        if (old) old.replaceWith(old.textContent);
      }
      const n = [...el.childNodes].find((x) => x.nodeType == 3 && x.textContent.trim());
      if (!n) return;
      const raw = n.textContent.trim(),
        m = EMO.exec(raw),
        txt = (m ? raw.slice(m[0].length) : raw).replace(/\s+/g, " ").trim(),
        big = el.matches("h2,.tc-in b,.cxh");
      if (!txt) return;
      const W = Math.max(140, ((el.matches(".ph .dhd") ? el.parentElement.clientWidth - 420 : el.clientWidth) || (el.parentElement || A).clientWidth || 300) - (m ? 44 : 10)),
        z = 2,
        small = !big || A.contains(el) && GMODE == "dock",
        T = el.matches(".tc-in b") || small ? LT.placa : LT.rosa,
        h = !small ? 26 : 15;
      // texto comprido demais fica na fonte de texto: letreiro espremido não se lê
      if (txt.length * (small ? 8.2 : 9) * z > W) return el.classList.add("cx-tx");
      const c = sign(txt, T, h, W, z),
        sr = document.createElement("span");
      c._cx = 1;
      c.setAttribute("aria-hidden", "true");
      sr.className = "cx-sr";
      sr.textContent = raw;
      const bits = [sr];
      if (m) {
        const i = document.createElement("i");
        i.className = "cx-em";
        i.setAttribute("aria-hidden", "true");
        i.textContent = m[1];
        bits.push(i);
      }
      bits.push(c);
      n.replaceWith(...bits);
      el.classList.remove("cx-tx");
      el.classList.add("cxk");
    });
  }

  // ================= 2. MOLDURA DAS TELAS INTERNAS =================
  // telas antigas são reconhecidas pelo título; as novas trazem data-k, data-t, data-back…
  const PG0 = { th: 4, T: LT.rosa, o: "NO AR" },
    SCR = [
      [/^\W*All Stars/, { k: "as", th: 1, T: LT.placa, o: "ESPECIAL" }],
      [/Modo Madame|Montar o elenco|Importar do Hall|Temporadas da Madame|Desempenho/, { k: "mm", th: 11, T: LT.rosa, o: "ESPECIAL" }],
      [/Escolha sua queen/, { k: "pick", T: LT.rosa, o: "ELENCO" }],
      [/Sala de Jogos/, { k: "arc", th: 8, T: LT.placa, o: "FLIPERAMA" }],
      [/Ranking/, { k: "rank", T: LT.ouro, o: "PLACAR" }],
      [/Histórico/, { k: "dos", T: LT.gelo, o: "ARQUIVO" }],
      [/Fim da jornada/, { k: "fim", T: LT.gelo, o: "REC" }],
      [/Fim de temporada|Superstar/, { k: "fim", T: LT.ouro, o: "FINAL" }],
    ];
  const BACK = /^\W*(voltar|menu$|cancelar|menu da madame)/i,
    LEAVE = /title\(\)|hofV\(|allst\(|mmHome\(|mmSetup\(|shw\(|werk\(|MM\.bk|mmEp\(|mmNext\(|mmFinal\(/,
    CX = (window.CX = { k: null, th: null, LT, back: null });
  let bar, bg, crt;
  const seasonTh = () => {
    try {
      return VT.theme != null ? VT.theme : S && S.qs ? V.themeOf(S) : 4;
    } catch (e) {
      return 4;
    }
  };
  function build() {
    const G0 = $("#game");
    bg = document.createElement("canvas");
    bg.id = "cxbg";
    bar = document.createElement("header");
    bar.id = "cxbar";
    bar.innerHTML = `<button type=button class=cx-bk aria-label="Voltar" title="Voltar (Esc)"><i aria-hidden=true></i><span>Voltar</span></button><div class=cx-tt></div><span class=cx-os aria-hidden=true></span>`;
    crt = document.createElement("div");
    crt.id = "cxcrt";
    [bg, bar, crt].forEach((e) => {
      e.hidden = true;
      G0.appendChild(e);
    });
    bar.querySelector(".cx-bk").onclick = () => back();
  }
  function back() {
    const b = CX.back;
    if (!b || VT.busy()) return false;
    sfx("zap");
    b();
    return true;
  }
  // Esc numa tela interna volta; só abre os ajustes quando não há para onde voltar (settings.js pergunta aqui)
  CX.esc = () => GMODE == "full" && !!CX.back && (back(), true);
  const evalBack = (js) => () => new Function(js)();
  function sync() {
    if (!has || !bar) return;
    const G0 = $("#game");
    if (GMODE != "full") {
      if (CX.k != null) {
        CX.k = CX.sig = null;
        CX.back = null;
        bar.hidden = bg.hidden = crt.hidden = true;
        delete G0.dataset.cx;
      }
      if (GMODE == "dock") inkify(A);
      return;
    }
    // etapas com palco próprio (ateliê, minijogo): ficam fora da moldura
    const own = A.querySelector(".atl,#mg,.mx7t"),
      root = A.querySelector(".cx[data-k]"),
      h = A.querySelector("h2,.dhd,.cu4"),
      ht = h ? (h.classList.contains("cu4") ? "Criar queen" : h.textContent.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim()) : "";
    if (!h && !root && !own) return;
    let d;
    if (root) d = { k: root.dataset.k, t: root.dataset.t, o: root.dataset.o, th: root.dataset.th != null ? +root.dataset.th : null, T: LT[root.dataset.l] || LT.rosa, bk: root.dataset.back };
    else if (own) d = { k: "jogo" };
    else {
      const s = SCR.find((x) => x[0].test(h.textContent));
      d = Object.assign({}, PG0, h.classList.contains("cu4") ? { k: "cria", th: 8, T: LT.rosa, o: "CAMARIM" } : s ? s[1] : { k: "x" });
      d.t = ht.replace(/^Modo Madame Lantejoula · /, "");
      if (!s || s[1].th == null) d.th = d.k == "cria" ? 8 : seasonTh();
      if (d.k != "cria") h.classList.add("cx-up"); // o título subiu para a barra
    }
    if (d.th == null) d.th = seasonTh();
    // um só "voltar": o botão do fim da página sai e a seta do topo faz o trabalho dele
    CX.back = d.bk ? evalBack(d.bk) : null;
    if (!root)
      A.querySelectorAll("button[onclick]").forEach((b) => {
        if (!BACK.test(b.textContent.replace(/[←◀↩]/g, "").trim()) || !LEAVE.test(b.getAttribute("onclick"))) return;
        b.classList.add("cx-dup");
        if (!CX.back) CX.back = () => b.click();
      });
    // fim de temporada: a seta leva à videoteca (a temporada já está no Hall da Fama)
    if (d.k == "fim" && !CX.back && S && S.win != null) CX.back = () => window.title();
    const sig = [d.k, d.t, !!CX.back, innerWidth, VT.fonts].join("|"),
      nova = d.k != CX.k;
    G0.dataset.cx = d.k;
    bg.hidden = crt.hidden = d.k == "jogo";
    bar.hidden = d.k == "jogo" && !CX.back;
    if (sig != CX.sig) {
      CX.sig = sig;
      const tt = bar.querySelector(".cx-tt");
      tt.replaceChildren();
      if (d.t) {
        const c = sign(d.t, d.T, 25, innerWidth - 430, 2);
        c.setAttribute("role", "img");
        c.setAttribute("aria-label", d.t);
        tt.appendChild(c);
      }
      bar.querySelector(".cx-bk").hidden = !CX.back;
      bar.querySelector(".cx-os").textContent = d.o || "";
    }
    CX.k = d.k;
    CX.th = d.th;
    CX.paper = d.k == "ajuda";
    G0.style.setProperty("--a", (SHW_ID[d.th] || SHW_ID[4]).a);
    if (nova) {
      CX.t0 = performance.now();
      A.scrollTop = 0;
      loop();
      if (CFG.motion) {
        A.classList.remove("cx-in");
        void A.offsetWidth;
        A.classList.add("cx-in");
      }
    }
    inkify(A);
  }
  // cenário da tela, escurecido para o conteúdo ser lido
  let raf = 0;
  function loop() {
    cancelAnimationFrame(raf);
    let last = 0,
      key = "";
    const tick = (ts) => {
      if (GMODE != "full" || bg.hidden) return;
      raf = requestAnimationFrame(tick);
      if (ts - last < 60) return;
      last = ts;
      const h = innerWidth < innerHeight ? 260 : 180,
        w = Math.max(60, Math.round((h * innerWidth) / Math.max(1, innerHeight))),
        k = [CX.th, w, h].join();
      const g = bg.getContext("2d"),
        st = k == key && !CFG.motion;
      if (st) return;
      key = k;
      if (bg.width != w || bg.height != h) {
        bg.width = w;
        bg.height = h;
      }
      const t = CFG.motion ? ts / 1000 : 3,
        s = V.scene(CX.th, w, h, Math.round(h * 0.6));
      g.globalAlpha = 1;
      g.drawImage(s.c, 0, 0);
      try {
        s.an && s.an(g, s.o, s.id, t, w / 2);
      } catch (e) {}
      g.globalAlpha = 1;
      const a = (performance.now() - CX.t0) / 1000;
      if (a < 0.25 && CFG.motion && CFG.fx) V.snow(g, w, h, t, 1 - a / 0.25);
    };
    raf = requestAnimationFrame(tick);
  }

  // ================= 3. VINHETAS DE PASSAGEM =================
  const ttl = (a, T, w, h) => V.logo({ ...T, ln: a }, w, h);
  const CARD = {
    // gavetas do arquivo correndo até a etiqueta certa
    hof: { f: () => hofV(), s: "shelf", d(g, u, w, h, m) {
      X8.F(g, "#160b06", 0, 0, w, h);
      const y0 = (1 - Math.pow(1 - Math.min(1, u / 0.6), 3)) * 900;
      for (let k = -1; k < 12; k++) {
        const y = k * 34 + (y0 % 34);
        for (let x = 0; x < 3; x++) {
          const X0 = x * (w / 3);
          X8.F(g, "#3a2010", X0 + 3, y, w / 3 - 6, 30);
          X8.F(g, "#5a3418", X0 + 3, y, w / 3 - 6, 2);
          X8.F(g, "#f4efe4", X0 + w / 6 - 22, y + 6, 44, 11);
          X8.text(g, "TEMP " + (((99 - k - Math.floor(y0 / 34) + x * 33) % 99) + 1), X0 + w / 6, y + 9, "#3a2010", 1, "center");
          X8.F(g, "#ffd24a", X0 + w / 6 - 8, y + 21, 16, 3);
        }
      }
      X8.haze(g, "#ffd24a", w / 2, h / 2, w * 0.4, h * 0.4, 0.35);
      m.t = m.t || ttl([["Hall", 1], ["da Fama", 1]], LT.ouro, w * 0.7, h * 0.5);
      X8.F(g, "#160b06", 0, h / 2 - m.t.height / 2 - 8, w, m.t.height + 16);
      g.drawImage(m.t, Math.round(w / 2 - m.t.width / 2), Math.round(h / 2 - m.t.height / 2));
    } },
    conq: { f: () => achV(), s: "win", d(g, u, w, h, m) {
      V.rays(g, w, h, u * 4, "#8a4a08", "#3a1a04");
      m.b = m.b || badge("crown1", true);
      const sx = Math.abs(Math.cos(u * 9)) * (1 - u) + u,
        bw = Math.max(4, Math.round(56 * 2 * Math.min(1, sx)));
      g.drawImage(m.b, Math.round(w / 2 - bw / 2), Math.round(h * 0.1), bw, 128);
      m.t = m.t || ttl([["Conquistas", 1]], LT.placa, w * 0.8, 34);
      g.drawImage(m.t, Math.round(w / 2 - m.t.width / 2), Math.round(h * 0.76));
      V.glints(g, w, h, u * 3, 30, "#fff6c8");
    } },
    // a capa do guia abre da direita para a esquerda
    ajuda: { f: () => ajuda(), s: "open", d(g, u, w, h, m) {
      X8.F(g, "#f4efe4", 0, 0, w, h);
      for (let y = 20; y < h; y += 12) X8.F(g, "#d8cdb4", w * 0.1, y, w * 0.8, 1);
      const p = Math.max(0, 1 - u / 0.8),
        x = w * p;
      X8.F(g, "#c81e3a", 0, 0, x, h);
      ["#ff9f1a", "#ffd24a", "#2fb47a", "#2a7ad8"].forEach((c, k) => X8.F(g, c, 0, h * 0.72 + k * 7, x, 7));
      m.t = m.t || ttl([["Guia", 1], ["do participante", 0.5]], { ...LT.papel, r: ["#ffffff", "#ffe9c8"], o: "#5a0a18", x: "#5a0a18" }, w * 0.7, h * 0.4);
      g.drawImage(m.t, Math.round(w / 2 - m.t.width / 2 - w * (1 - p)), Math.round(h * 0.2));
      X8.F(g, "#0005", x, 0, 8, h);
    } },
    mus: { f: () => musV(), s: "tape", d(g, u, w, h, m) {
      X8.F(g, "#0e1a2e", 0, 0, w, h);
      const c = k7(u * 8);
      g.drawImage(c, Math.round(w / 2 - c.width), Math.round(h * 0.16), c.width * 2, c.height * 2);
    } },
  };
  // abre uma tela interna com a passagem dela
  CX.go = (k) => {
    const c = CARD[k];
    if (!c || VT.busy()) return;
    if (!has || !CFG.motion) return c.f();
    const m = {};
    sfx(c.s);
    V.fx({
      d: 0.95,
      skip: 1,
      at: [[0.72, () => c.f()]],
      draw(g, t, w, h) {
        g.clearRect(0, 0, w, h);
        if (t < 0.74) c.d(g, t / 0.74, w, h, m);
        if (t < 0.1) V.snow(g, w, h, t, 1 - t * 8);
        if (t > 0.66) V.snow(g, w, h, t, t < 0.76 ? (t - 0.66) * 10 : 1 - (t - 0.76) / 0.19);
        V.lines(g, w, h);
      },
    });
  };

  // ================= 4. HALL DA FAMA =================
  // retrato emoldurado: cenário da temporada, campeã no pedestal, luz de cima e placa
  const POR = {};
  function frame(q, th, big) {
    const k = [q.uid || q.n, q.ss, th, big ? 1 : 0].join("|");
    if (POR[k]) return POR[k];
    const w = big ? 176 : 92,
      h = big ? 226 : 124,
      f = big ? 9 : 6,
      id = SHW_ID[th];
    return (POR[k] = cv(w, h, (g) => {
      const sc = V.scene(th, w, h, Math.round(h * 0.68));
      g.drawImage(sc.c, 0, 0);
      try {
        sc.an && sc.an(g, sc.o, sc.id, 2.3, w / 2);
      } catch (e) {}
      g.globalAlpha = 1;
      X8.pix(g, 0, 0, w, h, (x, y) => (X8.D(x, y, Math.min(0.85, Math.pow(Math.abs(x - w / 2) / (w / 2), 2) * 0.8 + (y > h * 0.75 ? 0.3 : 0))) ? "#0b0214" : null));
      X8.haze(g, "#fff2b0", w / 2, h * 0.42, w * 0.42, h * 0.42, 0.5);
      // facho de luz e pedestal
      g.globalAlpha = 0.14;
      X8.poly(g, "#fff6c8", [[w / 2 - 8, 0], [w / 2 + 8, 0], [w * 0.86, h * 0.8], [w * 0.14, h * 0.8]]);
      g.globalAlpha = 1;
      const py = Math.round(h * (big ? 0.83 : 0.8));
      X8.ell(g, "#7a5208", w / 2, py + 5, w * 0.34, big ? 9 : 5);
      X8.ell(g, "#ffd24a", w / 2, py + 1, w * 0.34, big ? 8 : 4);
      X8.ell(g, "#fff2b0", w / 2, py, w * 0.3, big ? 6 : 3);
      V.cut(g, hofLook(q), 33, w / 2, py + 2, big ? 3 : 1.5, null, "#fff6c8", null, 0);
      // moldura dourada em degraus
      const G3 = ["#5a3408", "#a8701a", "#ffd24a", "#fff2b0", "#ffd24a", "#a8701a", "#7a5208", "#3a2004", "#1a0a02"];
      for (let i = 0; i < f; i++) {
        X8.F(g, G3[i], i, i, w - i * 2, 1);
        X8.F(g, G3[i], i, i, 1, h - i * 2);
        X8.F(g, G3[(i + 2) % 7], i, h - 1 - i, w - i * 2, 1);
        X8.F(g, G3[(i + 2) % 7], w - 1 - i, i, 1, h - i * 2);
      }
      const orn = big ? 8 : 5;
      [[f, f], [w - f, f], [f, h - f], [w - f, h - f]].forEach(([x, y]) => {
        X8.ell(g, "#7a5208", x, y, orn, orn);
        X8.ell(g, "#ffd24a", x, y, orn - 2, orn - 2);
        X8.ell(g, "#fff6c8", x - 1, y - 1, Math.max(1, orn - 5), Math.max(1, orn - 5));
      });
      // placa
      const ph = big ? 24 : 15,
        py2 = h - f - ph - (big ? 4 : 2),
        pw = big ? 130 : 70;
      X8.F(g, "#3a2004", (w - pw) / 2 - 1, py2 - 1, pw + 2, ph + 2);
      X8.F(g, "#ffd24a", (w - pw) / 2, py2, pw, ph);
      X8.F(g, "#fff2b0", (w - pw) / 2, py2, pw, 1);
      X8.F(g, "#c48a1a", (w - pw) / 2, py2 + ph - 2, pw, 2);
      const nm = UP(q.n),
        nn = X8.textW(nm, 1) > pw - 8 ? UP(q.n.split(" ")[0]) : nm;
      X8.text(g, nn, w / 2, py2 + (big ? 5 : 3), "#3a1804", 1, "center");
      X8.text(g, UP(snLbl(q)), w / 2, py2 + (big ? 14 : 9), "#7a3a08", 1, "center");
      X8.crown(g, w / 2 - (big ? 10 : 7), big ? 3 : 2, big ? 3 : 2, "#ffd24a", "#ff2bd6");
    }));
  }
  const isW = (q) => /Venc/.test(q.pl || "");
  let HI = 0,
    HT = "c", // ala da galeria: c temporadas · a All Stars · f fitas sem final
    FRM = [], // artes a pendurar depois do HTML: [seletor, função que desenha]
    HV = 0; // vez da galeria: um hofV novo cancela a fila de molduras do anterior
  CX.hofT = (k) => {
    HT = k;
    sfx("shelf");
    hofV();
    const e = A.querySelector("#h20-arq");
    e && e.scrollIntoView({ block: "start" });
  };
  CX.hof = (n) => {
    HI = n;
    sfx("shelf");
    const y = A.scrollTop;
    hofV();
    A.scrollTop = y;
    const b = A.querySelector(`.cx-wall [data-n="${n}"]`);
    b && b.focus({ preventScroll: true });
  };
  hofV = function () {
    const G = hofQ(),
      H = hofl(),
      keyOf = (q) => (Object.values(G).find((g) => g.e.some((x) => x.n == q.n && x.ss == q.ss)) || {}).k,
      SS = {};
    H.forEach((q) => (SS[q.ss || 0] = SS[q.ss || 0] || []).push(q));
    const seasons = Object.keys(SS).map(Number).sort((a, b) => b - a),
      W = seasons.map((s) => SS[s].find(isW)).filter(Boolean),
      hist = (q) => `qHistV('${esc(keyOf(q) || "").replace(/&#39;/g, "\\'")}','hof')`;
    HI = Math.max(0, Math.min(HI, W.length - 1));
    const w = W[HI],
      g = w && G[keyOf(w)],
      all = Object.values(G),
      top = (f) => all.slice().sort((a, b) => f(b) - f(a))[0],
      rec = all.length
        ? [
            ["👑", "Mais coroas", top((x) => x.crowns), (x) => x.crowns, "coroa", "coroas"],
            ["⭐", "Mais vitórias em desafios", top((x) => x.wins), (x) => x.wins, "vitória", "vitórias"],
            ["🎬", "Mais temporadas", top((x) => x.e.length), (x) => x.e.length, "temporada", "temporadas"],
            ["🏅", "Mais prêmios especiais", top((x) => x.e.reduce((a, e) => a + (e.aw || []).length, 0)), (x) => x.e.reduce((a, e) => a + (e.aw || []).length, 0), "prêmio", "prêmios"],
          ].filter((r) => r[3](r[2]) > 0)
        : [];
    gm("full");
    A.innerHTML = `<div class="cx cx-hof" data-k=hof data-l=ouro data-t="Hall da Fama" data-o="ARQUIVO" data-th=1 data-back="window.title()">${
      w
        ? `<section class=cx-star><div class=cx-art data-art></div><div class=cx-star-t><p class=cx-kk>${snLbl(w)} · ${esc(SHW_ID[V.themeOf(w)].n)}</p><h1 class=cxn data-name aria-label="${esc(w.n)}"></h1><p class=cx-ti>👑 A Superstar da Temporada</p><div class=cx-nums><span><b>${g.crowns}</b>${g.crowns == 1 ? "coroa" : "coroas"}</span><span><b>${w.wins || 0}</b>${w.wins == 1 ? "vitória" : "vitórias"} em desafios</span><span><b>${g.e.length}</b>${g.e.length == 1 ? "temporada" : "temporadas"}</span></div><div class=cx-bt><button class="btn big" onclick="${hist(w)}">Ver a trajetória dela</button></div></div></section>${
            W.length > 1 ? `<h3>Galeria das campeãs</h3><div class=cx-wall>${W.map((q, n) => `<button type=button data-n=${n} class="${n == HI ? "on" : ""}" aria-label="${esc(q.n)}, ${snLbl(q)}" aria-pressed=${n == HI} onclick="CX.hof(${n})"><span data-fr=${n}></span></button>`).join("")}</div>` : ""
          }`
        : `<section class="cx-star none"><div class=cx-art data-empty></div><div class=cx-star-t><h1 class=cxn data-none aria-label="Moldura vazia"></h1><p class=cx-ti>O primeiro retrato ainda não foi pendurado.</p><p class=cx-q>Vença uma temporada e a parede principal do canal é sua.</p></div></section>`
    }${rec.length ? `<details class=cx-recd><summary>🏆 Recordes da casa</summary><div class=cx-rec>${rec.map(([i, t, x, f, a, b]) => `<button type=button onclick="qHistV('${esc(x.k).replace(/&#39;/g, "\\'")}','hof')">${av({ ...hofLook(x.last), id: 999 }, 56)}<span><small>${i} ${t}</small><b>${esc(x.last.n)}</b><em>${f(x)} ${f(x) == 1 ? a : b}</em></span></button>`).join("")}</div></details>` : ""}${
      seasons.length ? arq() : ""
    }</div>`;
    function arq() {
      // 15.0 · o arquivo de fitas: cada temporada é um estojo VHS aberto. Lombada e capa são a arte da promo
      // daquele tema (as mesmas das reprises); a contracapa traz o elenco de corpo inteiro, com o figurino da
      // promo de cada uma, e a ficha completa: colocação, vitórias, prêmios e o desempenho semana a semana.
      const grp = { c: [], a: [], f: [] };
      seasons.forEach((s) => grp[SS[s].some((x) => x.inc) || !SS[s].some(isW) ? "f" : SS[s][0].as ? "a" : "c"].push(s));
      ["c", "a"].forEach((k) => grp[k].sort((x, y) => (snN(SS[y][0]) || 0) - (snN(SS[x][0]) || 0)));
      if (!grp[HT].length) HT = ["c", "a", "f"].find((k) => grp[k].length) || "c";
      const AB = [["c", "👑", "Temporadas"], ["a", "⭐", "All Stars"], ["f", "✂️", "Fitas sem final"]].filter(([k]) => grp[k].length),
        inc = HT == "f",
        REP = VT.X.rep ? VT.X.rep(hofl(), []) : [];
      FRM = [];
      const TRC = { WIN: "w", TOP2: "h", "3º": "h", "4º": "h", HIGH: "h", TOP: "h", SAFE: "s", LOW: "l", BOTTOM: "b", ELIM: "x", DES: "x", EXP: "x" },
        TR = Object.fromEntries(Object.keys(TRC).map((k) => [k, [LB[k] || k, TRC[k]]])); // rótulos do padrão único (core.js)
      const estojo = (s) => {
        const L2 = SS[s].slice().sort(V.byPlace),
          th = V.themeOf(L2[0]),
          id = SHW_ID[th],
          it = REP.find((x) => x.key == "rep" + s),
          w1 = L2.find(isW),
          eps = Math.max(0, ...L2.map((q) => (q.hr || []).length)),
          fin = inc ? L2.filter((q) => /disputa/i.test(q.pl || "")) : L2.filter((q) => isW(q) || /Finalista/.test(q.pl || "") || +q.pos <= 3),
          vit = L2.reduce((a, q) => a + (q.wins || 0), 0),
          mw = L2.slice().sort((a, b) => (b.wins || 0) - (a.wins || 0))[0];
        if (it) {
          FRM.push([`[data-vl="${s}"]`, () => V.clone(V.part(it, "s"))]);
          FRM.push([`[data-vc="${s}"]`, () => V.clone(V.part(it, "c"))]);
        }
        // o palco do elenco: o cenário do tema ao fundo, as queens de pé com o figurino da promo
        FRM.push([`[data-vp="${s}"]`, () => palco(th, 380, 70)]);
        const gente = L2.map((q, k) => {
          const big = isW(q) ? 3 : fin.includes(q) ? 2.5 : 2;
          FRM.push([`[data-vf="${s}_${k}"]`, () => corpo(q, th, k, big)]);
          return `<button type=button class="h23-p${isW(q) ? " w" : fin.includes(q) && !inc ? " f" : ""}" onclick="${hist(q)}" aria-label="${esc(q.n)}, ${esc(posTxt(q))}"><span data-vf="${s}_${k}" style="width:${32 * big + 4}px;height:${64 * big + 2}px"></span><i>${isW(q) ? "👑" : inc ? "" : k + 1 + "º"}</i></button>`;
        });
        const linha = (q, k) => {
          FRM.push([`[data-vb="${s}_${k}"]`, () => busto(q, th, k)]);
          const hr = q.hr || [],
            tr = Array.from({ length: eps }, (_, e) => {
              const t = TR[hr[e]];
              return t ? `<span class="h23-t ${t[1]}" title="episódio ${e + 1}">${t[0]}</span>` : `<span class="h23-t z"></span>`;
            }).join("");
          return `<button type=button class="h23-r${isW(q) ? " w" : ""}" onclick="${hist(q)}"><span class=h23-b data-vb="${s}_${k}"></span><span class=h23-n><b>${esc(q.n)}${q.me ? " <em>você</em>" : ""}</b><small>${inc ? (/disputa/i.test(q.pl || "") ? "ainda na disputa" : "eliminada") : esc(posTxt(q))}${(q.aw || []).length ? " · 🏅 " + esc(q.aw.join(" · ")) : ""}</small></span><span class=h23-v>${q.wins ? `<b>${q.wins}</b>⭐` : "<b>0</b>"}</span>${eps ? `<span class=h23-tr>${tr}</span>` : ""}</button>`;
        };
        return `<article class="h23${inc ? " inc" : ""}" style="--a:${id.a};--b:${id.b}"><div class=h23-cx><span class=h23-lm data-vl=${s}></span><span class=h23-cp data-vc=${s}></span></div><div class=h23-ct><header><span class=h23-logo data-sp=${s}></span><div><small>${inc ? "Fita sem final · não entra na contagem" : L2[0].as ? "Especial All Stars" : "Temporada oficial"}</small><h4>${esc(snLbl(L2[0]))}</h4><p>“${esc(id.s || id.n)}”</p></div></header><div class=h23-nums><span><b>${L2.length}</b>queens</span>${eps ? `<span><b>${eps}</b>episódios</span>` : ""}<span><b>${vit}</b>vitórias em desafios</span>${mw && mw.wins ? `<span><b>${esc(mw.n.split(" ")[0])}</b>mais vitórias (${mw.wins})</span>` : ""}</div>${
          w1 ? `<p class=h23-w>👑 <b>${esc(w1.n)}</b> é a Superstar da ${esc(snLbl(L2[0]))}${fin.length > 1 ? `. Na final: ${fin.filter((q) => q !== w1).map((q) => esc(q.n)).join(", ")}` : ""}.</p>` : `<p class=h23-w>A gravação parou antes da coroa.</p>`
        }<details class=h23-x><summary><span class=h23-x1>📼 Abrir a fita</span><span class=h23-x2>Fechar a fita</span><small>elenco no palco e desempenho semana a semana</small></summary><div class=h23-pl><span class=h23-bg data-vp=${s}></span><div class=h23-fila>${gente.join("")}</div></div><h5>Elenco e desempenho semana a semana</h5><div class=h23-tb>${L2.map(linha).join("")}</div>${eps ? `<p class=h23-lg>${["WIN", "HIGH", "SAFE", "LOW", "BOTTOM", "ELIM"].map((k) => `<span class="h23-t ${TRC[k]}">${LB[k]}</span> ${LBD[k]}`).join(" ")}</p>` : ""}</details></div></article>`;
      };
      return `<h3 id=h20-arq>Arquivo de fitas</h3><div class=h22-ab role=tablist>${AB.map(([k, i, t]) => `<button type=button role=tab aria-selected=${k == HT} class="${k == HT ? "on" : ""}" onclick="CX.hofT('${k}')">${i} ${t}<b>${grp[k].length}</b></button>`).join("")}</div>${
        inc ? `<p class=h22-ld>Temporadas em que você saiu antes do fim. Ficam guardadas, sem número e sem coroa.</p>` : ""
      }${grp[HT].map(estojo).join("")}`;
    }
    // a queen de corpo inteiro com o figurino da promo (o mesmo da capa: k é a posição dela no elenco)
    function corpo(q, th, k, s) {
      const w = 32 * s + 4,
        h = 64 * s + 2;
      return cv(w, h, (g) => V.cut(g, hofLook(q), V.POSE[k % 5], w / 2, h - 1, s, null, isW(q) ? "#fff2b0" : SHW_ID[th].a));
    }
    function busto(q, th, k) {
      return cv(40, 40, (g) => {
        g.fillStyle = SHW_ID[th].b;
        g.fillRect(0, 0, 40, 40);
        V.cut(g, hofLook(q), 30, 20, 82, 1.25, null, null);
      });
    }
    function palco(th, w, h) {
      return cv(w, h, (g) => {
        const sc = V.scene(th, w, h, Math.round(h * 0.78));
        g.drawImage(sc.c, 0, 0);
        try {
          sc.an && sc.an(g, sc.o, sc.id, 2.3, w / 2);
        } catch (e) {}
      });
    }
    if (!has) return;
    const put = (s, c) => {
      const e = A.querySelector(s);
      e && e.appendChild(c);
    };
    if (w) {
      put("[data-art]", V.clone(frame(w, V.themeOf(w), 1)));
      put("[data-name]", sign(w.n, LT.ouro, 26, Math.min(620, innerWidth - 40), 3));
      if (W.length > 1) W.forEach((q, n) => put(`[data-fr="${n}"]`, V.clone(frame(q, V.themeOf(q)))));
    } else {
      put("[data-empty]", emptyFrame());
      put("[data-none]", sign("Sua foto aqui", LT.ouro, 22, 600, 3));
    }
    seasons.forEach((s) => {
      const th = V.themeOf(SS[s][0]);
      put(`[data-sp="${s}"]`, sign(SHW_ID[th].n.split(" ")[0], { ...V.ED[th] }, 16, 230, 2));
    });
    // as artes do arquivo são penduradas aos poucos (até 12 ms por quadro): abrir o Hall não trava
    const fila = FRM.slice(),
      vez = ++HV,
      pendura = () => {
        if (vez != HV || !A.isConnected) return;
        const t0 = performance.now();
        while (fila.length && performance.now() - t0 < 12) {
          const [sel, mk] = fila.shift(),
            e = A.querySelector(sel);
          if (e && !e.firstChild)
            try {
              e.appendChild(mk());
            } catch (er) {
              console.error("[hall] arte", er);
            }
        }
        if (fila.length) requestAnimationFrame(pendura);
      };
    requestAnimationFrame(pendura);
    sync();
  };
  function emptyFrame() {
    return cv(176, 226, (g) => {
      X8.F(g, "#1a0a05", 0, 0, 176, 226);
      X8.haze(g, "#ffd24a", 88, 90, 70, 90, 0.4);
      const G3 = ["#5a3408", "#a8701a", "#ffd24a", "#fff2b0", "#ffd24a", "#a8701a", "#7a5208", "#3a2004"];
      G3.forEach((c, i) => {
        X8.F(g, c, i, i, 176 - i * 2, 1);
        X8.F(g, c, i, i, 1, 226 - i * 2);
        X8.F(g, c, i, 225 - i, 176 - i * 2, 1);
        X8.F(g, c, 175 - i, i, 1, 226 - i * 2);
      });
      const q = V.ink("?", LT.ouro, 92);
      g.drawImage(q, Math.round(88 - q.width / 2), 60);
      X8.crown(g, 78, 14, 3, "#ffd24a", "#ff2bd6");
    });
  }
  // 14.6 · o histórico da queen: o retrato grande (na última roupa dela) e um cartão por temporada.
  // Pouca coisa por cartão: tema, colocação, vitórias, prêmios e a fita de desempenho no padrão do jogo.
  {
    const TRC = { WIN: "w", TOP2: "h", "3º": "h", "4º": "h", HIGH: "h", TOP: "h", SAFE: "s", LOW: "l", BOTTOM: "b", ELIM: "x", DES: "x", EXP: "x" };
    qHistV = function (k, back) {
      const g = hofQ()[k];
      if (!g) return back == "allst" ? allst() : hofV();
      gm("full");
      const q = g.last,
        E = g.e.slice().reverse(),
        best = E.find(isW) || g.last,
        melhor = g.e.reduce((m, x) => (isW(x) ? 1 : x.pos != null && +x.pos > 0 ? Math.min(m, +x.pos) : m), 99),
        vol = back == "allst" ? "allst()" : "hofV()",
        cartao = (x, n) => {
          const th = V.themeOf(x),
            id = SHW_ID[th],
            hr = x.hr || [],
            lug = isW(x) ? "👑 Campeã" : posShort(x);
          return `<article class="h24-c${isW(x) ? " w" : ""}" style="--a:${id.a};--b:${id.b}"><span class=h24-f data-hq=${n}></span><div class=h24-ci><header><span class=h24-lg data-hl=${n}></span><div><b>${esc(snLbl(x))}</b><small>${esc(id.n)}${x.as ? " · ⭐ All Stars" : ""}${x.me ? " · você jogou com ela" : ""}</small></div><span class=h24-pos>${esc(lug)}</span></header><p class=h24-st><span><b>${x.wins || 0}</b> ${x.wins == 1 ? "vitória" : "vitórias"}</span>${(x.aw || []).map((a) => `<span>🏅 ${esc(a)}</span>`).join("")}</p>${
            hr.some(Boolean)
              ? `<div class=h24-tr>${hr.map((p, e) => (p ? `<span class="h23-t ${TRC[p] || "s"}" title="episódio ${e + 1}: ${esc(LBD[p] || p)}">${LB[p] || p}</span>` : "")).join("")}</div>`
              : `<p class=h24-sem>O desempenho semana a semana não foi guardado nesta temporada.</p>`
          }</div></article>`;
        };
      A.innerHTML = `<div class="cx cx-hof h24" data-k=hof data-l=ouro data-t="${esc(q.n)}" data-o="HISTÓRICO" data-th=1 data-back="${vol}"><aside class=h24-a><span class=h24-fr data-hf></span><p class=h24-p>${esc(q.p || "")}</p>${q.c ? `<p class=h24-q>“${esc(q.c)}”</p>` : ""}<div class=h24-n><span><b>${g.crowns}</b>${g.crowns == 1 ? "coroa" : "coroas"}</span><span><b>${g.wins}</b>${g.wins == 1 ? "vitória" : "vitórias"}</span><span><b>${g.e.length}</b>${g.e.length == 1 ? "temporada" : "temporadas"}</span><span><b>${melhor == 1 ? "1º" : melhor < 99 ? melhor + "º" : "—"}</b>melhor colocação</span></div></aside><section class=h24-l><h3>${g.e.length == 1 ? "A temporada dela" : "As temporadas dela"}</h3>${E.map(cartao).join("")}${
        g.e.length > 1 ? `<p class=h24-ld>Da mais recente para a primeira.</p>` : ""
      }</section></div>`;
      if (!has) return;
      const put = (s, c) => {
        const e = A.querySelector(s);
        e && e.appendChild(c);
      };
      try {
        put("[data-hf]", V.clone(frame(best, V.themeOf(best), 1)));
        E.forEach((x, n) => {
          const th = V.themeOf(x);
          put(`[data-hl="${n}"]`, sign(SHW_ID[th].n.split(" ")[0], { ...V.ED[th] }, 13, 200, 2));
          put(`[data-hq="${n}"]`, cv(68, 130, (c) => V.cut(c, hofLook(x), 33, 34, 129, 2, null, isW(x) ? "#fff2b0" : SHW_ID[th].a)));
        });
      } catch (e) {
        console.error("[canal10] histórico", e);
      }
      sync();
    };
  }

  // ================= 5. CONQUISTAS =================
  // desenhos 9×9 das insígnias
  const GL = {
    star: "....#..../....#..../...###.../#########/.#######./..#####../..#####../.###.###./.#.....#.",
    lips: "........./..##.##../.#######./#########/#.#####.#/##.....##/.#######./..#####../.........",
    cam: "........./######.../######.##/#.##.####/#.##.####/######.##/######.../........./.........",
    crown: "........./#...#...#/#..###..#/##.###.##/#########/#########/#########/........./#########",
    tv: ".#.....#./..#...#../#########/#.....#.#/#.....###/#.....#.#/#########/.##...##./.........",
    hand: "........./.##...##./#..#.#..#/#...#...#/#..#.#..#/.##...##./........./.#######./...###...",
    gem: "........./.#######./##.###.##/#########/.#######./..#####../...###.../....#..../.........",
    evil: "#.......#/##.....##/.#######./.#######./.#.###.#./.#######./.#.....#./.##...##./..#####..",
    halo: "..#####../.#.....#./..#####../........./..#####../.#.###.#./.#######./.#.###.#./..#...#..",
    heart: "........./.##...##./#########/#########/#########/.#######./..#####../...###.../....#....",
    fire: "....#..../...##..../..###..#./.####.##./.#######./####.####/###...###/.##...##./..#####..",
    joy: "...###.../...###.../...###.../....#..../....#..../....#..../.#######./#########/#########",
    hund: "........./........./#.###.###/#.#.#.#.#/#.#.#.#.#/#.#.#.#.#/#.###.###/........./#########",
    lipst: "...##..../...###.../...###.../...###.../..#####../..#####../..#####../..#####../..#####..",
    heel: "##......./###....../####...../#.####.../#..#####./#...#####/#....####/#......../.........",
    mic: "...###.../..#####../..#####../..#####../...###.../....#..../....#..../....#..../..#####..",
    mirror: "..#####../.#.....#./#..##...#/#.#.....#/#.......#/.#.....#./..#####../....#..../....#....",
    book: ".#######./.#.....#./.#.###.#./.#.....#./.#.###.#./.#.....#./.#.....#./.#######./.........",
    lock: "..#####../..#...#../..#...#../.#######./.#######./.###.###./.###.###./.#######./.........",
  };
  const BD = {
    win1: ["disco", "star", "#ffd24a"], lip1: ["selo", "lips", "#ff2b6a"], conf8: ["placa", "cam", "#3a9aff"], crown1: ["taca", "crown", "#ffd24a"], vet3: ["placa", "tv", "#b04aff"], ally3: ["medalha", "hand", "#2fd4c4"],
    p100: ["disco", "hund", "#c9d4e8"], crown2: ["taca", "gem", "#7ae0ff"], vil: ["selo", "evil", "#8a1ad8"], que: ["selo", "halo", "#ff9bd0"], couple: ["medalha", "heart", "#ff4f7a"], phoenix: ["medalha", "fire", "#ff8a1a"], arcade: ["placa", "joy", "#2fd06a"], allstar: ["taca", "star", "#ff5ad8"],
    glam: ["jarro", "lipst", "#ff5ad8"], salto: ["jarro", "heel", "#ff3048"], mic: ["jarro", "mic", "#ffd24a"], coroa: ["jarro", "crown", "#ffb02a"], espelho: ["jarro", "mirror", "#7ae0ff"], agenda: ["jarro", "book", "#2fd06a"],
  };
  const BC = {};
  // insígnia 56×64: cinco corpos (disco de ouro, selo, placa, taça, medalha) e o talismã em redoma
  function badge(k, on) {
    const id = k + (on ? 1 : 0);
    if (BC[id]) return BC[id];
    const [b, gl, c0] = BD[k] || ["selo", "star", "#ffd24a"],
      c = on ? c0 : "#4a4258",
      d = X8.mix(c, "#000000", 0.45),
      l = X8.mix(c, "#ffffff", 0.45),
      go = on ? "#ffd24a" : "#5a5268",
      gd = on ? "#a8701a" : "#3a3246",
      K = "#0b0214";
    return (BC[id] = cv(56, 64, (g) => {
      const E = (col, x, y, a, e) => X8.ell(g, col, x, y, a, e == null ? a : e),
        rows = GL[on ? gl : "lock"].split("/"),
        glyph = (cx, cy, z, col, sh) =>
          [[1, sh], [0, col]].forEach(([o, cc]) => rows.forEach((r, y) => [...r].forEach((p, x) => p == "#" && X8.F(g, cc, cx - 4.5 * z + x * z + o, cy - 4.5 * z + y * z + o, z, z))));
      if (b == "taca") {
        E(K, 12, 20, 9, 10); E(go, 12, 20, 7, 8); E("#0000", 12, 20, 4, 5);
        E(K, 44, 20, 9, 10); E(go, 44, 20, 7, 8);
        E(K, 12, 20, 4, 5); E(K, 44, 20, 4, 5);
        X8.poly(g, K, [[8, 4], [48, 4], [44, 30], [34, 42], [22, 42], [12, 30]]);
        X8.poly(g, go, [[10, 6], [46, 6], [42, 29], [33, 40], [23, 40], [14, 29]]);
        X8.poly(g, gd, [[34, 6], [46, 6], [42, 29], [33, 40], [30, 40]]);
        X8.F(g, on ? "#fff6c8" : "#7a7288", 13, 8, 3, 18);
        X8.F(g, K, 25, 41, 6, 8); X8.F(g, go, 26, 41, 4, 8);
        X8.F(g, K, 12, 48, 32, 15); X8.F(g, d, 14, 50, 28, 11); X8.F(g, l, 14, 50, 28, 2);
        E(d, 28, 21, 12); E(c, 28, 21, 11);
        glyph(28, 21, 2, on ? "#ffffff" : "#8a8298", d);
      } else if (b == "disco") {
        E(K, 28, 32, 28); E(gd, 28, 32, 26); E(go, 27, 31, 25);
        for (let r = 23; r > 13; r -= 3) { E(gd, 28, 32, r); E(go, 28, 32, r - 1); }
        X8.poly(g, on ? "#fff6c8" : "#6a6278", [[28, 32], [6, 18], [12, 11]]);
        X8.poly(g, on ? "#fff6c8" : "#6a6278", [[28, 32], [50, 46], [44, 53]]);
        E(d, 28, 32, 14); E(c, 28, 32, 13);
        glyph(28, 32, 2, on ? "#ffffff" : "#8a8298", d);
      } else if (b == "selo") {
        X8.poly(g, K, [[12, 34], [30, 38], [22, 64], [16, 56], [6, 60]]); X8.poly(g, d, [[14, 36], [28, 38], [21, 60], [16, 53], [9, 57]]);
        X8.poly(g, K, [[44, 34], [26, 38], [34, 64], [40, 56], [50, 60]]); X8.poly(g, c, [[42, 36], [28, 38], [35, 60], [40, 53], [47, 57]]);
        const ros = (r, col) => X8.poly(g, col, Array.from({ length: 32 }, (_, n) => { const a = (n / 32) * Math.PI * 2, q = n % 2 ? r : r - 4; return [28 + Math.cos(a) * q, 25 + Math.sin(a) * q]; }));
        ros(26, K); ros(24, c); ros(21, l); ros(19, c);
        E(go, 28, 25, 15); E(d, 28, 25, 13);
        glyph(28, 25, 2, on ? "#ffffff" : "#8a8298", K);
      } else if (b == "placa") {
        // plaquinha em forma de fita cassete
        X8.F(g, K, 1, 8, 54, 44); X8.F(g, go, 3, 10, 50, 40); X8.F(g, gd, 3, 46, 50, 4); X8.F(g, on ? "#fff6c8" : "#7a7288", 3, 10, 50, 2);
        X8.F(g, d, 7, 14, 42, 26); X8.F(g, c, 7, 14, 42, 24); X8.F(g, l, 7, 14, 42, 2);
        glyph(28, 26, 2, on ? "#ffffff" : "#8a8298", d);
        E(K, 16, 44, 3); E(K, 40, 44, 3); E("#f4efe4", 16, 44, 1); E("#f4efe4", 40, 44, 1);
        X8.F(g, K, 20, 52, 16, 4); X8.F(g, K, 14, 56, 28, 6); X8.F(g, gd, 15, 57, 26, 4);
      } else if (b == "medalha") {
        X8.poly(g, K, [[8, 0], [24, 0], [34, 28], [24, 30]]); X8.poly(g, K, [[48, 0], [32, 0], [22, 28], [32, 30]]);
        X8.poly(g, c, [[10, 1], [22, 1], [32, 27], [25, 28]]); X8.poly(g, l, [[14, 1], [18, 1], [29, 28], [27, 28]]);
        X8.poly(g, d, [[46, 1], [34, 1], [24, 27], [31, 28]]);
        E(K, 28, 42, 21); E(gd, 28, 43, 19); E(go, 28, 41, 19); E(d, 28, 42, 15); E(c, 28, 42, 14);
        X8.F(g, on ? "#fff6c8" : "#7a7288", 14, 32, 3, 3);
        glyph(28, 42, 2, on ? "#ffffff" : "#8a8298", d);
      } else {
        // talismã: objeto numa redoma de vidro
        E(K, 28, 24, 23, 24); X8.F(g, K, 5, 24, 46, 26);
        E(X8.mix(c, "#0b0214", 0.72), 28, 24, 21, 22); X8.F(g, X8.mix(c, "#0b0214", 0.72), 7, 24, 42, 25);
        on && X8.haze(g, c, 28, 30, 18, 20, 0.6);
        glyph(28, 28, 3, on ? l : "#6a6278", on ? d : "#2a2238");
        g.globalAlpha = 0.5; X8.F(g, "#ffffff", 11, 14, 2, 22); X8.F(g, "#ffffff", 15, 9, 2, 6); g.globalAlpha = 1;
        X8.F(g, K, 1, 49, 54, 14); X8.F(g, go, 3, 51, 50, 10); X8.F(g, gd, 3, 57, 50, 4);
      }
    }));
  }
  // andamento das conquistas que contam alguma coisa (lido dos mesmos contadores de progress.js)
  const PRG = { conf8: ["conf", 8], vet3: ["seasons", 3], crown1: ["crowns", 1], crown2: ["crowns", 2], arcade: ["arcade", 5] };
  const dt = (n) => {
    try {
      return new Date(n).toLocaleDateString("pt-BR");
    } catch (e) {
      return "";
    }
  };
  let AI = null;
  CX.ach = (k) => {
    AI = k;
    sfx("tick");
    A.querySelectorAll(".cx-bdg").forEach((b) => {
      b.classList.toggle("on", b.dataset.b == k);
      b.setAttribute("aria-pressed", b.dataset.b == k);
    });
    achDet();
  };
  function achDet() {
    const el = A.querySelector(".cx-ad");
    if (!el) return;
    const a = ACH.find((x) => x.k == AI),
      ch = !a && CHARM[AI],
      src = ch && ACH.find((x) => x.ch == AI),
      on = a ? !!PG.a[a.k] : chUnl(AI),
      p = a && !on && PRG[a.k],
      v = p ? Math.min(p[1], PG.n[p[0]] || 0) : 0;
    el.style.setProperty("--a", on ? (BD[AI] || [])[2] : "#6a6278");
    el.innerHTML = `<div class="cx-ad-i${on ? " got" : ""}"></div><p class=cx-kk>${a ? (on ? "Conquistada em " + dt(PG.a[a.k]) : "Ainda não conquistada") : on ? "Talismã liberado" : "Talismã bloqueado"}</p><h3>${a ? a.n : ch.n}</h3><p>${a ? `<b>Como ganhar:</b> ${a.d}` : ch.d}</p>${
      p ? `<div class=cx-seg aria-label="${v} de ${p[1]}">${Array.from({ length: p[1] }, (_, i) => `<i class="${i < v ? "f" : ""}"></i>`).join("")}<span>${v} de ${p[1]}</span></div>` : ""
    }${a && a.ch ? `<p class=cx-pr>${on ? "Liberou" : "Libera"} o talismã <b>${CHARM[a.ch].n}</b>: ${CHARM[a.ch].d}</p>` : ""}${src ? `<p class=cx-pr>${on ? "Escolha o talismã ao selecionar sua queen." : `Vem com a conquista <b>${src.n}</b>: ${src.d}`}</p>` : ""}`;
    has && el.querySelector(".cx-ad-i").appendChild(V.clone(badge(AI, on)));
    inkify(el);
  }
  achV = function () {
    gm("full");
    const got = ACH.filter((a) => PG.a[a.k]).length;
    if (!AI) AI = (ACH.filter((a) => PG.a[a.k]).sort((a, b) => PG.a[b.k] - PG.a[a.k])[0] || ACH[0]).k;
    const bt = (k, n, on) => `<button type=button class="cx-bdg${on ? " got" : ""}${k == AI ? " on" : ""}" data-b=${k} aria-pressed=${k == AI} aria-label="${n}${on ? "" : ", bloqueada"}" onclick="CX.ach('${k}')"><span></span><b>${n}</b></button>`;
    A.innerHTML = `<div class="cx cx-conq" data-k=conq data-l=placa data-t="Conquistas" data-o="SALA DE TROFÉUS" data-th=1 data-back="window.title()"><p class=cx-sum><span><b>${got}</b> de ${ACH.length} conquistas</span><span><b>${PG.n.seasons}</b> ${PG.n.seasons == 1 ? "temporada" : "temporadas"}</span><span><b>${PG.n.crowns}</b> ${PG.n.crowns == 1 ? "coroa" : "coroas"}</span><span><b>${PG.n.conf}</b> ${PG.n.conf == 1 ? "confessionário" : "confessionários"}</span></p><div class=cx-2><div class=cx-cab><div class=cx-shf>${ACH.map((a) => bt(a.k, a.n, !!PG.a[a.k])).join("")}</div><h3>Talismãs</h3><p class=sm>Um talismã liberado pode ir com você para a próxima temporada.</p><div class="cx-shf chm">${Object.entries(CHARM).map(([k, c]) => bt(k, c.n, chUnl(k))).join("")}</div></div><aside class=cx-ad aria-live=polite></aside></div></div>`;
    if (has) A.querySelectorAll(".cx-bdg").forEach((b) => b.firstChild.appendChild(V.clone(badge(b.dataset.b, b.classList.contains("got")))));
    achDet();
    sync();
  };
  // desbloqueio: a insígnia gira e é carimbada no canto da tela, sem parar o jogo
  const AQ = [];
  function achPop() {
    const a = AQ[0],
      box = $("#game");
    if (!a || !box) return;
    const el = document.createElement("div");
    el.className = "cx-pop";
    el.setAttribute("role", "status");
    el.style.setProperty("--a", BD[a.k][2]);
    el.innerHTML = `<i></i><span><small>Conquista desbloqueada</small><b>${a.n}</b>${a.ch ? `<em>Talismã liberado: ${CHARM[a.ch].n}</em>` : ""}</span>`;
    el.firstChild.appendChild(V.clone(badge(a.k, true)));
    box.appendChild(el);
    sfx("ach");
    setTimeout(() => el.classList.add("out"), 4200);
    setTimeout(() => {
      el.remove();
      AQ.shift();
      achPop();
    }, 4700);
  }
  if (has && typeof achGive == "function") {
    const ag = achGive;
    achGive = function (k) {
      const a = ACH.find((x) => x.k == k);
      if (PG.a[k] || !a || !BD[k]) return ag.apply(this, arguments);
      PG.a[k] = Date.now();
      pgSave();
      AQ.push(a);
      if (AQ.length == 1) achPop();
    };
  }

  // ================= 6. GUIA DO PARTICIPANTE =================
  const GU = [
    { n: "Com a Tina", c: "#ff4fa8", th: 7, l: "Rever e treinar", p: "Tudo o que a Tina já explicou mora aqui. As outras páginas são as regras, para consultar.", a: [[70, 1.5], [150, 2], [230, 1.5]], it: [], ex: () => (typeof t25GuiaHtml == "function" ? t25GuiaHtml() : "") },
    { n: "Primeiros passos", c: "#2fd06a", th: 7, l: "Comece por aqui", p: "Você não precisa saber tudo agora. O jogo mostra cada regra quando ela aparece.", a: [[70, 1.5], [150, 2], [230, 1.5]],
      it: [["📺", "Modo História", "A primeira temporada com dicas curtas, uma por vez, no lugar certo. Dá para pular."], ["🎛️", "Modo Livre", "Tudo liberado e nenhuma dica na tela: a ajuda fica aqui e no mapa."], ["❗", "Queen com !", "Ela quer falar com você. Vá até ela quando quiser."], ["🗺️", "Mapa", "Tecla M ou 🗺️ no alto: onde ir e com quem falar agora."], ["📖", "Este guia", "📖 no alto da tela: rever, treinar e consultar as regras."]] },
    { n: "O programa", c: "#e8203a", th: 10, l: "Dez queens, uma coroa", p: "A temporada tem até oito episódios. Em cada um, todas competem e, quase sempre, uma vai embora.", a: [[38, 1], [72, 1.5], [150, 2], [228, 1.5], [262, 1]],
      it: [["🏠", "1. Werk Room", "Você se prepara e conversa com as rivais."], ["⚡", "2. Mini Challenge", "Um jogo rápido. A vencedora entra na prova principal com vantagem."], ["🎬", "3. Maxi Challenge", "A prova que decide a semana."], ["👠", "4. Passarela", "Look no tema, pose na marca."], ["⭐", "5. Jurados", "As notas viram vitória, elogio, bronca ou perigo."], ["💋", "6. Lip Sync", "As duas piores dublam para ficar."]] },
    { n: "Werk Room", c: "#ff9f1a", th: 4, l: "Quatro ações por episódio", p: "Ande até uma queen ou um móvel e aperte E. A tecla M mostra tudo o que dá para fazer, separado em Competição, Social e Informações.", a: [[70, 1.5], [150, 2], [226, 1.5]],
      it: [["💄", "Glam", "Na penteadeira. Melhora a sua passarela."], ["🎭", "Ensaio", "Melhora a sua nota na prova principal."], ["😴", "Descanso", "Recupera energia. Pouca energia derruba a prova."], ["🕹️", "Fliperama", "Treine um minijogo e ganhe ensaio extra."], ["💬", "Conversas", "Criam amizade, romance, aliança ou confusão."], ["📊", "Barra de baixo", "Amizades, desempenho, trajetórias, acordos e diário."]] },
    { n: "Desafios", c: "#ffd24a", th: 2, l: "Cada prova é um jogo", p: "As regras aparecem antes da primeira vez que você joga. Depois, é com você.", a: [[60, 1.5], [150, 2], [240, 1.5]],
      it: [["⚡", "Mini", "Vencer rende +8 na prova principal."], ["🎬", "Maxi", "Dança, canto, comédia, atuação, maquiagem, costura e mais."], ["👥", "Em equipe", "Algumas provas são em dupla ou equipe. A nota dela te puxa, mas quem é julgada é você."], ["⚖️", "Peso", "A prova vale 70% da avaliação. A passarela vale 30%."]] },
    { n: "Provas de palco", c: "#b04aff", th: 5, l: "Humor, atuação e música", p: "Na primeira vez, a Tina mostra passo a passo. Depois, um cartão curto lembra o objetivo e as teclas.", a: [[80, 1.5], [150, 2], [220, 1.5]],
      it: [["🎬", "Edição", "Comédia e atuação começam na Ilha de Edição: um clipe de cada parte do roteiro, com pontas que combinem. Combos como “Bomba!” rendem mais."], ["🎭", "Comédia", "Espere a risada baixar e fale. Antes do final da piada, segure a pausa."], ["⚡", "Improviso", "Situação, imprevisto, reação e final: a reação certa para o imprevisto brilha."], ["🔥", "Roast", "Piadas sobre as colegas: coerência e timing valem mais que maldade."], ["🎬", "Atuação", "Leia a fala e reaja com a emoção certa; segure para a intensidade."], ["🧟", "Terror", "Fuja do zumbi até a marca ✚ e atue o medo."], ["🎤", "Canto", "Altura certa, barras sustentadas e fôlego nos 💨."], ["💃", "Coreografia", "Monte a rotina e dance cada passo no tempo."]] },
    { n: "Provas de criação", c: "#ffd24a", th: 6, l: "Costura, make e makeover", p: "Nas provas de criação, cada etapa é uma escolha e um pequeno jogo de mão firme.", a: [[90, 2], [210, 2]],
      it: [["🪡", "Costura", "Molde, tecido, cor, corte, costura e acabamento, com orçamento curto."], ["💄", "Maquiagem", "Base no tom do pescoço, olhos esfumados no ponto, contorno e delineado."], ["💞", "Makeover", "Escolha a convidada, vista as duas como dupla e maquie a convidada."], ["👗", "Look", "Combine com o tema e com as cores que já escolheu."]] },
    { n: "Passarela", c: "#ff4fa8", th: 1, l: "Pose na marca", p: "Depois da prova principal vem o desfile. Ele vale 30% da nota da semana.", a: [[150, 2]],
      it: [["👠", "Sua vez", "Ela entra sozinha e anda até o ✖ no chão."], ["⌨️", "Comando", "Aperte E ou Espaço (ou toque) quando os pés cobrirem o ✖."], ["💥", "Pontos", "No ✖: +8. Perto: +5 ou +2. Longe ou tarde: −3."], ["💄", "Glam", "Glam feito na Werk Room soma na passarela."]] },
    { n: "Sua queen", c: "#3a9aff", th: 4, l: "Energia, moral e fama", p: "Os medidores da barra de baixo mudam com o que você faz e pesam nas provas.", a: [[110, 2], [190, 2]],
      it: [["★", "Ações", "Quatro por episódio. Conversar, ensaiar, glam e descanso gastam uma."], ["⚡", "Energia", "Cada ação cansa. Baixa, derruba a nota. O sofá devolve +30."], ["💗", "Moral", "Sobe com vitórias e amigas; cai com brigas e bottoms. Moral alta ajuda no lip sync."], ["⭐", "Fama", "Cresce com bons resultados e com o público. Pesa com os jurados."], ["🎤", "Ensaio e glam", "Ensaio melhora a prova principal; glam melhora a passarela."]] },
    { n: "Atributos", c: "#2fb47a", th: 0, l: "Seis talentos", p: "Cada prova usa os seus: quanto maior o atributo certo, mais folga você tem no jogo.", a: [[90, 2], [210, 2]],
      it: [["😂", "Humor", "Comédia e improviso."], ["🎭", "Atuação", "Novelas e personagens."], ["💃", "Dança", "Coreografias e passos no ritmo."], ["🧵", "Costura", "Criação de looks e passarela."], ["👠", "Passarela", "Desfile, pose e presença."], ["💋", "Lip Sync", "A dublagem que salva a sua vaga."]] },
    { n: "Jurados", c: "#2a7ad8", th: 3, l: "O que cada nota quer dizer", p: "Depois da passarela, cada queen recebe um resultado. Ele soma pontos e mexe na sua fama.", a: [[70, 1.5], [150, 2], [230, 1.5]],
      it: [["WIN", "Vitória", "A melhor da semana."], ["HIGH", "Destaque", "Entre as melhores."], ["SAFE", "Salva", "Passou sem susto."], ["LOW", "Alerta", "Salva por pouco."], ["BOTTOM", "Perigo", "Entre as piores: vai dublar."]] },
    { n: "Desempenho", c: "#2a7ad8", th: 3, l: "Seu histórico conta", p: "Cada colocação fica guardada. A trajetória pesa no lip sync, na vaga da final e na coroa.", a: [[70, 1.5], [150, 2], [230, 1.5]],
      it: [["📊", "Onde ver", "📊 Desempenho, na barra de baixo."], ["📈", "Crescimento", "Quem melhora ao longo da temporada ganha pontos de crescimento."], ["💋", "Lip syncs", "Sobreviver a um lip sync também conta a seu favor."], ["📋", "Ficha", "Depois dos jurados, 📋 Ver minha ficha mostra de onde veio cada ponto."]] },
    { n: "Eliminação", c: "#8a1ad8", th: 11, l: "Apaga a luz", p: "As duas piores fazem o Lip Sync de Sobrevivência. Quem vence a dublagem sempre fica.", a: [[100, 2], [200, 2]],
      it: [["💋", "Dublagem", "Siga o ritmo. Amigas torcem por você e isso ajuda."], ["🏳️", "Brilho Duplo", "Raro: as duas foram bem e ninguém sai."], ["💔", "Apagão Duplo", "Raro: nenhuma convenceu e as duas saem."], ["🎥", "Confessionário", "Depois, conte a sua versão. O tom muda sua fama e suas relações."], ["👀", "Saiu?", "Você pode assistir ao resto da temporada."], ["⭐", "All Stars", "As duas melhores dublam, e a vencedora decide quem sai."]] },
    { n: "Alianças", c: "#ff4fa8", th: 9, l: "Relacionamentos: amigas, rivais e segredos", p: "Cada queen tem amizade própria com você. Conversando, você descobre história, sonhos, medos e, com muita confiança, segredos.", a: [[110, 2], [190, 2]],
      it: [["🤝", "Aliança", "Pede boa amizade e vale a temporada inteira."], ["🕸️", "Unir contra", "Combine com outra queen. Só vale no episódio."], ["💄", "Pacto do batom", "No All Stars, dura três episódios."], ["💘", "Romance", "Pode virar casal na Werk Room."], ["😈", "Maldade", "Sabotagens funcionam, mas podem ser descobertas."], ["😌", "Amizade alta", "Quem gosta de você torce. Quem não gosta pode sabotar."]] },
    { n: "A coroa", c: "#c48a1a", th: 1, l: "Como vencer", p: "Chegue à Grande Final, converse com a Madame Lantejoula e vença o Lip Sync pela Coroa.", a: [[60, 1.5], [150, 2], [240, 1.5]],
      it: [["👑", "Regularidade", "Vitórias e destaques levam você mais longe."], ["📈", "Fama", "Sobe com bons resultados e pesa com os jurados."], ["🏅", "Conquistas", "Algumas liberam talismãs para a temporada seguinte."], ["🖼️", "Hall da Fama", "A campeã ganha um retrato na parede principal."]] },
    { n: "Controles", c: "#3a3340", th: 8, l: "Controle remoto", p: "O jogo salva sozinho no começo de cada episódio e quando você salva na Werk Room.", a: [[150, 2]],
      it: [["🕹️", "Andar", "WASD, setas ou um toque no chão."], ["👆", "Interagir", "E, Espaço ou Enter."], ["↩️", "Voltar", "Esc ou a seta no alto da tela."], ["⚙️", "Ajustes", "A engrenagem abre a pausa, o som e o vídeo."]] },
  ];
  let GP = -1; // na temporada abre na página da Tina; no menu, em Primeiros passos
  const gArt = {};
  function guArt(i) {
    if (gArt[i]) return gArt[i];
    const p = GU[i],
      C = VT.casts[i] || gen(5);
    return (gArt[i] = cv(300, 136, (g) => {
      const s = V.scene(p.th, 300, 136, 96);
      g.drawImage(s.c, 0, 0);
      try {
        s.an && s.an(g, s.o, s.id, 2.3, 150);
      } catch (e) {}
      g.globalAlpha = 1;
      const M = p.a.map((a, k) => [a, k]).sort((a, b) => a[0][1] - b[0][1]);
      M.forEach(([[x, z], k]) => V.cut(g, C[k % C.length], p.n == "Eliminação" && k ? 33 : V.POSE[(k + i) % 5], x, z == 2 ? 138 : z == 1.5 ? 128 : 118, z, p.n == "Werk Room" || p.n == "Alianças" ? null : shwPromoO(SHW_ID[p.th], k, k), z == 2 ? "#ffffff" : SHW_ID[p.th].a, null, p.th == 3));
      X8.F(g, p.c, 0, 0, 5, 136);
    }));
  }
  CX.guia = (n) => {
    GP = (n + GU.length) % GU.length;
    sfx("shelf");
    ajuda();
  };
  ajuda = function () {
    gm("full");
    if (GP < 0) GP = typeof g9In == "function" && g9In() ? 0 : 1;
    const p = GU[GP];
    A.innerHTML = `<div class="cx cx-gui" data-k=ajuda data-l=rosa data-t="Como jogar" data-o="GUIA DA TINA" data-th=${p.th} data-back="window.title()"><nav class=cx-idx aria-label="capítulos">${GU.map((x, n) => `<button type=button class="${n == GP ? "on" : ""}" aria-current=${n == GP} style="--c:${x.c}" onclick="CX.guia(${n})">${x.n}</button>`).join("")}</nav><article class="cx-pg cx-no${p.ex ? " cx-gt" : ""}" style="--c:${p.c}"><div class=cx-il></div><div class=cx-tx2><p class=cx-ch>Guia da Tina</p><h2 class=cxp aria-label="${esc(p.l)}"></h2><p class=cx-ld>${p.p}</p><div class=cx-cds>${p.it.map(([i, t, x]) => `<div>${LB[i] ? `<span class="pill ${i}">${LB[i]}</span>` : `<i aria-hidden=true>${i}</i>`}<span><b>${t}</b>${x}</span></div>`).join("")}</div>${p.ex ? p.ex() : ""}<footer><button type=button aria-label="página anterior" onclick="CX.guia(${GP - 1})">◀</button><span>página ${GP + 1} de ${GU.length}</span><button type=button aria-label="próxima página" onclick="CX.guia(${GP + 1})">▶</button></footer></div></article></div>`;
    if (has) {
      A.querySelector(".cx-il").appendChild(V.clone(guArt(GP)));
      A.querySelector(".cxp").appendChild(sign(p.l, { ...LT.papel, r: [p.c, X8.mix(p.c, "#000000", 0.35)] }, 24, Math.min(720, innerWidth - 60), 2));
      const on = A.querySelector(".cx-idx .on");
      on && on.scrollIntoView && on.scrollIntoView({ block: "nearest", inline: "center" });
    }
    sync();
  };
  document.addEventListener("keydown", (e) => {
    if (GMODE != "full" || CX.k != "ajuda" || pzOpen() || VT.busy()) return;
    if (e.key == "ArrowRight") CX.guia(GP + 1);
    else if (e.key == "ArrowLeft") CX.guia(GP - 1);
  });

  // ================= 7. AJUSTES (menu de configuração da TV) =================
  // mesmas ações e mesmas chaves de settings.js; só a apresentação mudou
  const row = (l, d, v, on, js) => `<button type=button class="pz-tog${on ? " on" : ""}" onclick="${js}" role=switch aria-checked=${!!on}><span class=pz-l><b>${l}</b><small>${d}</small></span><i>${v}</i></button>`;
  const pzTogN = (k, l, d) => row(l, d, CFG[k] ? "LIGADO" : "DESLIGADO", CFG[k], `cfgSet('${k}',${CFG[k] ? 0 : 1})`);
  pzHtml = function () {
    const ins = !!(INS && S && S.qs && Q[S.me]),
      fs = !!document.fullscreenElement,
      T = { jogo: ins || INS ? "Temporada" : "Geral", audio: "Som", video: "Imagem", ajuda: "Controles" },
      promo = ins && S.promo && !(WD && WD.cfg && WD.cfg.kind == "game");
    let b = "";
    if (PZT == "jogo") {
      b = `${
        ins
          ? `<div class=pz-info>${av(Q[S.me], 56)}<div><b>${Q[S.me].n}</b><span class=sm>${snLbl()} · ${ce().f ? "Grande Final" : "episódio " + (S.ep + 1)} · ${S.qs.length} queens · ${["Normal", "Difícil", "Real"][S.dif || 0]}</span>${typeof arcTxt == "function" ? `<span class=sm>${arcTxt()}</span>` : ""}</div></div>`
          : ""
      }<div class=pz-grp><b class=pz-gt>Velocidade dos textos</b><div class=pz-seg>${["Lenta", "Normal", "Rápida"].map((t, i) => `<button type=button class="${CFG.speed == i ? "on" : ""}" aria-pressed=${CFG.speed == i} onclick="cfgSet('speed',${i})">${t}</button>`).join("")}</div></div><div class=pz-act>${
        ins && !S.spec && S.ph == "show"
          ? `<p class=sm>Durante o episódio o jogo não salva. Ele salva sozinho no começo de cada episódio e quando você salva na Werk Room.</p>`
          : ins && !S.spec
            ? `<button class="btn big" onclick="save();toast('Temporada salva na fita ${S.slot}.','💾')">Salvar agora</button>`
            : ""
      }${promo ? `<button class="btn ghost" onclick="optsClose();setTimeout(shwPromo,60)">Rever a promo da temporada</button>` : ""}${
        ins && !S.spec && S.ph == "show"
          ? `<button class="btn ghost" onclick="optsClose();window.title()">Sair para a videoteca (perde este episódio)</button>`
          : ins && !S.spec
            ? `<button class="btn ghost" onclick="save();optsClose();window.title()">Salvar e sair para a videoteca</button>`
            : INS
              ? `<button class="btn ghost" onclick="optsClose();window.title()">Sair para a videoteca</button>`
              : `<button class="btn ghost" onclick="optsClose();rstc()">Zerar todos os dados</button>`
      }</div>`;
    } else if (PZT == "audio")
      b = `${row("Som geral", "silencia tudo de uma vez", MUTE ? "MUDO" : "LIGADO", !MUTE, "MUTE=!MUTE;auVol();hudR();opts()")}${pzTogN("music", "Trilha sonora", "músicas por cena: menu, Werk Room, julgamento, coroação")}${pzSl("mus", "Volume da música")}${pzSl("sfx", "Volume dos efeitos")}`;
    else if (PZT == "video")
      b = `${pzTogN("cine", "Cenas cinematográficas", "entradas do elenco, vitórias, críticas, eliminações e reviravoltas")}${pzTogN("motion", "Transições e movimento", "vinhetas, trocas de canal e tremor da câmera")}${pzTogN("fx", "Flashes e estática", "clarões, flashes da plateia e chuvisco")}${pzTogN("crt", "Filtro de TV antiga", "linhas de varredura também durante o jogo")}${row("Tela cheia", "também com a tecla F11 do navegador", fs ? "LIGADO" : "DESLIGADO", fs, "fsTog()")}`;
    else
      b = `<div class=pz-keys><p><kbd>WASD</kbd><kbd>↑←↓→</kbd><span>andar (${"clique"} no chão também funciona)</span></p><p><kbd>E</kbd><kbd>Espaço</kbd><kbd>Enter</kbd><span>interagir e confirmar nas provas</span></p><p><kbd>Esc</kbd><span>voltar, fechar ou abrir esta tela</span></p><p>👥 📊 🧭 📋 📰<span>na barra de baixo: amizades, desempenho, trajetórias, acordos e diário</span></p></div>`;
    return `<div class=pz-card role=dialog aria-modal=true aria-label="Ajustes"><div class=pz-h><button class="btn sm ghost" onclick=optsClose() aria-label="voltar">✕</button><b class=cx-aj aria-label="Ajustes"></b><span>${ins ? "PAUSA" : "MENU"}</span></div><div class=pz-tabs role=tablist>${Object.entries(T)
      .map(([k, l]) => `<button type=button role=tab aria-selected=${PZT == k} class="${PZT == k ? "on" : ""}" onclick="opts('${k}')">${l}</button>`)
      .join("")}</div><div class=pz-b>${b}</div></div>`;
  };
  {
    const op = opts;
    opts = function () {
      const r = op.apply(this, arguments),
        t = $("#pause") && $("#pause").querySelector && $("#pause").querySelector(".cx-aj");
      document.querySelectorAll("#pause input[type=range]").forEach((i) => {
        const v = () => i.style.setProperty("--v", i.value + "%");
        v();
        i.addEventListener("input", v);
      });
      if (t && has) t.appendChild(sign("Ajustes", LT.tv, 25, 400, 2));
      return r;
    };
  }

  // ================= 8. ZERAR, MÚSICAS, MODO MADAME =================
  rstc = function () {
    gm("full");
    const n = hofl().length,
      sv = [1, 2, 3].filter((k) => load(k)).length,
      se = new Set(hofl().map((x) => x.ss)).size;
    A.innerHTML = `<div class="cx cx-zer" data-k=zerar data-l=placa data-t="Zerar tudo" data-o="DESMAGNETIZAR" data-th=3 data-back="window.title()"><div class=cx-art data-bad></div><div><p class=cx-kk>Atenção: não dá para desfazer</p><p class=cx-ld2>O ímã passa por todas as fitas. Você perde:</p><ul><li><b>${sv}</b> ${sv == 1 ? "temporada gravada" : "temporadas gravadas"}</li><li><b>${n}</b> ${n == 1 ? "queen" : "queens"} do Hall da Fama, em <b>${se}</b> ${se == 1 ? "temporada" : "temporadas"}</li></ul><p class=sm>As conquistas e os talismãs continuam com você.</p><div class=cx-bt><button class="btn cx-dg" onclick="CX.rst(this)">Zerar tudo</button></div></div></div>`;
    has && A.querySelector("[data-bad]").appendChild(V.clone(V.part({ k: "bad", key: "zerar", T: V.SP.bad, no: "ADEUS", foot: "DESMAGNETIZADA" }, "c")));
    sync();
  };
  CX.rst = (b) => {
    if (!b.dataset.s) {
      b.dataset.s = 1;
      b.textContent = "Tem certeza? Zerar mesmo";
      return sfx("tick");
    }
    rst();
  };
  // fita cassete com os carretéis girando
  function k7(a) {
    return cv(120, 76, (g) => {
      X8.F(g, "#0b0214", 0, 0, 120, 76);
      X8.F(g, "#2a2a3a", 2, 2, 116, 72);
      X8.F(g, "#3a3a4e", 2, 2, 116, 2);
      X8.F(g, "#f4efe4", 10, 8, 100, 46);
      ["#e8203a", "#ff9f1a", "#ffd24a", "#2fb47a"].forEach((c, k) => X8.F(g, c, 10, 18 + k * 3, 100, 3));
      X8.text(g, "AS MINHAS MAIS PEDIDAS", 60, 10, "#14031f", 1, "center");
      X8.F(g, "#14101a", 26, 32, 68, 18);
      [42, 78].forEach((x) => {
        X8.ell(g, "#f4efe4", x, 41, 7, 7);
        X8.ell(g, "#14101a", x, 41, 4, 4);
        for (let k = 0; k < 3; k++) {
          const r = a + (k * Math.PI * 2) / 3;
          X8.F(g, "#f4efe4", x + Math.cos(r) * 4 - 1, 41 + Math.sin(r) * 4 - 1, 2, 2);
        }
      });
      X8.poly(g, "#1c1c28", [[26, 74], [32, 58], [88, 58], [94, 74]]);
      [[6, 6], [112, 6], [6, 68], [112, 68]].forEach(([x, y]) => X8.F(g, "#8a8a9e", x, y, 3, 3));
    });
  }
  {
    const mv = musV;
    musV = function () {
      const r = mv.apply(this, arguments);
      const h = A.querySelector("h2");
      if (!h) return r;
      const w = document.createElement("div");
      w.className = "cx cx-mus";
      Object.assign(w.dataset, { k: "mus", t: "Minhas músicas", o: "LADO A", th: 8, l: "gelo", back: "window.title()" });
      h.remove();
      // o "Voltar" do fim da página é a seta do topo
      A.querySelectorAll("button").forEach((b) => /title\(\)/.test(b.getAttribute("onclick") || "") && b.remove());
      const side = document.createElement("div"),
        list = document.createElement("div");
      side.className = "cx-k7";
      list.className = "cx-lst";
      [...A.childNodes].forEach((e, n) => (n == 0 ? side : list).appendChild(e));
      has && side.prepend(k7(0.4));
      const f = side.querySelector("input[type=file]");
      if (f) {
        const l = document.createElement("label");
        l.className = "btn big";
        l.textContent = "Escolher músicas";
        f.before(l);
        l.appendChild(f);
      }
      w.append(side, list);
      A.replaceChildren(w);
      sync();
      return r;
    };
  }
  {
    const mh = mmHome;
    mmHome = function () {
      const r = mh.apply(this, arguments);
      if (!has) return r;
      const w = document.createElement("div"),
        tx = document.createElement("div"),
        art = document.createElement("div");
      w.className = "cx cx-mm";
      Object.assign(w.dataset, { k: "mm", t: "Modo Madame", o: "ESPECIAL", th: 11, l: "rosa", back: "window.title()" });
      art.className = "cx-art";
      art.appendChild(V.clone(V.part({ k: "mm", key: "mm", T: V.SP.mm, no: "ESPECIAL", foot: "VOCE JULGA" }, "c")));
      A.querySelector("h2").remove();
      [...A.querySelectorAll("button")].forEach((b) => /title\(\)/.test(b.getAttribute("onclick")) && b.remove());
      [...A.childNodes].forEach((e) => tx.appendChild(e));
      w.append(art, tx);
      A.replaceChildren(w);
      sync();
      return r;
    };
  }
  // fliperama: uma máquina por jogo, com a tela acesa na cor dela
  {
    const ar = arcade;
    arcade = function () {
      const r = ar.apply(this, arguments),
        row = A.querySelector(".pan .row");
      if (!row) return r;
      row.className = "cx-arc";
      row.querySelectorAll("button").forEach((b, k) => {
        const m = /^(\S+)\s+(.+)$/.exec(b.textContent.trim());
        if (!m) return;
        b.className = "cx-maq";
        b.style.setProperty("--c", ["#ff3048", "#ff9f1a", "#2fb47a", "#2a7ad8", "#b03af0", "#ff5ab8"][k % 6]);
        b.innerHTML = `<i aria-hidden=true>${m[1]}</i><b>${m[2]}</b>`;
      });
      return r;
    };
  }
  // painéis e menus suspensos recebem os mesmos letreiros
  {
    const sr = sideR;
    sideR = function () {
      const r = sr.apply(this, arguments);
      inkify($("#panel"));
      return r;
    };
    const ec = epCard;
    epCard = function () {
      const r = ec.apply(this, arguments);
      inkify($("#tcard"));
      return r;
    };
  }

  if (has && typeof MutationObserver != "undefined") {
    build();
    const run1 = () => {
      try {
        sync();
      } catch (e) {
        console.error("[canal10]", e);
      }
    };
    const mo = new MutationObserver(run1);
    mo.observe(A, { childList: true, subtree: true });
    mo.observe($("#game"), { attributes: true, attributeFilter: ["data-mode"] });
    mo.observe($("#m"), { childList: true });
    window.addEventListener("resize", run1);
    run1();
  }
  CX.sync = sync;
})();
