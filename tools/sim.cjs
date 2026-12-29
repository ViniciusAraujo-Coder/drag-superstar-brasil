// Uso: node tools/sim.cjs [temporadas=50] [prob. de expulsão=0] [spec] [as] [nocine]
//   ex.: node tools/sim.cjs 6 · node tools/sim.cjs 6 0 x x nocine · node tools/sim.cjs 4 0.3
//   OUT=arquivo.jsonl grava o detalhe de cada temporada.
// Simula temporadas inteiras clicando nos botões do jogo (bot aleatório) e checa as regras da competição.
const { makeEnv } = require("./harness.cjs");
const N = +process.argv[2] || 50;
const EXPEL = +(process.argv[3] || 0); // prob. de expulsar alguém em cada Werk Room
const SPEC = process.argv[4] == "spec";
const AS = process.argv[5] == "as";
const NOCINE = process.argv.includes("nocine"); // sem cenas (mais rápido)
const BLOCK = /^(window\.title|title|pick|allst|opts|optsClose|del|rstc|hofV|achV|ajuda|musV|cust|shw|rank|cpy|music|mStop|scOpen|sideClose|tabO|menu|qlHelp|fsTog|asGo|tgK|det|start|cont|save)\b/;

const viol = {}, stats = { seasons: 0, stuck: 0, finals: {}, ds: 0, dx: 0, errors: {}, gameRep: 0, gameRepSeasons: 0, crownSeen: 0, epElims: {} };
const V = (k, msg) => { (viol[k] = viol[k] || []).push(msg); };

function onclicks(html) {
  const out = [];
  const re = /onclick=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m;
  while ((m = re.exec(html))) out.push((m[1] || m[2] || m[3]).replace(/^event\.stopPropagation\(\);/, ""));
  return out;
}

