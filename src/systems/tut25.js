// tut25.js (17.5) — tutorial em partes para TODOS os desafios
// 23.0: na 1ª vez de cada desafio aparece SÓ o passo a passo da Tina (ed21Coach); o jogo começa quando ele fecha.
// Nas outras vezes aparece SÓ o cartão curto, com objetivo e teclas. Antes vinham os dois, um atrás do outro.
// Os desafios de humor e o terror já têm tutorial dentro do jogo (H7TUT / jgMesa) e ficam de fora.
// Para ver de novo: botão "📖 Como se joga" no cartão, ou 📖 Guia da Tina › As provas (T25NM).

// fila de quadrinhos: [emoji, legenda, ok?] e "→" entre eles
const t25F = (...L) =>
  `<div class=tut-fila>${L.map((x) => (x == "→" ? "<b>→</b>" : `<span${x[2] ? " class=ok" : ""}><i>${x[0]}</i><small>${x[1]}</small></span>`)).join("")}</div>`;
const t25K = (k, t) => `<span class=t25-k><kbd>${k}</kbd><small>${t}</small></span>`;
const t25KS = (...L) => `<div class=t25-ks>${L.map((x) => t25K(x[0], x[1])).join("")}</div>`;

const TUT25 = {
  danca: [
    { ic: "💃", t: "Setas no ritmo", v: t25F(["⬇️", "a seta desce"], "→", ["➖", "encostou na linha dourada", 1], "→", ["✨", "aperte!"]), d: ["As setas descem pelas 4 trilhas no ritmo da música.", "Aperte a seta igual quando ela <b>encostar na linha dourada</b>."] },
    { ic: "🔥", t: "Combo", v: t25KS(["←", "trilha 1"], ["↑", "trilha 2"], ["↓", "trilha 3"], ["→", "trilha 4"]), d: ["Quanto mais perto da linha, mais pontos.", "Acertos seguidos viram <b>combo</b>. Errar zera o combo."] },
  ],
  canto: [
    { ic: "🎤", t: "Siga a melodia", v: t25F(["〰️", "linha dourada = melodia"], "→", ["🎤", "seu microfone"], "→", ["🟩", "fique na faixa verde", 1]), d: ["A linha dourada sobe e desce: é a melodia.", "<b>Segure ↑ ou ↓</b> para mover o microfone e ficar dentro da faixa verde."] },
    { ic: "✨", t: "Brilho extra", d: ["Ficar muito tempo seguido no tom vale brilho extra.", "Saiu da faixa? Corrija com calma, sem pular de um lado a outro."] },
  ],
  memo: [
    { ic: "👀", t: "Primeiro, olhe", v: t25F(["⬅️⬆️➡️", "ela mostra os passos"], "→", ["🧠", "decore a ordem"], "→", ["⌨️", "repita tudo", 1]), d: ["A coreógrafa mostra os passos um de cada vez.", "Depois é a sua vez: repita <b>na mesma ordem</b> com as setas."] },
    { ic: "🪞", t: "Rodada espelho", v: t25F(["◀️", "o ◀ dela…"], "→", ["▶️", "…é o seu ▶", 1]), d: ["Moldura prateada = <b>ESPELHO</b>: ela está de frente para você.", "Esquerda e direita trocam; ▲ e ▼ não mudam. Embaixo de cada passo aparece a tecla que vale para você."] },
  ],
  papa: [
    { ic: "📸", t: "Vire para o clique", v: t25F(["🔴", "câmera piscando = vai disparar", 1], ["🟢", "verde-limão = fofoca ❌"]), d: ["A câmera que vai disparar pisca, cada vez mais rápido.", "Vire para ela com a <b>seta</b> antes do clique."] },
    { ic: "🙈", t: "Fuja da fofoca", d: ["A câmera verde-limão é da fofoca: <b>não</b> esteja olhando para ela quando disparar.", "Às vezes vêm duas seguidas: vire de uma para a outra."] },
  ],
  pose: [
    { ic: "📷", t: "O clima da foto", v: t25F(["🙂", "sutil"], ["😼", "fierce"], ["🤩", "explosiva"]), d: ["A fotógrafa pede um clima: sutil, fierce ou explosiva.", "Cada clima é uma altura da barra de intensidade."] },
    { ic: "⚡", t: "Segure e solte", v: t25F(["⬆️", "segure E: sobe"], "→", ["⬇️", "solte: desce"], "→", ["💡💡💡", "no flash, na faixa verde", 1]), d: ["<b>Segure E</b> para subir a intensidade e solte para baixar.", "As lâmpadas contam até o flash: nessa hora ela precisa estar na faixa verde."] },
  ],
  salto: [
    { ic: "👠", t: "Ela corre sozinha", v: t25F(["📦", "coisa no chão = pule", 1], ["🎀", "faixa no alto = não pule"]), d: ["Sua queen corre sozinha: você só cuida do pulo.", "<b>↑ ou E</b> pula. Segure para ir mais alto."] },
    { ic: "🎀", t: "Cuidado com as faixas", d: ["Faixa pendurada no alto: fique no chão e passe por baixo.", "Pulo alto demais bate na faixa!"] },
  ],
  luz: [
    { ic: "🔦", t: "Siga o holofote", v: t25F(["🔦", "o holofote passeia"], "→", ["🚶", "ande com as setas"], "→", ["📸", "POSE! = E", 1]), d: ["O holofote passeia pelo palco: fique dentro da luz com as <b>setas</b>.", "A fotógrafa conta 3, 2, 1… No <b>POSE!</b> aperte <b>E</b> dentro da luz."] },
  ],
  fio: [
    { ic: "🧵", t: "Equilíbrio no fio", v: t25F(["💨", "vento empurra"], "→", ["⬅️➡️", "segure o lado contrário", 1]), d: ["Ela desfila sozinha sobre o fio dourado.", "Vento, flashes e poças tiram o equilíbrio: <b>segure ← ou →</b> para voltar ao centro."] },
    { ic: "🎯", t: "Pose na marca", v: `<svg viewBox="-60 -60 120 120" class=tut-anel><circle r=22 fill=none stroke="#ffd24a88" stroke-width=9 /><circle r=50 fill=none stroke="#fff" stroke-width=3><animate attributeName=r values="52;10" dur="2.6s" repeatCount=indefinite /></circle><text y=9 font-size=24>⬆️</text></svg>`, d: ["Na marca aparece uma seta e um anel que fecha.", "Aperte a seta pedida quando o anel <b>encostar no dourado</b>."] },
  ],
  atelie: [
    { ic: "🧵", t: "Um look por etapas", v: t25F(["📐", "molde"], "→", ["🧶", "material"], "→", ["🎨", "cor"], "→", ["✂️", "corte"], "→", ["🪡", "costura"]), d: ["Cada etapa é uma escolha ou um minijogo.", "<b>← →</b> escolhe e <b>E</b> confirma."] },
    { ic: "💰", t: "Orçamento curto", d: ["Material nobre custa caro: o tema e a combinação contam tanto quanto o preço.", "No corte, <b>segure ↑ ↓</b> para guiar a tesoura em cima da linha; na costura, aperte <b>E</b> nos pontos."] },
  ],
  make: [
    { ic: "🖌️", t: "Pincele no ponto", v: t25F(["🖌️", "o pincel passeia"], "→", ["🟢", "entrou no círculo = E", 1], ["💥", "fora = borra"]), d: ["O pincel passeia pelo rosto sozinho.", "Aperte <b>E</b> quando ele passar <b>dentro do círculo verde</b>. Fora dele, borra."] },
  ],
  look: [
    { ic: "👗", t: "Prove peça por peça", v: t25F(["⬅️➡️", "prove na hora"], "→", ["✅", "E confirma", 1]), d: ["A cada rodada a arara mostra 4 opções; a peça aparece em você na hora.", "<b>← →</b> prova e <b>E</b> confirma. Combine com o tema e com as cores que já escolheu."] },
    { ic: "📍", t: "O alfinete", d: ["No fim, prenda o alfinete no centro com <b>E</b> para o caimento ficar perfeito."] },
  ],
  novela: [
    { ic: "📺", t: "Reaja rápido", v: t25F(["😡", "← fúria"], ["😱", "↑ choque"], ["😭", "↓ choro"], ["✋", "→ tapa"]), d: ["A colega solta a fala e a diretora pede uma emoção.", "Aperte a seta da emoção pedida antes do tempo acabar."] },
  ],
  cena: [
    { ic: "✚", t: "Chegue na marca", v: t25F(["🚶", "setas = andar"], "→", ["✚", "a marca no chão", 1]), d: ["Corra até a marcação ✚ no chão com as <b>setas</b>."] },
    { ic: "🎭", t: "Reaja à fala", d: ["A parceira diz a fala.", "Escolha a emoção que combina com ela (as setas agora escolhem a emoção)."] },
  ],
  piada: [
    { ic: "🎙️", t: "Escolha a piada", v: t25F(["🙂", "← segura: fácil"], ["😏", "↑ afiada"], ["🔥", "→ pesada: vale mais"]), d: ["Piada segura é fácil de acertar; pesada vale mais, mas a zona fica menor."] },
    { ic: "🟩", t: "Solte na zona verde", d: ["O marcador vai e volta.", "Aperte <b>E</b> quando ele estiver dentro da zona verde."] },
  ],
  talk: [
    { ic: "🛋️", t: "Leia a Tina", v: t25F(["😊", "animada"], ["🤨", "desconfiada"], ["😴", "entediada"]), d: ["Antes da pergunta, repare como a Tina está.", "A melhor resposta depende do humor de quem pergunta."] },
    { ic: "🔁", t: "Não repita", d: ["Escolha a resposta com as <b>setas</b>.", "Usar sempre o mesmo recurso cansa: varie."] },
  ],
  impro: [
    { ic: "⚡", t: "A energia da cena", v: t25F(["🔋", "a energia cai enquanto você pensa"], "→", ["⚡", "resposta boa e rápida reacende", 1]), d: ["Responda com o <b>mouse</b>, com <b>1–3</b> ou com <b>← → E</b>.", "Rápido e certo mantém a cena lá em cima."] },
    { ic: "🤝", t: "Sim, e…", v: t25F(["💬", "deixa da parceira"], ["🗣️", "palavra da plateia"], ["🧊", "CONGELA!"], ["🎬", "fechamento"]), d: ["Cada momento pede uma coisa: leia o título do momento.", "Aceite a ideia da parceira e some algo. <b>Bloquear mata a cena.</b>"] },
  ],
  stand: [
    { ic: "🎤", t: "Vá até o setor", v: t25F(["⬅️➡️", "ande até o setor"], "→", ["💬", "veja o que ele pede"], "→", ["✅", "entregue", 1]), d: ["Cada setor mostra o que quer agora. Ande com <b>← →</b>."] },
    { ic: "🎭", t: "O número certo", v: t25KS(["↑", "deboche"], ["↓", "fofura"], ["E", "caras e bocas"]), d: ["A paciência deles acaba: seja rápida.", "Chato em pé? Corte com a tecla pedida."] },
  ],
  tips: [
    { ic: "🎉", t: "Vá até o setor", v: t25F(["⬅️➡️", "ande até o setor"], "→", ["💬", "veja o gesto pedido"], "→", ["✅", "entregue", 1]), d: ["Cada setor pede um gesto. Ande com <b>← →</b>."] },
    { ic: "💁", t: "Os gestos", v: t25KS(["↑", "cabelo"], ["↓", "death drop"], ["E", "tcharam"]), d: ["A paciência deles acaba: seja rápida.", "Chato em pé? Corte com a tecla pedida."] },
  ],
  transf7: [
    { ic: "👯", t: "Escolha a convidada", d: ["Escolha quem você vai transformar.", "Vocês duas formam uma dupla: diferentes, mas ligadas por algum elemento (cor, estampa, tema)."] },
    { ic: "👗", t: "Vista as duas", v: t25F(["◀️▶️", "troca a peça"], "→", ["🔗", "um elemento em comum", 1]), d: ["<b>◀ ▶</b> troca cada peça.", "Na transformação, aperte <b>E</b> para parar o marcador na faixa verde."] },
  ],
  costura7: [
    { ic: "📐", t: "Escolhas com peso", v: t25F(["📐", "molde"], "→", ["🧶", "tecido"], "→", ["🎨", "cor"]), d: ["O orçamento é curto: cada escolha muda o resultado.", "<b>← →</b> escolhe e <b>E</b> confirma."] },
    { ic: "🪡", t: "A confecção", v: t25F(["✂️", "corte: guie na linha"], ["🪡", "costura: segure ↑ = pedal"], ["💎", "acabamento"]), d: ["Cada etapa da confecção é um minijogo diferente: a dica de teclas aparece embaixo.", "Acabamento ousado brilha mais, se for bem aplicado."] },
  ],
  make7: [
    { ic: "💄", t: "Escolha o conceito", d: ["Primeiro escolha o conceito da make.", "Depois execute por etapas: base, olhos, contorno, delineado, cílios."] },
    { ic: "🧴", t: "A base: cartela de amostras", v: `<div class=t25-tons><span><span class=t25-split><i style="background:#d9a27e"></i><i style="background:#c48a66"></i></span><small>pescoço | base</small></span><b>→</b><span><span class=t25-split><i style="background:#d9a27e"></i><i style="background:#d9a27e"></i></span><small>linha sumiu ✓</small></span><span class=t25-cart>${["#f0c9a8", "#e3b08c", "#d9a27e", "#c48a66", "#a8714f", "#eab9a0", "#dba184", "#cf9478", "#b97d60", "#9e6848"].map((c, i) => `<i style="background:${c}"${i == 2 ? " class=on" : ""}></i>`).join("")}</span></div>`, d: ["<b>Clique numa amostra</b>: ela aparece no rosto na hora.", "Olhe o quadro dividido: metade <b>pescoço</b>, metade <b>base</b>. Quando a linha do meio some, é o tom certo: clique em <b>✔ Aplicar</b>.", "Colunas: mais clara → mais escura. Linhas: mais rosada → mais dourada."] },
    { ic: "👁️", t: "Olhos", d: ["<b>Segure E</b> para esfumar a sombra e solte quando a barrinha estiver na faixa verde."] },
    { ic: "🖌️", t: "Contorno: ligue os pontos", v: t25F(["①", "um ponto aparece"], "→", ["⭕", "o anel vai fechando"], "→", ["🖱️", "clique quando encostar", 1]), d: ["Os pontos aparecem um de cada vez: ① → ② → ③.", "Clique <b>em cima do ponto</b> quando o anel <b>encostar</b> nele (fica verde). Cedo ou tarde, o traço treme."] },
    { ic: "🪑", t: "Ela se mexe na cadeira!", v: t25F(["🪞", "o reflexo balança"], "→", ["🎯", "os alvos andam junto", 1]), d: ["No delineado, nos cílios e no brilho a cliente se mexe na cadeira (no contorno, só um pouquinho).", "Acompanhe o movimento: quanto mais difícil o conceito, mais ela mexe. Talento em maquiagem deixa tudo mais firme."] },
  ],
  cena7: [
    { ic: "🎭", t: "A personagem", d: ["Escolha a personagem: ela muda como cada imprevisto cai.", "O que combina com o jeito dela funciona melhor."] },
    { ic: "📖", t: "Leitura de mesa", v: t25F(["📜", "o roteiro"], "→", ["🟨", "palavras douradas = vão sumir", 1]), d: ["Leia o roteiro e decore as <b>palavras em dourado</b>.", "Terminou? “Já decorei” começa antes e dá confiança."] },
    { ic: "🎬", t: "Gravação", v: t25F(["＿＿", "a lacuna"], "→", ["🅰️🅱️🅲", "escolha a palavra", 1]), d: ["Complete as falas de memória: <b>mouse</b>, <b>← → E</b> ou <b>1–4</b>.", "No imprevisto, escolha a saída que a sua personagem faria."] },
  ],
  canto7: [
    { ic: "🎼", t: "Antes de cantar", d: ["Escolha estilo, interpretação e o risco do clímax.", "Clímax arriscado vale mais, mas é mais difícil."] },
    { ic: "🎤", t: "Altura da voz", v: t25F(["⬇️", "grave"], ["➖", "médio"], ["⬆️", "agudo"]), d: ["<b>↑ ↓</b> trocam a altura da voz: fique na mesma linha da nota que vem."] },
    { ic: "💨", t: "Notas, barras e ar", v: t25F(["●", "nota: aperte E"], ["▬", "barra: segure E"], ["💨", "solte para respirar", 1]), d: ["Aperte nas notas, segure nas barras e solte no 💨 para respirar.", "No clímax, capriche!"] },
  ],
  coreo7: [
    { ic: "🧩", t: "Monte a rotina", d: ["Escolha os blocos da coreografia.", "★★★ vale mais, mas os passos somem da tela: você precisa decorar."] },
    { ic: "🔢", t: "5, 6, 7, 8!", v: t25F(["👀", "decore o bloco"], "→", ["⬅️⬆️⬇️➡️", "aperte no tempo", 1], "→", ["🌟", "E = destaque"]), d: ["No 5-6-7-8 os passos do bloco aparecem: decore.", "Aperte cada seta no tempo. No drop, <b>segure E e solte</b> para o destaque."] },
  ],
  filme23: [
    { ic: "🎬", t: "Escolha o papel", d: ["Cada papel pede talentos e tem um jeito próprio.", "Leia a direção e o gênero: comédia, policial e ficção pedem coisas diferentes."] },
    { ic: "🎞️", t: "Cada cena, uma coisa", v: t25F(["💬", "intenção"], ["⏱️", "timing"], ["🎥", "close"], ["💞", "química"], ["📣", "bordão"], ["🎭", "monólogo"]), d: ["Cada cena mostra o que pede. Responda com o <b>mouse</b> ou <b>← → E</b>.", "No timing, aperte <b>E</b> no respiro ✦."] },
  ],
};
// variantes com outro nome mas o mesmo jogo
TUT25["make7:marca"] = TUT25.make7;

