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
| 2 | `src/engine/world.js` | Motor do canvas: laço `requestAnimationFrame`, escala inteira, mundo em tiles, colisão, caminho (BFS), entrada (teclado, clique), partículas |
| 3 | `src/render/scenes.js` | Cenários (`SCENES`: Werk Room, palco, passarela, camarim, confessionário, bastidores…) e minijogos de prova (`GAMES`) |
| 4 | `src/screens/ui.js` | HUD, barra inferior (Amizades, Desempenho, Acordos, Diário), menus da Werk Room, conversas, abertura |
| 5 | `src/render/avatar.js` | Retratos, perucas, rosto e cabeça dos sprites (`spr3`), banco extra de episódios (`EPOOL`), final com Top 4, músicas originais |
| 6 | `src/systems/season.js` | Duelo Final de Lip Sync, deliberação das juradas, regras de temporada, relações entre temporadas, Hall da Fama |
| 7 | `src/modes/madame.js` | Modo Madame Lantejoula (sandbox de jurada) |
| 8 | `src/systems/settings.js` | Configurações (`CFG`), pausa, avisos (`toast`), atalho Esc |
| 9 | `src/systems/audio.js` | Mixer (música/efeitos/mestre), compressor, eco, efeitos (`sfx`) e trilha por cena |
| 9c | `src/systems/chegada32.js` | Promo de looks e entrada em confessionário: frases por habilidade e temperamento (`CH33`), 17 cenários (`CF33`), tela pequena ampliada (`tela33`), retrato sem fundo (`ret33`) e a escolha da jogadora |
| 9d | `src/systems/votos33.js` | Cenas de voto: elenco (`vt33Casa`), Miss Simpatia (`vt33Queridinha`), eliminadas (`vt33Juri`) e placas dos jurados (`shJurados33`) |
| 9e | `src/games/palco33.js` (antes da trilha) | Motor comum `p33` (`pede`, `segura`, `batida`, `diz`, `acaba`) e as provas `veneno7` (só mini), `comercial7`, `marca7` e `fantoche33` (só mini). Também esconde a barra durante as provas (classe `jogo33`) |
| 9e.1 | `src/games/imita34.js` | Show de Imitações (`comedia7`, variante imita). Cada famosa é um objeto de `IM34`: nome, roupa, bordão, respostas (`r`), trejeito (`m`) e adereços (`v`, `p`). No fim do arquivo, `SO_MAXI` tira dos minis as provas que só cabem como maxi |
| 9e.2 | `src/games/humor35.js` | `roast7` (ficha, piada, desvio, gancho) e `cozinha7` (cinco tarefas em `CZ`). Piadas do roast em `RO35`: por temperamento, peruca e placar |
| 9e.3 | `src/systems/equilibrio35.js` | Áreas (`EQ35.cat`) e pesos (`EQ35.w`) das provas principais; regras do sorteio por cima de `provas21.js`. `eq35Ver()` mostra a temporada |
| 9e.4 | `src/systems/preparo35.js` (depois de todos os jogos) | `pr35()` soma o preparo em `skf`/`h7Sk`; `nerv35(k)` decide obstáculos e "deu branco". Só vale com `o.maxi` |
| 9e.5 | `src/systems/reencontro38.js` (depois de preparo35) | Abertura do All Stars com histórico. `re38Marca` grava `q.re38` antes de `hof()` (provas vencidas `wt`, episódio de saída `sai`, crônica `ev` com o nome e a chave da outra queen). `re38Ficha(i)` monta a carreira só com o registrado (Hall, `re38`, `f19Fr`) e o perfil (coroa, vice, final, expulsa, injusta, veterana, cedo, meio). `re38Laco(a,b)`: mandou, mandada, coroaA/B, riv, rom, ali, final, mesma (crônica, mesma temporada, `dsb_rel`, rivais da franquia). Falas em `RE38P` (passado), `RE38M` (motivo), `RE38PAR` (conversa), `RE38R` (reação), por temperamento ou tom; `re38Pega` não repete na abertura e guarda as usadas por queen em `dsb_re38`. Cenas: `re38Retro` (bloco `rt` de `shEntra33`), `shReage38`, `shPar38`; `re38Abre` substitui `cineOpen` só com `S.as` e alguma veterana com ficha |
| 9f | `assets/css/reality33.css` (último CSS) | Moldura dos quadros (`--luz33`, `--cetim33`, `--tacha33`) e a faixa das provas novas |
| 9b | `src/systems/trilha31.js` (carrega por último) | As 24 músicas (`T31`: acordes, melodias, arranjo) e a banda que as toca (`mStep`) |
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

## O jogo ensina a jogar (9.0 → 10.0, `src/systems/guia12.js`)

Camada carregada por último. Não há sistema paralelo: ela embrulha funções existentes por reatribuição e guarda o que precisa em `S`. Em 9.1 as missões, o recado e os avisos de canto saíram: menos texto, menos interrupção.

