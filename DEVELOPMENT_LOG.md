# Registro de Desenvolvimento · Drag Superstar Brasil

Formato: o mais recente primeiro. Cada versão diz **o que mudou, por quê e como foi verificado**.

---

## Em andamento (depois da 23.0.0) · Penteados novos e minijogos inéditos

- **Seis penteados novos** desenhados no `cabelo28.js` (frente, lado e costas, no sprite e no retrato): Coroa de tranças, Pompadour, Sereia, Locs, Coração e Leque.
  - `pecas27.js` registra os nomes (`HAIR49`) e marca quais são presos; `conteudo48.js` (seção 5) põe os longos na lista de cabelos altos, inclui os penteados nos temas e dá um equivalente aos retratos sem drag (`hair27`).
  - Queens novas ganham um dos seis em 16% das vezes.
- **inedito49.js + inedito49.css**: dois minijogos inéditos, como mini challenges.
  - 🛍️ **Brechó de Luxo** (leilão): o cliente pede um estilo, você tem um orçamento em paetês e disputa sete lotes com duas colegas. E dá lance, P deixa passar; o martelo conta "dou-lhe uma, dou-lhe duas, vendido!". A nota soma as três peças do estilo e os paetês que sobraram; peça fora do estilo pesa contra. Costura melhora a estimativa de até onde as rivais vão.
  - 🛼 **Roller Disco** (equilíbrio + ritmo): ← → mantêm o corpo no centro enquanto a pista empurra; E no tempo das marcas do DJ. Passo fora de equilíbrio vale metade, ★ é giro e recentra, cair custa caro. Dança deixa a pista mais estável.
  - Registrados em GAMES, MG4S (cartão), MG4MI e SYCAT (rodízio de minis), SYFAM, SKMAP, G9T, GH, TUT25 e no Guia da Tina. Notas do júri em `S.mx7` (coerência/orçamento, timing/equilíbrio).
  - Viram a mini padrão da "Design Challenge" (Brechó) e do "Girl Group" (Roller). O rodízio da temporada ainda pode trocar.
- Observado nas simulações e anterior a esta mudança: quando a "Escola de Samba" sai na mesma temporada de uma final clássica, o coreo7 aparece duas vezes (também acontece sem o arquivo novo).

## Em andamento (depois da 23.0.0) · Dinâmicas especiais, Edição Diamante exclusiva, conteúdo novo e limpeza

- **dinamica46.js**: as regras especiais da temporada viram história, guardada em `S.t18.d46`.
  - Revelação: o voto do público ganha cena própria (as três piores, depois a apuração com porcentagens e quem foi dublar no lugar).
  - Desenvolvimento: as queens comentam a regra na Werk Room a cada episódio (público, madrinha, trono, casas, júri, moeda, relicário, infiltrada, corte).
  - Consequências: a salva pelo público ganha fama. Quem foi dublar no lugar guarda mágoa (com você vira memória m45; entre elas, afinidade). Ser escolhida como protegida da madrinha vira gratidão.
  - Untucked e confessionário têm assunto sobre o que a regra fez naquela noite, e o resumo de fim de temporada conta tudo.
- **diamante47.js + diamante47.css**: a Edição Diamante com identidade própria.
  - Visual de cristal e prisma, branco e iridescente, no lugar do ouro do tema Realeza.
  - Entradas que citam os títulos de cada campeã e confessionários de legado.
  - Grande final com a "Cerimônia dos Diamantes": homenagem às finalistas e as campeãs eliminadas dizendo quem merece. O título final é "A Campeã das Campeãs".
- **conteudo48.js**:
  - Os temas de passarela das provas novas ganham as peças desenhadas depois (perucas, estampas, acessórios) e 8 nomes de look cada; os temas antigos ganham 3 nomes cada.
  - 6 cores novas de peruca e 4 de batom. Cores novas de sombra ficaram de fora: o desenho usa uma paleta "viva" (VEC) de 12 cores copiada em 5 arquivos.
  - Duas produções novas no Estúdio: "O Castelo da Madrugada" (drama gótico, cenário do castelo que existia e não era usado) e "Hotel Paetê" (comédia).
- **Memória e menus**:
  - A sabotagem só vira memória quando ela viu (sinal direto da fala).
  - Quem guardou mágoa usa o batom contra você ou uma aliada sua e diz por quê ("Isso é pelo ep. N").
  - Tirar uma aliada sem ser traição fica registrado como "aliada", com o contexto.
  - No menu da Werk Room, as ações bloqueadas vão para um grupo recolhido "🔒 Ainda bloqueadas".
- **Limpeza**: saíram o painel da antiga aba ♟️ Jogo (`esPainel`) e o trecho do reencontro38 que mirava o layout antigo da trajetória.

## Em andamento (depois da 23.0.0) · Hall comparativo, dublagens mais justas, contexto da eliminação e memória

- **hall43.js**: o "voltar" da trajetória devolve o Hall da Fama no mesmo ponto (rolagem e fitas abertas). A trajetória ganhou os fatos de cada temporada (provas, dublagens, rivais, alianças, quem saiu pelas mãos dela) e um **⚖️ Comparar campeãs** (até 3 lado a lado, com barras, coroas para o melhor número e um gráfico de evolução).
- **lip44.js**: uma conta só para toda dublagem (core `dols` e a final em season.js). A música tem perfil e dificuldade, e entram também experiência, ensaio com retorno decrescente, energia, confiança, torcida e um fator do momento. Ensaiar 3× soma de 10 a 14 pontos, não garante vitória. O Diário registra a música e as notas.
- **Contexto da eliminação** (estrategia42 + camarim20 + legado39): o jogo distingue traição (havia outra opção), escolha entre duas amigas, laço desgastado, desempenho, necessidade estratégica e pressão de aliança. A reação é proporcional, e na pressão a culpa vai também para quem pediu.
- **memoria45.js**: uma memória por queen (S.pol.m45) com o fato, a intensidade e o estado. Fontes: pedido ignorado ou atendido, pacto cumprido, quebrado ou recusado, promessa, amiga eliminada, lado no barraco, aliança rompida, shade e sabotagem. Na troca de episódio, pela personalidade e pela amizade, ela fica ressentida, finge, entende, guarda para depois (pesa no batom dela contra você) ou espalha (as amigas esfriam). Dá para pedir desculpas, explicar ou bancar a decisão, na Werk Room (👥) e no Untucked (o assunto aparece primeiro). A opinião sobre o batom agora é coerente com o que ela pediu.
- **Menus**: a aba ♟️ Jogo saiu (o estilo de jogo aparece em 👥 Amizades). As perguntas de estratégia viraram um só assunto, "♟️ Falar do jogo", que muda por formato. No All Stars: estilo, voto no batom e as outras. Nas temporadas clássicas: a mais fraca, a maior ameaça, contra quem dublar e quem devia estar no bottom. A resposta depende da confiança (quem está magoada desconversa, quem é manipuladora pode mentir). Ordem dos assuntos: memória → hoje → jogo.

## Em andamento (depois da 23.0.0) · All Stars: perguntar o jogo, aba ♟️ Jogo, noite com conversa e lip sync equilibrado

- **Perguntar como ela joga** em mais lugares: Werk Room (aba 🤝 Estratégia: "Como você decide o batom?" e, com amizade 450+, "Como as outras jogam?", gastando uma ação) e Untucked (os mesmos assuntos, mais "O que você achou da escolha do batom?", gastando um momento 🥂). Quem não é sua amiga pode **blefar** (oportunistas e calculistas mais), e a fofoca sobre outra queen erra 1 vez em 4. O que foi dito fica como "o que ela disse" (`J.dis`) até ser confirmado. Usar nos Bastidores um argumento de estilo falso pesa contra você e revela o estilo verdadeiro.
- **Aba ♟️ Jogo** (só no All Stars) no lugar do bloco que estava em cima do Desempenho: você (fama e palavra), quem já mostrou como joga (cartões por estilo, com as últimas escolhas e mudanças), quem ainda é mistério (o que parece ou o que disseram), últimas escolhas do batom e legenda dos 7 estilos.
- **Fim da noite com conversa**: a sala "Depois do batom" (lgNoite) só mostrava as reações, com o controle desligado. Agora tem "🥂 Ficar e conversar", que abre o Untucked de verdade (andar, momentos, assuntos), ou "Ir dormir". Os botões ficam lado a lado e o painel mostra até 3 reações, para não cortar.
- **Lip Sync pelo Legado equilibrado**: só a sua nota no minijogo entrava (+0,9 por ponto acima de 55, em cada quesito) e a adversária dublava no automático: nota 65 dava ~90% de vitória e 75 dava 100%. Agora ela tem a performance dela (perto de 67, +2 por vitória até +6, ±18 de sorte da noite) e conta a diferença (`S.lpPerf = 55 + (sua − dela) × 0,8`, a sua nota real volta depois). Com habilidades iguais: 55 → 28-40%, 65 → 54-64%, 75 → 76-86%, 85 → ~95%. O Diário mostra o placar ("você 72 × 80 Fulana"). Só no All Stars; a final e as temporadas clássicas não mudaram.

## Em andamento (depois da 23.0.0) · Estratégia do batom no All Stars (estrategia42)

Não basta ser a melhor queen: também é preciso saber jogar.

- **Estilo de jogo por queen** (`S.pol.jog`), sorteado por temporada a partir da personalidade: ⚖️ Justa, 🗡️ Assassina, 🛡️ Leal, 🔭 Visionária, 🔥 Vingativa, 🎲 Oportunista, ♟️ Calculista. O estilo muda com o que acontece: perder a amiga pelo batom pode virar Vingativa; a leal traída vira Oportunista; na reta final (5 ou menos), justas e leais podem virar Assassinas ou Calculistas.
- **7 motivos no batom**, lidos dos fatos e pesados pelo estilo: a mais forte (cvThreat), a pior da semana (nota da noite), proteger aliada/amiga, ameaça futura (habilidades + tendência, quem ainda não domina), rival/traidora, trair um laço que deixou de ser útil, conveniência (mesma especialidade, braço direito de inimiga, saída sem revolta, disputa no placar). Somam-se o que ela ouviu nos Bastidores (cvWhy: promessas, mentiras, pedidos, memória do legado39) e um "humor da noite" (35%: um motivo fala mais alto). `cvDecide` foi substituído por essa conta.
- **Motivo e polêmica (0-4) em cada escolha**, com consequências: justa (+palavra, +simpatia), mais forte (+fama, as favoritas miram nela), protege (panelinha: mira nas duas), traição (−palavra, as outras alianças dela esfriam ou acabam), conveniência, rival. Polêmica ≥2: revolta das amigas de quem saiu e pacto de vingança (aliança com alvo, que o cvWhy já cobra).
- **Onde aparece**: a vencedora justifica a escolha em "Depois do batom" e outra queen questiona; a noite (lgNoite) mostra as consequências; a Werk Room discute a última escolha; Bastidores ganham a cena "a vencedora pensa alto" (revela o estilo); painel Desempenho ganha "O jogo do elenco" (estilo conhecido ou "?", histórico de escolhas, mudanças, a sua fama e palavra).
- **Você**: na tela do batom, "Como o elenco vai ler a sua escolha" (motivo, polêmica, quem vai sentir) e a sua fama de estilo; em risco nos Bastidores, "Perguntar como ela vai decidir" (revela o estilo) e, com o estilo conhecido, um argumento na língua dela (funciona ou queima conforme os fatos); o confessionário do batom vira "Sobre a minha jogada" com falas por motivo.
- Testes: `tools/sim.cjs` (AS) agora conta motivos, estilos, polêmica e laços. 16 temporadas: pior 38, futura 21, forte 24, protege 12, conv 6, rival 5, camarim 4 (traições aparecem quando há laço com quem está em risco). `test-camarim` ganhou 6b (estilos) e 8b (motivo/polêmica/justificativa); as checagens de pedido e aliança passaram a medir o peso da decisão (sem piso de 0%); e a falha intermitente antiga (1 em ~40) era uma desistência aleatória na virada de episódio: desligada nesse trecho do teste.

## Em andamento (depois da 23.0.0) · Confessionário orgânico, enredos da temporada e habilidades em ordem fixa

- **Habilidades em ordem fixa.** A ficha da queen, o painel Desempenho, o quadro do tutorial e a ficha antiga listavam da maior para a menor. Por isso as queens pareciam iguais: a nota mais alta estava sempre em primeiro. A causa de fundo era o gerador gravar `q.s` já ordenado. Agora a ordem é sempre a de `L`: Humor, Costura, Dança, Atuação, Passarela, Lip Sync. As duas melhores continuam douradas e a pior vermelha.
- **Confessionário com mais assuntos (`confessa41.js`, todas as temporadas).** Os assuntos são puxados do que aconteceu na semana: o capítulo do seu enredo, os elogios ou a crítica dos jurados (pelo resultado real), a dublagem, a melhor amiga, a favorita da temporada, a sua fase (vencedora, sobrevivente do bottom, ainda sem brilhar) e, uma vez por temporada, "de onde eu vim" (usa a biografia: cidade, história, medo, sonho). São até 6 por episódio, sem repetir queen nem tema.
- **Dois tons novos:** 🧠 Estratégica (+fama, a citada se sente usada) e 🎯 Sincera (+moral e +fama, sem ofender), com as narrativas Estrategista e A Autêntica (narrative.js). Cada assunto mostra só os tons que fazem sentido.
- **Falas com fatos e sem repetição.** As falas usam {prova}, {ep}, {cid}, {med}, {son}, o número de vitórias e de bottoms. Uma fala não se repete na mesma temporada (`S.cfU`).
- **A produção puxa mais.** Depois da fala, uma pergunta de acompanhamento ("Você confia nela?", "Do que você tem medo aqui dentro?", "A avaliação foi justa?"…) com 3 respostas. É opcional. A resposta vira uma segunda fala, muda fama, moral ou amizade (a citada assiste quando o episódio vai ao ar) e alimenta rivalidade ou amizade.
- **Enredos (`S.enr`).** Histórias com capítulos que nascem do jogo e têm efeito real:
  - 🔥 A volta por cima: começa no bottom; vencer depois é a redenção (+8 fama, +10 moral);
  - 👑 Favorita sob pressão: começa com 2 vitórias; tropeçar custa moral, e a terceira vitória vira coroa anunciada;
  - 🌱 A azarã: sem top até o episódio 3; o primeiro top vira a virada;
  - ⚔️ Rivalidade: a rival declarada ou quem você alfinetou; vira pessoal num lip sync juntas ou numa segunda alfinetada; termina quando ela sai (+5 fama) ou numa trégua, se você falar dela com humildade, emoção ou sinceridade;
  - 🤝 Amizade: termina na despedida, se ela sair, ou em "juntas na final".

  O enredo aparece no confessionário (assunto e falas do capítulo), no alto da tela de assuntos quando muda, no "Anteriormente" (crônica), nas falas da Werk Room (a rival e a amiga falam dele) e no painel Desempenho, que mostra o capítulo e o que pode acontecer no próximo.
- **Verificação.** Um roteiro passou por todos os assuntos, tons e perguntas em 6 episódios (clássica e All Stars): 197 falas, nenhum erro e nenhum marcador sem trocar. Simulações (clássica, All Stars, Diamante, com cenas), invariante, franquia, Camarim e flowtest elim/crown passam.

## Em andamento (depois da 23.0.0) · Edição Diamante: a temporada só de campeãs

- **O que é.** A versão do jogo para uma temporada "só de vencedoras", com nome próprio: **Edição Diamante**. É um All Stars com as mesmas regras (Lip Sync pelo Legado, batom, Bastidores, memória das relações), mas o elenco é só de queens que já foram coroadas. Tudo fica em `diamante40.js` e `diamante40.css`, sem sistema ou mapa duplicado.
- **Seleção.** A tela do All Stars ganhou um seletor "⭐ All Stars / 💎 Edição Diamante". No Diamante só aparecem as campeãs do Hall da Fama; sugestões, abas e filtros continuam funcionando sobre essa lista. São precisas pelo menos 4 campeãs (`DIA_MIN`). O elenco não é completado com queens sorteadas (`reset` corta o resto), então a temporada pode ter de 4 a 10 queens.
- **Elenco pequeno.** O começo da temporada sorteava duas duplas de aliadas e duas de rivais e supunha pelo menos 8 queens além de você. Com 6 ou menos, o jogo quebrava. Agora cada dupla só é criada se houver queens para ela (core.js, `start`).
- **Identidade visual (`body.dia`).**
  - Paleta de preto azulado, prata, ouro e cristal.
  - A luz dos painéis, o cetim dos cabeçalhos e a fita de quatro cores (variáveis de reality33.css) trocam de cor, então a interface inteira muda sem reescrever cada painel.
  - Cartões da temporada com moldura de prata e cortina de ouro; barra de baixo em azul-noite; cristais que piscam por cima do cenário, sem pegar cliques.
  - O letreiro do topo é prateado (`CX.LT.dia`).
  - A abertura usa o tema 1 com nome, lema e letreiro próprios ("EDIÇÃO DIAMANTE · Só campeãs. Só uma coroa."): vestidos de gala e cartas douradas.
