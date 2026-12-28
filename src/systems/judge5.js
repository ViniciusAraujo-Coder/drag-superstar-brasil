// 4.1 · refinamento (ver DEVELOPMENT_LOG.md)
// ================= 4.1 · JULGAMENTO COM RITMO DE REALITY (frente JULGAMENTO) =================
// O painel de jurados (episódios normais e All Stars) virou uma sequência de palco com o painel sincronizado:
//   1. as SAFE são chamadas uma a uma, reagem e vão para a fila do fundo (área segura);
//   2. as melhores dão um passo à frente, ouvem a crítica (sem nota, para não entregar a vencedora);
//   3. às vezes a Madame chama uma HIGH sozinha à frente (e não é ela); a vencedora fica sozinha na luz dourada;
//      depois vencedora e HIGH vão para a área segura;
//   4. as que sobraram vêm para a frente: uma vai direto para o Bottom (área de luz fria, à direita);
//   5. nova fala dramática e as demais são reveladas uma a uma (a LOW salva volta para o fundo);
//   6. só então o botão do Lip Sync (com a ficha do scBtn e a Pergunta da Madame, que continua no lsyn).
// A final continua no judge antigo (season.js → core.js).
// Também aqui: o lip sync não revela a vencedora antes da cena (j5LipEnd), o placar do duelo mostra só o round
// atual, e o flashback "semana passada: BOTTOM" da vitória ganha a cartela "VOLTA POR CIMA" antes.

const J5Y = { back: 84, mid: 104, front: 126, bot: 128 },
  J5TX = [38, 70]; // área do Top 2 no All Stars (esquerda, luz dourada)
// 4.2: a área do Bottom alterna de lado a cada episódio (no All Stars fica à direita, oposta ao Top 2)
const j5BX = () => (S && !S.as && S.ep % 2 ? [38, 70] : [250, 282]);
let J5 = null;
const j5E = (i) => (WD && WD.ents ? WD.ents.find((e) => e.id === i) : null);
const j5N = (i) => (typeof nm1 == "function" ? nm1(i) : Q[i].n.split(" ")[0]);
const j5Ns = (ids) => {
  const n = ids.map(j5N);
  return n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n[n.length - 1] : n[0] || "";
};
// x de destino (se já está andando) ou x atual
const j5X = (i) => {
  const e = j5E(i);
  return !e ? 160 : e.path && e.path.length ? e.path[e.path.length - 1][0] : e.x;
};
// leva a queen até (x, y) em linha reta; quando chega, vira para a frente
function j5To(i, x, y, o) {
  const e = j5E(i);
  if (!e) return;
  e.path = [[Math.round(x), Math.round(y)]];
  e.fd = 0;
  if (o) Object.assign(e, o);
}
// 4.2 · TRAJETOS CURTOS: vagas atribuídas na ordem do x (emparelhamento ordenado = menor distância total
// numa linha e ninguém cruza ninguém)
function j5Ord(ids, xs, y, o) {
  const a = ids.filter((i) => j5E(i)).sort((p, q) => j5X(p) - j5X(q)),
    b = xs.slice().sort((p, q) => p - q);
  a.forEach((i, k) => j5To(i, b[k], typeof y == "function" ? y(i) : y, o));
}
// fila do fundo: vagas FIXAS (as mesmas colunas da fila inicial). Quem chega pega a vaga livre mais próxima
// (programação dinâmica: mantém a ordem, minimiza a distância); quem já está lá não se mexe.
const J5BK = { tag: 0, lit: null, flt: "brightness(.62) saturate(.8)", spd: 40 };
function j5BackJoin(ids) {
  if (!J5) return;
  ids = ids.filter((i) => j5E(i) && !J5.bo.includes(i)).sort((p, q) => j5X(p) - j5X(q));
  const fr = J5.bs.map((x, k) => k).filter((k) => J5.bo[k] == null),
    m = ids.length,
    F = fr.length;
  if (!m) return;
  if (F < m) return ids.forEach((i) => j5To(i, j5X(i), J5Y.back, J5BK));
  // c[i][j]: menor custo pondo as i primeiras nas j primeiras vagas livres
  const c = [...Array(m + 1)].map(() => Array(F + 1).fill(1e9)),
    ch = [...Array(m + 1)].map(() => Array(F + 1).fill(0));
  for (let j = 0; j <= F; j++) c[0][j] = 0;
  for (let i = 1; i <= m; i++)
    for (let j = i; j <= F; j++) {
      const skip = c[i][j - 1],
        take = c[i - 1][j - 1] + Math.abs(j5X(ids[i - 1]) - J5.bs[fr[j - 1]]);
      if (take <= skip) (c[i][j] = take), (ch[i][j] = 1);
      else c[i][j] = skip;
    }
  for (let i = m, j = F; i > 0; j--)
    if (ch[i][j]) {
      const k = fr[j - 1];
      J5.bo[k] = ids[i - 1];
      j5To(ids[i - 1], J5.bs[k], J5Y.back, J5BK);
      i--;
    }
}
// enquanto o grupo da frente ocupa [x0, x1], quem espera no meio só abre espaço se estiver atrás dele:
// cada lado empurra para fora o mínimo necessário, na ordem, sem cruzar (antes todas iam para as pontas)
function j5Clear(x0, x1, keep) {
  if (!J5) return;
  const ids = J5.mid.filter((i) => j5E(i) && !(keep || []).includes(i)),
    L = ids.filter((i) => j5X(i) < 160).sort((p, q) => j5X(p) - j5X(q)),
    Rr = ids.filter((i) => j5X(i) >= 160).sort((p, q) => j5X(q) - j5X(p)),
    gap = 26,
    go = (arr, lim, edge, sg) => {
      let t = lim;
      const tg = arr.slice().reverse().map((i) => {
        const v = sg < 0 ? Math.min(j5X(i), t) : Math.max(j5X(i), t);
        t = v + sg * gap;
        return v;
      }).reverse();
      // não cabe até a borda: redistribui por igual entre a borda e o limite
      if (tg.length && (sg < 0 ? tg[0] < edge : tg[0] > edge)) tg.forEach((v, k) => (tg[k] = Math.round(edge + ((lim - edge) * k) / Math.max(1, tg.length - 1 || 1))));
      arr.forEach((i, k) => Math.abs(tg[k] - j5X(i)) > 1 && j5To(i, tg[k], J5Y.mid, { flt: null, tag: 0, lit: null }));
    };
  go(L, x0, 14, -1);
  go(Rr, x1, 306, 1);
}
// abre a roda em volta de quem vai para o centro: quem está à esquerda dela fica à esquerda, e vice-versa
function j5Around(c, ids, cx, y, gap, o) {
  const xc = j5X(c),
    s = ids.filter((i) => j5E(i) && i != c).sort((p, q) => j5X(p) - j5X(q)),
    L = s.filter((i) => j5X(i) < xc),
    Rr = s.filter((i) => j5X(i) >= xc);
  L.forEach((i, k) => j5To(i, cx - gap * (L.length - k), y, o));
  Rr.forEach((i, k) => j5To(i, cx + gap * (k + 1), y, o));
}
const j5Rm = (L, i) => {
  const k = L.indexOf(i);
  if (k >= 0) L.splice(k, 1);
};
// 4.2 · DIRETOR DE CÂMERA: poucos planos, estáveis, transições lentas e nenhuma volta automática
const j5Hold = (k, x, y, d) => {
  try {
    typeof camHold == "function" && camHold(k, x, y, d || 1.6);
  } catch (e) {}
};