const T25SKIP = new Set(["comedia7", "roast7", "veneno7", "comercial7", "cozinha7", "marca7", "terror7"]);
function t25Passos(k, vk) {
  if (!k || T25SKIP.has(k)) return null;
  return TUT25[vk] || TUT25[k] || null;
}
function t25Abre(k, vk, fim, forca) {
  let P = t25Passos(k, vk);
  if (P && typeof pr35Passo == "function") P = pr35Passo(P); // 35.0: diz quanto a queen ensaiou
  if (!P || typeof ed21Coach != "function") return fim && fim(), false;
  // marcador escondido no #m: wblk() fica verdadeiro e todo jogo pausa enquanto o tutorial está aberto
  const m = document.getElementById("m"),
    mk = document.createElement("i");
  mk.className = "t25-blk";
  mk.hidden = true;
  const abriu = ed21Coach("g:" + k, P, () => {
    mk.remove();
    fim && fim();
  }, forca);
  if (abriu && m) m.appendChild(mk);
  return abriu;
}

// gancho: o "Começar" do cartão abre o tutorial antes de liberar o jogo
if (typeof gfxTutGo == "function") {
  const go0 = gfxTutGo;
  gfxTutGo = function (g) {
    if (!g || g._ok || g._t25 || document.querySelector(".tut17")) return;
    const k = typeof GFX != "undefined" ? GFX.k : null,
      vk = g._sp && g._sp.vkey;
    if (t25Passos(k, vk)) {
      g._t25 = 1;
      const abriu = t25Abre(k, vk, () => {
        g._t25 = 0;
        go0(g);
      });
      if (abriu) return;
      g._t25 = 0;
      return;
    }
    return go0(g);
  };
}

