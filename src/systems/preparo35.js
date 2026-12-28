// =====================================================================================
// preparo35.js · 35.0 · ENSAIAR IMPORTA (e errar é possível)
// -------------------------------------------------------------------------------------
// Antes o ensaio da Werk Room só somava pontos escondidos na nota final: dentro da prova, tanto fazia.
// Agora a prova principal muda conforme o PREPARO da queen (S.prep, de 0 a 30):
//   · pr35()    soma no skf()/h7Sk() de todo jogo: crua, as janelas de acerto encolhem e o tempo aperta;
//               ensaiada, abrem. A dificuldade da temporada, a energia baixa e os episódios finais também pesam.
//   · nerv35(k) 0 (tranquila) a 1 (em pânico): quantos obstáculos aparecem. Junta falta de ensaio e pouco
//               talento no atributo k. Usado no canto (obstáculos na pauta) e no motor p33 (tremedeira e "branco").
// Só vale na prova principal (o.maxi). Minis e modo Madame ficam como eram.
// A jogadora vê o preparo no cartão de início, com o que ele causa. Teste: Galeria de provas → "Ensaiada".
// =====================================================================================
const PR35 = { on: 0, br: 0 };
const pr35P = () => (S ? Math.max(-0.3, Math.min(1, (S.prep || 0) / 30)) : 0);
function pr35() {
  if (!PR35.on || !S) return 0;
  const calma = S.modo == "hist" && S.ep < 2 ? 0.25 : 0; // os dois primeiros episódios do modo guiado perdoam mais
  return -0.5 + 0.8 * pr35P() - (S.dif || 0) * 0.1 - Math.min(0.12, (S.ep || 0) * 0.02) - ((S.en == null ? 80 : S.en) < 30 ? 0.12 : 0) + calma;
}
function nerv35(k) {
  if (!PR35.on || !S) return 0;
  const t = ((Q[S.me].s[k] || 50) - 50) / 50;
  return Math.max(0, Math.min(1, 0.62 - 0.55 * pr35P() - 0.42 * t + (S.dif || 0) * 0.1 + Math.min(0.12, (S.ep || 0) * 0.02) - (S.modo == "hist" && S.ep < 2 ? 0.25 : 0)));
}
// o que a jogadora lê antes de começar
const PR35T = [
      ["Sem ensaio", "tudo mais rápido, mira pequena e risco de dar branco"],
      ["Ensaiou pouco", "ainda treme e pode dar branco"],
      ["Ensaiada", "mais calma e mira maior"],
      ["Na ponta da língua", "quase nada atrapalha"],
    ],
  pr35N = () => { const p = S.prep || 0; return p >= 24 ? 3 : p >= 14 ? 2 : p >= 6 ? 1 : 0; };
// no tutorial da primeira vez, que entra no lugar do cartão: uma linha na última página
const pr35Passo = (P) => (!PR35.on || !S || !P.length ? P : P.map((x, i) => (i < P.length - 1 ? x : Object.assign({}, x, { d: (x.d || []).concat(`🎭 Hoje: <b>${PR35T[pr35N()][0].toLowerCase()}</b>, ${PR35T[pr35N()][1]}.`) }))));
function pr35Html() {
  const p = S.prep || 0, n = pr35N(), T = PR35T[n];
  return `<div class="pr35 n${n}"><b>${T[0]}</b><i>${[0, 1, 2, 3, 4, 5].map((k) => `<u class="${p >= k * 5 + 3 ? "on" : ""}"></u>`).join("")}</i><span>${T[1]}</span></div>`;
}
// liga o preparo em volta de cada prova principal
for (const k in GAMES) {
  const g0 = GAMES[k];
  GAMES[k] = function (o, cb) {
    const dentro = PR35.on; // uma prova pode abrir outra por dentro (musical: dança e canto)
    PR35.on = dentro || (o && o.maxi) ? 1 : 0;
    if (!dentro) PR35.br = 0;
    return g0.call(this, o, function () {
      if (!dentro) PR35.on = 0;
      return cb && cb.apply(this, arguments);
    });
  };
}
{
  const sh0 = mg4Show;
  mg4Show = function (sp, op) {
    const r = sh0.apply(this, arguments);
    try {
      const el = document.querySelector("#mg4i .mg4i-foot");
      if (el && PR35.on && S && !(op && op.arcade)) el.insertAdjacentHTML("beforebegin", pr35Html());
    } catch (e) {}
    return r;
  };
  // ensaiar na Werk Room diz para que serve
  const slf0 = slf;
  slf = function (k) {
    const a = S ? S.prep : 0,
      r = slf0.apply(this, arguments);
    if (k == "ens" && S && S.prep > a && typeof toast == "function") toast(`🎭 Ensaio ${S.prep}/30: na prova, mira maior e menos chance de dar branco`);
    return r;
  };
}
// o tutorial do canto mostra os obstáculos
if (typeof TUT25 != "undefined" && TUT25.canto7 && !TUT25.canto7.some((x) => x.p35))
  TUT25.canto7.push({ p35: 1, ic: "⚠️", t: "Obstáculos na pauta", v: t25F(["🟥", "bloco listrado"], "→", ["↕️", "troque de linha", 1]), d: ["Microfonia, pigarro, salto preso: <b>desvie</b> ou perca o fôlego e o ritmo.", "Quem ensaiou encontra poucos. Quem chegou crua, vários."] });
