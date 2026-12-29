// =====================================================================
// 💋 LIP SYNC 44 · quem vence a dublagem (todas: sobrevivência, Legado, coroa e duelo final)
// =====================================================================
// Antes: só a SUA nota no minijogo entrava (+0,9 por ponto em cada quesito) e o ensaio somava até +10 direto
// na nota final, que é uma média de 5 quesitos com pouca variação. Resultado: ensaiar 3 vezes ganhava quase sempre.
// Agora as duas queens dublam com os mesmos fatores:
//   habilidade   os quesitos (Sincronia=Lip Sync, Dança, Presença=Passarela, Expressão=Atuação, Surpresa)
//   a noite      a sua nota no minijogo; a adversária tem a performance dela (forma do dia, com sorte)
//   a música     cada dublagem tem uma música com estilo (pede um quesito, que pesa em dobro) e dificuldade
//                (música difícil castiga quem tem pouco Lip Sync)
//   experiência  dublagens que ela já sobreviveu na temporada (até +4)
//   ensaio       S.lsb (ensaiar lip sync, narrativa, vantagens): rende cada vez menos, até +3
//   o momento    uma virada ou um tropeço por queen (±7): a favorita pode perder, a azarã pode surpreender
//   energia e confiança (você) · fama (ela) · torcida das amigas (você)
//   trajetória   o histórico da temporada pesa pouco (antes era a maior fonte de sorte)
// Medido com habilidades iguais: nota 50 ≈ 27-40%, 65 ≈ 52-67%, 80 ≈ 80-87%, 95 ≈ 92-98%.
// Ensaiar 3 vezes soma 10 a 14 pontos de chance: ajuda, não garante.
const LIP44S = [
  { n: "Balada de cortar o coração", k: "atu", ic: "💔", d: 0.3 },
  { n: "Pop dançante", k: "dan", ic: "🪩", d: 0.4 },
  { n: "Hino de diva, nota por nota", k: "lip", ic: "🎤", d: 0.8 },
  { n: "Batidão de passarela", k: "pas", ic: "👠", d: 0.3 },
  { n: "Rock com troca de ritmo", k: "dan", ic: "🎸", d: 0.7 },
  { n: "Clássico dramático", k: "atu", ic: "🎭", d: 0.6 },
  { n: "Funk de virada", k: "dan", ic: "🔥", d: 0.5 },
  { n: "Letra rápida, sem respiro", k: "lip", ic: "⚡", d: 0.9 },
];
const LIP44N = { lip: "Lip Sync", dan: "Dança", pas: "Passarela", atu: "Atuação" };
const l44C = (v, a, b) => Math.max(a, Math.min(b, v));
// a noite de uma queen do jogo (ou a sua, quando não há minijogo)
function lip44Noite(i) {
  const s = (Q[i] && Q[i].s) || {},
    fama = ((S.fame && S.fame[i]) || 50) - 50;
  return l44C(60 + ((s.lip || 60) - 65) * 0.15 + fama * 0.08 + R(-20, 20), 15, 98);
}
const lip44Exp = (i) => Math.min(4, ((S.hist && S.hist[i]) || []).filter((p, e) => p == "BOTTOM" && e < S.ep).length * 1.5);
function lip44(a, b, mv, cheer) {
  try {
    const sg = (S.lip44 = Object.assign({}, P(LIP44S), { ep: S.ep })),
      rows = {},
      T = {},
      info = {};
    [a, b].forEach((i) => {
      const me = i === S.me && !S.spec,
        s = (Q[i] && Q[i].s) || {},
        perf = me && S.lpPerf != null ? S.lpPerf : lip44Noite(i),
        dev = (perf - 60) * 0.4;
      rows[i] = RD.map(([n, k], r) => Math.round(l44C((k ? s[k] * 0.8 + 10 : 40 + (s.atu || 60) * 0.25 + R(-12, 22)) + R(-9, 9) + dev + (me && mv ? mv.b * 0.4 + (r == mv.r ? R(0, mv.v) * 0.5 : 0) : 0), 5, 100)));
      // a música pesa em dobro o quesito que ela pede
      let soma = 0,
        pe = 0;
      RD.forEach(([n, k], r) => {
        const w = k && k == sg.k ? 2 : 1;
        soma += rows[i][r] * w;
        pe += w;
      });
      const base = soma / pe,
        dif = -sg.d * Math.max(0, 70 - (s.lip || 60)) * 0.15,
        exp = lip44Exp(i),
        prep = me ? 3 * (1 - Math.exp(-(S.lsb || 0) / 5)) : R(0, 2),
        momento = R(-7, 7), // a virada ou o tropeço da noite: favorita pode perder, azarã pode surpreender
        anim = me ? ((S.en == null ? 70 : S.en) - 60) * 0.05 + ((S.mo == null ? 70 : S.mo) - 60) * 0.05 + (cheer || 0) * 0.5 : (((S.fame && S.fame[i]) || 50) - 50) * 0.05,
        tr = (typeof trkV == "function" ? trkV(i) : 0) * 1.5;
      T[i] = base + dif + exp + prep + anim + tr + momento;
      info[i] = { perf: Math.round(perf), base: Math.round(base), dif: Math.round(dif), exp, prep: Math.round(prep), anim: Math.round(anim) };
    });
    S.lip44.r = { a, b, T: { [a]: Math.round(T[a]), [b]: Math.round(T[b]) }, info };
    return { rows, T };
  } catch (e) {
    console.error("[lip44]", e);
    return null;
  }
}
// o placar da dublagem no Diário: a música, a sua nota e a dela
function lip44Log(w) {
  try {
    const z = S.lip44;
    if (!z || !z.r || z.ep !== S.ep || z.log) return;
    z.log = 1;
    const { a, b, info } = z.r,
      me = [a, b].includes(S.me) && !S.spec;
    const nm = (i) => (i === S.me ? "você" : nm1(i));
    lg(-1, `${z.ic} Música da dublagem: “${z.n}” · pede ${LIP44N[z.k]}${z.d >= 0.7 ? " · difícil" : ""}.${me ? ` Noite: ${nm(a)} ${info[a].perf} × ${info[b].perf} ${nm(b)}.` : ""} ${w === S.me ? "Você venceu." : nm(w)[0].toUpperCase() + nm(w).slice(1) + " venceu."}`);
  } catch (e) {}
}
{
  const d0 = dols;
  dols = window.dols = function () {
    const r = d0.apply(this, arguments);
    try {
      S.v && lip44Log(S.v[0]);
    } catch (e) {}
    return r;
  };
}
