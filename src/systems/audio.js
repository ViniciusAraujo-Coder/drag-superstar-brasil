// ================= ÁUDIO 3.0 · mixer, efeitos sonoros e trilha por cena =================
// Antes: efeitos num AudioContext e trilha em outro, sem volume. Agora um único contexto com
// barramentos de música e efeitos -> mestre -> compressor, controlados pela pausa.
const AU = { mus: null, sfx: null, master: null, cur: null, want: "menu", hov: 0, rv: null };

mCtx = function () {
  if (!MU.ctx) {
    const C2 = window.AudioContext || window.webkitAudioContext;
    if (!C2) return null;
    const c = (MU.ctx = new C2()),
      comp = c.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 10;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.2;
    AU.master = c.createGain();
    AU.master.connect(comp);
    comp.connect(c.destination);
    AU.mus = c.createGain();
    AU.mus.connect(AU.master);
    AU.sfx = c.createGain();
    AU.sfx.connect(AU.master);
    // eco curto (sala de teatro) só para os efeitos
    try {
      const dl = c.createDelay(0.5),
        fb = c.createGain(),
        wet = c.createGain(),
        lp = c.createBiquadFilter();
      dl.delayTime.value = 0.13;
      fb.gain.value = 0.28;
      wet.gain.value = 0.16;
      lp.type = "lowpass";
      lp.frequency.value = 2600;
      AU.sfx.connect(dl);
      dl.connect(lp);
      lp.connect(fb);
      fb.connect(dl);
      lp.connect(wet);
      wet.connect(AU.master);
    } catch (e) {}
    MU.out = AU.mus;
    const nb = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate),
      d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    MU.noise = nb;
    auVol();
  }
  if (MU.ctx.state == "suspended") MU.ctx.resume();
  return MU.ctx;
};
function auVol() {
  if (!AU.mus || !MU.ctx) return;
  const t = MU.ctx.currentTime;
  AU.master.gain.setTargetAtTime(MUTE ? 0 : 1, t, 0.03);
  AU.mus.gain.setTargetAtTime(0.55 * CFG.mus * (G.paused ? 0.35 : 1), t, 0.08);
  AU.sfx.gain.setTargetAtTime(CFG.sfx, t, 0.02);
  if (MU.audio) MU.audio.volume = Math.max(0, Math.min(1, 0.85 * CFG.mus * (G.paused ? 0.35 : 1)));
}
// os bipes antigos também passam pelo barramento de efeitos
tone = function (f, d, t = 0, ty = "square", v = 0.06) {
  if (MUTE) return;
  const c = mCtx();
  if (!c || !AU.sfx) return;
  try {
    const o = c.createOscillator(),
      g = c.createGain(),
      a = c.currentTime + t;
    o.type = ty;
    o.frequency.value = f;
    g.gain.setValueAtTime(v, a);
    g.gain.exponentialRampToValueAtTime(0.0001, a + d);
    o.connect(g);
    g.connect(AU.sfx);
    o.start(a);
    o.stop(a + d + 0.02);
  } catch (e) {}
};

