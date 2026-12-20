// ================= MINIGAMES 4.0 =================
// Camada da frente MINIGAMES da 4.0 (carregada depois de temas.js):
//   1. Cartão de introdução padronizado, mostrado SEMPRE antes de cada minigame: provas (Mini e Maxi),
//      lip sync, Grande Final, Sala de Jogos e duelos da Werk Room. Na 1ª vez de cada jogo: demonstração
//      animada + regras curtas. Depois: cartão curto (ícone, nome, objetivo, controles em chips e "Começar").
//      Nada de instrução durante a jogada.
//   2. Personalidade de cada jogo: cor, ícone, grito de largada próprio e títulos do resultado.
//   3. "Game feel": faíscas e anel nos acertos, tremor leve nos erros, recorde pessoal no resultado.
//   4. Plano de jogos da temporada sem repetir o mesmo jogo (episódios + final), respeitando o tema.
// Os dados de cada jogo ficam em MG4S; as variantes (lip sync, às cegas, terror…) em MG4SV.

// ---------- 1. fichas dos jogos ----------
// ic ícone · n nome · cat categoria (GCAT) · obj objetivo (1 linha) · r regras (só na 1ª vez)
// k controles no teclado [[teclas, ação]] · t controles no toque · demo animação · go grito de largada
// rk títulos do resultado [alto, médio, baixo]
const MG4S = {
  danca: { ic: "🎵", n: "Dança no Ritmo", cat: "ritmo", obj: "Aperte a seta quando ela encostar na linha dourada.", r: ["As setas descem pelas 4 trilhas no ritmo da música.", "Quanto mais perto da linha, mais pontos.", "Acertos seguidos viram combo."], k: [["← ↑ ↓ →", "a seta da trilha"]], t: [["◀ ▲ ▼ ▶", "no tempo"]], demo: "setas", go: "SOLTA O SOM!", rk: ["Rainha do Ritmo", "No compasso", "Dois pés esquerdos"] },
  canto: { ic: "🎤", n: "Cante Afinada", cat: "ritmo", obj: "Mantenha o microfone dentro da faixa verde da melodia.", r: ["A linha dourada é a melodia: ela sobe e desce.", "Segure para mover o microfone.", "Ficar muito tempo no tom vale brilho extra."], k: [["↑ ↓", "segure para subir ou descer"]], t: [["▲ ▼", "segure para subir ou descer"]], demo: "melodia", go: "SOLTA A VOZ!", rk: ["Afinadíssima", "Quase no tom", "Desafinou geral"] },
  memo: { ic: "🪞", n: "Coreografia Espelho", cat: "memoria", obj: "Repita os passos da coreógrafa na mesma ordem.", r: ["Ela mostra os passos, um de cada vez.", "Depois é a sua vez: repita tudo.", "Cada rodada fica mais longa."], k: [["← ↑ ↓ →", "repetir os passos"]], t: [["◀ ▲ ▼ ▶", "repetir os passos"]], demo: "espelho", go: "CINCO, SEIS, SETE, OITO!", rk: ["Memória de elefanta", "Pegou o jeito", "Esqueceu o passo"] },
  papa: { ic: "📷", n: "Paparazzi", cat: "reflexo", obj: "Vire para a câmera que pisca antes do clique.", r: ["Quatro câmeras cercam você.", "A que vai disparar pisca em vermelho.", "Virar rápido rende foto melhor."], k: [["← ↑ ↓ →", "virar para a câmera"]], t: [["◀ ▲ ▼ ▶", "virar para a câmera"]], demo: "cameras", go: "SORRIA!", rk: ["Capa de revista", "Foto boa", "Saiu tremida"] },
  pose: { ic: "📸", n: "Foto Relâmpago", cat: "reflexo", obj: "Faça a pose pedida quando o círculo fechar.", r: ["Um círculo fecha em volta de você.", "A seta mostra a pose pedida.", "Acerte no instante do clique."], k: [["← ↑ ↓ →", "a pose pedida"]], t: [["toque", "na direção da pose"]], demo: "anel", go: "CLICK!", rk: ["Musa do flash", "Fotogênica", "Olhos fechados"] },
  salto: { ic: "👠", n: "Corrida do Salto 15", cat: "habilidade", obj: "Pule os obstáculos e pegue as estrelas no ar.", r: ["Sua queen corre sozinha.", "Segure o pulo para ir mais alto.", "Aperte antes de pousar para emendar outro pulo."], k: [["↑ / E", "pular (segure = mais alto)"]], t: [["toque", "pular (segure = mais alto)"]], demo: "corrida", go: "CORRE!", rk: ["Salto de ouro", "Chegou inteira", "Beijou o chão"] },
  luz: { ic: "💡", n: "Ensaio de Luz", cat: "habilidade", obj: "Fique dentro do holofote e pose no flash.", r: ["O holofote passeia pelo palco.", "A fotógrafa conta 3, 2, 1…", "Pose no POSE!, dentro da luz."], k: [["← ↑ ↓ →", "andar na luz"], ["E", "pose no flash"]], t: [["toque no chão", "andar"], ["toque na queen", "pose"]], demo: "holofote", go: "LUZ!", rk: ["Nasceu pra luz", "Meia-luz", "Ficou no escuro"] },
  fio: { ic: "⚖️", n: "Passarela no Fio", cat: "habilidade", obj: "Equilibre-se no fio e pose nas marcas.", r: ["Ela desfila sozinha sobre o fio dourado.", "Vento, flashes e poças tiram o equilíbrio.", "Nas marcas, faça a pose pedida."], k: [["← →", "segure para equilibrar"], ["setas", "pose nas marcas"]], t: [["◀ ▶", "segure para equilibrar"]], demo: "fio", go: "EQUILIBRA!", rk: ["Equilíbrio de seda", "Balançou, mas não caiu", "Caiu do fio"] },
  atelie: { ic: "✂️", n: "Ateliê", cat: "criacao", obj: "Crie o look por etapas: molde, material, cor, corte, costura e acabamento.", r: ["Cada escolha conta: tema, combinação e custo.", "O orçamento é curto: material nobre custa caro.", "Corte em cima da linha e costure nos pontos."], k: [["← →", "escolher"], ["E", "confirmar · costurar"], ["↑ ↓", "segure: tesoura"]], t: [["toque", "escolher · costurar"], ["▲ ▼", "segure: tesoura"]], demo: "costura", vk: "atelie41", go: "AGULHA NA MÃO!", rk: ["Alta-costura", "Costura honesta", "Linha embolada"] },
  make: { ic: "💄", n: "Maquiagem", cat: "criacao", obj: "Pincele quando o pincel passar no círculo verde.", r: ["O pincel passeia pelo rosto.", "Cada toque no lugar certo vale ponto.", "Fora do círculo, borra."], k: [["E", "pincelar"]], t: [["toque", "pincelar"]], demo: "pincel", go: "PINCEL NA MÃO!", rk: ["Pele de porcelana", "Make honesta", "Borrou tudo"] },
  look: { ic: "👗", n: "Look Relâmpago", cat: "criacao", obj: "Monte o look do tema peça por peça, contra o relógio.", r: ["A cada rodada a arara mostra 4 opções: a peça aparece em você na hora.", "Combine com o tema e com as cores que já escolheu.", "No fim, prenda o alfinete no centro para o caimento."], k: [["← →", "provar a peça"], ["E", "confirmar / alfinete"]], t: [["toque na peça", "provar; toque de novo para confirmar"]], demo: "arara", go: "VAMOS VESTIR!", rk: ["Look do ano", "Look correto", "Look duvidoso"] },
  novela: { ic: "🎬", n: "Novela das 9", cat: "atuacao", obj: "Reaja com a emoção pedida antes do tempo acabar.", r: ["A colega solta a fala bombástica.", "A diretora pede uma emoção.", "Reaja rápido e certo."], k: [["← ↑ ↓ →", "fúria · choque · choro · tapa"]], t: [["toque", "na emoção"]], demo: "emocao", go: "AÇÃO!", rk: ["Vilã das nove", "Atriz de apoio", "Canastrona"] },
  cena: { ic: "🎬", n: "Cena de Novela", cat: "atuacao", obj: "Chegue na marca ✚ e reaja à fala com a emoção certa.", r: ["Corra até a marcação no chão.", "A parceira diz a fala.", "Escolha a emoção que combina com ela."], k: [["← ↑ ↓ →", "andar"], ["← ↑ ↓ →", "escolher a emoção"]], t: [["toque no chão", "andar"], ["toque no cartão", "emoção"]], demo: "cena", go: "AÇÃO!", rk: ["Digna de prêmio", "Segurou a cena", "Canastrona"] },
  piada: { ic: "🎙️", n: "Piada no Tempo", cat: "atuacao", obj: "Escolha a piada e solte com o marcador na zona verde.", r: ["Segura é fácil; pesada vale mais.", "O marcador vai e volta.", "Solte dentro da zona verde."], k: [["← ↑ →", "segura · afiada · pesada"], ["E", "soltar"]], t: [["toque", "escolher e soltar"]], demo: "piada", go: "SOLTA A PIADA!", rk: ["Lendária", "Arrancou risadas", "Só grilos"] },
  talk: { ic: "🛋️", n: "Sofá da Tina", cat: "decisao", obj: "Leia o humor da Tina e responda no tom certo.", r: ["Antes da pergunta, veja como ela está.", "O humor dela diz qual tom funciona.", "Repetir o mesmo tom cansa."], k: [["← ↑ ↓ →", "escolher a resposta"]], t: [["toque", "na resposta"]], demo: "sofa", go: "NO AR!", rk: ["Dona do sofá", "Conversa boa", "Climão total"] },
  impro: { ic: "🎭", n: "Improviso", cat: "decisao", obj: "Leia a deixa da parceira e reaja rápido.", r: ["A parceira improvisa uma deixa.", "Responda antes do tempo acabar.", "Não repita a mesma reação."], k: [["← ↑ ↓ →", "Sim, e… · Virada · Drama · Bloqueia"]], t: [["toque", "no cartão"]], demo: "sofa", go: "IMPROVISA!", rk: ["Gênio do improviso", "Segurou a cena", "Travou"] },
  stand: { ic: "😂", n: "Domine a Plateia", cat: "decisao", obj: "Vá até o setor que pede e entregue o número certo.", r: ["Cada setor mostra o que quer agora.", "A paciência deles acaba: seja rápida.", "Chato em pé? Corte com a tecla pedida."], k: [["← →", "andar até o setor"], ["↑", "deboche"], ["↓", "fofura"], ["E", "caras e bocas"]], t: [["◀ ▶", "andar"], ["▲ ▼ E", "o número pedido"]], demo: "plateia", go: "MICROFONE ABERTO!", rk: ["Plateia no chão", "Algumas risadas", "Vaias"] },
  tips: { ic: "💃", n: "Plateia em Êxtase", cat: "decisao", obj: "Vá até o setor que pede e entregue o gesto certo.", r: ["Cada setor pede um gesto.", "A paciência deles acaba: seja rápida.", "Chato em pé? Corte com a tecla pedida."], k: [["← →", "andar até o setor"], ["↑", "cabelo"], ["↓", "death drop"], ["E", "tcharam"]], t: [["◀ ▶", "andar"], ["▲ ▼ E", "o gesto pedido"]], demo: "plateia", go: "DUBLA!", rk: ["Plateia em êxtase", "Animou a galera", "Plateia fria"] },
};
// variantes: só o que muda. own:1 = mecânica diferente (ganha a demonstração completa na 1ª vez)
const MG4SV = {
  "danca:lip": { n: "Lip Sync: Ritmo", obj: "Dance no tempo melhor que a sua rival.", go: "DUBLA!" },
  "canto:lip": { n: "Lip Sync: Dublagem", obj: "Siga a letra: microfone sempre na faixa verde.", go: "DUBLA!" },
  "memo:lip": { n: "Lip Sync: Espelho", obj: "Copie a coreografia inteira, sem errar o passo.", go: "DUBLA!" },
  "novela:mash": { own: 1, vk: "novela:mash41", ic: "😭", n: "Choro de Novela", cat: "atuacao", obj: "Segure o choro na zona verde: nem seco, nem canastrão.", r: ["O choro seca sozinho: cada toque aumenta.", "A zona verde se move: acompanhe.", "Passou do limite vermelho? Canastrona!"], k: [["E", "chorar (toque a toque)"]], t: [["toque", "chorar (toque a toque)"]], demo: "choro", go: "CHORA!", rk: ["Choro de Oscar", "Lágrima honesta", "Canastrona"] },
  "make:blind": { own: 1, ic: "🙈", n: "Maquiagem às Cegas", obj: "De olhos vendados: sinta o ritmo e pincele no círculo.", r: ["O pincel some de vez em quando.", "Guarde o ritmo da volta.", "Pincele quando ele passar no círculo."], go: "VENDA NOS OLHOS!" },
  "make:fam": { n: "Maquiagem em Família", obj: "Monte a sua convidada: pincele no círculo verde." },
  "cena:terror": { own: 1, ic: "🧟", n: "Filme de Terror", obj: "Chegue na marca fugindo do zumbi e reaja certo.", r: ["Um zumbi persegue você pelo set.", "Encostar nele é susto (e ponto a menos).", "Na marca, reaja com a emoção certa."], go: "CORRE!", rk: ["Rainha do grito", "Sobreviveu", "Virou lanche do zumbi"] },
  // a cozinha e a marca continuam com a mecânica antiga (correr e juntar): regras e demonstração próprias
  "atelie:cozinha": { own: 1, ic: "🍳", n: "Cozinha da Diva", obj: "Junte ingredientes, corte e monte cada prato.", r: ["Pegue os melhores ingredientes antes das rivais.", "Guie a faca em cima da linha.", "Monte quando a agulha passar nos pontos."], k: [["← ↑ ↓ →", "andar e pegar"], ["↑ ↓", "faca"], ["E", "montar"]], t: [["toque", "andar e montar"], ["▲ ▼", "faca"]], demo: "coleta", go: "FOGO NO FOGÃO!", rk: ["Chef estrelada", "Prato honesto", "Queimou o arroz"] },
  "atelie:marca": { own: 1, ic: "🧴", n: "Drag Cosméticos", obj: "Junte frascos e rótulos, corte e monte o produto.", r: ["Pegue os melhores frascos antes das rivais.", "Guie a tesoura em cima da linha.", "Monte quando a agulha passar nos pontos."], k: [["← ↑ ↓ →", "andar e pegar"], ["↑ ↓", "tesoura"], ["E", "montar"]], t: [["toque", "andar e montar"], ["▲ ▼", "tesoura"]], demo: "coleta", go: "LANÇA A MARCA!", rk: ["Marca de sucesso", "Vendeu bem", "Encalhou"] },
  "atelie:ball": { n: "Ateliê do Baile" },
  "atelie:lixo": { n: "Lixo de Luxo", obj: "Transforme sucata em look: molde, material, cor, corte, costura e acabamento." },
  "talk:carta": { n: "Conquiste o Brasil", obj: "Fale ao Brasil do seu jeito: o tom que combina com você rende mais.", r: ["Não há resposta certa: conta o quanto o tom combina com a sua personalidade, os seus talentos e a sua trajetória.", "Repetir o mesmo tom cansa; responder rápido soa espontâneo."] },
  "talk:snatch": { n: "Show de Imitações", obj: "Em personagem: responda no tom que a Madame quer." },
  "talk:pergunta": { n: "Pergunta Maldita" },
  "stand:trava": { n: "Trava-língua ao Vivo" },
  "stand:roast": { n: "Roast ao Vivo" },
  "stand:reading": { n: "Leia as Colegas" },
  "stand:comercial": { n: "Venda o Perfume" },
  "piada:carta": { n: "Recado ao Brasil", go: "FALA, RAINHA!" },
};
// Sala de Jogos (core.js, mg): jogos de clique em tela
const MG4A = {
  tm: { ic: "📸", n: "Foto Relâmpago", cat: "reflexo", obj: "Pare o marcador na zona dourada.", r: ["O marcador vai e volta, cada vez mais rápido.", "3 rodadas: quanto mais no centro, melhor."], k: [["espaço", "posar"], ["clique", "📸 POSAR!"]], go: "CLICK!" },
  cl: { ic: "💎", n: "Caça às Joias", cat: "reflexo", obj: "Clique nas joias antes que sumam.", r: ["As joias aparecem e somem rápido.", "Bomba 💣 tira 2 joias."], k: [["clique", "pegar a joia"]], go: "VALENDO!" },
  mem: { ic: "🧠", n: "Memória", cat: "memoria", obj: "Repita a sequência de luzes.", r: ["A sequência cresce a cada acerto.", "Um erro encerra o jogo."], k: [["clique", "as luzes, na ordem"]], go: "OLHA BEM!" },
  rit: { ic: "⬆️", n: "Ritmo", cat: "ritmo", obj: "Aperte a seta acesa antes que ela apague.", r: ["10 setas, uma de cada vez.", "Tecla errada conta como erro."], k: [["← ↑ ↓ →", "a seta acesa"], ["clique", "no botão"]], go: "NO RITMO!" },
  tp: { ic: "⌨️", n: "Digitação", cat: "habilidade", obj: "Digite a frase igualzinha, o mais rápido possível.", r: ["Cada letra certa conta.", "Sobrar tempo vale bônus."], k: [["teclado", "digitar"], ["Enter", "enviar"]], go: "DIGITA!" },
  rc: { ic: "🚦", n: "Reflexo", cat: "reflexo", obj: "Clique assim que o quadro ficar verde.", r: ["Clicar no vermelho conta como erro.", "4 rodadas: quanto mais rápido, mais pontos."], k: [["clique", "no verde"]], go: "ATENÇÃO!" },
  qz: { ic: "❓", n: "Quiz Drag", cat: "decisao", obj: "Responda 4 perguntas antes do tempo.", r: ["10 segundos por pergunta."], k: [["clique", "na resposta"]], go: "VALENDO!" },
  cc: { ic: "🃏", n: "Pares", cat: "memoria", obj: "Encontre os 4 pares com poucas jogadas.", r: ["Vire duas cartas por vez.", "Menos jogadas, mais pontos."], k: [["clique", "virar a carta"]], go: "VALENDO!" },
  hd: { ic: "⏱️", n: "Segure e Solte", cat: "habilidade", obj: "Segure o botão pelo tempo pedido e solte.", r: ["O alvo muda a cada rodada.", "3 rodadas: conte de cabeça."], k: [["segure", "o botão"]], go: "CONTANDO!" },
  ct: { ic: "🔢", n: "Contagem", cat: "memoria", obj: "Conte os itens antes que sumam.", r: ["Os itens aparecem por pouco tempo.", "Depois escolha quantos eram."], k: [["clique", "no número"]], go: "OLHA BEM!" },
  od: { ic: "🔟", n: "Ordem", cat: "reflexo", obj: "Clique de 1 a 9, em ordem, o mais rápido possível.", r: ["Os números vêm embaralhados.", "Sobrar tempo vale bônus."], k: [["clique", "1, 2, 3…"]], go: "VALENDO!" },
  sp: { ic: "🔍", n: "Ache o Diferente", cat: "reflexo", obj: "Encontre o único item diferente.", r: ["4 rodadas.", "Cada erro passa a rodada."], k: [["clique", "no diferente"]], go: "PROCURA!" },
  cs: { ic: "🎨", n: "Cores", cat: "decisao", obj: "Clique na COR da tinta, não na palavra escrita.", r: ["A palavra tenta enganar você.", "6 rodadas."], k: [["clique", "na cor"]], go: "VALENDO!" },
  mt: { ic: "➗", n: "Contas", cat: "decisao", obj: "Resolva 5 contas rápidas.", r: ["8 segundos por conta."], k: [["clique", "no resultado"]], go: "VALENDO!" },
  aim: { ic: "💄", n: "Alvo", cat: "reflexo", obj: "Acerte o batom que pula pela tela.", r: ["A cada acerto ele acelera.", "10 segundos."], k: [["clique", "no batom"]], go: "MIRA!" },
};
const MG4 = { ctx: "", seen: null, el: null, on: null, raf: 0, fx: [], rec: null };

