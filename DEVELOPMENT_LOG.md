# Registro de Desenvolvimento · Drag Superstar Brasil

Formato: o mais recente primeiro. Cada versão diz **o que mudou, por quê e como foi verificado**.

---

## 9.0.0 · O jogo ensina a jogar: modos, pauta, Werk Room com norte e cartões 1-2-3-4 (2026-12-20)

Pedido do usuário: uma pessoa que nunca jogou se perdeu. Eram muitas informações ao mesmo tempo, tutoriais que descreviam sem ensinar e uma Werk Room sem objetivo claro. Nenhuma mecânica saiu; mudou o jeito de apresentar. Tudo novo está em `src/systems/guia12.js` e `assets/css/guia12.css`, carregados por último e embrulhando funções que já existiam.

**Diagnóstico (jogando como novata):** ao abrir a temporada, a Werk Room começava com um pedido de ajuda (pop-up) por cima de tudo, sem dizer o que fazer nem para onde ir. A passarela não deixava claro que era preciso apertar E. Os cartões das provas diziam o objetivo e as teclas, mas não o contexto nem o que vinha depois.

**Dois modos** (`S.modo`)
- Antes de escolher a queen: **Modo História** (recomendado; vem marcado para quem ainda não tem save nem Hall da Fama) ou **Modo Livre**. A escolha fica lembrada (`dsb_modo`).
- Os dois usam a mesma competição, as mesmas queens e as mesmas provas. All Stars e saves antigos contam como Livre.
- No História, os imprevistos entram aos poucos. No episódio 1 não há pedidos de ajuda, eventos entre queens, perguntas nem eventos da produção. No episódio 2 entram conversas e pedidos. Barracos, pactos e eventos da produção chegam do 3º em diante.

**Pauta da produção (missões)** (`S.g9`)
- São 18 tarefas curtas em 5 etapas, que avançam com o que a pessoa faz de verdade:
  1. Conhecer o programa: andar, falar com uma queen, puxar papo, ver os talentos, achar a porta.
  2. Primeiros desafios: Mini, prova principal, pose na passarela, jurados.
  3. Concorrentes: amizades, laço, rival.
  4. Estratégia: ensaio ou glam, energia.
  5. Competição avançada: track record, ficha da nota, acordos, Guia.
- Cada etapa completa rende +5 de moral.
- O painel é discreto, no canto da Werk Room: uma linha com a tarefa e a próxima ação. Um toque abre os detalhes (por que importa, progresso, recompensa).
- Quando a tarefa pede um botão da barra de baixo, esse botão pisca. Quando pede um lugar, uma seta em pixel aparece sobre ele (queen mais perto, porta, tablado, sofá).
- Tarefa cumprida mostra uma chamada "● AO VIVO · ✔ PAUTA CUMPRIDA" no canto, uma de cada vez.
- Seis extras opcionais, nos dois modos: aliança, fliperama, investigar sabotagem, arara, estudar rival, Diário.

**Werk Room com norte**
- Ao entrar em cada episódio, a Tina Claquete dá o recado do dia: onde você está, o que vem (Mini e prova principal), quantas ações ★ restam e uma dica do momento (energia baixa, rival, ensaio).
- O recado espera a cartela do episódio e qualquer pop-up aberto. Some ao andar, em "Entendi" ou sozinho.
- **O que fazer aqui** (tecla M ou botão na pauta) separa as atividades em Competição (porta, tablado, penteadeira, sofá, fliperama), Social (cada queen com o clima da relação e "Ir falar") e Informações (painéis e Guia).
- "Ir até lá" leva a queen até o móvel sem gastar ação.
- Enquanto o recado ou o mapa estão abertos, nenhum evento nem pergunta aparece por cima. Eles esperam.

**Cartão de cada prova no padrão 1-2-3-4** (todas as provas, lip syncs, Sala de Jogos e duelos)
1. O que está acontecendo: texto próprio de cada prova.
2. O que você precisa fazer: o objetivo e as regras.
3. Como fazer: a demonstração e as teclas.
4. O que acontece depois, conforme de onde o jogo veio: Mini, prova principal, lip sync, final, treino ou duelo. Junto vêm "o que conta na nota" e uma dica de como ir bem, próprias de cada prova (comédia, roast, atuação, terror, costura, make, makeover, canto, coreografia…).

No desktop, o cartão tem duas colunas e o botão Começar fica sempre visível. Em tela baixa, o resto rola por trás dele.

**Passarela**
- Antes do desfile entra um cartão: tema, objetivo, o que conta e a pontuação (no ✖ +8; perto +5/+2; longe −3), com demonstração.
- Na sua vez, um comando grande fica no canto: "[E] POSE QUANDO OS PÉS COBRIREM O ✖". Ele fica verde, com "AGORA!", no ponto certo.

**Guia oficial** (`src/screens/canal10.js`)
- O guia passou de 9 para 15 capítulos, na ordem de uma temporada. São novos: Primeiros passos, Provas de palco, Provas de criação, Passarela, Sua queen (ações, energia, moral, fama, ensaio e glam) e Track record.
- Abre pelo 📖 no alto da tela durante a temporada, e "voltar" leva de volta à Werk Room.

**Verificação**
- Novata no navegador, em 1280×720 e 390×844: a pauta avançou de "andar" até "porta" só com as ações pedidas. O recado não cobre a cartela. A seta aparece sobre a porta. Mapa, Guia, cartão e comando da passarela foram conferidos em captura.
- Cartões em 1280×600, 1366×768 e 390×844: o Começar fica sempre à vista. Em 1366×768 o cartão cabe inteiro.
- 6 temporadas rápidas e 4 com cinemáticas: stuck 0, erros {}, 10 coroas.
- Invariante em todos os episódios. Flowtest de eliminação e de coroa completos.
- Robô de QA sem erros de JS.

## 8.0.2 · "Como jogar" sempre visível e espelho explicado (2026-12-20)

Pedido do usuário: os tutoriais antes dos desafios não apareciam, a costura não avisava que dá para usar as setas, e a Coreografia Espelho confundia.

- **Por que o tutorial sumia:** o cartão "Como jogar" fechava com E, espaço ou Enter 0,35 s depois de abrir. Quem vinha apertando Enter para passar os diálogos fechava o cartão sem ver. Agora ele só fecha com um toque novo, depois de 1 s; Enter segurado não fecha.
- **Regras e teclas sempre:** o cartão completo (regras, demonstração e teclas) aparece em todo desafio, não só na primeira vez. Antes, da 2ª vez em diante as regras ficavam atrás de "Ver regras". Vale também para a Sala de Jogos e a Transformação em Dupla.
- **Coreografia Espelho:** nas rodadas com moldura prateada, uma faixa explica a regra enquanto a rodada dura (◀ vira ▶, ▶ vira ◀, ▲ e ▼ não mudam). Cada passo da coreógrafa mostra embaixo a tecla que vale para você, e ela diz "Estou de frente pra você: o meu ◀ é o seu ▶". As regras do cartão foram reescritas no mesmo sentido.

**Verificação:** os 32 desafios abrem com o cartão completo; na costura e no espelho, Enter rápido e Enter segurado não fecham o cartão, e um toque novo depois de 1 s fecha; a rodada espelho conferida em captura; robô de QA por 200 s (48 telas, nenhum erro de JavaScript); coroação completa; 4 temporadas simuladas sem travar.

## 8.0.1 · O nome das ações da Werk Room voltou (2026-12-20)

Pedido do usuário: ao chegar perto de um objeto da Werk Room, não aparecia mais o que ele faz (treinar, investigar etc.).

- Causa: na 4.7, para tirar a dica de controles que aparecia sozinha, a faixa `#whint` foi escondida inteira (`tv8.css`). Junto sumiram o nome das ações e os avisos de eventos.
- Agora a faixa aparece só quando há algo útil: a ação do objeto mais perto ("E · 🔍 Mesa de costura · investigar sabotagem") ou um aviso/evento. A dica genérica de controles continua fora.

**Verificação:** a queen levada até cada um dos 12 objetos da Werk Room em 1280×720 e 390×844: a faixa mostra a ação de cada um, embaixo da cena, sem erros.

## 8.0.0 · Jogabilidade, desafios, bugs e equilíbrio competitivo (2026-12-20)

Pedido do usuário: corrigir o desafio de roteiro/improviso, a ficha que não rolava, a make, a pergunta final, a drag "voando" na Grande Final, o "você" quebrado, dar peso real à trajetória, auditar contraste e numeração das temporadas, e testar tudo.

**Trajetória com peso real** (`src/data/core.js`, `src/systems/season.js`, `src/systems/scorecard.js`)
- Saiu o "elástico" que tirava pontos de quem vencia e dava a quem ia mal (−1,1 por vitória recente, −2,5 por vitória extra, +2,5 por bottom extra).
- Entrou a média por semana disputada: vitória 3, top 1,5, salva 0, low −1, bottom −2; sobreviver ao lip sync devolve 0,5. A média começa puxada para zero (duas semanas "fantasmas"), então duas vitórias seguidas não valem uma temporada inteira, e quem disputou mais semanas não ganha por isso.
- Crescimento: as duas últimas semanas acima das anteriores dão até +2,8, a partir da 4ª semana. A queda não conta duas vezes: já pesa na média.
- O lip sync e a decisão do 4º lugar usam a mesma conta (antes usavam os pontos acumulados).
- A ficha mostra "Trajetória", "Crescimento", "Forma da semana" e "Imprevisto do dia". Saves antigos continuam abrindo a ficha.
- Medição (50 temporadas simuladas): a queen com mais vitórias (2+) fica fora da final em 20% das temporadas (antes 70%). A coroa fica com a melhor trajetória da final em 36% (antes 40%): a final continua aberta. Os quatro perfis pedidos, em 6 semanas, recebem por semana: 3 vitórias + 2 tops +4,8; 0 vitórias + 5 tops +3,0; a virada (lows e bottoms, depois top e vitória) +2,6, sendo +2,8 só do crescimento; 1 vitória com 2 bottoms −0,2. O imprevisto do dia (±5) e a nota do desafio continuam pesando mais, então zebras seguem possíveis.

**Roteiro de comédia e improviso** (`src/games/humor7.js`)
- 5 peças com sentido narrativo (4 na mini): Premissa, Voz, Desenvolvimento, Clímax e Desfecho. O humor sai do clímax e a estrutura sai do desenvolvimento; ritmo, adereço e improviso saem da história pronta (antes eram mais 4 escolhas soltas).
- Quadro de produção com cartões de cena: cada peça escolhida entra no roteiro, e cada opção mostra o que ela liga (✓) ou quebra (✗) com o que já foi escrito. Uma linha-guia explica cada etapa.
- A tela não pisca mais: passar o mouse ou usar as setas só troca o destaque. Antes, a tela inteira era redesenhada a cada movimento.
- Nenhuma opção é a certa: a segura dá coerência, a ousada só rende se a voz aguentar o tom, e arriscar dá criatividade.
- Nota: Coerência, Desenvolvimento, Criatividade (nova), Originalidade, Impacto, Adequação, Timing, Improviso, Persona × talento.
- No celular, o quadro não passa mais da tela: a caixa rola por dentro e as opções aparecem antes do roteiro.
- Novela, terror e as respostas ao imprevisto da plateia também deixaram de redesenhar a tela a cada seta.

**Ficha de avaliação:** rola até o fim em qualquer tela. A causa: o `#pause` é uma grade cuja linha crescia com o conteúdo, então o limite de altura do cartão nunca valia. Agora a linha tem altura máxima e só o corpo da ficha rola.

**Make** (`src/games/atelie7.js`, `src/render/avatar.js`): a make é feita no próprio retrato da participante, o mesmo das fotos de perfil (rosto, olhos, nariz, peruca, proporções). Base, sombra, contorno, delineado, cílios, batom e brilho são pintados sobre esse retrato, na grade de pixels dele. Os alvos das etapas foram levados para os olhos e bochechas do retrato, e os óculos saem durante a make. O retrato aceita cores livres de pele, sombra e batom (`_k`, `_ec`, `_lc`) só quando a make pede; os retratos normais não mudam.

**Conquiste o Brasil (final)** (`src/render/avatar.js`, `src/games/mg4.js`): não existe mais resposta certa escondida no humor da Tina. Cada tom (engraçado, sincero, shade, ousado) vale pelo quanto combina com quem responde: temperamento 40%, o atributo que sustenta o tom 30%, o que a pergunta pede 20%, trajetória 10%. Repetir o tom cansa, responder rápido soa espontâneo, e a reação diz por que funcionou. A nota continua entrando no placar da final.

**Drag voando na Grande Final** (`src/games/musica7.js`): a formação "Descer na plateia" punha a queen em y=150, além da beira do palco (y≈138), desenhada por cima da plateia. Agora ela fica na beira do palco, e a opção passou a se chamar "Boca do palco".

**Textos e acentos**
- O "você" da conversa com a Madame herdava a sombra preta do título e ficava borrado: a etiqueta tem fundo próprio e sem sombra.
- A fonte de pixel dos letreiros não tinha acentos nem F, J, Q, X, Y, Z (viravam espaço; por isso os letreiros tiravam os acentos). Ganhou essas letras, pontuação e acentos (agudo, grave, circunflexo, til, trema, cedilha), e os letreiros voltam a mostrar "Ê", "Ã", "Ç".
- Varredura: nenhum texto com codificação dupla (mojibake), e o `index.html` declara UTF-8.

**Contraste:** varredura automática de todas as telas de jogo (texto da página e texto desenhado no canvas). Achados e corrigidos: a ficha de resultado do humor (texto marrom sobre o fundo escuro que a 7.0 pôs) e as estrelas vazias das fichas do ateliê. O texto do canvas tem contorno escuro e passou.

**Numeração das temporadas** (`src/systems/flow4.js`, `src/screens/videoteca9.js`)
- Uma temporada nova recebe o menor número que ninguém usa no mesmo formato (Hall da Fama e saves). Temporada abandonada não deixa buraco, e nada se repete.
- Migração única: as entradas antigas do Hall sem número fixo ganham um. Ficam com o número que já mostravam se ele estiver livre; se ele já estiver em uso, pegam o menor livre (antes podiam aparecer duas "Temporada 1").
- A fita "Temporada Inédita" mostra o mesmo número que a temporada vai receber. Números já dados nunca mudam.

**Verificação:** `npm run check`; 12 temporadas simuladas (8 rápidas + 4 com cenas): nenhum erro, nenhuma travada, 12 coroações, sem jogo repetido; invariante das eliminações em 42 episódios; fluxos de eliminação e de coroação; roteiro funcional (77 itens) em 1366×768, 1280×600 e 390×844; robô de QA por 5 minutos (31 telas, nenhum erro de JavaScript); comédia e roast jogados no navegador (o cartão não é recriado ao passar o mouse nem com as setas); make jogada do começo ao fim com os alvos conferidos em captura; ficha rolando até o fim nos 3 tamanhos; final no palco conferida em 1280×720 e 390×844; numeração testada com Hall antigo, save em outro slot e All Stars.

## 7.0.0 · Tudo em pixel art (2026-12-20)

Pedido do usuário: pixel art em todos os elementos do jogo (não um filtro por cima), minigames refeitos, maquiagem com a boneca do jogo, cenas como transmissão de reality, barras e pop-ups de videogame e uma campanha própria por temporada, sem cortina nem brilho. Regras, cálculos, valores, saves e progressão não mudaram.

**Ícones:** uma fonte colorida própria (`assets/fonts/dsb-icones.ttf`, 258 desenhos de 16×16 para 397 símbolos) troca todos os emojis do sistema, inclusive dentro dos canvas. Os desenhos ficam em `tools/icones.txt`.

**Interface** (`assets/css/pixel11.css`, `src/screens/pixel11.js`): uma moldura única de pixel para painéis, menus, pop-ups, avisos e minigames. Barras segmentadas por faixa (alta, média, baixa), com "exausta", "abalada" e "apagada" quando o valor é crítico e animação quando muda. Desfoques e sombras macias saíram de todas as folhas.

**Minigames:** os 15 jogos rápidos acontecem num fliperama, com letreiro e cor próprios e a boneca da jogadora reagindo a acertos e erros. Bancadas, cronômetros, medidores e cartão de resultado seguem a mesma moldura. Na maquiagem, o rosto realista virou uma boneca em pixel de 96×96.

**Promo** (`src/systems/campanha11.js`): 12 campanhas com cenário, composição, poses e letreiro próprios.

**Cenas:** todo fundo é pintado na grade de pixels, e os degradês de canvas saem em faixas de cor. Quando o plano tem título grande, a Werk Room recolhe o letreiro e o mural, para não haver texto sobre texto.

**Corrigido no caminho**
- No celular, as barras de energia, moral e fama tinham largura zero: os botões ocupavam todo o espaço.
- `tools/serve.py` recusava conexões com dois navegadores abertos (fila de 5; agora 128).
- O robô de QA ignorava erros que as cenas capturam e só mostram no console. Agora eles contam como falha.

**Verificação:** check; 6 temporadas simuladas; invariante das eliminações; eliminação e coroação; roteiro funcional em 1366×768, 1280×600 e 390×844; robô de QA; maquiagem jogada até o fim; capturas das cenas, dos jogos, das 12 capas e dos painéis.

