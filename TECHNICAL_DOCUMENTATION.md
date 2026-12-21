# Documentação Técnica · Drag Superstar Brasil

> Versão 3.1. Para quem vai mexer no código: como o jogo é montado, onde fica cada coisa,
> como estender sem quebrar, e como testar.

---

## 1. Visão geral

| Item | Escolha |
|---|---|
| Linguagens | HTML5, CSS3, JavaScript (ES2020) |
| Renderização | Canvas 2D (cenários, personagens, minijogos) + DOM (painéis, menus, HUD) |
| Áudio | Web Audio API, tudo sintetizado (sem arquivos de som) |
| Persistência | `localStorage` (saves, configurações, conquistas) e IndexedDB (músicas do jogador) |
| Build | **nenhum**: arquivos estáticos, servidos por qualquer servidor HTTP |
| Dependências de execução | nenhuma (só as fontes do Google Fonts, com *fallback* monoespaçado) |

---

## 2. Como os scripts se organizam

Os módulos são **scripts clássicos** que compartilham o escopo global e são carregados **em ordem** (`index.html`). Um módulo posterior estende um anterior "embrulhando" a função:

```js
// em src/systems/season.js
judge0 = judge;
judge = function () {
  if (ce().f && !S.fin) return finale();   // regra nova
  ...
  judge0();                                // comportamento original
};
```

Por isso a ordem importa e **os módulos da 3.0 e 3.1 vêm por último**. A abertura (`title()`) é chamada no fim de `src/screens/videoteca9.js`; depois dele só vem `canal10.js`, que veste as telas internas.

### Ordem de carga e responsabilidades

| # | Arquivo | Responsabilidade |
|---|---|---|
| 1 | `src/data/core.js` | Dados (elenco `Q`, episódios `EP`, temas, juradas), estado `S`, fluxo principal (`start`, `nxt`, `run`, `judge`, `lsyn`, `elim`, `crown`), saves, minijogos de arcade, criação de queen |
| 2 | `src/engine/world.js` | Motor do canvas: laço `requestAnimationFrame`, escala inteira, mundo em tiles, colisão, caminho (BFS), entrada (teclado, toque, clique), partículas |
| 3 | `src/render/scenes.js` | Cenários (`SCENES`: Werk Room, palco, passarela, camarim, confessionário, bastidores…) e minijogos de prova (`GAMES`) |
| 4 | `src/screens/ui.js` | HUD, barra inferior (Amizades, Desempenho, Acordos, Diário), menus da Werk Room, conversas, abertura |
| 5 | `src/render/avatar.js` | Retratos, perucas, rosto e cabeça dos sprites (`spr3`), banco extra de episódios (`EPOOL`), final com Top 4, músicas originais |
| 6 | `src/systems/season.js` | Duelo Final de Lip Sync, deliberação das juradas, regras de temporada, relações entre temporadas, Hall da Fama |
| 7 | `src/modes/madame.js` | Modo Madame Lantejoula (sandbox de jurada) |
| 8 | `src/systems/settings.js` | Configurações (`CFG`), pausa, avisos (`toast`), atalho Esc |
| 9 | `src/systems/audio.js` | Mixer (música/efeitos/mestre), compressor, eco, efeitos (`sfx`) e trilha por cena |
| 10 | `src/render/fx.js` | Pós-processamento: luz, vinheta, tremor, clarões, cortinas de transição |
| 11 | `src/systems/narrative.js` | Confessionário e narrativa da temporada |
| 12 | `src/systems/progress.js` | Conquistas e talismãs |
| 13 | `src/systems/scorecard.js` | **3.1** · Ficha de avaliação |
| 14 | `src/screens/menus.js` | Abertura, cartela de episódio, coroação, trilha da temporada no HUD |

CSS: `assets/css/base.css` (reset), `game.css` (layout e componentes), `theme.css` (direção de arte 3.0/3.1, por último).

---

## 3. Estado do jogo