// botão "📖 Tutorial" no cartão de introdução (rever quando quiser)
if (typeof mg4Show == "function") {
  const sh0 = mg4Show;
  mg4Show = function (sp, op) {
    const bot = typeof navigator != "undefined" && navigator.webdriver && !window.__coachTest;
    if (sp && op && !op.arcade && !bot) {
      // primeira vez: o passo a passo entra no lugar do cartão
      if (op.onGo && t25Passos(sp.key, sp.vkey) && !ed21Visto("g:" + sp.key)) {
        mg4Hide();
        return t25Abre(sp.key, sp.vkey, op.onGo);
      }
      // humor e terror: quem explica é o tutorial de dentro do jogo; o cartão fica curto
      if (T25SKIP.has(sp.key)) op = Object.assign({}, op, { full: 0 });
    }
    const r = sh0.call(this, sp, op);
    try {
      const k = sp.key,
        ft = MG4.el && MG4.el.querySelector(".mg4i-foot"),
        go = ft && ft.querySelector(".mg4i-go");
      if (go && t25Passos(k || sp.key, sp.vkey)) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn sm ghost mg4i-tut";
        b.textContent = "📖 Como se joga";
        const vr = ft.querySelector(".mg4i-more");
        vr && vr.remove(); // "Ver regras" diria a mesma coisa
        b.onclick = (e) => {
          e.stopPropagation();
          t25Abre(k || sp.key, sp.vkey, null, 1);
        };
        ft.insertBefore(b, go);
      }
    } catch (e) {}
    return r;
  };
}