## 6.0.0 · O canal inteiro: a identidade da videoteca em todas as telas (2026-12-20)

Pedido do usuário: levar o visual do menu 5.0 para o jogo todo, tirar a escolha manual de tema, pôr uma seta de voltar fixa e acabar com botões repetidos. Regras, saves, requisitos e registros não mudaram.

**Nova temporada**
- A prateleira tem uma fita só para escolher: "Temporada Inédita", lacrada. As 12 edições continuam na estante, como vitrine.
- Ao começar, um foco corre pelas lombadas e para na fita sorteada, que se revela. As três últimas que foram ao ar ficam fora do sorteio, como antes.
- Saiu o botão "Trocar elenco" do menu. O elenco ainda pode ser trocado na tela de escolha da queen.

**Navegação**
- Seta de voltar fixa no alto à esquerda em toda tela interna; a mesma seta nos painéis, no menu das queens e nos ajustes. Esc faz o mesmo.
- Os "Voltar" e "Menu" do fim das páginas saíram. Configurações fica só na engrenagem; a trilha, só em Ajustes > Som; Zerar, só em Ajustes > Geral.

**Telas refeitas**
- Hall da Fama: retrato emoldurado da campeã, galeria de campeãs, recordes e arquivo por temporada. Ficha da queen com retrato e trajetória.
- Conquistas: estante de insígnias em pixel (disco, roseta, TV, taça, medalha), versão apagada com cadeado, painel de requisito e progresso, aviso animado ao desbloquear.
- Como jogar: guia do participante em 9 capítulos, com abas, ilustração e ← →.
- Ajustes: menu azul de televisão, com volume em blocos.
- Zerar, Minhas músicas, Modo Madame e fliperama ganharam composição própria.
- Elenco, criação de queen, All Stars, fim de temporada, HUD, painéis, equipes, ateliê e controles de cena seguem as mesmas peças.

**Sistema visual** (`assets/css/canal10.css`): títulos viram letreiro de pixel nas fontes das capas; amarelo é a ação principal, violeta a secundária, bloco branco o item selecionado. Vinhetas próprias ao abrir Hall, Conquistas, Guia e Músicas.

**Verificação:** check; 6 temporadas simuladas sem erro nem jogo repetido; invariante das eliminações; eliminação e coroação completas; roteiro funcional (seta, Esc, botão repetido, estouro lateral, roleta, conquista, save) em 1366×768 e 390×844; robô de QA. O som e a fluidez em placa de vídeo real não foram medidos.

---

## 5.0.0 · A videoteca: o menu virou uma TV dos anos 2000 (2026-12-20)

Pedido do usuário: ligar uma televisão e navegar por um catálogo de temporadas, sem usar a TV como enfeite do menu antigo. O menu foi refeito do zero.

**Direção de arte**
- A tela inteira é o tubo da TV, sem moldura. Desligada, o vidro reflete a sala (janela, abajur, peruca no manequim).
- Ligar (clique ou qualquer tecla): ponto de luz, chuvisco, barras de cor e a marca do programa. Dura 4,3 s e qualquer tecla pula.
- Cada fita focada sintoniza o cenário dela no fundo, com "CANAL 05" e um sopro de estática.

**Catálogo**
- Quatro prateleiras: Continuar (saves), Novas temporadas (12 edições e o Zapping surpresa), Reprises (temporadas do Hall da Fama, com encarte e colocações) e Especiais (All Stars, Modo Madame, Crie sua queen).
- As fitas ficam de lombada; a que está em foco gira em 3D e mostra a capa.
- Cada edição tem letreiro, paleta, composição, sinopse e elenco próprios. Tudo é desenhado em pixel por código.
- Iniciar: a capa enche a tela, o sinal falha, entra a vinheta da temporada com o elenco e uma assinatura musical.

**O que muda no jogo**
- A fita escolhida define o tema (`S.thm`) e o elenco. Antes os dois eram sorteados; o sorteio continua no Zapping surpresa e o elenco pode ser trocado.
- Ao terminar, o tema vai para o Hall da Fama (`th`), para a reprise usar a mesma capa. Saves antigos continuam valendo.
- Aviso antes de gravar por cima da fita 1 quando as três estão ocupadas. Apagar pede confirmação no próprio botão.

**Navegação:** setas ou WASD, Enter, mouse, roda do mouse e toque. "Reduzir movimento" desliga vinhetas e transições.

**Código:** `src/screens/videoteca9.js` (último módulo, chama `title()`) e `assets/css/videoteca9.css`. Saíram `pxCover`, os remendos de `title` em `madame.js`, `ui4.js` e `pixbg8.js`, e o CSS do menu antigo.

**Testes:** check, sim 6 (0 erros), invariante 4, flowtest elim e crown, robô de QA (200 s, 28 telas, sem erros), roteiro do menu (28 verificações: teclado, três fitas, fita danificada, save antigo, especiais, desligar, sem movimento) e capturas em 1366×768, 1280×600 e 390×844.

## 4.8.0 · Painéis orgânicos (2026-12-20)

**Correção de um erro da 4.7:** o arredondamento de `tv8.css` nunca apareceu. `game.css` tinha `*{border-radius:0!important}`, que anulava tudo. O `!important` saiu; agora os cantos arredondados valem no jogo todo. O fundo listrado dos painéis também era bug (`background-size` em `ui4.css` com uma camada a menos).

- **Amizades:** a grade virou uma roda. Você fica no centro e cada queen está presa a um cordão de luzinhas em pixel; quanto melhor a relação, mais perto ela fica e mais luzes acendem. Ao tocar numa queen aparecem também os laços dela (azul = amiga, laranja = rival).
- **Barras:** tubo arredondado com brilho; amizade e paquera viraram fileiras de corações em pixel.
- **Desempenho:** energia, moral e fama em anéis de luzes; habilidades com ícone e a mais forte em ouro; narrativa em quatro cartões.
- **Acordos:** um cartão por acordo, com rostos, prazo e botão. **Diário:** termômetro com rostos. **Trajetórias:** contas redondas.
- **Menu da queen:** corações, categorias em pílula e ações legíveis (o requisito fica embaixo).
- Arquivos: `src/screens/paineis8.js`, `assets/css/paineis8.css`. Nenhuma regra de jogo mudou.
- Testes: check, sim 6, invariante 4, robô de QA (200 s, 42 telas, sem erros), capturas em 1366×768 e 390×844.

## 4.7.0 · 2026-12-19 · Cara de reality show, capa da temporada e interface orgânica

### O que mudou

**Entrada das queens no Werk Room de verdade** (`pixbg8.js`)
- Pedido do usuário: o cenário anterior parecia um camarim com espelhos e não combinava com o Werk Room do jogo.
- Agora é o mesmo salão do jogo, visto de frente:
  - letreiro neon "WERK ROOM" sobre a porta;
  - mural "ELENCO" com fotos, sofá rosa, araras de roupa coloridas, fliperama, ring light, plantas em vasos dourados e globo de espelhos;
  - piso de ladrilhos roxos e tapete rosa com borda dourada até a porta.
- Fonte de pixel própria 3×5 (`PXF`, `pxText`) para placas e letreiros.

**O que ainda não era pixel**
- Sombra das queens em degraus de pixel (`cShadowPx`, em `cine.js` e `show6.js`).
- Cones de luz, partículas e os fundos antigos do palco, da bancada, do lip sync e dos closes (`shwBgShow`, `cBgStage`, `cBgVoid`) agora são rasterizados na grade de pixels.
- Faixa de nome no estilo de legenda de TV, em blocos de pixel: ponta em degraus, filete dourado, subtítulo numa barra escura e entrada em cortina.

**Cara de reality show**
- Selo do canal na faixa preta de cima de toda cena: coroa, "DSB", "● AO VIVO" piscando (ou "ESTREIA" na promo) e "T1 · EP 2".
- Letreiro de notícias correndo na faixa de baixo, com a temporada, as queens na disputa e "FICA E BRILHA!".
- Vinhetas de TV com faixas diagonais e a logo: "NO AR" no começo do episódio e "PASSARELA" antes do desfile da Madame.
- O plano do palco deixou de repetir "● AO VIVO", que agora fica no selo.

**Capa da temporada**
- O último plano da promo virou um pôster: moldura dourada com cantos, logo com coroa, fita com o tema, selo "ESTREIA", número da temporada e o lema.
- A mesma capa aparece no save da tela inicial (`pxCover`). Ela é desenhada a partir de `S.promo`, que já fica no save.

**Pop-up de ajuda removido**
- A faixa "WASD/setas · E interage" não aparece mais sozinha ao entrar no Werk Room. As instruções continuam em "Como jogar".

**Interface mais orgânica** (`assets/css/tv8.css`, carregado por último)
- Botões arredondados, com brilho e animação ao passar o mouse.
- Barra inferior de vidro escuro, com abas arredondadas e medidores em pílula.
- Painéis (Amizades, Desempenho, Trajetórias, Acordos, Diário) com cantos de 20 px, entrada deslizando, cabeçalho de legenda de TV e cartões suaves.
- Rótulo do episódio com ponto vermelho de "ao vivo".

### Como foi verificado
- Capturas da entrada, da promo, da capa, das vinhetas, do palco, dos painéis e da tela inicial com a capa no save, sem erros de JS.
- `npm run check` OK.
- Simulações: `sim 6`, `sim 4 0.3` e `sim 3 nocine`. Todas as temporadas coroadas, 0 travadas, 0 erros, sem violações.
- `test-invariant 4` OK.
- Flowtest de eliminação e de coroação sem erros.
- Robô de QA por 240 s e por 150 s, nenhum erro de JS.

---

## 4.6.0 · 2026-12-19 · Cenários em pixel art na promo e nas entradas

### O que mudou

**Tudo em pixel** (`src/render/pixbg8.js`, novo)
- Pedido do usuário: o jogo é em pixel, então os cenários também devem ser, e eles estavam simples.
- Os fundos são desenhados numa tela pequena e ampliados sem suavização, no mesmo tamanho de pixel das queens.
- O sombreamento usa pontilhado (dithering) entre os tons.
- Os cenários da promo (arco, escada, pedestal, cortina, moldura, leque) e os brilhos também foram para a grade de pixels.

**12 ambientes detalhados, um por tema**
- Galáxia: nebulosas, planeta com anel, lua, estrelas cadentes, plataforma de vidro com grade.
- Realeza: colunas caneladas, cortinas de veludo, lustre com velas, mármore xadrez e tapete vermelho.
- Heroínas: cidade com janelas acesas, retícula, holofote varrendo o céu, explosão de quadrinho, terraço.
- Hollywood P&B: luz de persiana, refletores em tripé, câmera de cinema, cadeira de diretor, grão de filme.
- Discoteca: parede de lantejoulas, globo espelhado com raios girando, caixas de som, pista que troca de cor.
- Anjos e Demônias: céu com nuvens e portão dourado de um lado; rochas, rachaduras de lava e chamas do outro.
- Circo: lona listrada, bandeirinhas, plateia, trapézio, picadeiro de serragem.
- Sereias: raios de luz, colunas afundadas, corais, algas balançando, peixes, bolhas, areia com estrela-do-mar.
- Neon 80: sol listrado, montanhas em contorno neon, palmeiras, grade correndo.
- Jardim: árvores em camadas, arco de rosas, fonte, cogumelos brilhantes, vagalumes, caminho de pedras.
- Carnaval: arquibancadas com público, leques de plumas gigantes, varais de lâmpadas, fogos, confete, avenida.
- Veludo e Veneno: parede damasco, janelas góticas com luar, estantes de venenos, candelabros, fumaça rasteira.

**Werk Room das entradas**
- Papel de parede em losangos, trilho de luz e rodapé almofadado.
- Penteadeiras com espelho e lâmpadas, maquiagem, cabeças de peruca e pincéis.
- Araras de roupa nas pontas.
- Estrela neon que pisca sobre a porta, com lâmpadas correndo em volta.
- Piso xadrez encerado com reflexos.
- Também vale para as cenas de drama que usam o Werk Room.

**Outros**
- O fundo da moldura dourada agora é de veludo, com luz no centro.
- Versão nos scripts do `index.html`: `?v=4.6.0`.

### Como foi verificado
- Galeria com os 12 temas e a entrada em 1366×768 e em 390×844 em pé, sem erros de JS.
- Custo por quadro em 1080p: de 0,5 a 3,6 ms.
- `npm run check` OK.
- Simulações: `sim 6`, `sim 4 0.3` e `sim 3 nocine`. Todas as temporadas coroadas, 0 travadas, 0 erros, sem violações.
- `test-invariant 4` OK.
- Flowtest de eliminação e de coroação sem erros.
- Robô de QA por 240 s, 62 telas, nenhum erro de JS.

---

## 4.5.1 · 2026-12-19 · Começo da temporada na ordem certa e promo com cenários

### O que mudou

**Ordem do começo da temporada** (`show6.js`)
- Antes, a "Abertura do episódio" (palco, bancada e convidado) tocava logo depois da promo e parecia um desfile antes das entradas.
- Agora a temporada começa assim: Promo → **Como funciona** → Entradas das queens → Werk Room.
- **Como funciona** é novo: 3 planos com a Tina Claquete explicando as provas, o julgamento e o Lip Sync (`SHW_RULES`, `shwShRules`).
- No começo de cada episódio fica só o título (`shwOpenShots`).
- Palco, bancada e convidado especial (`shwMainShots`) tocam junto com o desfile da Madame, na abertura da passarela, depois das provas.

**Promo com ambientes e poses** (`show6.js`)
- Cada cartão da promo tem um cenário diferente, que gira entre seis tipos (`SHW_SETS`, `shwSetBack`/`shwSetFront`):
  - arco de lâmpadas;
  - escadaria;
  - pedestal;
  - cortina de veludo drapeada com bambinela e franja;
  - moldura dourada;
  - leque de plumas.
- Brilhos animados nos cartões.
- Poses variadas.
- O confete e as pétalas do fundo crescem com o tamanho da tela.
- Correção: a escala das queens agora considera a altura do cenário (pedestal ou escada), então ninguém sai cortado.
- Correção: o jurado da direita não é mais cortado no plano aberto do palco.

**Servidor de desenvolvimento sem cache** (`tools/serve.py`, `package.json`)
- `npm run dev` agora roda `tools/serve.py`, que manda `Cache-Control: no-store`.
- Motivo: o navegador estava mostrando a promo antiga, guardada em cache.
- Os scripts e CSS do `index.html` agora carregam com `?v=4.5.1`, para o navegador descartar as cópias que já tinha guardado. **Toda vez que a versão subir, trocar esse número.** O `tools/harness.cjs` ignora o `?v=`.

**Simulador** (`tools/sim.cjs`)
- A checagem "Madame antes das provas" agora ignora as cenas de veredito (`dsave`, `dxout`, `elim`).
- Motivo: essas cenas chegam adiadas pelo flow4, depois que o número do episódio já avançou, e geravam falso positivo.

### Como foi verificado
- Capturas de todos os planos (promo, como funciona, entradas, palco e desfile da Madame) em 1366×768, 1280×600, 900×700 e 390×844 em pé. Nenhuma queen cortada, nenhum erro de JS.
- `npm run check` OK.
- Simulações: `sim 6`, `sim 4 0.3`, `sim 4 nocine` e `sim 6 0.3`. Todas as temporadas coroadas, 0 travadas, 0 jogos repetidos, sem violações.
- `test-invariant 4` OK.
- Flowtest de eliminação e de coroação sem erros.
- Robô de QA por 300 s, 79 telas, nenhum erro de JS.

---

## 4.5.0 · 2026-12-19 · Promo temática, Madame só depois das provas e rosto orgânico na maquiagem

### O que mudou

**Promo da temporada temática** (`show6.js`)
- Cada temporada sorteia 1 de 12 temas, sem repetir os 3 últimos: Galáxia de Lantejoula, Realeza de Ouro, Heroínas do Brilho, Hollywood em Preto e Branco, Discoteca de Purpurina, Anjos e Demônias, Circo de Luxo, Sereias do Abismo, Neon 80, Jardim Encantado, Carnaval de Ouro e Veludo e Veneno. Os nomes, lemas e looks são todos originais.
- Na promo, o elenco inteiro veste o figurino do tema (`shwPromoO`). Modelo, estampa, cor e adereço giram pela posição de cada queen, então o grupo combina sem ficar uniforme. Em Anjos e Demônias, os looks alternam entre branco com resplendor e vermelho/preto com chifres.
- Cada tema tem cenário próprio animado (`shwPromoBg`), com motivos como estrelas, raios dourados, explosão de quadrinho, persiana noir, globo de discoteca, lona de circo, bolhas, grade neon, pétalas, confete e fumaça.
- A cartela da queen mostra o look do tema. O tema também vira a identidade da temporada (cor da abertura e das luzes).
- Correção: saiu o "close do busto", que cortava 1 em cada 3 queens no peito. A escala agora sempre respeita a altura livre acima do pé, nos cartões e no elenco final.
- O elenco final fica em formação em V (o centro à frente) e não entra embaixo do título.