- `S.modo`: `"hist"` ou `"livre"`, definido no `start()` a partir de `G9.modo` (tela `g9Modo()`, no lugar de `shw()`). All Stars e saves antigos contam como Livre.
- `S.g9 = { s, off }`: passo da integração e se ela terminou/foi pulada. Livre começa com `off: 1`.
- O tutorial saiu daqui na 10.0: ver "Visita aos bastidores". `g9Arrow()` ficou só com os balões "!".
- Pedidos adiados: `qlHelpShow` e `askShow` (fora provocação de rival) não abrem sozinhos. Guardam o pedido (`G9.sos` / `S.ask`), mostram "❗ X quer falar com você" e um balão "!" sobre a queen (`g9Pend`). O pedido abre quando você usa `menu(i)` nela (`G9.force`).
- Dosagem do História: `humanEv` não roda no ep. 1; `qlEvPick` também não; `prodEv` e `event()` (`S.dr`, `S.pp`) esperam o ep. 3.
- Cartão de prova: `mg4Show` embrulhado; completo (contexto, regras, demo, teclas, dica de `G9T`) só quando `mg4Seen()[vkey]` ainda não existe; depois, compacto. A passarela usa `mg4Seen().passarela`.
- Passarela: o comando `#g9cue` lê `S4.rw` e não muda a pontuação.
- Mapa "O que fazer aqui" (tecla M ou 🗺️) e 📖 Guia ficam no alto da Werk Room, para quem procurar.
- Em simulação (sem `HTMLElement`), escolha de modo, balão e cartões não aparecem: o fluxo segue igual.

## Instruções durante a jogada (9.2, `src/systems/ux14.js`)

- `uxBar()` roda por quadro e desenha `#uxk` (controles, de `MG4S[k].k/.t`) e `#uxn` (aviso do momento). Só com a prova valendo: sem cena, cartão, janela ou preparação aberta.
- `UXNOW[k] = (g) => [teclas, ordem, éAgora, noAlto] | null`: lê a fase da prova. **Prova nova ou fase nova precisa de uma entrada aqui.**
- Não escreva ordens com `txtC` no palco: `GFX_HINT` (`gamefx.js`) apaga textos que começam com "aperte", "segure", "ande", "toque", "use".

## Ritmo, provas, looks e cenas (12.0, `src/systems/*17.js`)

- `ritmo17.js`: passo de `seq` é `[ms, fn, { auto, anim }]`. Sem `auto`, espera a jogadora. Use `auto` só para animação.
- `provas17.js`: `P17` traz a ficha de cada Maxi; prova nova precisa de uma entrada. `p17Resp` dá a nota das respostas de improviso.
- `moda17.js`: `m17Conta` calcula o look (tema, risco, categoria) e vale para a jogadora e para as outras; `S.cat17` guarda o histórico.
- `aula17.js`: `a17Prat` é a base das aulas práticas; registre a aula em `A16L` para poder rever.
- `drama17.js`: `c17Cena({ ttl, par, c, beats, alto })` conduz uma cena no cenário; os finais estão em `D17F`.

## Diretor do episódio (11.0, `src/systems/diretor16.js`)

- `S.fase = { ep, sn, z }`: 0 sala, 1 prova, 2 palco, 3 jurados, 4 Bastidores. `d16Sala()` é o teste para qualquer evento da Werk Room, também dentro de `setTimeout`.
- `d16Convite(i)` devolve o que a queen quer dizer; abre só quando a jogadora fala com ela. `d16Pend()` manda o assunto para os Bastidores (`S.u16p`).

## Equipes (11.0, `src/systems/equipes16.js`)

- `eq16Plan()` cria `S.t16` (`fmt`, `por`, `modo`, `caps`, `ordem`, `motivo`, `ult`); `eq16Abre()` mostra a formação; `eq16Auto()` resolve sem tela. `S.tm` e `S.fmt` continuam valendo.
- `eq16Nota(res)` roda dentro de `run()` e grava `S.t16.r[equipe]` e `S.t16.i[queen]`. Pesos em `EQ16W`, força da equipe em `EQ16K`.
- `q16Quadro()` pausa o jogo (`G.paused`) até `optsClose()`.

## Bastidores (11.0, `src/render/sala16.js` e `src/systems/lounge16.js`)

- Cenário `unt16`. `S.u16` é a noite; `S.u16h` guarda as últimas cenas; `S.u16f` são os efeitos aplicados no `nxt()` seguinte.
- Novo assunto: acrescente em `u16Topicos`. Nova cena: um `add()` em `u16Escolhe` e um caso em `u16Mini`.

## Aulas (11.0, `src/systems/aula16.js`)

- `a16Aula(chave, função, seguir)` roda uma vez (`dsb_t15`). `a16Quadro(título, páginas, pergunta)` é o quadro. `A16L` lista o que aparece em "Rever as explicações".