// ---------- a cena ----------
SCENES.j5 = function () {
  const ids = (J5 && J5.all) || S.qs,
    n = ids.length;
  world({
    kind: "judge",
    cine: 1,
    judges: 1,
    bg: bgStage,
    fx: fxStage,
    top: topStage,
    cam: () => [160, 80],
    spots: (W) => W.ents.filter((e) => e.lit && !e.hid).map((e) => [e.x, e.y, e.lit, e.la == null ? 1 : e.la]),
    ents: ids
      .map((i, k) =>
        qE(i, {
          x: lineX(n, k, 30),
          y: J5Y.mid,
          fixed: 1,
          fd: 0,
          spd: 46,
          tag: 0, // 4.1: nome só de quem está em foco (sem nomes encavalados no celular)
          emo: function () {
            return this.em5 || "";
          },
        }),
      )
      .concat(judgesE()),
  });
  say("j0", "Queens, a decisão foi difícil…", 300);
};

// ---------- cartões do painel ----------
const J5R = {
  safe: ["Ufa! Respirei agora.", "Salva… mas eu queria mais.", "Segura é bom. Brilhar é melhor.", "Graças a Deus!", "Semana que vem eu volto com tudo."],
  low: ["Essa foi por pouco…", "Meu coração parou.", "Obrigada, obrigada!", "Nunca mais eu passo por isso."],
  bot: ["Não… eu?", "Eu vou lutar por isso.", "Tudo bem. Eu sei dublar.", "Isso não acaba aqui."],
  high: ["Quase! Na próxima é minha.", "Fiquei feliz, mas eu queria a vitória.", "Valeu cada ponto!"],
};
// nota/bars só quando a classificação é revelada; as críticas giram entre os quatro jurados
function j5Card(i, tag, pp, extra) {
  const Z = S.res,
    e = ce(),
    nt = Math.max(3, Math.min(10, (Z[i].t - 35) / 5.5)).toFixed(1),
    ns = [0, 1, 2, 3].map(() => Math.max(1, Math.min(10, +nt + R(-1.2, 1.2))).toFixed(1)),
    br = (v) => `<u><em style="width:${Math.max(5, Math.min(100, v))}%"></em></u>`,
    k = J5.k++;
  return `<div class="jc pop" data-q="${i}" data-t="${tag}" data-n="${ns.join(",")}">${av(Q[i], 56, tag == "WIN" || tag == "TOP2" ? 1 : tag == "BOTTOM" ? 2 : 0)}<div class=jcb><div><span class="pill ${tag}">${LB[tag] || tag}</span> <b>${Q[i].n}</b> <span class=nota>${nt}</span></div><div class=jbars><span>Prova</span>${br(Z[i].m)}<span>Passarela</span>${br(Z[i].r)}</div><p class=jcm><b>${J[k % 4]}:</b> “${cm(i, e, pp || tag, k)}”</p>${extra ? `<p class="sm j5-x">${extra}</p>` : ""}</div></div>`;
}
// crítica de quem foi chamada à frente: só elogio, sem nota (a nota entregaria a vencedora)
function j5Top(i) {
  const e = ce(),
    q = Q[i],
    ks = Object.keys(q.s).sort((a, b) => q.s[b] * (1 + ((e.w || {})[b] || 0)) - q.s[a] * (1 + ((e.w || {})[a] || 0))),
    k = J5.k++,
    pr = (typeof cmP == "function" ? cmP(ks[(J5.tv = (J5.tv || 0) + 1) % 2], 1) : PR[ks[(J5.tv = (J5.tv || 0) + 1) % 2]]) || "você brilhou",
    tl = P(["{n}, {p}.", "Que noite, {n}: {p}.", "{n}, eu senti: {p}.", "Olha, {n}… {p}. Gostei muito."]).replace("{n}", j5N(i)).replace("{p}", pr);
  return `<div class="jc pop" data-q="${i}" data-t="TOP">${av(q, 56)}<div class=jcb><div><span class="pill HIGH">ALTA</span> <b>${q.n}</b></div><p class=jcm><b>${J[k % 4]}:</b> “${tl}”</p>${typeof eq16PqQ == "function" && eq16PqQ(i) ? `<p class="sm j5-x">${eq16PqQ(i)}</p>` : ""}</div></div>`;
}
const j5Mad = (t, sub) => `<div class="pan pop j5-mad"><p><b>Madame Lantejoula:</b> “${t}”</p>${sub ? `<p class=sm>${sub}</p>` : ""}</div>`;
const j5Say = (i, t, d) => {
  try {
    say(i, t, d || 1);
  } catch (e) {}
};
const j5Ph = (t) => {
  const p = $("#j5ph");
  if (p) p.textContent = t;
};
// por que alguém que "ganhou" está no risco: a mini e o grupo
function j5Why(i) {
  const out = [];
  if (S.mw === i) out.push("Venceu a mini challenge… mas a maxi é outra história.");
  const eq = typeof eq16PqQ == "function" ? eq16PqQ(i) : "";
  if (eq) out.push(eq);
  return out.join(" ");
}