**Madame Lantejoula só depois das provas** (`show6.js`, `scenes.js`, `avatar.js`, `minis37.js`, `mg4.js`)
- Ela saiu da abertura do episódio: a entrada e a conversa com a bancada foram removidas. A abertura agora tem palco, bancada, convidado especial e título.
- O desfile dela foi do fim do Maxi para o começo da passarela (`runway`): depois de todas as provas e do camarim, logo antes do desfile das queens e do julgamento. É a primeira aparição dela no episódio.
- Nova personagem: **Tina Claquete**, a diretora de cena (`PRODQ`), de roupa de produção, óculos e coque, sem montação drag. Ela apresenta o palco da mini e os minijogos: piadas, perguntas, stand-up, improviso e o "Sofá da Tina", que antes era "Sofá da Madame".
- Depois da passarela, nada mudou: crítica, Lip Sync, apagão e eliminação continuam com a Madame. Na final, a conversa "antes do veredito" com as finalistas também continua com ela.

**Prova de maquiagem com rosto orgânico** (`atelie7.js`)
- `a7FacePaint` foi refeito em traço vetorial, na mesma grade 64×64. As etapas da prova continuam acertando os mesmos pontos.
- Rosto com testa, têmporas, maçãs, mandíbula e queixo em curvas, com degradê de luz e sombra.
- Olhos amendoados com vinco da pálpebra, íris em degradê, pupila, brilho e linha dos cílios.
- Sobrancelhas que afinam na ponta, nariz feito de luz e sombra, e boca com arco do cupido e brilho no lábio de baixo.
- Sombra esfumada em degradê, delineado gatinho que afina, cílios em fios curvos, contorno esfumado e recortado no rosto, estrelinhas de glitter, e cabelo com volume, franja lateral e mechas.
- A guia do contorno começa na borda do rosto novo (`A7CT.a` = 18,9 / 30,5).

**Simulador**
- `tools/sim.cjs` ganhou 2 checagens:
  - "Madame antes das provas": acusa qualquer cena ou cenário com a Madame antes da passarela, fora da final.
  - "desfile da Madame faltou": acusa todo episódio com passarela sem o desfile dela.
- O resumo mostra `walks`.

### Verificação
- `npm run check` OK.
- `sim.cjs 6`, `sim.cjs 6 nocine` e `sim.cjs 4 0.3`: 16 temporadas coroadas, 0 travamentos, 0 erros, 0 jogos repetidos e nenhuma violação, incluindo as 2 checagens novas.
- `test-invariant.cjs 4`: invariante respeitado.
- `flowtest` elim/crown: sem erros.
- Prints: os 12 temas (elenco inteiro e sem corte), cartões da promo, a Tina no palco da mini, o desfile da Madame ao chamar a passarela, e a make completa (base, olhos, contorno, batom).
- QA bot por 900 s: 1 temporada completa mais parte da seguinte, 187 telas, nenhum erro de JavaScript.

### Pendências
- O resplendor de frente com peruca muito volumosa continua quase todo escondido (vem da 4.4).
- A Tina só tem um visual, sem variar de episódio para episódio.

---

## 4.4.0 · 2026-12-19 · Pendências da 4.3

### O que mudou

**Notas por critério contam à parte** (`flow4.js`, `core.js`, `scorecard.js`, `moda7.js`)
- Nova função `mx7Crit()`: lê as notas por critério que cada Maxi 7 guarda em `S.mx7`. Para canto e coreografia, ela monta as notas a partir de `m.canto` e `m.coreo`.
- Um critério abaixo de 40 tira até 5 pontos de prova. Ter todos os critérios em 70 ou mais soma 2. No meio-termo, não muda nada.
- Por quê: antes, só o `p` contava. Um look lindo e fora do tema somava igual a um equilibrado.
- A ficha de avaliação ganhou a linha "🧩 Critérios da prova", que diz qual foi o ponto fraco.
- `transf7` passou a gravar `ep` em `S.mx7`. Sem isso, a nota não era reconhecida como da semana.

**Adereços altos sem corte** (`avatar.js`)
- O sprite não tem espaço acima da cabeça: a peruca já encosta na linha 0. Por isso, o cocar, os chifres e o resplendor eram cortados no topo.
- Cocar: as plumas ficam no máximo da altura disponível, com a ponta branca visível.
- Chifres: nascem um pouco mais baixo, e a ponta fica inteira.
- Resplendor: o centro desceu 2 px. O arco agora fecha redondo, em vez de cortado.
- A Pamela e o chapéu de palha já cabiam; não mudaram.

**Look Relâmpago deixou de ser coleta** (`minis37.js`, `mg4.js`)
- Antes, a arara corria, a queen andava atrás das peças e uma rival roubava a melhor.
- Agora é uma prova de stylist: a arara fica parada com 4 opções por rodada (roupa, estampa, peruca, acessório).
- ← → provam a peça na queen na hora, para comparar. E confirma. No toque: tocar prova, tocar de novo confirma.
- A nota vem do tema, da harmonia de cor entre peruca e roupa e do tempo restante.
- No fim, o "Ajuste final": um alfinete corre pela barra e é preciso prender no centro. Ele vale 15% da nota.
- A barra fica no espaço vazio da arara, nunca sobre a placa.
- A rival só assiste. O cartão de instruções e a demonstração foram refeitos.

### Verificação
- `npm run check` OK.
- Teste dirigido do Look Relâmpago (puppeteer): as 4 rodadas, o alfinete e o resultado funcionam, sem erros de JS. Um erro de desenho na fase do alfinete foi encontrado e corrigido.
- `mx7Crit` testada com costura, make, canto+coreo e semana errada. `run()` grava `crit` e `critT` na ficha.
- Sprites de todos os 20 adereços renderizados em 18 perucas e 3 direções.
- QA bot por 1200 s: 2 temporadas completas, 241 telas, nenhum erro de JavaScript. O Look Relâmpago e a Fantasia Relâmpago rodaram 3 vezes.
- O robô acusou 2 "travou ~60 s", mas eram jogos longos no canvas (a costura do Baile e um número musical). O texto da tela não muda nesses jogos, e o detector conta isso como tela parada. Nos dois casos o jogo seguiu sozinho. A costura reproduzida à parte termina em cerca de 57 s, mesmo sem tocar no pedal.
- Harness refeito: `harness.js` e `sim.js` foram reconstruídos a partir do histórico dos agentes da 4.1. O `sim.js` com as cenas ligadas foi recriado a partir do `sim_nocine.js`.
- As simulações não detectavam a saída real das queens. O flow4 adia `elim()` para depois da cena, então elas liam `S.qs` cedo demais e viam "saíram 0". Era o antigo aviso "contagem por eliminação", e a checagem "a vencedora do lip sync nunca sai" também não testava nada. Agora a saída é lida em `S.hist`.
- `sim.js 6`, `sim_nocine.js 6` e `sim.js 4 0.3`: 16 temporadas, 16 coroadas, 0 travamentos, 0 erros, 0 jogos repetidos, nenhuma violação de regra (2 Apagões Duplos e 2 Brilhos Duplos, contagens certas).
- `test_invariant.js 6`: 42 episódios, invariante respeitado.
- `flowtest` elim e crown: sem erros. A eliminação vai direto ao Confessionário; a coroação, ao "Fim de temporada".

### Ferramentas de teste no projeto
- O harness e as simulações saíram da pasta temporária, que já foi limpa uma vez, e foram para `tools/`: `harness.cjs`, `sim.cjs` (o `sim_nocine` virou a opção `nocine`), `test-invariant.cjs` e `flowtest.cjs`.
- Os caminhos fixos foram trocados por caminhos relativos à pasta do projeto. O `sim.cjs` só grava o detalhe com `OUT=arquivo`. O `flowtest` salva os prints em `SHOTS` ou na pasta temporária do sistema, nunca no projeto.
- Novos comandos: `npm run sim`, `npm run sim:rapido` e `npm run invariante`. O `npm run check` também valida os quatro arquivos.
- Foram tirados da pasta do projeto um `out.jsonl` antigo (de 15/12) e prints de teste do `flowtest`; eles estão no scratchpad.
- Rodado de `tools/`: `sim.cjs 2`, `sim.cjs 2 nocine`, `test-invariant.cjs 2` e `flowtest` elim/crown, todos sem erros.

### Pendências
- O planejador troca um dos jogos de costura se Lixo de Luxo e Baile caírem na mesma temporada (de propósito).
- Com perucas muito volumosas, o resplendor de frente fica quase todo atrás do cabelo. Dá para ver de lado.
- O detector de travamento do robô confunde jogos de canvas com mais de 60 s com uma tela parada.
- Versão 4.4.0.

---

## 4.3.0 · 2026-12-15 · Maxi Challenges, minigames, costura, transformação, moda e temporadas

### O que mudou

**Novos jogos de Maxi Challenge**

Todos seguem o mesmo contrato: `done(p)` com p de 0 a 100, mais 2–3 motivos da nota, e os detalhes ficam em `S.mx7`. Todos têm preparação, execução com habilidade, chance real de falhar e influência dos atributos.

- **`costura7`** (`atelie7.js`), usado no Lixo de Luxo e no Baile.
  - Etapas: molde (19 modelos) → tecido com orçamento → cor → encaixe → corte → máquina → prova → acabamento.
  - A queen veste a peça, e a peça vira o look da passarela.
  - Nenhum Maxi usa mais "pegar itens pelo cenário".
- **`make7`** ("Capa de Revista", episódio novo): conceito → base → olhos → contorno → delineado → cílios → batom. O rosto mostra o resultado real. `mk7Face` é reutilizado pela transformação.
- **`transf7`** (`moda7.js`), usado no Makeover e na Drag Família.
  - Escolha da participante e par de looks no editor do guarda-roupa, com prévia dupla e vínculo entre os looks.
  - Depois vêm a execução em 4 estações e o desfile em dupla.
- **Comédia** (`humor7.js`): `comedia7`, `roast7`, `veneno7`, `comercial7`, `cozinha7` e `marca7`.
  - A jogadora monta o número com 10 peças, que têm sinergias e "química".
  - O corpus de piadas é coerente; no Roast e no Veneno elas usam o elenco pelo nome.
  - A execução no palco tem timing de risada, pausa e uma interrupção da plateia.
- **Atuação** (`humor7.js`): `cena7`/`terror7` têm 3 cenas, com emoção, intensidade (o risco de "CANASTRONA"), reviravolta, imprevisto e fuga do zumbi.
- **Música** (`musica7.js`):
  - `canto7`: estilo, interpretação e clímax, depois um jogo de ritmo com 3 alturas, fôlego, ad-libs e agudo final.
  - `coreo7`: montar a coreografia (complexidade × risco, formação e destaque) e executar no 5-6-7-8.
  - Musical: coreografia + canto.

**Equipes e minis**

- **Equipes:** `teamsScr` refeito. A jogadora distribui funções, escolhe quem brilha e acompanha encaixe, conflitos e previsão. O `run()` agora soma o `mod` do grupo ×0,6 e +2 para quem brilha (`S.mx7tm`).
- **Minis:**
  - `pose`, `papa`, `memo` e `salto` foram reformulados, e o `salto` não tem mais coleta;
  - "Piada Pronta" e "Cena Relâmpago" viraram versões curtas dos jogos novos;
  - "Segure e Solte" não trava mais.

**Moda e Madame**

- **Desfile da Madame** depois do Maxi, como momento de TV em 5 planos. A abertura ficou só com uma entrada breve.
- **Looks da Madame:** 18 looks desenhados com nome, escolhidos pelo tema, sem repetir na temporada; 3 ficam reservados para a final.
- **Auditoria do guarda-roupa** (`body.js`): corrigidos a fenda, as anquinhas e o véu, e a harmonia entre maquiagem, peruca e roupa. Looks da mesma passarela não repetem material.

**Equilíbrio** (`run()` em `core.js`)

- As NPCs têm uma "execução" própria: atributos da prova + forma + variação, com 7% de chance de surpresa ou tropeço. A temporada fica mais exigente a cada episódio (+0,6 por ep.).
- As vantagens da jogadora (ensaio, energia, clima, mini, alianças) têm teto de +14. O boletim mostra a linha "Limite de vantagens".
- Medido com 120 temporadas por linha:

| Desempenho | Vitória antes | Vitória agora | Top antes | Top agora | Bottom antes | Bottom agora |
|---|---|---|---|---|---|---|
| Ótimo + preparação máxima | 72% | 56% | 93% | 88% | — | — |
| Bom | 33% | 23% | 65% | 53% | — | — |
| Ruim | — | — | — | — | 43% | 59% |

**Temporadas e All Stars**

- `S.sn` continua sendo o id único. O número exibido vem de `S.sl`, com contadores separados (`dsb_snr`/`dsb_sna`).
- `snLbl()` e `snTag()` são usados em todas as telas.
- As entradas antigas do Hall da Fama são renumeradas por formato: um All Stars gravado como "3" vira "All Stars 1".
- Testado com 8 temporadas intercaladas.

### Verificação
- `npm run check`: OK.
- Simulações, todas com 0 travadas, 0 erros e gameRep 0:
  - `sim.js 6`: 6 coroadas;
  - `sim_nocine.js 6`: 6 coroadas;
  - `sim.js 4 0.3`: 4 coroadas.
- Invariante: OK.
- `flowtest` elim/crown: sem erros.
- Cada frente jogou os próprios desafios no navegador em 1280 e 390, com bot bom e bot ruim. Exemplos: costura 67/42, canto 100/2, comédia 90/44, transformação 82/55.

### Pendências
- Os adereços altos (Pamela, Resplendor) encostam no topo do sprite.
- O mini `look` (pegar peças nas araras) ainda é de coleta.
- `S.mx7.notas` ainda não pesa à parte no `run()`; hoje só o `p` conta.
- O planejador troca um dos jogos de costura se Lixo de Luxo e Baile caírem na mesma temporada (de propósito, para não repetir mecânica).
- Versão 4.3.0.

---

## 4.2.0 · 2026-12-14 · Naturalidade, variedade, narrativa e imersão

### O que mudou

**Estrutura das cenas (bug da tela antiga voltando)**
- A causa estava em dois pontos:
  - a narração (`seq`) da tela anterior ficava parada em `CINE.wait` e voltava a rodar depois da cena;
  - o fim da cena chamava a função antiga, que redesenhava o painel ou o palco.
- "Anteriormente" (`recap5.js`): `d5Kill()` descarta a narração pendente e o fim da cena entra direto na Werk Room.
- Eliminação (`cine.js`, gancho `elim`, + `flow4.js`): o estado da eliminação é aplicado sem redesenhar "O VEREDITO", e `flowAfterElim` leva direto ao próximo passo:
  - eliminação normal, Legado e Apagão Duplo: Confessionário;
  - eliminação da jogadora: Fim da jornada;
  - Brilho Duplo: mantém a escolha da jogadora;
  - expulsão e desistência: Werk Room;
  - coroação: Fim de temporada.
- `SHW.mute` impede que o tremor e o som da tela antiga toquem depois da cena.

**Palco e julgamento** (`judge5.js`, câmera em `gamefx.js`, `stage4.js/.css`)
- Câmera: o novo `camHold` mantém o plano planejado e ignora pedidos soltos. O julgamento passou de 10 a 12 trocas de zoom para 3, e o lip sync para 1. O close ficou só para a vitória.
- Trajetos: as vagas seguem a ordem do x e a fila do fundo é fixa. A distância total percorrida caiu cerca de 28%.
- As notas dos jurados saíram de cima das cabeças e foram para um placar fixo no cabeçalho do painel.
- Bottom e eliminação: a área do Bottom alterna de lado a cada episódio e a vaga é sorteada. `S.ls` segue a ordem do palco, e `lsyn`/`d5ElimShots` sorteiam o lado. A eliminada não fica mais sempre à direita.
- O medalhão do piso foi substituído por um banho de luz suave e marcas de fita.

**Figurinos** (`wardrobe6.js`, `body.js`, `avatar.js`, `ui4.css`)
- Peças novas, adicionadas no fim das listas (os saves antigos continuam válidos):
  - 10 silhuetas;
  - 8 estampas;
  - 3 ombros;
  - 6 adereços de cabeça.
- Cada tema tem um perfil de peças. `wdFit` mede a coerência de um look com o tema.
- `wdBuild` monta looks considerando:
  - o tema;
  - o temperamento, a persona e os atributos;
  - a assinatura da queen;
  - o histórico da temporada.
- Todas as NPCs se vestem para o tema em cada passarela, sem repetir look.
- Ateliê: novo botão "✂️ Ajustar peças", com prévia em 5 vistas e barra de coerência que mexe na nota.
- Werk Room: "Arara · guarda-roupa", para guardar look da passarela, usar no dia a dia ou proteger.
- `madLook(ep)`: um look de gala diferente da Madame a cada episódio. `JG[0].o` lê esse look.

**Narrativa** (`bonds6.js`, `recap5.js`, `persona.js`)
- Os vínculos viram marcos na crônica:
  - perdeu a amiga ou a rival saiu;
  - saiu sem fazer as pazes;
  - barraco ou traição;
  - aliança desfeita;
  - ciúmes ou inveja;
  - romance que esfriou ou reacendeu.
- O humor dura alguns episódios e uma perda deixa mudança duradoura. Tudo isso muda falas, o comportamento na Werk Room e as reações.
- Eventos e provocações:
  - só acontecem com motivo real, e o motivo é mostrado;
  - as escolhas geram cobranças que voltam depois;
  - "Situação da semana": no máximo um pop-up por episódio, com escolhas de impacto.
