// Uso: node tools/test-camarim.cjs
// 15.0 · Camarim Vermelho (camarim20.js): a política do All Stars.
// Monta episódios All Stars sem minijogos (run() decide as notas), força quem venceu e quem está em risco
// e confere os 10 casos: pedido, aliança, traição revelada, promessa cobrada em outro episódio, mentira
// descoberta, rival forte eliminada, você como alvo, amizade ferida, aliança fortalecida e continuidade.
const { makeEnv } = require("./harness.cjs");
const E = makeEnv({ quiet: true });
const { run, call, flush } = E;
let falhas = 0;
const ok = (c, msg) => {
  console.log((c ? "  ✔ " : "  ✘ ") + msg);
  if (!c) falhas++;
};
call("CFG.cine=0");
call("ASM=1");
call("reset([])");
call("start(0)");
flush();
// prepara um episódio: notas calculadas, vencedoras [a,b] e em risco [x,y]; abre o camarim
call(`window.__prep=function(a,b,x,y){cvS();while(CINE.on)cineSkip();S.ph='show';run(70);S.ls=[a,b];S.bt=[x,y];S.ord=[a,b].concat(S.qs.filter(i=>![a,b,x,y].includes(i)),[x,y]);return cvOk()}`);
// probabilidade de w escrever x (entre x e y), em n sorteios
call(`window.__pr=function(w,x,y,n){n=n||400;let k=0;for(let i=0;i<n;i++)if(cvDecide(w,[x,y])===x)k++;return k/n}`);
const ai = run("S.qs.filter(i=>i!==S.me)");
const [A1, A2, X1, Y1, F1, G1] = ai;
const me = run("S.me");

console.log("\n1 · Uma queen convence a vencedora a salvá-la");
ok(run(`__prep(${A1},${A2},${X1},${Y1})`), "o camarim vale para este episódio (cvOk)");
call(`S.pol.cv={k:cvKey(),w:[${A1},${A2}],b:[${X1},${Y1}],n:0,used:0,inc:{},feed:[],did:{},quer:{},falou:{},ment:{},def:{},fim:0}`);
const p0 = run(`__pr(${A1},${X1},${Y1})`);
call(`for(let k=0;k<3;k++)cvPedeFx('emo',${X1},${A1},${Y1});cvPedeFx('deal',${X1},${A1},${Y1})`);
const p1 = run(`__pr(${A1},${X1},${Y1})`);
ok(p1 < p0, `pedir muda a chance de sair: ${(p0 * 100).toFixed(0)}% → ${(p1 * 100).toFixed(0)}%`);

console.log("\n2 · Uma aliança pesa na decisão");
call(`S.pol.cv.inc={}`);
const q0 = run(`__pr(${A1},${Y1},${X1})`);
call(`cvAlNew([${A1},${Y1}])`);
const q1 = run(`__pr(${A1},${Y1},${X1})`);
ok(q1 < q0, `aliada da vencedora sai menos: ${(q0 * 100).toFixed(0)}% → ${(q1 * 100).toFixed(0)}%`);

console.log("\n3 · Uma traição é revelada");
call(`S.pol.cv.inc={}`);
const af0 = run(`cvAff(${A1},${Y1})`);
call(`cvOut(${A1},${Y1})`);
ok(!run(`cvAl(${A1},${Y1})`), "a aliança acaba quando a vencedora escreve o nome da aliada");
ok(run(`S.pol.mem.some(e=>e.k=='traicao'&&e.a===${A1}&&e.b===${Y1})`), "a traição fica na memória da temporada");
ok(run(`cvTr(${A1})`) < 60, `a reputação de palavra da vencedora cai (${run(`cvTr(${A1})`)})`);
// promessa dupla descoberta pelas duas em risco
call(`S.pol.cv={k:cvKey(),w:[${A1},${A2}],b:[${X1},${F1}],n:0,used:0,inc:{},feed:[],did:{},quer:{},falou:{},ment:{},def:{},fim:0};cvPm(${A2},${X1},'salvar');cvPm(${A2},${F1},'salvar')`);
const dupla = run(`cvCands().some(c=>c.k=='d${A2}')`);
ok(dupla, "duas promessas de salvar da mesma vencedora viram uma cena de descoberta");
call(`cvDuplaCena(${A2},S.pol.pm.filter(m=>m.de===${A2}&&m.k=='salvar'&&m.st=='aberta'))`);
ok(run(`S.pol.mem.filter(e=>e.k=='mentira'&&e.a===${A2}).length`) >= 2, "as duas descobrem e a vencedora fica marcada");