| Variável global | Conteúdo |
|---|---|
| `Q` | elenco da temporada (atributos `s`, aparência `o`, nome `n`, frases…) |
| `S` | estado da temporada: `me` (id da jogadora), `qs` (queens ainda na disputa), `ep`, `rel` (amizade 0–1000), `fame`, `hist` (colocações), `pts`, `stars`, `en`/`mo` (energia/moral), `ap` (ações), `prep`/`glam`, `res`/`ord` (resultado da semana), `card` (ficha 3.1), `as` (All Stars), `fn` (final), `spec` (assistindo) |
| `WD` | mundo do canvas ativo (cenário, entidades, objetos interativos) |
| `G` | contexto de desenho (canvas, escala, câmera) |
| `CFG` | configurações do jogador |
| `KEY` | teclas pressionadas |

**Saves:** `localStorage` `dsb_1`…`dsb_3` guardam `{S, Q}` em JSON a cada episódio. Outras chaves: `dsb_hof` (Hall da Fama), `dsb_cfg`, `dsb_prog` (conquistas), `dsb_sn` (número da temporada). Saves da 3.0 abrem na 3.1 (a ficha só aparece a partir da próxima avaliação).

---

## 4. Renderização

- `gInit()` cria o laço: `gsize()` → `wupd(WD, dt)` → `gdraw(dt)`; o HUD é redesenhado a cada 0,5 s.
- **Escala inteira**: `G.sc = max(2, floor(min(W/330, H/235)))`; `imageSmoothingEnabled = false` em todos os contextos.
- `world(cfg)` monta um cenário: fundo pré-renderizado (`cfg.bg`), entidades (`ents`), objetos interativos (`props`, com `use` e `label`), colisão por tile (`W.block`).
- `scene(chave, opções)` troca de cenário; `fx.js` envolve `scene` para tocar a cortina de transição com o nome do ambiente.
- **Cabeça:** vem de `spr3(o, view, 0, ok, HO=1)` em `avatar.js`, guardada em cache por `head4()`. A cabeça em volume da 3.3 (`head.js`) foi removida na 3.4, a pedido do jogador.
  - No modo `HO`, a camada de cabelo de trás (`back1`, região 1) também é devolvida (correção da 3.4).
  - O perfil usa os moldes `SPL` (frente do rosto por linha) e `SBK` (mandíbula).
- **Sprites de corpo inteiro (3.2)** — `src/render/body.js`, carregado logo depois de `avatar.js`:
  - `spr3(o, view, fr, ok, HO)` ganhou o modo `HO=1` ("só cabeça"): devolve as camadas da cabeça (cabelo, rosto, acessórios) sem desenhar corpo nem contorno. `head4()` guarda isso em cache.
  - `spr4(o, view, fr, ok, gait)` desenha o corpo 32×64 sobre um esqueleto (`legIK4` resolve o joelho a partir do quadril e do pé), veste o figurino (`FIT`, por `o.ft`) e aplica o mesmo passe de contorno da 3.0.
  - `sprC(q, dir, fr)` foi redefinido para usar `spr4` (cache por queen/visão/quadro/jeito de andar; a visão 2 é o espelho da 1).
  - Quadros (3.3: `30–34` poses de passarela; `sprFrame` troca a pose 4 pela pose da personalidade via `POSE4`): `0` parada, `3` aceno, `4` mão na cintura, `5`/`6` sentada, `10–17` caminhada (8 fases), `20–23` respiração. `1`/`2` continuam aceitos e viram fases da caminhada, para o código antigo não quebrar.
  - `sprFrame(e)` decide o quadro de uma entidade: a fase da caminhada avança pela distância percorrida (`e._wp += d / passo`); ao parar, termina o passo antes de voltar à respiração.
  - `gaitOf(q)` escolhe o jeito de andar (`GAITS4`) pelo maior atributo; figurantes usam "neutra".
  - O pé fica na linha 63, então `scenes.js` desenha a entidade em `y − 63` (antes `y − 55`); balões, emojis e marcadores subiram 8 px junto.
- Painéis do DOM ficam por cima do canvas em dois modos: `full` (tela cheia) e `dock` (painel inferior com o cenário visível), controlados por `gm(modo)`.

---

## 5. Fluxo de uma semana (chamadas principais)