- O "Anteriormente" ganhou 10 tipos de plano de relação e novos ganchos de fecho.

**Show** (`show6.js`, `cine.js`, `flow4.js`)
- Promo da temporada: logo com uma de 6 identidades e uma cartela de estúdio por queen. Pode ser revista na pausa.
- Abertura de cada episódio:
  - palco e plateia;
  - bancada conversando;
  - desfile da Madame com `madLook`;
  - provocação à bancada;
  - entrada do convidado.
- A abertura é completa no ep. 1 e na final, e curta e variada nos outros episódios.
- 10 convidados originais (arquétipos, sem pessoas reais), em rodízio nas cadeiras 1 a 3. Cada um tem bordões e falas por colocação, e o critério preferido ganha +6% de peso na prova.

**Temporadas temáticas removidas**
- `temas.js` saiu do projeto; há uma cópia no scratchpad.
- Os usos que restaram estão protegidos por `typeof`.

### Verificação
- `npm run check`: OK.
- `sim.js 6`: 0 travadas, 0 erros, gameRep 0, 6 coroadas.
- `sim_nocine.js 6`: 6 coroadas.
- `sim.js 4 0.3`: 4 coroadas.
- `test_invariant.js`: OK.
- `flowtest` elim: a cena vai direto ao Confessionário, sem tela antiga.
- `flowtest` crown: Fim de temporada único.
- Nenhum erro de JS.
- Cada frente rodou o robô de QA por 300 s sem erro. As métricas de câmera e de trajeto, e os prints antes/depois, estão no scratchpad `v42/`.

### Pendências
- Minigames que usam `JG[2]`/`JG[3]` como figurante mostram o convidado da vez.
- O retrato de busto não desenha os adereços novos.
- O letreiro da passarela ainda não usa o nome do look (`S.wd.nm`).
- O painel do lip sync ainda mostra a nota por round.
- O palco continua pequeno no celular em pé.
- O 1º episódio tem cerca de 1,5 min de cenas, todas puláveis.
- A inveja talvez apareça demais.
- O evento antigo da produção continua como reserva.
- Versão 4.2.0.

---

## 4.1.0 · 2026-12-14 · Refinamento: julgamento, eliminação, retrospectiva, passarela, painel e minigames

Feito a partir da jogatina do usuário, com 7 prints e uma lista de pedidos. Ele quer preservar o estilo do Ateliê da 4.0.
Cinco frentes trabalharam em paralelo. Arquivos novos: `src/systems/judge5.js` e `src/systems/recap5.js`.

### O que mudou

**Julgamento** (`judge5.js`, `core.js` em `run` e `dols`, gancho `elim` do `cine.js`, bloco no `drama4.css`)
- **Bug "venci e fui parar no Bottom".** A classificação nunca errou: em 140 episódios testados, nenhuma WIN caiu no BOTTOM. O problema era de apresentação:
  - A cena de vitória de quem vinha do Bottom abria num flashback com o carimbo "BOTTOM", sem contexto. Agora entra antes a cartela "VOLTA POR CIMA".
  - Ganhar a mini ou estar no melhor grupo e cair no Bottom da maxi acontece em cerca de 14% dos episódios e não era explicado. Agora o cartão explica.
- **Julgamento em etapas** (`SCENES.j5`), em ordem:
  1. As SAFE são chamadas uma a uma e vão para uma fila escura ao fundo.
  2. As melhores vêm juntas à frente, com críticas sem nota. Às vezes uma HIGH fica sozinha no suspense.
  3. A vencedora fica sozinha, com luz dourada.
  4. Uma queen é anunciada direto no Bottom.
  5. Depois de uma nova fala, as outras são reveladas uma a uma.
  6. Por último vem o lip sync.
- **Sem spoiler.**
  - Saiu "Melhor do grupo" depois da passarela.
  - O painel do lip sync termina em "⚖️ Ouvir o veredito". "SALVA PELO LIP SYNC!", confete e a conquista "Sobrevivente" ficaram para depois da revelação.
- Teste automático do invariante (`test_invariant.js`, no scratchpad): WIN nunca no BOTTOM, e a cena sempre bate com `S.res`.

**Drama e retrospectiva** (`recap5.js`)
- **"Anteriormente"** virou cutscene com cara de arquivo de TV:
  - estática, "ANTERIORMENTE…", de 3 a 5 momentos reais da temporada e o fecho "NESTA SEMANA… ● AO VIVO" com ganchos;
  - os momentos variam a cada vez;
  - auditoria de 4 temporadas: 123 fatos usados, nenhum inventado.
- **Flashbacks curtos** ("💭 LEMBRANÇA · EP. N"), no máximo 1 por episódio, dentro de cenas já aprovadas pelo `cineCan`:
  - vitória repetida;
  - volta por cima;
  - rivais no lip sync;
  - briga antiga;
  - aliada salva.
- **Eliminação** (`d5ElimShots`):
  1. Tensão.
  2. Madame: "Quando eu apagar a luz…".
  3. Blecaute "APAGA A LUZ!".
  4. Holofote dourado em quem fica e luz fria em quem sai.
  5. Reações.
  6. Trajetória da eliminada (ícones, melhor momento, maior dificuldade).
  7. Uma de 6 saídas por personalidade e histórico (triste, revoltada, digna, piada ácida, despedida das amigas, promessa de voltar), sem repetir o estilo na temporada.
  - O mesmo suspense vale para o Legado, o Brilho Duplo e o Apagão Duplo.

**Palco e passarela** (`stage4.js`, `scenes.js` em `line` e `wScore`)
- Reflexo sutil: só o brilho dos pés e da barra, mais forte sob os holofotes. As juradas não refletem.
- Passarela de 61 para 97 px. As duplas caminham lado a lado.
- Closes com propósito: corpo inteiro, look, rosto, make e, só quando a queen usa, adereço de cabeça ou óculos. Saiu o close isolado da calça. As bordas terminam em degradê.
- **Bug do ✖:** o plano médio ficava preso por 9 s e chegava à vez da jogadora com zoom de 1,33. Agora a câmera volta ao plano geral e o ✖ fica visível acima do painel.
- As notas depois da passarela viraram plaquinhas aos pés. Nada cobre os rostos.

**Interface** (`ui4.css`, `ui4.js`, `trajetoria.js`)
- **Escolha da queen:** cartões maiores e uma faixa de talismãs, sem espaço vazio. A ficha não rola e o botão "Entrar como…" fica fixo.
- **Ateliê:** a queen grande se ajusta em escala inteira e não cobre mais o título do tema.
- **Painel do palco (dock)** refeito no padrão do Ateliê, com largura e altura proporcionais ao conteúdo e nenhuma rolagem em 1280×720, 1366×768 e 390×844.
  - Pergunta da Madame: respostas lado a lado e escolhas em cartões grandes com o rosto.
  - Final: a trajetória virou uma faixa de uma linha (`tlStrip`).
- **Formação, Bastidores, confessionário, Desempenho, Acordos e Diário** seguem o mesmo padrão.

**Minigames** (`mg4.js`, `mg4.css`, `gfxQueen` no `gamefx.js`)
- **Ateliê de costura:** no lugar da corrida para pegar materiais, uma bancada.
  - Etapas: Molde → Material (orçamento de 🪙 14 na maxi e 12 na mini, caimento e impacto) → Cor → Corte → Costura → Acabamento → ficha técnica.
  - A queen veste a opção em tempo real.
  - Nota: 30% tema + 25% coerência + 15% impacto + 30% execução.
  - O look vira o Curinga "✂️ Do ateliê".
- **Choro em 10 Segundos:**
  - um medidor que cai sozinho, com uma zona verde que se move;
  - passar do limite dá "CANASTRONA!";
  - lágrimas e poça respondem ao estado;
  - nenhum contador de cliques.

**Integração**
- O letreiro do episódio não cobre a Formação dos grupos.
- Versão 4.1.0.

### Verificação
- `npm run check`: OK.
- Simulações, todas sem travar e sem erros, gameRep 0:
  - `sim.js 6`: 6 coroadas, 1 Brilho Duplo e 1 Apagão Duplo;
  - `sim_nocine.js 6`: 6 coroadas;
  - `sim.js 4 0.3`, com expulsões: 4 coroadas.
- `test_invariant.js`: invariante respeitado em todos os episódios.
- Eliminação completa no navegador headless: veredito → Madame → Apaga a luz → revelação → Werk Room → trajetória → saída, sem erros de JS.
- Cada frente: prints em 1280×720 e 390×844 e robô de QA por 300 s, sem erros.

### Pendências
- A eliminação completa leva cerca de 35 a 45 s no modo normal. Se ficar longa, a cena de reações é a primeira a cortar.
- O duelo do Top 4 na final (`smkRes`) ainda revela o resultado direto. Nos rounds do lip sync, o painel mostra a nota de cada round.
- Nos planos médios do julgamento em 1280×720, os pés da fila da frente ficam sob o painel.
- Os jogos de Cozinha e Marca ainda são de "correr e juntar".
- No celular em pé, o palco fica pequeno.

---

## 4.0.0 · 2026-12-14 · Reformulação geral

Pedido do jogador: reformulação profunda de arte, interface, cenários, cutscenes, minigames, ritmo e fluxo, com agentes especializados trabalhando de forma integrada. Foram 5 frentes paralelas (arte, cenários, minigames, interface, drama) mais a coordenação do fluxo. Cada frente tem seu arquivo novo, carregado depois de `temas.js`: `art4.js`, `stage4.js`, `mg4.js`, `drama4.js`, `ui4.js` e `flow4.js`, com o CSS em `stage4.css`, `mg4.css`, `drama4.css` e `ui4.css`. Os relatórios completos das frentes ficaram no scratchpad da sessão.

### O que mudou

**Fluxo** (`flow4.js`, ganchos do `cine.js`, `story.js`, `menus.js`, `core.js`)
- Toda eliminação tem a cutscene de despedida. Antes ela era sorteada por `cineCan(imp,0.5)` e às vezes não aparecia.
- Depois da cutscene, o palco não repete a saída da queen. `FLOW.cut` avisa o resto do fluxo, e o painel antigo, que precisava de rolagem, virou um cartão curto (`.fl-elim`).
- Brilho Duplo e Apagão Duplo: a tela seguinte à cutscene mostra só as reações e a escolha, sem repetir o anúncio.
- Encerramento único: a coroação cinematográfica leva direto à tela "Fim de temporada" (`flowEnd`), com pódio, mensagem e botões. Prêmios e ranking ficam recolhidos e a barra de Energia/Moral/Fama some. A cerimônia antiga não aparece mais depois da cena, e `crownRes` também usa essa tela.
- As narrações do painel estão cerca de 20% mais lentas no modo normal. O modo ⚡ não mudou.
- Duas queens não repetem a mesma frase na mesma tela (`syReact`).
- A final com só 2 finalistas (depois de expulsões) não quebra mais o painel (`judge`).

**Arte das queens** (`art4.js`, `body.js`)
- Cabelo repintado sobre a cabeça `spr3`, sem mudar o rosto nem o tamanho da cabeça:
  - fios, luz de volume, anel de brilho e pontas afiladas;
  - cachos, ondas, mechas e coques com textura própria.
- Costas: redemoinho, cabelo assentado nos ombros e nuca à mostra. Perfil: o cabelo acompanha as costas.
- Capa refeita (abre em sino e tremula no passo) e decotes nas costas.
- A API de frames, direções e cache não mudou.

**Cenários e passarela** (`stage4.js`, `scenes.js`, `queenlife.js`, `temas.js`)
- Palco como estúdio de TV: telão de LED, piso com reflexo, plateia em silhueta e luz própria para cada momento.
- Lip sync com holofotes rosa e turquesa, elenco na penumbra e corte por rodada.
- Passarela (`s4Runway`): entrada em silhueta, plano médio com placa, pose com flash e closes que revezam make, peruca, look, salto e acessório. A pontuação é a mesma.
- Werk Room com nova planta: penteadeiras com espelho de lâmpadas, quadro do elenco e Mural, arara, ilha do ateliê, sofá, tablado, fliperama e porta do palco. Também ganhou sombras e treliça de refletores. Props e colisões foram conferidos.

**Minigames** (`mg4.js`, `mg4.css`, `gamefx.js`)
- Cartão de introdução padronizado antes de TODO minigame: mini, maxi, lip syncs, final, Sala de Jogos e duelos.
  - Na 1ª vez de cada jogo ou variante, vem com demonstração animada e 3 regras. Depois, fica curto, com "Ver regras".
  - Antes, o "Como Jogar" aparecia uma vez por aparelho, as variantes herdavam o "visto" e a Sala de Jogos não tinha explicação.
- Jogo repetido na temporada (gameRep): de 26–33 para 0.
- Grito de largada e títulos de resultado próprios de cada jogo, faíscas e tremor leve, recorde pessoal e resultado da Sala de Jogos.

**Interface** (`ui4.css`, `ui4.js`, `ui.js`, `trajetoria.js`, `theme.css`)
- Camada visual nova, com ouro fino, hierarquia, foco visível e alvos de 44 px no celular.
- Título mais limpo. Escolha e criação da queen em duas colunas.
- Seleção de looks virou o "Ateliê": a queen em tamanho grande, uma arara com 4 cartões (risco e encaixe no tema) e um botão só. A nota não mudou.
- Palco sem rolagem: painel dock em duas colunas. Medido em 1280×720, 1366×768, 1280×800 e 390×844.
- Trajetória refeita:
  - uma linha por queen com luzes por episódio até a coroa, e um cartão de detalhe com momentos da crônica;
  - corrigido um spoiler (a aba revelava colocações durante o painel).

**Drama** (`drama4.js`, ritmo no `cine.js`)
- 11 planos novos:
  - frente a frente, close sobre o ombro, golpe em câmera lenta, EXPULSA;
  - traição com cochicho, "Plantão da Werk Room", suspense do veredito duplo;
  - chuva dourada, saída das duas, flashback, coroada sozinha.
- Agressão, expulsão e desistência sempre têm cena. Traição, sabotagem, romance e barraco têm no máximo 1 extra por episódio (`cineCan`).
- Frases de entrada por tom (humor, confiança, arrogância, teatral, insegurança, mistério), tirado de temperamento, notas, persona e histórico no Hall da Fama, sem repetir frase no elenco.
- Cutscenes mais lentas no modo normal (relógio 0,8×, pausa de 1 s no fim do plano, 30 letras/s).

**Integração**
- O letreiro do episódio não cobre mais painéis abertos (Trajetórias).
- A cutscene esconde também o painel lateral.
- Fonte VT323 como reserva da Press Start 2P, que não tem "Ã".

### Verificação
- `npm run check`: OK.
- Simulações:
  - `sim.js 6 0`: 0 travadas, 0 erros, 6 coroadas, gameRep 0.
  - `sim_nocine.js 6`: 0 travadas, 0 erros, 6 coroadas, gameRep 0.
  - `sim.js 6 0.3` (com expulsões forçadas): 6 coroadas, incluindo 2 finais com só 2 finalistas.
  - O aviso "contagem por eliminação" é do simulador com cutscenes, como registrado na 3.10.
- Fluxo no navegador headless: eliminação (cutscene → cartão curto, sem saída repetida), Brilho Duplo, Apagão Duplo e coroação (cutscene → "Fim de temporada"), todos sem erros de JS.
- Cada frente: prints antes e depois em 1280×720 e 390×844, e robô de QA por 300 s sem erros.
- Robô de QA integrado, 1500 s: **4 temporadas completas, 397 telas distintas, nenhum erro de JavaScript**.
  - Uma única espera de ~60 s numa prova em grupo. O jogo seguiu sozinho; foi o robô esperando o fim de um minijogo.
  - Pelos prints, o carimbo "FIM!" aparecia sobre o letreiro aceso do minijogo. Agora o jogo escurece antes do carimbo (`gamefx.js`).

### Pendências
- A abertura da temporada (`cBgWerk`) ainda desenha a Werk Room antiga.
- No celular em pé, o palco fica pequeno, porque a escala não pode depender do painel.
- A criação da queen no celular rola na vertical. Os painéis Amizades e Desempenho rolam por dentro.
- Os sprites não têm expressão facial: a emoção vem de pose, câmera e luz.
- A demonstração do Filme de Terror não desenha o zumbi.

---

## 3.13.0 · 2026-12-13 · Temporadas temáticas e Werk Room por tema

Pedido do jogador: temporadas temáticas e uma Werk Room melhor. Os temas e os títulos são do universo do jogo. Nada usa formato ou nome do programa de TV.

### O que mudou
- **Novo `src/systems/temas.js`**, carregado por último, com 6 temas:

  | Tema | Título da coroa |
  |---|---|
  | 🎭 Carnaval | A Superstar do Carnaval |
  | 🦇 Noite do Pavor | A Superstar do Pavor |
  | 👑 Gala Imperial | A Superstar da Gala |
  | 🌴 Verão Tropical | A Superstar do Verão |
  | 🪩 Neon do Futuro | A Superstar do Futuro |
  | 🌽 Arraiá Drag | A Superstar do Arraiá |