console.log("\n4 · Uma promessa é cobrada em outro episódio");
call(`S.pol.cv={k:cvKey(),w:[${A1},${A2}],b:[${X1},${F1}],n:0,used:0,inc:{},feed:[],did:{},quer:{},falou:{},ment:{},def:{},fim:0};S.bt=[${X1},${F1}];cvPm(${A1},${G1},'alvo',${X1});cvOut(${A1},${F1})`);
ok(run(`S.pol.pm.some(m=>m.de===${A1}&&m.pa===${G1}&&m.st=='quebrada')`), "prometeu escrever um nome e escreveu outro: promessa quebrada");
const epA = run("S.ep");
call(`S.qs=S.qs.filter(i=>i!==${F1});nxt()`);
flush();
const g2 = ai.filter((i) => ![A1, G1, F1].includes(i));
ok(run(`__prep(${g2[0]},${g2[1]},${g2[2]},${g2[3]})`), `novo episódio (ep. ${run("S.ep") + 1}) com camarim`);
call(`S.pol.cv={k:cvKey(),w:[${g2[0]},${g2[1]}],b:[${g2[2]},${g2[3]}],n:0,used:0,inc:{},feed:[],did:{},quer:{},falou:{},ment:{},def:{},fim:0}`);
const cob = run(`(()=>{const c=cvCands().find(c=>c.k[0]=='c');if(!c)return null;const b=c.mk();return b.feed})()`);
ok(cob && /cobra|prome/.test(cob), `a vítima cobra a promessa do ep. ${epA + 1}: ${cob}`);

console.log("\n5 · Uma queen mente e é descoberta");
call(`cvPedeFx('mentira',${g2[2]},${g2[0]},${g2[3]})`);
const li = run(`S.pol.li.filter(l=>l.de===${g2[2]}).length`);
ok(li > 0, "a mentira fica registrada");
call(`S.pol.li.forEach(l=>{if(l.de===${g2[2]})l.ep=-1})`);
const desc = run(`(()=>{const c=cvCands().find(c=>c.k[0]=='m');if(!c)return null;return c.mk().feed})()`);
ok(desc && /mentiu|inventou/.test(desc), `a mentira vem à tona: ${desc}`);
ok(run(`S.pol.mem.some(e=>e.k=='mentira'&&e.a===${g2[2]})`), "quem mentiu fica marcada na memória");

console.log("\n6 · Uma vencedora elimina uma rival forte");
// a rival forte teve a MELHOR noite das duas: mesmo assim sai, por ser ameaça e inimiga
call(`(()=>{const w=${g2[0]},r=${g2[2]},o=${g2[3]};S.stars[r]=3;S.pts[r]=(S.pts[r]||0)+20;S.res[r].t=90;S.res[o].t=40;qlQd(w,r,-200);qlQd(w,o,60);S.pol.cv.inc={};S.pol.mira={};S.pol.mem=S.pol.mem.filter(e=>e.a!==o)})()`);
const forte = run(`__pr(${g2[0]},${g2[2]},${g2[3]})`);
ok(forte > 0.5, `a rival com 3 vitórias e a melhor nota sai em ${(forte * 100).toFixed(0)}% das vezes`);

console.log("\n7 · Você é o alvo da negociação");
call(`(()=>{S.pol.cv.b=[${me},${g2[3]}];S.bt=[${me},${g2[3]}];S.pol.cv.inc={};})()`);
call(`cvLobbyCena(${g2[2]},${me},${g2[0]},true);cvAmeacaCena(${g2[2]},${g2[1]},${me})`);
ok(run(`(S.pol.cv.inc[${g2[0]}]||{})[${me}]`) < 0, "uma queen pede a sua saída para a vencedora");
ok(run(`S.pol.mira[${me}]`) > 0, "outra espalha que você é a maior ameaça");
ok(run(`S.pol.cv.ment[${me}]===${g2[2]}`), "o seu nome foi dito: dá para tirar satisfação depois");