```
nxt()  → event() / rare() / retorno()
werk() → ações (act, slf, dl…) → porta do palco
mini() → mg()/GAMES → mres(perf)
maxi() → [teamsScr()] → GAMES → camarim (look/accp) → runway()
run(perf)    ← calcula notas de todas (grava S.card para a jogadora)
judge()      ← painel; no fim adiciona scBtn() (Ficha de avaliação)
lsyn() → lipGame() → dols() → fv() → evt()/elim()
confScr() (confessionário) → untuck() (Bastidores) → nxt()
```

---

## 6. Ficha de avaliação (3.1)

- `run()` grava em `S.card` as parcelas da nota da jogadora **com a mesma fórmula** (os termos só ganharam nome; nenhuma conta mudou).
- `scorecard.js` lê `S.card` e `S.res[S.me]`, monta as linhas, calcula "outros ajustes" pela diferença (cobre bônus que outros módulos aplicam por fora) e abre no overlay `#pause` (o mesmo da pausa: congela o cenário, fecha com Esc).
- `judge()` acrescenta o botão via `scBtn()` no último passo do painel. Sem ficha (modo assistindo, save antigo), o botão não aparece.

---

## 7. Como estender

**Novo episódio:** acrescente um objeto ao banco `EPN` em `src/render/avatar.js` com `t` (nome), `tag`, `d` (descrição), `w` (pesos da prova), `rw` (pesos da passarela), `run` (tema), `mi` (mini challenge), `mk`/`xk` (minijogos). Ele entra no sorteio de `pickEps()`.

**Novo módulo:** crie o arquivo em `src/systems/`, carregue-o em `index.html` **depois** dos módulos que ele estende e **antes** de `menus.js`, e acrescente-o ao script `check` do `package.json`. Para alterar uma função existente, embrulhe-a (`const x0 = x; x = function(){ … x0() … }`) em vez de editar o original, a não ser que a correção seja na própria fórmula.

**Handlers inline (`onclick=…`):** dentro deles o navegador resolve nomes primeiro no próprio elemento e no `document`. Não dê a funções globais nomes como `title`, `open`, `close`, `focus`, `click`, `remove`, `hidden`, `name`, `value`. Para a abertura use **`window.title()`** (foi a causa do bug dos botões "Menu" na 3.0).

---

## 8. Testes

| Comando | O que faz |
|---|---|
| `npm run check` | verifica a sintaxe de todos os módulos e da ferramenta de QA |
| `npm run qa` | **robô de QA**: abre o jogo num Chrome sem janela, joga sozinho por 4 min (cria queen, anda pela Werk Room, joga minijogos, passa por jurados, lip syncs, coroação, novas temporadas) e falha se houver qualquer erro de JavaScript — inclusive os escondidos pela tela "Ops!" |
| `node tools/qa-bot.cjs --secs 600 --shots pasta` | rodada longa salvando um print de cada tela nova |
| `npm run sim` / `npm run sim:rapido` | `tools/sim.cjs`: simula 6 temporadas no Node (com ou sem cenas) e lista violações das regras (vencedora do lip sync saindo, contagem de eliminações, Brilho/Apagão Duplo repetido, jogo repetido, spoiler) |
| `npm run invariante` | `tools/test-invariant.cjs`: confere que o julgamento revela cada classificação certa, na ordem certa |
| `NODE_PATH=… node tools/flowtest.cjs elim\|crown\|ds\|dx` | força o desfecho no navegador e segue as telas; prints em `SHOTS` (padrão: pasta temporária) |

Pré-requisito do robô (uma vez): `npm i --no-save puppeteer-core` e Chrome ou Edge instalado (ou `CHROME_PATH`).

---

## 9. Decisões técnicas

### Por que não migrar para ES Modules agora
O pedido original menciona ES Modules. A decisão foi **manter scripts clássicos nesta versão**, porque:
1. Os 14 módulos se estendem embrulhando funções globais (dezenas de funções, como `run`, `judge`, `nxt`, `start` e `crown`, são redefinidas por módulos posteriores). Com ES Modules, *imports* são somente leitura: cada embrulho teria de virar um sistema de *hooks*, ou seja, reescrever a arquitetura inteira.
2. Quase todos os botões chamam funções globais por `onclick="…"` em HTML gerado como texto. Com módulos, todas precisariam ser publicadas em `window` ou trocadas por *event delegation*.
3. Boa parte do código está compactada em linhas longas; uma migração ampla sem testes automatizados teria alto risco de regressão silenciosa.