// ---------- blocos de síntese ----------
function sEnv(t, a, d, v, node) {
  const g = MU.ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  node.connect(g);
  g.connect(AU.sfx);
}
function sOsc(t, f, d, type, v, f2, cut, a) {
  const c = MU.ctx,
    o = c.createOscillator();
  o.type = type || "square";
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  let n = o;
  if (cut) {
    const fl = c.createBiquadFilter();
    fl.type = "lowpass";
    fl.frequency.value = cut;
    o.connect(fl);
    n = fl;
  }
  sEnv(t, a || 0.004, d, v, n);
  o.start(t);
  o.stop(t + (a || 0.004) + d + 0.05);
}
function sNoise(t, d, type, f, v, q, f2, a) {
  const c = MU.ctx,
    s = c.createBufferSource(),
    fl = c.createBiquadFilter();
  s.buffer = MU.noise;
  s.loop = true;
  fl.type = type || "highpass";
  fl.frequency.setValueAtTime(f, t);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
  if (q) fl.Q.value = q;
  s.connect(fl);
  sEnv(t, a || 0.002, d, v, fl);
  s.start(t, Math.random() * 0.3);
  s.stop(t + (a || 0.002) + d + 0.05);
}
const SFX = {
  click: (t) => {
    sOsc(t, 1500, 0.035, "square", 0.035, 950, 4200);
    sOsc(t + 0.008, 2250, 0.03, "sine", 0.025);
  },
  hover: (t) => sOsc(t, 2600, 0.02, "sine", 0.012),
  tick: (t) => {
    sOsc(t, 880, 0.06, "triangle", 0.06, 740);
    sNoise(t, 0.015, "highpass", 6500, 0.02);
  },
  type: (t) => sOsc(t, 1100 + Math.random() * 400, 0.012, "square", 0.012, 0, 3200),
  hit: (t) => {
    sOsc(t, 1046, 0.06, "square", 0.04, 1568, 5000);
    sOsc(t, 1568, 0.1, "sine", 0.035);
  },
  miss: (t) => {
    sOsc(t, 196, 0.2, "sawtooth", 0.05, 98, 900);
    sNoise(t, 0.08, "lowpass", 600, 0.05);
  },
  win: (t) => {
    [523, 659, 784, 1047].forEach((f, i) => sOsc(t + i * 0.075, f, i == 3 ? 0.45 : 0.15, "square", 0.04, 0, 3600));
    [1568, 2093].forEach((f, i) => sOsc(t + 0.3 + i * 0.05, f, 0.4, "triangle", 0.025));
    sNoise(t + 0.28, 0.6, "highpass", 7500, 0.03);
  },
  sash: (t) => {
    [392, 330, 262, 196].forEach((f, i) => sOsc(t + i * 0.15, f, 0.32, "sawtooth", 0.045, f * 0.94, 1500));
    sNoise(t + 0.15, 0.8, "bandpass", 2400, 0.05, 0.8, 260, 0.08);
  },
  fan: (t) => {
    const N = [
      [523, 0, 0.1],
      [523, 0.13, 0.1],
      [523, 0.26, 0.1],
      [659, 0.39, 0.16],
      [784, 0.58, 0.22],
      [1047, 0.84, 0.75],
    ];
    N.forEach(([f, d0, d]) => {
      sOsc(t + d0, f, d, "sawtooth", 0.05, 0, 2600, 0.01);
      sOsc(t + d0, f / 2, d, "square", 0.025, 0, 1200, 0.01);
    });
    sNoise(t + 0.84, 1.4, "highpass", 5000, 0.07, 0, 0, 0.01);
    sOsc(t + 0.84, 65, 0.5, "sine", 0.18, 40);
  },
  cheer: (t) => {
    sNoise(t, 1.7, "bandpass", 1200, 0.11, 0.5, 1700, 0.25);
    sNoise(t, 1.5, "bandpass", 3200, 0.05, 0.8, 2600, 0.3);
    for (let i = 0; i < 16; i++) sNoise(t + 0.1 + Math.random() * 1.3, 0.035, "highpass", 1400, 0.06 + Math.random() * 0.05, 1.2);
    [1760, 2093].forEach((f, i) => sOsc(t + 0.4 + i * 0.5, f, 0.25, "sine", 0.012, f * 1.2)); // assovios
  },
  gasp: (t) => sNoise(t, 0.55, "bandpass", 2300, 0.08, 1.4, 800, 0.06),
  swoosh: (t) => sNoise(t, 0.42, "bandpass", 500, 0.07, 0.9, 3800, 0.05),
  roll: (t) => {
    for (let i = 0; i < 30; i++) {
      const k = i / 30;
      sNoise(t + k * 1.45, 0.045, "highpass", 1700, 0.025 + k * 0.06, 0.8);
    }
    sNoise(t + 1.5, 1.2, "highpass", 4500, 0.08);
    sOsc(t + 1.5, 55, 0.6, "sine", 0.16, 40);
  },
  bottom: (t) => {
    sOsc(t, 110, 0.7, "sawtooth", 0.06, 0, 520);
    sOsc(t, 116.5, 0.7, "sawtooth", 0.045, 0, 520);
    sOsc(t, 55, 0.8, "sine", 0.14, 48);
  },
  pop: (t) => {
    sNoise(t, 0.06, "highpass", 3000, 0.06);
    sOsc(t, 620, 0.07, "sine", 0.045, 1300);
  },
  open: (t) => {
    sOsc(t, 660, 0.05, "triangle", 0.045, 990);
    sOsc(t + 0.05, 990, 0.08, "triangle", 0.035);
  },
  close: (t) => sOsc(t, 990, 0.06, "triangle", 0.04, 620),
  ach: (t) => {
    [784, 988, 1175, 1568].forEach((f, i) => sOsc(t + i * 0.07, f, 0.24, "triangle", 0.055));
    sNoise(t + 0.25, 0.5, "highpass", 8000, 0.025);
  },
  rec: (t) => {
    sOsc(t, 1760, 0.05, "sine", 0.04);
    sOsc(t + 0.1, 1760, 0.05, "sine", 0.04);
  },
  shade: (t) => {
    sNoise(t, 0.04, "bandpass", 2600, 0.14, 2.5);
    sOsc(t, 1900, 0.025, "sine", 0.03);
  },
  curtain: (t) => sNoise(t, 0.55, "lowpass", 900, 0.06, 0.7, 300, 0.12),
};
function sfx(k) {
  if (MUTE) return;
  const f = SFX[k];
  if (!f) return;
  const c = mCtx();
  if (!c || !AU.sfx) return;
  try {
    f(c.currentTime + 0.01);
  } catch (e) {}
}