for (let s = 0; s < N; s++) {
  const E = makeEnv({ quiet: true });
  if (NOCINE) E.run("CFG.cine=0");
  const { run, call, flush } = E;
  // jogos instantâneos com nota aleatória
  run(`
    var __perf=()=>Math.round(Math.random()*100);
    var __G=[];var __st=(k)=>function(o,cb){__G.push([S.ep,k,SYLIP?'lip':'prova',S.fn?1:0]);setTimeout(()=>cb(__perf()),50)};
    Object.keys(GAMES).forEach(k=>{GAMES[k]=__st(k)});
    gDanca=__st('danca');gCanto=__st('canto');gTips=__st('tips');
    mg=function(g,cb){setTimeout(()=>cb(__perf()),50)};

    var __L={elims:[],ep:{},checks:[],finals:[],cs:[],mad:[],rw:{},walk:{}};
    // 4.5: a Madame só aparece depois das provas (a partir da passarela); antes disso é a Tina Claquete.
    // Na final, a conversa com as finalistas é a fase do veredito e fica de fora.
    {const r0=runway;runway=function(){__L.rw[S.ep+'|'+S.sn]=1;return r0.apply(this,arguments)}}
    {const c0=cinePlay;cinePlay=function(sh,tt){try{if(tt=='A passarela da Madame')__L.walk[S.ep+'|'+S.sn]=1;if(S&&S.qs&&!S.spec&&!__L.rw[S.ep+'|'+S.sn]&&!ce().f&&(sh||[]).some(x=>x&&/Madame Lantejoula|da Madame|A Madame/.test(x.lab||'')))__L.mad.push('ep'+S.ep+': '+tt+' ('+(sh||[]).map(x=>x&&x.lab).filter(l=>/Madame Lantejoula|da Madame|A Madame/.test(l||'')).join(', ')+')')}catch(e){}return c0.apply(this,arguments)}}
    {const w0=world;world=function(c){try{const h=c&&(c.ents||[]).find(e=>e&&e.id==='host'&&/Madame/.test(e.name||''));if(h&&!/^(dsave|dxout|elim)$/.test(c.kind)&&S&&S.qs&&!ce().f&&!__L.rw[S.ep+'|'+S.sn])__L.mad.push('ep'+S.ep+': cenário '+c.kind)}catch(e){}return w0.apply(this,arguments)}}
    {const e0=elim;elim=function(w,l,t){const ls=(S.ls||[]).slice(),before=S.qs.slice();const r=e0.apply(this,arguments);const gone=before.filter(x=>!S.qs.includes(x));__L.elims.push({ep:S.ep,w,l,t,ls,gone,n:before.length,as:!!S.as});return r}}
    {const r0=run;run=function(p){const r=r0.apply(this,arguments);const bad=S.qs.filter(i=>S.hist[i]&&S.hist[i][S.ep]!=null);if(bad.length)__L.checks.push('spoiler: hist do ep'+S.ep+' visível logo após run(): '+bad.map(i=>S.hist[i][S.ep]).join(','));if(!S.pend)__L.checks.push('S.pend vazio após run() ep'+S.ep);return r}}
    {const c0=crown;crown=function(w,l){__L.finals.push({n:S.qs.length,qs:S.qs.slice(),w,l,ep:S.ep,top4:S.top4,smk:!!S.smk,as:!!S.as});return c0.apply(this,arguments)}}
    {const j0=judge;judge=function(){if(!ce().f){const vis=S.qs.filter(i=>S.hist[i]&&S.hist[i][S.ep]!=null);if(vis.length)__L.checks.push('spoiler no painel ep'+S.ep)}return j0.apply(this,arguments)}}
  `);
  // HOF=arquivo.json: o Hall da Fama e as produções passam de uma temporada para a outra (e ficam no arquivo)
  if (process.env.HOF) { try { const d = JSON.parse(require("fs").readFileSync(process.env.HOF, "utf8")); run(`localStorage.setItem('dsb_hof',${JSON.stringify(d.hof || "[]")});localStorage.setItem('dsb_prod',${JSON.stringify(d.prod || "")});localStorage.setItem('dsb_sn',${JSON.stringify(d.sn || "0")})`); } catch (e) {} }
  if (AS) { call("ASM=1"); }
  // DIA=n: Edição Diamante com n campeãs (só no All Stars)
  if (AS && process.env.DIA) call(`DIAM=1;reset(gen(${+process.env.DIA}))`);
  else call("reset([])");
  call(`start(Math.floor(Math.random()*Q.length))`);
  // 13.0: RG=regra força a regra da temporada; ESP=1 põe um episódio especial em cada semana
  if (process.env.RG) call(`(S.t18.rg="${process.env.RG}",S.t18.de=0,t18Arma())`);
  if (process.env.ESP) call(`(()=>{const k=Object.keys(T18E).filter(k=>T18E[k].f.includes(S.as?"a":"c"));S.t18.esp={};k.forEach((x,n)=>S.t18.esp[n%6+1]=S.t18.esp[n%6+1]||x)})()`);
  if (SPEC) call("S.spec=1");
  flush();
  let steps = 0, last = "", same = 0, done = false;
  while (steps++ < 3000) {
    flush(120000);
    const S = E.run("S");
    if (!S) break;
    if (S.win != null) { done = true; break; }
    const html = ["#app", "#st", "#nb", "#m"].map((k) => (E.els[k] ? E.els[k].innerHTML : "")).join("\n");
    let cands = onclicks(html).filter((c) => !BLOCK.test(c) && !/^skip\(\)$/.test(c));
    const SCN = E.run("SCN") || "";
    let act;
    if (/Passarela · tema/.test(html) && E.run("!!RWS")) act = "RWS&&RWS();try{WD.cfg.onE(WD)}catch(e){};for(let i=0;i<600&&RWS;i++){wupd(WD,.05);if(WD.cfg.onE)try{WD.cfg.onE(WD)}catch(e){}}";
    else if (cands.length) {
      // preferir avançar
      const pref = cands.filter((c) => /^(maxi|lsyn|fv|untuck|go|finTalk|smkGo|smkNext|judge|werk|over|S\.spec|mini|nxt|asout|crownRes)/.test(c));
      act = Math.random() < 0.7 && pref.length ? pref[Math.floor(Math.random() * pref.length)] : cands[Math.floor(Math.random() * cands.length)];
      if (act.startsWith("over")) act = "over()";
      if (act.startsWith("q16Quadro")) act = "q16Quadro();optsClose()"; // 11.0: o quadro pausa o jogo até fechar
    } else if (SCN == "unt16" && Math.random() < 0.85) act = "(()=>{const L=WD.ents.concat(WD.props).filter(p=>typeof p.use=='function');L[Math.floor(Math.random()*L.length)].use(WD)})()"; // 11.0: conversa nos Bastidores
    else if (SCN.startsWith("unt")) act = `ut(${Math.floor(Math.random() * 4)})`;
    else if (SCN.startsWith("werk") || /werk/.test(SCN)) {
      if (EXPEL && Math.random() < EXPEL && S.qs.length > 2) {
        const o = S.qs.filter((x) => x != S.me);
        const x = o[Math.floor(Math.random() * o.length)];
        call(`expel(${x},'teste')`);
      }
      act = "mini()";
    } else {
      // passarela/camarim etc. são feitos andando no cenário: tenta os atalhos conhecidos
      const np = E.run("WD?(WD.props||[]).concat(WD.ents||[]).filter(p=>typeof p.use=='function').length:0");
      if (np) act = "(()=>{const L=(WD.props||[]).concat(WD.ents||[]).filter(p=>typeof p.use=='function');(L.find(p=>p.mk)||L[Math.floor(Math.random()*L.length)]).use(WD)})()";
      else if (E.run("!!(WD&&WD.cfg&&WD.cfg.onE)")) act = "WD.cfg.onE(WD)";
      else act = null;
    }
    if (!act) {
      stats.stuck++;
      V("travou", `temporada ${s}: sem ação em SCN=${SCN} ep=${S.ep} html=${html.replace(/<[^>]+>/g, " ").slice(0, 160)}`);
      break;
    }
    const key = act + "|" + SCN + "|" + S.ep;
    if (key == last) { if (++same > 25) { V("loop", `temporada ${s}: repetindo ${act} em ${SCN} ep${S.ep}`); stats.stuck++; break; } } else { last = key; same = 0; }
    if (process.env.DBG) console.log(S.ep, SCN.slice(0,20), act, (E.els["#app"]?E.els["#app"].innerHTML:"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,90));
    call(act);
  }
  flush(120000);
  const L = E.run("__L"), S = E.run("S");
  stats.seasons++;
  if (process.env.HOF) { const d = E.run("(()=>{try{const M=f19M();M.p.filter(p=>p.st=='gravada').forEach(p=>f19Lanca(p.id))}catch(e){}return {hof:localStorage.getItem('dsb_hof'),prod:localStorage.getItem('dsb_prod'),sn:localStorage.getItem('dsb_sn')}})()"); require("fs").writeFileSync(process.env.HOF, JSON.stringify(d)); }
  { const d = E.run("S&&S.t18&&S.t18.d46?S.t18.d46.map(e=>e.k+(e.b!=null?'+troca':'')):[]") || []; const dd = (stats.dinamica = stats.dinamica || {}); d.forEach((k) => (dd[k] = (dd[k] || 0) + 1)); }
  if (AS) { const lg = E.run("typeof ES42_LOG!='undefined'?ES42_LOG.splice(0):[]") || []; const es = (stats.estrategia = stats.estrategia || { motivo: {}, estilo: {}, polemica: [0, 0, 0, 0, 0] }); lg.forEach((e) => { es.motivo[e.m] = (es.motivo[e.m] || 0) + 1; es.estilo[e.d + ">" + e.m] = (es.estilo[e.d + ">" + e.m] || 0) + 1; es.polemica[e.c]++; es.alianca = es.alianca || [0, 0, 0]; es.alianca[e.al || 0]++; if (e.al) { es.laco = es.laco || {}; const k = (e.al == 2 ? "tirou a aliada:" : "salvou a aliada:") + e.d + ">" + e.m; es.laco[k] = (es.laco[k] || 0) + 1; } }); }
  E.errors.forEach(([k, m]) => { const key = (m || "").split("|")[0].slice(0, 140); stats.errors[key] = (stats.errors[key] || 0) + 1; });
  // ---- checagens ----
  if (process.env.OUT) require("fs").appendFileSync(process.env.OUT, JSON.stringify({ s, G: E.run("__G"), elims: L.elims, finals: L.finals, epi: S && S.epi, cs: S && S.cs, plan: S && S.gPlan, top4: S && S.top4, win: S && S.win, qs: S && S.qs, hist: S && S.hist, as: S && S.as }) + "\n");
  L.checks.forEach((c) => V("spoiler", `T${s}: ${c}`));
  (L.mad || []).forEach((c) => V("Madame antes das provas", `T${s} ${c}`));
  if (!NOCINE && !SPEC) Object.keys(L.rw || {}).forEach((k) => { if (!(L.walk || {})[k]) V("desfile da Madame faltou", `T${s} ep${k.split("|")[0]}`); });
  stats.walks = (stats.walks || 0) + Object.keys(L.walk || {}).length;
  const byEp = {};
  // a saída real fica em S.hist (o flow4 adia elim() para depois da cena; S.qs muda mais tarde)
  L.elims.forEach((e) => { e.gone = (e.t == "as" ? S.elo : e.ls || []).filter((i) => S && S.hist[i] && S.hist[i][e.ep] == "ELIM"); });
  L.elims.forEach((e) => {
    (byEp[e.ep] = byEp[e.ep] || []).push(e);
    if (e.t != "dx" && e.gone.includes(e.w)) V("vencedora saiu", `T${s} ep${e.ep}: w=${e.w} t=${e.t} gone=${e.gone}`);
    if (!e.ls.includes(e.w) || (e.t != "as" && !e.ls.includes(e.l))) V("par inválido", `T${s} ep${e.ep}: w=${e.w} l=${e.l} ls=${e.ls}`);
    if (e.t == "ds") stats.ds++;
    if (e.t == "dx") stats.dx++;
    const exp = e.t == "ds" ? 0 : e.t == "dx" ? 2 : 1;
    if (e.gone.length != exp) V("contagem por eliminação", `T${s} ep${e.ep}: t=${e.t} saíram ${e.gone.length}`);
  });
  Object.entries(byEp).forEach(([ep, L2]) => { if (L2.length > 1) V("2 eliminações no mesmo episódio", `T${s} ep${ep}: ${L2.map((e) => e.t || "normal").join("+")}`); });
  const dsE = L.elims.filter((e) => e.t == "ds").map((e) => e.ep), dxE = L.elims.filter((e) => e.t == "dx").map((e) => e.ep);
  if (dsE.length > 1) V("Brilho Duplo >1", `T${s}: eps ${dsE}`);
  if (dxE.length > 1) V("Apagão Duplo >1", `T${s}: eps ${dxE}`);
  if (dsE.length && dxE.length && Math.abs(dsE[0] - dxE[0]) < 3) V("ds/dx colados", `T${s}: ds ${dsE} dx ${dxE}`);
  const GH = E.run("__G");
  if (S && GH) {
    S.gkH = GH;
    const pr = GH.filter((x) => x[2] == "prova").map((x) => x[1]);
    const c = {}; pr.forEach((k) => (c[k] = (c[k] || 0) + 1));
    const rep = Object.entries(c).filter(([k, v]) => v > 1);
    if (rep.length) { stats.gameRepSeasons++; stats.gameRep += rep.length; (stats.repEx = stats.repEx || []).length < 5 && stats.repEx.push(JSON.stringify(rep)); }
    const byE = {}; S.gkH.forEach(([ep, k, t]) => (byE[ep] = byE[ep] || []).push(k + (t == "lip" ? "*" : "")));
    for (const ep in byE) { const ks = byE[ep].map((x) => x.replace("*", "")); if (new Set(ks).size != ks.length) (stats.sameEp = stats.sameEp || []).push(`T${s} ep${ep}: ${byE[ep]}`); }
  }
  if (L.finals.length) {
    const f = L.finals[0];
    stats.finals[f.n] = (stats.finals[f.n] || 0) + 1;
    if (f.n < 2 || f.n > 4) V("final com nº estranho", `T${s}: ${f.n} na coroação (top4=${f.top4}, smk=${f.smk})`);
    stats.crownSeen++;
  } else if (done === false) {}
  if (S && S.win != null && !S.as) {
    const tot = S.qs.length;
    // posições: quem ficou em S.qs mas não é w/ru/th
    const extra = S.qs.filter((x) => x != S.win && x != S.ru && x != S.th && !(S.hist[x] || []).includes('3º'));
    if (extra.length) V("finalista sem colocação", `T${s}: qs=${S.qs} w=${S.win} ru=${S.ru} th=${S.th}`);
  }
}
console.log(JSON.stringify(stats, null, 1));
for (const k in viol) console.log(`\n### ${k}: ${viol[k].length}\n  ` + viol[k].slice(0, 6).join("\n  "));