## Werk Room (10.0, `src/render/werk15.js`)

- `WKST()` é a lista das estações: `{ k, x, y, w, h, rr, pad, label, use }`. `pad` é a luz no chão. `wkSt(k)` acha uma estação na sala atual; `wkCfg()` monta a sala para `world()`.
- Móveis com profundidade entram em `W.deco` como `{ y, draw }` e são ordenados com as queens em `gdraw`.
- `W.wkHi = k` acende uma estação; `W.camAt = [x, y]` desvia a câmera (só faz diferença quando a sala não cabe na tela).
- `cfg.fit` faz `gsize` escolher a maior escala inteira em que a sala cabe inteira.

## Visita aos bastidores (10.0, `src/systems/tour15.js`)

- `T15PASSOS`: uma função assíncrona por parada. Dentro dela: `t15Falas([...])` (espera a jogadora avançar), `t15Vai(k, texto)` (chegar à luz), `t15Usa(k, texto, fn)` (apertar E ali; `fn` pode devolver promessa) e `t15Espera(fn, texto, progresso)`.
- 23.0: 8 paradas (oi, andar, camarim, look, ensaio, colegas, regras, porta), com as cenas de `oficina29.js`/`oficina30.js` em vez de treinos próprios. `S.g9.v = 2` marca a lista nova; saves antigos são convertidos em `g9St()`.
- `S.g9 = { s, off, re }`: parada, terminou/pulou, refazendo. `g9Cur()` devolve a parada ou `null` (fora do História, depois do ep. 1, em cena).
- `T15.tk` muda ao pular ou parar: toda espera antiga é rejeitada com `"fim"`.
- A sala é refeita a cada ação, então `t15Tick` recoloca a Tina e embrulha de novo o `use` das estações (`W._t15`).
- Treinos abrem com `t15Ov(classe, html)` e usam `T15.ovKey(k, ev)` e `T15.ovTick(dt)`.
- `t15First(k, seguir)`: aviso de primeira vez, guardado em `dsb_t15`; textos em `T15CTX`.

## Quebra-cabeça (10.0, `src/games/quebra15.js`)

- `jgCut(img, cols, rows)` recorta a imagem em peças com pinos. `jgOpen(root, cfg, done)` abre a mesa e devolve `{ st, L, at, key, tick, close }`; `done({ frac, ok, n, err, hints, prod, auto })`.
- `cfg`: `img, cols, rows, title, brief, time (0 = sem relógio), parts, ghost (0–2), tut, cta, win`.
- `jgMesa(g, cfg, done)` liga o quebra-cabeça às provas de `humor7.js`: escolhe um roteiro coerente entre as peças de texto; cada parte sem cenário recebe a opção de menor encaixe.
- `jgArt(tipo)` pinta as cenas em 240×150. Prova nova: acrescente um tipo aqui.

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

## Variedade entre temporadas (13.0, `src/systems/*18.js`)

- Estado em `S.t18` (regra `rg`, objetivo `ob`, tramas `tr`, especiais `esp`, visita `vis`). Jogo salvo antigo não tem `t18` e segue sem regra.
- Nova regra: entrada em `T18R` (`f`: `c` clássica, `a` All Stars, `ca` as duas) e efeito em `t18Nota` (nota), `t18Pos` (lugar) ou `t18Vira` (virada do episódio).
- Novo objetivo: `T18O`, com `est()` devolvendo `[andamento, 1 | -1 | 0]`.
- Nova trama: `T18TR`, três encontros com três opções; o peso somado decide entre `fim.bom` e `fim.ruim`.
- Nova semana especial: `T18E`, com `abre(cb)`. Telas usam `t18Carta(o, cb)`, que faz fila e sorteia a escolha quando não há navegador.
- Teste: `RG=trono ESP=1 node tools/sim.cjs 1 0 x as nocine`.