- **Galeria das Coroas.** A tela do elenco mostra quantas campeãs e quantas coroas estão na mesma sala. O botão "Novo elenco" some, porque sortearia queens que nunca venceram.
- **Joias de campeã.** Durante a edição, cada queen usa tiara, brincos candelabro e colar dourado quando não tem os dela. O Hall da Fama guarda o look original.
- **Arquivo.** Cada queen leva `q.dia=1`, então as entradas do Hall saem marcadas mesmo quando só entram no Hall no lançamento (producao19.js). O rótulo vira "All Stars N · Diamante" (flow4.js, `snLbl`).
- **Teste.** `DIA=n node tools/sim.cjs 3 0 x as nocine` simula temporadas Diamante com n campeãs. Com 4, 5, 6, 7 e 8: stuck 0, sem erros.

## Em andamento (depois da 23.0.0) · Perfis de queen e elenco equilibrado

- **Antes:** toda queen sorteada tinha o mesmo molde: 2 habilidades fortes, 3 médias (35–62) e 1 fraca, com soma quase sempre perto de 334. Mudava só *onde* ficavam os números altos, e em cerca de 3 de cada 10 elencos só 0 ou 1 queen era forte em passarela.
- **Perfis (`PF`, core.js).** O estilo continua dizendo em que a queen é forte. O perfil diz com que formato, e cada formato muda *quantas* notas altas ela tem (valores aproximados, ±3):
  - 👑 Favorita: 80 · 76 · 72 · 70 · 32 · 30 (boa em quatro, péssima em duas);
  - 🎯 Especialista: 97 · 58 · 55 · 52 · 50 · 48 (uma imbatível, resto mediano);
  - 🔄 Versátil: 64 · 62 · 60 · 60 · 58 · 56 (tudo na média);
  - 🌱 Azarã: 78 · 70 · 62 · 56 · 50 · 44 (começa por baixo e cresce a cada semana);
  - 🌪️ Oito ou Oitenta: 92 · 90 · 88 · 32 · 30 · 28 (três picos e três buracos);
  - ✨ Competidora: 84 · 80 · 52 · 50 · 48 · 46 (duas forças e o resto na média).

  **Todas têm a mesma soma, 360 (`PF_SOMA`).** Ninguém nasce mais forte: o perfil só distribui os pontos de outro jeito. A maior nota vai para a 1ª força do estilo, a 2ª para a 2ª força e as outras são sorteadas. Uma primeira versão com somas diferentes (de ~260 a ~430) deixava óbvio quem ia vencer e foi descartada. A segunda tinha soma igual, mas formatos parecidos demais ("duas fortes e o resto médio"). Cada elenco de 10 tem 2 favoritas, 2 azarãs, 2 especialistas, 1 versátil, 1 oito ou oitenta e 2 competidoras (`PFMIX`). A ficha da queen mostra o perfil.
- **Elenco equilibrado (`pfEq`).** Toda habilidade tem pelo menos 2 queens fortes (75+). Ninguém perde pontos: uma queen com nota alta "sobrando" (numa habilidade que já tem 3+ fortes e que não é a 1ª força do estilo) troca essa nota de lugar com a habilidade que faltava, então soma e formato continuam iguais. No caso raro em que ninguém pode trocar, a queen com mais jeito sobe para 76–80 e a diferença sai espalhada das notas médias dela. Em 300 elencos sorteados, 0 ficaram sem duas fortes em alguma habilidade.
- **O perfil age na prova (`pfNota`, vale também para a sua queen).**
  - A Especialista ganha bônus na semana em que a prova pede o forte dela.
  - A Azarã começa atrás (−3,5 no ep. 1) e cresce a cada episódio, até +9.
  - A Oito ou Oitenta oscila muito de uma semana para outra.
- **Medição (40 temporadas simuladas, formatos finais):** todos os perfis venceram. Azarã 11, Favorita 9, Oito ou Oitenta 8, Especialista 6, Competidora 3, Versátil 3. O episódio médio de saída ficou entre 4,5 e 5,3 para todos. As 10 queens do elenco inicial continuam iguais.

## Em andamento (depois da 23.0.0) · All Stars com memória: deliberação no Untucked e consequências

- **Deliberação dentro dos Bastidores.** O Camarim Vermelho deixou de ser um mapa separado: depois do júri, todas vão para a sala dos Bastidores (a mesma do Untucked, sala16.js), com as duas do batom no centro e as duas em risco nos cantos. As conversas, pedidos, promessas e cenas das IAs continuam as mesmas (camarim20.js); agora são até 6 cenas por noite. O painel encolhe quando não há conversa aberta.
- **A noite termina na mesma sala.** No All Stars, depois do batom e do confessionário, não abre mais uma segunda sala: os Bastidores mostram a repercussão (balões e o cartão "Depois do batom") e seguem para o próximo episódio (`lgNoite`). O painel antigo de repercussão não aparece mais por cima do confessionário.
- **Lip sync entre amigas não é tragédia.** O cara a cara lê a relação das duas: amigas, aliadas, rivais, ex-aliadas, respeito ou revanche. Também mostra que quem está em risco assiste ao próprio destino (`lgTag`). Durante a dublagem, as duas em risco reagem como quem espera a sentença e torcem por quem prometeu salvá-las (palco17.js).
- **Cada batom deixa marca (`legado39.js`).** Depois da escolha, o jogo guarda em `S.pol.mem`:
  - duelo, brinde (saíram mais amigas), abalo (a vencedora tirou a amiga da outra), respeito ou ferida entre rivais;
  - culpa (tirou uma amiga), acerto (tirou uma rival), surpresa e ingratidão (tirou quem já a tinha salvado);
  - luto para as amigas de quem saiu e trégua quando se salva uma rival.
  As alianças de quem saiu acabam. Os momentos fortes entram na crônica ("Anteriormente").
- **A memória muda o jogo.**
  - Quem perdeu a amiga passa a jogar sozinha: cobra quem tirou, aceita aliança nova e, se pegar o batom, pesa a vingança.
  - Quem sentiu culpa hesita. Quem foi ingrata ganha fama.
  - Na deliberação há cenas novas: luto, culpa, debate entre duas salvas sobre quem deveria sair, as duas em risco frente a frente e as duas do batom combinando (ou não) como decidir.
  - Na Werk Room elas comentam o que viveram, sempre depois do que envolve você.
- **Confessionário com assuntos do All Stars.** Entram assuntos como "o nome que eu escrevi no batom" (amiga, rival ou estratégia), "perder o batom", "ficar nas mãos delas", "a amiga que eu perdi", "quem quebrou a palavra comigo" e "a promessa que eu quebrei", cada um com falas próprias nos 4 tons. No All Stars, "Bottom" não vira mais "dublei pela minha vida".

## Em andamento (depois da 23.0.0) · All Stars: Lip Sync pelo Legado, Camarim e Bastidores

- **Depois do Lip Sync pelo Legado ninguém "perde".** As duas são do Top 2. O veredito agora mostra as duas iluminadas ("Quem venceu o Lip Sync pelo Legado?"): a vencedora ganha o batom e escolhe quem sai, a outra aparece como "Top 2 da semana". O "Apaga a luz" ficou só para as duas que estavam em risco (`shAsLegado` e o ramo `as` de `d5ElimShots`, em recap5.js). Na cena do palco a outra recebe aplausos em vez de ser marcada como derrotada (scenes.js, gamefx.js). A apresentação do lip sync fala em "duas vencedoras, um batom" (palco17.js).
- **Fica salvo quem venceu o batom.** A crônica ganhou "X venceu Y no Lip Sync pelo Legado e ficou com o batom"; contadores `S.lgw` e `S.lgh` (story.js).
- **Os Bastidores não tratam mais a Top 2 como quem dublou pela vida.** Há falas próprias para quem tem o batom, para a Top 2 e para quem esteve em risco, e as falas de par e de desabafo têm versões de All Stars (lounge16.js).
- **Conversa do Camarim Vermelho ("implorar") no formato dos Bastidores.** Retrato grande, etiqueta do papel (💄 tem o batom / 😰 em risco), a fala em destaque e opções em duas colunas com a explicação embaixo. A resposta aparece no mesmo quadro com "Seguir ▸". Enquanto você conversa, as outras queens não falam por cima. A frase "já tem nenhuma vitória" foi corrigida (camarim20.js, camarim20.css).

## Em andamento (depois da 23.0.0) · All Stars: por que o público pede cada queen

**O problema:** as sugestões do All Stars davam uma frase genérica ("Uma das favoritas do público") e não diziam por que a audiência queria a queen de volta.

**O que mudou:**
- `a19Dem` (`audiencia19.js`) também devolve o que já calculava: `parte` (peso de cada motivo), `riv`, `inj`, `arc`, `tal` e `vezes`;
- `as39Razoes` (`season.js`) transforma os motivos de maior peso em frases com os dados do jogo:
  - 💗 popularidade (nota e posição no Hall);
  - ⚖️ saída polêmica (e como ela saiu, quando foi gravado);
  - 🔁 merecia mais (melhor colocação e vitórias);
  - 📺 momento marcante (da memória da franquia);
  - ⚔️ rivalidade;
  - 📖 história inacabada;
  - 👑 campeã querida;
  - 🎤 talento;
  - e, em tom apagado, ⏳ "já voltou antes" quando ela já foi ao All Stars, que explica um pedido menor;
- as sugestões viraram 6 cartões maiores, com a posição na lista, o melhor resultado, o medidor "Pedido do público" (baixo, médio, alto ou altíssimo), até 3 razões e os botões Escolher e História;
- a janela de história mostra o medidor e até 5 razões.

**Verificado no Chrome:** sugestões e janela com as razões; escolher, completar o elenco e começar o All Stars funcionam, sem erros. `npm run check` e `sim 3 0 x as nocine` ok.

## Em andamento (depois da 23.0.0) · Ranking legível e menos informação repetida

**Ranking na barra de baixo (antes "🧭 Trajetórias", agora "🏆 Ranking"):**
- linhas mais altas: colocação em destaque (1º dourado), rosto 40 px, nome maior e os pontos no fim;
- o resultado de cada episódio escrito (VIT, ALTA, OK, BAIXA, RISCO, FORA) em vez de quadradinhos com símbolos;
- quem saiu também ganha colocação (pela ordem de saída);
- legenda com as mesmas etiquetas;
- o cartão ao lado não repete a linha de resultados, que já está na tabela;
- textos que apontavam para "Trajetórias" ou "Desempenho" como lugar do ranking (guia e tutorial) foram atualizados.

**Informação repetida que saiu:**
- Desempenho: a tabela "Ranking da temporada" e a lista "Sua carreira" deram lugar a um botão "🏆 Ver o ranking". Os anéis de Energia, Moral e Fama, que já ficam sempre na barra de baixo, também saíram (a frase que explica cada um ficou);
- escolha do All Stars: o botão "Histórico completo" saiu da janela de história (ela já mostra tudo), e a campeã embaixo do título de cada temporada também (já está na aba e na faixa do cartão).

**Verificado:** `npm run check`, `sim 4 0 x x nocine` (stuck 0, sem erros), invariante, flowtest crown completo. No Chrome: ranking com queens na disputa e eliminadas, Desempenho e a janela de história do All Stars, sem erros.

## Em andamento (depois da 23.0.0) · Escolha do All Stars organizada por temporada

**O problema:** a tela de escolha do All Stars separava só em Campeãs / Finalistas / Outras, com cartões altos e muita informação repetida. A faixa "O público pede" ficava separada dos cartões.

**O que mudou (`src/systems/season.js`, `allst`):**
- filtros em três linhas: **Temporada** (Todas, T1, T2, AS1…), **Perfil** (campeãs, finalistas, já foram ao All Stars, saíram cedo) e **Ordem** (por temporada, mais pedidas, coroas, vitórias);
- "Por temporada" mostra uma seção por temporada com a campeã no título. Sem filtro, cada queen aparece só na temporada em que estreou; com uma temporada escolhida, aparece todo o elenco dela por colocação;
- cartão compacto e horizontal:
  - trajetória numa linha (T1 👑 · T2 8º · AS1 6º, com a temporada do filtro destacada);
  - provas vencidas pelo nome, quando foram gravadas (`re38.wt`); senão, o número;
  - motivo de voltar, a partir do pedido do público (`a19Dem.mot`);
  - nota de pedido 🔥;
  - 📜 para o histórico;
- a faixa "O público pede" saiu (`audiencia19.js` não a insere mais nesta tela), porque o pedido agora está em cada cartão e na ordem "Mais pedidas";
- marcar e desmarcar não joga a lista de volta para o topo; clicar no rosto na barra do elenco tira a queen.

**Refeito a pedido ("quero algo intuitivo, com sugestão, histórias fáceis de ver, temporadas novas no topo"):**
- "✨ O público quer ver de volta" no topo: as 5 mais pedidas, com o motivo e um botão +. "Completar o elenco com as sugestões" preenche até 10;
- temporadas da mais nova para a mais antiga, nas abas e nas seções. Sem filtro, cada queen aparece na temporada mais recente dela;
- cartão: faixa com o melhor resultado, retrato, nome, três números (vitórias, tops, bottoms = vezes no lip sync de eliminação; "–" quando a temporada não guardou a trajetória) e dois botões: "+ Escolher" e "📖 História";
- a história abre numa janela por cima da tela:
  - motivo de voltar;
  - relações com outras queens;
  - cada temporada (mais nova primeiro) com colocação, números, provas vencidas, quem a mandou para casa, prêmios e a trilha episódio a episódio;
  - botão para escolher ou tirar do elenco;
  - fecha com Esc, com o ✕ ou clicando fora;
- "limpar" na barra do elenco; com 10 escolhidas, os outros botões mostram "Elenco cheio".

**Verificado no Chrome:** 17 queens em 3 temporadas; filtros T2 (10 queens) e Saíram cedo funcionam; sugestões completam 10; 5 seleções sem perder a rolagem; Histórico abre; Começar leva ao elenco e a temporada começa como All Stars com 10 queens. Sem erros.

## Em andamento (depois da 23.0.0) · Controle de volume que abaixa de verdade

**O problema:** abaixar "Volume da música" ou "Volume dos efeitos" quase não mudava o som.

**Por quê:** o controle ficava antes do compressor. O compressor do navegador tem ganho automático de compensação: com menos sinal entrando, ele comprimia menos e devolvia boa parte do volume. Além disso o controle era linear, e 50% ainda soava quase cheio.

**O que mudou (`src/systems/audio.js`):**
- música e efeitos têm cada um seu compressor, e o volume do jogador (`AU.musV`, `AU.sfxV`) vem depois dele;
- o valor do controle vai ao quadrado (50% → 1/4 da potência); 0% é silêncio;
- o eco dos efeitos também passa pelo volume dos efeitos;
- a faixa própria do jogador (lip sync) segue a mesma curva e agora respeita o botão de mudo;
- `AU.mus` continua sendo a entrada usada na transição suave entre músicas.

**Verificado no Chrome (nível medido na saída):** música 100% 0,094 · 50% 0,032 · 20% 0,006 · 0% 0; efeitos 100% 0,034 · 50% 0,008 · 20% 0,001 · 0% 0. Sem erros. `npm run check` ok.

## Em andamento (depois da 23.0.0) · A volta das veteranas no All Stars

**Entrada do All Stars com retrospectiva, confessionário e reencontros** (`reencontro38.js`). Antes, a entrada de uma veterana era igual à de uma estreante: chegada, closes e uma frase sobre o talento dela. Agora cada veterana tem:
- **Retrospectiva**, no lugar dos closes: "◀◀ ALL STARS · O RETORNO", retrato em moldura dourada (com coroa, se venceu), até 3 cartões e uma narração. Os cartões mostram a temporada de origem (colocação e provas vencidas), a coroa ou a final de outra temporada, um momento marcante e uma história com alguém do elenco. Tudo vem do Hall da Fama, da crônica e da memória da franquia. O que não está registrado não aparece.
- **Confessionário** sobre o passado e sobre o motivo da volta. O passado depende do perfil (campeã, vice, finalista, expulsa, saída polêmica, veterana de All Stars, saiu cedo, meio da tabela) e é escrito para cada um dos 8 temperamentos. O motivo varia entre legado, nada a provar, coroa, redenção, evolução, diversão, "dessa vez diferente" e acerto de contas com uma rival que já está na sala. O mesmo motivo aparece no máximo duas vezes por abertura.
- **Reencontros**: quando há história entre duas queens, quem já estava vai até a recém-chegada e as duas trocam falas na Werk Room (no máximo 2 por abertura). A história pode ser: uma mandou a outra para casa, final juntas (com ou sem coroa), rivais, aliadas, romance ou mesma temporada. Fora isso, até 3 reações no confessionário, com o retrato de quem chegou no canto. Sem história entre as duas, a reação comenta o que a recém-chegada representa (campeã, finalista, saiu cedo, veterana, expulsa). A jogadora, que entra por último, é abordada por quem tem história com ela.
- A partir de agora cada temporada guarda, por queen, as provas vencidas pelo nome, o episódio de saída e quem a mandou para casa. O Histórico do All Stars mostra isso ("🏆 Venceu “…”", "💡 Saiu no lip sync contra…"). Temporadas antigas mostram colocação e número de vitórias.
- As falas usadas ficam guardadas por queen (`dsb_re38`): a mesma veterana não repete a frase na próxima volta.
- "Próxima" agora para em cada parte da entrada: chegada → retrospectiva → fala → próxima queen.
- Temporadas regulares e All Stars com elenco sem histórico continuam com a abertura de antes.
- **Verificado:** check, simulação clássica e All Stars sem erro (stuck 0), invariante, franquia e camarim. Testes de fluxo crown e elim no Chrome. No simulador: duas temporadas, um All Stars e um segundo All Stars com campeã, bicampeã, vice, finalista, expulsa que depois venceu um All Stars, saída polêmica, saiu cedo e meio da tabela; laços conferidos contra o Hall. No Chrome: a abertura inteira, sozinha e pela "Próxima", até a Werk Room, com a escolha da jogadora. Duração: cerca de 140 s de cena no ritmo normal, contra cerca de 60 s na abertura comum.