function mg4Var(k, o) {
  o = o || {};
  if (k == "tips") return "";
  return o.lip ? "lip" : o.mash ? "mash" : o.blind ? "blind" : o.fam ? "fam" : o.terror ? "terror" : o.v || "";
}
// ficha final do jogo k com as opções o (variante por cima da base)
function mg4Spec(k, o) {
  const b = MG4S[k];
  if (!b) return null;
  const v = mg4Var(k, o),
    vs = MG4SV[k + ":" + v] || {};
  // vk: chave nova quando a mecânica muda (4.1), para o cartão completo voltar a aparecer uma vez
  return Object.assign({ key: k, vkey: vs.vk || (vs.own ? k + ":" + v : b.vk || k) }, b, vs);
}
function mg4Seen() {
  if (!MG4.seen)
    try {
      MG4.seen = JSON.parse(localStorage.getItem("dsb_mg4") || "{}");
    } catch (e) {
      MG4.seen = {};
    }
  return MG4.seen;
}
function mg4Mark(key) {
  const s = mg4Seen();
  s[key] = (s[key] || 0) + 1;
  try {
    localStorage.setItem("dsb_mg4", JSON.stringify(s));
  } catch (e) {}
}
const mg4Norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const mg4Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// ---------- 2. o cartão de introdução (DOM, por cima do palco) ----------
// sp ficha · op {full, ctx, title, sub, arcade, onGo}
function mg4Show(sp, op) {
  mg4Hide();
  const gEl = document.getElementById("game");
  if (!gEl) return op.onGo && op.onGo();
  const cat = (typeof GCAT != "undefined" && GCAT[sp.cat]) || ["JOGO", "#ff2bd6"],
    ks = TOUCH && sp.t ? sp.t : sp.k || [],
    full = !!op.full,
    sk = !op.arcade && typeof SKMAP != "undefined" && SKMAP[sp.key] ? SKMAP[sp.key] : null;
  let skh = "";
  if (sk && typeof SKL == "function" && Q[S.me]) {
    const v = Math.round(SKL(sk[0])),
      nm = sk[0] == "mak" ? "Maquiagem" : (typeof L != "undefined" && L[sk[0]]) || sk[0];
    skh = `<span class=mg4i-sk title="${mg4Esc(sk[1])}">⭐ ${mg4Esc(nm)} <b>${v}</b>${v >= 75 ? " · ajuda muito" : v >= 55 ? " · ajuda" : ""}</span>`;
  }
  const el = document.createElement("div");
  el.id = "mg4i";
  el.className = "mg4i " + (full ? "full" : "mini") + (op.arcade ? " arc" : "");
  el.style.setProperty("--cc", cat[1]);
  el.innerHTML = `<div class=mg4i-card role=dialog aria-label="${mg4Esc(op.title || sp.n)}">
<div class=mg4i-top><span class=mg4i-ic aria-hidden=true>${sp.ic}</span><div class=mg4i-tt>${op.ctx ? `<small>${mg4Esc(op.ctx)}</small>` : ""}<b>${mg4Esc(op.title || sp.n)}</b></div><span class=mg4i-cat>${cat[0]}</span></div>
${op.sub ? `<p class=mg4i-sub>${mg4Esc(op.sub)}</p>` : ""}
<p class=mg4i-obj><span>🎯</span> ${mg4Esc(sp.obj)}</p>
${full ? `<div class=mg4i-body>${op.arcade ? `<div class=mg4i-big aria-hidden=true>${sp.ic}</div>` : `<canvas class=mg4i-demo width=168 height=96></canvas>`}<ol class=mg4i-rules>${(sp.r || []).map((r) => `<li>${mg4Esc(r)}</li>`).join("")}</ol></div>` : ""}
<div class=mg4i-keys>${ks.map(([a, b], i) => `<span class=mg4k data-i=${i}><kbd>${mg4Esc(a)}</kbd>${mg4Esc(b)}</span>`).join("")}</div>
<div class=mg4i-foot>${skh}${full || !sp.r ? "" : `<button type=button class="btn sm ghost mg4i-more">Ver regras</button>`}<button type=button class="btn mg4i-go">▶ Começar</button></div>
<small class=mg4i-hint>${TOUCH ? "toque em Começar" : "E · espaço · Enter"}</small></div>`;
  gEl.appendChild(el);
  const tc = document.getElementById("tcard"); // a cartela do episódio não fica por cima do cartão
  if (tc) tc.classList.remove("show");
  MG4.el = el;
  MG4.on = { sp, op, t0: performance.now(), ok: 0 };
  const go = el.querySelector(".mg4i-go");
  go.onclick = (e) => {
    e.stopPropagation();
    mg4Go();
  };
  const more = el.querySelector(".mg4i-more");
  if (more)
    more.onclick = (e) => {
      e.stopPropagation();
      mg4Show(sp, Object.assign({}, op, { full: 1 }));
    };
  mg4Place();
  typeof sfx == "function" && sfx("swoosh");
  // animação da demonstração + chips que acendem junto
  const cv = el.querySelector(".mg4i-demo"),
    X = cv && cv.getContext("2d"),
    chips = [...el.querySelectorAll(".mg4k")];
  if (X) X.imageSmoothingEnabled = false;
  const loop = () => {
    if (MG4.el !== el) return;
    const t = (performance.now() - MG4.on.t0) / 1000;
    let hl = -1;
    if (X)
      try {
        hl = mg4Demo(X, sp.demo, t, cat[1]);
      } catch (e) {
        console.error(e);
      }
    else hl = Math.floor(t * 1.2) % Math.max(1, chips.length);
    chips.forEach((c, i) => c.classList.toggle("on", i === hl));
    if (op.watch && !op.watch()) return mg4Hide();
    MG4.raf = requestAnimationFrame(loop);
  };
  MG4.raf = requestAnimationFrame(loop);
}
function mg4Place() {
  const el = MG4.el;
  if (!el) return;
  // área do palco (entre o HUD e o painel); se o cartão não couber, usa a tela toda (menos a barra)
  let top = 0,
    bot = 0;
  try {
    const v = gVis(),
      H = G.cv.height / G.dpr,
      card = el.firstElementChild,
      need = card ? card.scrollHeight + 16 : 0;
    top = v.t;
    bot = H - v.b;
    if (v.b - v.t < need) {
      const gs = getComputedStyle(document.getElementById("game"));
      top = parseFloat(gs.getPropertyValue("--hudh")) || 44;
      bot = parseFloat(gs.getPropertyValue("--barh")) || 0;
    }
  } catch (e) {}
  el.style.top = Math.round(top) + "px";
  el.style.bottom = Math.round(bot) + "px";
}
function mg4Hide() {
  if (MG4.raf) cancelAnimationFrame(MG4.raf);
  MG4.raf = 0;
  if (MG4.el) MG4.el.remove();
  MG4.el = null;
  MG4.on = null;
}
function mg4Go() {
  const o = MG4.on;
  if (!o || o.ok) return;
  if (performance.now() - o.t0 < 1000) return; // 8.0: 1 s para ler; antes 0,35 s e o cartão sumia com o Enter dos diálogos
  o.ok = 1;
  const el = MG4.el;
  if (el) el.classList.add("out");
  typeof sfx == "function" && sfx("open");
  setTimeout(() => {
    if (MG4.el === el) mg4Hide();
  }, 160);
  o.op.onGo && o.op.onGo();
}
window.addEventListener("resize", () => MG4.el && mg4Place());
// teclas no cartão da Sala de Jogos (nos jogos do palco quem cuida é o gamefx.js)
window.addEventListener(
  "keydown",
  (e) => {
    if (!MG4.on || !MG4.on.op.arcade) return;
    const k = (e.key || "").toLowerCase();
    if (k == "escape") return;
    if (["e", " ", "enter"].includes(k) && !e.repeat) mg4Go();
    e.preventDefault();
    e.stopImmediatePropagation();
  },
  true,
);