// ---------- a sequência ----------
function j5Judge() {
  gm("dock");
  const Z = S.res,
    AS = !!S.as,
    ord = S.ord.filter((i) => S.qs.includes(i) && Z[i]),
    by = (p) => ord.filter((i) => Z[i].p == p),
    shuf = (a) => a.slice().sort(() => Math.random() - 0.5),
    w = by("WIN")[0],
    highs = by("HIGH"),
    tops = AS ? by("TOP2") : (w != null ? [w] : []).concat(highs),
    safe = shuf(by("SAFE")),
    lows = by("LOW"),
    bts = by("BOTTOM").sort((a, b) => Z[a].t - Z[b].t),
    risk = lows.concat(bts);
  const all = shuf(S.qs.slice());
  J5 = { k: 0, all, back: [], mid: S.qs.slice(), bot: [], bs: all.map((_, k) => lineX(all.length, k, 30)), bo: [], bx: j5BX(), bsl: Math.random() < 0.5 ? [0, 1] : [1, 0] };
  A.innerHTML = `<h2>⭐ Painel de Jurados</h2><div class=j5-hd><p class="sub j5-ph" id=j5ph>O veredito da semana</p><div id=j5sc class=j5-sc></div></div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  j5ScSet(null);
  scene("j5", {}, 1);
  j5Hold("wide"); // plano geral estável; a partir daqui só o diretor mexe na câmera
  const st = [],
    add = (ms, fn) => st.push([ms, fn]),
    mad = (ms, t, sub, fx) =>
      add(ms, (el) => {
        ap(el, j5Mad(t, sub));
        fx && fx(el);
      });
  mad(900, "Queens, a decisão foi difícil… mas já tomamos.");
  // a deliberação dos jurados (season.js) entra como um momento próprio
  try {
    const h = typeof delib == "function" ? delib() : "";
    if (h) add(1500, (el) => ap(el, h));
  } catch (e) {}

  // 11.0 · primeiro as equipes: o que o trabalho coletivo valeu e por quê
  if (typeof eq16Juri == "function" && eq16Tem()) {
    mad(1500, "Antes de falar de cada uma, eu quero falar das equipes.", null, () => j5Ph("O resultado das equipes"));
    eq16Juri().forEach((h) => add(3600, (el) => ap(el, h)));
  }

  // 1 · SALVAS: uma a uma, reagem e vão para o fundo
  if (safe.length) {
    mad(1500, safe.length == 1 ? "Uma de vocês fez o suficiente para ficar a salvo." : "Quando eu disser o seu nome, você está a salvo.", null, () => j5Ph("1 · As salvas"));
    safe.forEach((i, k) =>
      add(k ? 1150 : 1300, (el) => {
        const x = S.mw === i ? "Venceu a mini, mas na maxi ficou no meio." : "";
        ap(el, `<div class="pan pop j5-safe" data-j5="${i}"><div class=row>${av(Q[i], 44)}<div><span class="pill SAFE">OK</span> <b>${Q[i].n}</b><p class=sm>${j5N(i)}, você está a salvo.${x ? " " + x : ""}</p></div></div></div>`);
        const e = j5E(i);
        if (e) {
          e.em5 = "😌";
          e.tag = 1;
          e.pose = 3;
          e.lit = "#ffffff";
          e.la = 0.5;
        }
        j5Say(i, P(J5R.safe));
        setTimeout(() => {
          const e2 = j5E(i);
          if (!J5 || !e2) return;
          e2.pose = 0;
          e2.em5 = "";
          j5Rm(J5.mid, i);
          J5.back.push(i);
          j5BackJoin([i]);
        }, 650);
      }),
    );
  }

  // 2 · AS MELHORES: um passo à frente, juntas
  if (tops.length) {
    if (S.tm && S.tw != null && !AS) {
      const tw = S.qs.filter((i) => S.tm[i] == S.tw);
      if (tw.length && !(typeof eq16Tem == "function" && eq16Tem())) mad(1600, `Na prova em grupo, o time de ${j5Ns(tw)} foi o melhor. Mas aqui cada uma é julgada sozinha.`, null, () => j5Ph("2 · As melhores"));
    }
    mad(AS ? 1900 : 1500, AS ? "Esta noite, duas de vocês vão ter um batom nas mãos. E o poder de mandar alguém para casa." : "As melhores da noite… deem um passo à frente.", null, () => j5Ph("2 · As melhores"));
    const call = shuf(tops),
      t = call.length,
      fxs = tops.map((_, k) => lineX(t, k, 50)),
      fx = {};
    // 4.2: a vaga da frente de cada uma sai da ordem do x (passo à frente, sem cruzar)
    tops.slice().sort((p, q) => j5X(p) - j5X(q)).forEach((i, k) => (fx[i] = fxs[k]));
    call.forEach((i, k) =>
      add(1500, (el) => {
        const c = j5Top(i);
        ap(el, c);
        wFoc(c); // sem data-n: as juradas não levantam nota (a nota entregaria a vencedora)
        if (k == 0) {
          j5Clear(fxs[0] - 24, fxs[t - 1] + 24, tops);
          j5Hold("medium", 160, J5Y.front - 46, 1.8); // um plano médio só, que fica até a vencedora
        }
        j5Rm(J5.mid, i);
        j5To(i, fx[i], J5Y.front, { em5: "✨", lit: "#ffffff", la: 0.6, flt: null, tag: 1 });
      }),
    );
    if (!AS && w != null) {
      mad(1700, P(["Uma de vocês venceu o desafio desta semana.", "Só uma leva a vitória desta noite.", "Foi apertado. Muito apertado."]), null, () => {
        tops.forEach((i) => {
          const e = j5E(i);
          if (e) e.em5 = "🙏";
        });
      });
      // a "chamada solitária": uma HIGH vai sozinha para a frente… e não é ela
      if (highs.length && Math.random() < 0.45) {
        const h = P(highs),
          oth = tops.filter((i) => i != h);
        add(1700, (el) => {
          ap(el, j5Mad(`${j5N(h)}, dê um passo à frente.`));
          j5Around(h, oth, 160, J5Y.front - 8, 50, { lit: null });
          j5To(h, 160, J5Y.front + 6, { lit: "#ffffff", la: 1, em5: "😳" });
        });
        add(2100, (el) => {
          ap(el, `<div class="pan pop j5-mad"><p><b>Madame Lantejoula:</b> “Você fez um trabalho incrível… mas não é a vencedora desta semana.”</p><p class=sm><span class="pill HIGH">ALTA</span> ${Q[h].n}</p></div>`);
          const e = j5E(h);
          if (e) e.em5 = "😅";
          j5Say(h, P(J5R.high));
          j5Ord(tops, fxs, J5Y.front);
          tops.forEach((i) => {
            const e2 = j5E(i);
            if (e2) (e2.lit = i == h ? null : "#ffffff"), (e2.la = 0.5);
          });
        });
      }
      add(1900, (el) => {
        const h = "<h2>E a vencedora do desafio é…</h2>";
        ap(el, `<div class="pan pop j5-mad j5-roll">${h}</div>`);
        wFoc(h); // rufar de tambores (fx.js)
      });
      // 3 · A VENCEDORA: sozinha na frente, luz dourada; as HIGH voltam
      add(2000, (el) => {
        j5Ph("3 · A vencedora");
        const hs = tops.filter((i) => i != w);
        j5Around(w, hs, 160, J5Y.front - 8, 62, { lit: null, em5: "✨" });
        j5To(w, 160, J5Y.front + 6, { lit: "#ffd24a", la: 1, em5: "👑", pose: 3 });
        const c = j5Card(w, "WIN", "WIN");
        ap(el, c);
        wFoc(c); // cena de vitória (cine), corte (gamefx), brilho (fx)
        try {
          confetti(WD, 30, 130, 190, 40);
        } catch (e) {}
      });
      add(2300, (el) => {
        const hs = tops.filter((i) => i != w);
        ap(el, j5Mad(hs.length ? `Parabéns, ${j5N(w)}. ${j5Ns(hs)}: ótimo trabalho. Vocês estão a salvo.` : `Parabéns, ${j5N(w)}. A semana é sua.`, hs.length ? hs.map((i) => `<span class="pill HIGH">ALTA</span> ${Q[i].n}`).join(" · ") : ""));
        hs.forEach((i) => j5Say(i, P(J5R.high)));
        setTimeout(() => {
          if (!J5) return;
          tops.forEach((i) => {
            J5.back.push(i);
            const e = j5E(i);
            if (e) e.pose = 0;
            if (e && i != w) e.em5 = "";
          });
          j5BackJoin(tops);
          j5Hold("wide", null, null, 1.8); // de volta ao geral, uma vez, devagar
        }, 900);
      });
    } else if (AS) {
      // All Stars: as duas melhores vão dublar pelo legado (área dourada à esquerda)
      call.forEach((i, k) =>
        add(1600, (el) => {
          const c = j5Card(i, "TOP2", "WIN");
          ap(el, c);
          wFoc(c);
          const o = call.filter((x) => x != i && J5.tx && J5.tx[x] != null)[0];
          J5.tx = J5.tx || {};
          // a 1ª vai para o lado da área mais perto dela; a 2ª fica com a outra vaga
          J5.tx[i] = o != null ? J5TX.find((x) => x != J5.tx[o]) : J5TX[j5X(i) < 160 ? 0 : 1];
          j5Rm(J5.mid, i);
          j5To(i, J5.tx[i], J5Y.bot, { lit: "#ffd24a", la: 0.9, em5: "💄", tag: 1 });
        }),
      );
      // 4.2: quem não está no Top 2 nem em risco (as HIGH) vai para o fundo; a câmera volta ao geral uma vez
      add(1300, () => {
        const ok = J5.mid.filter((i) => !risk.includes(i));
        ok.forEach((i) => (j5Rm(J5.mid, i), J5.back.push(i)));
        j5BackJoin(ok);
        j5Hold("wide", null, null, 1.8);
      });
    }
  }

  // 4 · EM RISCO: as que sobraram vêm para a frente
  if (risk.length) {
    add(1700, (el) => {
      j5Ph(`${AS ? 3 : 4} · Em risco`);
      ap(el, j5Mad(risk.length > 2 ? "Queens, vocês foram as mais fracas desta noite." : "Vocês duas foram as mais fracas desta noite."));
      risk.forEach((i) => j5Rm(J5.mid, i));
      j5Ord(risk, risk.map((_, k) => lineX(risk.length, k, 52)), J5Y.front, { em5: "😟", lit: "#ffffff", la: 0.45, flt: null, tag: 1 });
    });
    const toBot = (i, line) => {
      add(1700, (el) => {
        ap(el, j5Mad(line));
        const e = j5E(i);
        if (e) (e.lit = "#9aa0ff"), (e.la = 1), (e.em5 = "😨"), (e.tag = 1);
      });
      add(1300, (el) => {
        const why = j5Why(i),
          c = j5Card(i, "BOTTOM", "BOTTOM", why);
        ap(el, c);
        // a crítica da cena (cine) fala da mini quando é o caso
        const cc = typeof CINE_CRIT != "undefined" && S.mw === i ? { r: CINE_CRIT.r, m: CINE_CRIT.m } : null;
        if (cc) CINE_CRIT.r = CINE_CRIT.m = ["Você venceu a mini. E depois achou que a semana estava ganha.", "A mini foi sua. A maxi, querida, não foi de ninguém."];
        try {
          wFoc(c);
        } finally {
          if (cc) Object.assign(CINE_CRIT, cc);
        }
        // 4.2: a vaga no Bottom é sorteada (a 1ª chamada não fica sempre no mesmo lado); quem chega depois e
        // precisa passar pela outra passa NA FRENTE dela, nunca através
        const k = J5.bot.length,
          bx = J5.bx[J5.bsl[k % 2]],
          o = J5.bot[0] != null ? j5E(J5.bot[0]) : null;
        J5.bot.push(i);
        j5Rm(J5.mid, i);
        j5To(i, bx, J5Y.bot, { em5: "😰", lit: "#6a7bd8", la: 0.9, pose: 0 });
        const e = j5E(i);
        if (e && o && (o.x - e.x) * (o.x - bx) < 0) e.path.unshift([Math.round(o.x), J5Y.bot + 11]);
        if (e) e.pose = 0;
        j5Say(i, (typeof psP == "function" && psP(i) && psP(i).bottom && P(psP(i).bottom)) || P(J5R.bot), 700);
      });
    };
    const toSafe = (i) => {
      add(1700, (el) => {
        ap(el, j5Mad(`${j5N(i)}…`));
        const e = j5E(i);
        if (e) (e.lit = "#ffffff"), (e.la = 1), (e.tag = 1);
      });
      add(1200, (el) => {
        const c = j5Card(i, "LOW", "LOW", "Você está a salvo. Por pouco.");
        ap(el, c);
        wFoc(c);
        const e = j5E(i);
        if (e) e.em5 = "😮‍💨";
        j5Say(i, P(J5R.low));
        setTimeout(() => {
          if (!J5) return;
          J5.back.push(i);
          j5Rm(J5.mid, i);
          j5BackJoin([i]);
        }, 800);
      });
    };
    if (!bts.length) {
      /* sem bottom: nada a revelar */
    } else if (risk.length > 2) {
      mad(1700, P(["Algumas de vocês estão em risco…", "Uma de vocês vai direto para o Bottom."]));
      toBot(bts[0], `${j5N(bts[0])}, você está no Bottom.`);
      const rest = risk.filter((i) => i != bts[0]);
      add(1900, (el) => {
        ap(el, j5Mad(P(["Ainda resta uma vaga no Bottom.", "Uma de vocês está salva. A outra… vai dublar pela vida."])));
        j5Ord(rest, rest.map((_, k) => lineX(rest.length, k, 60)), J5Y.front, { em5: "🙏", lit: "#ffffff", la: 0.8 });
        j5Hold("medium", 160, J5Y.front - 46, 1.8); // o suspense das últimas: plano médio, parado
      });
      shuf(rest).forEach((i) => (Z[i].p == "BOTTOM" ? toBot(i, `${j5N(i)}… sinto muito. Você também está no Bottom.`) : toSafe(i)));
    } else {
      toBot(bts[0], `${j5N(bts[0])}, você está no Bottom.`);
      bts.slice(1).forEach((i) => {
        mad(1500, "E você…");
        toBot(i, `${j5N(i)}, também está no Bottom.`);
      });
    }
  }

  // 5 · FIM: só agora o lip sync
  const bt = S.bt || bts;
  add(1600, (el) => {
    j5Ph(AS ? "Lip Sync pelo Legado" : "Lip Sync de Sobrevivência");
    ap(el, j5Mad(AS ? `${j5Ns(S.ls)}: vocês vão dublar pelo legado. Quem vencer escolhe quem sai entre ${j5Ns(bt)}.${typeof cvOk == "function" && cvOk() ? " Mas antes… todas para os Bastidores. Conversem, negociem, implorem." : ""}` : `${j5Ns(bt)}: uma de vocês vai brilhar… e a outra vai apagar a luz.`));
    // a dupla do lip sync: um plano médio que fica (mesma ordem esquerda→direita no lip sync e na revelação)
    const pr = AS ? S.ls : bt,
      xs = pr.map(j5X);
    j5LsOrd(pr);
    j5Hold("medium", xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 160, J5Y.bot - 46, 1.8);
  });
  add(1200, () => {
    $("#nb").innerHTML =
      (AS ? `<p class=sub>${S.ls.map((i) => Q[i].n).join(" e ")} disputam o Lip Sync pelo Legado.</p>` : `<p class=sub>${bt.map((i) => Q[i].n).join(" e ")}, é hora do Lip Sync.</p>`) +
      (AS && typeof cvOk == "function" && cvOk() ? `<button class=btn onclick=lsyn()>🍷 Ir para os Bastidores</button>` : `<button class=btn onclick=lsyn()>${AS ? "💄" : "💋"} Lip Sync</button>`) +
      (typeof q16Btn == "function" ? q16Btn() : "") +
      (typeof scBtn == "function" ? scBtn() : "");
  });
  seq(st);
}
{
  const j0 = judge;
  judge = function () {
    try {
      if (S && !ce().f && S.res && S.ord && SCENES && typeof world == "function") return j5Judge();
    } catch (e) {
      console.error("[judge5] painel", e);
    }
    return j0.apply(this, arguments);
  };
}

// ---------- LIP SYNC: o veredito é calculado, mas só a cena (apagão) revela ----------
// story.js decide o veredito (Brilho/Apagão Duplo) dentro do wLipEnd; aqui ele roda sem os efeitos que
// entregariam a vencedora (corte "SALVA PELO LIP SYNC!", confete, emoji, luz dourada, aplauso).
function j5LipEnd(w, l) {
  const ci = typeof camInsert == "function" ? camInsert : null,
    sx = typeof sfx == "function" ? sfx : null,
    ag = typeof achGive == "function" ? achGive : null,
    fx0 = typeof FX != "undefined" ? { h: FX.hype, f: FX.fl } : null;
  if (ci) camInsert = function () {};
  if (sx) sfx = function () {};
  // a conquista "Sobrevivente" (progress.js) entregaria o resultado: fica guardada para depois da revelação
  if (ag)
    achGive = function () {
      (J5ACH = J5ACH || []).push(arguments);
    };
  try {
    wLipEnd(w, l);
  } catch (e) {
    console.error("[judge5] lip", e);
  } finally {
    if (ci) camInsert = ci;
    if (sx) sfx = sx;
    if (ag) achGive = ag;
    if (fx0) {
      FX.hype = fx0.h;
      FX.fl = fx0.f;
    }
  }
  const t = S.vd && S.vd.ep === S.ep ? S.vd.t : 0;
  if (WD && WD.cfg && WD.cfg.kind == "lip") {
    [w, l].forEach((i) => {
      const e = WD.ents.find((x) => x.id === i);
      if (!e) return;
      e.big = 0;
      e.lost = 0;
      e.auto = null;
      e.jy = 0;
      e.pose = 0;
      e.mov = 0;
      e.dir = 0;
      if (e.bx != null) e.x = e.bx;
      if (!t) e.emo = () => "🙏";
    });
    WD.parts.length = 0;
    WD.vs = null; // o placar some: agora é a Madame
  }
  try {
    typeof sfx == "function" && sfx("roll"); // 4.2: a câmera fica no plano da dupla (sem afastar e voltar)
  } catch (e) {}
}
// conquistas guardadas no lip sync: saem quando o resultado já foi mostrado
let J5ACH = null;
function j5AchFlush() {
  const L = J5ACH;
  J5ACH = null;
  (L || []).forEach((a) => {
    try {
      achGive.apply(null, a);
    } catch (e) {}
  });
}
["untuck", "over", "nxt", "crown", "asout"].forEach((k) => {
  try {
    const f0 = window[k];
    if (typeof f0 != "function") return;
    window[k] = function () {
      j5AchFlush();
      return f0.apply(this, arguments);
    };
  } catch (e) {}
});
// placar do duelo: mostra o round atual, não a soma (a soma entregaria o resultado)
{
  const v0 = wVS;
  wVS = function (ra, rb) {
    const r = v0.apply(this, arguments);
    try {
      if (WD && WD.vs && WD.cfg.kind == "lip") {
        WD.vs.ta = +ra || 0;
        WD.vs.tb = +rb || 0;
      }
    } catch (e) {}
    return r;
  };
}

// ---------- VOLTA POR CIMA: o flashback "semana passada: BOTTOM" ganha contexto ----------
// (o bug relatado: "ganhei e apareceu do nada uma cena de Bottom" era o flashback do drama4 entrando sem cartela)
{
  const cp = cinePlay;
  cinePlay = function (shots, ttl, done) {
    try {
      const j = typeof D4 != "undefined" && D4.inj;
      // vale para o flashback do drama4 ("Semana passada") e para a "Lembrança" do recap5 que o substitui
      if (j && !j.used && !j.j5 && (j.pre || []).length && S && S.res && !S.as && !ce().f && typeof shTitle == "function" && WD && WD.cfg && WD.cfg.kind == "judge" && /VENC/.test(((shots || [])[0] || {}).lab || "")) {
        const w = (S.ord || []).find((i) => S.res[i] && S.res[i].p == "WIN"),
          prev = w != null ? (S.hist[w] || [])[S.ep - 1] : null;
        if (prev == "BOTTOM" || prev == "LOW") {
          j.j5 = 1;
          j.pre.unshift(shTitle("VOLTA POR CIMA", prev == "LOW" ? "Do quase-bottom à vitória" : "Do bottom à vitória", "Volta por cima", "#ffd24a"));
        }
      }
    } catch (e) {
      console.error("[judge5] volta por cima", e);
    }
    return cp.apply(this, arguments);
  };
}

// ================= 4.2 · PALCO E JULGAMENTO =================
// ---------- quem fica de que lado: a ordem de S.ls decide a esquerda/direita do lip sync e da revelação ----------
// Antes S.ls = S.bt = [penúltima, última]: a pior nota ficava sempre à direita, e era quase sempre quem saía.
// Agora a ordem é a do palco (quem estava à esquerda na área do Bottom continua à esquerda no lip sync e na
// revelação); a vaga no Bottom é sorteada, então o lado não diz nada.
let J5LR = null;
function j5LsOrd(pr) {
  try {
    if (!S || !S.ls || S.ls.length != 2 || !pr || pr.length != 2) return;
    if (!pr.every((i) => S.ls.includes(i))) return;
    S.ls = pr.slice().sort((p, q) => j5X(p) - j5X(q));
    J5LR = { ep: S.ep, k: S.ls.join() };
  } catch (e) {}
}
// fora do julgamento novo (final, fluxos antigos): sorteia o lado uma vez por episódio, antes do lip sync
{
  const ls0 = lsyn;
  lsyn = function () {
    try {
      // já ordenado pelo palco neste episódio (mesmo par): mantém; senão, sorteia o lado
      const k = (L) => L.slice().sort((p, q) => p - q).join();
      if (S && S.ls && S.ls.length == 2 && !(J5LR && J5LR.ep === S.ep && k(J5LR.k.split(',').map(Number)) === k(S.ls))) {
        S.ls = Math.random() < 0.5 ? S.ls.slice() : S.ls.slice().reverse();
        J5LR = { ep: S.ep, k: S.ls.join() };
      }
    } catch (e) {}
    j5WrapD5();
    return ls0.apply(this, arguments);
  };
}
// a revelação (d5ElimShots, recap5) usa S.ls: aqui só garante que o lado veio do palco ou do sorteio
function j5WrapD5() {
  if (typeof d5ElimShots != "function" || d5ElimShots._j5) return;
  const d0 = d5ElimShots;
  d5ElimShots = function (w, l, t) {
    try {
      if (S && S.ls && S.ls.length == 2 && !(J5LR && J5LR.ep === S.ep)) {
        S.ls = Math.random() < 0.5 ? S.ls.slice() : S.ls.slice().reverse();
        J5LR = { ep: S.ep, k: S.ls.join() };
      }
    } catch (e) {}
    return d0.apply(this, arguments);
  };
  d5ElimShots._j5 = 1;
}

// ---------- NOTAS DOS JURADOS: placar fixo no painel ----------
// Antes: plaquinhas sobre a cabeça das juradas (que ficam fora do quadro, na bancada da frente). O desenho
// prendia a plaquinha no alto da área visível e ela flutuava sobre as queens. Agora as juradas nunca recebem
// badge; as notas vão para um placar fixo no cabeçalho do painel, igual em todo julgamento.
const J5JN = ["Madame", "Zeca", "D. Lacre", "T. Brilho"];
function j5ScEl() {
  let el = $("#j5sc");
  if (el) return el;
  const h = A && A.querySelector("h2");
  if (!h) return null;
  el = document.createElement("div");
  el.id = "j5sc";
  el.className = "j5-sc";
  h.insertAdjacentElement("afterend", el);
  return el;
}
function j5ScSet(q, ns) {
  const el = j5ScEl();
  if (!el) return;
  const cl = (v) => (v == null ? "" : +v >= 8 ? "hi" : +v >= 6 ? "md" : "lo");
  el.innerHTML =
    `<span class=j5-sc-t>Notas</span><span class=j5-sc-q>${q != null && Q[q] ? j5N(q) : "—"}</span>` +
    J5JN.map((n, k) => `<span class="j5-sc-c ${cl(ns && ns[k])}"><i>${n}</i><b>${ns && ns[k] != null ? ns[k] : "··"}</b></span>`).join("");
  el.classList.remove("pop");
  if (ns) void el.offsetWidth, el.classList.add("pop");
}
{
  const f0 = wFoc;
  wFoc = function (h) {
    const ins0 = typeof GFX != "undefined" ? GFX.ins : null;
    const r = f0.apply(this, arguments);
    try {
      if (WD) WD.ents.forEach((x) => String(x.id)[0] == "j" && (x.badge = null));
      const nn = String(h).match(/data-n="([\d.,]+)"/),
        m = String(h).match(/data-q="(\d+)"/);
      if (nn && m) j5ScSet(+m[1], nn[1].split(","));
      // a cena de vitória (cine) já é o close: sem o corte do gamefx por baixo dela
      if (typeof GFX != "undefined" && GFX.ins && GFX.ins !== ins0 && typeof CINE != "undefined" && CINE.on) {
        GFX.ins = null;
        GFX.slow = 1;
        GFX.slt = 0;
      }
    } catch (e) {}
    return r;
  };
}
// ---------- câmera: julgamento antigo (final) e lip sync ----------
{
  const jd0 = SCENES.judge;
  SCENES.judge = function () {
    const r = jd0.apply(this, arguments);
    j5Hold("wide"); // plano geral fixo; os pedidos soltos do wFoc não mexem mais na câmera
    setTimeout(() => WD && WD.cfg.kind == "judge" && !$("#j5sc") && j5ScSet(null), 0);
    return r;
  };
  const lp0 = SCENES.lip;
  SCENES.lip = function (o) {
    const r = lp0.apply(this, arguments),
      W = WD;
    j5Hold("wide");
    // depois do 1º round: um plano médio da dupla, que fica até o veredito (antes: um corte a cada round)
    setTimeout(() => WD === W && j5Hold("medium", 160, 100, 2), 2600);
    return r;
  };
}