---

## Em andamento (depois da 23.0.0) · Ensaiar importa, Roast, Cozinha e temporada equilibrada

**Dificuldade e ensaio** (`preparo35.js`). As provas estavam fáceis e o ensaio só somava pontos escondidos na nota.
- O preparo (`S.prep`, 0 a 30) entra em `skf` e `h7Sk`: em toda prova principal, a queen crua tem mira menor e menos tempo. Temporada difícil, pouca energia e episódios finais também apertam. Os dois primeiros episódios do modo guiado perdoam mais.
- "Deu branco": sem ensaio, a fala some e é preciso repetir uma sequência de setas. O anel também treme.
- Canto: obstáculos na pauta (microfonia, pigarro…) para quem tem pouca voz ou pouco ensaio. Sempre sobra uma linha livre e nunca caem em cima dos pontinhos do ad-lib.
- Publi: marca menor, mão mais instável, 6,5 s por resposta e respostas erradas plausíveis. Imitações: 8 s e as três opções têm graça.
- O preparo aparece no cartão de início. Na Galeria de provas, "Ensaiada" compara os dois casos.

**Roast ao Vivo e Cozinha da Diva** (`humor35.js`) saíram da Sala de Roteiro. Roast: ficha que some, piada verdadeira, anel, desvio de sapatos, termômetro e gancho. Cozinha: esteira, tempero de memória, panelas, piada da jurada e torre.

**Imitações:** 26 figuras (eram 16) e 7 perguntas (eram 5). **Fantoches:** bonecos de feltro e lã no lugar da foto recortada.

**Equilíbrio** (`equilibrio35.js`). Peso médio por temporada, em 300 sorteios, antes → depois: atuação 2,24 → 1,45; humor 1,34 → 1,50; costura 1,12 → 1,11; passarela 0,96 → 1,10; dança 0,76 → 1,04; lip sync 0,57 → 0,81. Toda temporada tem moda, comédia, atuação e palco.
- Verificado: check, 6 temporadas simuladas sem erro, invariante, provas novas jogadas no Chrome até o fim e com a jogadora parada, 80 planos sem minis repetidos. A Grande Final tem um número de dança, então a dança pode aparecer duas vezes contando a final. O robô de QA não rodou (falta `puppeteer-core`).

---

## Trilha sonora refeita (depois da 23.0.0)

- A pedido (trilha tenebrosa, chata e que não combinava), as 24 faixas foram refeitas em `src/systems/trilha31.js`. Antes eram 4 acordes em laço, sem melodia. Agora cada uma tem parte A e B, melodia escrita, baixo, bateria com viradas e um arranjo que muda a cada 4 compassos.
- Estilos: disco no menu e na coroação, funk e samba na Werk Room, lounge no Confessionário, bossa nos Bastidores, house na passarela, suspense com estalo de dedos no veredito e balada em tom maior na eliminação.
- Continua tudo sintetizado, sem arquivos e sem direitos autorais. Cenas com conversa tocam mais baixo que os lip syncs. As faixas antigas saíram de `audio.js` e `story.js`.
- Verificado: em todas as faixas, nenhuma nota longa ou de tempo forte da melodia fica um semitom acima de uma nota do acorde; volume e picos medidos no Chrome, sem distorção; troca e parada de música no jogo; check, simulação e invariante. O gosto musical ainda depende de ouvir.

**Número das fitas.** Número só na fita que já foi ao ar. Saíram o "fita 1, 2, 3" (era o espaço do save), o "VOL 01 a 12" dos temas e o "Vai ao ar como Temporada N".
- Corrigido: a gravação em andamento mostrava o contador interno (`S.sn`) como se fosse o número oficial. Agora aparece "Temporada inédita" e REC na lombada (`snN`, em `flow4.js`).

**Eliminação com silêncio** (`recap5.js`). O suspense tocava por cima do blecaute. Agora a música para quando a última luz apaga, só o coração bate, e a balada entra depois do nome de quem sai. Vale também para Brilho Duplo, Apagão Duplo e Legado.

**Promo e entrada** (`src/systems/chegada32.js`). Terceira versão: as anteriores foram recusadas (duplas: "tirou a personalidade"; cenário solto e emojis: "muita informação, não segue a norma pixel").
- **Promo = a roupa.** Duplas e trios desfilam o figurino do tema, só com o nome embaixo.
- **Entrada = confessionário.** Cada queen chega, metade ganha closes (salto, mão, olhar; três formatos) e todas falam no que são boas. São 48 frases, pela melhor habilidade e pelo temperamento (`CH33`).
- 17 cenários de confessionário pelo estilo dela (`CF33`), desenhados em 1:1 e ampliados por número inteiro: um tamanho de pixel por plano, nada voando.
- A jogadora entra por último e responde a uma colega: abraçar, posar ou provocar.
- Duração dos planos: entrada de 81 para 63 s (12 planos); a promo segue com 6 planos, 13,4 s.

**Nomes.** 60 nomes e 60 sobrenomes novos, com cara de drag, e 22 trocadilhos raros (8%). As 10 queens originais também trocaram de nome. Saves antigos mantêm os nomes gravados.

**Votos** (`src/systems/votos33.js`). Voto virou cena: confessionário, placa com o nome e apuração.
- "Quem deve apagar a luz?": uma vez por temporada clássica (episódio 4 ou 5). Não elimina; muda amizade e fama.
- Queridinha do elenco: todas votam antes da final e o resultado decide a Miss Simpatia.
- Jurados levantam placas: 1 a 1 e a terceira por último. A regra "As eliminadas decidem" usa a mesma cena.

**Show de Imitações** (`src/games/imita34.js`). Só maxi challenge. A versão em cenas soltas foi recusada pelo autor: o formato é o do painel, com a apresentadora perguntando.
- 16 figuras brasileiras (`IM34`), escolhidas num carrossel; a jogadora fica na mesma até o fim e as 4 vizinhas usam outras.
- 6 rodadas: 3 perguntas (achar a resposta dela e soltar o fim da piada no tempo), o trejeito da figura (7 jogos: `seq`, `alt`, `mira`, `furta`, `bip`, `segura`, `corta`), cortar as vizinhas e o bordão. O risômetro da Tina acompanha.
- Só bordões e trejeitos conhecidos. É exceção pedida à regra de universo original e só vale para esta prova.

**Mini challenge é mini.** Saíram dos minis (temporada e galeria): imitações, roast, cenas, comercial, terror, ateliê completo, make de conceito, números completos, improviso a dois, cena e choro de novela, stand-up e piada pronta (`SO_MAXI` em `imita34.js`). O Teatro de Fantoches virou mini e o episódio dele saiu do sorteio.

**Provas com cara própria** (`src/games/palco33.js`). Abriam a mesma Sala de Roteiro.
- A Biblioteca virou mini challenge. O episódio "Veneno na Língua" saiu do sorteio. As leituras têm uma linha e a colega bem lida pega fogo e vira carvão.
- Comercial de TV: Publi ao Vivo. Segurar o produto no quadro enquanto responde ao chat, e a luz cai.
- Lance sua Marca: montar a embalagem escolhendo pelo desenho e revelar a vitrine.
- Teatro de Fantoches (mini): Achar a frase que é da colega e mexer a boca no tempo.
- Roast, Cozinha da Diva e Filme de Terror continuam na Sala de Roteiro.

**Provas e quadros** (`assets/css/reality33.css`).
- Durante a prova, a barra de energia/moral/fama sai e o palco cresce. Um aviso de tecla por vez.
- Quadros com luz de refletor em degraus, cetim no cabeçalho, friso e tachas douradas. Nenhuma informação a mais.
- Ateliê: a frase da etapa ficava embaixo da boneca; ganhou linha própria. Letras de 10 a 15 px do cinema, da novela e do improviso subiram para 16 a 20.

**Verificado:** check, simulação clássica e All Stars e invariante sem erros; as provas novas e as 16 figuras do Show de Imitações jogadas até o fim no Chrome; as 47 entradas do laboratório abertas e fotografadas, sem erro; painéis, cartões, votos, 17 confessionários e as 3 respostas da entrada. Falta teste com jogadora para dificuldade e graça dos textos.

**Apagar fita.** O botão ficava escondido em telas baixas; agora fica ao lado de "Continuar". Conferido de 1100×640 a 1920×950.

## 23.0.0 · Uma tutora só, tudo animado e menos travadas (2026-12-24)

**Tutorial.** Três sistemas explicavam a mesma coisa (cartões antigos, passo a passo e a Tina). Agora vale uma regra: uma voz (a Tina), uma explicação por momento e um lugar para rever.
- A visita à Werk Room foi de 12 para 8 paradas e usa as cenas reais do jogo. Saíram o quiz e as versões antigas de pôster, dublagem e foto. Jogo salvo no meio da visita antiga é convertido.
- Na primeira vez de uma prova aparece só o passo a passo. Depois, só o cartão curto, com o botão "Como se joga".
- As aulas do episódio 1 ficaram mais curtas e sem perguntas. Treinar virou opcional. As aulas automáticas de equipe, costura e improviso saíram, porque repetiam o passo a passo.
- A vinheta "Como funciona" não passa mais no modo História; no Livre, passa uma vez.
- O mapa tem uma única entrada, "Guia da Tina": rever a visita, a semana, os treinos e as provas.

**Interações animadas** (`src/games/oficina30.js`). Foto (poses e três fotos impressas), guardar o look na capa, petisco, som e arquivo viraram cenas com a queen fazendo a ação. O sofá ganhou coberta, gato no colo e luz baixando. Quadro, mural e porta ganharam gesto próprio. "Fazer rápido" continua disponível, e Esc antes de começar não gasta ação.

**Fluidez.** O cabelo antigo não é mais calculado à toa, reflexos e cores ficam guardados e o preparo dos bonecos é dividido entre os quadros.
- Pior travada, com o processador 4 vezes mais lento, da 22.0 para a 23.0: começar temporada 4233 para 1283 ms; passarela 1300 para 716; voltar à sala 1150 para 500; abrir a costura 1066 para 483; dublagem 916 para 383; Bastidores 816 para 533; figurino 666 para 400.
- Ainda há travada curta ao começar a temporada e na primeira abertura do painel Amizades (cerca de 800 ms nessa mesma simulação), por causa da criação dos retratos.

**Corrigido:** o quadro "Os cinco lugares da semana" tinha texto claro em fundo claro.

**Verificado:** 1.800 bonecas iguais às da 22.0; título, sala, passarela, dublagem e mini comparados pixel a pixel com a 22.0 (iguais; só o título varia 1 em 255 numa faixa de texto); cenas novas jogadas até o fim e com mau uso; visita completa, 26 passo a passo, 5 treinos e jogo salvo antigo; Bastidores até o episódio 2; check, simulações, invariante, camarim, franquia, coroação e eliminação sem erros. O robô de QA rodou 60 s sem erro, mas não chegou ao fim de uma temporada nesse tempo.

## 22.0.0 · Mini games na Werk Room e jogo mais leve (2026-12-24)

- A pedido (só clicar era pouco), costura, maquiagem, ensaio, investigação e descanso viraram cenas curtas em pixel art, com a queen fazendo a ação (`src/games/oficina29.js`). A nota muda o ganho de 80% a 130%; "Fazer rápido" dá 80%. Esc antes de começar não gasta ação.
- A máquina de costura da sala ganhou volante, linha e tecido saindo. Ao clicar em outro lugar, ela termina o ponto, levanta e só então anda (cerca de 0,85 s), em vez de sair na hora.
- Desempenho, sem mudar a imagem: brilhos, poças de luz, néon e bonecos com filtro são desenhados uma vez e reaproveitados (`src/render/leve29.js`); quadros de caminhada são gerados nas folgas; limite de cerca de 60 quadros por segundo; medida da tela em cache.
- Medido em 1080p sem trava, 21.0 para 22.0. Com placa de vídeo, pior 1% dos quadros: passarela 106 para 40 ms, lip sync 110 para 50 ms, mini challenge 108 para 39 ms. Sem aceleração: passarela 13 para 72 quadros/s, lip sync 5 para 61.
- Corrigido antes de fechar: `leve29.js` carregava por último e a tela de título ficava vazia. Agora carrega logo após `engine/world.js`.
- Verificado: cinco cenas (título, sala, passarela, lip sync, mini) comparadas com a 21.0, com o mesmo elenco, diferença média abaixo de 0,2 em 255; as cinco cenas novas jogadas até o fim e com mau uso (Esc, tecla presa, sem ações); check, simulações clássica 4 e All Stars 3, invariante, camarim, franquia, eliminação, coroação e robô de QA sem erros.

## 21.0.0 · Cabelos e acessórios glamurosos (2026-12-24)

- A pedido (cabelos feios ou que não combinavam entre rosto e corpo, chapéus demais), as 28 perucas e os 19 acessórios foram redesenhados em `src/render/cabelo28.js`. O mesmo desenho serve ao retrato e ao boneco, de frente, de lado e de costas. Corpo, altura e rosto não mudaram.
- Sorteio do elenco (`elenco28`): peruca não repete, no máximo 4 em 10 com algo na cabeça, acessório não repete, no máximo 1 chapéu e nunca sobre penteado preso. Os looks da semana também usam menos chapéu.
- De costas, o cabelo longo cobre os braços em vez de deixar listras de pele. Joias e acessórios não ganham mais borda escura por dentro.
- Corrigido: ao andar, o cabelo comprido abria uma linha na cintura e o cinto ou o véu vazava por ela.
- Figurantes continuam com o cabelo antigo.
- Verificado: galerias das 28 perucas e dos acessórios, poses e elenco em imagem; 400 elencos sorteados (máximo de 1 chapéu, nenhuma peruca repetida); check, simulações clássica (4) e All Stars (3) sem travas nem erros, invariante, camarim, franquia, fluxos de coroação e eliminação; robô de QA por 90 s sem erro de JavaScript (não completou uma temporada nesse tempo).

## 20.3.0 · Perucas e figurinos novos de volta, no corpo original (2026-12-24)

- A pedido, voltaram as 10 perucas (Blowout anos 80, Wolf cut, Bob geométrico, Cachos gigantes, Bicolor, Torre escultural, Chamas, Cristais, Jardim, Rabos gigantes) e os 6 figurinos (Corset burlesco, Escultura avant-garde, Punk de tachas, Cyber neon, Gótico de renda, Franjas de cabaré) que saíram na 20.2.
- Só as peças: corpo, altura, rosto e make continuam os da 18.1. Lista, perucas e preferências por assinatura e tema ficam em `src/render/pecas27.js`; o molde das roupas, em `body.js`.
- Cerca de 1 em cada 4 queens do elenco novo usa uma peça nova, de preferência da própria assinatura.
- Corrigido: no boneco, a Bicolor saía de uma cor só e as flores, os anéis da torre, os cristais e os elásticos não apareciam (`enfeite27`); no retrato, o contorno escurecia as flores.
- Verificado: 720 imagens (retrato e boneco) com peças antigas idênticas às da 20.2; galerias das peças novas de frente, de lado e de costas; check, simulações clássica e All Stars, invariante, camarim, franquia e fluxos de coroação e eliminação.

## 20.2.0 · Volta ao visual da 18.1 (2026-12-24)

- A pedido, o visual voltou a ser o da 18.1 (assinatura estética de make e roupas): saíram a boneca glam 64×128, os retratos novos, os 4 corpos e as 3 alturas, as 10 perucas e os 6 figurinos novos e a boneca de moda grande (versões 19.0 a 20.1).
- Ficam: a assinatura estética da 18.1 (14 estilos de make, paleta e moda por estilo) e os nomes do elenco que lembravam queens reais já trocados (Celeste Cristal, Brisa Vulcão; Celeste, Brisa e Iolanda no sorteio).
- Saves com peças que deixaram de existir continuam abrindo (o índice dá a volta na lista).
- Verificado: check, simulações (clássica e All Stars) sem travas nem erros, invariante, flowtest da coroa, franquia, camarim.

## 20.1.0 · Refinamento visual completo: rostos, maquiagens, cabelos, acessórios e figurinos (2026-12-23)