// ---------- trilhas novas e estilos "tenso" e "balada" ----------
Object.assign(TR2, {
  werk: {
    b: 100,
    prog: [
      [62, 65, 69, 72],
      [60, 64, 67, 71],
      [58, 62, 65, 69],
      [57, 61, 64, 67],
    ],
    sty: "lounge",
    n: "Werk Room",
  },
  tense: {
    b: 86,
    prog: [
      [57, 60, 64],
      [57, 60, 64],
      [53, 57, 60],
      [52, 56, 59],
    ],
    sty: "tense",
    n: "Veredito",
  },
  ballad: {
    b: 70,
    prog: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [48, 52, 55, 59],
      [55, 59, 62, 65],
    ],
    sty: "ballad",
    n: "Lantejoula",
  },
  conf: {
    b: 92,
    prog: [
      [60, 63, 67, 70],
      [58, 62, 65, 68],
      [56, 60, 63, 67],
      [55, 59, 62, 65],
    ],
    sty: "ballad",
    n: "Confessionário",
  },
  anthem: {
    b: 122,
    prog: [
      [60, 64, 67],
      [55, 59, 62],
      [57, 60, 64],
      [53, 57, 60],
    ],
    sty: "disco",
    n: "Coroação",
  },
});
{
  const ms0 = mStep;
  mStep = function (s, t) {
    const T3 = MU.trk;
    if (!T3 || (T3.sty != "tense" && T3.sty != "ballad")) return ms0(s, t);
    const q = s % 16,
      bar = Math.floor(s / 16) % 4,
      ch = T3.prog[bar],
      r = ch[0],
      six = 60 / T3.b / 4;
    if (T3.sty == "tense") {
      if (q == 0) vKick(t, 0.55);
      if (q == 8) vKick(t, 0.3);
      if (q % 2 == 0) vOsc(t, mf2(r - 24), six * 1.4, "sawtooth", 0.11, 320);
      if (q == 0) ch.forEach((n) => vOsc(t, mf2(n), six * 15, "triangle", 0.028, 1300));
      if (q == 12 && bar % 2) vOsc(t, mf2(ch[2] + 24), six * 5, "sine", 0.04);
      if (q % 4 == 2) vNoise(t, 0.02, 9000, 0.025);
    } else {
      if (q == 0) {
        ch.forEach((n) => vOsc(t, mf2(n), six * 16, "sine", 0.04));
        vOsc(t, mf2(r - 24), six * 14, "triangle", 0.13, 500);
      }
      if (q % 4 == 0) vOsc(t, mf2(ch[(q / 4) % ch.length] + 12), six * 5, "triangle", 0.045, 2400);
      if (q == 14 && bar == 3) vOsc(t, mf2(ch[1] + 24), six * 6, "sine", 0.025);
    }
  };
}

// ---------- diretor de trilha: cada cena tem sua música ----------
const MUSK = {
  title: "menu",
  werk: "werk",
  mini: "werk",
  cam: "werk",
  set: "werk",
  unt: "werk",
  ftalk: "conf",
  conf: "conf",
  line: "tense",
  judge: "tense",
  elim: "ballad",
  crown: "anthem",
};
{
  const mp0 = mPlay,
    st0 = mStop;
  mStop = function () {
    AU.cur = null;
    st0();
  };
  mPlay = function (k) {
    if (k == "menu" && AU.want) k = AU.want;
    mp0(k);
    AU.cur = MUTE ? null : k;
    auVol();
  };
}
function auScene(kind, o) {
  const k = o && o.k == "run" ? "tense" : MUSK[kind];
  if (!k) return;
  AU.want = k;
  if (!MUS || MUTE || AU.cur == k) return;
  if (MU.audio && !AU.cur) return; // uma faixa do jogador está tocando (lip sync): não interromper
  mPlay(k);
}
// a música só pode começar depois do primeiro toque/tecla (regra dos navegadores)
{
  const unlock = () => {
    mCtx();
    if (MUS && !AU.cur && !MU.audio) mPlay(AU.want || "menu");
    window.removeEventListener("pointerdown", unlock, true);
    window.removeEventListener("keydown", unlock, true);
  };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("keydown", unlock, true);
}
// som discreto ao passar o mouse nos botões
document.addEventListener("pointerover", (e) => {
  if (e.pointerType != "mouse" || !e.target.closest) return;
  const b = e.target.closest(".btn,.castc,.rtile,.btab,.q,.pz-tog,.ach,.chm");
  if (!b || b == AU.hb || b.disabled) return;
  AU.hb = b;
  const n = performance.now();
  if (n - AU.hov > 45) {
    AU.hov = n;
    sfx("hover");
  }
});
