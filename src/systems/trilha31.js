// ================= TRILHA 31 · a banda do jogo =================
// Antes: 4 acordes em laço, notas de osciladores puros e nenhuma melodia (soava sombrio e repetitivo).
// Agora: cada música tem parte A, parte B, melodia escrita, linha de baixo, bateria com viradas e um
// arranjo que muda a cada 4 compassos. Continua tudo sintetizado: nenhum arquivo, nenhum direito autoral.
//
// Como ler uma faixa de T31:
//   b: BPM · k: nota da tônica (MIDI) · sw: balanço (0 a 0.3) · g: base rítmica (T31_BASE)
//   A / B: acordes das duas partes (1 por compasso)
//   a / m: melodias das partes A e B, 1 texto por compasso, com notas "passo:grau:duração"
//          (passo 0-15 dentro do compasso; grau da escala maior, 8 = oitava; # e b alteram)
//   mi: instrumento da melodia · f: arranjo (cada item = 4 compassos)
// Letras do arranjo: d bateria · b baixo · c acordes · p cordas · r arpejo · m melodia
(() => {
  const V = { ctx: null, bus: null, pump: null, wet: null, rev: null, eco: null };
  const hz = (n) => 440 * Math.pow(2, (n - 69) / 12);

  // ---------- mesa: seco, sala (reverb), eco e um canal que "respira" com o bumbo ----------
  function sala(c) {
    V.ctx = c;
    V.bus = null;
    V.rev = c.createConvolver();
    const n = Math.max(1, Math.floor(c.sampleRate * 1.5)),
      ir = c.createBuffer(2, n, c.sampleRate);
    for (let h = 0; h < 2; h++) {
      const d = ir.getChannelData(h);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
    }
    V.rev.buffer = ir;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 5200;
    V.rev.connect(lp);
    lp.connect(MU.out);
    V.eco = c.createDelay(1);
    const fb = c.createGain(),
      ev = c.createGain();
    fb.gain.value = 0.3;
    ev.gain.value = 0.5;
    V.eco.connect(fb);
    fb.connect(V.eco);
    V.eco.connect(ev);
    ev.connect(MU.out);
  }
  // cada música entra por canais próprios: ao trocar, a anterior some sem deixar notas penduradas
  function canais(T) {
    const c = MU.ctx;
    if (V.ctx !== c) sala(c);
    fecha();
    V.bus = c.createGain();
    V.bus.gain.value = T.v;
    V.bus.connect(MU.out);
    V.pump = c.createGain();
    V.pump.connect(V.bus);
    [V.esq, V.dir] = [-0.35, 0.35].map((x) => {
      const p = c.createStereoPanner();
      p.pan.value = x;
      p.connect(V.bus);
      return p;
    });
    V.wet = c.createGain();
    V.wet.gain.value = 0.32 * T.v;
    V.wet.connect(V.rev);
    V.del = c.createGain();
    V.del.gain.value = 0.22 * T.v;
    V.del.connect(V.eco);
    V.eco.delayTime.value = Math.min(0.9, (60 / T.b) * 0.75);
  }
  function fecha() {
    if (!V.bus || V.ctx !== MU.ctx) return;
    const t = V.ctx.currentTime;
    [V.bus, V.wet, V.del].forEach((g) => {
      g.gain.cancelScheduledValues(t);
      g.gain.setTargetAtTime(0, t, 0.05);
      setTimeout(() => g.disconnect(), 600);
    });
    V.bus = null;
  }

  // ---------- blocos ----------
  // saída com envelope: ataque a, sustenta até d, solta em r. o = { wet, del, pump, pan: -1 esquerda, 1 direita }
  function sai(t, a, d, r, v, o) {
    const g = MU.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setTargetAtTime(v * (o.sus == null ? 0.7 : o.sus), t + a, o.dec || 0.12);
    g.gain.setTargetAtTime(0.0001, t + Math.max(a, d), r / 4);
    g.connect(o.pump ? V.pump : o.pan ? (o.pan < 0 ? V.esq : V.dir) : V.bus);
    if (o.wet) g.connect(V.wet);
    if (o.del) g.connect(V.del);
    return g;
  }
  function osc(type, f, t, fim, dst, det) {
    const o = MU.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (det) o.detune.value = det;
    o.connect(dst);
    o.start(t);
    o.stop(fim);
    o.onended = () => dst.disconnect(); // solta os nós assim que a nota acaba
    return o;
  }
  function filtro(type, f, q) {
    const l = MU.ctx.createBiquadFilter();
    l.type = type;
    l.frequency.value = f;
    if (q) l.Q.value = q;
    return l;
  }
  function chiado(t, d, type, f, v, q, o) {
    const s = MU.ctx.createBufferSource(),
      l = filtro(type, f, q),
      g = sai(t, 0.001, 0.001, d * 1.6, v, Object.assign({ sus: 1 }, o));
    s.buffer = MU.noise;
    s.loop = true;
    s.connect(l);
    l.connect(g);
    s.start(t, Math.random() * 0.3);
    s.stop(t + d * 2 + 0.05);
    s.onended = () => g.disconnect();
  }
  function gota(t, f, f2, d, v, type, o) {
    const g = sai(t, 0.002, 0.002, d * 1.5, v, Object.assign({ sus: 1 }, o)),
      x = osc(type || "sine", f, t, t + d * 2 + 0.05, g);
    x.frequency.exponentialRampToValueAtTime(f2, t + d * 0.6);
  }

  // ---------- percussão ----------
  const DR = {
    k: (t, v) => {
      gota(t, 160, 48, 0.24, 0.62 * v);
      chiado(t, 0.008, "highpass", 2500, 0.07 * v);
      const p = V.pump.gain;
      p.setTargetAtTime(0.45, t, 0.008);
      p.setTargetAtTime(1, t + 0.07, 0.07);
    },
    c: (t, v) => {
      [0, 0.011, 0.023].forEach((d) => chiado(t + d, 0.02, "bandpass", 1500, 0.2 * v, 1.1));
      chiado(t + 0.03, 0.12, "bandpass", 1700, 0.24 * v, 0.8, { wet: 1 });
    },
    s: (t, v) => {
      gota(t, 230, 170, 0.09, 0.18 * v, "triangle");
      chiado(t, 0.12, "highpass", 1700, 0.19 * v, 0, { wet: 1 });
    },
    h: (t, v) => chiado(t, 0.025, "highpass", 8200, 0.085 * v, 0, { pan: 1 }),
    o: (t, v) => chiado(t, 0.13, "highpass", 7400, 0.085 * v, 0, { pan: 1 }),
    g: (t, v) => chiado(t, 0.035, "bandpass", 6200, 0.075 * v, 1, { pan: -1 }), // ganzá
    u: (t, v) => gota(t, 92, 62, 0.34, 0.55 * v), // surdo
    t: (t, v) => gota(t, 1750, 1500, 0.035, 0.07 * v, "triangle", { pan: 1, wet: 1 }), // tamborim
    a: (t, v) => gota(t, 1180, 1175, 0.12, 0.035 * v, "triangle", { pan: -1, wet: 1 }), // agogô grave
    A: (t, v) => gota(t, 1575, 1570, 0.12, 0.035 * v, "triangle", { pan: -1, wet: 1 }), // agogô agudo
    q: (t, v) => gota(t, 330, 250, 0.12, 0.15 * v, "sine", { pan: -1, wet: 1 }), // conga
    r: (t, v) => gota(t, 820, 640, 0.03, 0.12 * v, "triangle", { wet: 1 }), // aro
    e: (t, v) => chiado(t, 0.05, "bandpass", 2600, 0.14 * v, 3, { wet: 1 }), // estalo de dedos
    P: (t, v) => chiado(t, 0.75, "highpass", 5200, 0.1 * v, 0, { wet: 1, pan: -1 }), // prato
  };

  // ---------- instrumentos: (t, notas MIDI, duração em s, volume). O acorde inteiro divide um filtro e um envelope (leve) ----------
  const IN = {
    // piano elétrico (FM): quente, com um sininho no ataque
    ep: (t, ns, d, v, o) => {
      const fim = t + d + 0.5,
        g = sai(t, 0.004, d, 0.4, v, Object.assign({ wet: 1, sus: 0.45, dec: 0.35 }, o));
      ns.forEach((n) => {
        const f = hz(n),
          c = osc("sine", f, t, fim, g),
          mg = MU.ctx.createGain();
        mg.gain.setValueAtTime(f * 1.5, t);
        mg.gain.exponentialRampToValueAtTime(f * 0.15, t + 0.35);
        osc("sine", f, t, fim, mg);
        mg.connect(c.frequency);
      });
    },
    // piano de house: brilhante e curto
    pn: (t, ns, d, v, o) => {
      const l = filtro("lowpass", 5200),
        g = sai(t, 0.003, d, 0.3, v, Object.assign({ wet: 1, sus: 0.3, dec: 0.22 }, o)),
        fim = t + d + 0.4;
      l.frequency.setValueAtTime(5200, t);
      l.frequency.setTargetAtTime(1300, t, 0.16);
      l.connect(g);
      ns.forEach((n, i) => osc("sawtooth", hz(n), t, fim, l, i % 2 ? -5 : 5));
      if (ns.length == 1) osc("triangle", hz(ns[0]), t, fim, l, -4);
    },
    // cordas de disco
    st: (t, ns, d, v, o) => {
      const l = filtro("lowpass", 3000),
        g = sai(t, Math.min(0.12, d * 0.3), d, 0.5, v, Object.assign({ wet: 1, sus: 0.9 }, o));
      l.connect(g);
      const par = ns.length == 1 ? [-9, 8] : [0]; // sozinha dobra a voz; em acorde, uma basta
      ns.forEach((n, i) => par.forEach((x) => osc("sawtooth", hz(n), t, t + d + 0.6, l, x || i * 7 - 7)));
    },
    // metais
    br: (t, [n], d, v, o) => {
      const l = filtro("lowpass", 900, 1),
        g = sai(t, 0.015, d, 0.15, v, Object.assign({ wet: 1, sus: 0.75 }, o));
      l.frequency.setValueAtTime(900, t);
      l.frequency.linearRampToValueAtTime(3800, t + 0.05);
      l.frequency.setTargetAtTime(1900, t + 0.06, 0.12);
      l.connect(g);
      [-7, 7].forEach((x) => osc("sawtooth", hz(n), t, t + d + 0.25, l, x));
    },
    // sintetizador da melodia, com vibrato nas notas longas
    ld: (t, [n], d, v, o) => {
      const l = filtro("lowpass", 3600),
        g = sai(t, 0.012, d, 0.2, v, Object.assign({ wet: 1, del: 1, sus: 0.8 }, o)),
        fim = t + d + 0.3;
      l.connect(g);
      const a = osc("sawtooth", hz(n), t, fim, l, -6),
        b = osc("square", hz(n), t, fim, l, 6);
      if (d > 0.3) {
        const vg = MU.ctx.createGain();
        vg.gain.setValueAtTime(0, t + 0.15);
        vg.gain.linearRampToValueAtTime(11, t + 0.35);
        osc("sine", 5.6, t, fim, vg);
        vg.connect(a.detune);
        vg.connect(b.detune);
      }
    },
    // dedilhado / pizzicato
    pl: (t, ns, d, v, o) => {
      const l = filtro("lowpass", 4200),
        g = sai(t, 0.002, 0.03, 0.4, v, Object.assign({ wet: 1, del: 1, sus: 0.8 }, o));
      l.frequency.setValueAtTime(4200, t);
      l.frequency.setTargetAtTime(700, t, 0.07);
      l.connect(g);
      ns.forEach((n) => osc("sawtooth", hz(n), t, t + 0.6, l));
    },
    // marimba
    mb: (t, ns, d, v, o) => {
      const g = sai(t, 0.002, 0.04, 0.55, v, Object.assign({ wet: 1, sus: 0.8 }, o));
      ns.forEach((n) => osc("sine", hz(n), t, t + 0.8, g));
      gota(t, hz(ns[0]) * 4, hz(ns[0]) * 3.98, 0.05, v * 0.35);
    },
    // flauta
    fl: (t, [n], d, v, o) => {
      const g = sai(t, 0.04, d, 0.2, v, Object.assign({ wet: 1, del: 1, sus: 0.9 }, o)),
        a = osc("triangle", hz(n), t, t + d + 0.3, g),
        vg = MU.ctx.createGain();
      vg.gain.value = 9;
      osc("sine", 5.1, t, t + d + 0.3, vg);
      vg.connect(a.detune);
    },
    // videogame
    sq: (t, ns, d, v, o) => {
      const l = filtro("lowpass", 5200),
        g = sai(t, 0.003, d * 0.9, 0.09, v * 0.8, Object.assign({ del: 1, wet: 1, sus: 0.6 }, o));
      l.connect(g);
      ns.forEach((n) => osc("square", hz(n), t, t + d + 0.15, l));
    },
  };
  // peso de cada instrumento, para nenhum gritar mais que o outro
  const PESO = { ep: 1.9, pn: 2.2, st: 1.55, br: 1.75, ld: 1.15, pl: 4, mb: 2.9, fl: 1.9, sq: 2 };
  const toca = (i, t, ns, d, v, o) => IN[i](t, ns, d, v * PESO[i], o || {});
  function baixo(t, n, d, v, liso) {
    const l = filtro("lowpass", liso ? 420 : 1300, liso ? 0 : 3),
      g = sai(t, 0.006, d, 0.08, v, { sus: 0.75 });
    if (!liso) {
      l.frequency.setValueAtTime(1300, t);
      l.frequency.setTargetAtTime(380, t, 0.07);
    }
    l.connect(g);
    osc(liso ? "triangle" : "sawtooth", hz(n), t, t + d + 0.15, l);
    osc("sine", hz(n), t, t + d + 0.15, g);
  }

  // ---------- acordes ----------
  const NT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
    QL = { "": [0, 4, 7], m: [0, 3, 7], 6: [0, 4, 7, 9], 7: [0, 4, 7, 10], 9: [0, 4, 10, 14], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11] };
  const AC = {};
  function acorde(s) {
    if (AC[s]) return AC[s];
    const [, l, x, q] = /^([A-G])([#b]?)(.*)$/.exec(s),
      r = (NT[l] + (x == "#" ? 1 : x == "b" ? 11 : 0)) % 12,
      iv = QL[q];
    // tudo dentro da mesma oitava: de um acorde para o outro as notas andam pouco (som de banda, não de bloco)
    const vz = iv.map((i) => 55 + ((((r + i - 55) % 12) + 12) % 12)).sort((a, b) => a - b);
    return (AC[s] = { r: 33 + ((r + 3) % 12), iv, vz });
  }
  const ESC = [0, 2, 4, 5, 7, 9, 11];
  function grau(k, g) {
    const al = g[0] == "#" ? 1 : g[0] == "b" ? -1 : 0,
      n = +g.replace(/[#b]/, "") - 1;
    return k + ESC[n % 7] + 12 * Math.floor(n / 7) + al;
  }

  // ---------- bases rítmicas (16 passos por compasso) ----------
  // bateria: X forte, x normal, o fraco · acordes: x toca, - segura
  // baixo: 1 fundamental, 3 terça, 5 quinta, 8 oitava, 7 sétima, > chega no próximo acorde, - segura
  const T31_BASE = {
    disco: { d: { k: "X...X...X...X...", c: "....x.......x...", h: "x.oox.oox.oox.oo", o: "..x...x...x...x." }, b: "1-8-1-8-1-8-5-8-", c: "..x..x..x..x..x.", ci: "pn" },
    house: { d: { k: "X...X...X...X...", c: "....X.......X...", h: "o..xo..xo..xo..x", o: "..X...X...X...X.", q: "...o..x....o..x." }, b: "..1-..1.8-.1..5-", c: "x--x--x---x--x--", ci: "pn" },
    funk: { d: { k: "X..x..x...x.....", s: "....X..o.o..X..o", h: "xoxoxoxoxoxoxoxo", q: "......o...x...o." }, b: "1-.1..8.1-.5.78.", c: "....x..x....x.x.", ci: "ep" },
    pop: { d: { k: "X.....x.X.x.....", c: "....X.......X...", h: "x.x.x.x.x.x.x.x.", g: "oxoxoxoxoxoxoxox" }, b: "1-1-1-1-1-1-5-8-", c: "x--x--x---x--x--", ci: "pl" },
    samba: { d: { u: "o...X...o...X..x", g: "XoxXXoxXXoxXXoxX", t: "x.x.xx.x.x.xx.x.", a: "x.....x...x.....", A: "...x....x....x..", q: "..o..x....o..x.." }, b: "1--1--5-5--5--1-", c: "x.x..x.x.x..x.x.", ci: "pl", l: 1 },
    bossa: { d: { k: "x..ox..ox..ox..o", r: "x..x..x...x..x..", g: "xoxoxoxoxoxoxoxo" }, b: "1-----5-5-----1-", c: "x--x---x--x-x---", ci: "ep", l: 1 },
    lounge: { d: { k: "X.....o.x.......", e: "....X.......X...", h: "x.o.x.oox.o.x.oo" }, b: "1---3---5---7-->", c: "..x--.x--..x--..", ci: "ep", l: 1 },
    latin: { d: { k: "X...X...X...X...", s: "...x..x....x..x.", h: "x.x.x.x.x.x.x.x.", q: "..o..x..o..x.xo." }, b: "1--1--1-5--5--8-", c: "x..x..x.x..x..x.", ci: "pl" },
    chip: { d: { k: "X...X...X...X...", s: "....x.......x..o", h: "o.x.o.x.o.x.o.x." }, b: "1.8.1.8.1.8.5.8.", c: "..x...x...x...x.", ci: "sq" },
    tique: { d: { k: "X.....x.........", r: "x...o...x...o...", e: "....x.......x...", g: "o.o.o.o.o.o.o.o." }, b: "1.....1.5...1...", c: "..x.......x.....", ci: "mb", l: 1 },
    balada: { d: { k: "X.........x.....", r: "........x.......", g: "o.o.o.o.o.o.o.o." }, b: "1-------5---1---", c: "x-------x-------", ci: "ep", l: 1 },
  };
  const DANCA = ["A:dbc", "A:dbcm", "A:dbcpm", "B:dbcpm", "A:dbcr", "B:dbcprm", "A:cpm", "A:dbcprm"],
    CENA = ["A:dbc", "A:dbcm", "B:dbcm", "A:dbcp", "A:dbcpm", "B:dbcpm", "A:bcr", "A:dbcrm"],
    LENTA = ["A:c", "A:bcm", "A:dbcpm", "B:dbcpm", "A:dbcpm", "B:bcpm"];

  const T31 = {
    // ---------- cenas ----------
    menu: { n: "Abre a Cortina", b: 118, k: 65, g: "disco", mi: "st", f: DANCA, A: "Fmaj7 Dm7 Gm7 C7", B: "Bbmaj7 Am7 Gm7 C7",
      a: ["0:5:3 3:6:3 6:8:4 12:7:2 14:5:2", "0:6:6 8:5:2 10:3:4", "0:4:3 3:6:3 6:8:4 12:9:2 14:8:2", "0:7:6 8:5:6"],
      m: ["0:6:4 4:8:4 8:10:6", "0:10:6 8:9:2 10:7:4", "0:9:4 4:8:2 6:6:4 12:4:3", "0:5:4 4:7:4 8:9:6"] },
    werk: { n: "Werk Room", b: 106, k: 67, sw: 0.14, g: "funk", mi: "mb", f: CENA, A: "G Em7 C D7", B: "C D7 Bm7 Em7",
      a: ["0:5:2 2:6:2 4:5:2 6:3:4 12:1:2 14:2:2", "0:3:4 6:2:2 8:1:4", "0:1:2 2:3:2 4:4:2 6:6:4 12:5:2 14:4:2", "0:5:3 4:4:2 6:2:6"],
      m: ["0:6:3 3:6:3 6:5:2 8:4:6", "0:7:3 3:7:3 6:6:2 8:5:6", "0:9:3 3:9:3 6:8:2 8:7:6", "0:6:6 8:5:2 10:3:4"] },
    werk2: { n: "Camarim em Chamas", b: 104, k: 70, sw: 0.1, g: "funk", mi: "br", f: CENA, A: "Cm7 F9 Cm7 F9", B: "Ebmaj7 Dm7 Cm7 F7",
      a: ["0:2:2 3:4:2 6:6:3 10:5:2 12:4:2", "0:5:2 3:4:1 4:2:4 12:1:1 13:2:2", "0:2:2 3:4:2 6:6:3 10:8:2 12:9:3", "0:7:4 6:6:2 8:5:6"],
      m: ["0:6:6 6:8:2 8:10:6", "0:9:6 6:7:2 8:5:6", "0:6:4 4:5:2 6:4:2 8:2:6", "0:4:3 3:5:3 6:7:4 12:9:3"] },
    samba: { n: "Batuque de Lantejoula", b: 104, k: 62, g: "samba", mi: "fl", f: CENA, A: "D6 B7 Em7 A7", B: "Gmaj7 A7 F#m7 Bm7",
      a: ["0:3:2 3:5:2 6:6:2 8:5:4 14:3:2", "0:3:3 3:5:3 6:6:6", "0:6:2 3:8:2 6:9:2 8:8:2 10:6:4", "0:7:3 3:6:3 6:5:6"],
      m: ["0:8:3 3:8:3 6:6:2 8:4:6", "0:7:3 3:7:3 6:6:2 8:5:6", "0:5:3 3:7:3 6:9:6", "0:8:4 6:6:8"] },
    prep: { n: "Contagem Regressiva", b: 116, k: 64, g: "pop", mi: "ld", f: CENA, A: "E B C#m7 A", B: "A B G#m7 C#m7",
      a: ["0:5:2 2:5:2 4:6:2 6:5:4 12:3:3", "0:2:6 8:5:2 10:7:4", "0:8:2 2:8:2 4:7:2 6:6:4 12:5:3", "0:6:4 4:5:2 6:4:6"],
      m: ["0:8:4 4:6:4 8:4:6", "0:9:4 4:7:4 8:5:6", "0:10:4 4:9:4 8:7:6", "0:8:8 8:10:6"] },
    unt: { n: "Bastidores", b: 96, k: 60, g: "bossa", mi: "fl", f: CENA, A: "Dm7 G7 Cmaj7 A7", B: "Fmaj7 Em7 Dm7 G7",
      a: ["0:8:4 4:6:2 6:4:6", "0:7:4 4:6:2 6:5:6", "0:10:4 4:9:2 6:7:6", "0:6:4 4:#8:2 6:10:6"],
      m: ["0:10:6 6:8:2 8:6:6", "0:9:6 6:7:2 8:5:6", "0:8:6 6:6:2 8:4:6", "0:5:4 4:7:4 8:9:6"] },
    conf: { n: "Confessionário", b: 98, k: 63, sw: 0.28, g: "lounge", mi: "mb", f: CENA, A: "Ebmaj7 C7 Fm7 Bb7", B: "Abmaj7 Gm7 Fm7 Bb7",
      a: ["0:3:2 3:5:2 6:7:2 8:5:4", "0:6:2 3:5:2 6:3:6", "0:4:2 3:6:2 6:8:2 8:6:4", "0:5:2 3:4:2 6:2:6"],
      m: ["0:6:4 4:8:4 8:10:6", "0:9:6 8:7:6", "0:8:4 4:6:4 8:4:6", "0:5:4 4:7:4 8:9:6"] },
    runway: { n: "Passarela Elétrica", b: 124, k: 63, g: "house", mi: "ld", f: DANCA, A: "Abmaj7 Bb7 Gm7 Cm7", B: "Fm7 Gm7 Abmaj7 Bb7",
      a: ["0:8:2 3:8:2 6:10:4 12:9:2 14:8:2", "0:9:2 3:9:2 6:7:6", "0:7:2 3:7:2 6:9:4 12:8:2 14:7:2", "0:8:2 3:6:2 6:5:6"],
      m: ["0:6:6 8:8:6", "0:7:6 8:9:6", "0:8:6 8:10:6", "0:9:6 8:11:6"] },
    game: { n: "Arcade de Strass", b: 132, k: 72, g: "chip", mi: "sq", f: CENA, A: "C Am F G", B: "F G Em Am",
      a: ["0:3:2 2:5:2 4:8:2 6:5:2 8:3:4 14:5:2", "0:6:2 2:8:2 4:10:2 6:8:2 8:6:6", "0:8:2 2:6:2 4:4:2 6:6:2 8:8:4 14:9:2", "0:9:4 4:7:2 6:9:2 8:5:6"],
      m: ["0:8:3 3:8:3 6:6:4", "0:9:3 3:9:3 6:7:4", "0:10:3 3:9:3 6:7:4", "0:8:6 8:6:6"] },
    game2: { n: "Pixel Purpurina", b: 124, k: 69, g: "chip", mi: "sq", f: CENA, A: "A D Bm7 E7", B: "D E7 C#m7 F#m7",
      a: ["0:1:2 3:3:2 6:5:4 12:6:2 14:5:2", "0:4:2 3:6:2 6:8:6", "0:6:2 3:4:2 6:2:4 12:4:3", "0:5:2 3:7:2 6:9:6"],
      m: ["0:6:4 4:8:4 8:6:4", "0:7:4 4:9:4 8:7:4", "0:9:4 4:7:4 8:5:4", "0:8:4 4:6:4 8:10:6"] },
    // suspense de reality: relógio, estalo de dedos e pizzicato (tensão com deboche, não terror)
    tense: { n: "Veredito", b: 100, k: 60, g: "tique", mi: "pl", f: CENA, A: "Am7 Am7 Fmaj7 E7", B: "Dm7 G7 Cmaj7 E7",
      a: ["0:6:1 3:6:1 6:8:2", "0:10:1 3:10:1 6:8:2", "0:8:1 3:8:1 6:6:2", "0:7:1 3:7:1 6:#5:2"],
      m: ["0:4:6 8:6:6", "0:5:6 8:7:6", "0:8:6 8:10:6", "0:7:12"] },
    cine: { n: "Fofoca Quente", b: 104, k: 65, sw: 0.24, g: "lounge", mi: "pl", f: CENA, A: "Dm7 Dm7 Gm7 A7", B: "Bbmaj7 C7 Fmaj7 A7",
      a: ["0:6:2 3:8:2 6:10:3 12:9:2", "0:8:2 3:6:2 6:5:4", "0:6:2 3:8:2 6:9:3 12:8:2", "0:7:2 3:#5:2 6:3:4"],
      m: ["0:8:4 4:6:4 8:4:6", "0:7:4 4:5:4 8:9:6", "0:10:6 8:8:6", "0:9:4 4:7:4 8:#5:6"] },
    ballad: { n: "Lantejoula", b: 74, k: 60, g: "balada", mi: "pn", f: LENTA, A: "C G Am7 F", B: "F G Em7 Am7",
      a: ["0:5:4 4:8:4 8:7:2 10:8:4", "0:9:8 8:7:6", "0:8:4 4:10:4 8:9:2 10:8:4", "0:6:12"],
      m: ["0:8:6 8:10:6", "0:9:6 8:12:6", "0:12:4 4:10:4 8:9:6", "0:10:4 4:8:4 8:6:6"] },
    dx: { n: "Apagão", b: 70, k: 65, g: "balada", mi: "ep", f: LENTA, A: "Fmaj7 C Dm7 Bb", B: "Bbmaj7 F Gm7 C7",
      a: ["0:3:6 6:5:2 8:8:6", "0:7:6 8:5:6", "0:6:6 6:5:2 8:3:6", "0:4:12"],
      m: ["0:6:6 8:8:6", "0:5:6 8:3:6", "0:4:6 8:6:6", "0:5:12"] },
    finale: { n: "Grande Final", b: 76, k: 62, g: "balada", mi: "st", f: LENTA, A: "D A Bm7 G", B: "G A F#m7 Bm7",
      a: ["0:3:4 4:5:4 8:8:6", "0:7:4 4:5:4 8:9:6", "0:8:4 4:10:4 8:8:6", "0:6:6 8:8:6"],
      m: ["0:8:6 8:10:6", "0:9:6 8:12:6", "0:12:6 8:9:6", "0:10:4 4:8:4 8:6:6"] },
    anthem: { n: "Coroação", b: 122, k: 60, g: "disco", mi: "br", f: ["A:dbcpm", "B:dbcpm", "A:dbcprm", "B:dbcprm", "A:cpm", "A:dbcpr"], A: "F G C Am", B: "Dm7 G C F",
      a: ["0:8:3 3:8:3 6:10:2 8:11:6", "0:12:3 3:11:3 6:9:8", "0:10:3 3:10:3 6:9:2 8:8:6", "0:6:4 4:8:4 8:10:6"],
      m: ["0:9:6 8:11:6", "0:9:6 8:7:6", "0:8:4 4:10:4 8:12:6", "0:11:6 8:8:6"] },
    dsave: { n: "Brilho Duplo", b: 120, k: 65, g: "disco", mi: "br", f: DANCA, A: "F Bb C Dm7", B: "Bb C Am7 Dm7",
      a: ["0:5:3 3:5:3 6:8:6", "0:6:3 3:6:3 6:8:6", "0:7:3 3:7:3 6:9:6", "0:10:4 4:9:2 6:8:6"],
      m: ["0:8:4 4:6:4 8:4:6", "0:9:4 4:7:4 8:5:6", "0:10:4 4:9:4 8:7:6", "0:8:8 8:6:6"] },
    // ---------- lip syncs (o BPM comanda as setas: a batida cai sempre nos passos 0, 4, 8 e 12) ----------
    l1: { n: "Lantejoula Fever", b: 124, k: 67, g: "house", mi: "pn", f: DANCA, A: "Cmaj7 D7 Bm7 Em7", B: "Am7 D7 Gmaj7 Em7",
      a: ["0:8:3 3:8:3 6:10:4 12:9:2 14:8:2", "0:9:6 8:7:6", "0:7:3 3:7:3 6:9:4 12:8:2 14:7:2", "0:8:6 8:6:6"],
      m: ["0:9:4 4:8:4 8:6:6", "0:7:4 4:9:4 8:11:6", "0:10:6 8:9:6", "0:8:4 4:6:4 8:5:6"] },
    l2: { n: "Glitter Bomba", b: 128, k: 70, g: "disco", mi: "st", f: DANCA, A: "Bb Gm7 Ebmaj7 F7", B: "Ebmaj7 F7 Dm7 Gm7",
      a: ["0:5:2 2:5:2 4:3:2 6:5:4 12:6:2 14:5:2", "0:6:2 2:6:2 4:5:2 6:3:4 12:1:3", "0:4:2 2:4:2 4:6:2 6:8:4 12:9:2 14:8:2", "0:7:6 8:9:6"],
      m: ["0:10:6 8:8:6", "0:9:6 8:11:6", "0:9:3 3:7:3 6:5:6", "0:6:4 4:8:4 8:10:6"] },
    l3: { n: "Passarela Pop", b: 112, k: 65, sw: 0.08, g: "funk", mi: "br", f: DANCA, A: "F Eb Bb F", B: "Bb C Am7 Dm7",
      a: ["0:5:2 3:5:2 6:8:3 10:b7:2 12:5:2", "0:4:2 3:4:2 6:b7:3 10:4:2 12:2:3", "0:4:2 3:4:2 6:6:3 10:8:2 12:6:3", "0:5:4 6:3:2 8:1:6"],
      m: ["0:8:4 4:6:4 8:4:6", "0:9:4 4:7:4 8:5:6", "0:10:4 4:9:4 8:7:6", "0:8:8 8:6:6"] },
    l4: { n: "Coração de Neon", b: 132, k: 62, g: "pop", mi: "ld", f: DANCA, A: "G A Bm7 D", B: "Em7 G D A",
      a: ["0:8:6 6:9:2 8:10:6", "0:9:6 6:8:2 8:7:6", "0:8:6 6:9:2 8:10:4 12:12:3", "0:10:8 8:8:6"],
      m: ["0:6:2 2:6:2 4:8:2 6:9:4 12:8:3", "0:8:2 2:8:2 4:10:2 6:11:4 12:10:3", "0:12:4 4:10:4 8:8:6", "0:9:12"] },
    l5: { n: "Avenida de Strass", b: 118, k: 67, g: "samba", mi: "br", f: DANCA, A: "G E7 Am7 D7", B: "C D7 Bm7 E7",
      a: ["0:5:2 3:3:2 6:5:2 8:8:4 14:7:2", "0:6:2 3:5:2 6:3:6", "0:4:2 3:6:2 6:8:2 8:9:4 14:8:2", "0:7:2 3:6:2 6:5:6"],
      m: ["0:8:3 3:6:3 6:8:4", "0:9:3 3:7:3 6:9:4", "0:10:3 3:9:3 6:7:4", "0:6:4 4:#8:4 8:10:6"] },
    l6: { n: "Peruca ao Vento", b: 126, k: 69, g: "house", mi: "ld", f: DANCA, A: "F#m7 D A E", B: "D E F#m7 C#m7",
      a: ["0:8:2 2:8:2 4:7:2 6:8:4 12:10:3", "0:8:2 2:8:2 4:6:2 6:4:6", "0:3:2 2:3:2 4:2:2 6:3:4 12:5:3", "0:7:4 4:5:2 6:2:6"],
      m: ["0:6:8 8:8:6", "0:9:8 8:7:6", "0:10:8 8:8:6", "0:9:4 4:7:4 8:5:6"] },
    l7: { n: "Batom de Fogo", b: 100, k: 60, g: "latin", mi: "br", f: DANCA, A: "Am7 F G C", B: "F G Em7 Am7",
      a: ["0:6:3 3:6:3 6:8:2 8:10:3 12:9:2", "0:8:3 3:8:3 6:6:6", "0:7:3 3:7:3 6:9:2 8:12:3 12:9:2", "0:10:3 3:9:3 6:8:6"],
      m: ["0:8:3 3:8:3 6:6:4", "0:9:3 3:9:3 6:7:4", "0:10:3 3:9:3 6:7:4", "0:8:6 8:6:6"] },
  };
  const le = (x) => x.map((c) => c.split(" ").map((n) => { const [p, g, d] = n.split(":"); return [+p, g, +d]; }));
  for (const k in T31) {
    const T = T31[k];
    T.B31 = T31_BASE[T.g];
    T.p = { A: T.A.split(" "), B: T.B.split(" ") };
    T.ml = { A: le(T.a), B: le(T.m) };
    T.v = T.f == DANCA || k == "anthem" ? 0.7 : T.f == LENTA ? 0.5 : 0.52; // cena com conversa toca mais baixo que lip sync
    TR2[k] = T;
  }

  // ---------- a banda toca um passo (semicolcheia) por vez ----------
  const VOL = { X: 0.9, x: 0.68, o: 0.36 };
  const dura = (p, q) => { let n = 1; while (q + n < 16 && p[q + n] == "-") n++; return n; };
  mStep = function (s, t0) {
    const T = MU.trk;
    if (!T || !T.B31) return;
    if (s == 0 || !V.bus || V.ctx !== MU.ctx) canais(T);
    // a aba ficou em segundo plano: não despeja de uma vez as notas atrasadas
    if (t0 < MU.ctx.currentTime - 0.05) return;
    const six = 60 / T.b / 4,
      q = s % 16,
      cp = Math.floor(s / 16), // compasso
      bar = cp % 4,
      sec = T.f[Math.floor(cp / 4) % T.f.length],
      [pt, on] = sec.split(":"),
      tem = (l) => on.includes(l),
      t = t0 + (q % 2 ? (T.sw || 0) * six : 0),
      ch = acorde(T.p[pt][bar]),
      px = acorde(T.p[pt][(bar + 1) % 4]),
      B = T.B31,
      hum = 0.92 + Math.random() * 0.16,
      vira = bar == 3 && q >= 12 && T.g != "balada" && T.g != "tique";
    if (tem("d")) {
      for (const i in B.d) {
        const x = VOL[B.d[i][q]];
        if (x && !(vira && (i == "c" || i == "s"))) DR[i](t, x * (i == "k" ? 1 : hum));
      }
      if (vira) DR[T.g == "samba" ? "t" : B.d.c ? "c" : "s"](t, 0.5 + (q - 12) * 0.17); // virada
      if (q == 0 && bar == 0 && cp) DR.P(t, 0.9);
    }
    if (tem("b")) {
      const x = B.b[q],
        i = { 1: 0, 3: ch.iv[1], 5: 7, 7: ch.iv[3] || 9, 8: 12 }[x];
      if (x == ">" || i != null) baixo(t, x == ">" ? px.r - 1 : ch.r + i, six * dura(B.b, q) * 0.88, 0.115, B.l);
    }
    if (tem("c") && B.c[q] == "x") toca(B.ci, t, ch.vz, six * dura(B.c, q) * 0.85, 0.055 * hum, { pump: 1, del: 0, pan: -1 });
    if (tem("p") && q == 0) toca("st", t, ch.vz.slice(-3).map((n) => n + 12), six * 15.5, 0.032, { pump: 1, pan: 1 });
    if (tem("r") && q % 2 == 0) toca("pl", t, [ch.vz[[0, 2, 1, 2, 0, 1, 2, 1][q / 2] % ch.vz.length] + 24], six, 0.026 * hum, { pan: q % 4 ? 1 : -1 });
    if (tem("m")) for (const [p, g, d] of T.ml[pt][bar]) if (p == q) toca(T.mi, t, [grau(T.k, g)], six * d * 0.92, 0.12 * hum);
  };
  // parar também solta as notas longas que ainda estavam soando
  const st31 = mStop;
  mStop = function () {
    st31();
    fecha();
  };
  window.T31 = { T31, acorde, grau };
})();