- Retratos novos tirados da própria boneca: mesmo rosto, olhos, sobrancelha e boca do corpo inteiro, com expressões feliz, triste e surpresa; o enquadramento desce quando a peça é alta (cartola, torre, cocar).
- 16 estilos de maquiagem com construção diferente (sobrancelha, sombra, gatinho, cílio de baixo, blush e boca): glamour clássico, editorial P&B, palhaça glam, boneca pop, vintage, burlesca, avant-garde, soft glam, teatral, cyber, punk, gótica, futurista, cartoon, miss e o novo "Colorida maximalista". O contorno é só sombra, nunca linha. Formatos de rosto (redondo, quadrado, coração, longo, diamante) mudam o desenho sem esticar.
- As 28 perucas ganharam silhueta própria: lisa longa, bob, volumosa, afro, coque com grampo, colmeia com fita, moicano, pixie com franja varrida, tranças com contas, chanel, cachos, rabo lateral sobre o ombro, ondas Hollywood com risca lateral, rabo alto, maria-chiquinha, mega volume, Cleópatra com tiara, space buns, blowout, wolf cut, bob geométrico assimétrico, cachos gigantes em espiral, bicolor, torre com aros dourados, chamas, cristais, jardim com flores e rabos gigantes. Franjas (reta, lateral, cortininha, topete) e mechas agora aparecem.
- Todos os 19 acessórios desenhados maiores e assentados no topo da peruca: coroa, tiara, flor, laço, faixa, estrelas, cartola, orelhas de gato, cocar de plumas, guirlanda, pamela, boina, turbante, chapéu de palha, viseira, véu, chifres, cesta de frutas e resplendor. Óculos (redondo, gatinho, quadrado, escuro), brincos com peso (pino, argola, gota, candelabro) e colares (corrente com pingente, pérolas em duas voltas, gargantilha com joia).
- Figurinos com silhueta e detalhe próprios: laço no evasê, sereia com babados, pantalona larga, cropped com calça, terno e fraque com camisa, lapela, gravata e cauda, capa com gola alta, maiô com faixa de miss, vestido coluna, balonê, babados em camadas, armadura com placas douradas, vestido de época com anquinha e renda, corset com saiote e leque de plumas, escultura com barra em zigue-zague, punk com cinto de tachas, cyber com néon, gótico de renda com pontas e gola alta, franjas de cabaré. Ombreiras, mangas bufantes, ombros esculturais, gola rufo e boá de plumas.
- Assinaturas: nova assinatura "Carnaval de cores" e acessórios marca registrada por estilo (véu e chifres na gótica, viseira na futurista, resplendor na miss e na teatral...). Peças novas e óculos ficaram menos repetidos no elenco.
- Verificado: check, simulações (clássica e All Stars) sem travas nem erros, invariante, flowtests coroa/eliminação, camarim, franquia, robô de QA; galerias de perucas, acessórios, figurinos (frente e costas), poses, elenco e criadora em imagem.

## 20.0.0 · Bonecas glam no estilo da referência (2026-12-23)

- Boneca nova do jogo inteiro (glam28.js), no estilo da galeria de referência: cabeça e cabelo grandes, sobrancelha alta, delineado gatinho com olho escuro, boca cheia; corpo com busto, cintura e quadril; luvas longas, botas de cano alto com plataforma, cinta-liga, arrastão, corset com laço, vestido longo com fenda e cauda, vestido de baile, mini com babado.
- Cabelos por família: cachos volumosos, longos lisos e ondulados, coque e colmeia, space buns, maria-chiquinhas longas, chanel, curtos.
- Funciona em todas as poses e visões: parada (pose de diva com mão no rosto e na cintura), andando (frente e de lado em 3/4), sentada, pulando, acenando, de costas e as poses de passarela. Os 4 corpos e as 3 alturas continuam valendo.
- O desenho tem o dobro de pixels (64×128) mas ocupa o mesmo lugar na tela: o canvas se apresenta como 32×64 e o drawImage entende a escala. Civis continuam com o boneco antigo, ampliado.
- Verificado: check, simulações (clássica e All Stars) sem travas nem erros, invariante, flowtests coroa/eliminação, camarim, franquia, robô de QA sem erros de JavaScript; criadora, guarda-roupa e passarela em imagem; ~3,5 ms por boneca.

## 19.3.0 · Bonecas mais bonitas sem sair do tamanho do jogo (2026-12-23)

- Rosto do boneco do jogo com a assinatura de make do retrato: cada estilo (Editorial, Palhaça glam, Boneca pop, Vintage, Burlesca, Avant-garde, Soft glam, Teatral, Cyber, Punk, Gótica, Futurista, Cartoon, Miss) muda sobrancelha, pálpebra, delineado, blush e boca. Boca mais cheia, sem a "gota" no meio.
- Volumosa com forma: busto cheio, dobra sob o busto, cintura e quadril largo e redondo, com sombras. Atlética ganhou cintura leve e abdômen; pele à mostra tem clavícula, vão do busto e umbigo.
- As 6 roupas novas têm molde próprio no boneco: corset com laço cruzado e barbatanas, escultura em blocos com barra assimétrica e ombros pontudos, punk com tachas e cinto de rebites, cyber com linhas neon e botas, gótico de renda (gola, mangas e barra recortada), franjas que balançam ao andar.
- Altura sutil: Baixa e Alta têm 2 px a menos ou a mais na coxa (o resto do corpo não estica).
- Cabelos e roupas novos aparecem de verdade no elenco (inclusive o elenco inicial); perucas novas sem a textura crespa por cima no boneco (só os cachos gigantes); Chamas virou penteado de fogueira (antes parecia chifre); flores do Jardim maiores.
- Nomes do elenco fixo: Valentina Cristal → Celeste Cristal, Bianca Vulcão → Brisa Vulcão.
- Verificado: check, simulações (clássica e All Stars) sem travas nem erros, invariante, flowtests coroa/eliminação, camarim, franquia, robô de QA sem erros de JavaScript; imagens a 1366 da criadora, elenco e corpos.

## 19.2.0 · De volta ao boneco do jogo, com corpos bem diferentes (2026-12-23)

- A criadora, o painel do elenco e o guarda-roupa voltaram a mostrar o boneco do jogo (a boneca grande saiu das telas, a estética fica a mesma em tudo).
- Corpos redesenhados em pixels inteiros: o contorno ficou liso (antes as larguras quebradas faziam "dentes").
- Silhuetas exageradas para reconhecer de longe: Esguia (fininha), Curvilínea (ampulheta), Atlética (ombros largos) e Volumosa (cheia), com braços e coxas acompanhando o corpo.
- Continuam valendo: perucas novas (no boneco e no retrato), corpo e altura na criadora, figurinos novos (no boneco aparecem como a peça antiga mais parecida).

## 19.1.0 · Curvas no jogo e boneca menos esticada (2026-12-23)

- O boneco do jogo (o que anda, desfila e aparece nas cenas) agora tem os 4 corpos: Esguia, Curvilínea (cintura fina, busto e quadril cheios), Atlética e Volumosa. Coxas acompanham o corpo; de perfil o busto e o quadril aparecem; sombra na cintura e brilho no quadril.
- Elenco novo sorteia mais curvilíneas; queens antigas sem corpo escolhido ganham um corpo fixo pelo visual.
- Boneca de corpo inteiro com pernas mais curtas (112×250) e silhueta de ampulheta mais marcada; a coxa nasce da largura do quadril (sem degrau).

## 19.0.0 · Boneca de moda: corpo inteiro no padrão do rosto (2026-12-23)

- Nova boneca de corpo inteiro (112×280) desenhada na mesma escala do retrato: a cabeça é a do retrato, pixel por pixel, então rosto, make e pele combinam com o corpo.
- Corpo novo: pescoço, ombros, busto, cintura, quadril, braços com mãos (unhas na cor da boca), pernas com joelho e panturrilha, pose de passarela (mão na cintura, perna cruzada) e salto fino.
- 4 corpos (Esguia, Curvilínea, Atlética, Volumosa) e 3 alturas (Baixa, Média, Alta), escolhíveis na aba Rosto da criadora.
- Camadas na ordem: capa/leque/cauda · cabelo de trás · pernas e meias · sapatos e botas · tronco · roupa de baixo · figurino · corset e detalhes · braços, mangas e luvas · ombros · gola · cabeça · cabelo que passa do retrato · brilhos.
- Os 20 figurinos ganharam acabamento: corset com barbatanas e amarração, saias com dobras, barra recortada e anágua, fenda, cauda no chão, luvas longas, pedrarias no decote e na cintura, lapelas e botões, armadura em placas, babados em camadas, capa com forro e gola alta.
- 6 figurinos novos: Corset burlesco (com leque de plumas), Escultura avant-garde (ombros esculturais e disco), Punk de tachas, Cyber neon, Gótico de renda (gola vitoriana) e Franjas de cabaré.
- 10 perucas novas: Blowout anos 80, Wolf cut, Bob geométrico, Cachos gigantes, Bicolor, Torre escultural, Chamas, Cristais, Jardim (com flores) e Rabos gigantes. Na boneca, torres, chamas e cristais sobem além da moldura do retrato, e cachos e rabos descem pelo corpo.
- As assinaturas estéticas (18.1) agora também puxam os cabelos e figurinos novos; os temas da passarela incluem os figurinos novos.
- A boneca aparece na criadora, no painel do elenco e no guarda-roupa (vista de frente). O boneco pequeno do mundo continua para andar e animar.
- Nomes do sorteio que lembravam queens reais foram trocados (Celeste, Brisa, Iolanda).

## 18.1.0 · Assinatura estética das queens (2026-12-23)

- Cada queen tem uma **assinatura de make** entre 14 estilos (Editorial P&B, Palhaça glam, Boneca pop, Glamour vintage, Burlesca, Avant-garde, Soft glam, Teatral, Cyber, Punk, Gótica, Futurista, Cartoon, Miss) e uma **força** (Leve, Marcante, Extrema).
- O estilo muda a construção do rosto no retrato: formato da sobrancelha (ou nenhuma), delineado, sombra, cílios, blush e boca. A anatomia (pele, formato do rosto, nariz, íris) não muda, e o contorno continua sem ser desenhado.
- Cada estilo traz paleta, perucas, cores, roupas, estampas e acessórios preferidos, mais uma moda preferida (ex.: Gótico, Camp, Futurismo).
- Elenco novo: cada queen recebe um estilo diferente, escolhido pela personalidade, com níveis de elaboração variados (Simples, Comercial, Conceitual, Experimental). Queens antigas do Hall ganham só o estilo de make.
- Guarda-roupa: a make da assinatura acompanha todos os looks quando cabe no tema; perucas e cores marcantes voltam com frequência. As experimentais às vezes teimam na própria estética.
- Passarela: identidade com tema dá um bônus pequeno; identidade fora do tema ou visual sem identidade dá crítica. Novos comentários dos jurados.
- Evolução: quem vence assume mais o estilo; duas semanas no Bottom fazem a queen repensar um pedaço do visual (vai para a crônica).
- Criadora: "Assinatura de make" e "Força da make" na aba Rosto, com miniaturas, botão "Vestir o estilo completo" e 🎲 que sorteia um estilo coerente.

## 18.0.0 · Grande atualização, parte 1: rosto, galeria, cenários e Sala de Roteiro (2026-12-23)

Pedido do usuário: grande atualização (personalidade, entretenimento e profundidade). Esta versão faz as prioridades 1, 2, 3 e 5; a 4 (dinâmicas próprias de roast/improviso/atuação) e as 6 a 8 (personalidades, relações, histórias) ficam para as próximas.

**1. Maquiagem**
- O contorno não é mais desenhado no rosto (os riscos sumiram). A etapa de ligar os pontos continua e vale na nota.
- Os retratos dos conceitos ficavam esticados (imagem de 76 px numa moldura de 64 px): agora a moldura é quadrada e a imagem mantém a proporção.

**2. Galeria de provas**
- O Laboratório virou "Galeria de provas", com categorias à esquerda: Atuação, Comédia e Roast, Improviso, Costura e criação, Design e maquiagem, Dança e performance, Musical, Imitação de famosas, Desafios em grupo, Especiais e final (com contagem). Em "Todas", a lista vem separada por categoria. Os filtros Principais/Minis/Final continuam.
- Nomes originais: "Imitação de famosas" e "Musical" (sem nomes de programa de TV).

**3. Cenários temáticos** (sets26.js)
- O set genérico (sala de azulejo com placa) ganhou quatro lugares: ateliê de costura, estúdio de beleza, set de novela (sala falsa com o estúdio escuro nos lados) e estúdio de foto. O tema sai do título da prova; sem tema, o set antigo continua.

**5. Sala de Roteiro** (roteiro26.js, substitui a fita de encaixe)
- Cada peça tem um tom fixo, força e custo. Tons vizinhos combinam (✓), brigam (✕), são neutros (–) ou repetem (↻).
- A plateia quer um tom (visível) e detesta outro (escondido). Sem medidor ao vivo: 3 ensaios (2 no All Stars) revelam as junções, o tom detestado e a reação (😍 🙂 😐 😬).
- O que se descobre vai para o Caderno 📒 e fica guardado entre partidas. Gravar uma fita já ensaiada rende mais. Verba mais curta. Nota com curva (o "quase" vale menos).
- Mesmo contrato do jgMesa: comédia, imitação, roast, veneno, comercial, cozinha, marca e terror continuam iguais depois da montagem. A fita antiga fica como jgMesa21.

**Testes:** check OK; sim clássico 4 e All Stars 3 (travadas 0, erros {}); invariante OK; flowtests OK (só o aviso de CORS da fonte); QA sem erros de JS; franquia OK; camarim OK; Sala de Roteiro jogada do começo ao fim em roast, imitação e terror (1280, 1366, 1920); galeria e cenários conferidos na tela.

## 17.9.0 · Make: camarim refeito com proporções fixas (2026-12-23)

Pedido do usuário: proporções ruins, tamanho quebrado, cores que não combinam, estética relaxada.

**Proporções fixas**
- O camarim agora é um palco de tamanho fixo (1040×540) que escala inteiro para caber na tela (`A7PALCO` + ResizeObserver). Espelho, painel e bancada mantêm sempre a mesma proporção em 1280, 1366 e 1920.
- Espelho (rosto 360 px) e painel da etapa com a mesma altura, lado a lado; bancada embaixo de ponta a ponta do conjunto; teclas numa linha discreta no fim.

**Estética**
- Sai o cartão creme com alfinete, a bancada rosa e a cadeira: tudo no roxo escuro + dourado do resto do jogo.
- Painel da etapa escuro com filete dourado em cima; bancada laqueada com um compartimento por etapa (aceso = agora, ✔ = feito). A lista de etapas do topo some na make (a bancada já mostra).
- Contorno: o painel mostra uma demo do anel fechando sobre o ponto.

**Correção**
- O clique no espelho converte a posição pela escala do camarim (antes usava offsetX).

**Testes:** check OK; sim clássico 4 e All Stars 3 (travadas 0, erros {}); invariante OK; flowtests OK (só o aviso de CORS da fonte); QA sem erros de JS; franquia OK; camarim OK; tutorial OK; robô do contorno com a escala (no tempo 1,00 · cedo 0,00); telas conferidas em 1280, 1366, 1920 e na Transformação.

## 17.8.0 · Make: contorno de ligar os pontos e camarim reorganizado (2026-12-23)

Pedido do usuário: o rosto ficou enorme, as opções apertadas, texto demais, teclas emboladas com as opções e o contorno ainda ruim. Escolheu (pergunta com mockups): contorno de ligar os pontos e layout espelho médio à esquerda + opções grandes à direita.

**Contorno: ligar os pontos (`a7Liga`)**
- Cada traço (maçã do rosto; nariz no conceito médio; mandíbula no difícil) tem 3 pontos que aparecem um de cada vez.
- Um anel vai fechando sobre o ponto: clique em cima dele quando o anel encostar (fica verde). Cedo, tarde ou longe = o traço treme; sem clique o ponto passa e conta zero.
- Cada clique puxa o traço até ali; o rosto pinta a linha espelhada nos dois lados. E no teclado vale só o tempo.
- A cliente balança um pouco na cadeira (mais nos conceitos difíceis).

**Layout**
- Espelho médio à esquerda (~40%), cartão de opções grande à direita, centralizado, sem rotação.
- Uma frase curta por etapa (textos de olhos, delineado e cílios encurtados).
- Teclas numa faixa discreta separada na base da tela (`.a7-teclas`), longe das opções; o quadro global de controles some durante a make.
- Cartela de base: comparação (pescoço | base) à esquerda das amostras, sem texto extra.

**Textos**
- Tutorial: passo "Contorno: ligue os pontos" (① → ⭕ → clique). Cartão: "Contorno: clique em cada ponto quando o anel encostar."

**Testes:** check OK; sim clássico 4 e All Stars 3 (travadas 0, erros {}); invariante OK; flowtests coroa/eliminação OK (só o aviso de CORS da fonte); QA sem erros de JS (segue a pausa de ~60 s já conhecida); franquia OK; camarim OK; robô do contorno (bom 0,84 · cedo 0,29 · nada 0); layout conferido em 1280, 1366 e 1920.

## 17.7.0 · Make em tela cheia no camarim e contorno de pintar a área (2026-12-23)

Pedido do usuário: o contorno continuava estranho; a tela ficou bugada; não gostou da disposição. Escolheu (pergunta com opções): camarim em tela cheia e contorno de pintar a área.

**O bug da tela**
- O cartão do ateliê tem altura fixa de no máximo 500 px (mg4.css). Com a penteadeira da 17.6 o espelho estourava a caixa: bancada e cadeira cortadas, e em monitor grande tudo virava uma janelinha de 1040×500 no meio.