// ---------- 📖 Guia da Tina: a primeira página do guia (canal10.js) ----------
// Um lugar só para rever: a visita, a semana, os treinos e como se joga cada prova.
const T25NM = {
  Minis: { danca: ["💃", "Dança"], memo: ["🪞", "Memória"], papa: ["📷", "Paparazzi"], pose: ["📸", "Foto"], salto: ["👠", "Corrida de salto"], luz: ["🔦", "Holofote"], fio: ["🧵", "Fio dourado"], canto: ["🎤", "Canto"], make: ["🖌️", "Make rápida"], look: ["👗", "Araras"], atelie: ["✂️", "Ateliê"], novela: ["📺", "Reação"], cena: ["✚", "Marca de cena"], piada: ["🎙️", "Piada"], talk: ["🛋️", "Talk show"], impro: ["⚡", "Improviso"], stand: ["😂", "Stand-up"], tips: ["🎉", "Animar a plateia"] },
  Principais: { costura7: ["🪡", "Costura"], make7: ["💄", "Maquiagem"], transf7: ["👯", "Transformação"], cena7: ["📖", "Novela"], filme23: ["🎬", "Estúdio de Cinema"], canto7: ["🎼", "Canto ao vivo"], coreo7: ["🕺", "Coreografia"] },
};
// passos que não falam com a prova inteira: a peça de humor usa os quadros do próprio jogo
const T25HU = () => (typeof H7TUT == "undefined" ? [] : [].concat(H7TUT.palco || [], H7TUT.anel || [], H7TUT.inter || []));
function t25Ver(k) {
  if (document.querySelector(".tut17")) return;
  ed21Coach("ver:" + k, k == "humor" ? T25HU() : TUT25[k], null, 1);
}
function t25GuiaHtml() {
  const on = g9In(),
    b = (js, ic, t) => `<button type=button class="btn sm ghost" onclick="${js}">${ic} ${t}</button>`,
    sec = (t, d, h) => `<section class=gt-s><h3>${t}</h3><p>${d}</p><div class=gt-b>${h}</div></section>`;
  return `<div class=gt>${
    on
      ? sec("A Werk Room", "A Tina anda com você pela sala, parada por parada.", b("werk();g9Refazer()", "🚶‍♀️", "Refazer a visita")) +
        sec("A semana", "Os quadros que aparecem no caminho.", b("t15Quadro()", "🗓️", "A semana e a nota") + Object.entries(A16L).map(([k, x]) => b(`a16Rever('${k}')`, x[0], x[1])).join("")) +
        sec("Treinar", "Pratique sem valer nota e sem gastar ação.", Object.entries(T23TR).map(([k, x]) => b(`t23Treina('${k}')`, x[0], x[1])).join(""))
      : `<p class=gt-n>Dentro de uma temporada, aqui também dá para refazer a visita, rever a semana e treinar.</p>`
  }${sec("Como se joga: provas principais", "O passo a passo de cada uma.", Object.entries(T25NM.Principais).map(([k, x]) => b(`t25Ver('${k}')`, ...x)).join("") + b("t25Ver('humor')", "🤣", "Humor no palco"))}${sec("Como se joga: minis", "Rápidas, mas valem vantagem.", Object.entries(T25NM.Minis).map(([k, x]) => b(`t25Ver('${k}')`, ...x)).join(""))}</div>`;
}