console.log("\n8 · Uma decisão fere uma amizade");
call(`(()=>{const w=${g2[0]},x=${g2[3]},f=${g2[1]};S.bt=[${g2[2]},x];S.pol.cv.b=[${g2[2]},x];qlQd(f,x,200);window.__af=cvAff(f,w);cvOut(w,x)})()`);
ok(run(`cvAff(${g2[1]},${g2[0]})`) < run("__af"), "a amiga de quem saiu perde confiança na vencedora");
ok(run(`S.pol.rx.L.some(r=>r[0]===${g2[1]})`), `ela reage: ${run(`(S.pol.rx.L.find(r=>r[0]===${g2[1]})||[])[1]`)}`);

console.log("\n9 · Uma decisão fortalece uma aliança");
call(`(()=>{const w=${g2[0]},y=${g2[2]},x=${g2[3]};S.pol.cv={k:cvKey(),w:[w,${g2[1]}],b:[y,x],n:0,used:0,inc:{},feed:[],did:{},quer:{},falou:{},ment:{},def:{},fim:0};S.bt=[y,x];const al=cvAlNew([w,y]);window.__cf=al.cf;cvPm(w,y,'salvar');cvOut(w,x)})()`);
ok(run(`S.pol.pm.some(m=>m.de===${g2[0]}&&m.pa===${g2[2]}&&m.st=='cumprida')`), "a promessa de salvar a aliada foi cumprida");
ok(run(`cvAl(${g2[0]},${g2[2]}).cf`) > run("__cf"), `a confiança da aliança sobe (${run("__cf")} → ${run(`cvAl(${g2[0]},${g2[2]}).cf`)})`);

console.log("\n10 · Tudo continua entre os episódios");
const n0 = run("S.pol.mem.length");
call("nxt()");
flush();
ok(run("S.pol.mem.length") === n0 && run("S.pol.al.length") > 0, "memória, alianças e promessas seguem no novo episódio");
const rt = run("JSON.parse(JSON.stringify(S)).pol.mem.length");
ok(rt === n0, "e vão no save (o estado é JSON puro)");
call(`S.pol.mem.push({ep:S.ep,k:'quebra',a:S.me,b:${g2[1]}})`);
const fl = run(`(()=>{const r=Math.random;Math.random=()=>0;try{return fala(${g2[1]})}finally{Math.random=r}})()`);
ok(/prometeu|lembro/.test(fl || ""), `na Werk Room ela lembra: “${fl}”`);

console.log("\nFluxo completo: júri → camarim → lip sync → batom → bastidores");
const fluxo = run(`(()=>{const q=S.qs.filter(i=>i!==S.me);return __prep(q[0],q[1],q[2],q[3])})()`);
ok(fluxo, "o episódio novo abre o camarim");
call("S.pol.done=null;lsyn()");
flush();
ok(run("!!(S.pol.cv&&S.pol.cv.k==cvKey())"), "o camarim abre no lugar do lip sync");
call("cvFala(S.pol.cv.b[0]);cvOp(0);cvSeg()");
flush();
call("cvFim()");
flush();
ok(run("S.pol.cv&&S.pol.cv.fim===1"), "a porta do palco encerra o camarim");
call("while(CINE.on)cineSkip();S.v=S.ls.slice();asel()");
flush();
ok(run("S.pol.rx&&S.pol.rx.ep===S.ep"), "a vencedora escreveu um nome e a repercussão foi montada");

console.log("\nVocê com o batom: prometer e não cumprir");
call("nxt()");
flush();
const ok2 = run(`(()=>{const q=S.qs.filter(i=>i!==S.me);return __prep(S.me,q[0],q[1],q[2])})()`);
ok(ok2, "você está entre as vencedoras");
call("S.pol.done=null;lsyn()");
flush();
const x2 = run("S.pol.cv.b[0]");
call(`cvFala(${x2});cvOp(0);cvSeg();cvFim()`);
flush();
const rel0 = run(`S.rel[${x2}]`);
call(`while(CINE.on)cineSkip();S.v=[S.me,S.ls[1]];asout(S.me,${x2})`);
flush();
ok(run(`S.pol.pm.some(m=>m.de===S.me&&m.pa===${x2}&&m.st=='quebrada')`), "a promessa que você fez fica quebrada");
ok(run(`S.rel[${x2}]`) < rel0, `e a relação com ela despenca (${rel0} → ${run(`S.rel[${x2}]`)})`);

if (E.errors.length) console.log("\nerros de JavaScript:", E.errors.slice(0, 5));
ok(!E.errors.length, `erros de JavaScript: ${E.errors.length}`);
console.log(falhas ? `\nFALHOU: ${falhas} verificação(ões).` : "\nOK: tudo certo.");
process.exit(falhas ? 1 : 0);