**Camarim em tela cheia (só a make; mx7.css, atelie7.js)**
- A prova ocupa a área inteira do jogo: parede do camarim com luz atrás do espelho.
- Espelho com lâmpadas (agora nos quatro lados) cresce com a tela: 340 px em 1280×720, 388 px em 1366×768, 700 px em 1920×1080.
- O cartão da etapa fica preso na parede à direita (papel creme com alfinete): instruções, cartela da base, escolhas e ficha.
- Bancada de ponta a ponta com um item por etapa (o atual sobe, brilha e mostra o nome) e a cadeira de veludo bem na frente do espelho.
- A cartela da base foi rearrumada para caber no cartão (comparação em cima, amostras embaixo).

**Contorno: pintar a área (a7Rub, no lugar do traço)**
- Uma área acende no rosto (maçã do rosto; nariz nos conceitos médios; mandíbula nos difíceis) com contorno pontilhado pulsando e o nome.
- Segure o clique e esfregue: só pinta enquanto o pincel encostado se mexe. A barrinha no pincel enche e tem a faixa verde (na medida); ✔ Pronto passa para a próxima área.
- Pouco = fraco; demais = pesado (fica mais escuro no rosto); fora da área = borrão no rosto e perde nota. O outro lado copia ao vivo.
- Teclado: setas movem, segurar E esfrega, toque rápido no E = pronto. O balanço da cadeira no contorno ficou na metade.
- Cores do contorno mais fortes para aparecerem também em pele escura.

**Verificação**
- Robô de pintura: na medida 0,98; fraco (barrinha pela metade) 0,64; pesado 0,30; 0 erros.
- Telas em 1280×720, 1366×768 e 1920×1080 sem corte; make completa e maquiagem curta da Transformação jogadas, 0 erros; cartela da base acerta "MESMO TOM DA PELE!"; tutorial da make com o passo novo.
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript (uma parada de ~60 s na cena de abertura, a mesma da 17.5; não é da make).

---

## 17.6.0 · Make na penteadeira, contorno traçado com o pincel e prova mais difícil (2026-12-23)

Pedido do usuário: o contorno estava esquisito; a prova estava fácil demais; e o quadro ficava feio em tela pequena (rostinho no canto esquerdo e um painel enorme só com instruções). Sugestão dele: algo bonito, como se ela estivesse sentada na cadeira olhando para o espelho, com as coisas em volta.

**Penteadeira (atelie7.js a7Penteadeira, mx7.css)**
- O rosto agora é o reflexo num espelho de camarim com moldura dourada e lâmpadas acesas (piscando de leve), vidro com reflexo, papel de parede atrás.
- Embaixo, a bancada com um item por etapa (📒 conceito, 🧴 base, 🎨 sombra, 🖌️ contorno, ✒️ delineador, 🪶 cílios, 💄 batom): o item da etapa atual sobe e brilha; os feitos ficam coloridos. Na frente, o encosto da cadeira de veludo.
- O rosto aparece mais de perto no espelho (zoom), o tamanho acompanha a altura da tela, e as escolhas feitas (conceito, sombra, batom) viram plaquinhas no alto do espelho.
- O painel da direita virou uma bandeja com instrução curta e visual de cada etapa (contorno, olhos, delineado, cílios).
- Vale também para a maquiagem curta da Transformação em Dupla (mk7Face).

**Contorno novo (a7Trace)**
- Saiu o pincel minúsculo andando sozinho com ↑ ↓.
- Agora: segure o clique e arraste o pincel do ● verde até o ✚ pelo pontilhado dourado; o rastro fica verde, amarelo ou vermelho conforme a precisão, e o outro lado do rosto copia sozinho, ao vivo.
- Maçã do rosto sempre; nariz nos conceitos médios; mandíbula nos difíceis. Teclado: setas movem o pincel e segurar E encosta.
- Nota por traço = precisão × quanto do caminho foi percorrido; começar longe do ● avisa "Comece no ●".

**Mais difícil**
- A cliente se mexe na cadeira: no contorno, no delineado, nos cílios e no brilho o reflexo balança e os alvos andam junto. Balança mais nos conceitos difíceis e na dificuldade alta, menos com talento em maquiagem.
- Folga geral menor (KF 0,88 + 0,3·habilidade em vez de 1 + 0,3·habilidade); base com amostras mais parecidas, 11 s e tolerância menor; esfumado com faixa menor; delineado e cílios com alvo menor.

**Tutorial e textos**
- TUT25.make7: novos passos "Contorno: trace com o pincel" e "Ela se mexe na cadeira!". Regras e teclas do cartão atualizadas (mouse: clicar · arrastar o pincel).

**Verificação**
- Robô de contorno: traço fiel 0,96; tremido de ±6 px 0,89; tremido de ±12 px cai para "ok"; 0 erros.
- Make completa jogada pelo robô (conceito → acabamento → ficha) e maquiagem curta da Transformação: telas revisadas, 0 erros. Tutorial da make abre pelo teclado e o jogo começa depois.
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript (uma parada de ~60 s no Comercial de TV, onde o robô não sabe montar a fita; não é da make).

---

## 17.5.0 · Tutorial em partes em todos os desafios, cartela de base na make e demos novas (2026-12-23)

Pedido do usuário: atualizar as demos dos cartões da comédia e da novela; adorou o tutorial em partes e quer o mesmo em todos os desafios, completando os que já existem; e a parte da base na maquiagem (subir seta para achar o tom) ficou confusa e estranha.

**Tutorial em partes em todos os desafios (src/systems/tut25.js, novo)**
- TUT25 traz 1 a 3 passos com desenho para cada desafio (dança, canto, espelho, paparazzi, pose, salto, luz, fio, ateliê, maquiagem, look, novela, cena, piada, sofá, improviso, plateia, transformação, costura, make, novela das 9, número vocal, coreografia, cinema), no mesmo visual do tutorial da Ilha de Edição (ed21Coach).
- Abre na primeira vez de cada desafio, logo depois do "Começar" do cartão: gfxTutGo é embrulhado e só libera o jogo quando o tutorial fecha. Cartões fora do palco (Transformação em Dupla) ganham o tutorial antes do onGo.
- Enquanto está aberto, um marcador escondido no #m faz wblk() valer e todo jogo pausa; o atalho de teclas do cartão (gamefx.js) deixa as teclas para o tutorial.
- Botão "📖 Tutorial" no cartão de introdução para rever quando quiser.
- Humor e terror continuam com os tutoriais por parte que já tinham (H7TUT e a fita).

**Make de Conceito: cartela de base (atelie7.js, mx7.css)**
- Saiu o ajuste com ← → (claro/escuro) e ↑ ↓ (dourado/rosado) segurando seta.
- Agora: cartela de 15 amostras (colunas: mais clara → mais escura; linhas: mais rosada · meio-termo · mais dourada). Clicar testa a amostra no rosto na hora; um quadro dividido mostra pescoço | base lado a lado ("a linha do meio sumiu? acertou!"); ✔ Aplicar (ou E). Setas e E continuam funcionando, uma amostra por toque.
- A posição do tom certo na cartela é sorteada, sem amostras repetidas nas pontas da escala; com mais habilidade as amostras ficam mais distintas. Tempo 14 s; a nota e as frases continuam as mesmas.

**Demos dos cartões (humor7.js)**
- Comédia: em vez da barra de risada, a plateia de carinhas (gargalhando → sorrindo, a hora de falar) e o anel da pausa fechando no dourado.
- Novela e terror: em vez da barra de segurar, cartas de emoção e depois as 3 cartas de intensidade (contida · firme · explosiva). A Novela das 9 de decorar (atuacao22) já não tinha barra.

**Verificação**
- Robô de tutoriais (__coachTest) em 27 desafios: todos abrem o tutorial certo pelo teclado, depois o jogo começa (contagem rodando); humor e terror sem tutorial extra; botão 📖 presente; 0 erros.
- Cartela de base jogada: 15 amostras, clique testa no rosto, setas andam, amostra certa = "MESMO TOM DA PELE!"; telas revisadas (pele clara, média e escura).
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript (a 1ª rodada travou numa cena de abertura; a 2ª passou normal).

---

## 17.4.0 · Tutorial em passos e peças sem estrela (2026-12-23)

Pedido do usuário: não entendeu a dinâmica depois das peças; quer o tutorial bem explicado. Não gostou da estrela (coringa) nas peças: não ficou intuitivo.

**Tutorial (ed21Coach em edicao21.js; H7TUT e h7Coach em humor7.js)**
- Cartão em passos por cima do jogo, com desenho, ◀ Voltar / Próximo ▶ / Pular, bolinhas de progresso e teclado (E, setas, Esc). Aparece na primeira vez de cada parte (guardado em dsb_tut17); o jogo e o relógio param enquanto está aberto.
- Fita (5 passos): monte a fita · encaixe certo e torto (desenho com ✓ e ✕) · moedas e força (peça de exemplo com legenda) · o pedido da emissora e a Audiência · Gravar e o que vem depois. Botão ❓ Como funciona na fita para rever quando quiser.
- Segunda parte: Hora do palco + Leia a plateia (🤣 espere → 😄 fale → 😒🥱 demorou); Interrupção da plateia; A pausa da piada final (anel animado mostrando o momento verde); Gravando a cena (emoção); Agora, a intensidade (Contida / Firme / Explosiva, com exemplos); Fuja do zumbi.
- Frase fixa durante a jogada: "Aperte 🎤 quando a plateia… 😄", "Aperte 💥 quando o anel…", "Qual intensidade a fala pede?".
- Robôs (navigator.webdriver) pulam os tutoriais; o teste os força com window.__coachTest.

**Peças sem estrela**
- Saiu o encaixe coringa ★: só os 4 formatos (triângulo, bolinha, onda, quadrado).

**Verificação**
- Robô com tutoriais: roast (9 cartões, até a pausa) 72 e terror (8 cartões, até a fuga) 50; 0 erros; telas revisadas.
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript.

---

## 17.3.0 · Fita VHS por desafio, custo e atributo pelo talento, melhor fita imprevisível e fim das barras (2026-12-23)

Pedido do usuário: a edição melhorou muito; agora deixar a tela mais bonita, com cara de VHS e TV e no visual de cada desafio; cada peça com custo e atributos de acordo com a habilidade; algo mais aleatório e não linear (não uma sequência bonitinha que ele já sabe, mas a melhor fita para aquela situação); e trocar as segundas partes de segurar na barra (ele escolheu: as duas).

**Ilha de Edição (edicao21.js, edicao21.css)**
- Visual de videocassete: ● REC piscando, timecode ▶ 00:00:00, tarja da emissora, linhas de varredura, faixa de tracking passando, carretéis nas pontas da fita, ■ STOP no fechamento.
- Cores e fundo de cada desafio (ED21T): terror verde (sessão da meia-noite), novela rosa, roast laranja (fogo), veneno verde-ácido, comercial ciano, cozinha xadrez amarelo, marca rosa glam, imitação roxo e dourado.
- Cada peça mostra o custo em moedas 🪙 (ou "grátis") e um atributo da prova com força ●●●○ (humor, impacto, drama; no terror, medo). Os dois saem do talento (Humor na comédia, Atuação na cena): queen forte paga menos e tira mais força de cada peça; queen fraca, o contrário.
- A verba é curta e aparece em moedas; peça que estoura a verba treme e avisa "Sem verba!".
- Imprevisível: os encaixes são sorteados (com ★ coringa às vezes) e não existe uma fileira desenhada de propósito. A cada rodada a emissora pede um atributo (vale o dobro), às vezes com verba cortada ou patrocínio. A melhor fita é a de maior audiência naquela situação (encaixes + força ponderada + coerência), calculada testando todas as combinações dentro da verba; às vezes um encaixe torto vale por uma peça fortíssima. Sempre existe pelo menos uma fita inteira que cabe na verba.
- IBOPE ao vivo, sem número, mostra quanto falta para a melhor fita ("★ melhor fita!"). Nota = 20 + 80 × (audiência / melhor possível).

**Fim das barras (humor7.js, mx7.css)**
- Terror e novela: depois da emoção, a intensidade é escolhida lendo a fala: 🤫 Contida, 😤 Firme ou 🤯 Explosiva. Exata = na medida; um passo = exagerou ou faltou entrega; dois passos acima = canastrona.
- Comédia: a barra da risada virou uma fileira de 12 rostos da plateia: 🤣 ainda gargalhando (cedo), 😄 só sorrindo (a hora de falar), 😒 esfriando, 🥱 entediada. Foram escolhidos ícones que a fonte pixel desenha diferentes.
- A pausa antes da punchline virou um anel que fecha sozinho: clique (ou E) quando ele encostar no anel dourado.
- Cartões de regras, teclas e talento atualizados.

**Verificação**
- Robô da edição: melhor fita 99–100 no terror e na cozinha; veneno All Stars OK; peça fora da verba bloqueada. Telas revisadas nos temas terror, roast, veneno e cozinha.
- Robô completo: roast 72 e imitação 79 (rostos e anel), terror 57 (emoção, intensidade, fuga). 0 erros.
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript.
- Ainda pendente: as demonstrações animadas dos cartões da comédia e da novela ainda desenham a barra antiga.

---

## 17.2.0 · Ilha de Edição vira quebra-cabeça de verdade (2026-12-23)

Pedido do usuário: a edição estava horrível, com informação e texto demais e cards de 15 linhas; ele queria peças de quebra-cabeça de verdade, com encaixes que dão certo de um lado e de outro não. Simples, intuitivo e divertido, para qualquer pessoa conseguir jogar.

**O que mudou (src/games/edicao21.js e edicao21.css reescritos)**
- Saíram da tela: orçamento, 5 atributos, categorias, clipes extras, regras por prova, painel de detalhes e os textos dos cards.
- No alto fica uma fita com 🎬, uma vaga por parte do roteiro (Personagem, Conflito, Reviravolta, Final…) e FIM.
- Embaixo de cada vaga ficam 3 peças (4 no All Stars), só com emoji e um nome curto.
- Cada peça tem um buraco à esquerda e um pino à direita, com formato e cor: triângulo rosa, bolinha amarela, onda verde e quadrado lilás. Pino e buraco iguais = a peça entra justa e aparece um ✓ verde. Diferentes = fica uma fresta com ✕ vermelho.
- As iscas encaixam de um lado só (ou de nenhum). A única fileira que fecha inteira é a que conta a melhor história (a combinação mais coerente pelo fit do humor7, calculada testando todas).
- Para jogar: clicar ou arrastar a peça (ela segue o mouse e a vaga certa acende); clicar na peça da fita tira ela. Teclado: ← → parte, ↑ ↓ peça, E coloca, Backspace tira.
- Na primeira vez, as peças da primeira coluna pulsam e aparece uma frase de instrução. Rodapé: bolinhas dos encaixes + "N de M encaixes" + Gravar.
- O fechamento mostra a fita montada, estrelas no lugar do número e uma frase ("Fita perfeita!" / "Um encaixe ficou torto"). Fita perfeita solta confete.
- A nota (prod) usa 64% encaixes, 18% coerência da história e 18% de base, mais o talento. Fita perfeita dá 100; uma peça torta, cerca de 73. O contrato com o humor7 é o mesmo.
- Textos dos cartões de regras e a demonstração (peças com pino entrando na fita) atualizados.

**Verificação**
- Robô: terror (fileira certa) 100 e "Fita perfeita"; roast All Stars (certa) 100; imitação aleatória 73 com 1 encaixe torto; terror aleatório com 2 tortos. Arrastar testado. 0 erros. Telas revisadas (peças ajustadas para caber 3 ou 4 fileiras).
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript.

---

## 17.1.0 · Castelo do terror, Drag Família fora, Improviso Relâmpago e Laboratório de provas (2026-12-23)

Pedido do usuário: castelo gótico para o filme de terror; tirar a "transformação familiar" (igual ao Makeover); melhorar o desafio de escolher pela seta a reação que combina (cansativo); e uma aba separada para testar as provas sem precisar de temporada.

**Castelo do Brejo (estudio23.js `E23SET.castelo`, humor7.js)**
- O Filme de Terror agora é gravado num salão gótico desenhado: paredes de pedra, janelas em arco com lua e relâmpagos, quadro com olhos que seguem, escadaria com tapete, armaduras, teias, candelabros e morcegos. Névoa rasteira passa na frente das queens, recortada na área do cenário.
- Sai a tinta verde antiga sobre o palco.

**Drag Família fora do sorteio (provas21.js `PV21OFF`)**
- Era a mesma prova de transformação do Makeover. Ao montar a temporada, o episódio é trocado por outro com prova diferente. Temporadas salvas que já tinham o episódio continuam funcionando.

**Improviso Relâmpago (src/games/improviso24.js, improviso24.css; substitui o Improviso das 4 cartas)**
- Antes: 3 rodadas iguais, 4 frases longas, escolher o tipo de reação pela seta.
- Agora: 6 momentos curtos e diferentes: deixa da parceira (3 respostas), palavra gritada pela plateia, CONGELA! (justificar a pose da parceira), deixa e fechamento com callback.
- A energia da cena cai enquanto você pensa (depois de 1,5 s de leitura); acertar rápido reacende. All Stars drena mais rápido. O talento de atuação deixa a queda mais lenta.
- Clique, 1–3 ou setas + E. Ficha final com motivos; a relação com a parceira muda.