## Hall da Fama arrumado (14.1, `flow4.js` e `canal10.js`)
- `snArruma()` roda uma vez (`dsb_hofv=15`) e renumera o Hall pela ordem de `ss`, por formato. Temporada sem campeã recebe `inc=1` e `sl=null`, e aparece como "Fita sem final" (`snLbl`; `snTag` dá "—"). Também remapeia `dsb_prod` (`p.sl`, `off`), `dsb_fran` (`t.sl`) e os saves (`S.sl`, `S.a19.pre.sl`). `snArruma(1)` força rodar de novo.
- `hofV` → `arq()`: o arquivo de fitas. Cada temporada é um estojo: `VT.X.part(it,"s"|"c")` (lombada e capa da promo, `it` vem de `VT.X.rep`) e uma contracapa com o palco (`palco`, `corpo` = figurino `shwPromoO(tema,k,k)`) e a ficha (`busto`, células por episódio a partir de `q.hr`). Ala `HT`, trocada por `CX.hofT(k)`. As artes vão para a fila `FRM` ([seletor, função]) e `HV` cancela uma fila velha. Estilos `.h23-*`. Palco e ficha ficam em `<details class=h23-x>` (abrem com um clique).
- **Desempenho da semana (14.5):** use sempre `LB[código]` (rótulo em português), `LBC` (classe da célula `.h`), `LBS` (uma letra) e `LBD` (descrição), definidos em `core.js`. Nunca escreva WIN, HIGH ou SAFE na tela.
- **Roupa da última participação (14.6):** `S.ul[id]` (gravado em `wdDress`) vai para `ul` na entrada do Hall; para desenhar uma queen do Hall use sempre `hofLook(q)` com `o2=null`. O encarte (`booklet`) não existe mais; o Histórico é `qHistV` com as classes `.h24*`.
- **Camarim Vermelho (15.0, camarim20.js):** no All Stars, `lsyn` abre o camarim antes do lip sync (`cvOk`, `cvAbre`, `cvFim`). Estado da temporada em `S.pol` (al, pm, li, mem, tr, mira, sab, cv, rx; descrito no topo do arquivo). A IA da vencedora decide com `cvDecide` (chamado em `asel`); `asout` chama `cvOut` antes de `elim`. Relação: `cvAff`/`cvAffD` (com você usa `S.rel`, entre queens `qlQv`/`qlQd`). Estilo de jogo: `cvEst` pelo temperamento. Teste: `node tools/test-camarim.cjs`; console: `cvTest("estado")`, `cvTest("pesos")`.
- **15.1:** `asout` volta a `gm('dock')` antes de `elim` (a cena da eliminação não roda em página cheia). Camarim: até 4 cenas da IA (`c.nb`), rota `cvRota`, painel `cvPainel` com esqueleto fixo e cache `el._h`. Prova principal nunca troca de jogo (`mg4Solve` só usa o original; `syGPlan` reordena provas seguidas com o mesmo jogo). Texto do júri por jogo: `cmG`/`cmL`/`cmP` (core.js).
- **16.0:** Delegação: `teamsScr`/`mx7TmRender`/`mx7TmSet`/`mx7TmDes` (musica7.js); com outra capitã, `MX7.tm.base` guarda a divisão dela e cada mudança vira sugestão avaliada em `mx7TmEval`; `p17Divide` só pergunta a postura e `p17Dif` tira a parte difícil de `S.mx7tm`. Edição: `src/games/edicao21.js` redefine `jgMesa`/`jgStrip` (clipes `ED21C/ED21K`, pontas `ED21P/ED21M`, combos `ED21X`, regras por prova `ED21R`, All Stars `ED21AS`). Variedade: `src/systems/provas21.js` envolve `pickEps` (família de motor ≤ 2, sem família seguida, memória `localStorage.dsb_prov21`); console: `pv21Ver()`. Salas: `assets/css/salas21.css`; Bastidores sem zoom em conversa (`u16Cam`).
- **16.1:** Novela das 9: `src/games/atuacao22.js` (`gNovela22`, roteiros `A22ROT`, personagens `A22PAP`, imprevistos `A22EV`, lacunas `{certa|d1|d2|d3}` via `a22Parse`) assume `GAMES.cena7`; `terror7` continua em `gCena7`. Notas em `S.mx7.notas` = memo/ritmo/decis/pers (nomes em `MX7NM`). Aula `novela22` envolve `a17Prova`. `pv21Custo`: mesmo jogo +70.
- **17.0:** Estúdio de Cinema: `src/games/estudio23.js` (`GAMES.filme23`, variante `o.v` = herdeiras/delegacia/planeta). Produções em `E23P` (roles com `cos` = peças de `OP` sobre o visual, `ov` = acessórios de `E23OV` desenhados no `top`), cenários em `E23SET` (`bg` parado, `fx` animado, `fr` móveis na frente). Cada cena recria o `world()` com o set; câmera por `camHold` (liberada em `camSolta`). Momentos: apres/tom/take2/tempo/expr/quim/memo/mono. Notas em `S.mx7.notas` = interp/tempo/expr/quim/memo/dest/adapt. Episódios novos empurrados em `EPOOL` com `_sy0`. Última produção em `localStorage.dsb_est23`.
- **17.1:** Castelo do terror em `E23SET.castelo` (usado pelo mundo de terror em humor7.js: `bg`/`fx`/`top`). `PV21OFF` (provas21.js) tira "Drag Família" do sorteio e troca por episódio de outra prova. `src/games/improviso24.js` (`gImpro24` em `GAMES.impro`): momentos oferta/plateia/congela/final, energia `g.en` com dreno após 1,5 s, nota `62*med+0.38*en+4*sk`, `S.mx7.notas` improv/plateia. `src/systems/lab24.js`: `lab24()` lista (`lab24Cat` a partir de EPOOL, MG4MX, MG4FIN), `lab24Temp` cria temporada de mentira (`S.lab=1`, slot 9), `lab24Go` roda com `#lab24x`, `lab24Fim`/`lab24Sai`; `mg4Best` não grava no laboratório. Botão em `KEYS` (videoteca9.js).
- **17.2:** `jgMesa` (edicao21.js) reescrito como quebra-cabeça: encaixes `ED21F` (t/r/e/b = formato+cor), SVG da peça em `ed21Peca` (corpo x 20–180, pino `ed21Down`, buraco `ed21Up`). A melhor combinação (força bruta sobre `cfg.fit`, até 4000) recebe os encaixes `s[0..N]`; as iscas erram um lado. `st.COL`/`st.s` expostos para robôs. Nota = 18 + 64·encaixes + 18·coerência relativa + talento − 12 por parte faltando. Mesmo contrato de `done(res)`.
- **17.3:** edicao21.js: temas `ED21T` (por `cfg.art`), peça 200×120 com custo (`cost` = base − desc pelo talento) e atributo (`a`, `pw` = q + bônus), coringa `x`, pedido `ped` (peso 2) e giro de verba. `todas()` enumera as combinações dentro de `ORC`; `pont(C).sc = 3·encaixes + Σ pw·W + 4·coe`; `BEST` = máximo; prod = 20 + 80·sc/BEST. `st.best()` para robôs. humor7.js: intensidade por `C7NIV` (fase "int" virou menu); comédia sem `.h7-mt`: `.h7-plat` (rostos, limiares de `zone()`) e `.h7-pz` (anel SVG, `anelS(T)`; clique chama `release`).
- **17.4:** `ed21Coach(chave, passos, fim, forçar, onde)` (edicao21.js): tutorial em passos {ic,t,v,d}, visto em `localStorage.dsb_tut17`, teclado em captura; pula com `navigator.webdriver` (exceto `window.__coachTest`). Na fita: `st.coach` pausa tick/teclas; botão `[data-ajuda]`. humor7.js: `H7TUT` + `h7Coach(g,k)` põe `g.coach` (palco, inter, anel, emo, int, fuga) e os ticks param enquanto vale. Coringa removido.
- **17.5:** `src/systems/tut25.js`: `TUT25[k]` (passos {ic,t,v,d}) para todos os MG4S menos humor/terror (`T25SKIP`); `t25Abre(k,vk,fim,forca)` usa `ed21Coach("g:"+k)` e põe `<i class=t25-blk hidden>` no `#m` (wblk pausa). Embrulha `gfxTutGo` (tutorial antes de liberar o jogo) e `mg4Show` (botão `.mg4i-tut`; cartões sem `watch` têm o onGo embrulhado). gamefx: o atalho do cartão ignora teclas com `.tut17` aberto. make7: `a7Match` virou cartela (`m.grid` 5×3, `m.pick(i)`, setas discretas, `p.kf` = KF), renderizada em `b.mini` quando `m.grid`. Demos `M4DEMO.comedia7/cena7/terror7` com `m4Cara`, `m4Anel`, `m4Cartas`.
- **17.6:** atelie7.js: `a7Penteadeira(steps)` monta `.a7-cam` (espelho `.a7-esp` com `.a7-luz`/`.a7-vidro`, bancada `.a7-mesa > .a7-it > span[data-k]` com `A7MESA`, cadeira `.a7-cad`); `b.step` marca header e bancada. `a7FacePaint`: `fm.zoom` (NZ 44, desce 5 px de grade) e `fm.sw` (balanço em px de grade, ox/oy senoidais; `fm._g` acompanha, então os alvos andam junto). `a7Trace(p)` {S:[{n,pts em Q}], tol, Tp, P, inv, sc, live} com `m.drag(x,y,dn)` (1 desce, 2 arrasta, 0 no ar, −1 solta) ligado em `b.mini` pelo `onpointer*` do canvas do rosto; resultado em `fm.cts` (pintado espelhado). `A7TR` mac/nar/man; `SW()`; `m.hint` vira `.a7-dica` no painel. KF base 0,88.
- **17.7:** make em tela cheia: `.a7.a7-mk` (`--ww` largura do cartão) sobrescreve `.at-box {height:min(100%,500px)}`; `.at-main` 2 colunas + linha da bancada; `a7Penteadeira()` só o espelho, `a7Mesa(steps)` (bancada + `.a7-cad`) vai como 3º filho de `.at-main`. `a7Trace` trocado por `a7Rub(p)` {Z:[{n,cx,cy,rx,ry,a}] em Q, r, rate, Tp, P, inv, sc, live(zonas, borrões)}: células por elipse com `v` (tinta), `m.fill()`, nota 0,45·células + 0,55·média − fora; `m.pronto()` (botão `[data-pr]` ou toque rápido no E). Face pinta `fm.ctz`/`fm.ctb` espelhados com 3 tons `CT`.
- **17.8:** contorno `a7Rub` trocado por `a7Liga(p)` {S:[[pts Q]], T, r, sc, live(linhas)}: pontos em sequência, anel `R=r0+(1-u/0,78)·r0·3,5`; nota tempo `tq` (±0,06 cheio) × posição `pq` (clique > r·2,2 ignorado; E = só tempo, pq 0,85); estouro em T·1,12 = 0. `A7TR` (mac/nar/man) por `con.d`; face pinta `fm.cts` espelhado. Layout `.a7.a7-mk{--ww:55%}`, rosto `clamp(200px,min(100vh-430px,32vw),470px)`; `m.hint` (uma frase) e `m.keys` → `b.teclas()` escreve em `p.a7-teclas` (faixa na base); `#uxk` oculto com `body:has(.a7-mk)`.
- **17.9:** na make (`c.face`) os filhos de `.at-main` ficam dentro de `.a7-palco` (1040×540, grid `420px 1fr` × `434px 74px 32px`), centralizado com `translate(-50%,-50%) scale(var(--k))`; `--k = min(W/1040, H/540)` por ResizeObserver em `.at-main` (`A7PALCO`, `b.ro` desligado no `a7Close`). Arraste no espelho: `(clientX − rect.left)·offsetWidth/rect.width − clientLeft`. Bloco CSS 17.7/17.8 do mx7.css substituído pelo bloco 17.9 (painel escuro, bancada com compartimentos, `.a7-anel` demo do contorno; círculos por radial-gradient porque pixel11.css zera border-radius).
- **18.0:** contorno fora do `a7FacePaint` (blocos `fm.ct`/`fm.cts` removidos; a nota não muda). `.a7-con .at-tw` 80×80 + `.a7-fth` `flex:none; object-fit:contain`. `lab24`: `LAB24CAT` + `lab24Tags(x)` (uma prova pode ter várias categorias; em "Todas" vai na primeira), `lab24C(c)`, menu "🧪 Galeria de provas". `src/render/sets26.js` embrulha `bgSet`/`fxSet`: `set26Tema(cfg)` pelo `cfg.set` ou título (atelie, make, novela, foto) desenha `SETS[k]` + `FX[k]`. `src/games/roteiro26.js` define `jgMesa` (a antiga virou `jgMesa21`): `RT26.TOM`/`RT26.REL` por modo (com/cena), tom da peça por hash do id/nome, `pont(C, ensaiada)` = força×(1,6 se a plateia quer) − 2,5 se detesta + junções (+3/0/−3, repetiu −1) + 4·coerência (`cfg.fit`) + 2 se ensaiada; `prod = 8 + 92·rel^1,35 + talento − 14·faltas`, rel entre a pior e a melhor fita que cabem na verba. Caderno em `localStorage.dsb_cad26`. Container `#h7.rt26h`.
- **18.1:** `src/systems/estilo26.js` (carregado por último): `OP.ms` (14 assinaturas) e `OP.mi` (força) no fim de OP, para não mudar os sorteios antigos; entram em `TABS` Rosto e `VIS`. `SIG26[a]` = listas preferidas (ws, wc, oc, ec, lc, et, cw, bw, ls, bl, ez, ft, op, ac, nk, er, gf, sh) + temperamentos `t`, regex `re` da persona e moda `m`. `sig26Apply(o,a,lv)` (nunca mexe em k, fs, ic, ns, fr; óculos 12%). Embrulhos: `gen` (assinatura sem repetir, níveis `SIG26LV`, `q.sg={a,lv,m}`), `reset` (Hall sem `ms` ganha só o estilo, semente pelo nome), `rnd`/`cust` (criadora, `sig26Vestir`), `wdTaste`, `wdBuild` (mantém ec/lc/et/cw se não `wdBad`), `m17Conta` (`sig26Match` em ws/wc/oc/op/ft/ac: ≥0,66 e fit ≥0,75 → +1+lv `idt=boa`; ≥0,66 e fit <0,7 → −3 `fora`; <0,2 a partir do ep. 3 → −2 `perdida`), `j17Fatos` (chaves `idBoa`/`idFora`/`idPerdida` em `J17G`, as duas últimas em `J17NEG`), `elim` → `sig26Evolui` (`syChr('estilo')`). `sig26Face(c)` chamado em `pxDraw` antes de `// ---- contornos ----` (só se `drag`, sem `_ec`/`_lc` do ateliê).
- **19.0:** `src/render/boneca27.js` (após estilo26): `HAIR27`/`FT27` = tamanho antigo de `OP.ws`/`OP.ft`; novos itens no fim; `OP.cp` (corpo) e `OP.al` (altura) em `TABS` Rosto. `ftBase27(f)` mapeia figurino novo para um antigo no `spr3`/`spr4` (boneco do mundo). `hair27(ws,ctx)` desenha as perucas novas com as mesmas mechas (`lock/curl/both`), chamado no `default` dos dois `switch(ws)` de avatar.js (`pxDraw` e `hairModel`), devolvendo `U`,`T`,`nb` (sem franja),`split` (bicolor: paleta `H2` da cor da sombra à esquerda),`deco` (pixels de enfeite); mecha com `alt:1` usa `H2`. `pxDraw` expõe `pxDraw.L={fin,REG,CHIN}`. `bon27(q,o2,md)` → dataURL 112×280 (cache `BONC`, ~30 ms): cabeça = `pxDraw.L` (REG 4/5/6/7 e 3 acima do queixo) em `OX=28`, `OY=SHY-49`; cabelo de trás e o que passa da moldura = `hairModel` rasterizado na boneca; esqueleto por `BT[cp]` (sw,b,w,h,t,a) e `al` (±8 px de perna); figurino por tabela `FS[ft]` (sk, pt, corset, sweet, glove, boot, tights, cape, fan, tails, train, sculpt, punk, neon, dark…); estampas `pat()` por `op`; contorno externo + linha interna entre peças (`Z`). Usada em ui4 (criadora), ui `det` (elenco) e `wdImg` (guarda-roupa, frente parada: classe `.bon`).
- **19.1:** `cp27(o)` (boneca27.js) decide o corpo (escolhido ou por hash de ws/wc/k/ft, pesando Curvilínea); `gen` sorteia `cp` com peso. `spr4` (body.js): `HW27[cp]` substitui `FEM_HW`, `SIDE_F` deriva de `SIDE_F0` (busto/quadril por corpo), `TH` engrossa a coxa (`thighR` e perna de frente), `base` das pernas abre no curvilíneo/volumoso; sombras de cintura (linhas 35–37) e brilho de quadril (40–41). Boneca: `H` 250, pernas `KY=AY-44`, `HIPY=KY-46`, `BT` mais ampulheta, perfil do quadril até `lx+t`, coxa inicial `LT0`.
- **19.2:** `bon27` não é mais usado nas telas (ui4, ui `det`, `wdImg` voltaram a `sprC`; CSS `.bon` removido). `spr4`: `PX27[cp]` = pixels inteiros de cada lado nas linhas 28–44 (`hw = n − 0,5`), `TH` (coxa) e `AR` (braço) por corpo, pernas da Volumosa em 12,5/19,5.
- **19.3:** `spr4` usa o `ft` real (FIT 20–25 com flags `corset`, `sculpt`, `studs`, `neon`, `lace`, `fringe`); `torsoCover` virou wrapper de `torsoCover0` com anatomia na pele (reg 3). `PX27` volumosa/atlética refeitos. Altura `o.al` aplicada no fim de `spr4` (copyWithin de 2 linhas na coxa, fora da pose sentada). `sig26FaceS` (estilo26.js) pinta a make no rosto de `spr3` (frente). `nov27(o)` (boneca27.js) sorteia cp/al e peças novas no `gen` e no elenco inicial; listas SIG26/WD6 com as peças novas no início. `hairPaint4`: perucas ≥ HAIR27 sem textura crespa (exceto cachos gigantes).
- **20.0:** `src/render/glam28.js`: `glam28Draw(o, view, fr, g)` usa `pose4` (pernas no quadro final; tronco/saia/braços/cabeça numa camada de repouso colada com `dy·2`, `up`, balanço `sx·2` nas linhas ≥ 64/72; altura `al` = ±3 px). `sprC` (body.js) devolve `glam28Canvas` (64×128, `_x2`, `width/height` = 32/64); civis = `glam28Up(spr4())`. Patch de `CanvasRenderingContext2D.prototype.drawImage`: 3 args → 32×64; 5 args → destino dado; 9 args → origem ×2 (desligado sem canvas, nas simulações).
- **20.1:** `glam28.js`: rosto com tabela `MS` de 16 estilos de make (brow/sh/lay/wing/lo/bl/lip/base/con) e `fs` mexendo em `FH`; `glam28Portrait(o, md)` recorta 56×56 da boneca (`_pt`, `_md`) e substitui o `pxDraw` das queens. Cabelo: `switch (ws)` com máscara por peruca, `front(sideTo)` respeitando `bg`, textura `T` com `wt`/bicolor, índices de cor `HCOL` (0-5 peruca, 10-15 segunda cor, 20-25 ouro, 30-35 destaque, 40-45 folha) e `TOP[x]` para os acessórios sentarem na peruca. `drawAcc` cobre ac 1-19, gf, er, nk; `drawHalo` (atrás) e `drawVeil`. Figurino: `nlE`, `crop`, `PCL`, `shS`; calças em `drawLegs`; `drawSkirt` por ft; `drawBackWear` (capa, cauda, leque) e `drawShoulders` (sh 1-4 e boá op 13). `SIG26[15]` + acessórios por assinatura; `nov27` menos agressivo e óculos raros.
- **20.2:** reversão das 19.0–20.1: removidos `src/render/boneca27.js` e `src/render/glam28.js` (tags no index.html e checks no package.json); body.js, avatar.js, art4.js, estilo26.js e wardrobe6.js voltaram ao estado da 18.1 (edições desfeitas em ordem inversa a partir do histórico). Mantidos os nomes trocados em core.js. As notas 19.0–20.1 acima são só histórico.
- **20.3:** `src/render/pecas27.js` (carregado por último, após estilo26): só as peças da 19.0. `HAIR27`/`FT27`, `nov27` (peças novas no elenco), `ftBase27`, `hair27(ws,c)` (perucas em mechas) e `enfeite27` (segunda cor e enfeites no boneco, chamado em `head5` depois de `hairPaint4`). Moldes 20–25 em `FITS` (body.js). Sem `OP.cp`/`OP.al`, `cp27`, boneca 19.0 nem glam 20.0.
- **21.0:** `src/render/cabelo28.js` (carregado por último): `peruca28(o,view)` devolve formas (fita, bola, poli) que `pinta28` rasteriza com luz; `acessorio28` faz o mesmo para `ac`; `cabelo28(o,view,W,H,map,inv,un)` → `{tr, fr, orelha, topo, acess}`, usado por `pxDraw` e `spr3` (avatar.js). Só queens: `o.civ` segue no desenho antigo (`hairPaint4`, `hair27`). `enfeite27` foi removido. Em `spr4`, `c28h`/`c28` controlam cabelo das costas, contorno e o preenchimento do vão do balanço (`vao` em `putHair`). `elenco28(L)` (pecas27.js) distribui perucas e acessórios no `gen` e no elenco inicial, com `LEVE28` e `PRESO28`.
- **22.0:** `src/games/oficina29.js`: `OFC` (cenas `sew`, `mk`, `ens`, `inv`, `sofa`), `ofUsa(k)` (chamado pelas estações), `ofV(n)`/`OFQ` (nota aplicada ao ganho), `meSit` e `me.of.st` (vai, senta, on, fecha, sobe). `src/render/leve29.js` carrega **logo após world.js**, porque o título é desenhado durante o carregamento: `lvPinta` (cache de brilhos), `lvFiltro` (boneco filtrado) e aquecimento dos quadros. `window.NOCAP=1` tira o limite de quadros para medir.
- **23.0:** `src/games/oficina30.js` (logo após oficina29): `OFC.foto`, `capa`, `petisco`, `som`, `ficha`; `ofGesto(k, f)` anima quadro, mural e porta; `ofUsa` aceita a cena como terceiro item em `OFAC`. `leve29.js`: `lvSpr` cria bonecos com orçamento de cerca de 9 ms por quadro (`LV29.lim`).
- **Mapa das explicações (23.0).** Uma voz (Tina), uma explicação por momento, um lugar para rever. Antes de criar outra, veja se o momento já tem dona:

| Momento | Quem explica | Quando aparece |
| --- | --- | --- |
| Werk Room | `T15PASSOS` (`tour15.js`), 8 paradas | História, episódio 1 |
| Regras da temporada | visita (História) ou vinheta de `show6.js` (Livre) | uma vez |
| Tipo de prova | `provas17.js`, 2 páginas e "Treinar antes" | primeira vez |
| Como jogar a prova | `TUT25` (`tut25.js`) | primeira vez; depois, botão no cartão |
| Equipe, passarela, julgamento, Bastidores, fim | `aula16.js` | História, episódio 1 |
| Look e confessionário | `aula17.js` | História, primeira vez |
| Treinos | `T23TR`, `t23Treina(k)` | só quando a jogadora pede |
| Rever tudo | `g9Guia(pg)`, página "Com a Tina" (`canal10.js`) | sempre |

- Gravação sem número na tela: `f19Rot` → "Temporada inédita"; `snTag` → "REC".
- **Sem celular (14.2):** não há `TOUCH`, controles de toque nem `@media` de tela pequena. Escreva só para teclado e mouse e para janela de computador.

## Produção e audiência (14.0, `producao19.js`, `audiencia19.js`)

- `dsb_prod`: produções (`seq` interno, `off` último número oficial de cada formato, `p[]`). `S.pid` liga o jogo salvo à produção. Não use `S.prod`, que é da reunião com a produção em `diretor16.js`.
- O número oficial (`S.sl`, `x.sl` no Hall) só é dado em `f19Lanca`. Sem número, `snLbl()` mostra "Produção #NNN".
- `dsb_hof` guarda só o que foi ao ar. `f19Segura`, chamado depois de `hof()`, move as entradas da temporada para `p.hof` até o lançamento.
- `dsb_fran`: reputação (`rep`) e registros das temporadas lançadas (`t[]`, com recepção, indicadores e dados de cada queen).
- Audiência: `a19Ep` roda em `nxt()` e na final (`crown`); `a19Fecha` calcula a recepção; `a19Dem` calcula a demanda All Stars.
- Teste: `node tools/test-franquia.cjs`.