**Caminho recomendado (incremental):** (a) robô de QA como rede de segurança (feito na 3.1); (b) formatar os arquivos compactados; (c) criar um pequeno *event bus* (`on('judge:end', …)`) e migrar os embrulhos para ele, um sistema por vez; (d) trocar `onclick` inline por `data-action` + delegação; (e) só então converter para `type="module"`.

### Por que o áudio é sintetizado
Zero arquivos, zero direitos autorais, carregamento instantâneo e trilha que muda por cena. O jogador pode usar as próprias músicas nos lip syncs (IndexedDB, nunca sai do navegador).

## Cenários em pixel art (4.6, `src/render/pixbg8.js`)

- Carrega depois de `musica7.js`. O arquivo todo fica dentro de uma IIFE; só `window.PXB8` fica exposto, para os testes.
- `pxScene` desenha o cenário numa tela pequena: 1 ponto vale `ps = round(altura/165)` pixels da tela. Depois amplia sem suavização. A parte parada vai para um cache por tema e tamanho; só a animação (`an`) é redesenhada a cada quadro.
- `PXT[fx]` traz os 12 ambientes da promo, um por `fx` de `SHW_ID`, cada um com `st` (estático) e `an` (animação).
- `pxWerkSt` e `pxWerkAn` desenham o Werk Room das entradas. A porta fica na mesma posição do `cBgWerk` antigo.
- Envolve `shwPromoBg`, `cBgWerk`, `shwSetBack`, `shwSetFront` e `shwSparkle`. Os desenhos vetoriais antigos são rasterizados na grade de pixels (`pxVec`).
- Se algo falhar (por exemplo, um canvas sem `getImageData`), `PXB.off = 1` e os desenhos antigos voltam a ser usados.
- Ao subir a versão, trocar `?v=` no `index.html`.

- 4.7: o mesmo arquivo traz a cara de TV:
  - selo do canal e letreiro nas faixas pretas (envolve `cineDraw`);
  - vinhetas (`pxBump`, colocadas antes de `shwOpenShots` e de `shwMainShots`);
  - nova `cBand` em blocos;
  - capa da temporada (`pxPoster` no último plano da promo; a capa do menu fica em `videoteca9.js`; `Q` é constante, então o conteúdo é trocado e restaurado).
- `assets/css/tv8.css` é a última camada de estilo (interface arredondada). Ele também esconde `#whint`.

## Videoteca, o menu principal (5.0)

`src/screens/videoteca9.js` expõe `window.VT`. `title()` (em `ui.js`) só encerra o que estava aberto e chama `VT.menu()`.

- **Nova edição:** acrescente o tema em `SHW_ID` (`show6.js`) e, na mesma posição, uma entrada em `ED` (fonte `f`, linhas `ln`, cores `r`, composição `lay`, sinopse `d`) e um nome curto de lombada. A fonte precisa estar no link do Google Fonts em `index.html`.
- **Fitas:** `shelves()` monta as prateleiras a cada abertura do menu. Um item tem `k`, `key` (chave do cache da arte), `T` (visual), textos, `cast` e `act` (o que fazer ao escolher).
- **Arte:** `cover` (156×220) e `spine` (22×220), guardadas por `part`. Lombadas são feitas na hora; capas, só quando focadas ou com a TV parada.
- **Efeitos:** `fx({ d, skip, at, draw })` desenha em `#vtfx`. Pular executa o que faltava em `at`, então a ação nunca se perde.
- **Tema e elenco:** `VT.theme` vale até `start()`, que grava `S.thm`. `VT.casts[i]` é o elenco da capa, entregue a `pick()`.

## O jogo ensina a jogar (9.0, `src/systems/guia12.js`)

Camada carregada por último. Não há sistema paralelo: ela embrulha funções existentes por reatribuição e guarda o que precisa em `S`.