**Laboratório de provas (src/systems/lab24.js, lab24.css; botão 🧪 no menu principal)**
- Lista as 46 provas: principais (com a variante do episódio), minidesafios e jogos da final, com filtros e a opção All Stars.
- Cada prova roda numa temporada de mentira (slot 9), com botão "✕ Sair do teste". No fim mostra a nota, os motivos e Jogar de novo / Outras provas / Menu.
- Não toca save, Hall da Fama, trajetória nem recordes das provas (mg4Best só lê no laboratório).
- O robô de QA evita o laboratório para continuar testando temporadas.

**Verificação**
- npm run check OK.
- Improviso (robô): bom 95 (clássica) e 98 (All Stars), aleatório 74, parado 2, 0 erros. Telas revisadas.
- Terror: robô passou pela edição até a perseguição no castelo; telas revisadas, 0 erros.
- Harness: Drag Família 0 em 300 sorteios; o Makeover continua aparecendo.
- Laboratório (robô a partir do menu): lista com 46 provas, filtro de minis 24, Improviso até o fim com nota, Herdeiras em All Stars (slot 9, ASM 1), sair no meio volta à lista, menu volta com S limpo, recordes intactos, 0 erros.
- sim clássica 4 e All Stars 3 (stuck 0, errors {}), invariante OK, franquia OK, camarim OK, flowtests crown/elim OK (só o aviso de CORS da fonte), QA sem erros de JavaScript.

---

## 17.0.0 · Estúdio de Cinema: provas de atuação como produções de verdade (2026-12-22)

Pedido do usuário (seção 8 da especificação): provas de atuação cinematográficas, com cenário próprio, figurino por personagem, roteiro em cenas, mecânica de atuação com vários fatores, direção de câmera e variedade de produções. "Qualidade acima de quantidade."

**Três produções originais (src/games/estudio23.js, estudio23.css)**
- Herdeiras do Inferninho (sátira de reality · comédia dramática): salão da mansão, cozinha, jardim com piscina de lava e confessionário. Matriarca, herdeira interesseira, amiga falsa e empregada que sabe de tudo.
- Delegacia 24 Cílios (comédia policial): delegacia com quadro de provas, sala de interrogatório e beco com chuva e neon. Detetive, suspeita glamourosa, delegada estressada e informante.
- Planeta Purpurina (ficção científica): ponte da nave, superfície de purpurina e sala de máquinas. Capitã, alienígena, androide e cientista maluca.
- Cada cenário é desenhado com objetos, luz e animação (fogo, lustre, lava, ventilador, chuva, estrelas, reator). Nada de só trocar a cor do fundo.
- Cada personagem tem nome, papel na história, jeito, talentos que o papel pede, figurino completo (roupa, peruca, maquiagem, joias) e acessório desenhado por cima (chifres, chapéu de detetive, lupa, distintivo, antenas, avental, tubo de ensaio…). As colegas recebem os outros papéis.
- Roteiro em cenas, com falas próprias de cada papel: bordão, fala de abertura, resposta cômica, monólogo e fala final.

**Mecânica (cada momento mede uma coisa)**
- Intenção da fala (o papel e a direção da cena decidem), timing cômico (responder no respiro ✦; cedo atropela, tarde perde), expressão em close (a cara e o tamanho; sátira aguenta exagero, policial e ficção não), química (dar o momento, jogar junto, roubar a cena ou voltar ao texto; usa a relação com a colega e mexe nela), bordão de memória e monólogo montado na ordem do arco.
- A nota soma interpretação, timing, expressão, química, texto, destaque e adaptação ao papel (talentos x papel). Exagero, fala esquecida, timing errado e falta de química aparecem nos motivos.
- All Stars: take 2 (a mesma fala com outra intenção), menos tempo e respiro mais curto.

**Direção**
- Cartaz da produção, escolha do papel com o figurino na tela, claquete a cada cena, tarja de cinema, escurecimento entre cenas, plano geral do cenário, close em cada personagem com legenda, plano médio nos diálogos, close nas reações e luz de destaque no monólogo.

**Integração**
- As três entram no sorteio da temporada (família de atuação, no máximo 2 por temporada; nunca a mesma produção duas vezes). Aula da Tina, cartão de como jogar, dicas e demonstração próprios.

**Verificação**
- Robô jogando as três produções com cliques reais (clássica e All Stars) e jogadora parada: 0 erros de JavaScript. Fotos de todos os cenários conferidas.
- check, sim clássica (4) e All Stars (3), invariante, test-franquia, test-camarim, flowtests e QA de 60 s: tudo OK.

---

## 16.1.0 · Novela das 9 com mecânica própria: decorar, gravar e decidir (2026-12-22)

Pedido do usuário: criar mecânicas novas para as provas de atuação. Antes, a Novela e o Filme de Terror eram o mesmo jogo (escolher a emoção e segurar a intensidade).

**Novela das 9 (src/games/atuacao22.js, atuacao22.css)**
- Personagem: Mocinha, Vilã ou Gêmea. A escolha muda como cada imprevisto cai na cena.
- Leitura de mesa: o roteiro do capítulo (4 capítulos originais) com as palavras-chave em dourado. O tempo cresce com Atuação. "Já decorei" começa antes e dá confiança, e esperar o tempo todo não é punido.
- Gravação: a colega dá a deixa, a sua fala aparece com lacunas e você completa de memória. As opções são todas plausíveis. Se der branco, a colega segura a cena.
- Imprevistos (esquecimento, diretora, cenário caindo, tapa fora do roteiro): 4 saídas sem pistas. O resultado depende da personagem e dos talentos e muda a próxima fala: mais tempo se a cena cresceu, menos se você ficou nervosa. O tapa mexe na relação com a colega. Sem resposta, a câmera segue com a saída discreta, sem punição.
- All Stars: 4 falas, 4 opções por lacuna, 2 imprevistos e a nota da diretora, que troca uma palavra do roteiro no meio da gravação (vale a palavra nova).
- Resultado sem números: texto decorado, ritmo das deixas, imprevistos e personagem, com motivos.
- Aula da Tina própria antes da primeira Novela. Cartão, dicas e demonstração reescritos. A Novela saiu da Ilha de Edição; o Terror continua com edição, fuga do zumbi e emoção.

**Outros**
- A animação do cartão "como jogar" das provas com edição mostrava um quebra-cabeça; agora mostra clipes entrando na linha do tempo.
- Sorteio da temporada: o mesmo jogo duas vezes ficou bem mais caro (0 repetições em 200 sorteios). A Coreografia do Número Final é fixa e não conta.

**Verificação**
- Robô jogando a Novela com cliques reais: clássica (nota 91), All Stars com nota da diretora (89), mini (78) e jogadora parada (26, imprevisto sem punição). 0 erros de JavaScript.
- check, sim clássica (4 temporadas) e All Stars (3), invariante, test-franquia, test-camarim, flowtests coroação e eliminação e QA de 60 s: tudo OK, 0 travamentos e 0 erros.

---

## 16.0.0 · Delegação consertada, Bastidores leves, Ilha de Edição e provas variadas (2026-12-22)

Pedido do usuário: corrigir a delegação das provas, reformular o Lounge (Bastidores), reduzir informação, variar as provas de verdade e trocar o quebra-cabeça da edição por uma mecânica de clipes.

**Delegação (musica7.js · teamsScr, provas17.js · p17Divide)**
- Causa: com outra queen como capitã, os botões de função apareciam clicáveis, mas clicar nas colegas só dava "Das outras eu cuido" e a sua troca era um pedido único. Na prática, nada mudava. A mesma escolha ("quem fica com a parte difícil") ainda era perguntada de novo numa segunda tela.
- Agora todo botão funciona: a escolha fica destacada, dá para trocar quantas vezes quiser, há "↺ Desfazer", e só vale ao clicar em "✔ Confirmar e começar".
- Com outra capitã, cada mudança é uma sugestão sua: ela topa (função melhor para a colega, ou relação boa) ou não gosta, e isso entra no encaixe e na relação com ela.
- A segunda tela pergunta só a sua postura (escolher e confirmar). A parte difícil sai da divisão de funções (`p17Dif`).
- Tela enxuta: o número no botão é a aptidão dela naquela função. Saíram a legenda, a lista de outros grupos e as linhas extras.

**Bastidores e Camarim (lounge16.js, salas21.css)**
- A conversa não aproxima mais a câmera (em tela grande a sala virava tela cheia). Só a cena da noite aproxima.
- Balões que sobravam do palco e da Werk Room são apagados ao entrar. O contador virou só 🥂.
- A conversa virou um cartão menor, arredondado e translúcido, com opções em pílula. A sala continua aparecendo em volta. O Camarim Vermelho usa o mesmo cartão.

**Ilha de Edição (src/games/edicao21.js, edicao21.css), no lugar do quebra-cabeça**
- Antes, o roteiro era sorteado (um dos 6 melhores) e a jogadora só montava um quebra-cabeça da arte do cenário.
- Agora cada peça é um clipe: categoria (desafio, humor, discussão, revelação, reação, confessionário, drama, atuação, passarela, aliança, traição), 5 atributos (Drama, Humor, Carisma, Narrativa, Impacto), pontas de entrada e saída (⚡ 😂 💧 ✨) e custo.
- Você escolhe um clipe de cada parte do roteiro e extras opcionais, e decide a ordem na linha do tempo. Os encaixes entre vizinhos podem combinar, ficar neutros ou não combinar, e há combos com nome ("Bomba!", "Queixo no chão") e penalidades ("Quebra de clima").
- Cada prova tem a sua regra e os seus clipes: Roast pede 3 humores, Comercial pede no máximo 4 clipes terminando em ✨, Cozinha tem menos tempo e extras de graça, Novela pede Revelação depois de Discussão… No All Stars, extras custam mais e nenhum corte pode brigar.
- As escolhas seguem para o número: as peças escolhidas viram o roteiro (`pl`), e a nota da edição entra como antes (`prod`).
- Tutorial, dicas e cartões dessas provas reescritos.

**Variedade das provas (src/systems/provas21.js)**
- Causa: seis provas usam o mesmo motor de fala/humor, e o sorteio só limitava o jogo, não o motor.
- No máximo 2 provas por família de motor, nunca a mesma família em episódios seguidos, e memória das últimas 3 temporadas para não repetir provas. Os episódios do tema ficam.

**Verificação**
- Delegação: teste de ponta a ponta com clique de mouse (você capitã, outra capitã, sorteio): seleção, destaque, troca, desfazer, confirmação, registro em `S.mx7tm` e postura → prova.
- Ilha de Edição: aberta numa prova de imitação, numa de roast e numa de novela; edição fechada e o número segue (`prod` 86–89).
- Sorteio em 10 temporadas: 0 famílias acima de 2, 0 famílias seguidas, 0 provas repetidas da temporada anterior.
- check, test-camarim, test-franquia, sim clássico e All Stars (stuck 0, sem erros), invariante, flowtest crown/elim e QA de 60 s: tudo OK.

---

## 15.1.0 · Batom destravado, menos informação e provas coerentes (2026-12-22)

Pedido do usuário: o batom travava sem eliminar ninguém; muita informação no lip sync e nas avaliações; Camarim bagunçado, sem limite e piscando; a "Design Challenge" virava prova de maquiagem com júri e tutorial falando de roupa.

**Batom**
- Causa: a tela do batom é de página cheia, e a cena da eliminação começava nesse modo, com a barra "Continuar" escondida. O ritmo manual esperava para sempre. Acontecia até sem o camarim.
- Correção (`asout`, core.js): volta ao modo dock e limpa o painel antes da eliminação.

**Menos informação**
- Júri: o painel "Sua semana" vira uma linha recolhida, com os detalhes no clique.
- Lip sync: saíram os cartões de estilo antes da música. As notas da dublagem ficam recolhidas ("📊 Ver as notas da dublagem").

**Camarim Vermelho**
- No máximo 4 cenas das outras queens por noite; o bar puxa só 1.
- As queens desviam dos móveis (rota por bfs).
- Saíram o zoom e o escurecimento forte. Falas do júri que sobravam são apagadas ao entrar.
- Painel com esqueleto fixo, que só atualiza o que mudou (fim da piscada). Mostra as 2 últimas linhas do que aconteceu, no máximo 3 opções por conversa, e a explicação da opção vai para a dica ao passar o mouse.
- Conversas em particular que você não ouviu não aparecem mais no texto.

**Provas**
- Causa: o rodízio trocava o jogo principal dentro da família "moda" (costura ↔ maquiagem ↔ transformação), mas o briefing, o tutorial e o júri continuavam os da prova original.
- A prova principal nunca troca de jogo (mg4.js `mg4Solve`/`syGPlan`/`syGApply`, e story.js). Para não repetir o mesmo jogo duas provas seguidas, a ordem das provas é que muda.
- O júri fala do que você fez de fato: Maquiagem, Transformação, Capricho, Visual da marca, Fantasia (`cmG`/`cmL`/`cmP` em core.js).
- Briefings e descrições revistos: Makeover, Drag Família, Grande Final, Cozinha da Diva, Escola de Samba.

**Verificação**
- check, test-camarim, test-franquia, invariante, flowtest crown/elim e QA de 60 s: tudo OK, 0 erros de JavaScript.
- Rodízio em 12 temporadas: 0 trocas de jogo principal.
- Batom testado no navegador: segue para "Depois do batom" e o Confessionário.

---

## 15.0.0 · Camarim Vermelho: política, negociação e batom no All Stars (2026-12-21)

Pedido do usuário: transformar a eliminação do All Stars numa experiência social e estratégica, com conversas, negociações, alianças, promessas, traições e consequências reais, mantendo o batom. O nome "Untucked" não foi usado, porque é do programa real (regra do universo original): o espaço se chama **Camarim Vermelho**.

**Ordem do episódio All Stars**
- Júri: a Madame anuncia que duas queens terão o batom nas mãos, chama as duas melhores, depois as duas em risco. O botão final vira "🥂 Ir para o Camarim Vermelho".
- Camarim Vermelho → Lip Sync pelo Legado → a vencedora escreve um nome no batom → revelação → eliminação → "Depois do batom" nos Bastidores.
- A regra não mudou: só quem vence o lip sync escolhe, entre as duas em risco.

**O Camarim (src/systems/camarim20.js, assets/css/camarim20.css)**
- Sala própria e andável (veludo, espelhos com lâmpadas, sofá, bar, porta do palco). As queens salvas circulam; as vencedoras ficam no sofá com 💄; as em risco nos cantos.
- As queens do jogo agem sozinhas, em cenas: pedido à vencedora, pressão de uma salva, alguém apontando uma ameaça maior (pode ser você), aliança em segredo, aliança que racha, promessa de outro episódio cobrada, mentira descoberta, promessa dupla descoberta, choro e consolo, "ouvi meu nome na sua boca", olhar silencioso entre as vencedoras e trégua.
- Conversas em particular só se ouvem de perto (ou do bar, que gasta uma conversa). Momentos tensos escurecem a sala e fecham a câmera.
- Você tem 3 conversas. As opções dependem do seu papel (vencedora, em risco ou salva) e da história: cobrar promessa, prometer proteção, mentir, revelar o que ouviu, propor aliança, combinar um nome com a outra vencedora, defender uma aliada, pedir a cabeça de uma rival, ficar em silêncio. Ficar quieta não é punido.
- Cada queen tem um estilo de jogo (emotiva, leal, competitiva, estrategista, manipuladora, impulsiva) tirado do temperamento; ele muda o que ela pede, como reage e como decide.

**Sistema persistente (S.pol)**
- Alianças com confiança e histórico, promessas registradas (salvar, proteger por 3 episódios, escrever um nome, defender), mentiras, memória de fatos, reputação de palavra e quanto cada uma virou alvo.
- A decisão do batom (`cvDecide`) soma ameaça competitiva, nota da noite, amizade, alianças, promessas, traições antigas, vinganças e o que aconteceu no camarim, com acaso. Não é sempre a pior nota que sai.
- Depois do batom (`cvOut`): promessas cumpridas ou quebradas, aliada eliminada vira traição, a amiga de quem saiu perde a confiança (e pode fechar aliança de vingança), rivais comemoram, estrategistas comentam, quem foi salva fica devendo.
- Na Werk Room as queens lembram do que aconteceu com você (promessa quebrada, palavra cumprida, mentira, salvamento).
- Na hora de você escrever no batom, a tela lembra o que você prometeu e quem te traiu.

**Verificação**
- Novo `tools/test-camarim.cjs`: os 10 casos pedidos (pedido, aliança, traição revelada, promessa cobrada em outro episódio, mentira descoberta, rival forte eliminada, você como alvo, amizade ferida, aliança fortalecida, continuidade e save), o fluxo completo e a sua promessa quebrada. Tudo certo, 0 erros.
- check, sim clássico (4 temporadas) e All Stars (3 temporadas, 0 travamentos), invariante, flowtest crown/elim, QA 60 s e test-franquia: tudo certo. Capturas conferidas: camarim como salva, como vencedora e em risco, diálogo e repercussão nos Bastidores.

---

