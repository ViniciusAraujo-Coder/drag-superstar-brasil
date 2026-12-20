// Teste de fluxo no navegador: força uma eliminação/coroação e acompanha as telas seguintes.
// As capturas vão para SHOTS=<pasta> (padrão: pasta temporária do sistema), nunca para o projeto.
// Uso: NODE_PATH=<pasta com puppeteer-core> node tools/flowtest.cjs <elim|crown|ds|dx> [largura] [altura]
const puppeteer=require("puppeteer-core");
const SHOTS=process.env.SHOTS||require("fs").mkdtempSync(require("path").join(require("os").tmpdir(),"dsb-flow-"));
const [,,what="crown",W=1280,H=720]=process.argv;
(async()=>{const b=await puppeteer.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe",headless:"new"});
const p=await b.newPage();await p.setViewport({width:+W,height:+H});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>m.type()=="error"&&errs.push(m.text()));
await p.goto(require("url").pathToFileURL(require("path").resolve(__dirname, "..", "index.html")).href);const wait=ms=>new Promise(r=>setTimeout(r,ms));await wait(1500);
await p.evaluate(()=>{pick();start(0)});await wait(800);await p.evaluate(()=>{while(CINE.on)cineSkip()});await wait(600);
await p.evaluate((what)=>{S.ls=[S.qs[1],S.qs[2]];S.res={};S.qs.forEach(i=>S.res[i]={t:50,p:'SAFE'});if(what=="crown"){S.fn=1;crown(S.qs[0],S.qs[1])}else elim(S.qs[1],S.qs[2],what=="elim"?undefined:what)},what);
for(let k=0;k<30;k++){await wait(1500);const st=await p.evaluate(()=>({cine:CINE.on,sh:CINE.on&&CINE.sh?CINE.sh.lab:null,mode:document.getElementById('game').dataset.mode,app:document.getElementById('app').innerText.slice(0,160).replace(/\n/g,' | '),kind:WD&&WD.cfg&&WD.cfg.kind}));console.log(k,JSON.stringify(st));if(k%2==0)await p.screenshot({path:require("path").join(SHOTS,`${what}-${k}.png`)});if(st.cine&&k==28)await p.evaluate(()=>{while(CINE.on)cineSkip()})}
console.log("erros:",JSON.stringify(errs));await b.close()})();