- `S.modo`: `"hist"` ou `"livre"`. É definido no `start()` a partir de `G9.modo`, escolhido na tela `g9Modo()`, que entra no lugar de `shw()` na primeira chamada de cada temporada nova. Saves antigos e All Stars contam como Livre.
- `S.g9`: `{ i, d, x, m, et }`. `d` guarda as missões feitas, `x` os extras, `m` os contadores por missão e `et` as etapas premiadas.
- As missões ficam em `G9M` (principais, só no História) e `G9X` (extras). Cada uma tem `ok(ev, S, m)`, testado em `g9Ev(ev)`.
- Eventos que alimentam as missões:
  - `werk`, `walk`, `menu`, `act`.
  - `slf:<k>`, `tab:<k>`.
  - `arcade`, `mini`, `minidone`.
  - `run` (a passarela começou, então a prova principal acabou), `pose`, `ficha`, `guia`.
- Dosagem do modo História:
  - `humanEv` não roda no ep. 1.
  - `qlEvPick` não roda no ep. 1.
  - `askShow` não roda no ep. 1.
  - `prodEv` não roda antes do ep. 3.
  - `event()` zera `S.dr` e `S.pp` antes do ep. 3.
- Fila de atenção: com o recado (`G9.lt`) ou o mapa (`G9.map`) abertos, `qlEvPick` e `askShow` esperam. O recado espera `#m`, `#tcard.show` e `wblk()`.
- Cartão 1-2-3-4: `mg4Show` é embrulhado. Os textos de cada prova estão em `G9T[key] = [contexto, critérios, dica]`. O "depois" sai de `G9DEP(ctx)`, pela linha de contexto `MG4.ctx`.
- Passarela: `s4Runway` mostra antes o cartão `G9RUN` (demo `M4DEMO.g9run`). O comando `#g9cue` lê `S4.rw` (fase e posição da queen) e não muda a pontuação.
- Em simulação (sem `HTMLElement`), a escolha de modo e o cartão da passarela não aparecem: o fluxo segue igual ao de antes.

## Competição, desafios e numeração (8.0)

- **Trajetória:** `trkB(i)` é a média por semana disputada (`TRP`: WIN 3, HIGH 1,5, SAFE 0, LOW −1, BOTTOM −2; +0,5 por lip sync sobrevivido) dividida por (semanas + 2). `trkG(i)` dá de 0 a 1 quando as 2 últimas semanas estão acima das anteriores (a partir da 4ª). `trkV = trkB + trkG`. Em `core.js` o ajuste semanal é `ad_ = [trkB·3,2·R(.75,1,25), trkG·2,8, forma, R(−5,5)]`; o lip sync (core e season) soma `trkV·R(.6,1,4)·4`; o 4º lugar compara `trkV`. `tr(i)` antigo fica só nos textos da crítica. Não existe mais o "elástico" contra quem vence.
- **Ficha:** `c.ad` tem 4 itens na 8.0 e 6 nos saves antigos; `scorecard.js` lê os dois formatos.
- **Comédia (`humor7.js`):** `STEPS` = Premissa, Voz, Desenvolvimento, Clímax (+ Desfecho no maxi). `derive()` tira estrutura e humor das peças; `startExec` deriva ritmo, adereço e improviso. `chem()` avalia a história inteira; `links()` mostra o efeito de cada opção. Passar o mouse e as setas chamam `paint()`, que só troca o destaque e o quadro (`render()` recria a tela e só roda ao abrir uma etapa).
- **Make:** `a7FacePaint` desenha o retrato `pxDraw` (56×56) da queen com a make do momento (`a7Retrato`, em cache por assinatura de cores). `pxDraw` aceita `o._k`, `o._ec`, `o._lc` (cores livres). As etapas continuam na grade 64×64: `A7Q` leva a grade ao retrato (14 unidades = 13 px; olhos da grade 25/39 → retrato 21/34), e `fm._g` usa esse mapa.
- **Conquiste o Brasil:** `talkFit(tom, pergunta)` = 40% temperamento (`TTMP` por `psT`), 30% atributo (`TATR`), 20% pergunta (`TQW`), 10% trajetória. Só o `talk` com `v:'carta'` usa isso; os outros sofás continuam lendo o humor da Tina.
- **Fonte de pixel:** `PXF` tem A–Z, 0–9 e pontuação; `pxGl` separa acentos por NFD e `PXA` desenha a marca acima da letra (ou a cedilha abaixo). `pxUp` não tira mais acentos.
- **Numeração:** `snPeek(as, slotIgnorado)` devolve o menor número livre no formato (Hall da Fama + saves); `snNext` usa esse número e grava `dsb_snr`/`dsb_sna` só como registro. `snFix()` roda ao carregar e dá `sl` fixo às entradas antigas. A fita "Temporada Inédita" usa `snPeek` com o mesmo slot que `start()` vai ocupar.