## 14.6.0 · Sem encarte, Histórico novo e a roupa da última participação (2026-12-21)

Pedido do usuário: tirar a aba "encarte", deixar o Histórico da queen mais organizado, bonito e com menos informação, e mostrar a queen sempre com a roupa da última participação dela na temporada.

**Encarte removido**
- `booklet()` saiu da videoteca9 (e do `VT.X`), com o CSS `vt-bk` e os botões de encarte do Hall. Nas Reprises o botão virou "🏆 Ver no Hall da Fama".

**Histórico novo (`qHistV` em canal10.js, CSS `.h24*`)**
- À esquerda, fixo: moldura grande, persona, frase e 4 números (coroas, vitórias, temporadas, melhor colocação).
- À direita, um cartão por temporada (a mais recente primeiro), nas cores do tema: a queen de corpo inteiro com a roupa daquela participação, o logo do tema, o nome da temporada, a colocação (dourada se venceu), as vitórias e prêmios em uma linha e o desempenho semana a semana com o padrão `LB`.

**Roupa da última participação**
- `wdDress` guarda em `S.ul[id]` o último look de cada queen (o da jogadora vem de `S.lk`). `hof()` grava `ul` na entrada do Hall; `asGo` apaga ao voltar para um All Stars.
- `hofLook(q)` (season.js) aplica `ul` sobre `q.o` e é usado no Hall (moldura, palco, tabela, recordes), no Histórico e nos cartões do All Stars. Entradas antigas, sem `ul`, mostram o visual de sempre.

**Verificação**
- check, test-franquia, sim (6 temporadas), invariante, flowtest crown/elim e QA de 60 s: tudo certo, 0 erros de JavaScript. Capturas do Histórico (queen com 2 temporadas) e do estojo aberto conferidas.

---

## 14.5.0 · Menos informação no Hall e desempenho padronizado em português (2026-12-21)

Pedido do usuário: o Hall melhorou muito, mas tinha informação demais (os detalhes só deveriam aparecer com um clique) e o topo estava carregado. O desempenho da semana aparecia de um jeito em cada tela (inglês na galeria, português no Hall, outro na trajetória e no ranking), e o usuário escolheu a versão em português.

**Hall**
- No topo, a campeã mostra só o retrato, o nome, os 3 números e os botões: saíram a fileira de desempenho, os prêmios e a frase. A galeria das campeãs continua, e **Recordes da casa** abre só com um clique.
- Cada fita começa **fechada**: capa menor, título, slogan, números e a frase da campeã. **📼 Abrir a fita** mostra o palco do elenco e a tabela semana a semana, e a capa cresce (`.h23:has(.h23-x[open])`).

**Padrão único do desempenho** (`core.js`)
- `LB` (rótulo): VIT, ALTA, OK, BAIXA, RISCO, FORA, TOP2, 3º, 4º, SAIU. `LBC` (classe de cor das células da tabela), `LBS` (uma letra, para o HUD) e `LBD` (descrição, para legendas e tooltips).
- Cores iguais em toda parte (`game.css`, `theme.css`): VIT dourado, ALTA/TOP2/3º azul, OK cinza, BAIXA laranja, RISCO vermelho, FORA/SAIU apagado.
- Telas acertadas: ranking da temporada (células e legenda), ficha e histórico da queen, trajetória (palavra no cartão grande, letra no caminho pequeno), julgamento (`judge5`, `juri17`), resumo da semana (`scorecard`, `story`), aula e equipes (`aula16`, `equipes16`), HUD (`menus.js`), Modo Madame e o arquivo de fitas (que agora lê `LB`).
- "Track record" virou "Desempenho" e "wins" virou "vitória(s)".

**Verificação**
- Capturas do Hall (fechado e aberto), da ficha da queen e do ranking.
- `npm run check`, `test-franquia`, sim, flowtest de eliminação e robô de QA. 0 erros.

---

## 14.4.0 · Hall da Fama: arquivo de fitas VHS detalhado (2026-12-21)

Pedido do usuário: na galeria de molduras todas as queens apareciam com a mesma roupa (e não era a da promo) e as temporadas ficavam iguais. Pediu a fita VHS de volta, bonita e detalhada, com participantes, finalistas e vitórias, respeitando o tema.

- Cada temporada é um **estojo VHS aberto** (`canal10.js`, `arq()`):
  - À esquerda ficam a **lombada e a capa da promo** do tema, as mesmas artes das Reprises (`VT.X.part`, com `VT.X.rep = repShelf` exposto). Elas acompanham a rolagem.
  - Na contracapa, nas cores do tema (`--a`, `--b`): logo, nome, slogan do tema, encarte e os números (queens, episódios, vitórias em desafios, quem mais venceu).
  - **O palco do elenco:** o cenário do tema ao fundo e todas as queens de corpo inteiro, cada uma com o **figurino da promo** dela (`shwPromoO(tema, k, k)`, com o mesmo `k` da capa). A campeã é maior, com coroa, e as finalistas vêm em seguida. Cada uma tem a colocação embaixo e abre a trajetória ao clicar.
  - Uma faixa com a campeã e as finalistas.
  - **Elenco e desempenho semana a semana:** uma linha por queen, com retrato (busto no figurino da promo), colocação, prêmios, vitórias ⭐ e uma célula por episódio (VIT, ALTA, OK, BAIXA, RISCO, FORA, TOP2, 3º, SAIU), com legenda.
- Fitas sem final usam o mesmo estojo, desbotado. A lombada mostra "—" no lugar de "null" (`repShelf`).
- As artes são desenhadas aos poucos (fila `FRM` de funções). A primeira abertura leva cerca de 0,3 s.
- Os estilos `.h22-*` da galeria saíram (só ficaram as abas `.h22-ab`), e os novos são `.h23-*`.
- Verificação: capturas das três alas, com trajetórias de teste; `npm run check`, `test-franquia`, flowtest de coroação e robô de QA. 0 erros.

---

## 14.3.0 · Hall da Fama: galeria de retratos no lugar da videolocadora (2026-12-21)

Pedido do usuário: a videolocadora tirou a magia do Hall e ficou parecida com a aba Reprises; as queens precisam aparecer, com destaque.

- O arquivo virou a **Galeria das temporadas** (`canal10.js`, `arq()`): cada temporada é uma parede de veludo com o logo do tema, o nome, o número de queens e o encarte.
- A campeã fica numa **moldura dourada grande**, sob o holofote, com nome, vitórias e prêmios. Todas as outras queens aparecem em **molduras douradas** menores (o mesmo retrato da galeria das campeãs), com a colocação, as vitórias e os prêmios embaixo. O 2º e o 3º lugar ficam com a legenda em dourado. Clicar em qualquer retrato abre a trajetória da queen.
- Três alas, cada uma com a sua contagem: 👑 Temporadas, ⭐ All Stars e ✂️ Fitas sem final. A mais nova aparece primeiro. Nas fitas sem final a parede é apagada e as molduras ficam em tons de cinza.
- **Desempenho:** as molduras são penduradas aos poucos (`HV` + `requestAnimationFrame`, até 12 ms por quadro). O espaço de cada uma já fica reservado, então nada pula. A primeira abertura caiu de 2,2 s para 0,35 s. Um `hofV` novo cancela a fila do anterior.
- Os estilos `.h21-*` (videolocadora) saíram, e os novos são `.h22-*`.
- Verificação: capturas das três alas, `npm run check`, `test-franquia`, flowtest de coroação e robô de QA. 0 erros.

---

## 14.2.0 · Videolocadora no Hall, gravação sem número e fim da versão para celular (2026-12-21)

Pedido do usuário: o Hall ainda estava feio; "Produção #014" na gravação parecia número alto demais; o jogo não é para celular, então tudo que era de celular e toque devia sair.

**Hall da Fama** (`canal10.js`, `canal10.css`)
- O arquivo virou uma **videolocadora**: plaquinhas Temporadas, All Stars e Fitas sem final; as fitas ficam de pé numa prateleira de madeira, em ordem. Cada lombada tem a faixa na cor do tema com o número (T1, AS1), a etiqueta de papel com o nome da temporada e a campeã.
- Clicar numa lombada puxa a fita (ela sobe e brilha) e abre o **estojo** embaixo: a capa com o logo do tema e o retrato grande da campeã, o 2º e o 3º lugar, o elenco em grade e o encarte.
- Um espaço tracejado mostra onde entra a próxima fita (T5…).
- Os estilos antigos `.h20-*` saíram, e os novos são `.h21-*`.

**Gravação sem número** (`producao19.js`, `flow4.js`, `audiencia19.js`)
- Ninguém vê mais "Produção #NNN". A gravação aparece como "Temporada inédita" (ou "All Stars inédito"), com a etiqueta "REC". O id interno continua, só para o jogo.

**Celular e toque removidos**
- Saíram os controles de toque: o direcional e o botão E na tela (`#tctl`), os botões das provas (`gpad`, `gpadV`, `gHoldPad`, `gpadCrowd`, `m37pad`, `mx7Pad*`, a cadeia `gpadFor`), a constante `TOUCH`, os auxiliares `jgTouch`/`t15Tch`/`uxTouch`, as listas `t:` de controles de toque das provas e os textos "toque…" / "(ou toque)".
- Saíram também 62 blocos `@media` de tela pequena e de `pointer: coarse` nos CSS, além dos de `flow4.js` e `season.js`. Três blocos `min-width` viraram regras normais. Ficaram os de "reduzir animação" e os de janela de computador baixa ou estreita (≥ 1080 px).
- Ajustes de largura em JS (`canal10`, `videoteca9`, `paineis8`, `ui.js`) agora usam só o valor de computador. `viewport` = `width=1280`.
- Continua igual a disposição dos desenhos no canvas quando a janela fica em pé (`campanha11`, `cine`, `gamefx`): é desenho, não interface de toque.
- Um resto da remoção (`nar` em `canal10.js`) quebrava o título das telas do canal. Foi corrigido, e uma varredura pelos nomes removidos não achou mais nada.

**Verificação**
- `npm run check`, `test-franquia` (15 passos), sim clássica, invariante, flowtests de eliminação e coroação e robô de QA (100 s): tudo passou, 0 erros.
- No navegador: uma temporada inteira até o lançamento (o fim mostra "Gravação concluída", sem número), o Hall com as três prateleiras e o estojo aberto.

---

## 14.1.0 · Hall da Fama arrumado e com cara de prateleira de fitas (2026-12-21)

Pedido do usuário: o Hall estava misturado e mostrava uma campeã da "Temporada 26" sem existirem 26 temporadas.

**Renumeração única** (`flow4.js`, `snArruma`)
- Roda uma vez por aparelho (marca `dsb_hofv=15`). O Hall é renumerado pela ordem de gravação (`ss`), cada formato com a sua contagem: Temporada 1, 2, 3… e All Stars 1, 2…
- Só ganha número a temporada que tem campeã. A que ficou sem final (a jogadora saiu e não assistiu o resto) continua guardada, sem número, com `inc=1`, e aparece como "Fita sem final".
- Os números novos vão também para as produções lançadas (`dsb_prod`, e o contador `off`), os registros de audiência (`dsb_fran`) e os jogos salvos. Nada é apagado.
- `snN`, `snOld`, `snFix` e `snTag` ignoram as fitas sem final. A aba Histórico da Central também.

**Visual do Hall** (`canal10.js`, `canal10.css`)
- O "Arquivo de temporadas" virou a **Prateleira de fitas**. Abas Temporadas, All Stars e Fitas sem final, com contagem.
- Cada temporada é um cassete VHS: lombada na cor do tema com o número (T4, AS1), etiqueta de papel com o logo do tema, a campeã em destaque, o 2º e o 3º lugar e a janelinha dos rolos. O elenco completo e o encarte ficam dentro de "Ver o elenco completo".
- Fitas sem final aparecem desbotadas e mostram quem ainda estava na disputa.
- No celular: uma fita por linha, com a lombada mais estreita.

**Verificação**
- Hall de teste bagunçado (T1, T2, "T26", T5 sem final e outra sem final, All Stars 1): ficou T1–T4, AS1 e 2 fitas sem final. Produções e audiência acompanharam (26 → 3). A próxima temporada será a 5. Recarregar a página não muda nada de novo.
- Capturas em 1280×720 e 390×844: abas, elenco aberto, ficha da queen e Central (Histórico). 0 erros.
- `npm run check`, `test-franquia` (15 passos), sim clássica e flowtest de coroação passaram.

---

## 14.0.0 · A franquia: produção, numeração oficial, audiência e legado (2026-12-21)

Pedido do usuário: temporadas de teste abandonadas bagunçavam a numeração, e o jogo precisava de público, repercussão e memória entre temporadas.