- **Escolha:** botão "Temporada: …" na tela do elenco. As opções são 🎲 Surpresa (padrão, sorteia entre os temas e a Clássica), ✨ Clássica e cada um dos temas. A escolha fica salva em `dsb_tema`, e o tema da temporada em `S.tema`. Saves antigos continuam como Clássica.
- **O tema muda a competição:** `pickEps` coloca primeiro os desafios e as passarelas do tema. As regras de antes continuam: passarela não repete e há no máximo 2 do mesmo tipo de prova ou de mini.
- **O tema muda a apresentação:**
  - abertura com "TEMPORADA N · 🎭 CARNAVAL" e grito final próprio ("QUE COMECE O CARNAVAL!");
  - a frase da Madame no diário;
  - o tema na cartela de cada episódio;
  - o título da coroa na coroação, na tela final e na cena;
  - o emoji do tema na plaquinha do Mural da Fama (o Hall da Fama guarda `tm`).
- **A Werk Room de cada tema** muda a paleta do piso e do tapete (`WPAL0` / `wPal()` em `scenes.js`) e ganha cenário, animação, enfeites na frente e uma cor de luz:

  | Tema | O que aparece |
  |---|---|
  | Carnaval | confete e serpentina no chão, máscaras, serpentinas penduradas, confete caindo |
  | Pavor | teias nos cantos, abóboras, rachaduras, velas tremulando, névoa rasteira, morcego |
  | Gala | cortinado vinho com franja dourada sobre o espelho, passadeira vermelha, poeira de ouro |
  | Verão | piso de piscina com luz dançando, abacaxi e boia, folhas de palmeira |
  | Neon | grade luminosa no piso, tubo de neon pulsando, linha de varredura |
  | Arraiá | piso de madeira, tapete de chita, bandeirinhas tremulando, milho e chapéu de palha, fogueirinha de papel |
- **Werk Room em todas as temporadas:** a câmera do programa aparece em primeiro plano no canto de baixo, com a luz vermelha de gravação piscando.

### Verificação
- `npm run check` OK.
- **Prints da Werk Room** nos 7 temas (Clássica + 6), da tela do elenco com o botão e da abertura do Carnaval: sem erros no console.
- **Sorteio dos episódios:** cada tema trouxe os desafios e as passarelas esperados. O Carnaval, por exemplo, teve Escola de Samba, Musical, Girl Group e Show de Talentos.
- **Simulador:** 8 temporadas normais e 4 de espectadora, com temas sorteados. 0 travadas, 0 erros, todas coroadas.

---

## 3.12.0 · 2026-12-13 · Mural da Fama na Werk Room

### O que mudou
- **Placa dourada do Mural da Fama** na parede da Werk Room, entre o quadro do ELENCO e o letreiro (`qlMural` em `queenlife.js`).
  - Mostra o rosto da última campeã, com uma estrelinha por coroa já entregue (até 5).
  - Sem campeãs, mostra um rosto vazio.
  - É um objeto interativo: "🏆 Mural da Fama · campeãs anteriores".
- **Galeria cinematográfica** (`muralPlay` / `shMural` em `cine.js`):
  - **Cenário:** parede de veludo com as campeãs em molduras douradas. As molduras acendem uma a uma, com refletor e brilho, e a queen aparece de corpo inteiro na pose.
  - **Plaquinha de cada moldura:** nome, "TEMPORADA N" ou "ALL STARS N", "👑×N" para quem venceu mais de uma vez e "VOCÊ" para as suas.
  - **Páginas:** 4 por página no computador e 2 no celular, até 4 páginas. As mais recentes vêm primeiro.
  - Com o mural vazio, aparece o aviso "O Mural da Fama ainda está vazio. A primeira coroa pode ser a sua!".
- **Dados:** vêm do Hall da Fama salvo no aparelho (`dsb_hof`): uma campeã por temporada, com o contador de coroas de `hofQ`.
- **Infra:** `cQ` e `cNm` aceitam a própria queen (objeto) além do id, para desenhar queens que não estão no elenco atual.

### Verificação
- `npm run check` OK.
- **Prints** no computador (1280×720) e no celular (390×844), sem erros no console:
  - mural vazio (aviso);
  - mural com 6 campeãs: 2 páginas no computador e 4 no celular, com uma bicampeã;
  - placa na sala.
- **Simulador de 5 temporadas:** 0 travadas, 0 erros, 5 coroações.

---

## 3.11.0 · 2026-12-13 · Cenas mais calmas, 17 entradas diferentes, Werk Room nova

Pedido da jogadora depois de testar a 3.10: as cenas estavam rápidas demais, as entradas se pareciam e a Werk Room estava básica perto do resto.

### O que mudou
- **Ritmo das cenas** (`cine.js`, `CINE_PACE`). Segue "Velocidade dos textos" nas Configurações:

  | Ajuste | Lenta | Normal | Rápida |
  |---|---|---|---|
  | relógio da cena | 0,72× | 0,85× | 1× |
  | respiro no fim de cada plano | +1,3 s | +0,8 s | +0,35 s |
  | digitação (letras/s) | 28 | 36 | 50 |
  | leitura depois de digitar (letras/s) | 13 | 17 | 26 |

  O tempo de leitura (`cRead`) agora vai de 1,2 s a 5 s. Antes era no máximo 2,4 s, a 55 letras/s.
- **17 coreografias de entrada** (`CINE_ST`):
  - desfile sob flashes;
  - pulinhos;
  - tropeço que vira pose;
  - de costas no escuro;
  - névoa;
  - olhada para os dois lados;
  - aceno;
  - beijos com corações;
  - descida do teto numa corda de paetês;
  - giro de pião;
  - silhueta em contraluz na porta;
  - salto e queda de costas no chão;
  - deslize pela lateral;
  - sessão de fotos com três poses congeladas;
  - leque que abre com estalo;
  - tapete vermelho que se desenrola;
  - canhões de glitter com fumaça.
  - **Distribuição:** cada temperamento tem uma lista de preferências (`CINE_PREF`). `cEntAssign` dá uma coreografia diferente para cada queen da abertura, com a jogadora escolhendo primeiro. Só repete se o elenco passar de 17. O Retorno sorteia uma entre as preferidas dela.
  - **Sprite:** `cSpr` ganhou silhueta (sprite pintado de escuro) e a sombra fica no chão mesmo quando a queen gira ou cai.
- **Werk Room** (`scenes.js` e `queenlife.js`), mudanças só visuais, sem mexer em colisão ou móveis:
  - **piso encerado:** reflexo nas lajotas claras, glitter preso no verniz e incrustações douradas;
  - **quadro do ELENCO vivo** (`qlBoard`): uma foto de cada queen da temporada. Quem saiu fica em preto e branco com X vermelho, quem já venceu desafio ganha estrela e a sua foto tem alfinete rosa;
  - **luz de estúdio** (`qlLights`): três refletores do teto balançando devagar (parados com "Transições e movimento" desligado), duas poças de luz colorida passeando pelo piso e um varal de lâmpadas no alto da parede acendendo em onda;
  - **vinheta suave** nas bordas, desenhada uma vez e reaproveitada.

### Verificação
- `npm run check` OK.
- **Prints das 17 coreografias**, em movimento e na pose: sem erros no console. A abertura sorteada usou 10 coreografias, todas diferentes.
- **Prints da Werk Room:** no início da temporada e no ep. 4, com 3 eliminadas e 2 vencedoras no quadro. Sem erros.
- **Simulador de 12 temporadas com cenas:** 0 travadas, 0 erros, 12 coroações.
- **Robô de QA, 1800 s:** 4 temporadas completas, 375 telas, nenhum erro de JavaScript, nenhum travamento.
  - Antes disso, uma rodada travou no "Reflexo" do fliperama. A causa era o robô: o quadrado verde usa `onclick` atribuído por código e o robô não o encontrava.
  - O robô (`tools/qa-bot.cjs`) agora clica também em elementos com `cursor:pointer`.
- **Repetição de jogos na temporada:** acontece também com as cenas desligadas (26 casos em 12 temporadas). Já existia antes desta versão e é o mesmo item em aberto da 3.10.

---

## 3.10.0 · 2026-12-13 · Cenas cinematográficas e a abertura do elenco

### O que mudou
- **Novo `src/systems/cine.js`: um diretor de cutscenes.** Ele desenha cenas curtas no canvas, por cima do cenário, usando os sprites do jogo:
  - poses 3, 4 e 30–34, caminhada de frente e de costas, recortes de close;
  - câmera planejada: aproximação suave, tremor no impacto, faixas de cinema, corte do preto e clarão;
  - partículas: confete, brilho, corações, lágrimas, névoa, vento e poeira;
  - faixa diagonal com o nome, fala digitada, carimbos de título e fileira de reações das colegas.

  As expressões vêm de pose, movimento, luz, câmera e reações, sem redesenhar a cabeça dos sprites.
- **Abertura da temporada:** cartela "TEMPORADA N · O ELENCO", depois cada queen entra pela porta iluminada da Werk Room, uma por vez (a jogadora por último, marcada "VOCÊ").
  - **A entrada segue o temperamento:**

    | Temperamento | Entrada |
    |---|---|
    | vaidosa | desfila sob flashes |
    | festeira | entra pulando, com confete |
    | caótica | entra correndo, passa do ponto e cambaleia |
    | dramática | aparece de costas no escuro e vira no holofote |
    | misteriosa | surge da névoa |
    | debochada | olha de lado antes de posar |
    | raiz e doce | acenam (a doce, com corações) |
  - **A frase é gerada para cada queen,** a partir do temperamento, da habilidade mais forte, da cidade e da história. Não se repete no elenco e fica guardada em `S.cine.ent`.
  - **Ritmo:** a cada 4 entradas, um corte mostra quem já está na Werk Room reagindo. No fim, o elenco inteiro posa junto, com confete: "QUE COMECE A TEMPORADA!".
- **Cenas durante a temporada** (`cineCan`): as essenciais sempre aparecem; as importantes, até 2 por episódio; as de tempero, só se nada aconteceu no episódio, e com sorteio.

  | Cena | Quando aparece | Importância |
  |---|---|---|
  | Vitória no desafio: close dourado, pulo, confete e reações | sua vitória; NPC em sequência de vitórias ou com laço com você | essencial (sua); importante (sequência ou laço); tempero (o resto) |
  | Crítica devastadora: close frio da Madame com a fala, corte para a queen, o vidro trinca e escorrem lágrimas | a pior do bottom, com nota baixa; no máximo 2 por temporada | tempero |
  | Frente a frente: tela dividida e "VS" | rivais, revanche ou a final ("LIP SYNC PELA COROA") | importante; essencial na final |
  | Eliminação: palco, a luz de quem sai pisca e apaga, "APAGA A LUZ", reações, a queen volta pela porta com a frase de despedida | toda eliminação | essencial (a sua); importante (aliada, rival ou quem já venceu); tempero (o resto) |
  | Brilho Duplo / Apagão Duplo | sempre que acontecem | essencial |
  | Coroação: suspense e a coroa descendo | final | essencial |
  | O Retorno: a queen volta pela porta | quando acontece | essencial |
- **Controles:**
  - E, espaço, toque ou "⏭ Próxima" completam a animação ou passam para o próximo plano; "Pular ⏩" encerra a cena;
  - Esc continua abrindo a pausa;
  - enquanto a cena roda, o HUD, o painel e as dicas ficam ocultos (sem mudar a escala do palco), o mundo não recebe teclas e a narração do painel (`seq`) espera e continua depois;
  - em Configurações → Vídeo há um interruptor novo, "Cenas cinematográficas";
  - com "Transições e movimento" desligado, a câmera não se move e não há tremor.
- **Universo original:** a crítica é da Madame Lantejoula, com falas próprias. Os termos são "Apaga a luz", Brilho Duplo e Apagão Duplo.

### Problemas encontrados e corrigidos
- **Nomes repetidos:** `bgWerk` e `bgStage` já existiam em `scenes.js` e foram sobrescritos (o jogo quebrava). As funções do cine agora usam o prefixo `cBg`.
- **Eliminação dupla:** com a eliminação atrasada até o fim da cena, um segundo clique poderia agendá-la de novo. Agora há uma trava (`CINE.pend`).
- **Sem quadros na tela** (aba em segundo plano, simulador): um cão de guarda faz o relógio da cena andar, então ela nunca prende o jogo.
- **Ajustes vistos nos prints:**
  - o close de vitória e o da crítica não centralizam mais a queen por cima das reações e da fala;
  - na eliminação, a luz agora apaga na queen certa;
  - a cortina do palco cobre a borda quando a câmera se move;
  - o subtítulo da faixa estava ilegível e ficou branco;
  - frases geradas com maiúscula depois de ponto;
  - a Madame olha para a própria fala.

### Como foi verificado
- `npm run check` ok (inclui `cine.js`).
- Prints em 1280×720 e 390×844 de todos os planos: abertura (cartela, caminhada, pose com faixa e fala, reações, a jogadora, elenco reunido), vitória, crítica (Madame e queen), frente a frente, eliminação, saída, Brilho Duplo, Apagão Duplo e coroação. Nenhum erro no console, e o jogo volta à Werk Room depois da abertura.
- **Simulador:**

  | Modo | Temporadas | Resultado |
  |---|---|---|
  | Com cenas | 15 + 20 | 0 travamentos, 0 erros, todas coroadas |
  | Sem cenas | 15 ×3, mais All Stars 8 e espectadora 8 | 0 travamentos e 0 violações de regra |
  - **O aviso "contagem por eliminação" no modo com cenas vem do simulador,** não do jogo: ele mede a eliminação no instante da chamada, e agora ela acontece ao fim da cena.
  - **Erro intermitente:** uma rodada sem cenas registrou 1 erro em 1 de 15 temporadas (14 coroações). Ele não se repetiu nas 50 temporadas seguintes; fica em observação.
- Robô de QA, 420 s: nenhum erro de JavaScript e 85 telas.
  - Não completou nenhuma temporada: a queen do robô foi eliminada no ep. 3 e, na segunda, o tempo acabou no ep. 2.
  - As cenas deixam o episódio mais longo; para uma temporada completa, rodar com `--secs` maior.

### Pendências
- As frases de entrada usam 8 temperamentos × 6 modelos, mais habilidade e história. Dá para ampliar o repertório.
- A cena de crítica ainda não muda conforme a prova; só distingue passarela e desafio.

---

## 3.9.0 · 2026-12-13 · Personalidades, A Pergunta da Madame, Trajetórias, menos texto

### O que mudou
- **Personalidades de verdade (novo `src/systems/persona.js`).** Cada temperamento (debochada, caótica, dramática, vaidosa, misteriosa, festeira, raiz, doce) tem:
  - compatibilidades e choques com os outros temperamentos;
  - gosto e aversão por famílias de prova;
  - falas próprias para vitória, bottom, provocação e resposta.

  Isso agora mexe no jogo:
  - as alianças e rivalidades iniciais (e o "🎬 Rumor") seguem a compatibilidade;
  - novas alianças e rivalidades surgem durante a temporada (no máximo 3 ativas de cada);
  - a relação com a jogadora oscila conforme o jeito de cada uma: a vaidosa esfria quando você vence, a doce se aproxima quando você está no bottom;
  - na Werk Room, uma queen pode alfinetar você (−moral) ou animar (+moral);
  - no anúncio da Maxi, quem ama e quem detesta aquele tipo de prova reage;
  - no painel, a vencedora e as do bottom reagem no próprio estilo.
- **A Pergunta da Madame** (ocasional, não em todo episódio). Antes do Lip Sync de Sobrevivência, Madame Lantejoula pergunta "Quem deveria ir para casa hoje?".
  - **Quando aparece:** do ep. 2 em diante, com 6 ou mais queens, no máximo 2 vezes por temporada, com pelo menos 3 episódios entre uma e outra. Nunca na final nem no All Stars. Nas simulações apareceu em cerca de 80% das temporadas.
  - **Quem responde:** a vencedora da noite e mais uma queen (ou você). As queens respondem pela personalidade: protegem aliada, entregam rival, a doce ou a raiz às vezes se recusa, e a citada rebate num balão.
  - **Se você responde:**
    - você escolhe uma das duas ou "🤐 Não vou escolher";
    - citar alguém custa relação com ela; trair uma aliada desfaz a aliança;
    - recusar dá moral e relação, mas tira fama.
  - **O que não muda:** o veredito.
  - Tudo vai para a crônica (🗡️).
- **Trajetórias (novo `src/screens/trajetoria.js`):** linha do tempo visual por queen, com nós 👑 vitória · ★ top 2 · TOP · S · L · 💋 bottom/lip sync · ✖ eliminada · 🏳️ desistência · 🚫 expulsão. Também mostra os ícones de eventos marcantes, os contadores e até 3 momentos.
  - **Nova aba 🧭 Trajetórias** no painel lateral: cartão da queen selecionada e a lista de todas, com mini-linhas clicáveis.
  - **Na conversa da final,** o cartão da trajetória substitui o bloco de texto, com 1 momento (não 3), sem a linha "Você me contou que…" e com falas mais curtas. Continua pulável.