## Pixel art em tudo (7.0)

- **Ícones:** escreva emoji normalmente; a fonte `dsb-icones.ttf` entra na mesma família do texto por `unicode-range`. O peso do `@font-face` precisa ser idêntico ao da fonte original, senão o Chrome não junta as duas. Emoji novo: desenhe em `tools/icones.txt` e rode `python tools/gerar-icones.py` (precisa de `fonttools`). Em canvas, use `px VT323, serif`, nunca só `serif`.
- **Moldura:** `pixel11.css` é a última folha. Peça nova entra no seletor da moldura comum e usa `--notch`, `--fita`, `--trama` e `--ink`. Sem `border-radius`, desfoque ou sombra macia.
- **Barras:** `hudR()` só informa faixa e valor em `data-e` e `data-v`; `pixel11.js` anima a diferença. Nada ali altera o estado do jogo.
- **Fliperama:** `pixel11.js` observa `#app` e monta o gabinete em volta de `#mg`. O jogo não sabe que ele existe. Cores por jogo em `COR`.
- **Cenas:** `cinePlay` põe o `bg` de cada plano em `PXB8.grade` (baixa resolução). `PXB8.placa` fica ligado nos planos com `cStamp` e esconde o letreiro da Werk Room. Erro dentro de um plano é capturado e encerra a cena: procure `[cine]` no console.
- **Degradês:** `createRadialGradient` e `createLinearGradient` são convertidos em faixas de cor para o jogo todo.
- **Campanhas:** `campanha11.js` guarda por tema o fundo (`BG`), a capa (`CAPA`), a peça de cena (`PECA`) e a moldura (`MOLD`).

## O canal, as telas internas (6.0)

`src/screens/canal10.js` é o último script e expõe `window.CX`; `assets/css/canal10.css` é a última folha.

- **Moldura:** no modo `full`, um MutationObserver chama `sync()`, que identifica a tela e preenche `#cxbar` (seta, título, texto verde), `#cxbg` (cenário vivo) e `#game[data-cx]`. Etapas com palco próprio (`.atl`, `#mg`, `.mx7t`) ficam fora dela.
- **Tela nova:** use `<div class=cx data-k=chave data-t="Título" data-o="TEXTO" data-th=tema data-l=letreiro data-back="window.title()">`. Telas antigas são reconhecidas pelo `h2` (lista `SCR`).
- **Voltar:** `CX.back` guarda a ação. Botões "Voltar" antigos recebem `cx-dup` (escondidos) e a seta executa a ação deles. `CX.esc()` é consultado em `settings.js` antes de abrir os ajustes.
- **Letreiros:** `inkify(raiz)` troca o texto de títulos por canvas e mantém o texto em `.cx-sr`, para leitor de tela e para o código. `.cx-no` exclui um trecho.
- **Vinhetas:** `CX.go(k)` com `CARD[k]`. **Insígnias:** `badge(k, on)`, dados em `BD`. **Guia:** capítulos em `GU`.
- **Sorteio do tema:** `drawTheme()` e `spin()` em `videoteca9.js`.

## Painéis orgânicos (4.8)

`src/screens/paineis8.js` (depois de `ui4.js`) redefine `PANE.ami`, `PANE.des`, `PANE.aco` e `syFavBoard`, e envolve `menu`. O estilo fica em `assets/css/paineis8.css`, a última folha carregada. Não use `!important` em `border-radius` no seletor `*`: isso desliga o arredondamento de toda a interface.