**Produção e numeração** (`producao19.js`)
- Toda temporada criada é uma produção com número interno (Produção #001…). O número oficial só é dado ao **lançar**, e nunca muda depois. Clássico e All Stars contam separado.
- Estados: rascunho, em gravação, gravada, em exibição, finalizada, arquivada e cancelada. Só o lançamento gasta número.
- O Hall da Fama virou o registro oficial: guarda só o que foi ao ar. O que foi gravado espera na produção.
- Causa antiga do número alto: o Hall também era gravado quando a sua queen saía no meio, e os jogos salvos abandonados seguravam números.
- Corrigido: quem voltava num All Stars levava na ficha o número da temporada de origem.
- Fim de temporada: "Lançar como Temporada N" ou "Guardar para depois".
- **Central da Franquia** no menu da TV: Produção, Audiência, Histórico, Popularidade e All Stars.

**Audiência** (`audiencia19.js`)
- Cinco públicos: moda, entretenimento, reality, personalidade e performance. Cada episódio ganha nota de audiência, satisfação por público, comentários e assunto principal.
- Pesam: prova, notas da passarela e da prova, lip sync, confessionários, rivalidades, amizades, histórias, reviravoltas, eliminação injusta, vencedora surpresa e previsibilidade.
- Presença na TV separada do talento. Quem some por semanas perde popularidade, e uma grande apresentação recupera. Briga não é obrigatória.
- A popularidade continua sendo a fama do jogo, sem sistema duplicado.
- Na Werk Room: carta "A audiência de ontem" e botão "Repercussão" (tecla R).
- Recepção da temporada em cinco pilares (entretenimento, competição, elenco, narrativa, ritmo), com faixas de Fenômeno a Flop e onze indicadores.
- No lançamento vira registro permanente (`dsb_fran`) e muda a reputação da franquia. Temporada fraca deixa o público pedindo novidade, e virar o jogo dá bônus.
- Demanda All Stars a partir dos dados reais das temporadas lançadas: motivo, volta por popularidade ou por redenção, e histórias possíveis. A tela do All Stars mostra "O público pede", mas quem escolhe é você.

**Verificação**
- `tools/test-franquia.cjs`: os 15 passos pedidos (produções abandonadas e arquivadas, lançamentos, numeração, temporada boa ≈ 75 contra ruim ≈ 54, comentários, demanda, retorno no All Stars com a trajetória preservada). Passou três vezes seguidas, 0 erros.
- Simulações clássica e All Stars, invariante e `npm run check`.
- No navegador: temporada completa, tela de fim, lançamento, estreia, as cinco abas da central, sugestões no All Stars, carta e painel de audiência, menu da TV, celular.
- Corrigido nos testes: `S.prod` já era usado pela reunião com a produção, e o campo novo virou `S.pid`.
- Limitação: entradas antigas do Hall continuam com o número que já tinham, mesmo as de temporadas que não terminaram. Nada foi apagado.

---

## 13.0.0 · Cada temporada é outra: regras, objetivos, histórias, semanas especiais e memória (2026-12-21)

Pedido do usuário: as temporadas ficavam iguais, só com personagens diferentes. As seis ideias propostas foram aprovadas, e o All Stars tem tratamento próprio.

**Regra da temporada** (`regras18.js`)
- Clássicas: Casas rivais, Ninguém sai. Ainda., O público salva uma, Madrinha da semana. As duas: Tem uma infiltrada, Tudo tem preço (e o público).
- Só no All Stars: Defesa do trono, As eliminadas decidem, Contas antigas.
- A regra mexe no resultado de verdade: `t18Nota` e `t18Pos` são chamadas por `run()` em `core.js`. Dá para sortear outra uma vez, antes de começar.
- A primeira temporada da história só sorteia entre as três regras mais simples, e a regra começa no episódio 2, depois do tutorial.

**Objetivo pessoal**: nove, com andamento no painel "Temporada" (tecla T) e título próprio no fim. Perder a coroa e cumprir o objetivo também é um bom fim.

**Histórias do elenco** (`tramas18.js`): onze, até três por temporada, em três encontros. A queen ganha um "!" e nada abre sozinho. Quem não aparece também muda o final.

**Semanas especiais** (`especiais18.js`): sem mini, roda da verdade, visita em casa, troca de malas, pelos olhos dela, faltou luz, a volta das que foram. Duas por temporada.

**Memória** (`dsb_mem18`): regra, histórias e semanas recentes não se repetem. Ex-participantes voltam como jurada, mentora ou rival e lembram das suas queens. O estilo de look de uma queen que volta já é conhecido, e repetir custa.

**Ajuste a pedido do usuário**: o broche não livra mais do bottom, vale +4 na nota de uma noite. A regra "A herança" saiu do jogo; um jogo salvo com ela passa para "O público salva uma". O botão "Resumir a mini" saiu: ele encerrava a mini sem a jogadora participar. Na divisão de funções das provas em equipe, Presença e Figurino apareciam como "undefined" (faltava o ícone em `musica7.js`).

**Verificação**
- `npm run check`; simulações com cada regra forçada e semanas especiais (`RG=` e `ESP=1` em `tools/sim.cjs`): 0 travas, 0 erros. Invariante e flowtests sem erro do jogo.
- No navegador: temporadas inteiras com as provas encurtadas (História; Livre com casas, fichas, público e corte; All Stars com trono e votos), cartas, painel, três tramas em cena, sete semanas especiais, três visitas, jogo salvo antigo e recarga.
- Corrigido durante os testes: a carta da semana abria antes do plantão de sabotagem e disputava a tecla E; a espera da semana anterior impedia a seguinte; regras prometiam proteção quando já não havia para onde trocar; ao sortear outra regra sobrava uma pista da infiltrada.
- `tools/sim.cjs` contava errado as saídas do All Stars e o 3º lugar dividido na final com quatro. Corrigido.

---

## 12.0.0 · Polimento: ritmo, painel dos jurados, aulas práticas, provas explicadas e barracos em cena (2026-12-21)

Pedido do usuário: o jogo evoluiu, mas passa rápido demais, tem texto demais e apresenta pouco. Nada de só esticar animação.

**Ritmo** (`ritmo17.js`)
- `seq` agora é conduzido pela jogadora: a fala ou o resultado importante só sai quando ela continua. Só animação anda sozinha.
- Avisos do canto ficam o tempo de ler o texto e esperam se o mouse estiver em cima. Balões duram conforme o tamanho da fala.

**Jurados e palco** (`juri17.js`, `palco17.js`)
- Nota das equipes em etapas: equipes, coletivo, avaliação, contribuição, destaque, ordem individual, vencedora.
- Um momento por queen, sem nada na frente dela, com frases curtas ligadas ao que ela fez. Lip sync das outras vira apresentação, com rodadas e reação.

**Aulas práticas** (`aula17.js`): confessionário, divisão de tarefas, look, costura e improviso. A jogadora faz, vê a consequência e pode tentar de outro jeito.

**Provas** (`provas17.js`)
- Apresentação própria para cada Maxi, com objetivo e critérios; o botão "Prova" (tecla I) reabre a ficha. Em equipe, você escolhe o papel e quem fica com a tarefa difícil.
- Costura: a faixa da bancada mostra a etapa, para que serve e o que falta.
- Improviso, sofá e cena: as respostas perderam ícone, cor e rótulo. A nota vem de coerência, atributos, personalidade, tempo e variedade.

**Look** (`moda17.js`): tema, risco e categoria mudam a nota, para todas. Repetir a categoria da última passarela custa 8 pontos. Arriscar nunca passa de 85% de chance.

**Barracos** (`drama17.js`): cena com motivo, plateia, intervenção opcional e seis finais com consequência. O aviso some quando a sala muda.

**Verificação**
- `npm run check`; simulações (3 temporadas sem cenas, 2 como espectadora, 2 com expulsões), sem travas nem erros; invariante do veredito; flowtests de eliminação, coroação e dupla permanência/saída.
- Episódio 1 inteiro no Modo História com Musical e Comedy. Com Design, Acting e Girl Group a queen saiu no episódio 1; Design e Girl Group seguiram até a coroação.
- Look, passarela 70, primeira passarela (seguro / equilibrado / ousado): no tema 77 / 80 / 83, fora do tema 52 / 55 / 28.
- Robô de QA: aprendeu a passar pelas aulas, pela foto, pelo ensaio e pelo quebra-cabeça. Três rodadas de 5 minutos, sem erros de JavaScript nem travas; nenhuma chegou à coroação nesse tempo.

---

## 11.0.0 · Tutorial até o fim do 1º episódio, Bastidores refeitos, eventos no lugar certo e desafios em equipe (2026-12-21)

Pedido do usuário: continuar o tutorial depois da primeira prova, reconstruir a sala da noite, acabar com eventos fora de lugar (uma briga que abria a caminho do palco devolvia a jogadora para a Werk Room) e criar equipes com formação, resultado coletivo e individual.

**Diretor do episódio** (`src/systems/diretor16.js`)
- Causa do bug: `rivApproach` agendava a provocação para 1,2 s depois; se a jogadora saísse nesse tempo, a janela abria no palco e a resposta chamava `werk()`. `aggress` tinha a mesma falha.
- `S.fase` guarda a etapa (sala, prova, palco, jurados, Bastidores). O que foi agendado confere o lugar antes de abrir. `werk()` e `mini()` são ignorados se a etapa já passou. `nxt()` não roda duas vezes no toque duplo.
- Na Werk Room nada mais abre sozinho: quem quer falar ganha "!" e espera. Barraco ali é no máximo um a cada três episódios. O que ficou sem resposta vira assunto nos Bastidores.
- O palco entra limpo antes do cartão da passarela, sem restos da tela de acessórios. Novidades do episódio seguinte abrem com a Werk Room atrás, não com os Bastidores.

**Equipes** (`src/systems/equipes16.js`)
- `EQ16F` classifica cada prova, com o motivo: individual (Design, Imitações, Comedy, Makeover, Família, Talentos, Veneno), em dupla (Acting, Cozinha), coletiva (Musical, Girl Group, Escola de Samba, Terror, Comercial), híbrida (Baile, Marca).
- Formação no palco: capitãs que se alternam, poder da vencedora anterior, sorteio ou escolha livre. Quem escolhe pesa amizade, aptidão e palpite conforme o temperamento. Convite de dupla pode ser recusado. A última escolhida reage e lembra.
- Com outra capitã, ela divide as funções e você pode pedir a troca uma vez. Capitã não é mais função. Novas funções: Figurino e Presença.
- Nota da equipe: execução, coesão, sincronia, liderança, criatividade e funções. Ela puxa a nota de cada uma, mas não decide sozinha. Liderança só pesa quando fez diferença.
- Painel com as equipes e "Quadro da semana" com equipe, individual, passarela, posição e motivo.

**Bastidores** (`src/render/sala16.js`, `src/systems/lounge16.js`)
- Sala nova: bar, janela com a cidade, sofás, poltronas, mesa, espelho, retratos de quem saiu e porta de saída. As queens sentam por afinidade.
- Ouvir é de graça; conversar gasta uma de quatro taças. Os assuntos vêm do que aconteceu na noite: última escolhida, capitania, erro na prova, quase eliminação, amiga que saiu.
- Uma cena por noite, sem repetir em seguida: barraco, cobrança, desabafo, aliança, fofoca, tensão, pazes, história boa ou brinde. No barraco as duas levantam, a luz fecha e você defende, concorda, apazigua, fica de fora ou aproveita.
- O que foi dito volta no episódio seguinte como ajuda, troco ou boato.

**Aulas** (`src/systems/aula16.js`): equipe, passarela (com ensaio da pose), julgamento (com pergunta), Bastidores e fim do episódio. Uma vez só, no Modo História; para rever, 🗺️ da Werk Room → "Rever as explicações".

**Verificação**
- `npm run check`; simulações completas; invariante do veredito; flowtests; robô de QA.
- 450 resultados de equipe simulados (150 por formato): a vencedora saiu da melhor equipe em 69% (Musical) e 73% (Baile); todas as situações pedidas apareceram.
- Episódio 1 no navegador com aulas ligadas: Design inteiro até o episódio 2; Musical, Acting e Baile do desfile até o episódio 2. Uma temporada inteira como espectadora até a coroação. Nenhuma volta de etapa dentro do episódio.

---

## 10.0.0 · Werk Room nova, visita guiada pela Tina e quebra-cabeça de peças que encaixam (2026-12-21)

Pedido do usuário: refazer a Werk Room, trocar o tutorial por uma visita conduzida por uma personagem, com prática em cada lugar, e fazer um quebra-cabeça de verdade. Meta: qualquer pessoa joga sem alguém explicando do lado.

**Werk Room refeita** (`src/render/werk15.js`; o desenho antigo saiu de `stage4.js` e `queenlife.js`)
- Planta nova de 30×17 blocos com áreas por função: camarim, elenco, palco, fama e figurino na parede; costura e ensaio no meio; lounge, foto e fliperama embaixo; tapete e estrela no centro levando à porta.
- Cada estação tem letreiro e uma luz no chão, na cor dela: é ali que se usa. Móveis têm profundidade (as queens passam por trás).
- No computador a sala inteira cabe na tela; no celular a câmera acompanha. Todas as funções antigas continuam. Nova: cantinho da foto, treino de graça.

**Visita aos bastidores** (`src/systems/tour15.js`, `assets/css/tour15.css`; o teste de entrada saiu de `guia12.js`)
- A Tina Claquete anda pela sala com a jogadora. 12 paradas: apresentação, andar (3 estrelas), achar o camarim, usar a penteadeira, figurino, costura (pôster rasgado), foto, ensaio (dublagem e atuação), passarela, colegas, quadro do elenco (semana, nota, talentos, uma pergunta) e porta do palco.
- A fala só avança quando a jogadora quer; a parada só termina quando a ação acontece. Pontinhos no chão, seta e luz mostram o caminho. A caixa sobe ou desce para não tapar o que está sendo mostrado.
- Estação errada recebe uma resposta gentil, a da vez tem preferência no E, e quem está parada na marca dá licença. Dá para pular uma parada ou a visita; refazer pelo mapa.
- Primeira vez no look, nos jurados e no lip sync: duas falas da Tina antes (só no Modo História).

**Quebra-cabeça** (`src/games/quebra15.js`, no lugar da mesa de roteiro `edicao13.js`)
- Peças com pinos e encaixes, arrastadas com mouse ou dedo (ou pelo teclado), com ímã, erro visível, dica (H) e a imagem se revelando. 12, 15 ou 24 peças conforme a dificuldade; na mini, 8, 12 ou 15; no tutorial, 6.
- Artes próprias: novela, terror, imitações, roast, veneno, comercial, marca, cozinha, stand-up e o pôster.
- Cada parte montada entra no número; a que falta vira improviso. "Cenário montado" vale 17% na comédia e 20% na atuação.

**Outras provas, revistas como iniciante**
- Fliperama: a ordem do jogo fica no gabinete durante a partida inteira; cartas, números e itens maiores.
- Improviso, sofá e cena: mais tempo para ler antes de perder pontos, e aviso do que fazer em cada momento.
- Cartões e demonstrações de humor e atuação mostram a peça encaixando.

**Corrigido**: Esc fechava o mapa ou o guarda-roupa e abria a pausa junto (`settings.js`).

**Verificação**
- Robô que joga a visita de um jogo novo, andando de verdade: 1280×720 por teclado, as 12 paradas seguidas até a mini challenge começar (129 s, sem erros). Também em 390×844 por toque e 1366×650 por teclado, em trechos. O robô pulou as cenas de promo e de entrada.
- Pausa, mapa, sala refeita no meio, estação errada, pular parada, pular visita e refazer: conferidos.
- Quebra-cabeça montado por robô em 5 provas (mouse, toque simulado e teclado).
- `npm run check`; flowtest elim e crown; sim (3 temporadas com cenas, 6 sem); invariante (6 temporadas); QA bot (3 × 60 s): sem erros.
- Não testado com pessoas.

---

## 9.2.0 · Instrução na hora da ação, teste de entrada e quebra-cabeça de verdade (2026-12-21)

Pedido do usuário: quem nunca jogou ainda se perde. Ensinar pela prática, simplificar o roteiro e dizer os controles durante a jogada.

**A causa encontrada**
- Desde a 3.7.2, `gamefx.js` (`GFX_HINT`) apaga durante a jogada todo texto de palco que começa com "aperte", "segure", "ande", "toque" ou "use". As provas tentavam explicar e o próprio jogo escondia. O mapa `GCTL` com os controles também nunca era desenhado.
- O filtro continua (evita texto solto pelo palco), mas as ordens agora têm um lugar próprio.

**Instruções durante a jogada** (`src/systems/ux14.js`, `assets/css/ux14.css`)
- Painel CONTROLES embaixo à esquerda, com as teclas desenhadas, em todas as provas de palco e nas telas de escolha.
- Aviso do momento: muda com a fase do jogo e fica verde quando é a hora ("E · APERTE E: POSE!").
- Ateliê e make: cada botão mostra a tecla, com legenda "tecla + ação".
- Transformação: setas e E passam a funcionar na escolha (antes, só clique).

**Teste de entrada** (`guia12.js`, no lugar da integração da 9.1)
- 5 passos: andar até o ✖, teste de câmera (escolher com ← → e E; apertar quando a moldura fica verde), falar com uma queen, ensaiar, ir à porta. Título + uma ação + destaque + "✔ FEITO!".
- Repetível em qualquer modo pelo mapa (tecla M): "Refazer o tutorial".

**Mesa de roteiro**
- De 5 para 4 espaços (3 na mini). Voz e objetivo da cena são dados pelo jogo e aparecem no alto.
- Cada peça mostra ícone, nome, frase, custo e estrelas. A junção entre duas peças acende na cor do encaixe. Orçamento: 7 na maxi, 5 na mini (+1 no improviso).

**Passarela no Fio**
- Na marca: 0,8 s de PREPARE com a seta, depois um anel fecha até um alvo. A nota vem da precisão, não do reflexo. A janela encolhe um pouco a cada marca. Seta ao lado da queen mostra para que lado corrigir.

**Canto**
- Fácil, Normal e Difícil: mudam a janela, a quantidade de notas e os obstáculos (sequências, saltos de tom, trecho acelerado). Peso na nota pequeno (×0,93 / ×1 / ×1,06).

**Ensaio de Luz**: janela do flash de 0,45 s para 0,6 s.

**Verificação**
- As 31 provas abertas no navegador, uma a uma, sem erro de JavaScript.
- Robô que joga seguindo os avisos da tela: memória 100, foto 99, luz 98, fio 96, paparazzi 87, make 82; canto 86 (Fácil), 87 (Normal), 83 (Difícil). Em fio, luz e make ele também lê a posição na tela, como uma pessoa faria com os olhos.
- `npm run check`; flowtest elim e crown completos.

---

## 9.1.0 · Menos texto: integração no cenário, pedidos com "!" e mesa de montagem de roteiro (2026-12-20)

Pedido do usuário: ainda havia texto demais e pop-ups demais, e o tutorial começava em cima da promo. O roteiro das provas de humor e atuação devia virar um quebra-cabeça de peças.

**Quando o tutorial começa**
- Nada didático aparece enquanto há cena (`CINE.on`): promo, "Como funciona" e entradas passam limpas. A integração só começa na Werk Room, depois delas.

**Integração refeita** (`guia12.js`)
- Saíram a pauta de missões, o recado da produção e os avisos de canto.
- No lugar: um balão de uma linha, com pontos de progresso e "Pular". São 6 passos que avançam com a própria ação: andar, chegar perto de um móvel (brilhos piscando), falar com uma queen (seta), treinar, olhar a barra, porta.
- Só no Modo História e só no 1º episódio. Livre não mostra nada.

**Menos pop-ups**
- Pedidos de ajuda e perguntas das queens não abrem mais sozinhos: aparece "❗ X quer falar com você" e um balão "!" sobre ela. Abre quando você vai falar com ela. Provocação de rival continua imediata (é um evento da competição).
- Cartão de prova completo só na primeira vez de cada prova (inclusive passarela e fliperama). Depois, compacto.

**Mesa de montagem** (`src/games/edicao13.js`, `assets/css/edicao13.css`)
- Comédia: Premissa, Voz, Desenvolvimento, Clímax e (na maxi) Desfecho.
- Improviso: Situação, Personagem, Imprevisto, Reação, Saída. O imprevisto escolhido é o que acontece no palco.
- Atuação: Personagem, Objetivo, Conflito, (maxi) Reviravolta, Conclusão.
- Cada peça tem custo, 3 qualidades e uma etiqueta de encaixe com as vizinhas (perfeito, possível, arriscado, não encaixa), sem mostrar número. Orçamento curto: 8 na maxi, 6 na mini (+1 no improviso).
- A montagem toda vira nota (Produção / Roteiro montado) e aparece na tela de resultado.
- Na primeira vez, 3 dicas curtas que avançam a cada peça, e o tempo espera. Peças raras ✨ entram do 3º episódio; a mini ganha uma opção a mais por espaço a partir do 3º.

**Ajustes vistos no teste**
- O "!" sobre a queen ficou maior (balão 15×17 com rabinho) porque, pequeno, parecia um emoji de humor.
- Mensagem de orçamento estourado diz que dá para tirar uma peça ou gravar assim mesmo.

**Verificação**
- `npm run check`; 6 simulações sem cenas e 3 com cenas sem travar, sem erro e com coroas vistas; invariante OK; flowtest elim e crown completos; robô de QA 150 s sem erro de JavaScript.
- Navegador: História com a abertura rodando 8 s sem nenhuma interrupção (16 amostras), os 6 passos avançando, pedido adiado abrindo ao falar com a queen, Livre sem balão.
- Mesa jogada no teclado em roast, improviso e atuação (1280×720, 1280×600 e 390×844), sem erro.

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
