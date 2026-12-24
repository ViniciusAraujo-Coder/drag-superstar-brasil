// Teste do invariante do julgamento (4.1 · JULGAMENTO)
//   1. WIN nunca está no BOTTOM (classificação de S.res).
//   2. Toda carta revelada no painel (wFoc com data-q/data-t) bate com a classificação real.
//   3. Cena de vitória (shWin) só para a WIN; cena de crítica (shCritQueen) só para uma BOTTOM;
//      flashback "semana passada" (shBack) só antes de uma vitória e sempre seguido do shWin.
//   4. Cada queen recebe no máximo UMA classificação revelada por episódio e todas as BOTTOM são reveladas.
//   5. A ordem: SAFE → tops → WIN → BOTTOM (nenhuma BOTTOM antes da vencedora, nenhuma WIN depois de BOTTOM).
// uso: node tools/test-invariant.cjs [temporadas=8] [cine=1]
const { makeEnv } = require("./harness.cjs");
const N = +process.argv[2] || 8, CINE = process.argv[3] == null ? 1 : +process.argv[3];
const BLOCK = /^(window\.title|title|pick|allst|opts|optsClose|del|rstc|hofV|achV|ajuda|musV|cust|shw|rank|cpy|music|mStop|scOpen|sideClose|tabO|menu|qlHelp|fsTog|asGo|tgK|det|start|cont|save)\b/;
const onclicks = (html) => { const out = [], re = /onclick=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g; let m; while ((m = re.exec(html))) out.push((m[1] || m[2] || m[3]).replace(/^event\.stopPropagation\(\);/, "")); return out; };
const fails = [], stat = { eps: 0, winScenes: 0, critScenes: 0, backScenes: 0, cards: 0, meWin: 0, meBottom: 0, mwBottom: 0, errors: {} };
for (let s = 0; s < N; s++) {
  const E = makeEnv({ quiet: true });
  if (!CINE) E.run("CFG.cine=0");
  E.run(`
    var __perf=()=>Math.round(Math.random()*100);
    var __st=(k)=>function(o,cb){setTimeout(()=>cb(__perf()),50)};
    Object.keys(GAMES).forEach(k=>{GAMES[k]=__st(k)});gDanca=__st('danca');gCanto=__st('canto');gTips=__st('tips');
    mg=function(g,cb){setTimeout(()=>cb(__perf()),50)};
    var __J={eps:{}};
    const __ep=()=>{const k=S.ep;return __J.eps[k]=__J.eps[k]||{ep:k,cls:null,cards:[],shots:[],plays:[],mw:S.mw,me:S.me}};
    {const j0=judge;judge=function(){if(!ce().f){const o=__ep();o.cls={};S.qs.forEach(i=>o.cls[i]=S.res[i].p);o.mw=S.mw}return j0.apply(this,arguments)}}
    {const w0=wFoc;wFoc=function(h){const m=String(h).match(/data-q="(\\d+)" data-t="([^"]+)"/);if(m&&S&&!ce().f)__ep().cards.push([+m[1],m[2],typeof SCN=='string'?SCN:'']);return w0.apply(this,arguments)}}
    {const a=shWin;shWin=function(i){const r=a.apply(this,arguments);if(r)r._k=['win',i];return r}}
    {const a=shCritQueen;shCritQueen=function(i){const r=a.apply(this,arguments);if(r)r._k=['crit',i];return r}}
    {const a=shBack;shBack=function(i,w){const r=a.apply(this,arguments);if(r)r._k=['back',i,w];return r}}
    {const n0=cineNext;cineNext=function(){const r=n0.apply(this,arguments);try{if(CINE.on&&CINE.sh&&CINE.sh._k&&S&&!ce().f)__ep().shots.push(CINE.sh._k.concat([CINE.list.length,CINE.k]))}catch(e){}return r}}
    {const ci=camInsert;camInsert=function(o){if(o&&/SALVA PELO LIP SYNC/.test(o.title||''))(__J.spoil=__J.spoil||[]).push('camInsert SALVA ep'+S.ep);return ci.apply(this,arguments)}}
    {const f0=evt;evt=function(){const h=($('#st')||{}).innerHTML||'';if(/Fica e brilha|Vencedora do Legado/.test(h))(__J.spoil=__J.spoil||[]).push('painel do lip sync revelou ep'+S.ep);return f0.apply(this,arguments)}}
    {const c0=cinePlay;cinePlay=function(sh,ttl,done){if(S&&!ce().f&&WD&&WD.cfg&&WD.cfg.kind=='judge')__ep().plays.push(ttl);return c0.apply(this,arguments)}}
  `);
  E.call("reset([])");
  E.call(`start(Math.floor(Math.random()*10))`);
  E.flush();
  let steps = 0, last = "", same = 0;
  while (steps++ < 3000) {
    E.flush(120000);
    const S = E.run("S");
    if (!S || S.win != null) break;
    const html = ["#app", "#st", "#nb", "#m"].map((k) => (E.els[k] ? E.els[k].innerHTML : "")).join("\n");
    const cands = onclicks(html).filter((c) => !BLOCK.test(c) && !/^skip\(\)$/.test(c));
    const SCN = E.run("SCN") || "";
    let act;
    if (/Passarela · tema/.test(html) && E.run("!!RWS")) act = "RWS&&RWS();try{WD.cfg.onE(WD)}catch(e){};for(let i=0;i<600&&RWS;i++){wupd(WD,.05);if(WD.cfg.onE)try{WD.cfg.onE(WD)}catch(e){}}";
    else if (cands.length) {
      const pref = cands.filter((c) => /^(maxi|lsyn|fv|untuck|go|finTalk|smkGo|smkNext|judge|werk|over|S\.spec|mini|nxt|asout|crownRes|pgGo|pgMe)/.test(c));
      act = Math.random() < 0.8 && pref.length ? pref[Math.floor(Math.random() * pref.length)] : cands[Math.floor(Math.random() * cands.length)];
      if (act.startsWith("over")) act = "over()";
      if (act.startsWith("q16Quadro")) act = "q16Quadro();optsClose()"; // 11.0: o quadro pausa o jogo até fechar
    } else if (SCN == "unt16" && Math.random() < 0.85) act = "(()=>{const L=WD.ents.concat(WD.props).filter(p=>typeof p.use=='function');L[Math.floor(Math.random()*L.length)].use(WD)})()"; // 11.0: conversa nos Bastidores
    else if (SCN.startsWith("unt")) act = `ut(${Math.floor(Math.random() * 4)})`;
    else if (/werk/.test(SCN)) act = "mini()";
    else {
      const np = E.run("WD?(WD.props||[]).concat(WD.ents||[]).filter(p=>typeof p.use=='function').length:0");
      if (np) act = "(()=>{const L=(WD.props||[]).concat(WD.ents||[]).filter(p=>typeof p.use=='function');(L.find(p=>p.mk)||L[Math.floor(Math.random()*L.length)]).use(WD)})()";
      else if (E.run("!!(WD&&WD.cfg&&WD.cfg.onE)")) act = "WD.cfg.onE(WD)";
    }
    if (!act) { fails.push(`T${s}: travou em ${SCN}`); break; }
    const key = act + "|" + SCN + "|" + S.ep;
    if (key == last) { if (++same > 25) { fails.push(`T${s}: loop ${act}`); break; } } else { last = key; same = 0; }
    E.call(act);
  }
  E.flush(120000);
  E.errors.forEach(([k, m]) => { const key = (m || "").split("|")[0].slice(0, 140); stat.errors[key] = (stat.errors[key] || 0) + 1; });
  const J = E.run("__J");
  (J.spoil || []).forEach((x) => fails.push(`T${s}: spoiler no lip sync: ${x}`));
  for (const k in J.eps) {
    const o = J.eps[k], C = o.cls, F = (t) => fails.push(`T${s} ep${k}: ${t}`);
    if (!C) continue;
    stat.eps++;
    const ids = Object.keys(C).map(Number), win = ids.filter((i) => C[i] == "WIN"), bt = ids.filter((i) => C[i] == "BOTTOM");
    if (win.length > 1) F(`2 WIN: ${win}`);
    if (win.some((i) => bt.includes(i))) F(`WIN no BOTTOM`);
    if (C[o.me] == "WIN") stat.meWin++;
    if (C[o.me] == "BOTTOM") stat.meBottom++;
    if (o.mw >= 0 && C[o.mw] == "BOTTOM") stat.mwBottom++;
    // cartas: cada uma bate com a classificação; uma classificação final por queen
    const seen = {};
    o.cards.forEach(([i, t], n) => {
      stat.cards++;
      const real = C[i];
      const ok = t == real || (t == "TOP" && (real == "HIGH" || real == "WIN" || real == "TOP2")) || (t == "HIGH" && real == "HIGH") || (t == "SAFE" && real == "SAFE") || (t == "LOW" && real == "LOW");
      if (!ok) F(`carta ${t} para ${i}, mas a classificação é ${real}`);
      if (t != "TOP") { if (seen[i] && seen[i] != t) F(`queen ${i} revelada duas vezes (${seen[i]} e ${t})`); seen[i] = t; }
    });
    const tags = o.cards.map((c) => c[1]), fw = tags.indexOf("WIN"), lb = tags.lastIndexOf("BOTTOM"), fb = tags.indexOf("BOTTOM");
    if (fw >= 0 && fb >= 0 && fb < fw) F(`BOTTOM revelada antes da WIN`);
    if (bt.length && bt.some((i) => !o.cards.some((c) => c[0] == i && c[1] == "BOTTOM"))) F(`BOTTOM não revelada no painel`);
    if (win.length && !o.cards.some((c) => c[0] == win[0] && c[1] == "WIN")) F(`WIN não revelada no painel`);
    // cenas
    o.shots.forEach(([kind, i, w], n) => {
      if (kind == "win") { stat.winScenes++; if (C[i] != "WIN") F(`cena de vitória para ${i} (${C[i]})`); }
      if (kind == "crit") { stat.critScenes++; if (C[i] != "BOTTOM") F(`cena de crítica para ${i} (${C[i]})`); }
      if (kind == "back") {
        stat.backScenes++;
        if (C[i] != "WIN") F(`flashback para ${i} (${C[i]})`);
        const nx = o.shots[n + 1];
        if (!nx || nx[0] != "win" || nx[1] != i) F(`flashback "${w}" tocou sem a cena de vitória logo depois`);
      }
    });
  }
}
console.log(JSON.stringify(stat, null, 1));
console.log(fails.length ? `\nFALHAS (${fails.length}):\n  ` + fails.slice(0, 30).join("\n  ") : "\nOK: invariante respeitado em todos os episódios.");
process.exitCode = fails.length ? 1 : 0;