- **Menos texto, mais ritmo** (reformulação, não corte cego):
  - **Mini:** descrição de uma linha e chips "💪 habilidade · ⭐ +8 na Maxi". O resultado virou uma linha ("Você ficou em Nº · X × Y pts").
  - **Painel:**
    - o comentário dos jurados tem uma frase, e o detalhe só aparece em vitória e bottom;
    - a deliberação tem uma citação;
    - "Sua semana" virou um resumo com chips (o que ajudou, o que pesou, 🎯 dica) e "Mais detalhes" recolhido;
    - o conselho de risco ficou numa linha compacta.
  - **Outras telas:**
    - recap com 3 itens;
    - Formação lista só as duplas com laço;
    - Bastidores e Confessionário com instruções de uma linha;
    - dicas da passarela e da Werk Room encurtadas.
- **Universo original:** o episódio "Reading Challenge" (nome de segmento de TV) virou **"Veneno na Língua"**. A mecânica é a mesma e os saves continuam válidos, porque o episódio é guardado por índice.

- **Regra do lip sync confirmada pelo usuário:** quem vence o lip sync nunca sai.
  - **Brilho Duplo:** as duas venceram e ninguém sai. O anúncio diz "Vocês duas venceram este lip sync" e as duas ganham +1 vitória de dublagem; antes nenhuma ganhava.
  - **Apagão Duplo:** nenhuma venceu e as duas saem. O anúncio diz "Nenhuma de vocês venceu este lip sync" e nenhuma ganha vitória.
  - Isso só acontece quando as duas vão mal (nota máxima ≤ 54); antes de anunciar, ninguém é chamada de vencedora.
  - Simulação de 30 temporadas: 3 Brilhos, 7 Apagões, 0 violações.

### Bugs encontrados no caminho
- No modo dock, `#st` só mostra o último item. As respostas da Pergunta foram para um contêiner próprio (`#pgl`), e o painel rola até a última resposta.
- Quando a jogadora vencia a noite, ninguém além dela respondia. Agora sempre responde mais uma queen.

### Como foi verificado
- `npm run check` ok (agora inclui `persona.js` e `trajetoria.js`).
- Simulações, todas com 0 travamentos, 0 erros, 0 violações de regra (uma eliminação por episódio, Brilho/Apagão Duplo ≤1) e uma coroação por temporada:

  | Simulação | Temporadas |
  |---|---|
  | Normal, com expulsões | 20 |
  | Normal, com expulsões | 15 |
  | Espectadora | 10 |
  | All Stars | 10 |
- Estatística de 50 temporadas: a Pergunta apareceu em 41, entre os eps. 2 e 5. Surgiram de 2 a 6 alianças e de 2 a 10 rivalidades por temporada. A trajetória e a aba renderizaram em todas.
- Prints no Chrome em 1280×720 e 390×844: aba Trajetórias, Pergunta da Madame antes e depois da resposta, cartão na conversa da final. Nenhum erro no console.
- Robô de QA, 420 s: **2 temporadas completas**, 124 telas e nenhum erro de JavaScript.

### Pendências
- O simulador acusa repetição de "talk" e "stand" dentro da mesma temporada (partes de Maxis diferentes). Já acontecia antes desta versão; falta confirmar se conta como "jogo repetido".

---

## 3.8.3 · 2026-12-12 · Tela limpa: letreiros livres, enquadramento, textos do universo

### O que mudou
- **"Como jogar" não começa mais sozinho.** Antes começava depois de 25 s parado e a jogadora perdia rodadas. Agora espera E, espaço ou toque (`gamefx.js`).
- **Instruções fixas na jogada removidas:**
  - "segure ← → para se equilibrar" (Passarela no Fio);
  - "Aperte E para soltar a piada!" (Piada).

  O placar do Fio ficava sobre o letreiro PASSARELA e desceu para baixo da barra de equilíbrio.
- **A faixa de dica (`#whint`) saiu do topo**, onde cobria CAMARIM, PASSARELA e o letreiro do palco. Agora fica embaixo da cena, logo acima do painel, e no toque acima dos controles (`scenes.js`).
- **Enquadramento (`camTop`, só posição, sem zoom e sem mudar a escala):**
  - camarim: as cabeças e os ícones de risco dos manequins ficam visíveis, e a jogadora começa em y=126;
  - bastidores: a fileira de cima desceu para a linha 5 e a jogadora começa em y=158, então todas as cabeças aparecem e nenhum ícone cai sobre o letreiro BASTIDORES.
- **Notas da passarela:** o selo de nota não sobe mais para trás do HUD (fica limitado a `gVis().t`).
- **Cartão "Como jogar" no celular em pé:** se o título não cabe ao lado da categoria, a categoria desce para "COMO JOGAR · CATEGORIA". Título longo quebra em 2 linhas no cabeçalho. Descrição de comando em 2 linhas empurra o resto (antes encostava em OBJETIVO). Nada foi resolvido diminuindo fonte.
- **Universo original:**
  - "A Biblioteca Está Aberta" virou "O Veneno Está Servido";
  - "Dublagem pela vida" e "dublam pela vida" viraram Lip Sync/Dublagem de Sobrevivência (também em conquista, ajuda, modo Madame e falas);
  - "A Próxima Drag Superstar" virou "A Superstar da Temporada" (coroação, duelo final, crônica, conquista, Madame).
- **Textos:**
  - setas da Dança "descem" (diziam "sobem");
  - "Sua habilidade de humor/dança…" (antes "Sua humor", "Seu Dança").

### Como foi verificado
- `npm run check` ok.
- Prints no Chrome (1280×720 e 390×844):
  - Werk Room, Mini, camarim, passarela na vez da jogadora, notas da passarela, bastidores e "Como jogar";
  - sem dica sobre letreiro e sem cabeça cortada nesses quadros.
- Simulação de 15 temporadas com expulsões: 0 travamentos, 0 erros, 15 coroações.
- Robô de QA, 360 s: **1 temporada completa**, 98 telas e nenhum erro de JavaScript. Ele parou no Reflexo da Sala de Jogos porque o bloco de clicar é um `div`, não um botão. É limitação do robô; o jogo funcionava (a tela "AGORA!" já tinha aparecido).

### Pendências
- Celular deitado (844×390): o HUD cobre o topo da cena e o painel de jurados; "Pular" cortado; barra "Cores do tema" sobre a queen no Look Relâmpago.
- Celular em pé: cena numa faixa estreita, manequins das pontas cortados nas laterais.

---

## 3.8.2 · 2026-12-12 · Jogabilidade: passarela, Mini, lip sync, Retorno, espectadora

### O que mudou
- **Passarela:** o ✖ ficava atrás das cabeças das juradas (desenhadas na frente, em y=190) e não aparecia. A marca subiu de y=150 para y=116 (`runway` em `scenes.js`) e agora fica visível acima delas.
- **Marca ▶ da Mini:** a queen nasce em y=138 e a marca tinha alcance de 3 px, então apertar E não fazia nada. Se ela subia um pouco, a queen da fila "ganhava" a tecla E. Agora o alcance é de 20 px e a marca (`mk`) tem prioridade sobre as queens na escolha do mais perto (`world.js`).
- **Equilíbrio da Mini (`mres`):** as rivais usam o mesmo atributo da prova, sem sortear outro, com sorteio 0–24 (era 0–32). O minijogo pesa ×0,75 (era ×0,5). Com os elencos reais (4000 rodadas), as chances de vencer ficaram assim:
  - desempenho 50%: de 4% para 7%;
  - desempenho 85%: de 19% para 35%;
  - desempenho 100%: de 28% para 55%.

  A tela agora mostra os pontos da Mini (você × vencedora) e o que conta. O texto dizia "+10 na Maxi", mas o código dá +8, e o texto foi corrigido.
- **Lip sync com categoria e "Como jogar" errados:** o `lipGame` chamava `gDanca`/`gCanto`/`gTips` direto, fora do `wrapG`, e o `GFX.k` ficava com o jogo anterior. Agora ele informa o jogo (`GFX.k`/`GFX.o`) antes de chamar. O mesmo foi feito no duelo antigo de `season.js`.
- **Retorno:** expulsas e desistentes (`EXP`/`DES` no histórico) não entram mais na disputa. Se ninguém sobrar, o episódio segue normalmente.
- **Espectadora com final antecipada:** o `finChk` usava o `S.top4` do episódio anterior, porque o `syTop4` rodava depois do `go()`. Agora o `finChk` recalcula o `syTop4` quando o episódio muda (`S.t4ep`).
- **Minijogos antigos (`mg`) continuavam rodando depois de voltar ao menu** e puxavam o jogador de volta à Werk Room. O `title()` agora invalida o `MGID` e remove o listener de teclado, e os cronômetros do `mg` param durante a pausa.
- A tela de título mostrava "versão 3.4" e agora mostra 3.8.2.

### Como foi verificado
- `npm run check` ok.
- Prints no Chrome: o ✖ aparece acima das juradas. Apertar E logo ao entrar na Mini abre o jogo nas 5 tentativas.
- Testes de reprodução do revisor:
  - expulsa voltando pelo Retorno: de 30/30 para 0/30;
  - menu 20 s depois de sair da Sala de Jogos: continua no título;
  - Apagão Duplo no ep. 6 no modo espectadora: ep. 7 normal, igual ao modo jogando.
- Simulação de 50 temporadas (25 jogando e 25 espectadora, com expulsões forçadas): 0 travamentos, 0 erros, 50 coroações, todas as finais com 3 queens.
- Robô de QA, 420 s: 71 telas, nenhum erro de JavaScript e sem travar na marca da Mini (antes travava ali). Não chegou à coroação porque a queen do robô é eliminada cedo.

---

## 3.8.1 · 2026-12-12 · Correção de 4 bugs críticos (salvar, final, save danificado)

### Pedido
Avaliação por três agentes independentes (tester jogando, game designer, revisor de código). Corrigir primeiro os 4 bugs críticos encontrados e rodar o robô de QA.

### O que mudou
- **Salvar no meio do episódio repetia o episódio com uma eliminação a mais.** O `cont` sempre volta à Werk Room, mas o save podia ter sido feito depois da eliminação. Agora o episódio tem fase (`S.ph`): `mini()` marca `'show'`, `nxt()` limpa. Durante o show, `save()` não grava nada. A pausa troca "Salvar" por um aviso e "Voltar ao menu", e o jogo retoma do salvamento automático do começo do episódio ou do último salvamento na Werk Room. (`core.js` save/nxt, `ui.js` mini, `settings.js` pzHtml)
- **Recarregar na Grande Final pulava o Duelo Top 4 e deixava uma finalista sem colocação.** Agora o `cont` limpa `S.fin`/`S.smk`, então a final recomeça inteira.
- **A final com 2 queens travava em ciclo de "Ops!".** O `mres` montava "2º/3º" supondo 3 queens. O texto agora usa só as queens que existem. Além disso, agressão, crime descoberto e expulsão só acontecem fora da final e com 5 queens ou mais (`canExp` em `season.js`), a mesma regra da desistência.
- **Um save danificado deixava o menu em branco.** Agora `saveOk()` valida o save. O menu mostra o slot como "⚠️ Save danificado" com o botão Apagar, e o `cont` volta ao menu em vez de quebrar.

### Como foi verificado
- `npm run check` ok.
- Testes de reprodução do revisor (harness Node no scratchpad), comparando antes e depois:
  - Salvar na eliminação do ep. 2: ao recarregar volta com 9 queens (antes 8). Todas as temporadas terminam com 3 finalistas.
  - Salvar no lip sync: 0 eliminações a mais em 6 temporadas.
  - Salvar na final: `fin` limpo ao recarregar e a final termina com 3 queens depois do Duelo Top 4 (antes ficavam 4). 0 eliminações a mais em 10 temporadas.
  - Saves `{}`, `{"S":{"me":0}}`, `"texto"`, `Q` vazio e `null`: o menu aparece nos 5 casos.
  - Expulsão forçada na final com 3 queens: sem erro e sem ciclo.
- Robô de QA, 300 s: 30 telas, nenhum erro de JavaScript (eliminada no ep. 1, então não chegou à coroação).

---

## 3.8.0 · 2026-12-08 · Grande revisão: veredito único, Brilho Duplo, narrativa, conselhos e variedade de jogos

### Pedido
Revisão profunda da narrativa, da lógica de competição, das cutscenes, dos relatórios, da música e da variedade de minigames, preservando as mecânicas que já funcionam.

### O que mudou (novo módulo `src/systems/story.js`, carregado por último)
| Antes | Depois |
|---|---|
| `evt` forçava dupla eliminação/dupla salvação pelo calendário; a vencedora do lip sync podia sair junto | **veredito único** (`syVerdict`/`syDecide` → `S.vd`) decidido pelo desempenho real. Brilho Duplo só com as duas muito boas (ou elenco curto); dupla eliminação só com as duas muito fracas. Máx. 1 de cada por temporada, nunca a menos de 3 episódios uma da outra, e só se a final continuar com 3–4 |
| Brilho Duplo = texto curto | cutscene própria (`SCENES.dsave`): suspense, explicação da Madame, as duas na frente, reações do elenco por relação, escolha do jogador com efeito real; as duas seguem na competição (fama +6, laço entre elas) |
| Ficha mostrava o resultado (e a final) antes do anúncio | resultado guardado em `S.pend` e revelado só no anúncio/lip sync/coroação; conversas da final em ordem aleatória |
| Impro revelava a resposta | leitura sutil pelos atributos (atuação + humor): clara, ambígua ou nenhuma |
| "Favorita do público" voltava para "em aberto" | narrativa com continuidade (`arcOf` estável); favorita só troca se a desafiante liderar 2 semanas seguidas ou abrir 8+ pontos |
| Sem memória da temporada | **crônica** (`S.chr`): vitórias, sobrevivências, retorno, rivais que viraram amigas, quedas de favorita etc. Usada no "Anteriormente…", no diário, no face a face do lip sync, nas reações pós-eliminação e na retrospectiva da Madame na final |
| Conversa final genérica | Madame comenta fatos reais da trajetória de cada finalista |
| Conselho de passarela genérico | conselho do camarim com histórico, números de risco da própria queen, tema e alerta de repetição (repetir o mesmo risco 3x custa nota) |
| Relatório curto | "Resumo da sua semana": o que deu certo, o que pesou, atributos x média, posição, fama, reações |
| Setas apareciam 4x numa temporada | plano de jogos por temporada (`syGPlan`): sem repetir o da semana anterior, limite por tipo; lip sync alterna dança/dublagem/plateia/espelho |
| Costura = só pontos | ateliê com fase de **corte** (guiar a tesoura na linha) + costura; acabamento aparece no manequim e no nome do look |
| 6 faixas | novas faixas (samba, preparação, jogos, passarela, cine, Brilho Duplo, eliminação, bastidores, final) com transição suave e sem repetir a anterior |

### Como foi verificado
- `npm run check` ok.
- Simulação automática de ~40 temporadas completas (puppeteer, no scratchpad) conferindo a cada eliminação: a vencedora nunca sai (exceto em dupla eliminação), Brilho Duplo não elimina ninguém, dupla eliminação tira exatamente 2, no máximo 1 de cada por temporada, ficha sem resultado antes do anúncio, final com 3–4. Nenhuma violação, nenhum erro de JS.
- Robô de QA (240 s): 51 telas, nenhum erro de JavaScript; passou por retorno, "Anteriormente", camarim com conselho, resumo da semana e confessionário.

---

## 3.7.2 · 2026-12-08 · Minigames limpos: "Como jogar", fim das frases caindo, interface sem sobreposição

### Pedido
1. Trocar os minigames de "frases/balões caindo" por outro tipo de jogo.
2. Revisar todos os minigames: nada de texto estourando, sobreposto ou cobrindo teclas e elementos de jogo; explicação em etapa própria antes do jogo (e só na primeira vez); sem instruções permanentes durante a jogada; falas integradas, curtas e em áreas seguras; variedade ao estilo festa de minigames.

### O que mudou
| Antes | Depois |
|---|---|
| Stand-up e Lip Sync de dicas eram "pegue a frase que cai" | **Domine a Plateia** (`src/games/crowd37.js`): 3 setores da plateia pedem ↑/↓/E, a queen anda até eles, há chato na plateia, vaias e cut-ins. Modo stand (piadas) e modo lip (gestos) |
| Contagem genérica com instrução escrita no meio do palco | Tela **Como jogar** (gamefx.js `GTUT`): nome, categoria com cor (ritmo, reflexo, habilidade, criação, atuação, memória, decisão), queen demonstrando, teclas desenhadas como teclas, objetivo. Aparece só na 1ª vez de cada jogo/variação (`localStorage dsb_tut`); depois abre direto com a chamada rápida |
| Dicas fixas na jogada ("segure ← →…", "ande até a marcação…") | escondidas durante a jogada (estão no Como jogar) |
| Placar no centro, em cima dos letreiros dos cenários | pílula escura no canto superior esquerdo do palco, com a cor da categoria |
| Feedback (PERFEITO!, ERROU!) no meio da tela, sobre placas | salta acima da cabeça da queen |
| Rumores/avisos (`TOAST`) e balões soltos durante o jogo | avisos esperam o fim do jogo; falas vão para um letreiro de comentários no canto (um por vez, intervalo de 2,2 s) |
| Talk/Impro: caixa de diálogo sobre o letreiro, balões em cima da caixa | caixa compacta logo abaixo do letreiro (impro termina antes da placa IMPROVISO), balões removidos porque a fala já está na caixa; humor da Madame virou ícone sobre a cabeça dela |
| Impro, novela e cena com zoom durante a jogada | entram no `CAM_HUD` (sem zoom na jogada) |
| Painel de texto com mensagens durante o jogo | painel limpo nos jogos |