// ---------- 3. demonstrações animadas (canvas 168×96, pixel) ----------
// Cada uma devolve o índice do controle que está "sendo apertado" (o chip acende junto).
const M4F = (X, x, y, w, h, c) => {
  X.fillStyle = c;
  X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
function m4Q(X, fr, x, y, dir, id) {
  const q = Q[id == null ? S.me : id] || (typeof id == "object" ? id : null);
  if (!q) return;
  const me = WD && WD.ents && WD.ents.find((e) => e.id === S.me),
    c = sprC(q, dir || 0, fr, id == null && me ? me.o2 : null);
  X.drawImage(c, Math.round(x - 16), Math.round(y - 63));
}
function m4Other() {
  const o = ((S && S.qs) || []).filter((i) => i !== S.me && Q[i]);
  return o.length ? o[0] : null;
}
function m4Arrow(X, cx, cy, l, col) {
  if (typeof arrowPx == "function") return arrowPx(X, Math.round(cx), Math.round(cy), l, col);
  M4F(X, cx - 4, cy - 4, 8, 8, col);
}
function m4Stage(X, col) {
  M4F(X, 0, 0, 168, 96, "#14062a");
  const g = X.createRadialGradient(84, 40, 4, 84, 40, 110);
  g.addColorStop(0, col + "44");
  g.addColorStop(1, "#14062a00");
  X.fillStyle = g;
  X.fillRect(0, 0, 168, 96);
  M4F(X, 0, 88, 168, 8, "#2a1440");
  M4F(X, 0, 88, 168, 1, "#ffd24a55");
}
function m4Spark(X, x, y, s, c) {
  M4F(X, x - s, y, s * 2 + 1, 1, c);
  M4F(X, x, y - s, 1, s * 2 + 1, c);
}
const M4DEMO = {
  setas(X, t, c) {
    m4Stage(X, c);
    const LX = 12,
      HY = 76,
      pat = [1, 3, 0, 2, 1, 2, 3, 0],
      T = 4,
      tt = t % T;
    for (let l = 0; l < 4; l++) M4F(X, LX + l * 15, 8, 13, 80, "#ffffff0d");
    M4F(X, LX - 2, HY, 64, 2, "#ffd24a");
    let hit = -1,
      last = 0;
    pat.forEach((l, i) => {
      const tb = 0.4 + i * 0.45,
        d = tb - tt,
        y = HY - d * 55;
      if (d < -0.12 || y < 0) return;
      if (Math.abs(d) < 0.12) {
        hit = l;
        M4F(X, LX + l * 15 - 2, HY - 7, 17, 14, "#ffffff55");
        m4Spark(X, LX + l * 15 + 6, HY - 10, 4, "#ffd24a");
      } else m4Arrow(X, LX + l * 15 + 6, y, l, LCOL[l]);
      if (d < 0.12) last = l;
    });
    for (let l = 0; l < 4; l++) m4Arrow(X, LX + l * 15 + 6, HY, l, hit == l ? "#ffffff" : "#ffffff33");
    m4Q(X, hit >= 0 ? [31, 33, 34, 32][hit] : [20, 21, 22, 23][Math.floor(t * 4) % 4], 124, 90, hit == 0 ? 1 : hit == 3 ? 2 : 0);
    return hit >= 0 ? 0 : -1;
  },
  melodia(X, t, c) {
    m4Stage(X, c);
    const f = (x) => 48 + 18 * Math.sin((x + t * 36) / 16) + 6 * Math.sin((x + t * 36) / 6.5);
    M4F(X, 4, 10, 100, 76, "#0b021499");
    for (let x = 6; x < 102; x += 2) {
      M4F(X, x, f(x) - 6, 2, 12, "#3ddc9733");
      M4F(X, x, f(x) - 1, 2, 2, "#ffd24a");
    }
    const my = f(30) + Math.sin(t * 2.3) * 3,
      dy = f(32) - f(28);
    M4F(X, 29, 10, 1, 76, "#ffffff44");
    M4F(X, 26, my - 3, 7, 7, "#12031c");
    M4F(X, 27, my - 2, 5, 5, Math.abs(my - f(30)) < 5 ? "#3ddc97" : "#ff2bd6");
    m4Q(X, [20, 21, 33, 21][Math.floor(t * 2.5) % 4], 136, 90, 0);
    return 0;
  },
  espelho(X, t, c) {
    m4Stage(X, c);
    const seq = [1, 3, 0, 2],
      T = 5,
      tt = t % T,
      show = tt < 2.4,
      host = typeof JG != "undefined" && JG[3] ? { o: JG[3].o } : null;
    let k = -1;
    if (show) {
      k = Math.min(3, Math.floor(tt / 0.6));
      if (host) m4Q(X, k >= 0 && tt % 0.6 < 0.4 ? (seq[k] == 1 ? 3 : 4) : 0, 46, 90, seq[k] == 0 ? 1 : seq[k] == 3 ? 2 : 0, host);
      m4Q(X, 0, 124, 90, 0);
      seq.forEach((l, i) => i <= k && m4Arrow(X, 52 + i * 18, 10, l, "#ffd24a"));
      return -1;
    }
    const j = Math.min(3, Math.floor((tt - 2.4) / 0.55));
    if (host) m4Q(X, 0, 46, 90, 0, host);
    m4Q(X, j >= 0 ? (seq[j] == 1 ? 3 : 4) : 0, 124, 90, seq[j] == 0 ? 1 : seq[j] == 3 ? 2 : 0);
    seq.forEach((l, i) => m4Arrow(X, 52 + i * 18, 10, l, i <= j ? "#3ddc97" : "#ffffff33"));
    return 0;
  },
  cameras(X, t, c) {
    m4Stage(X, c);
    const P = [
        [16, 52, 0],
        [84, 8, 1],
        [152, 52, 3],
        [84, 92, 2],
      ],
      cyc = Math.floor(t / 1.3) % 4,
      ph = t % 1.3,
      cur = [2, 0, 3, 1][cyc],
      turned = ph > 0.45;
    P.forEach(([x, y, l]) => {
      const w = l == cur && ph < 1.05 && Math.sin(t * 30) > 0;
      M4F(X, x - 7, y - 5, 14, 9, "#1b1226");
      M4F(X, x - 2, y - 2, 4, 4, "#7fb8d8");
      M4F(X, x + 4, y - 4, 2, 2, w ? "#ff2d55" : "#550011");
    });
    const l = turned ? cur : -1;
    m4Q(X, l == 1 ? 3 : l >= 0 ? 4 : 0, 84, 82, l == 0 ? 1 : l == 3 ? 2 : l == 1 ? 3 : 0);
    if (ph > 1.05 && ph < 1.15) M4F(X, 0, 0, 168, 96, "#ffffff88");
    return turned && ph < 1.05 ? 0 : -1;
  },
  anel(X, t, c) {
    m4Stage(X, c);
    const T = 1.8,
      tt = t % T,
      l = [1, 3, 0, 2][Math.floor(t / T) % 4],
      r = Math.max(8, 46 - tt * 32),
      shot = tt > 1.2;
    X.strokeStyle = shot ? "#3ddc97" : "#ffd24a";
    X.lineWidth = 2;
    X.beginPath();
    X.arc(84, 60, shot ? 10 : r, 0, 6.283);
    X.stroke();
    m4Arrow(X, 84, 10, l, "#ffd24a");
    m4Q(X, shot ? [30, 34, 32, 31][l] : 0, 84, 90, shot ? (l == 0 ? 1 : l == 3 ? 2 : 0) : 0);
    if (tt > 1.2 && tt < 1.3) M4F(X, 0, 0, 168, 96, "#ffffffaa");
    return shot && tt < 1.5 ? 0 : -1;
  },
  corrida(X, t, c) {
    m4Stage(X, c);
    const T = 2.2,
      tt = t % T,
      ox = 170 - tt * 90,
      d = ox - 40,
      jy = d < 30 && d > -22 ? Math.sin(((30 - d) / 52) * Math.PI) * 26 : 0;
    for (let x = -((t * 90) % 24); x < 168; x += 24) M4F(X, x, 89, 12, 1, "#ffd24a66");
    M4F(X, ox - 6, 79, 12, 9, "#ff2bd6");
    M4F(X, ox - 4, 76, 8, 2, "#c01f5a");
    const sx = 170 - ((tt + 1.1) % T) * 90,
      bob = Math.round(Math.sin(t * 6));
    M4F(X, sx - 1, 46 + bob, 3, 9, "#ffd24a");
    M4F(X, sx - 4, 49 + bob, 9, 3, "#ffd24a");
    const fr = jy > 0 ? (jy > 18 ? 42 : d > 0 ? 41 : 43) : 10 + (Math.floor(t * 14) % 8);
    m4Q(X, fr, 40, 90 - jy, 2);
    return jy > 0 && d > 10 ? 0 : -1;
  },
  holofote(X, t, c) {
    m4Stage(X, c);
    M4F(X, 0, 0, 168, 96, "#0a021488");
    const lx = 84 + Math.sin(t * 0.9) * 50,
      qx = 84 + Math.sin((t - 0.35) * 0.9) * 50;
    X.fillStyle = "#fff6d055";
    X.beginPath();
    X.ellipse(lx, 86, 26, 8, 0, 0, 6.283);
    X.fill();
    X.fillStyle = "#fff6d022";
    X.beginPath();
    X.moveTo(lx - 4, 0);
    X.lineTo(lx + 4, 0);
    X.lineTo(lx + 26, 86);
    X.lineTo(lx - 26, 86);
    X.fill();
    const fl = t % 2.6 > 2.2,
      mv = Math.cos((t - 0.35) * 0.9);
    m4Q(X, fl ? 33 : 10 + (Math.floor(t * 10) % 8), qx, 90, fl ? 0 : mv > 0 ? 2 : 1);
    if (t % 2.6 > 2.2 && t % 2.6 < 2.3) M4F(X, 0, 0, 168, 96, "#ffffffaa");
    return fl ? 1 : 0;
  },
  fio(X, t, c) {
    m4Stage(X, c);
    M4F(X, 0, 80, 168, 2, "#ffd24a");
    for (let i = 0; i < 4; i++) {
      const y = 20 + i * 13,
        x = ((t * 120 + i * 50) % 220) - 30;
      M4F(X, x, y, 18, 1, "#ffffff44");
    }
    const a = Math.sin(t * 1.7) * 0.22;
    X.save();
    X.translate(84, 80);
    X.rotate(a);
    m4Q(X, 10 + (Math.floor(t * 8) % 8), 0, 0, 2);
    X.restore();
    M4F(X, 54, 88, 60, 5, "#12031c");
    M4F(X, 83, 88, 2, 5, "#3ddc97");
    M4F(X, 84 + a * 120 - 2, 87, 4, 7, Math.abs(a) > 0.15 ? "#ff2d55" : "#ffd24a");
    return Math.abs(a) > 0.08 ? 0 : -1;
  },
  coleta(X, t, c) {
    m4Stage(X, c);
    M4F(X, 6, 12, 104, 68, "#e8dcc8");
    M4F(X, 6, 12, 104, 2, "#ffffff");
    const T = 4,
      tt = t % T,
      cut = tt < 2;
    if (cut) {
      for (let x = 10; x < 106; x += 2) M4F(X, x, 46 + Math.sin(x / 12) * 14, 1, 1, "#7a5a3a");
      const u = tt / 2,
        x = 10 + u * 96,
        y = 46 + Math.sin(x / 12) * 14;
      for (let k = 10; k < x; k++) M4F(X, k, 46 + Math.sin(k / 12) * 14, 1, 1, "#3ddc97");
      M4F(X, x - 3, y - 3, 7, 7, "#9aa0b8");
      M4F(X, x - 1, y - 1, 3, 3, "#12031c");
      m4Q(X, 4, 140, 90, 1);
      return 1;
    }
    const u = (tt - 2) / 2,
      x = 10 + u * 96;
    M4F(X, 10, 46, 96, 1, "#7a5a3a");
    let on = -1;
    [0.14, 0.32, 0.5, 0.68, 0.86].forEach((p) => {
      const px = 10 + p * 96,
        done = u > p;
      M4F(X, px - 2, 44, 5, 5, done ? "#3ddc97" : "#ff2bd6");
      if (Math.abs(u - p) < 0.04) on = 2;
    });
    M4F(X, x - 1, 30, 2, 16, "#c8c8d8");
    M4F(X, x - 1, 30, 2, 2, "#ffffff");
    m4Q(X, on >= 0 ? 3 : 4, 140, 90, 1);
    return on;
  },
  pincel(X, t, c) {
    m4Stage(X, c);
    // a mesma boneca do minigame, já com base e sombra, encolhida para o quadro
    const D = (mg4Demo.fm = mg4Demo.fm || (typeof a7Fm == "function" && a7Fm((S && Q[S.me] && Q[S.me].o) || {})));
    if (D) {
      const f = (mg4Demo.cv = mg4Demo.cv || Object.assign(document.createElement("canvas"), { width: 96, height: 96 }));
      D.base = D.sk;
      D.ec = "#b05ad0";
      D.lc = "#d02a6a";
      D.bl = [0.6, 0.6];
      a7FacePaint(f.getContext("2d"), 96, 96, D, t);
      X.drawImage(f, 8, 0);
    }
    const tx = 44,
      ty = 52,
      a = t * 2.4,
      bx = 56 + Math.cos(a) * 22,
      by = 48 + Math.sin(a) * 24,
      inn = Math.hypot(bx - tx, by - ty) < 8;
    // alvo em cantoneiras de pixel
    [[-9, -9], [5, -9], [-9, 8], [5, 8]].forEach(([u, v]) => M4F(X, tx + u, ty + v, 5, 2, "#3ddc97"));
    [[-9, -9], [8, -9], [-9, 5], [8, 5]].forEach(([u, v]) => M4F(X, tx + u, ty + v, 2, 5, "#3ddc97"));
    M4F(X, bx - 1, by - 12, 3, 10, "#ffd24a");
    M4F(X, bx - 2, by - 3, 5, 5, "#ff2bd6");
    if (inn) m4Spark(X, tx, ty, 6, "#ffffff");
    m4Q(X, inn ? 33 : 21, 138, 90, 0);
    return inn ? 0 : -1;
  },
  arara(X, t, c) {
    // 4.4: arara parada com 4 peças; a seleção passa por elas e a queen confirma uma
    m4Stage(X, c);
    M4F(X, 0, 12, 168, 2, "#9aa0b8");
    const cols = ["#ff2bd6", "#3ddc97", "#ffd24a", "#4a8cff"],
      cyc = t % 4,
      sel = Math.min(3, Math.floor(cyc / 0.8)),
      ok = cyc > 3.2;
    for (let i = 0; i < 4; i++) {
      const x = 30 + i * 36;
      M4F(X, x + 4, 14, 1, 4, "#9aa0b8");
      if (i == sel) M4F(X, x - 5, 16, 19, 20, ok ? "#ffffff" : "#ffd24a");
      M4F(X, x - 3, 18, 15, 16, cols[i]);
      M4F(X, x - 3, 18, 15, 2, "#ffffff55");
    }
    m4Q(X, ok ? 33 : 10, 84, 90, 0);
    return ok ? 1 : 0;
  },
  emocao(X, t, c) {
    m4Stage(X, c);
    const o = m4Other(),
      T = 3.2,
      tt = t % T,
      e = Math.floor(t / T) % 4;
    if (o != null) m4Q(X, 0, 112, 84, 1, o);
    if (tt < 1.2) {
      M4F(X, 90, 6, 60, 16, "#ffffff");
      M4F(X, 108, 22, 6, 4, "#ffffff");
      for (let i = 0; i < 4; i++) M4F(X, 96 + i * 12, 13, 8, 2, "#12031c");
      m4Q(X, 0, 60, 84, 2);
      return -1;
    }
    const cols = ["#ff2d55", "#ffd24a", "#4a8cff", "#9b6fff"];
    for (let i = 0; i < 4; i++) {
      const x = 6 + i * 40,
        on = i == e && tt > 1.7;
      M4F(X, x, 86, 34, 9, on ? "#ffffff" : cols[i]);
      M4F(X, x + 2, 88, 30, 5, "#14062a");
      M4F(X, x + 15, 89, 4, 3, cols[i]);
    }
    m4Q(X, tt > 1.7 ? [4, 3, 21, 33][e] : 0, 60, 84, 2);
    return tt > 1.7 ? 0 : -1;
  },
  cena(X, t, c) {
    m4Stage(X, c);
    const T = 4.2,
      tt = t % T,
      mk = [118, 84];
    if (tt < 1.6) {
      const b = Math.sin(t * 8) > 0;
      M4F(X, mk[0] - 6, mk[1] - 1, 13, 3, b ? "#ffd24a" : "#ff2bd6");
      M4F(X, mk[0] - 1, mk[1] - 6, 3, 13, b ? "#ffd24a" : "#ff2bd6");
      m4Q(X, 10 + (Math.floor(t * 10) % 8), 30 + (tt / 1.6) * 88, 88, 2);
      return 0;
    }
    const o = m4Other();
    if (o != null) m4Q(X, 0, 56, 88, 2, o);
    if (tt < 2.6) {
      M4F(X, 30, 4, 56, 14, "#ffffff");
      for (let i = 0; i < 4; i++) M4F(X, 35 + i * 12, 10, 8, 2, "#12031c");
      m4Q(X, 0, 118, 88, 1);
      return -1;
    }
    const cols = ["#4a8cff", "#ff2d55", "#ffd24a", "#9b6fff"],
      e = Math.floor(t / T) % 4;
    for (let i = 0; i < 4; i++) {
      M4F(X, 6 + i * 40, 2, 34, 9, i == e ? "#ffffff" : cols[i]);
      M4F(X, 8 + i * 40, 4, 30, 5, "#14062a");
    }
    m4Q(X, [21, 4, 3, 4][e], 118, 88, 1);
    return 1;
  },
  piada(X, t, c) {
    m4Stage(X, c);
    const T = 3.4,
      tt = t % T;
    if (tt < 1.2) {
      ["#2fd4c4", "#ffd24a", "#ff2d55"].forEach((col, i) => {
        const on = tt > 0.8 && i == 2;
        M4F(X, 8 + i * 34, 30 - (on ? 4 : 0), 30, 38, on ? "#ffffff" : col);
        M4F(X, 10 + i * 34, 32 - (on ? 4 : 0), 26, 34, "#14062a");
        M4F(X, 19 + i * 34, 44 - (on ? 4 : 0), 8, 8, col);
      });
      m4Q(X, 4, 138, 90, 0);
      return tt > 0.8 ? 0 : -1;
    }
    const zc = 0.62,
      zw = 0.12,
      m = Math.abs(((tt - 1.2) * 1.2) % 2 - 1),
      fire = tt > 2.6;
    M4F(X, 8, 40, 106, 14, "#12031c");
    M4F(X, 10, 42, 102, 10, "#2a0845");
    M4F(X, 10 + (zc - zw) * 102, 42, zw * 2 * 102, 10, "#3ddc97");
    const mm = fire ? zc : m;
    M4F(X, 10 + mm * 102 - 1, 36, 3, 22, "#ffffff");
    if (fire) for (let i = 0; i < 6; i++) m4Spark(X, 20 + i * 18, 20 + (i % 2) * 8, 2, "#ffd24a");
    m4Q(X, fire ? 33 : 4, 138, 90, 0);
    return fire ? 1 : -1;
  },
  sofa(X, t, c) {
    m4Stage(X, c);
    M4F(X, 40, 62, 88, 4, "#c01f5a");
    M4F(X, 40, 66, 88, 14, "#a01a48");
    const host = typeof PRODQ != "undefined" ? { o: PRODQ.o } : null;
    if (host) m4Q(X, 5, 66, 86, 0, host);
    m4Q(X, 5, 104, 86, 0);
    const T = 3,
      tt = t % T,
      mood = Math.floor(t / T) % 4,
      mc = ["#9b6fff", "#ff7ab8", "#ffd24a", "#3ddc97"][mood];
    M4F(X, 60, 4, 12, 12, mc);
    M4F(X, 62, 8, 2, 2, "#12031c");
    M4F(X, 68, 8, 2, 2, "#12031c");
    M4F(X, 63, 12, 6, 1, "#12031c");
    if (tt > 1) {
      const cols = ["#ff2bd6", "#2fd4c4", "#ffd24a", "#9b6fff"];
      for (let i = 0; i < 4; i++) {
        const on = i == mood && tt > 1.8;
        M4F(X, 6 + i * 40, 86, 34, 9, on ? "#ffffff" : cols[i]);
        M4F(X, 8 + i * 40, 88, 30, 5, "#14062a");
      }
    }
    return tt > 1.8 ? 0 : -1;
  },
  plateia(X, t, c) {
    m4Stage(X, c);
    const T = 3.6,
      tt = t % T,
      s = Math.floor(t / T) % 3,
      sx = [28, 84, 140],
      act = tt > 2;
    for (let k = 0; k < 3; k++)
      for (let i = 0; i < 4; i++) {
        const j = k == s && act ? Math.abs(Math.sin(t * 14 + i)) * 3 : 0;
        M4F(X, sx[k] - 18 + i * 10, 14 - j, 7, 7, ["#ff7ab8", "#e9b48a", "#8a5a3a", "#ffd24a"][(i + k) % 4]);
        M4F(X, sx[k] - 19 + i * 10, 21 - j, 9, 5, "#3a2a52");
      }
    if (!act) {
      M4F(X, sx[s] - 6, 0, 12, 10, "#ffffff");
      M4F(X, sx[s] - 4, 2, 8, 6, ["#b04aff", "#ff7ab8", "#ffd24a"][s]);
    }
    const from = sx[(s + 2) % 3],
      qx = tt < 1.4 ? from + (sx[s] - from) * (tt / 1.4) : sx[s];
    m4Q(X, act ? [4, 3, 34][s] : tt < 1.4 ? 10 + (Math.floor(t * 10) % 8) : 0, qx, 92, act ? 0 : sx[s] > from ? 2 : 1);
    return act ? 1 + s : 0;
  },
  // 4.1: medidor vertical que desce sozinho; a zona verde passeia; os toques mantêm o choro dentro dela
  choro(X, t, c) {
    m4Stage(X, c);
    const T = 6,
      tt = t % T,
      z = 0.5 + 0.22 * Math.sin(tt * 1.1),
      // a "jogadora" da demonstração: toca quando o choro cai abaixo da zona (e passa do ponto uma vez, no fim)
      tap = Math.floor(tt * 5) % 2 == 0 && (tt > 4.6 && tt < 5.2 ? 1 : Math.sin(tt * 9) > -0.2),
      v = Math.max(0.05, Math.min(1, tt > 4.6 && tt < 5.4 ? 0.7 + (tt - 4.6) * 0.5 : z + 0.05 * Math.sin(tt * 9))),
      over = v >= 0.92,
      x0 = 104,
      y0 = 10,
      H = 76;
    M4F(X, x0 - 2, y0 - 2, 14, H + 4, "#000");
    M4F(X, x0, y0, 10, H, "#2a0845");
    M4F(X, x0, y0, 10, Math.round(H * 0.08), "#ff2d55");
    const zy = y0 + Math.round(H * (1 - z - 0.12));
    M4F(X, x0, zy, 10, Math.round(H * 0.24), "#3ddc97");
    const vy = y0 + Math.round(H * (1 - v));
    M4F(X, x0 - 4, vy - 1, 18, 3, over ? "#ff2d55" : "#ffffff");
    M4F(X, x0 - 6, vy - 2, 2, 5, over ? "#ff2d55" : "#ffffff");
    const n = over ? 9 : Math.abs(v - z) < 0.12 ? 5 : 1;
    for (let i = 0; i < n; i++) {
      const y = 38 + ((t * 40 + i * 11) % 44);
      M4F(X, 58 + (i % 2 ? 7 : -7) + (over ? (i % 3) - 1 : 0) * 4, y, 1, 2, "#8ad4ff");
    }
    if (over) for (let i = 0; i < 4; i++) m4Spark(X, 46 + i * 9, 26 + (i % 2) * 6, 2, "#ff7a6b");
    m4Q(X, over ? 33 : Math.floor(t * 8) % 2 ? 20 : 21, 58, 90, 0);
    return tap ? 0 : -1;
  },
  // 4.1: o ateliê novo: escolher na bancada → cortar na linha → costurar nos pontos
  costura(X, t, c) {
    m4Stage(X, c);
    const T = 7.5,
      tt = t % T,
      cols = ["#e0103a", "#ffd24a", "#2fd4c4"];
    let hl = -1;
    if (tt < 3) {
      // bancada: três rolos de tecido; a seleção passa por eles e confirma no do meio
      const sel = tt < 0.9 ? 0 : tt < 1.8 ? 1 : 1;
      cols.forEach((col, i) => {
        const x = 8 + i * 30,
          on = i == sel;
        M4F(X, x - 2, 20 - 2, 26, 46, on ? "#ffd24a" : "#000");
        M4F(X, x, 20, 22, 42, "#1d0838");
        M4F(X, x + 4, 26, 14, 30, col);
        M4F(X, x + 4, 26, 14, 3, "#ffffff66");
        M4F(X, x + 4, 52, 14, 4, "#00000044");
      });
      if (tt > 2.2) M4F(X, 38, 64, 22, 3, "#3ddc97");
      hl = tt < 2.2 ? (Math.floor(tt * 2.2) % 2 ? 0 : -1) : 1;
      m4Q(X, tt > 2.2 ? 33 : 4, 136, 90, 0);
      return hl;
    }
    M4F(X, 6, 16, 104, 62, "#ffd24a");
    for (let x = 6; x < 110; x += 8) M4F(X, x, 16, 4, 62, "#f0c23a");
    if (tt < 5.4) {
      const u = (tt - 3) / 2.4,
        cx = 10 + u * 96,
        f = (x) => 47 + Math.sin(x / 11) * 16;
      for (let x = 10; x < 106; x += 3) M4F(X, x, f(x), 2, 1, "#5a3a1a");
      for (let x = 10; x < cx; x++) M4F(X, x, f(x), 1, 2, "#3ddc97");
      M4F(X, cx - 3, f(cx) - 3, 7, 7, "#c0c0d0");
      M4F(X, cx - 1, f(cx) - 1, 3, 3, "#12031c");
      hl = 2;
    } else {
      const u = (tt - 5.4) / 2,
        nx = 10 + u * 96;
      M4F(X, 10, 47, 96, 1, "#5a3a1a");
      [0.15, 0.38, 0.62, 0.85].forEach((p) => {
        const px = 10 + p * 96;
        M4F(X, px - 2, 45, 5, 5, u > p ? "#3ddc97" : "#ff2bd6");
        if (Math.abs(u - p) < 0.04) hl = 1;
      });
      M4F(X, nx - 1, 30, 2, 16, "#e8e8f0");
      M4F(X, nx - 2, 28, 4, 3, "#e0103a");
    }
    m4Q(X, hl == 1 ? 3 : 4, 140, 90, 1);
    return hl;
  },
};
function mg4Demo(X, k, t, c) {
  const f = M4DEMO[k];
  if (!f) {
    m4Stage(X, c);
    m4Q(X, [31, 33, 34, 32][Math.floor(t * 2) % 4], 84, 90, 0);
    return -1;
  }
  X.save();
  const r = f(X, t, c);
  X.restore();
  return r;
}

// ---------- 4. ganchos: o cartão antes de cada jogo do palco ----------
// gamefx.js chama gfxTutStart no 1º quadro livre do jogo e espera g._ok; aqui o "Como jogar" antigo
// (só na 1ª vez, desenhado no canvas) vira o cartão de introdução de sempre.
gfxTutStart = function (g) {
  const k = GFX.k,
    o = GFX.o || {},
    sp = mg4Spec(k, o);
  g._t0 = g.tt;
  GFX.cat = null;
  if (!sp) return (g._ok = 1);
  g._cat = GFX.cat = GCAT[sp.cat];
  g._go = sp.go;
  g._sp = sp;
  g._rk = sp.vkey + (o.lip ? ":lip" : "");
  // 8.0: o cartão completo (regras, demonstração e teclas) aparece sempre, não só na 1ª vez
  const full = true;
  g._tut = sp;
  g._ok = 0;
  g._tw = 0;
  let title = MG4.title || sp.n;
  if (title == "@mini")
    try {
      title = ce().mi.n || sp.n;
    } catch (e) {
      title = sp.n;
    }
  const c = MG4.ctx || "";
  MG4.ctx = MG4.title = "";
  mg4Show(sp, {
    full,
    ctx: c,
    title,
    sub: o.title && mg4Norm(o.title) != mg4Norm(title) && mg4Norm(o.title) != mg4Norm(sp.n) ? o.title : null,
    watch: () => WD && WD.g === g && !g._ok,
    onGo: () => gfxTutGo(g),
  });
};
gfxTutGo = function (g) {
  if (g._ok) return;
  g._ok = 1;
  g.tt = g._t0 = -2;
  if (g._sp) mg4Mark(g._sp.vkey);
  if (MG4.on && !MG4.on.ok) mg4Go();
  typeof snd == "function" && snd("tick");
};
// com o cartão no DOM, o canvas só escurece o palco por trás
gfxTutDraw = function (X, g, v) {
  X.save();
  X.globalAlpha = Math.min(0.55, (g._tw || 0) * 2.5);
  X.fillStyle = "#07010d";
  X.fillRect(0, v.t, v.cw, v.b - v.t);
  X.restore();
};

// de onde o jogo foi chamado (linha de contexto do cartão)
{
  const mg0 = miniGo,
    mr0 = mround;
  miniGo = function () {
    try {
      const e = ce();
      MG4.ctx = e.f ? "GRANDE FINAL" : "MINI CHALLENGE" + (S.ep != null ? " · EPISÓDIO " + (S.ep + 1) : "");
      MG4.title = "@mini"; // o nome da mini é lido na hora do cartão (o plano da temporada pode trocá-la)
    } catch (e) {}
    return mg0.apply(this, arguments);
  };
  mround = function () {
    try {
      const e = ce();
      MG4.ctx = e.f ? "GRANDE FINAL" : "MAXI CHALLENGE · " + e.t;
      MG4.title = "";
    } catch (e) {}
    return mr0.apply(this, arguments);
  };
  const lg0 = lipGame;
  lipGame = function (opp, title, hdr) {
    try {
      MG4.ctx = String(hdr || "Lip Sync").replace(/<[^>]+>/g, "").toUpperCase() + (Q[opp] ? " · CONTRA " + Q[opp].n.toUpperCase() : "");
      MG4.title = "";
    } catch (e) {}
    return lg0.apply(this, arguments);
  };
}

// ---------- 5. Sala de Jogos e duelos (jogos de clique) ----------
// Antes: só o nome e "3, 2, 1"; as regras ficavam escritas durante o jogo. Agora: cartão → jogo
// (sem instrução fixa) → resultado com nota, estrelas e recorde.
const MG4STRIP = [
  [/^Clique de 1 a 9 em ordem! /, ""],
  [/^Ache o diferente! /, ""],
  [/^Clique na COR da letra, não no que está escrito! /, ""],
  [/^Acerte o batom em movimento! /, ""],
  [/^Espere ficar VERDE e clique!$/, "…"],
  [/^Encontre os pares! /, ""],
  [/^Conte os itens que aparecerem!$/, "👀"],
  [/ · pare na zona dourada \(Espaço ou botão\)$/, ""],
  [/ · use as $/, ""],
  [/^setas do teclado$/, ""],
  [/^ \(ou toque\)$/, ""],
  [/ · Enter para enviar$/, ""],
  [/ · segure o botão por exatamente $/, " · alvo: "],
  [/^ e solte$/, ""],
];
function mg4Strip(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const L = [];
  while (w.nextNode()) L.push(w.currentNode);
  L.forEach((n) => {
    let s = n.nodeValue;
    MG4STRIP.forEach(([re, r]) => (s = s.replace(re, r)));
    if (s !== n.nodeValue) {
      n.nodeValue = s;
      if (!s && n.parentNode && n.parentNode.tagName == "B" && !n.parentNode.id) n.parentNode.remove();
    }
  });
}
{
  const mgA = mg;
  mg = function (g, cb) {
    const sp = MG4A[g];
    if (!sp || typeof A == "undefined" || !A) return mgA.apply(this, arguments);
    gm("full");
    A.innerHTML = "";
    const seen = mg4Seen(),
      ctx = MG4.ctx || "SALA DE JOGOS";
    MG4.ctx = "";
    const k = "arc:" + g;
    mg4Show(sp, {
      full: true,
      arcade: 1,
      ctx,
      onGo: () => {
        mg4Mark(k);
        mgA(g, (p) => mg4ArcEnd(g, sp, p, cb));
        try {
          const B = document.getElementById("mg");
          if (B) {
            B.classList.add("mg4play");
            B.dataset.go = sp.go || "VALENDO!";
            mg4Strip(B);
            const mo = new MutationObserver(() => {
              if (!document.body.contains(B)) return mo.disconnect();
              mo.disconnect();
              mg4Strip(B);
              mo.observe(B, { childList: true, subtree: true, characterData: true });
            });
            mo.observe(B, { childList: true, subtree: true, characterData: true });
          }
        } catch (e) {}
      },
    });
  };
  const arc0 = arc,
    du0 = duel;
  arc = function (g) {
    MG4.ctx = "SALA DE JOGOS · TREINO";
    return arc0.apply(this, arguments);
  };
  duel = function (i) {
    try {
      MG4.ctx = "DUELO" + (Q[i] ? " · CONTRA " + Q[i].n.toUpperCase() : "");
    } catch (e) {}
    return du0.apply(this, arguments);
  };
}
function mg4Best(key, p) {
  let b = {};
  try {
    b = JSON.parse(localStorage.getItem("dsb_mg4b") || "{}");
  } catch (e) {}
  const prev = b[key];
  if (prev == null || p > prev) {
    b[key] = p;
    try {
      localStorage.setItem("dsb_mg4b", JSON.stringify(b));
    } catch (e) {}
  }
  return prev == null ? null : prev;
}
function mg4ArcEnd(g, sp, p, cb) {
  const prev = mg4Best("arc:" + g, p),
    st = Math.max(1, Math.min(5, Math.round(p / 20))),
    rec = prev != null && p > prev,
    cat = (typeof GCAT != "undefined" && GCAT[sp.cat]) || ["", "#ff2bd6"];
  let done = 0;
  const fin = () => {
    if (done) return;
    done = 1;
    clearTimeout(tm);
    cb(p);
  };
  A.innerHTML = `<div class="mg4r ${p >= 75 ? "hi" : p >= 55 ? "mid" : "lo"}" style="--cc:${cat[1]}"><div class=mg4r-ic>${sp.ic}</div><b class=mg4r-nm>${mg4Esc(sp.n)}</b>
<div class=mg4r-rate>${mg4Esc(RATE(p))}</div><div class=mg4r-n>NOTA <b>${p}</b></div>
<div class=mg4r-st>${[0, 1, 2, 3, 4].map((i) => `<span class="${i < st ? "on" : ""}" style="animation-delay:${0.35 + i * 0.12}s">★</span>`).join("")}</div>
${rec ? `<div class=mg4r-rec>🏆 NOVO RECORDE!</div>` : prev != null ? `<div class=mg4r-pb>recorde: ${prev}</div>` : ""}
<button type=button class="btn mg4r-go">Continuar ▸</button><i class=mg4r-bar></i></div>`;
  typeof sfx == "function" && sfx(p >= 90 ? "fan" : p >= 75 ? "cheer" : p >= 55 ? "win" : "gasp");
  if (p >= 75) {
    const box = A.querySelector(".mg4r");
    if (box) box.insertAdjacentHTML("beforeend", `<div class=mg4r-cf aria-hidden=true>${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff"][i % 4]};animation-delay:${(i % 6) * 0.12}s"></i>`).join("")}</div>`);
  }
  const b = A.querySelector(".mg4r-go");
  if (b) b.onclick = fin;
  const tm = setTimeout(fin, 6500);
}

// ---------- 6. game feel nos jogos do palco ----------
// Cada feedback novo (PERFEITO!, ERROU!…) ganha efeito: anel + faíscas nos acertos, tremor leve e
// faísca vermelha nos erros. Desenhado por cima do jogo, em pixels inteiros, sem texto.
function mg4FbKind(t, c) {
  const s = String(t || "");
  if (/PERFEITO|CAPA|LENDÁRIO|ICÔNICA|IMPECÁVEL|OURO|ATRIZ|PRÊMIO|CORTE PERFEITO|CHORO DE NOVELA|AFINAD/i.test(s)) return 3;
  if (c == "#ff2d55" || /ERR|TROPE|SUSTO|COSTAS|TORTO|PERDEU|TRAVOU|ESCURO|Eca|SEM POSE|Climão|Grilos|Silêncio/i.test(s)) return 0;
  if (c == "#ff9f43" || /QUASE|OK$|Calma|Repetitiva|Riso amarelo|Corta…/i.test(s)) return 1;
  return 2;
}
function mg4Juice(g) {
  if (typeof CFG != "undefined" && CFG.fx === false) return;
  const kind = mg4FbKind(g.fb, g.fbc),
    me = WD && WD.ents.find((x) => x.id === S.me);
  let sx = null,
    sy = null;
  if (me && G.scz) {
    sx = (me.x * G.scz - (G.ox || 0)) / G.dpr;
    sy = ((me.y - (me.jy || 0) - 34) * G.scz - (G.oy || 0)) / G.dpr;
  }
  if (sx == null) return;
  if (kind >= 2) {
    MG4.fx.push({ k: "ring", x: sx, y: sy, a: 0, d: 0.45, c: kind == 3 ? "#ffd24a" : "#3ddc97" });
    const n = kind == 3 ? 12 : 6;
    for (let i = 0; i < n; i++) {
      const an = (i / n) * 6.283 + Math.random() * 0.4,
        sp = 90 + Math.random() * 120;
      MG4.fx.push({ k: "sp", x: sx, y: sy, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 40, a: 0, d: 0.5 + Math.random() * 0.3, c: kind == 3 ? (i % 2 ? "#ffd24a" : "#ffffff") : "#3ddc97" });
    }
    if (kind == 3) typeof fxFlash == "function" && fxFlash("#ffd24a", 0.12);
    // combos: a cada 5 acertos seguidos, um "pulso" na borda
    g._m4c = (g._m4c || 0) + 1;
    if (g._m4c % 5 == 0) MG4.fx.push({ k: "edge", a: 0, d: 0.5, c: (GFX.cat && GFX.cat[1]) || "#ff2bd6" });
  } else if (kind == 0) {
    g._m4c = 0;
    typeof fxShake == "function" && fxShake(1.6, 0.2);
    for (let i = 0; i < 4; i++) MG4.fx.push({ k: "x", x: sx + (Math.random() - 0.5) * 30, y: sy + (Math.random() - 0.5) * 20, a: 0, d: 0.35, c: "#ff2d55" });
  }
}
function mg4FxDraw(dt) {
  if (!MG4.fx.length) return;
  const X = G.X;
  X.save();
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  const v = typeof gVis == "function" ? gVis() : { cw: 0, t: 0, b: 0 };
  MG4.fx = MG4.fx.filter((f) => {
    f.a += dt;
    if (f.a > f.d) return false;
    const k = 1 - f.a / f.d,
      px = 3;
    X.globalAlpha = Math.max(0, k);
    X.fillStyle = f.c;
    if (f.k == "ring") {
      const r = 10 + (f.a / f.d) * 46;
      for (let i = 0; i < 24; i++) {
        const an = (i / 24) * 6.283;
        X.fillRect(Math.round(f.x + Math.cos(an) * r) - 1, Math.round(f.y + Math.sin(an) * r * 0.8) - 1, px, px);
      }
    } else if (f.k == "sp") {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vy += 260 * dt;
      const s = k > 0.5 ? 2 : 1;
      X.fillRect(Math.round(f.x) - s * px, Math.round(f.y), (s * 2 + 1) * px, px);
      X.fillRect(Math.round(f.x), Math.round(f.y) - s * px, px, (s * 2 + 1) * px);
    } else if (f.k == "x") {
      const x = Math.round(f.x),
        y = Math.round(f.y - f.a * 30);
      for (let i = -2; i <= 2; i++) {
        X.fillRect(x + i * px, y + i * px, px, px);
        X.fillRect(x + i * px, y - i * px, px, px);
      }
    } else if (f.k == "edge") {
      X.globalAlpha = k * 0.7;
      X.fillRect(0, v.t, v.cw, 4);
      X.fillRect(0, v.b - 4, v.cw, 4);
      X.fillRect(0, v.t, 4, v.b - v.t);
      X.fillRect(v.cw - 4, v.t, 4, v.b - v.t);
    }
    return true;
  });
  X.restore();
}
{
  const go4 = gOver;
  gOver = function (X, g) {
    try {
      if (g.fb && g.fbt > 0 && g.endT == null && g.tt >= 0 && (g.fb !== g._m4fb || g.fbt > (g._m4ft || 0) + 0.01)) mg4Juice(g);
      g._m4fb = g.fb;
      g._m4ft = g.fbt;
    } catch (e) {}
    return go4.apply(this, arguments);
  };
  const gd4 = gdraw;
  gdraw = function (dt) {
    gd4(dt);
    try {
      if (WD && WD.cfg && WD.cfg.kind == "game") mg4FxDraw(dt);
      else MG4.fx = [];
    } catch (e) {
      console.error(e);
    }
  };
  // fim do jogo: guarda o recorde pessoal (por jogo/variante) para o cartão de resultado
  const fin4 = gFin;
  gFin = function (g, perf, cb) {
    const first = g.endT == null;
    const r = fin4.apply(this, arguments);
    try {
      if (first && g.endT != null && g._rk && !g._m4rec) {
        const prev = mg4Best(g._rk, g.perf);
        g._m4rec = { prev, rec: prev != null && g.perf > prev };
      }
    } catch (e) {}
    return r;
  };
  // um cenário novo fecha o cartão de introdução que tenha sobrado
  const w4 = world;
  world = function (cfg) {
    if (MG4.el && !(MG4.on && MG4.on.op.arcade)) mg4Hide();
    return w4.apply(this, arguments);
  };
}

// ---------- 7. plano de jogos da temporada: sem repetir jogo ----------
// O plano antigo (story.js, syGPlan) aceitava até 2 do mesmo jogo e não contava a final: em 12
// temporadas simuladas, 26 a 33 repetições. Aqui:
//   • cada episódio tem 2 vagas (mini e maxi) e a final tem 2: as 16 vagas recebem jogos diferentes;
//   • a maxi do episódio é a identidade dele: só troca se não houver outro jeito (custo alto),
//     e de preferência por um jogo da mesma família (moda, fala, ator, foto, movimento, voz);
//   • a mini troca com facilidade, levando junto o nome e a descrição (mi);
//   • a final troca a entrevista por "Recado ao Brasil" ou o número final por um número ao vivo
//     só se esses jogos já apareceram nos episódios;
//   • pickEps (temas.js por baixo) sorteia vários conjuntos de episódios do mesmo tema e fica com o
//     que pede menos trocas, sem perder episódios do tema.
const MG4MI = {
  pose: [["pose", { n: 5 }], { n: "Ensaio Relâmpago", d: "Façam a pose pedida no instante do clique.", o: ["pas", "atu", "hum"] }],
  piada: [["piada", { v: "pergunta", n: 2, title: "Piada pronta!" }], { n: "Piada Pronta", d: "Escolham a piada e soltem no tempo certo.", o: ["hum", "atu", "lip"] }],
  novela: [["novela", { mash: 1 }], { n: "Choro de Novela", d: "Chorem de verdade em dez segundos.", o: ["atu", "lip", "hum"] }],
  atelie: [["atelie", { v: "ball", t: 20 }], { n: "Costura Relâmpago", d: "Escolham molde, material e cor e costurem uma peça contra o relógio.", o: ["cos", "pas", "hum"] }],
  cena: [["cena", { n: 3 }], { n: "Cena Relâmpago", d: "Cheguem na marcação e entreguem a emoção certa.", o: ["atu", "hum", "lip"] }],
};
// variantes genéricas de cada jogo para vagas de maxi (sem título de outro episódio)
const MG4MX = {
  atelie: [["atelie", { v: "ball", t: 30 }], ["atelie", { v: "lixo", t: 30 }]],
  danca: [["danca", { n: 26 }]],
  cena: [["cena", { n: 5 }]],
  stand: [["stand", { v: "roast", n: 4, title: "Roast ao vivo!" }], ["stand", { v: "reading", n: 4, title: "Leia as colegas!" }]],
  make: [["make", {}]],
  canto: [["canto", { t: 26, title: "Cante afinada!" }]],
  memo: [["memo", { n: 5 }]],
  talk: [["talk", { v: "snatch", n: 5 }]],
  piada: [["piada", { v: "snatch", n: 3 }], ["piada", { v: "roast", n: 3 }]],
  novela: [["novela", { n: 7 }]],
  luz: [["luz", { t: 28 }]],
  look: [["look", {}]],
  fio: [["fio", {}]],
  salto: [["salto", { t: 22 }]],
  papa: [["papa", { n: 12 }]],
  impro: [["impro", {}]],
  pose: [["pose", { n: 7 }]],
};
// a final: entrevista e número final (EP[7]); alternativas só se o jogo já saiu nos episódios
const MG4FIN = {
  mk: [[["piada", { v: "carta", n: 3, title: "Recado ao Brasil!" }], 3]],
  xk: [
    [["canto", { t: 28, title: "Número final: ao vivo!" }], 5],
    [["memo", { n: 6, title: "Coreografia final!" }], 6],
  ],
};
const MG4NOPROVA = new Set(["tips"]); // a plateia de dublagem é do lip sync (é o mesmo jogo do stand-up)
const mg4Fam = (k) => (typeof SYFAM != "undefined" && SYFAM[k]) || k;
function mg4Minis() {
  // catálogo de minis: os dos episódios (sem título de outro tema) + os de MG4MI
  const out = {};
  const add = (k, mi) => {
    const t = k[0];
    if (!GAMES[t] || MG4NOPROVA.has(t) || t == "danca") return;
    (out[t] = out[t] || []).push({ k, mi });
  };
  (typeof SYCAT != "undefined" ? SYCAT.m : []).forEach((c) => {
    if (!(c.k[1] && c.k[1].title) || c.k[0] == "stand" || c.k[0] == "canto") add(c.k, c.mi);
  });
  for (const t in MG4MI) add(MG4MI[t][0], MG4MI[t][1]);
  for (const t in out) if (!out[t].length) delete out[t];
  return out;
}
// resolve o plano de um conjunto de episódios. lim = nós de busca. Devolve {plan, cost, rep}
function mg4Solve(epi, lim) {
  const M = mg4Minis(),
    slots = [];
  const eps = epi.map((i) => EPOOL[i]).filter(Boolean);
  const jit = () => Math.random() * 0.01;
  eps.forEach((e, ep) => {
    const x0 = xkOf(e),
      m0 = mkOf(e),
      xo = [{ k: x0, c: 0 }];
    for (const t in MG4MX)
      if (t != x0[0] && GAMES[t] && !MG4NOPROVA.has(t)) MG4MX[t].forEach((k, j) => xo.push({ k, c: (mg4Fam(t) == mg4Fam(x0[0]) ? 6 : 12) + j * 0.2 + jit() }));
    const mo = [{ k: m0, mi: e.mi, c: 0 }];
    for (const t in M)
      if (t != m0[0]) {
        const v = M[t][Math.floor(Math.random() * M[t].length)];
        mo.push({ k: v.k, mi: v.mi, c: (mg4Fam(t) == mg4Fam(m0[0]) ? 1 : 2) + jit() });
      }
    slots.push({ ep, w: "x", o: xo.sort((a, b) => a.c - b.c) });
    slots.push({ ep, w: "m", o: mo.sort((a, b) => a.c - b.c) });
  });
  const F = EP[7];
  if (F && F.f) {
    const fm = mkOf(F),
      fx = xkOf(F);
    slots.push({ ep: "f", w: "m", o: [{ k: fm, c: 0 }].concat(MG4FIN.mk.map(([k, c]) => ({ k, c }))) });
    slots.push({ ep: "f", w: "x", o: [{ k: fx, c: 0 }].concat(MG4FIN.xk.map(([k, c]) => ({ k, c }))) });
  }
  // a final primeiro (poucas opções), depois as maxis (caras de trocar), depois as minis
  const ord = (z) => (z.ep == "f" ? 0 : z.w == "x" ? 1 : 2);
  slots.sort((a, b) => ord(a) - ord(b));
  slots.forEach((s) => (s.xi = s.w == "m" && s.ep != "f" ? slots.findIndex((z) => z.ep === s.ep && z.w == "x") : -1));
  const REP = 40,
    used = {},
    pick = new Array(slots.length);
  let best = null,
    bestC = Infinity,
    nodes = 0;
  const dfs = (i, cost) => {
    if (cost >= bestC || nodes++ > lim) return;
    if (i == slots.length) {
      bestC = cost;
      best = pick.slice();
      return;
    }
    const s = slots[i];
    // ordem dinâmica: primeiro o que não repete (a 1ª solução já costuma ser a boa e poda o resto)
    const ops = s.o.map((op) => [op, op.c + (used[op.k[0]] ? REP : 0)]).sort((a, b) => a[1] - b[1]);
    // também: mini e maxi do mesmo episódio de famílias iguais pesam um pouco
    for (const [op, oc] of ops) {
      const t = op.k[0];
      let c = cost + oc;
      if (s.xi >= 0) {
        const xs = pick[s.xi];
        if (xs && mg4Fam(xs.k[0]) == mg4Fam(t)) c += 0.5;
      }
      if (c >= bestC) continue;
      used[t] = (used[t] || 0) + 1;
      pick[i] = op;
      dfs(i + 1, c);
      used[t]--;
      if (nodes > lim) return;
    }
  };
  dfs(0, 0);
  const plan = {};
  let rep = 0;
  const cnt = {};
  if (best)
    best.forEach((op, i) => {
      const s = slots[i];
      cnt[op.k[0]] = (cnt[op.k[0]] || 0) + 1;
      if (op.c === 0) return;
      const p = (plan[s.ep] = plan[s.ep] || {});
      if (s.w == "x") p.xk = op.k;
      else {
        p.mk = op.k;
        if (op.mi) p.mi = op.mi;
      }
    });
  for (const t in cnt) if (cnt[t] > 1) rep += cnt[t] - 1;
  return { plan, cost: bestC, rep };
}
syGPlan = function () {
  if (!S || !S.epi || S.gPlan) return;
  syGRestore();
  const key = S.epi.join(",");
  let r = mg4Solve(S.epi, 40000);
  if (MG4.sol && MG4.sol.key == key && MG4.sol.r.cost < r.cost) r = MG4.sol.r;
  MG4.sol = null;
  S.gPlan = r.plan;
  S.gPlan4 = 1;
  try {
    syLog("plano de jogos 4.0: " + JSON.stringify(Object.fromEntries(Object.entries(r.plan).map(([k, v]) => [k, [v.mk && v.mk[0], v.xk && v.xk[0]]]))) + " · repetições " + r.rep);
  } catch (e) {}
};
syGApply = function () {
  if (!S || !S.epi) return;
  if (!S.gPlan) syGPlan();
  syGRestore();
  const fin = !!S.fn,
    o = S.gPlan && (fin ? S.gPlan4 && S.gPlan.f : S.gPlan[S.ep]),
    e = fin ? EP[7] : EPOOL[S.epi[S.ep]];
  if (!o || !e) return;
  if (o.mk) e.mk = o.mk;
  if (o.xk) e.xk = o.xk;
  if (o.mi) e.mi = o.mi;
};
{
  const pe4 = pickEps;
  pickEps = function () {
    const base = pe4.apply(this, arguments);
    try {
      syGRestore();
      const tm = typeof S != "undefined" && S ? S.tema : null,
        T = tm && typeof TEMAS != "undefined" ? TEMAS[tm] : null,
        thc = (L) => (T ? L.filter((i) => EPOOL[i] && T.eps.includes(EPOOL[i].t)).length : 0),
        th0 = thc(base);
      let best = base,
        r0 = mg4Solve(base, 1500),
        bc = r0.cost;
      MG4.sol = { key: base.join(","), r: r0 };
      if (bc > 0 && typeof TM_SEL != "undefined") {
        const sel = TM_SEL;
        try {
          TM_SEL = tm || "classica";
          for (let i = 0; i < 14 && bc > 0; i++) {
            const c = pe4.apply(this, arguments);
            if (thc(c) < th0) continue; // não perde episódios do tema
            const r = mg4Solve(c, 1500);
            if (r.cost < bc) {
              best = c;
              bc = r.cost;
              MG4.sol = { key: c.join(","), r };
            }
          }
        } finally {
          TM_SEL = sel;
          if (typeof S != "undefined" && S) S.tema = tm;
        }
      }
      return best;
    } catch (e) {
      console.error("[mg4] pickEps", e);
      return base;
    }
  };
}

// ---------- 8. ATELIÊ DE COSTURA (4.1) ----------
// Antes: a queen corria pelo cenário pegando materiais (e as rivais "roubavam"), juntava muita coisa
// para usar só um pouco, e cortava/costurava 3 peças iguais. Agora é uma bancada de ateliê por etapas:
//   📐 Molde → 🧵 Material (orçamento) → 🎨 Cor → ✂️ Corte → 🪡 Costura → ✨ Acabamento → ficha técnica.
// A queen grande à esquerda veste o look em tempo real (inclusive a opção destacada, antes de confirmar).
// Nota = 30% Tema + 25% Coerência + 15% Impacto (limitado pelo orçamento) + 30% Execução (corte e costura).
// O look criado vira o "Curinga do Ateliê" na seleção de looks: S.atLook = {ep, nm, o, fit, q, used}.
// A cozinha e a marca (variantes "cozinha" e "marca") continuam com o jogo antigo do scenes.js.
const AT4MOLD = [
  // ft (OP.ft) · nome · nome curto · metros de tecido · complexidade 1–3 · caimentos que funcionam · decote · ombreiras
  { ft: 0, n: "Vestido evasê", c: "Evasê", m: 3, cx: 1, ok: ["fl", "vo"], nl: 0 },
  { ft: 1, n: "Vestido sereia", c: "Sereia", m: 3, cx: 3, ok: ["fl"], nl: 2 },
  { ft: 2, n: "Macacão pantalona", c: "Pantalona", m: 3, cx: 2, ok: ["fl", "es"], nl: 1 },
  { ft: 3, n: "Top cropped e calça", c: "Conjunto cropped", m: 2, cx: 2, ok: ["es", "fl"], nl: 4 },
  { ft: 4, n: "Minissaia e bota", c: "Minissaia", m: 2, cx: 1, ok: ["es", "vo"], nl: 0 },
  { ft: 5, n: "Vestido de gala", c: "Gala", m: 4, cx: 3, ok: ["fl", "vo"], nl: 2 },
  { ft: 6, n: "Body e bota", c: "Body", m: 2, cx: 2, ok: ["es"], nl: 4 },
  { ft: 7, n: "Terno drag", c: "Terno", m: 3, cx: 3, ok: ["es"], nl: 0, sh: 1 },
  { ft: 8, n: "Capa dramática", c: "Capa", m: 4, cx: 2, ok: ["vo", "fl"], nl: 3, sh: 1 },
  { ft: 9, n: "Shortinho e plataforma", c: "Shortinho", m: 2, cx: 1, ok: ["es", "vo"], nl: 1 },
];
// silhuetas que conversam com cada tema da passarela (TEMA, em ui.js); fora da lista vale menos
const AT4FT = {
  "Materiais Inusitados": [0, 4, 6, 8, 9],
  Divas: [1, 5, 0, 8],
  "Anos 2000": [3, 4, 9, 6],
  Terror: [8, 1, 5, 7],
  Camp: [0, 8, 9, 4, 5],
  "Preto e Branco": [7, 1, 2, 6],
  "Alta-Costura": [5, 8, 1, 7],
  "Fantasia Futurista": [6, 2, 8, 3],
  Realness: [7, 2, 1, 0],
  Fantasia: [8, 0, 5, 1],
};
const AT4KN = { fl: ["〰️", "Fluido"], es: ["🧱", "Estruturado"], vo: ["☁️", "Volume"] };
// materiais da bancada: p preço por metro · kd caimento · op textura (OP.op) · q impacto 1–3 · oc cor natural · cor cores que valorizam
const AT4MAT = {
  lixo: [
    { k: "jornal", n: "Jornal dobrado", s: "Jornal", p: 1, kd: "fl", op: 2, q: 1, oc: 10, cor: [9, 10, 11, 0] },
    { k: "sacola", n: "Sacolas plissadas", s: "Sacolas", p: 1, kd: "vo", op: 3, q: 1, oc: 4, cor: [4, 1, 2, 12, 5] },
    { k: "tampinha", n: "Tampinhas", s: "Tampinhas", p: 2, kd: "vo", op: 6, q: 2, oc: 0, cor: [0, 3, 1, 2, 4] },
    { k: "arame", n: "Arame e fita", s: "Arame", p: 2, kd: "es", op: 7, q: 2, oc: 11, cor: [11, 9, 3, 7] },
    { k: "lata", n: "Latinhas", s: "Latinhas", p: 3, kd: "es", op: 4, q: 3, oc: 11, cor: [11, 3, 0, 9] },
    { k: "cd", n: "Escamas de CD", s: "CDs", p: 3, kd: "fl", op: 1, q: 3, oc: 11, cor: [11, 5, 7, 6, 12] },
  ],
  ball: [
    { k: "tule", n: "Tule de poá", s: "Tule", p: 1, kd: "vo", op: 6, q: 1, oc: 12, cor: [12, 10, 1, 9] },
    { k: "onca", n: "Oncinha", s: "Oncinha", p: 1, kd: "fl", op: 5, q: 1, oc: 13, cor: [2, 13, 3, 9] },
    { k: "cetim", n: "Cetim", s: "Cetim", p: 2, kd: "fl", op: 0, q: 2, oc: 8, cor: [0, 8, 7, 9, 6, 10] },
    { k: "brocado", n: "Brocado", s: "Brocado", p: 2, kd: "es", op: 4, q: 2, oc: 3, cor: [3, 8, 0, 9, 7] },
    { k: "paete", n: "Paetês", s: "Paetês", p: 3, kd: "fl", op: 1, q: 3, oc: 3, cor: [3, 11, 1, 9, 5] },
    { k: "pluma", n: "Plumas", s: "Plumas", p: 3, kd: "vo", op: 8, q: 3, oc: 1, cor: [1, 10, 12, 3, 5] },
  ],
};
const AT4COR = ["Vermelho", "Pink", "Laranja", "Dourado", "Verde", "Turquesa", "Azul", "Roxo", "Ameixa", "Preto", "Branco", "Prata", "Rosa-bebê", "Caramelo"];
const AT4ST = [
  ["📐", "Molde"],
  ["🧵", "Material"],
  ["🎨", "Cor"],
  ["✂️", "Corte"],
  ["🪡", "Costura"],
  ["✨", "Acabamento"],
];
const AT4BIG = new Set([1, 2, 7, 9, 11, 13]); // acessórios de cabeça que chamam atenção
const AT4 = { g: null, el: null, raf: 0, sc: {}, scn: 0, sw: {} };
const at4Clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function at4Mix(hex, k) {
  try {
    return mixc(hex, k < 0 ? "#12031c" : "#ffffff", Math.abs(k));
  } catch (e) {
    return hex;
  }
}
// sprite da queen com o look o (cache em dataURL, como o Ateliê da seleção de looks)
function at4Spr(o, dir, fr) {
  const k = JSON.stringify(o || {}) + "|" + (dir | 0) + "|" + (fr | 0);
  if (AT4.sc[k]) return AT4.sc[k];
  if (++AT4.scn > 140) {
    AT4.sc = {};
    AT4.scn = 0;
  }
  let u = "";
  try {
    u = sprC(Q[S.me], dir | 0, fr | 0, o).toDataURL();
  } catch (e) {}
  return (AT4.sc[k] = u);
}
// amostra de tecido 16×16 com a textura (op) na cor hex; "rolo" = rolo de tecido da bancada (24×24)
function at4Paint(X, op, hex, x0, y0, w, h) {
  const F2 = (x, y, ww, hh, c) => {
    X.fillStyle = c;
    X.fillRect(x0 + x, y0 + y, ww, hh);
  };
  const dk = at4Mix(hex, -0.35),
    lt = at4Mix(hex, 0.45);
  F2(0, 0, w, h, hex);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const r = (x * 7 + y * 13 + x * y) % 11;
      if (op == 1 && (x + (y % 2)) % 2 == 0 && y % 2 == 0) F2(x, y, 1, 1, r < 4 ? "#ffffff" : lt);
      else if (op == 2 && y % 4 == 0) F2(x, y, 1, 1, dk);
      else if (op == 3 && (Math.floor(x / 4) + Math.floor(y / 4)) % 2 == 0) F2(x, y, 1, 1, dk);
      else if (op == 4 && r == 0) F2(x, y, 1, 1, dk);
      else if (op == 4 && r == 5) F2(x, y, 1, 1, lt);
      else if (op == 5 && ((x % 6 == 1 && y % 5 == 1) || (x % 6 == 4 && y % 5 == 3))) F2(x, y, 2, 2, "#2a1408");
      else if (op == 6 && x % 4 == 1 && y % 4 == 1) F2(x, y, 2, 2, "#ffffff");
      else if (op == 7 && x % 4 == 0) F2(x, y, 1, 1, dk);
      else if (op == 8 && (y * 3 + r) / (h * 3 + 11) > 0.55) F2(x, y, 1, 1, lt);
      else if (op == 0 && (x + y) % 9 == 0) F2(x, y, 1, 1, at4Mix(hex, 0.18));
    }
}
function at4Swatch(op, oc, roll) {
  const hex = PC[oc] || "#ffffff",
    key = op + "|" + oc + "|" + (roll ? 1 : 0);
  if (AT4.sw[key]) return AT4.sw[key];
  const c = document.createElement("canvas"),
    W = roll ? 24 : 16;
  c.width = c.height = W;
  const X = c.getContext("2d");
  if (roll) {
    // rolo de tecido em pé: tubo em cima e o tecido caindo
    at4Paint(X, op, hex, 3, 6, 18, 17);
    X.fillStyle = at4Mix(hex, -0.45);
    X.fillRect(3, 21, 18, 2);
    X.fillStyle = at4Mix(hex, 0.25);
    X.fillRect(3, 2, 18, 5);
    X.fillStyle = at4Mix(hex, -0.2);
    X.fillRect(3, 6, 18, 1);
    X.fillStyle = "#c8a060";
    X.fillRect(1, 3, 2, 3);
    X.fillRect(21, 3, 2, 3);
    X.fillStyle = "#ffffff55";
    X.fillRect(5, 7, 2, 14);
  } else {
    at4Paint(X, op, hex, 0, 0, 16, 16);
    X.fillStyle = "#ffffff44";
    X.fillRect(0, 0, 16, 1);
    X.fillStyle = "#00000044";
    X.fillRect(0, 15, 16, 1);
  }
  return (AT4.sw[key] = c.toDataURL());
}

function at4Game(o, cb) {
  const v = o.v == "lixo" ? "lixo" : "ball",
    mini = !o.maxi && (o.t || 30) <= 20,
    e = (() => {
      try {
        return ce();
      } catch (x) {
        return null;
      }
    })(),
    th = (e && e.run) || "Camp",
    T = (typeof TEMA != "undefined" && TEMA[th]) || TEMA.Camp,
    FT = AT4FT[th] || (TEMA[th] ? [0, 5, 8] : AT4FT.Camp),
    cs = skf("cos"),
    B = mini ? 12 : 14,
    TD = mini ? 11 : 16,
    me = qE(S.me, { x: 136, y: 134, dir: 2, fixed: 1, tag: 1 }),
    base = Q[S.me].o || {},
    g = { tt: -3, title: "", st: -1, sel: 0, cash: B, pick: {}, td: 0, lock: 0, ex: {}, fbT: 0 };
  // ---- opções de cada etapa (sorteadas uma vez) ----
  const sh = (L) => L.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const molds = (() => {
    const inn = sh(AT4MOLD.filter((m) => FT.includes(m.ft))).slice(0, 2),
      out = sh(AT4MOLD.filter((m) => !FT.includes(m.ft))).slice(0, 2);
    return sh(inn.concat(out));
  })();
  const mats = AT4MAT[v].slice().sort((a, b) => a.p - b.p);
  const uniq = (L) => [...new Set(L)];
  const cores = (mat) => {
    const L = mood.slice(); // as cores da paleta de referência sempre estão na bancada
    if (!L.includes(mat.oc)) L.push(mat.oc);
    const fit = mat.cor.find((c) => !L.includes(c));
    if (fit != null && L.length < 5) L.push(fit);
    for (const c of sh(PC.map((_, i) => i))) {
      if (L.length >= 6) break;
      if (!L.includes(c)) L.push(c);
    }
    return sh(L.slice(0, 6));
  };
  const acabs = () => {
    const tac = sh(uniq(T.ac).filter((a) => a)),
      oac = sh(OP.ac[1].map((_, i) => i).filter((a) => a && !T.ac.includes(a))),
      L = [];
    const mk = (ac, th1) => ({ n: OP.ac[1][ac], o: { ac }, c: AT4BIG.has(ac) ? 4 : 3, q: AT4BIG.has(ac) ? 3 : 2, th: th1 ? 1 : 0.2, ic: "👑" });
    if (tac[0] != null) L.push(mk(tac[0], 1));
    if (oac[0] != null) L.push(mk(oac[0], 0));
    const nk = uniq(T.nk).filter((x) => x);
    if (Math.random() < 0.5 && nk.length) {
      const x = P(nk);
      L.push({ n: "Colar " + OP.nk[1][x].toLowerCase(), o: { nk: x }, c: 2, q: 1, th: 1, ic: "📿", nl: 1 });
    } else L.push({ n: "Ombreiras", o: { sh: 1 }, c: 2, q: 2, th: 0.6, ic: "💪", sh: 1 });
    L.push({ n: "Sem acabamento", o: {}, c: 0, q: 0, th: 0.45, ic: "🚫", none: 1 });
    return sh(L.slice(0, 3)).concat(L.slice(3));
  };
  // ---- o look que está na bancada (pk = escolhas; x = opção destacada, ainda não confirmada) ----
  const look = (pk, x) => {
    pk = Object.assign({}, g.pick, pk || {});
    const m = pk.mold || (g.st == 0 && x ? x : null) || molds[0],
      mat = pk.mat || null,
      L = { ft: m.ft, nl: m.nl, sh: m.sh ? 1 : 0, oc: 10, op: 0, ac: 0, nk: 0, gf: 0 };
    if (mat) Object.assign(L, { op: mat.op, oc: mat.oc });
    if (pk.oc != null) L.oc = pk.oc;
    if (pk.acab) Object.assign(L, pk.acab.o);
    return L;
  };
  const preview = () => {
    const x = g.opts && g.opts[g.sel],
      pk = {};
    if (g.st == 0 && x) pk.mold = x;
    if (g.st == 1 && x) pk.mat = x;
    if (g.st == 2 && x != null) pk.oc = x;
    if (g.st == 5 && x) pk.acab = x;
    return look(pk);
  };
  const cost = (x) => (g.st == 1 ? x.p * g.pick.mold.m : g.st == 5 ? x.c : 0);
  // ---- notas ----
  const score = () => {
    const pk = g.pick,
      m = pk.mold,
      mat = pk.mat,
      a = pk.acab || { th: 0.45, q: 0, none: 1 },
      L = look(),
      ft = FT.includes(m.ft) ? 1 : 0.35,
      nl = T.nl.includes(m.nl) ? 1 : 0.5,
      col = T.oc.includes(pk.oc) ? 1 : 0.3,
      tex = T.op.includes(mat.op) ? 1 : 0.4,
      ac = a.none ? 0.45 : a.o.ac != null ? (T.ac.includes(a.o.ac) ? 1 : 0.2) : a.o.nk != null ? (T.nk.includes(a.o.nk) ? 1 : 0.4) : 0.6,
      tema = 100 * (0.2 * ft + 0.1 * nl + 0.3 * col + 0.2 * tex + 0.2 * ac),
      cai = m.ok.includes(mat.kd) ? 1 : 0.3,
      cm = mat.cor.includes(pk.oc) ? 1 : 0.45,
      am = a.none ? 0.7 : a.sh ? ([2, 3, 7, 8].includes(m.ft) ? 1 : 0.5) : a.nl ? ([0, 2, 4].includes(m.nl) ? 1 : 0.55) : 0.85,
      coer = 100 * (0.5 * cai + 0.3 * cm + 0.2 * am),
      imp = 20 + 80 * (((mat.q - 1) / 2) * 0.45 + ((m.cx - 1) / 2) * 0.25 + (a.q / 3) * 0.3),
      exe = 100 * (0.5 * (g.ex.cut || 0) + 0.5 * (g.ex.sew || 0)),
      tot = 0.3 * tema + 0.25 * coer + 0.15 * imp + 0.3 * exe;
    return { tema, coer, imp, exe, tot, L, chk: { ft: ft == 1, col: col == 1, tex: tex == 1, ac: ac >= 1, cai: cai == 1, cm: cm == 1 } };
  };
  // ---- DOM: a bancada ----
  const el = document.createElement("div");
  el.id = "mg4at";
  el.className = "mg4at" + (mini ? " mini" : "");
  const title = v == "lixo" ? "Lixo de Luxo" : mini ? "Costura Relâmpago" : "Ateliê do Baile";
  const mood = sh(uniq(T.oc)).slice(0, 3);
  el.innerHTML = `<div class=at-box>
<header class=at-h><div class=at-t><small>✂️ ${mg4Esc(title)} · tema</small><b>${mg4Esc(th)}</b></div>
<div class=at-mood aria-label="paleta de referência">${mood.map((c) => `<i style="background:${PC[c]}"></i>`).join("")}</div>
<ol class=at-steps>${AT4ST.map(([i, n], k) => `<li data-k=${k}><b aria-hidden=true>${i}</b><span>${n}</span></li>`).join("")}</ol>
<div class=at-cash aria-label="orçamento"><span aria-hidden=true>🪙</span><b>${B}</b><s></s></div></header>
<div class=at-time><i></i></div>
<div class=at-main><div class=at-stage><div class=at-spot><img class=at-big alt=""></div><div class=at-chips></div></div>
<div class=at-work></div></div></div>`;
  const $q = (s) => el.querySelector(s),
    work = $q(".at-work"),
    big = $q(".at-big"),
    chips = $q(".at-chips"),
    tbar = $q(".at-time i"),
    cashB = $q(".at-cash b"),
    cashS = $q(".at-cash s");
  el.addEventListener("mousedown", (ev) => ev.target.closest && ev.target.closest("button") && ev.preventDefault()); // botões não roubam o foco (E/Enter ficam com o jogo)
  let bigK = "";
  const setBig = (L, dir, fr) => {
    const u = at4Spr(L, dir, fr);
    if (u == bigK) return;
    bigK = u;
    big.src = u;
    big.classList.remove("swap");
    void big.offsetWidth;
    big.classList.add("swap");
  };
  const chipsUpd = () => {
    const pk = g.pick,
      L = [];
    if (pk.mold) L.push(`<span>📐 ${pk.mold.c}</span>`);
    if (pk.mat) L.push(`<span>🧵 ${pk.mat.s}</span>`);
    if (pk.oc != null) L.push(`<span><i style="background:${PC[pk.oc]}"></i>${AT4COR[pk.oc]}</span>`);
    if (pk.acab && !pk.acab.none) L.push(`<span>${pk.acab.ic} ${mg4Esc(pk.acab.n)}</span>`);
    chips.innerHTML = L.join("");
  };
  const stepsUpd = () => el.querySelectorAll(".at-steps li").forEach((li, k) => li.className = k < g.st || g.st >= 6 ? "done" : k == g.st ? "now" : "");
  const cashUpd = () => {
    cashB.textContent = g.cash;
    const x = g.opts && g.opts[g.sel],
      c = x && (g.st == 1 || g.st == 5) ? cost(x) : 0;
    cashS.textContent = c ? "−" + c : "";
    cashS.classList.toggle("bad", c > g.cash);
  };
  const fb = (t, c) => {
    let f = $q(".at-fb");
    if (!f) return;
    f.textContent = t;
    f.style.color = c || "#fff";
    f.classList.remove("pop");
    void f.offsetWidth;
    f.classList.add("pop");
  };
  // ---- etapas de escolha ----
  const CH = {
    0: { ok: "📐 Usar este molde", list: () => molds },
    1: { ok: "🧵 Comprar", list: () => mats },
    2: { ok: "🎨 Tingir", list: () => cores(g.pick.mat) },
    5: { ok: "✨ Finalizar o look", list: () => g.acab || (g.acab = acabs()) },
  };
  const card = (x, i) => {
    const st = g.st;
    let tw = "",
      nm = "",
      meta = "";
    if (st == 0) {
      tw = `<img class=at-th src="${at4Spr(look({ mold: x }), 0, 0)}" alt="">`;
      nm = x.n;
      meta = `<span title="tecido">🧵 ${x.m} m</span><span class=at-dots title="dificuldade">${"<i class=on></i>".repeat(x.cx)}${"<i></i>".repeat(3 - x.cx)}</span>`;
    } else if (st == 1) {
      tw = `<img class=at-sw src="${at4Swatch(x.op, x.oc, 1)}" alt="">`;
      nm = x.n;
      meta = `<span>${AT4KN[x.kd][0]} ${AT4KN[x.kd][1]}</span><span class=at-q>${"★".repeat(x.q)}<s>${"★".repeat(3 - x.q)}</s></span><span class=at-pr>🪙 ${cost(x)}</span>`;
    } else if (st == 2) {
      tw = `<img class=at-sw src="${at4Swatch(g.pick.mat.op, x, 0)}" alt="">`;
      nm = AT4COR[x];
      meta = mood.includes(x) ? `<span class=at-ref title="na paleta de referência">◆</span>` : "";
    } else if (st == 5) {
      tw = x.none ? `<span class=at-none aria-hidden=true>🚫</span>` : `<img class=at-th src="${at4Spr(look({ acab: x }), 0, 0)}" alt="">`;
      nm = x.n;
      meta = x.none ? `<span>look limpo</span>` : `<span class=at-q>${"★".repeat(x.q)}<s>${"★".repeat(3 - x.q)}</s></span><span class=at-pr>🪙 ${x.c}</span>`;
    }
    const off = (st == 1 || st == 5) && cost(x) > g.cash;
    return `<button type=button tabindex=-1 class="at-c${off ? " off" : ""}" data-i=${i} aria-disabled=${off}><span class=at-tw>${tw}</span><span class=at-cn>${mg4Esc(nm)}</span><span class=at-cm>${meta}</span></button>`;
  };
  const openChoice = () => {
    const C = CH[g.st];
    g.opts = C.list();
    g.sel = 0;
    // começa numa opção que cabe no bolso
    if (g.st == 1 || g.st == 5) {
      const k = g.opts.findIndex((x) => cost(x) <= g.cash);
      g.sel = k < 0 ? 0 : k;
    }
    g.td = TD;
    work.className = "at-work ch s" + g.st;
    work.innerHTML = `<div class=at-rack data-n=${g.opts.length}>${g.opts.map(card).join("")}</div><div class=at-ft><span class=at-fb aria-live=polite></span><button type=button tabindex=-1 class="btn big at-ok">${C.ok}</button></div>`;
    work.querySelectorAll(".at-c").forEach((b) => (b.onclick = () => (+b.dataset.i == g.sel ? confirm() : selTo(+b.dataset.i))));
    $q(".at-ok").onclick = () => confirm();
    selUpd();
  };
  const selUpd = () => {
    work.querySelectorAll(".at-c").forEach((b, k) => {
      b.classList.toggle("on", k == g.sel);
      b.setAttribute("aria-selected", k == g.sel);
    });
    setBig(preview(), 0, 0);
    cashUpd();
  };
  const selTo = (k) => {
    if (g.lock > 0 || !g.opts) return;
    k = (k + g.opts.length) % g.opts.length;
    if (k != g.sel) typeof snd == "function" && snd("tick");
    g.sel = k;
    selUpd();
  };
  const confirm = (auto) => {
    if (g.lock > 0 || !CH[g.st]) return;
    let x = g.opts[g.sel];
    if ((g.st == 1 || g.st == 5) && cost(x) > g.cash) {
      if (!auto) {
        typeof snd == "function" && snd("miss");
        fb("Não cabe no orçamento!", "#ff7a6b");
        const b = work.querySelector(".at-c.on");
        if (b) {
          b.classList.remove("no");
          void b.offsetWidth;
          b.classList.add("no");
        }
        return;
      }
      // tempo esgotado: leva a opção mais barata que cabe
      const ok = g.opts.map((y, i) => [cost(y), i]).filter(([c]) => c <= g.cash).sort((a, b) => a[0] - b[0])[0];
      g.sel = ok ? ok[1] : g.opts.length - 1;
      x = g.opts[g.sel];
    }
    const st = g.st;
    if (st == 0) g.pick.mold = x;
    if (st == 1) g.pick.mat = x;
    if (st == 2) g.pick.oc = x;
    if (st == 5) g.pick.acab = x;
    const c = cost(x);
    g.cash -= c;
    selUpd();
    cashS.textContent = "";
    const b = work.querySelector(".at-c.on");
    if (b) b.classList.add("ok");
    typeof sfx == "function" ? sfx("pop") : snd("hit");
    if (auto) fb("Tempo! Fica esta.", "#ffd24a");
    chipsUpd();
    me.o2 = Object.assign({}, look());
    g.lock = 0.55;
    g.after = () => go(st == 2 ? 3 : st == 5 ? 6 : st + 1);
  };
  // ---- corte e costura (canvas da mesa) ----
  const CUTF = [(u) => 0.55 * Math.sin(u * 6.283), (u) => 0.7 * Math.sin(u * 6.283) * (u < 0.5 ? 1 : 0.6) + 0.25 * Math.sin(u * 18.85), (u) => 0.6 * Math.sin(u * 12.566) * (0.55 + 0.45 * u)];
  const openCut = () => {
    const m = g.pick.mold,
      mat = g.pick.mat,
      dif = mat.kd == "es" ? 2 : mat.kd == "vo" ? 1 : 0;
    g.cut = { u: -0.16, y: 0, ty: null, acc: 0, D: (mini ? 3.8 : 4.8) * (1 + cs * 0.2), tol: Math.max(0.1, 0.19 + cs * 0.08 - dif * 0.03), tr: [], f: CUTF[m.cx - 1] };
    work.className = "at-work cut";
    work.innerHTML = `<div class=at-mesa><canvas class=at-cv></canvas><div class=at-pad><button type=button tabindex=-1 data-k=arrowup aria-label="subir a tesoura">▲</button><button type=button tabindex=-1 data-k=arrowdown aria-label="descer a tesoura">▼</button></div></div><div class=at-ft><span class=at-fb aria-live=polite></span></div>`;
    work.querySelectorAll(".at-pad button").forEach((b) => {
      const k = b.dataset.k,
        on = (ev) => {
          ev.preventDefault();
          KEY[k] = 1;
          g.cut.ty = null;
        },
        off = () => delete KEY[k];
      b.addEventListener("pointerdown", on);
      b.addEventListener("pointerup", off);
      b.addEventListener("pointerleave", off);
      b.addEventListener("pointercancel", off);
    });
    // no toque, arrastar o dedo na mesa leva a tesoura até a altura do dedo
    const cv = work.querySelector(".at-cv"),
      drag = (ev) => {
        if (!g.cut || g.st != 3 || (ev.type == "pointermove" && !ev.buttons && ev.pointerType == "mouse")) return;
        const r = cv.getBoundingClientRect(),
          h = r.height,
          my = r.top + h / 2,
          amp = h * 0.36;
        g.cut.ty = at4Clamp((ev.clientY - my) / amp, -1.2, 1.2);
      };
    cv.addEventListener("pointerdown", drag);
    cv.addEventListener("pointermove", drag);
    cv.addEventListener("pointerup", () => g.cut && (g.cut.ty = null));
  };
  const openSew = () => {
    const m = g.pick.mold,
      N = 3 + m.cx + (mini ? 0 : 1);
    g.sew = { u: -0.12, D: (mini ? 3.4 : 4.2) * (1 + cs * 0.3), tol: 0.045 + cs * 0.022, mk: Array.from({ length: N }, (_, i) => ({ p: 0.1 + (i * 0.8) / (N - 1), h: 0 })), bad: 0 };
    work.className = "at-work sew";
    work.innerHTML = `<div class=at-mesa><canvas class=at-cv></canvas><div class=at-pad><button type=button tabindex=-1 class=at-ponto aria-label="dar o ponto">🪡</button></div></div><div class=at-ft><span class=at-fb aria-live=polite></span></div>`;
    work.querySelector(".at-ponto").addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      stitch();
    });
    work.querySelector(".at-ponto").onclick = (ev) => ev.detail === 0 && stitch(); // clique sintético (robô de QA)
    work.querySelector(".at-cv").addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      stitch();
    });
  };
  const stitch = () => {
    const w = g.sew;
    if (g.st != 4 || !w || g.lock > 0) return 1;
    let b = null,
      bd = 9;
    w.mk.forEach((m) => {
      if (m.h) return;
      const d = Math.abs(m.p - w.u);
      if (d < bd) {
        bd = d;
        b = m;
      }
    });
    if (b && bd <= w.tol) {
      b.h = 1 - (bd / w.tol) * 0.45;
      b.t = 0.4;
      snd("hit");
      me.pose = 3;
      setTimeout(() => (me.pose = 0), 150);
      if (b.h > 0.9) fb("PONTO PERFEITO!", "#3ddc97");
    } else {
      w.bad++;
      snd("miss");
      fb("Ponto torto", "#ff9f43");
      w.shk = 0.25;
    }
    return 1;
  };
  // ---- resultado: ficha técnica + a queen dando a volta com o look ----
  const openRes = () => {
    const r = (g.res = score());
    g.rt = 0;
    const t = r.tot,
      nm = `${g.pick.mold.c} de ${g.pick.mat.s} em ${AT4COR[g.pick.oc]}`,
      fin = r.exe >= 80 ? " · acabamento impecável" : r.exe < 45 ? " · acabamento rústico" : "";
    g.nm = nm + fin;
    const ck = (ok, txt) => `<li class=${ok ? "y" : "n"}><b aria-hidden=true>${ok ? "✔" : "✘"}</b>${txt}</li>`,
      row = (ic, n, val, k) => `<div class=at-row style="--w:${Math.round(val)}%;--d:${k * 0.35}s"><span>${ic} ${n}</span><i><u></u></i><b>${Math.round(val)}</b></div>`;
    work.className = "at-work res";
    work.innerHTML = `<div class=at-ficha><small>Ficha técnica</small><h3>${mg4Esc(g.nm)}</h3>
${row("🎯", "Tema", r.tema, 0)}${row("🧵", "Coerência", r.coer, 1)}${row("💎", "Impacto", r.imp, 2)}${row("✂️", "Execução", r.exe, 3)}
<ul class=at-ck>${ck(r.chk.ft, "molde")}${ck(r.chk.col, "cor")}${ck(r.chk.tex, "textura")}${ck(r.chk.ac, "acabamento")}${ck(r.chk.cai, "caimento")}${ck(r.chk.cm, "cor × material")}</ul>
<p class=at-arara>🃏 Vai para a arara do camarim · 🪙 ${B - g.cash} de ${B}</p></div><div class=at-ft><span class=at-fb aria-live=polite></span><button type=button tabindex=-1 class="btn big at-ok">👠 Desfilar</button></div>`;
    $q(".at-ok").onclick = () => g.rt > 1 && finish();
    // vira opção de look (Curinga do Ateliê): o tema e a execução decidem o encaixe
    const fit = at4Clamp(0.45 + (0.5 * (0.6 * r.tema + 0.4 * r.exe)) / 100, 0.4, 0.97);
    S.atLook = { ep: S.ep, nm: "✂️ " + g.nm, o: Object.assign({}, r.L), fit, q: r.exe / 100 };
    me.o2 = Object.assign({}, r.L);
    snd(t >= 55 ? "win" : "miss");
  };
  const finish = () => {
    if (g.st != 6) return;
    g.st = 7;
    g.ot = 1.5;
    close(1);
    me.sfr = 33;
    me.dir = 0;
    try {
      confetti(WD, 30, 100, 220, 40);
    } catch (x) {}
    if (g.res.tot >= 75 && typeof gCut == "function") gCut("ALTA-COSTURA!", "#ffd24a", S.me, 33);
  };
  // ---- troca de etapa ----
  const go = (st) => {
    g.st = st;
    g.opts = null;
    stepsUpd();
    if (CH[st]) openChoice();
    else if (st == 3) openCut();
    else if (st == 4) openSew();
    else if (st == 6) openRes();
    tbar.parentNode.classList.toggle("hide", !CH[st]);
    if (st == 3 || st == 4) setBig(look(), 0, 0);
    typeof sfx == "function" && sfx("swoosh");
  };
  const open = () => {
    const gEl = document.getElementById("game");
    if (!gEl) return;
    close();
    gEl.appendChild(el);
    AT4.el = el;
    AT4.g = g;
    go(0);
    const loop = () => {
      if (AT4.el !== el) return;
      if (!WD || WD.g !== g) return close();
      try {
        draw();
      } catch (x) {
        console.error(x);
      }
      AT4.raf = requestAnimationFrame(loop);
    };
    AT4.raf = requestAnimationFrame(loop);
  };
  const close = (soft) => {
    if (AT4.raf) cancelAnimationFrame(AT4.raf);
    AT4.raf = 0;
    const old = AT4.el;
    AT4.el = AT4.g = null;
    for (const k of ["arrowup", "arrowdown"]) delete KEY[k];
    if (!old) return;
    if (soft) {
      old.classList.add("out");
      setTimeout(() => old.remove(), 260);
    } else old.remove();
  };
  // ---- desenho por quadro (DOM + canvas da mesa) ----
  const draw = () => {
    const blk = typeof wblk == "function" && wblk();
    el.classList.toggle("blk", !!blk && !(typeof G != "undefined" && G.paused));
    if (CH[g.st]) tbar.style.transform = `scaleX(${at4Clamp(g.td / TD, 0, 1)})`;
    if (g.st == 6) {
      // a volta: frente, lado, costas, lado e a pose
      const k = Math.floor(g.rt / 0.45);
      setBig(g.res.L, k < 4 ? [0, 2, 3, 1][k] : 0, k < 4 ? 0 : 33);
    }
    const cv = work.querySelector(".at-cv");
    if (!cv || (g.st != 3 && g.st != 4)) return;
    const dp = window.devicePixelRatio || 1,
      W = cv.clientWidth,
      H = cv.clientHeight;
    if (cv.width != Math.round(W * dp) || cv.height != Math.round(H * dp)) {
      cv.width = Math.round(W * dp);
      cv.height = Math.round(H * dp);
    }
    const X = cv.getContext("2d");
    X.setTransform(dp, 0, 0, dp, 0, 0);
    X.imageSmoothingEnabled = false;
    // o tecido escolhido, na cor escolhida, esticado na mesa
    const mat = g.pick.mat,
      hex = PC[g.pick.oc] || "#fff";
    if (!g.pat || g.patK != mat.op + hex) {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const P2 = c.getContext("2d");
      P2.imageSmoothingEnabled = false;
      const s = document.createElement("canvas");
      s.width = s.height = 16;
      at4Paint(s.getContext("2d"), mat.op, hex, 0, 0, 16, 16);
      P2.drawImage(s, 0, 0, 64, 64);
      g.pat = X.createPattern(c, "repeat");
      g.patK = mat.op + hex;
    }
    X.fillStyle = "#3a2210";
    X.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 28) {
      X.fillStyle = "#4a2c16";
      X.fillRect(x, 0, 14, H);
    }
    const pad = Math.max(10, W * 0.04),
      fx0 = pad,
      fy0 = pad,
      fw = W - pad * 2,
      fh = H - pad * 2;
    X.fillStyle = g.pat;
    X.fillRect(fx0, fy0, fw, fh);
    X.fillStyle = "#12031c55";
    X.fillRect(fx0, fy0, fw, fh);
    X.fillStyle = "#00000066";
    X.fillRect(fx0, fy0 + fh, fw, 4);
    const ink = "#14031f",
      lit = "#fff6dc";
    if (g.st == 3 && g.cut) {
      const c = g.cut,
        my = fy0 + fh / 2,
        amp = fh * 0.36,
        Y = (yy) => my + yy * amp,
        x0 = fx0 + 20,
        w = fw - 40;
      // faixa de tolerância + linha do molde (giz)
      X.strokeStyle = "#fff6dc40";
      X.lineWidth = Math.max(8, c.tol * amp * 2);
      X.lineCap = "round";
      X.beginPath();
      for (let k = 0; k <= 80; k++) {
        const u = k / 80,
          px = x0 + u * w,
          py = Y(c.f(u));
        k ? X.lineTo(px, py) : X.moveTo(px, py);
      }
      X.stroke();
      X.setLineDash([8, 6]);
      X.strokeStyle = lit;
      X.lineWidth = 3;
      X.stroke();
      X.setLineDash([]);
      // o rastro: verde no ponto, amarelo perto, vermelho fora
      c.tr.forEach(([u, yy, ok], k) => {
        if (k % 2) return;
        X.fillStyle = ok > 0.7 ? "#3ddc97" : ok > 0.3 ? "#ffd24a" : "#ff2d55";
        X.fillRect(Math.round(x0 + u * w - 3), Math.round(Y(yy) - 3), 6, 6);
      });
      const sx = x0 + at4Clamp(c.u, 0, 1) * w,
        sy = Y(c.y);
      X.fillStyle = ink;
      X.fillRect(sx - 17, sy - 17, 34, 34);
      X.fillStyle = "#c0c0d0";
      X.fillRect(sx - 15, sy - 15, 30, 30);
      X.font = "24px VT323, serif";
      X.textAlign = "center";
      X.textBaseline = "middle";
      X.fillText("✂️", sx, sy + 1);
      X.textBaseline = "alphabetic";
    }
    if (g.st == 4 && g.sew) {
      const w = g.sew,
        y = fy0 + fh * 0.58,
        x0 = fx0 + 20,
        ww = fw - 40,
        sk = w.shk > 0 ? Math.round(Math.sin(performance.now() / 20) * 3) : 0;
      // a costura: linha tracejada; pontos feitos viram linha de verdade
      X.setLineDash([10, 7]);
      X.strokeStyle = lit;
      X.lineWidth = 2;
      X.beginPath();
      X.moveTo(x0, y);
      X.lineTo(x0 + ww, y);
      X.stroke();
      X.setLineDash([]);
      w.mk.forEach((m, i) => {
        const mx = x0 + m.p * ww;
        if (m.h) {
          X.fillStyle = "#3ddc97";
          X.fillRect(mx - ww / (w.mk.length * 2), y - 2, ww / w.mk.length, 4);
        }
        const s = m.t > 0 ? 9 + m.t * 10 : 9;
        X.fillStyle = ink;
        X.fillRect(mx - s - 2, y - s - 2, s * 2 + 4, s * 2 + 4);
        X.fillStyle = m.h ? "#3ddc97" : "#ff2bd6";
        X.fillRect(mx - s, y - s, s * 2, s * 2);
        X.fillStyle = ink;
        X.fillRect(mx - 3, y - 3, 6, 6);
      });
      const nx = x0 + at4Clamp(w.u, 0, 1) * ww + sk,
        nh = Math.min(70, fh * 0.45);
      X.fillStyle = ink;
      X.fillRect(nx - 5, y - nh - 6, 10, nh + 2);
      X.fillStyle = "#d8d8e8";
      X.fillRect(nx - 3, y - nh - 4, 6, nh - 2);
      X.fillStyle = "#ffffff";
      X.fillRect(nx - 1, y - nh - 4, 2, nh - 2);
      X.fillStyle = "#e0103a";
      X.fillRect(nx - 6, y - nh - 12, 12, 8);
    }
  };
  // ---- mundo: o set do ateliê com a queen ao lado do manequim ----
  world({
    kind: "game",
    cine: 1,
    ttl: v == "lixo" ? "LIXO DE LUXO" : mini ? "COSTURA RELÂMPAGO" : "ATELIÊ DO BAILE",
    bg: bgSet,
    fx: (X, t, W) => {
      fxSet(X, t, W);
      // manequim com o look que está sendo montado
      const L = look(),
        cx = 190,
        y = 82,
        col = PC[L.oc] || "#e8dcc8";
      F(X, cx - 1, y + 34, 2, 18, "#9aa0b8");
      F(X, cx - 8, y + 51, 16, 2, "#6a6a80");
      F(X, cx - 2, y - 6, 4, 3, "#c8a030");
      F(X, cx - 7, y - 3, 14, 12, g.pick.mat ? col : "#e8dcc8");
      F(X, cx - 7, y - 3, 2, 12, "#ffffff44");
      for (let r = 0; r < 18; r++) {
        const w = 7 + Math.round(r * 0.5);
        F(X, cx - w, y + 9 + r, w * 2, 1, r == 17 ? shd(g.pick.mat ? col : "#e8dcc8", -1) : g.pick.mat ? col : "#e8dcc8");
      }
    },
    ents: [me],
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0 || g.st < 0 || g.st > 6) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (CH[g.st]) {
        const n = g.opts ? g.opts.length : 1,
          cols = n == 6 ? 3 : 2;
        if (k == "arrowleft" || k == "a") selTo(g.sel - 1);
        else if (k == "arrowright" || k == "d") selTo(g.sel + 1);
        else if (k == "arrowup" || k == "w") selTo(g.sel - cols);
        else if (k == "arrowdown" || k == "s") selTo(g.sel + cols);
        else if (ok) !(ev && ev.repeat) && confirm();
        else return 0;
        return 1;
      }
      if (g.st == 3) return ok ? 1 : 0; // ↑ ↓ ficam no KEY (segurar)
      if (g.st == 4) return ok || k == "arrowdown" || k == "s" ? (ev && ev.repeat ? 1 : stitch()) : 0;
      if (g.st == 6 && ok) {
        if (g.rt > 1.2) finish();
        return 1;
      }
      return 0;
    },
    tap: () => {},
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.st < 0) {
        g.st = 0;
        open();
        return;
      }
      if (g.st == 7) {
        g.ot -= dt;
        if (g.ot <= 0) {
          me.sfr = 0;
          gFin(g, g.res.tot, cb);
        }
        return;
      }
      if (AT4.g !== g) return; // a bancada foi fechada por fora
      if (g.lock > 0) {
        g.lock -= dt;
        if (g.lock <= 0 && g.after) {
          const a = g.after;
          g.after = null;
          a();
        }
        return;
      }
      if (CH[g.st]) {
        g.td -= dt;
        if (g.td <= 0) confirm(1);
      } else if (g.st == 3) {
        const c = g.cut,
          up = KEY.arrowup || KEY.w,
          dn = KEY.arrowdown || KEY.s,
          sp = dt * (1.9 + cs * 0.4);
        if (up || dn) c.y += ((dn ? 1 : 0) - (up ? 1 : 0)) * sp;
        else if (c.ty != null) c.y += at4Clamp(c.ty - c.y, -sp, sp);
        c.y = at4Clamp(c.y, -1.2, 1.2);
        c.u += dt / c.D;
        if (c.u >= 0 && c.u <= 1) {
          const er = Math.abs(c.y - c.f(c.u)),
            ok = at4Clamp(1 - (er - c.tol) / c.tol, 0, 1);
          c.acc += ok * dt;
          c.tr.push([c.u, c.y, ok]);
        }
        if (c.u > 1.05) {
          const q = (g.ex.cut = at4Clamp(c.acc / c.D, 0, 1));
          snd(q >= 0.5 ? "hit" : "miss");
          fb(q >= 0.8 ? "CORTE PERFEITO!" : q >= 0.5 ? "Corte bom" : "Corte torto…", q >= 0.8 ? "#3ddc97" : q >= 0.5 ? "#ffd24a" : "#ff9f43");
          g.lock = 0.7;
          g.after = () => go(4);
        }
      } else if (g.st == 4) {
        const w = g.sew;
        w.u += dt / w.D;
        if (w.shk > 0) w.shk -= dt;
        w.mk.forEach((m) => m.t > 0 && (m.t -= dt));
        if (w.u > 1.08) {
          const q = (g.ex.sew = at4Clamp((w.mk.reduce((a, m) => a + m.h, 0) - w.bad * 0.35) / w.mk.length, 0, 1));
          fb(q >= 0.8 ? "COSTURA IMPECÁVEL!" : q >= 0.5 ? "Costura firme" : "Linha embolada…", q >= 0.8 ? "#3ddc97" : q >= 0.5 ? "#ffd24a" : "#ff9f43");
          g.lock = 0.7;
          g.after = () => go(5);
        }
      } else if (g.st == 6) {
        g.rt += dt;
        if (g.rt > 6.5) finish();
      }
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
  me.o2 = Object.assign({}, look());
}
// a variante de costura (lixo e baile, e a mini) usa a bancada; cozinha e marca seguem no jogo antigo
{
  const a0 = GAMES.atelie;
  const a1 = function (o, cb) {
    o = o || {};
    if (o.v == "cozinha" || o.v == "marca") return a0.apply(this, arguments);
    try {
      if (S && S.qs && typeof INS != "undefined" && INS) {
        (S.gk = S.gk || {}).atelie = (S.gk.atelie || 0) + 1;
        (S.gkH = S.gkH || []).push([S.ep, "atelie", typeof SYLIP != "undefined" && SYLIP ? "lip" : "prova"]);
      }
    } catch (e) {}
    GFX.k = "atelie";
    GFX.o = o;
    return at4Game(o, cb);
  };
  a1._sy = a1._gfx = 1;
  GAMES.atelie = a1;
}

// ---------- 9. CHORO EM 10 SEGUNDOS (4.1) ----------
// Antes: um contador "21/32" por cima do rosto e era só apertar sem parar. Agora: um medidor vertical
// ao lado da queen que DESCE sozinho; cada toque sobe um pouco. A zona verde passeia (cada vez mais
// rápido): ficar dentro dela rende pontos. Passar do limite vermelho = "canastrona" (ponto a menos e
// um segundo de exagero sem controle). As lágrimas e a carinha respondem ao estado.
gChoro = function (o, cb) {
  const me = qE(S.me, { x: 148, y: 132, fixed: 1, tag: 1 }),
    T = 10,
    atu = skf("atu"),
    W0 = at4Clamp(0.1 + atu * 0.035 - (S.dif || 0) * 0.008, 0.075, 0.14),
    LIM = 0.92,
    g = { tt: -3, title: "", v: 0.12, imp: 0, s: 0, ov: 0, cool: 0, z: 0.45, ph: Math.random() * 6, run: 0, perf: 0, st: "seco", pud: 0 };
  const zc = (t) => at4Clamp(0.5 + 0.2 * Math.sin(t * (0.55 + t * 0.035) + g.ph) + 0.07 * Math.sin(t * 1.9 + g.ph * 2), 0.2, LIM - 0.18);
  const tap = (ev) => {
    if (g.tt < 0 || g.endT != null || g.tt >= T) return 1;
    if (ev && ev.repeat) return 1; // segurar a tecla não vale: é toque a toque
    if (g.cool > 0) return 1;
    g.imp += 0.085;
    me.jy = 2;
    for (let i = 0; i < 2; i++) WD.parts.push({ x: me.x + R(-5, 5), y: me.y - 40, vx: R(-14, 14), vy: R(-16, -4), g: 90, c: "#8ad4ff", l: R(0.4, 0.8) });
    return 1;
  };
  const EMO = { seco: "😐", quase: "🥺", ponto: "😢", perf: "😭", exag: "😫", can: "🤪" };
  me.emo = () => EMO[g.st];
  world({
    kind: "game",
    cine: 1,
    ttl: "CHORO EM 10 SEGUNDOS",
    bg: bgSet,
    fx: (X, t, W) => {
      fxSet(X, t, W);
      // poça de lágrimas: cresce com o choro bem dosado
      const w = Math.round(Math.min(26, 4 + g.pud * 3));
      if (g.pud > 0.2) {
        F(X, me.x - w, me.y + 1, w * 2, 2, "#8ad4ff88");
        F(X, me.x - w + 3, me.y + 1, Math.max(2, w - 4), 1, "#ffffff66");
      }
    },
    ents: [me],
    hint: "",
    onKey: (k, ev) => (k == "e" || k == " " || k == "enter" || GK[k] != null ? tap(ev) : 0),
    tap: () => tap(),
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      const t = g.tt;
      const add = Math.min(g.imp, dt * 1.1);
      g.imp -= add;
      g.v += add;
      g.v -= dt * (0.11 + 0.21 * g.v);
      if (g.cool > 0) {
        g.cool -= dt;
        g.imp = 0;
        g.v = Math.max(g.v, 0.55 + g.cool * 0.4);
        me.jy = Math.sin(t * 40) * 3;
      }
      g.v = at4Clamp(g.v, 0, 1);
      g.z = zc(t);
      const w = W0 * (1 - Math.min(0.2, (t / T) * 0.2));
      g.w = w;
      if (g.v >= LIM && g.cool <= 0) {
        g.ov++;
        g.cool = 0.9;
        g.run = 0;
        gFB(g, "CANASTRONA!", "#ff7a6b", 0.9);
        snd("miss");
        typeof fxShake == "function" && fxShake(3, 0.3);
        me.sfr = 33;
        for (let i = 0; i < 16; i++) WD.parts.push({ x: me.x + R(-6, 6), y: me.y - 40, vx: R(-45, 45), vy: R(-40, -5), g: 110, c: "#8ad4ff", l: R(0.6, 1.1) });
      }
      if (g.cool <= 0 && me.sfr == 33) me.sfr = 0;
      const d = Math.abs(g.v - g.z);
      let st = "seco";
      if (g.cool > 0) st = "can";
      else if (d <= w) {
        g.s += dt * (1 - (0.35 * d) / w);
        g.pud += dt;
        g.run += dt;
        st = d < w * 0.4 ? "perf" : "ponto";
        if (g.run > 2.5) {
          g.run = 0;
          gFB(g, P(["QUE EMOÇÃO!", "LÁGRIMA DE OURO!", "A CÂMERA AMA!"]), "#3ddc97", 0.8);
          snd("hit");
        }
      } else {
        g.run = 0;
        if (d <= w + 0.07) g.s += dt * 0.25;
        st = g.v > g.z ? (d <= w + 0.07 ? "exag" : "exag") : d <= w + 0.07 ? "quase" : "seco";
      }
      g.st = st;
      me.pose = st == "exag" ? 3 : 0;
      if (st != "can") me.jy = st == "perf" || st == "exag" ? (Math.floor(t * 10) % 2) * 2 : 0;
      // lágrimas contínuas conforme o estado
      const rate = { seco: 0, quase: 2, ponto: 7, perf: 12, exag: 18, can: 30 }[st];
      g.tear = (g.tear || 0) + rate * dt;
      while (g.tear >= 1) {
        g.tear--;
        WD.parts.push({ x: me.x + (Math.random() < 0.5 ? -3 : 3), y: me.y - 41, vx: R(-6, 6), vy: R(4, 14), g: 70, c: "#8ad4ff", l: R(0.5, 0.9) });
      }
      if (t >= T) {
        g.st = g.v > 0.3 ? "ponto" : "seco";
        me.sfr = 0;
        me.pose = 0;
        gFin(g, (g.s / T) * 112 - g.ov * 6, cb);
      }
    },
    ui: (X, W, SP) => {
      const v = gVis();
      if (g.tt >= 0 && g.endT == null) {
        // medidor ao lado da queen (nunca por cima dela): da cabeça aos pés
        const [qx, top] = SP(me.x, me.y - 62),
          [, bot] = SP(me.x, me.y),
          s = (bot - top) / 62,
          H = bot - top,
          bw = Math.max(20, Math.round(s * 9)),
          mx = Math.round(SP(me.x + 30, 0)[0]),
          Y = (u) => bot - u * H;
        X.fillStyle = "#000";
        X.fillRect(mx - 4, top - 4, bw + 8, H + 8);
        X.fillStyle = "#2a0845";
        X.fillRect(mx, top, bw, H);
        // limite: listras vermelhas
        X.fillStyle = "#ff2d55";
        X.fillRect(mx, top, bw, Math.round(H * (1 - LIM)));
        X.fillStyle = "#ffffff33";
        for (let y = 0; y < H * (1 - LIM); y += 6) X.fillRect(mx, top + y, bw, 2);
        // zona verde
        const z0 = Y(g.z + (g.w || W0)),
          z1 = Y(g.z - (g.w || W0)),
          inZ = g.st == "ponto" || g.st == "perf";
        X.fillStyle = inZ ? "#3ddc97" : "#2a9a6a";
        X.fillRect(mx, z0, bw, z1 - z0);
        X.fillStyle = "#ffffff55";
        X.fillRect(mx, z0, bw, 2);
        if (inZ) {
          X.fillStyle = "#3ddc9744";
          X.fillRect(mx - 8, z0 - 4, bw + 16, z1 - z0 + 8);
        }
        // indicador
        const iy = Math.round(Y(g.v)),
          ic = g.st == "can" ? "#ff2d55" : inZ ? "#ffffff" : g.st == "exag" ? "#ff9f43" : g.st == "quase" ? "#ffd24a" : "#9a86b8";
        X.fillStyle = "#000";
        X.fillRect(mx - 10, iy - 4, bw + 20, 8);
        X.fillStyle = ic;
        X.fillRect(mx - 8, iy - 2, bw + 16, 4);
        X.fillRect(mx - 14, iy - 5, 5, 10);
        // ícones fora do medidor: 🎭 no topo (canastrona), 💧 embaixo (seco)
        X.font = Math.round(Math.max(14, s * 6)) + "px VT323, serif";
        X.textAlign = "center";
        X.fillText("🎭", mx + bw / 2, top - 10);
        X.fillText("💧", mx + bw / 2, bot + Math.max(18, s * 7));
        // tempo: claquete dourada que encolhe, embaixo do palco
        const tw = Math.min(360, v.cw * 0.6),
          tx = v.cw / 2 - tw / 2,
          ty = v.b - 18,
          f = at4Clamp(1 - g.tt / T, 0, 1);
        X.fillStyle = "#000";
        X.fillRect(tx - 3, ty - 3, tw + 6, 12);
        X.fillStyle = "#2a0845";
        X.fillRect(tx, ty, tw, 6);
        X.fillStyle = f < 0.3 ? "#ff7a6b" : "#ffd24a";
        X.fillRect(tx, ty, tw * f, 6);
      }
      gOver(X, g);
    },
  });
  WD.g = g;
};
// textos antigos do "Como jogar" (painel e tabelas de reserva) acompanham os jogos novos
{
  const gh0 = GH;
  GH = function (k, o) {
    if (k == "atelie" && !(o && (o.v == "cozinha" || o.v == "marca"))) return "Monte o look por etapas: molde, material (com orçamento), cor, corte, costura e acabamento. Cada escolha conta para a nota.";
    if (k == "novela" && o && o.mash) return "Mantenha o choro dentro da zona verde: ele seca sozinho e cada toque aumenta. Passou do limite vermelho, vira canastrona.";
    return gh0.apply(this, arguments);
  };
  const gp0 = gpadFor;
  gpadFor = function (k, o) {
    if (k == "atelie" && !(o && (o.v == "cozinha" || o.v == "marca"))) return ""; // a bancada tem os próprios botões
    return gp0.apply(this, arguments);
  };
  try {
    SKMAP.atelie[1] = "a tesoura e a agulha ficam com mais folga";
  } catch (e) {}
  try {
    GCTL.atelie = "escolha na bancada · tesoura ↑ ↓ · costure com E";
    GTUT.atelie = ["criacao", "✂️", "Monte o look por etapas na bancada do ateliê.", [["← →", "escolher"], ["E", "confirmar e costurar"], ["↑ ↓", "guiar a tesoura"]], "Tema, combinação, orçamento e execução decidem a nota.", [4, 3, 4, 33]];
    GTUT_V["novela:mash"] = ["atuacao", "😭", "O choro seca sozinho; a zona verde passeia.", [["E", "chorar (toque a toque)"]], "Fique na zona verde sem passar do limite.", [20, 21, 20, 33]];
  } catch (e) {}
}