### Balões e textos sem sobreposição (pedido de revisão)
- Os balões eram desenhados depois de toda a interface, por isso sempre ficavam na frente do placar, das caixas, das cartas e do feedback. Agora, a cada quadro, a interface do jogo registra o que ocupa a tela (`GFX.occ`): os textos, os painéis, as cartas e os letreiros pintados nos cenários (palco, set, bar da novela, placa IMPROVISO). O balão procura um lugar livre perto de quem fala; se não houver, a fala vai para o letreiro de comentários. Na abertura e no resultado não há balão.
- O letreiro de comentários também procura um canto livre.
- O nome da prova (o cabeçalho do painel de baixo) sai durante o jogo: já aparece na abertura.
- Domine a Plateia: o chato aparece na própria plaquinha do setor (vermelha, "CORTE!"), e a fala dele vai para o letreiro de comentários. Saiu a caixa que cobria as pernas da queen.
- Piada: as cartas de escolha ficam sobre a plateia, não em cima da queen.

### Bugs do agente de QA (corrigidos)
| Bug | Correção |
|---|---|
| Ateliê por toque não chegava aos materiais (o toque ignorava o y) | `wtap(W,x,y)` |
| Domine a Plateia: tocar na queen acertava sozinho; faltava o botão E | o toque só anda; os botões ◀ ▲ ▼ E ▶ passam por `onKey` (`gpadCrowd`) |
| Lip sync "tips" com ajuda antiga (pegar 💖, fugir de 🍅) e botões que não funcionavam | texto novo; botões do Domine a Plateia |
| Salto: "POR UM FIO!" e sequência contavam com a queen invencível | obstáculo atravessado durante a invencibilidade não conta |
| Salto com zoom na jogada | entrou no `CAM_HUD` |
| Reações do resultado passando por baixo do rosto seguinte | texto quebra em linhas, e a fileira cabe na largura do cartão |
| Cut-ins (COMBO, SALTO DE OURO) cobrindo setas e obstáculos | em jogos de ação, faixa baixa: no alto (salto, fio…) ou embaixo, sobre a plateia (dança, canto) |
| Contadores "foto 6/5", "rodada 4/3"… | `Math.min(N, k+1)` |
| Canto: painel da melodia cobria o rosto | o painel termina acima da cabeça; "No tom!" vai para dentro do painel |
| Make: queens escondidas atrás do quadro do rosto e paradas | ficam nas laterais, respirando e reagindo à nota |
| Ateliê: queen na frente do manequim; rivais amontoadas; agulha invisível em tecido branco; "Retalhos" na cozinha e na marca | queen ao lado do manequim; rivais vão para as laterais; painel escuro, agulha e pontos com contorno; materiais de reserva do próprio tema |
| Luz: "POSE!" no resultado | só aparece durante a jogada |
| Domine a Plateia punitivo demais (100% de acertos = nota 47) | paciência dos setores cai mais devagar, cada acerto recupera mais, vaia −4 |

### QA rodada 2 (98 partidas, 0 erros de JS): correções
| Bug | Correção |
|---|---|
| Comentário desenhado sobre o cut-in, com a fala de um chato que já foi cortado | o comentário espera o cut-in terminar; a fala do chato sai quando ele é cortado |
| Comentário sobre personagens e sobre textos que surgem depois | o lugar livre testa também as personagens (`gfxEntHit`) e muda de lugar uma vez se algo aparecer embaixo |
| Ajuda do toque do Domine a Plateia desatualizada | "use os botões ▲ ▼ E" |
| Painéis de material e de costura do Ateliê cobrindo a queen | descem para a parte de baixo da tela |
| Cut-in na faixa do meio cobrindo as queens (piada, look, novela…) | durante a jogada é sempre faixa baixa: no alto, ou embaixo na dança e no canto |
| "FIM!" sobre o corpo da queen | no alto da tela |
| Domine a Plateia saturando em 100 | meta `T/1.8` |
| Piada e Make davam 46–48 sem apertar nada (o tempo esgotado acertava sozinho) | tempo esgotado conta como erro |
| Rival dançando por cima da queen no Domine a Plateia | dança sempre do lado oposto do palco |

### Validação
- Prints da jogada dos 18 minigames (scratchpad), revisados um a um; sem erros de JS em nenhum.
- `npm run check` ok; robô de QA: nenhum erro de JavaScript. O aviso de "travou" do robô foi a cena antes do Mini Challenge, em que é preciso andar até a marca ▶ (o robô anda ao acaso); ela segue normalmente.

## 3.7.1 · 2026-12-08 · Câmera cinematográfica e resultado dos minigames

### Pedido
O zoom estava desproporcional ("a tela fica gigantesca, depois pequena"). Pedido: close-ups planejados, com foco e intenção; transições suaves; escala consistente; close na vencedora com reações das outras queens; minigames mais vivos.

### Diagnóstico
| Causa | Efeito |
|---|---|
| (3.7.0) a escala base `G.sc` passou a depender da altura do painel de texto (`G.dockPx`), que muda a cada tela | o palco pulava de 3× para 4× sozinho |
| cada jogo pedia o zoom que queria (1.1 a 1.45, inclusive o choro crescendo a cada toque) | aproximações aleatórias, às vezes no meio da jogada, escondendo pistas/medidores |
| zoom exponencial, sem limite de cenário | entrada brusca, e às vezes aparecia o vazio fora do palco |

### O que mudou
- `world.js`: escala base só pelo tamanho da tela (`min(W/326, H/212)`); medido: 3,3,3,3 em Werk Room, painel com texto longo, tela cheia e minigame.
- `gamefx.js` — **diretor de câmera**: três planos (geral, médio = 1 degrau de pixel, close = 2 degraus, com limites), transição smoothstep com o foco indo junto, nunca mostra fora do cenário, prioridade + intervalo mínimo entre trocas, pode seguir uma entidade; durante a jogada, jogos com pistas/medidores no cenário (dança, canto, piada, ateliê, paparazzi, maquiagem, look, fio…) não aproximam e os demais ficam no máximo no plano médio. `camZoom` antigo virou pedido de plano. Cut-ins: um por vez, com respiro de 1,4 s.
- **Plano de destaque** `camInsert`: corte com clarão curto, faixas de cinema, holofote e raios girando, close do sprite (rosto/boca/busto, escala inteira, no máximo 2× o cenário), legenda deslizando e reações. Usado em: vencedora do desafio no painel (WIN), salva no lip sync, coroação.
- **Resultado dos minigames**: "FIM!" carimbado com câmera lenta → cartão com close da queen no holofote, nota contando, estrelas carimbadas, reações de amiga/rival/neutra (texto pela relação e pela nota, sem repetir na mesma tela) → "continuar". Dura 4,4 s e pode ser pulado com E/espaço/toque após 1,3 s. Balões de fala somem para não cobrir o cartão.

### Verificação
- Prints do resultado (salto), do close de vitória no painel, dos três jogos novos (look, fio, impro) jogados com teclas.
- `npm run check` ok; robô de QA 200 s: 44 telas, nenhum erro de JavaScript.

---

## 3.7.0 · 2026-12-06 · Salto refeito, acessórios integrados, minigames novos

### O que mudou
- **Bug raiz do "boneca estática"**: `world()` copiava as entidades (`Object.assign({},e)`) e os minigames animavam a cópia. Nos mundos `kind:'game'` a entidade agora é a mesma (também consertou o Paparazzi, que não virava, e a Coreografia Espelho).
- `body.js`: quadros de pulo 40–45 (agacha, impulso, encolhida, queda, aterrissagem, tropeço) pelo mesmo esqueleto; braços por ângulo; cabelo com atraso vertical (`hairV`) no passo e no pulo; franja com balanço de 1 px.
- `avatar.js` `gSalto` refeito: corrida com passo amarrado ao chão, pulo variável (segurar), buffer de pulo, colisão justa, tropeço com invencibilidade, "Limpo/Por um fio", sequência com cut-in, paralaxe, barra de progresso e chegada.
- Acessórios com fixação por vista; chapéus apoiam no crânio e comprimem o cabelo de cima; Estrelas implementado; elástico no rabo alto/maria-chiquinha; franja de perfil (Bob, Chanel, Cleópatra).
- `gamefx.js` (novo): abertura animada, resultado, cut-in, câmera lenta.
- Agentes: `src/games/minis37.js` (Look Relâmpago, Passarela no Fio, Improviso, registrados nos episódios) e reforço dos jogos de `scenes.js`; `src/systems/queenlife.js` (atividades e falas das queens, eventos, cenários vivos). Os dois agentes foram interrompidos pelo limite de uso; o trabalho foi verificado com testes e com o robô de QA.

---

## 3.6.0 · 2026-12-06 · Cabelo de perfil orgânico

### Pedido
Os cabelos de perfil pareciam um bloco: silhueta pesada, sem mechas, sem a identidade do penteado da frente. O pedido mexe **só no cabelo de perfil**. Corpo, pescoço e rosto da 3.5 ficaram intactos, e a frente e as costas foram conferidas **pixel a pixel**: estão idênticas.

### Diagnóstico (folha com os 18 penteados, frente × perfil, liso e cacheado)
| Causa | Efeito |
|---|---|
| De frente cada mecha tem um id, e a borda entre ids vira sombra; de perfil todo o cabelo tinha o mesmo id | massa única, sem separação de mechas |
| Textura de perfil = padrão repetido (diagonais no liso, "tijolinhos" no cacheado) | cara de ruído aplicado sobre um bloco |
| Silhueta = a da frente deslocada para trás e cortada na coluna 31 | parede vertical reta na nuca em perucas volumosas |
| Barra sem pontas | Chanel, Bob e Tranças terminavam em linha horizontal |

### O que mudou (`avatar.js`, bloco de perfil de `spr3`)
- **Silhueta:** o cabelo da frente é lido numa grade 10 px mais larga, e o volume de trás é comprimido para caber até x30, com a curva preservada.
- **Barra:** pontas de mecha de 3 px com comprimentos variados e bordas afiladas. Nos cachos, a borda das costas fica ondulada.
- **Costeleta:** perto da orelha a borda do cabelo recua 1 px. Antes era uma placa vertical atrás da bochecha.
- **Pintura por fluxo:** acima do centro da cabeça as mechas contornam o crânio; abaixo caem na vertical. As duas fórmulas se encontram sem emenda.
  - Linhas entre mechas interrompidas e defasadas, para não formar faixas.
  - Luz por volume (alto e frente claros, nuca na sombra) e um arco de brilho dividido por mecha.
- **Por penteado:**
  - **cachos e afro:** cachos de ~4 px como na frente, de tamanhos variados, com meia-lua clara e sombra; ~30% sem brilho, para os grupos se fundirem;
  - **Ondas Hollywood:** faixas em S que atravessam as mechas, como na frente;
  - **Tranças:** tranças separadas por um vão escuro, com espinha por dentro;
  - **"Mechas" (luzes):** uma mecha a cada três mais clara, como na frente;
  - **coque e space buns:** o nó é separado da cabeça por uma costura e tem luz de contorno no alto, que lê até em cabelo preto.

### Processo
1. Folha dos 18 penteados para o diagnóstico. Pilotos ampliados: Volumosa, Longa, Chanel e Cachos.
2. Primeira versão: as mechas lisas viraram anéis concêntricos e os cachos viraram pontinhos de glitter. Ajustados: linhas interrompidas e cachos maiores.
3. Bug encontrado: a textura "Mechas" (luzes) estava sendo tratada como ondulada. Corrigido.
4. **Crítica independente** (agente de direção de arte, pixel art, design de personagem e animação). Itens aplicados:
   - quebras defasadas (havia efeito "persiana");
   - cachos irregulares;
   - costeleta;
   - tranças separadas;
   - luz de contorno no coque;
   - ondas em S;
   - topo do Chanel e do Bob mais liso (arcos com cara de capacete).

### Verificação
- Comparação antes/depois dos 18 penteados: `../comparacao-cabelo-perfil-3.5-vs-3.6.png`.
- Caminhada de 8 fases (sementes 7 e 42): a textura está presa à cabeça, então não "nada" com o passo. O cabelo não pisca nem descola.
- Frente e costas idênticas à 3.5 (diferença de pixels = 0).
- `npm run check` OK. Robô de QA 240 s: 27 telas, nenhum erro de JavaScript.

### Pendências
- **Movimento secundário:** a crítica sugeriu pontas dos longos com 1 px de atraso, última fileira de cachos descendo 1 px e rabos balançando defasados. Hoje só existe o pêndulo geral do cabelo abaixo do queixo.
- **Presos:** o rabo alto não mostra o elástico no alto da cabeça; a maria-chiquinha de perfil mostra só um rabo discreto.
- **Franja de perfil:** no Bob, no Chanel e na Cleópatra, uma aba mais marcada sobre a testa reforçaria a identidade.

---

## 3.5.0 · 2026-12-06 · Vistas laterais coerentes com a frente

### Pedido
Revisar os perfis: pescoço sumido, corpo estranho, rosto pouco bonito e cabelo simplificado. A **frente é a referência**; nada de redesenho, só correção do perfil (a cabeça continua a de `spr3`, mesmo tamanho).

### Análise comparativa (antes de redesenhar)
Feita com um mapa de pixels das regiões da cabeça (frente × perfil) e com uma **crítica de arte independente** (agente separado: direção de arte, design de personagem e anatomia).

| Área | Problema | Causa |
|---|---|---|
| Pescoço | Não aparecia | O rosto de perfil ia até a linha 28 (de frente termina na 26). O queixo encostava no ombro (linha 29) e cobria o pescoço. |
| Queixo/mandíbula | Queixo comprido, mandíbula em diagonal reta | Mesma causa: 2 linhas a mais que a frente |
| Nuca | Cabelo cobria a nuca por cima do pescoço | Cabelo até a linha 29 ia para a camada da frente |
| Tronco | Fino e reto perto da frente | Ombro com 6 px, costas retas, sem trapézio (perfil começava na 29, frente na 28) |
| Cabelo | A mecha que emoldura o rosto de frente sumia | De perfil todo o cabelo abaixo do queixo ia para as costas |

**Piloto:** a queen de cabelo curto (bob prateado), que não tem volume escondendo mandíbula, nuca e ombro. Depois foi validado com cabelo liso longo, cacheado e afro.

### O que mudou
- `avatar.js` (perfil de `spr3`):
  - Rosto termina na linha 26, como na frente. Ficam: lábio de cima projetado, lábio de baixo recuado e queixo arredondado. A mandíbula sobe até a orelha.
  - Luz da testa só até a linha 16.
  - Orelha aparece quando o cabelo não a cobre. O brinco subiu 1 linha.
  - Cabelo da nuca vai para trás do pescoço.
  - **Mecha do lado próximo:** em perucas que de frente passam do queixo, uma mecha de 4 px cai atrás da orelha e por cima do ombro. Tem luz própria (borda clara, sombra atrás, fios ou cachos).
- `body.js`:
  - Pescoço de perfil inclinado (`NECK_S`): nuca atrás da mandíbula, garganta à frente, sombra sob o queixo.
  - Tronco de perfil começa na linha 28 (trapézio). `SIDE_F`: escápula (x19), busto e quadril 1 px mais cheios. `SIDE_M` ganhou o trapézio.
  - Ombro do braço de perfil no centro do tronco (16,3; 30).
- A frente e as costas não mudaram.

### Verificação
- Comparação antes/depois: `../comparacao-perfil-3.4-vs-3.5.png`.
- Folhas com 14 queens (sementes 7 e 11) nas 3 visões, caminhada de 8 fases e mão na cintura.
- `npm run check` OK.
- **QA independente** (agente separado, que não escreveu o código):
  - Robô jogando 300 s: 31 telas, **nenhum erro de JavaScript**, nenhum travamento.
  - Caminhada de 8 fases em 24 queens (sementes 3, 21 e 42): cabeça, pescoço e mecha com **0 pixels diferentes** entre quadros (sem piscar, a mecha não se solta).
  - Sentada e poses de passarela coerentes; saias e capa de perfil sem buracos; pés no chão.
  - Achado e corrigido: fenda em "V" entre a mecha nova e o volume de trás em perucas lisas longas (agora preenchida com cabelo de trás).

### Pendências
- **Cabelo cortado na borda do sprite (coluna 31 de perfil):** já existia antes. Afeta perucas volumosas e longas (~72% dos perfis encostam na borda); a mecha nova piorou um pouco (+1%). A correção é alargar o canvas de perfil, o que muda o enquadramento em todas as cenas, por isso ficou para uma versão própria.
- A mecha não balança no passo (só o volume de trás balança); dá para deslocar a ponta 1 px nas fases de impulso.
- Fora dos sprites (achados do robô, não confirmados à mão): "Continuar" depois de "Fim da jornada" recarrega a temporada eliminada; o Diário aberto durante o Filme de Terror não pausa a prova; no Lip Sync a adversária encosta na borda esquerda do palco.

---

## 3.4.0 · 2026-12-06 · Volta à cabeça original + refinamento do perfil

### Decisão
O jogador avaliou as reformulações da 3.3 (cabeça nova em volume) e de uma primeira tentativa de 3.4 (cabeça menor e corpo esticado) como piores que a primeira versão. Pediu para **preservar a primeira versão e só refinar**: perfis, nariz, frames e cabelo.

As versões foram comparadas com o mesmo elenco: v2.0, v3.0, 3.2, 3.3 e 3.4. A cabeça original desenhada à mão (`spr3`) é a mesma na v3.0 e na 3.2. A "primeira versão" de referência é a **3.2**: cabeça original sobre o corpo novo de 64 px com caminhada de 8 fases.

### O que mudou
- **`head.js` (cabeça em volume da 3.3) foi removido.** `head4()` volta a usar `spr3(..., HO=1)`, ou seja, rosto, cabelo e acessórios originais. As tentativas descartadas foram guardadas fora do projeto.
- **Corpo:** `body.js` voltou ao da 3.3, que já trazia os ajustes da 3.2. Ficaram:
  - cabelo em pêndulo, sem pontas "voando";
  - poses de passarela 30–34;
  - ombros 13–14 px;
  - contorno tingido.
- **Bug antigo corrigido:** no modo "só cabeça", a camada de cabelo de trás nunca era desenhada. Na 3.2 isso fazia o black power sumir de frente e o cabelo longo ser cortado nos ombros (`avatar.js`, `if(HO&&!back)`).
- **Perfil redesenhado com cuidado.** Antes era o círculo do rosto de frente cortado, com o nariz como 1 pixel solto no meio da bochecha.
  - Agora o perfil segue a linha de `SPL`: testa reta (x9), nariz de botão de 1 px (linhas 21–22), lábios (24–26) e queixo (27–28). A mandíbula volta até o pescoço (`SBK`).
  - O olho de lado tem 3 px (íris na frente, branco atrás), com os cílios saindo do contorno.
  - O rosto de frente não mudou.

### Verificação
- Comparação lado a lado v3.0 / 3.2 / atual com o mesmo elenco.
- Folha de caminhada em 8 fases (frente e perfil), pose de passarela e sentada: a cabeça é idêntica em todos os quadros.
- Passarela no jogo (`runway(0)`).
- Crítica independente de um agente de direção de arte.
- `npm run check` OK.

---

## 3.3.0 · 2026-12-06 · Rostos, cabelos e passarela

### Diagnóstico (por que as queens pareciam estranhas)
| Causa | Efeito |
|---|---|
| O perfil era a cabeça de frente cortada ao meio, sem nariz, queixo nem mandíbula | rosto "achatado" de lado, com um degrau reto |
| O sprite ignorava quase todos os traços do criador (formato do rosto, olhos, sobrancelha, nariz, boca, maquiagem, blush, marcas, estilo de make) | todas com o mesmo rosto |
| O cabelo era uma máscara 2D por visão com textura de ruído | blocos de pixels sem mechas; frente e perfil não combinavam |
| `body.js` (3.2) desenhava as pontas do cabelo duas vezes ao andar, com saltos de 1 px nas linhas 36 e 38 | **bug do cabelo "voando" na passarela** |

### Como foi feito (agentes)
- **Direção de arte + design de personagem + engenharia:** feitos por mim, em sequência, porque tudo acontece no mesmo gerador (`head.js`).
- **Crítica de arte independente:** um agente separado, que não escreveu o código, analisou as folhas de sprite. Ele entregou 10 correções em nível de pixel, quase todas aplicadas:
  - perfil sem "zíper" nos lábios;
  - olho de perfil recuado;
  - linha da mandíbula;
  - boca uma linha acima;
  - olho em amêndoa;
  - pele clara separando a sobrancelha da sombra;
  - contorno de bochecha;
  - contorno tingido;
  - cachos redesenhados;
  - risca e franja irregular.
- **QA independente:** um agente separado jogou com o robô, conferiu prints e mediu o desempenho (resultado abaixo).

### O que mudou
- Novo `src/render/head.js`: rosto por visão + peruca em volume (ver `TECHNICAL_DOCUMENTATION.md`).
- `body.js`:
  - usa `head5`;
  - balanço do cabelo em forma de pêndulo, sem duplicar as pontas;
  - poses de passarela 30–34 com `POSE4` por personalidade;
  - contorno externo tingido;
  - ombros +0,4 px por lado.
- Os acessórios de cabeça, óculos e brincos foram redesenhados para o rosto novo.

### Iterações visíveis nas folhas
1. Primeira versão: lábios de perfil em bloco 3×3, "careca" na nuca vista de costas (a mandíbula 3D ia até a nuca) e cabeça raspada do moicano cinza. Os três foram corrigidos.
2. Cabelo longo de perfil caía ao lado do braço, e o Chanel tinha cara de capacete. Agora o cabelo deita nas costas abaixo dos ombros, e o corte reto inclina em direção ao queixo.
3. Correções da crítica de arte (lista acima).
4. A textura nova de cachos virou "tijolinhos". Foi trocada por cachos 4×4 desencontrados.

### Verificação
- **Folhas de teste:**
  - elencos sorteados por semente, nas 3 visões, parados, na caminhada de 8 fases (de frente e de lado) e nas poses de passarela;
  - de frente, que é a visão da passarela, o cabelo fica preso à cabeça em todos os quadros.
- **QA independente:**
  - `npm run check` sem erros;
  - robô jogando 300 s: 37 telas, **nenhum erro de JavaScript** e nenhum travamento;
  - nos prints de Show de Talentos, Camarim, Lip Sync, Comercial e seleção de queen, o cabelo nunca aparece solto nem duplicado, as personagens estão alinhadas ao chão e os balões ficam no lugar.
- **Passarela ao vivo** (temporada forçada até `runway()`, 14 prints): queens desfilando de frente, pose da personalidade na marca, volta de costas e juradas sentadas de costas. Tudo correto.
- **Desempenho (achado do QA):**
  - a primeira geração de cada cabeça custava ~25–50 ms;
  - ajustes: o *ray-march* só varre as linhas onde há cabelo, com alcance de profundidade limitado e passo de 0,45;
  - medido depois: **~12 ms por cabeça** (30 cabeças = 360 ms);
  - novo `head5Warm()`: pré-gera as cabeças do elenco nos momentos ociosos (`requestIdleCallback`), então a primeira cena não engasga.
- **Bug fora dos sprites (achado do QA):** a Foto Relâmpago mostrava "último: NaN%" quando a jogadora apertava antes do primeiro quadro da animação. Agora a posição é calculada pela fórmula do movimento (`core.js`).

### Pendências
- De frente, perucas longas escondem o braço do mesmo lado quando a queen está parada. A ordem das camadas está fisicamente correta, mas a leitura da silhueta fica pior.
- De perfil, perucas muito volumosas deixam só ~4–5 px de rosto visível.
- Lip Sync: o painel da letra cobre a cabeça das queens (interface, não sprite).
- O robô ainda pula a passarela e o painel; vale ensiná-lo a jogar essas telas.

---

## 3.2.0 · 2026-12-06 · Personagens e animação

### Análise crítica do sprite antigo (32×56)
| Problema | Efeito na tela |
|---|---|
| Cabeça ocupava metade da altura (linhas 0–28 de 56); tronco e pernas com 12 px cada | corpo "atrofiado", pouca leitura de figurino |
| Caminhada com **2 quadros**, pernas retas só inclinadas | andar de tesoura, sem joelho nem pé |
| Sem subida/descida, sem balanço de quadril, cabelo e saia rígidos | movimento mecânico |
| Quadro escolhido pelo tempo (`ft*8`), não pela distância | pé patinando no chão |
| Parada totalmente estática; todas as queens andavam igual | elenco sem personalidade corporal |

### Nova direção (arte + animação)
- Sprite **32×64** com a **mesma cabeça** (identidade preservada: perucas, rostos e acessórios continuam vindo de `spr3`), corpo novo sobre esqueleto.
- Caminhada de **8 fases** dirigida pela distância; pé de apoio preso ao chão; movimento secundário em cabelo e saia; respiração na parada.
- **5 jeitos de andar** derivados do atributo mais forte (tabela em `ART_DIRECTION.md` §7).
- 10 modelos de figurino desenhados diretamente no corpo (antes eram faixas de cor sobre um molde único).

### Implementação
- Novo `src/render/body.js` (esqueleto, poses, figurinos, `spr4`, `sprC`, `sprFrame`).
- `avatar.js`: `spr3` ganhou o modo "só cabeça" (`HO`); balões e marcadores reposicionados.
- `scenes.js`: entidades usam `sprFrame(e)` e são desenhadas 8 px mais acima (pé na linha 63).
- `narrative.js`: escala do sprite na cena de narrativa ajustada à nova altura.

### Iterações a partir das folhas de teste
1. Primeira versão: luz invertida nos membros (lado iluminado à direita) → sinal corrigido.
2. Barra da saia não acompanhava a descida do corpo → corrigida.
3. Braços de frente finos e abertos em V, pescoço longo, tronco estreito para a cabeça → ombros ~0,4 px mais largos por lado, linha de trapézio (pescoço visível de 4 para 2 linhas), braços mais grossos e com o punho junto ao quadril.
4. Na caminhada de perfil o antebraço chegava à horizontal (gesto de "apontar") → balanço de 30° para 24° e antebraço limitado a 60°.

### Verificação
- `npm run check` sem erros.
- Folhas de contato com 12 queens × 3 visões × quadros de parada, caminhada, aceno, mão na cintura e sentada.
- **No jogo** (robô de QA, 300 s, 48 telas): nenhum erro de JavaScript; conferidos nos prints a Werk Room (queens paradas com poses diferentes, colisão e caminho intactos), o camarim (caminhada de perfil da jogadora), a passarela, o confessionário (enquadramento do sprite) e a seleção de queens.

### Pendências
- Pose sentada de perfil ainda simples (pernas curtas); aparece pouco (juradas).
- Costas: o cabelo cobre quase todo o tronco em perucas volumosas (fiel ao penteado, mas esconde o figurino).

---

## 3.1.0 · 2026-12-06

### Como o trabalho foi organizado
O pedido era um estúdio com especialistas (coordenação, direção criativa, game design, arte, animação, UX, engenharia, áudio e QA). Na prática:
- **Coordenação, direção criativa, game design, UX e engenharia** foram feitos em sequência pela mesma pessoa, porque mexem nos mesmos arquivos compactados (`core.js` principalmente). Várias pessoas editando ao mesmo tempo ali gerariam conflitos.
- **QA** foi feito de forma **independente**: um robô que joga sozinho (agora em `tools/qa-bot.cjs`) e um revisor separado, que não participou da implementação e conferiu as mudanças comparando com o backup da 3.0.
- Backup da versão anterior: `../backup-drag-superstar-brasil-v3.0.zip` (criado antes de qualquer alteração).

### Diagnóstico (fase 1)
O projeto já era um jogo completo e bem acabado, não um protótipo: temporada com 7 episódios e final, 15+ minijogos, Werk Room andável, relações, confessionário, narrativa, conquistas, áudio sintetizado e pixel art própria (sprites 32×56 gerados por código). Por isso a estratégia foi **preservar e aprofundar**, não reescrever.

Problemas encontrados:

| # | Problema | Gravidade | Como foi achado |
|---|---|---|---|
| 1 | 12 botões com `onclick=title()` ("Menu", "Voltar ao menu", "Salvar e voltar ao menu") davam erro: dentro de um handler inline, `title` é o atributo `title` do botão (texto), não a função | **crítica** | robô de QA + verificação automática de todos os nomes usados em `onclick` |
| 2 | Bordões, quadros e nomes do programa de TV (Shantay/Sashay, Untucked, Snatch Game, Rusical, Condragulations, "Lip Sync for Your Life/Legacy", Smackdown) e 24 nomes que parodiavam queens reais | alta (identidade e direitos) | leitura do código |
| 3 | A nota da semana era coerente, mas **invisível**: a jogadora não sabia por que caiu no Bottom | alta (design) | leitura de `run()` |
| 4 | Amizade aparecia com decimais (`550.4194577`) | média | print do robô |
| 5 | `window.onerror` escondia erros sem registrar nada | média (manutenção) | robô de QA |
| 6 | HUD da final: "GRANDE FINAL · Grande Final" | baixa | print do robô |
| 7 | Fofoca da Werk Room aparecendo por cima da coroação | baixa | print do robô |

### O que mudou (fases 3 e 4)

**Correções**
- `onclick=title()` → `onclick=window.title()` nos 12 lugares (`core.js`, `madame.js`, `avatar.js`, `ui.js`, `progress.js`, `settings.js`). Verificado que nenhum outro nome de função usado em handler inline colide com propriedades de elemento ou do `document`.
- Amizade arredondada na exibição (`ui.js`, `core.js`).
- `window.onerror` continua mostrando a tela amigável, mas agora registra o erro no console.
- HUD da final sem repetição; `TOAST` limpo ao entrar na coroação (`menus.js`).

**Identidade original** (direção criativa)
- Vocabulário próprio do universo, aplicado por script que falhava se algum trecho esperado não existisse. Tabela completa em `ART_DIRECTION.md`.
- Conferido que nenhuma lógica comparava os títulos antigos como texto.

**Ficha de avaliação** (game design + UX)
- `run()` agora grava as parcelas da nota da jogadora em `S.card`. **A fórmula não mudou**: os termos só ganharam nome (o sorteio do imprevisto de passarela foi guardado numa variável antes de somar).
- Novo `src/systems/scorecard.js` + estilos `.sc-*` em `theme.css`. Abre no overlay da pausa.
- Ajustes depois do primeiro teste visual: a ficha abria rolada até o fim (o foco no botão rolava a lista) → `focus({preventScroll:true})`; o talento-base (~+30 a +40) achatava as outras barras → a escala ignora as linhas de talento.

**Ferramentas e documentação**
- `tools/qa-bot.cjs` e `npm run qa`; `scorecard.js` e o robô entraram no `npm run check`.
- `GAME_DESIGN_DOCUMENT.md`, `ART_DIRECTION.md`, `TECHNICAL_DOCUMENTATION.md`, este log; README atualizado.

### Verificação (fase 5)
- `npm run check`: sem erros de sintaxe.
- Robô de QA, 10 minutos (versão 3.1): **nenhum erro de JavaScript**, 156 telas distintas visitadas, várias temporadas completas até a coroação (o contador de temporadas do robô contava a mesma coroação várias vezes; corrigido depois dessa rodada).
- Ficha: a soma das linhas bateu com a nota real nas duas rodadas medidas (39,05 = 39,05 e 51,57 = 51,57).
- Prints conferidos: painel de jurados com o botão da ficha, ficha aberta, lip sync ("Lip Sync de Sobrevivência"), coroação.

**Revisão independente de QA** (revisor que não participou da implementação):
- Fórmula da nota: 3.0 e 3.1 comparadas com o mesmo estado e sorteio fixo em 16 cenários (normal, grupo, dupla, sabotagem com guarda, All Stars, final, espectador) → `S.res` e `S.ord` **idênticos**.
- Soma da ficha = nota real (diferença ≤ 4e-14). Espectador sem botão, save antigo sem erro, Esc fecha e despausa, layout ok em 390 px.
- Todos os botões de voltar ao título testados na prática.
- Achados e corrigidos em seguida: "Legacy" restante em 4 textos do pacto All Stars; amizade sem arredondar na tela de formação de grupos; botão "Fica: Fulana fica" (palavra repetida) no modo Madame; a linha "Execução no minijogo" não dizia que inclui bônus de narrativa e talismã; dica falava em "nota" quando eram pontos; na final, "faltaram X para a 1ª" virou "faltaram X para o Top 2"; o foco do teclado agora volta ao botão da ficha ao fechar; o robô não sabia segurar botões ("Segure e Solte") e terminava sem erro mesmo travado — agora segura, acusa travamento de ~60 s e acusa rodada longa sem nenhuma coroação.
- Robô de QA depois das correções: 500 s, 1 temporada completa, 105 telas, nenhum erro.

### Decisões
- **Não migrar para ES Modules nesta versão.** Justificativa e caminho incremental em `TECHNICAL_DOCUMENTATION.md` §9.
- **Não reescrever a arte.** A pixel art existente já segue regras consistentes; o `ART_DIRECTION.md` documenta essas regras para que conteúdo novo mantenha o padrão.

### Pendências conhecidas (backlog)
- Ficha também para o lip sync; histórico de fichas no painel 📊 Desempenho.
- Na final com Top 4 (caminho `finale()` → Duelo Final), o botão da ficha não aparece (sem erro; na final com Top 3 aparece).
- O Tab não fica preso dentro dos diálogos (pausa e ficha); o robô ainda não testa o modo espectador.
- Desafio de costura com orçamento de materiais.
- Modo Carreira (várias temporadas com a mesma queen e evolução de atributos).
- Formatar os arquivos compactados e iniciar a migração incremental descrita na documentação técnica.
- Em telas de 1280×800, alguns minijogos de palco desenham caixas que encostam no HUD do topo; vale revisar o enquadramento da câmera nesses minijogos.

---

## 3.0.0 · 2026-11

Confessionário, narrativa da temporada, conquistas e talismãs, pausa e configurações, nova direção de arte da interface, cortinas de transição, efeitos de luz, trilha por cena e remoção do sprite antigo 28×48. Detalhes no README, seção "Novidades da versão 3.0".

## 2.0

Versão anterior; backup em `../backup-drag-superstar-brasil-v2.0.zip`.
