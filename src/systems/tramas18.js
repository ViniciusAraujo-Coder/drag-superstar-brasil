// =====================================================================
// 13.0 · AS HISTÓRIAS DO ELENCO: três tramas por temporada, cada uma em três encontros
// =====================================================================
// Nada abre sozinho: a queen ganha um "!" na Werk Room e a cena começa quando você vai falar com ela.
// Quem não vai, também escolheu: a história anda sem você, e anda pior.
// T18TR[k] = {
//   f: "c" clássica · "a" All Stars · "ca" as duas
//   n: nome · b: 1 se precisa de uma segunda queen ("riv" rival, "ami" amiga, 1 qualquer uma)
//   c: três encontros { l: chamada do "!", f: [[quem, fala]], o: [[rótulo, detalhe, peso, efeito, [quem, resposta]]] }
//   fim: { bom, ruim } [frase final, efeito] }
// Quem fala: "a", "b" ou "eu". Texto: {a} {b} {eu}, e {p} para o passado dela no All Stars.
// Efeito: a / b (relação) · mo · fame · prep · en · fo (forma de a na próxima prova) · am / ri (a e b viram amigas / rivais)
// =====================================================================
const T18TR = {
  ex: {
    f: "ca", n: "Ex-melhores amigas", b: 1,
    c: [
      { l: "está fingindo que não viu alguém", f: [["a", "Você sabia que a {b} estava no elenco? Eu não sabia. Eu teria trazido outra cara."], ["a", "Dividimos apartamento. Seis anos. Aí ela foi fazer um show no meu lugar e esqueceu de me contar."]], o: [["Perguntar o lado dela", "ouvir antes de achar", 1, { a: 20 }, ["a", "O meu lado? Eu era o lado. Ela era o apartamento."]], ["“Seis anos é muita coisa.”", "cutucar a saudade", 1, { a: 30 }, ["a", "É. Eu ainda sei de cor o pedido dela na padaria. Que ódio."]], ["“Usa isso na competição.”", "raiva também dubla", -1, { a: 40, b: -30, fo: 4 }, ["a", "Gostei. Vou ensaiar olhando para a nuca dela."]]] },
      { l: "achou uma foto antiga", f: [["b", "Ela te contou do show, né? Contou que era ELA quem estava doente e que eu fui para não perderem o cachê?"], ["a", "Você não contou isso na época."], ["b", "Você bloqueou meu número na época."]], o: [["“Falem. Eu seguro as outras.”", "dar espaço para as duas", 2, { a: 30, b: 30, en: -5 }, ["b", "Cinco minutos. E sem jogar nada."]], ["“A {b} tem razão.”", "escolher um lado", 0, { a: -50, b: 60 }, ["a", "Ótimo. Agora são duas contra uma, como sempre."]], ["Sair de fininho", "isso é entre elas", -1, {}, ["a", "Isso, {eu}. Foge. Todo mundo foge."]]] },
      { l: "quer te mostrar uma coisa", f: [["a", "Eu escrevi uma carta para ela. Está horrível. Tem a palavra “outrossim”."], ["a", "Entrego ou rasgo?"]], o: [["“Entrega. Com o outrossim.”", "vergonha passa", 2, { a: 40 }, ["a", "Se ela rir, eu nego que sei escrever."]], ["“Fala olhando para ela.”", "sem papel", 1, { a: 30, mo: 3 }, ["a", "Olhando? Nos olhos? Os DOIS?"]], ["“Rasga e foca na coroa.”", "agora é competição", -2, { a: 10, fo: 4 }, ["a", "É. Amizade não dá prêmio."]]] },
    ],
    fim: { bom: ["{a} e {b} voltaram a dividir a mesa. E o pão de queijo.", { a: 60, b: 60, am: 1, mo: 5 }], ruim: ["{a} e {b} não se falam mais. Nem para pedir o secador.", { ri: 1 }] },
  },
  copia: {
    f: "c", n: "A novata que copia você",
    c: [
      { l: "está com um batom conhecido", f: [["a", "Oi, {eu}! Olha que coincidência, eu também amo esse tom. Desde ontem."], ["a", "E essa pose de mão na cintura? Sempre fiz. Pergunta para a minha mãe. Não pergunta."]], o: [["Achar graça", "ela só está perdida", 1, { a: 40 }, ["a", "Você não ficou brava? As outras disseram que você ia ficar brava."]], ["“Procura a SUA cara.”", "sincera, sem maldade", 1, { a: 5, mo: 2 }, ["a", "Eu procurei. Fica muito perto da sua."]], ["Expor na frente de todas", "rende, e dói", -2, { a: -80, fame: 4 }, ["a", "Nossa. Eu achei que estava te homenageando."]]] },
      { l: "estragou alguma coisa", f: [["a", "Tentei fazer a sua gola. A sua gola me venceu."], ["a", "Se eu for assim para a passarela, me chamam de guarda-chuva."]], o: [["Ensinar a sua técnica", "custa energia", 2, { a: 80, en: -10, fo: 6 }, ["a", "Espera. É só ISSO? Eu chorei três horas por causa de um viés?"]], ["“Tira a gola.”", "às vezes é menos", 1, { a: 30, fo: 3 }, ["a", "Sem gola… Gente. Eu tenho pescoço!"]], ["“Boa sorte, guarda-chuva.”", "cada uma com o seu", -2, { a: -60 }, ["a", "Anotado. Até a parte do guarda-chuva."]]] },
      { l: "fez um look sozinha", f: [["a", "Esse aqui não tem nada seu. Nem a pose. Eu quase não saí do quarto de tanto medo."], ["a", "Fala a verdade. Mas fala devagar."]], o: [["“Esse eu queria ter feito.”", "o maior elogio que existe", 2, { a: 90, mo: 4 }, ["a", "Repete. Só mais uma vez. Eu vou pôr no currículo."]], ["Dar uma nota honesta", "sete, com louvor", 1, { a: 30 }, ["a", "Sete! Eu nunca tirei sete em nada que fosse MEU."]], ["“Prefiro a cópia.”", "ela nunca vai esquecer", -2, { a: -120, fame: 3 }, ["a", "Você tinha medo de mim. Agora eu entendi."]]] },
    ],
    fim: { bom: ["{a} parou de copiar e virou alguém. Nos créditos, ela agradeceu a você.", { a: 80, fame: 5, fo: 5 }], ruim: ["{a} aprendeu tudo com você. Inclusive a não perdoar.", { a: -60, fo: 8 }] },
  },
  lesao: {
    f: "ca", n: "O tornozelo de {a}",
    c: [
      { l: "está mancando e disfarçando", f: [["a", "Isso? É coreografia. Chama “o passo da garça”."], ["a", "Tá. Eu virei o pé no ensaio. Se a produção souber, me tiram. Você não viu nada."]], o: [["Guardar o segredo", "por enquanto", 0, { a: 60 }, ["a", "Obrigada. A garça agradece."]], ["“Deixa eu ver isso.”", "gelo e faixa, custa energia", 2, { a: 70, en: -8 }, ["a", "Ai. Ai! Você tem mão de enfermeira e cara de vilã."]], ["“Conta para a Tina.”", "antes que piore", 1, { a: -20 }, ["a", "Contar? E fazer o quê, competir sentada?"]]] },
      { l: "não consegue calçar o salto", f: [["a", "Entrou ontem. Hoje o sapato encolheu. Os dois. Mais o esquerdo."], ["a", "Tem dança esta semana ou estou ouvindo coisas?"]], o: [["Adaptar a coreografia dela", "ninguém vai notar", 2, { a: 80, prep: -3, fo: 5 }, ["a", "Então eu giro com o braço e deixo o pé quieto. Você é um gênio do mal."]], ["Chamar a médica escondida", "e aguentar a bronca", 2, { a: -10, fame: 2 }, ["a", "Traidora! …Ela disse que mais um dia e eu quebrava. Traidora querida."]], ["“Aguenta, é só dor.”", "o show continua", -2, { a: 20, fo: -8 }, ["a", "É. Só dor. Só. Dor."]]] },
      { l: "tomou uma decisão", f: [["a", "Eu vou contar em rede nacional. Com o pé para cima, para dar drama."], ["a", "Ou eu fico quieta e termino do jeito que der. O que você faria?"]], o: [["“Conta. Isso é coragem.”", "o público entende", 2, { a: 50 }, ["a", "Então segura a minha mão. E a minha peruca."]], ["“Decide pelo seu corpo.”", "coroa não anda por você", 1, { a: 40, mo: 3 }, ["a", "Meu corpo votou por um sofá. Vou negociar com ele."]], ["“Quieta. Falta pouco.”", "arriscar tudo", -2, { a: 10, fo: -5 }, ["a", "Falta pouco. Falta pouco. Falta pouco."]]] },
    ],
    fim: { bom: ["{a} contou a verdade, dançou só com os braços e foi aplaudida de pé. Ela estava sentada.", { a: 70, fame: 3, fo: 6 }], ruim: ["{a} escondeu a lesão o quanto pôde. O “passo da garça” virou piada, e ela riu por educação.", { fo: -8 }] },
  },
  peruca: {
    f: "c", n: "A peruca da avó", b: 1,
    c: [
      { l: "perdeu uma peruca que não é só peruca", f: [["a", "Sumiu. A loira de cacho. Era da minha avó. Ela ganhou um concurso de rádio com aquela peruca."], ["a", "De RÁDIO, {eu}. Ela foi de peruca para o rádio. Eu preciso achar."]], o: [["Revirar a sala com ela", "custa energia", 2, { a: 60, en: -8 }, ["a", "Achei três cílios, um boleto e uma lagartixa. Mas obrigada."]], ["“Quem usa loira aqui?”", "começar pelo óbvio", 1, { a: 25, b: -10 }, ["a", "A {b}. A {b} estava loira ontem. E ontem ela NÃO era loira."]], ["“Compra outra.”", "é cabelo", -2, { a: -70 }, ["a", "Compra outra avó também?"]]] },
      { l: "seguiu uma pista", f: [["a", "Tinha um fio loiro no estojo da {b}. Um. Fio."], ["b", "Eu tenho um GATO loiro!"], ["a", "Seu gato usa laquê?"]], o: [["Pedir para abrir o estojo", "com jeito", 1, { b: -20, a: 20 }, ["b", "Abro. Mas quando não tiver nada, eu quero desculpa por escrito."]], ["“E a lavanderia da produção?”", "pensar antes de acusar", 2, { a: 20, b: 40 }, ["b", "Obrigada! Alguém aqui usa o cérebro e não só a franja!"]], ["Acusar a {b}", "bem alto", -2, { b: -90, fame: 3 }, ["b", "Você vai engolir essa peruca quando ela aparecer."]]] },
      { l: "tem notícia da peruca", f: [["a", "Achei. Estava no manequim da entrada. O MANEQUIM, {eu}. Há dias."], ["a", "E eu chamei a {b} de ladra na frente de todo mundo."]], o: [["Ir com ela pedir desculpa", "as duas, juntas", 2, { a: 50, b: 50 }, ["b", "Aceito. Mas a peruca passa um dia comigo. É justo."]], ["“Pede desculpa com um café.”", "café resolve", 1, { a: 30 }, ["a", "Dois cafés. Eu chamei o gato dela de cúmplice."]], ["“Deixa quieto.”", "ninguém precisa saber", -2, { a: 10 }, ["a", "Ela perguntou se eu tinha achado. Eu disse que não. Eu sou horrível."]]] },
    ],
    fim: { bom: ["A peruca da avó desfilou na passarela. Na cabeça de {b}, com {a} chorando na coxia.", { a: 60, b: 50, am: 1, mo: 4 }], ruim: ["{a} recuperou a peruca. {b} não recuperou o respeito por ela.", { ri: 1 }] },
  },
  carta: {
    f: "ca", n: "Uma ligação de casa",
    c: [
      { l: "está segurando o telefone desligado", f: [["a", "Meu pai ligou. Dez anos sem ligar. Ele viu a chamada do programa no bar."], ["a", "Não atendi. Fiquei olhando o telefone tocar feito quem olha panela."]], o: [["Só ficar do lado", "não precisa dizer nada", 2, { a: 70 }, ["a", "Você é a primeira pessoa que não me manda atender. Obrigada."]], ["“Liga de volta.”", "dez anos é muito", 1, { a: 20 }, ["a", "E falo o quê? “Oi, pai, a de verde sou eu”?"]], ["Mudar de assunto", "competição não é terapia", -1, { a: -20 }, ["a", "Claro. O ensaio. Vamos falar do ensaio."]]] },
      { l: "ouviu um recado", f: [["a", "Ele deixou mensagem. Quarenta segundos. Trinta e oito são de tosse."], ["a", "No fim ele diz: “Seu cabelo estava bonito.” Era PERUCA. Mas estava bonito mesmo."]], o: [["“Ele está tentando.”", "do jeito dele", 2, { a: 50, mo: 3 }, ["a", "É. Ele também demorou três anos para elogiar o portão."]], ["“Você não deve nada a ele.”", "verdade também", 1, { a: 50 }, ["a", "Não devo. Mas eu queria que ele visse a final."]], ["Contar para a sala", "daria uma cena linda", -2, { a: -110, fame: 5 }, ["a", "Isso era MEU, {eu}. Meu."]]] },
      { l: "tem um lugar sobrando na plateia", f: [["a", "Dá para trazer uma pessoa no dia da gravação. Eu escrevi o nome dele e apaguei quatro vezes."]], o: [["Escrever o nome por ela", "à caneta", 2, { a: 80 }, ["a", "À CANETA? Agora não tem volta. Ai, meu Deus. Não tem volta."]], ["“E se for alguém que sempre veio?”", "família também se escolhe", 2, { a: 60 }, ["a", "A Dona Neide. Vinte anos passando a minha roupa sem perguntar nada."]], ["“Deixa vazio.”", "e foca", -2, { a: 0, fo: 3 }, ["a", "Vazio é sincero, pelo menos."]]] },
    ],
    fim: { bom: ["Tinha alguém na primeira fila gritando o nome de {a}. Errado, mas gritando.", { a: 70, mo: 8, fo: 6 }], ruim: ["A cadeira de {a} ficou vazia na plateia. Ela desfilou olhando para o outro lado.", { fo: -4 }] },
  },
  cupido: {
    f: "ca", n: "{a} gosta de {b}", b: "ami",
    c: [
      { l: "quer um favor constrangedor", f: [["a", "Se eu te contar uma coisa, você jura que não ri?"], ["a", "A {b} me emprestou um grampo. Eu dormi com o grampo. Eu DORMI com o GRAMPO."]], o: [["Rir. Com carinho", "impossível não", 1, { a: 40 }, ["a", "Você jurou! Bom, você não jurou. Eu devia ter esperado."]], ["“Deixa que eu descubro.”", "virar cupido", 2, { a: 50 }, ["a", "Discreta! Você sabe ser discreta? Não responde."]], ["“Ela está te usando.”", "desconfiar", -2, { a: -30, b: -20 }, ["a", "Era um grampo, {eu}. Quem usa alguém com um grampo?"]]] },
      { l: "está andando em círculos", f: [["a", "E aí? Ela falou de mim? Falou bem? Falou “mal, mas com interesse”?"], ["eu", "Eu perguntei para ela o que ela achava de você."], ["a", "VOCÊ PERGUNTOU?"]], o: [["Contar que ela sorriu", "é verdade", 2, { a: 60, b: 20 }, ["a", "Sorriu com dente? Com dente é sério."]], ["Aumentar um pouquinho", "“ela não para de falar de você”", 0, { a: 70 }, ["a", "NÃO PARA? Gente. Eu vou desmaiar no camarim."]], ["“Ela não quis comentar.”", "cortar o assunto", -2, { a: -20, fo: -4 }, ["a", "Ah. Tá. Normal. Eu nem gosto tanto de grampo."]]] },
      { l: "vai falar hoje ou nunca", f: [["a", "É agora. Eu ensaiei no espelho. O espelho ficou sem graça."], ["b", "{a}? Você estava me procurando? Você derrubou três cadeiras."]], o: [["Empurrar as duas para o sofá", "e sumir", 2, { a: 80, b: 60 }, ["b", "O grampo. Você ainda está com o meu GRAMPO?"]], ["Puxar palmas", "ajuda ou atrapalha", 0, { a: 20, b: 10, fame: 3 }, ["a", "Agora TODO MUNDO está olhando. Obrigada, {eu}. Obrigada."]], ["Interromper com fofoca", "a hora não é boa", -2, { a: -60 }, ["a", "Eu ia falar. Eu estava com a boca ABERTA."]]] },
    ],
    fim: { bom: ["{a} e {b} agora só andam de mãos dadas. O grampo está emoldurado.", { a: 60, b: 60, am: 1, mo: 4 }], ruim: ["{a} nunca falou. {b} só ficou sabendo pela reprise.", { fo: -3 }] },
  },
  aposta: {
    f: "ca", n: "A aposta", b: 1,
    c: [
      { l: "está rindo de um papel", f: [["a", "Você não devia ver isto. Mas já que viu: é um bolão."], ["a", "A {b} apostou que você sai antes dela. Eu apostei em você. Contra você. Depende do ângulo."]], o: [["Entrar no bolão", "apostar em si mesma", 1, { a: 40, mo: 4 }, ["a", "Em você mesma? Que brega. Adorei. Paga cinco."]], ["Cobrar a {b}", "cara a cara", 0, { b: -50, fame: 3 }, ["b", "É só estatística, meu bem. Nada pessoal. Um pouco pessoal."]], ["Acabar com o bolão", "contar para a Tina", -2, { a: -60, b: -40 }, ["a", "Tinha coxinha no prêmio, {eu}. COXINHA."]]] },
      { l: "atualizou o placar", f: [["b", "Preciso confessar: mudei a minha aposta. Agora eu acho que você passa de mim."], ["a", "Ela pagou multa para mudar. Multa! Isso é praticamente um elogio."]], o: [["Agradecer à {b}", "sem ironia", 2, { b: 70 }, ["b", "Não se acostuma. Eu tenho uma reputação de azeda."]], ["“Agora aposta em você.”", "devolver a gentileza", 2, { b: 90, fo: 0 }, ["b", "Em mim? Ninguém apostou em mim. Nem eu."]], ["“Eu sempre soube.”", "e sair desfilando", -1, { b: -20, fame: 4 }, ["b", "Pronto. Já me arrependi da multa."]]] },
      { l: "está com o prêmio na mão", f: [["a", "O bolão fechou. Quem leva é quem acertou a ordem das saídas até aqui. E ninguém acertou NADA."], ["a", "Sobrou uma coxinha simbólica. Fria. De quem é?"]], o: [["Dividir em três", "ninguém ganhou, todo mundo come", 2, { a: 50, b: 50, mo: 5 }, ["b", "Eu fiquei com o catupiry. Vitória moral."]], ["Decidir numa dublagem", "pela honra e pelo frango", 1, { a: 30, b: 30, prep: 4 }, ["a", "Eu dublei com a coxinha na mão. Auge da minha carreira."]], ["Comer inteira", "olhando nos olhos delas", -2, { a: -40, b: -50, en: 10 }, ["b", "Ela comeu o papel também. Eu vi."]]] },
    ],
    fim: { bom: ["O bolão virou grupo de amigas. A próxima aposta é onde vão jantar.", { a: 50, b: 50, am: 1 }], ruim: ["O bolão acabou, e sobrou a lista de quem apostou contra quem.", { a: -20, b: -30 }] },
  },
  boato: {
    f: "c", n: "Alguém fala demais", b: 1,
    c: [
      { l: "leu alguma coisa no celular da produção", f: [["a", "Vazou. Um site publicou que eu choro no banheiro toda noite. TODA noite. São no máximo quatro."], ["a", "Só três pessoas sabiam disso. Você é uma."]], o: [["“Não fui eu. Vamos descobrir.”", "e ajudar de verdade", 2, { a: 40 }, ["a", "Tá. Mas se for você, eu choro na SUA cama."]], ["Apontar a {b}", "ela estava lá", -1, { a: 20, b: -40 }, ["a", "A {b}? Ela me trouxe papel higiênico. Com relevo."]], ["“Fama é fama.”", "aproveita", 0, { a: -10, fame: 2 }, ["a", "Chorona do banheiro. Que marca. Que legado."]]] },
      { l: "armou uma cilada", f: [["a", "Contei uma mentira diferente para cada uma. Para a {b}, eu disse que tenho um tigre."], ["a", "Adivinha o que saiu hoje no site."]], o: [["Conversar antes com a {b}", "pode ter motivo", 2, { a: 10, b: 50 }, ["b", "Eu contei para a minha prima! UMA prima! …Que tem um site. Ai, não."]], ["Desmascarar na hora do almoço", "com plateia", -1, { a: 50, b: -80, fame: 4 }, ["b", "Eu fui burra, não fui má. Existe diferença!"]], ["Plantar outra mentira", "agora é guerra", -2, { a: 60, b: -30 }, ["a", "Amanhã sai que EU sou o tigre."]]] },
      { l: "está cara a cara com a {b}", f: [["b", "Eu mandei apagar tudo. Minha prima está de castigo. Ela tem quarenta e dois anos."], ["a", "E o tigre?"], ["b", "O tigre ela quis manter. Deu muito clique."]], o: [["“Aceita, {a}. O tigre é ótimo.”", "rir junto", 2, { a: 40, b: 60, mo: 4 }, ["a", "O tigre fica. O nome dele é Banheiro."]], ["Pedir uma nota oficial", "tudo resolvido por escrito", 1, { a: 30, b: 10 }, ["b", "Assino. “Ela chora no MÁXIMO quatro vezes.”"]], ["“Uma vez linguaruda…”", "não esquecer", -2, { b: -90 }, ["b", "Eu pedi desculpa. Você só quis plateia."]]] },
    ],
    fim: { bom: ["A prima fechou o site. O tigre Banheiro virou mascote do elenco.", { a: 50, b: 50, am: 1, fame: 3 }], ruim: ["Ninguém mais contou segredo nenhum naquela sala. Fez falta.", { mo: -4, ri: 1 }] },
  },
  // ---------- só no All Stars ----------
  coroa: {
    f: "a", n: "Uma coroa atravessada", b: "riv",
    c: [
      { l: "está polindo uma mágoa", f: [["a", "Da última vez eu saí como {p}. Me perguntam disso na fila do pão."], ["a", "A {b} entra e batem palma. Eu entro e perguntam se eu lembro do meu tombo."]], o: [["“Então muda a pergunta.”", "olhar para a frente", 2, { a: 50, fo: 4 }, ["a", "Mudar a pergunta. Está bem. A próxima é: “Como você conseguiu?”"]], ["“O tombo foi bom.”", "brincar com a ferida", 1, { a: 20 }, ["a", "Foi. Eu caí com MUITA linha."]], ["“A {b} não merecia.”", "pôr lenha", -2, { a: 60, b: -40, ri: 1 }, ["a", "Até que enfim alguém disse. Repete perto do microfone."]]] },
      { l: "foi provocada", f: [["b", "Ela acha que eu durmo em cima do que ganhei. Eu durmo em cima de um boleto, igual a todas."], ["a", "Você nunca me ligou depois do programa."], ["b", "Eu achei que você me odiava."], ["a", "Eu odiava. Mas dava para ligar."]], o: [["“Liga agora.”", "as duas estão com o telefone", 2, { a: 40, b: 40 }, ["b", "Está chamando. …Atende, criatura, eu estou na sua FRENTE."]], ["Ficar com a {a}", "ela esperou anos", 0, { a: 60, b: -40 }, ["b", "Tudo bem. Vitória é um lugar muito vazio, sabia?"]], ["Ficar com a {b}", "ninguém tem culpa de vencer", 0, { b: 60, a: -50 }, ["a", "Lógico. Todo mundo quer foto com quem ganhou."]]] },
      { l: "quer encerrar o assunto", f: [["a", "Se eu vencer desta vez, o que eu faço com essa raiva? Eu já dei nome para ela."]], o: [["“Aposenta. Com festa.”", "ela já trabalhou demais", 2, { a: 70, mo: 4 }, ["a", "Vai ter bolo. Vai ter discurso. A raiva vai chorar."]], ["“Usa até a final.”", "e larga na porta", 1, { a: 40, fo: 5 }, ["a", "Último turno dela. Depois, férias."]], ["“Sem ela, sobra o quê?”", "cruel, e talvez certo", -2, { a: -70, fo: -5 }, ["a", "…Eu vou para o meu espelho."]]] },
    ],
    fim: { bom: ["{a} e {b} dividiram uma foto nova. Desta vez, ninguém cortou ninguém.", { a: 60, b: 60, am: 1 }], ruim: ["{a} vai ter que responder à mesma pergunta por mais alguns anos.", { ri: 1, fo: 3 }] },
  },
  vila: {
    f: "a", n: "A vilã quer sair de férias",
    c: [
      { l: "está sendo gentil. É estranho", f: [["a", "Bom dia, {eu}. Trouxe água. Não tem nada na água. Por que você está cheirando a água?"], ["a", "Da outra vez me editaram com trovão. TROVÃO. Eu estava pedindo sal."]], o: [["Beber a água", "dar uma chance", 2, { a: 70 }, ["a", "Ela bebeu. Alguém filma isto. Alguém filma ISTO."]], ["“Você pediu o sal gritando.”", "lembrar os fatos", 1, { a: 10 }, ["a", "O sal estava LONGE."]], ["Devolver o copo", "cautela é cautela", -2, { a: -50 }, ["a", "Trovão, então. Eu ouvi o trovão."]]] },
      { l: "está quase voltando ao que era", f: [["a", "Me provocaram três vezes hoje. Eu contei até dez. Eu contei até DUZENTOS."], ["a", "Tem uma frase pronta aqui, {eu}. É a melhor da minha vida. Ela destrói uma carreira."]], o: [["“Conta só para mim.”", "gastar a frase aqui", 2, { a: 60, mo: 4 }, ["a", "…E era isso. Nossa. Que alívio. Que DESPERDÍCIO."]], ["“Escreve e guarda.”", "para o livro", 1, { a: 40 }, ["a", "Capítulo sete: “Coisas que eu NÃO disse”. Vai vender."]], ["“Solta. O público quer.”", "voltar ao trovão", -2, { a: 40, fame: 5 }, ["a", "Era só disso que eu precisava. Segura o meu brinco."]]] },
      { l: "tem uma dúvida séria", f: [["a", "Se eu for boazinha até o fim, ninguém vai lembrar de mim. Boazinha não vira figurinha."]], o: [["“Eu vou lembrar.”", "simples", 2, { a: 90 }, ["a", "Uma pessoa. Dá para começar com uma pessoa."]], ["“Seja engraçada, não cruel.”", "existe esse meio", 2, { a: 50, fo: 4 }, ["a", "Engraçada SEM vítima? Que conceito. Deixa eu testar em você."]], ["“Vilã é o seu papel.”", "ninguém paga por mingau", -2, { a: 0, fo: 5 }, ["a", "É. Alguém tem que trazer o trovão."]]] },
    ],
    fim: { bom: ["Pela primeira vez, {a} foi ao ar sem trovão. Editaram com passarinho.", { a: 60, fame: 3 }], ruim: ["{a} voltou a ser a vilã. Era o que todas esperavam, menos ela.", { fo: 6, a: -20 }] },
  },
  ultima: {
    f: "a", n: "A despedida de {a}",
    c: [
      { l: "está arrumando a mala cedo demais", f: [["a", "Não conta para ninguém: depois desta, eu paro. Vou abrir uma papelaria."], ["a", "Papel não envelhece. Papel não te compara com a menina de vinte e dois."]], o: [["“Então que seja a melhor.”", "despedida à altura", 2, { a: 60, fo: 5 }, ["a", "A melhor. Sim. Com clipes dourados."]], ["“Você ainda tem muito palco.”", "não aceitar tão fácil", 1, { a: 40 }, ["a", "Meu joelho discorda. Ele discorda ALTO."]], ["“Papelaria dá dinheiro?”", "ser prática", 0, { a: 15 }, ["a", "Não. Mas ninguém dubla às três da manhã por um grampeador."]]] },
      { l: "achou um figurino da estreia dela", f: [["a", "Vinte anos. Ainda fecha. Quase. Se eu não respirar."], ["a", "Uma menina na porta me disse que começou por minha causa. Eu saí correndo para ela não me ver chorar."]], o: [["Ir atrás da menina", "e trazer pela mão", 2, { a: 90, en: -6 }, ["a", "Ela sabe as MINHAS coreografias. Todas. Até a que eu erro."]], ["Ajustar o figurino juntas", "duas agulhas, uma noite", 2, { a: 70, prep: -2, fo: 5 }, ["a", "Agora eu respiro E fecho. Milagre."]], ["“Vende. Vale uma nota.”", "abre a papelaria", -2, { a: -50 }, ["a", "Certas coisas não têm etiqueta, {eu}."]]] },
      { l: "vai decidir hoje", f: [["a", "Me ligaram da papelaria. O ponto é meu, se eu quiser. Tem que ser até a final."]], o: [["“Papelaria de dia, palco à noite.”", "por que escolher?", 2, { a: 80, mo: 5 }, ["a", "Caneta de dia, cílio à noite. Por que ninguém me falou que podia?"]], ["“Vai em paz.”", "despedida também é bonita", 1, { a: 60 }, ["a", "Em paz. Olha só. Eu achei que ia ser aos gritos."]], ["“Você está fugindo.”", "dizer a verdade", -1, { a: -40, fo: 5 }, ["a", "Talvez. Mas com desconto em caderno."]]] },
    ],
    fim: { bom: ["{a} não parou. Mas a papelaria abriu, e tem fila para tirar foto.", { a: 70, mo: 5, fo: 5 }], ruim: ["{a} apagou a luz do camarim pela última vez. Deixou o figurino no cabide.", { mo: -3 }] },
  },
};

// ---------- a escolha do trio da temporada ----------
const t18Txt = (s, t) =>
  String(s)
    .replace(/\{a\}/g, nm1(t.a))
    .replace(/\{b\}/g, t.b != null ? nm1(t.b) : "")
    .replace(/\{eu\}/g, nm1(S.me))
    .replace(/\{p\}/g, t.p || "quase");
const t18TrNome = (t) => t18Txt(T18TR[t.k].n, t);
function t18Tramas(M, prim) {
  const T = S.t18,
    us = M.s.flatMap((x) => x.tr || []),
    as = !!S.as,
    L = Object.keys(T18TR).filter((k) => T18TR[k].f.includes(as ? "a" : "c")),
    livre = new Set(S.qs.filter((x) => x !== S.me));
  let G = {};
  try {
    G = hofQ();
  } catch (e) {}
  const pos = (i) => {
      const g = G[Q[i].uid],
        x = g && g.last;
      return !x ? null : g.crowns ? 1 : +x.pos || null;
    },
    // quem já dividiu uma trama antes não repete a mesma
    viveu = (k, i) => M.s.some((s) => (s.tr || []).includes(k) && (s.fs || []).some((f) => f[0] === Q[i].uid));
  let ks = t18Livre(L, us, as ? 5 : 6)
    .sort(() => Math.random() - 0.5)
    .slice(0, prim ? 2 : 3);
  // o All Stars sempre traz pelo menos uma história que só existe para quem volta
  if (as && !ks.some((k) => T18TR[k].f == "a")) ks[0] = P(t18Livre(L.filter((k) => T18TR[k].f == "a"), us, 2));
  if (ks.length < (prim ? 2 : 3)) ks = [...new Set(ks.concat(L.sort(() => Math.random() - 0.5)))].slice(0, prim ? 2 : 3);
  ks.forEach((k, n) => {
    const d = T18TR[k],
      C = [...livre].filter((i) => !viveu(k, i)),
      base = C.length ? C : [...livre];
    if (!base.length) return;
    // um pouco mais de chance para quem tem fôlego de chegar longe: história boa precisa de tempo
    const forca = (i) => Object.values(Q[i].s).reduce((a, b) => a + b, 0) / 6 + R(-14, 14);
    let a = base.slice().sort((x, y) => forca(y) - forca(x))[0];
    if (k == "coroa") {
      const nc = base.filter((i) => pos(i) != 1);
      if (nc.length) a = nc.sort((x, y) => (pos(y) || 5) - (pos(x) || 5))[0];
    }
    livre.delete(a);
    let b = null;
    if (d.b) {
      const o = [...livre];
      if (!o.length) return;
      const camp = k == "coroa" ? o.filter((i) => pos(i) == 1) : [];
      b = camp.length ? P(camp) : o.sort((x, y) => (d.b == "riv" ? t18Af(a, x) - t18Af(a, y) : d.b == "ami" ? t18Af(a, y) - t18Af(a, x) : forca(y) - forca(x)))[0];
      livre.delete(b);
    }
    const e0 = n + (prim ? 1 : 0),
      p = pos(a);
    T.tr.push({ k, a, b, st: 0, v: 0, ep: [e0, e0 + 2, e0 + 4].map((e) => Math.min(6, e)), p: p == 1 ? "campeã, e mesmo assim sozinha" : p ? p + "ª colocada" : null });
  });
}
const t18TrDe = (i) => (S.t18.tr || []).find((t) => !t.fim && t.a === i && t.st < 3 && t.ep[t.st] <= S.ep && t.ja !== S.ep);

// ---------- efeitos e finais ----------
function t18Ef(t, e) {
  const ch = [];
  ["a", "b"].forEach((x) => {
    if (!e[x] || t[x] == null) return;
    t18Rel(t[x], e[x]);
    ch.push([e[x] > 0 ? "bom" : "ruim", `${e[x] > 0 ? "💗" : "💔"} ${nm1(t[x])} ${e[x] > 0 ? "▲" : "▼"}`]);
  });
  [["mo", "💜 Moral"], ["fame", "⭐ Fama"], ["prep", "🎭 Ensaio"], ["en", "⚡ Energia"]].forEach(([k, n]) => e[k] && (t18Add(k, e[k]), ch.push([e[k] > 0 ? "bom" : "ruim", `${n} ${e[k] > 0 ? "+" : ""}${e[k]}`])));
  if (e.fo) (S.form = S.form || {}), (S.form[t.a] = syCl((S.form[t.a] || 0) + e.fo, -12, 12));
  if (t.b != null && (e.am || e.ri)) {
    const tira = (L) => (L || []).filter((p) => !(p.includes(t.a) && p.includes(t.b)));
    S.pa = tira(S.pa);
    S.pr = tira(S.pr);
    (e.am ? S.pa : S.pr).push([t.a, t.b]);
  }
  return ch;
}
function t18Fecha(t) {
  const [tx, ef] = T18TR[t.k].fim[t.v >= 2 ? "bom" : "ruim"];
  t.fim = t18Txt(tx, t);
  t.bom = t.v >= 2 ? 1 : 0;
  const ch = t18Ef(t, ef);
  syChr("arc", { a: t.a, b: t.b, t: t.fim });
  return ch;
}
// quem foi embora leva a história; quem foi ignorada anda sozinha
function t18TrVira(foi) {
  (S.t18.tr || []).forEach((t) => {
    if (t.fim) return;
    const x = !syIn(t.a) ? t.a : t.b != null && !syIn(t.b) ? t.b : null;
    if (x != null) {
      t.fim = t.st ? `${t18TrNome(t)}: ${nm1(x)} foi embora antes do último capítulo.` : null;
      t.st = 9;
      if (!t.fim) t.fim = "";
      return;
    }
    if (t.st < 3 && t.ep[t.st] < S.ep && t.ja !== t.ep[t.st]) {
      // sem navegador ou assistindo: uma escolha qualquer; jogando: ninguém apareceu
      const o = S.spec || !T18.dom ? P(T18TR[t.k].c[t.st].o) : null;
      t.v += o ? o[2] : -0.5;
      t.st++;
      if (t.st >= 3) {
        t18Fecha(t);
        t18Nov("📺", t.fim);
      } else if (!o) lg(-1, `📺 ${nm1(t.a)} queria falar com você. Ficou para lá.`);
    }
  });
  S.t18.tr = S.t18.tr.filter((t) => t.fim !== "");
  if (S.fn)
    S.t18.tr.forEach((t) => {
      if (!t.fim && t.st) t18Fecha(t);
    });
}

// ---------- a cena ----------
async function t18Cena(t) {
  const W = WD,
    ea = c17E(t.a);
  if (C17.on || T15.ov || !d16Sala() || !ea || !W.me) return;
  const d = T18TR[t.k].c[t.st],
    duas = t.b != null && d.f.some((x) => x[0] == "b"),
    eb = duas ? c17E(t.b) : null;
  t.ja = S.ep;
  const para = (e) => {
    qlStop(W, e, 0);
    e.wander = 0;
    e.sit = e.goSeat = 0;
    e.path = [];
  };
  [ea, eb].forEach((e) => e && para(e));
  W.ctrl = false;
  W.near = null;
  W.me.path = [];
  if (eb) {
    const lado = W.me.x < ea.x ? 30 : -30,
      p = nearFree(W, ...tOf(W, ea.x + lado, ea.y), eb);
    eb.spd = 110;
    if (p) qlPath(W, eb, [p[0] * TS + 8, p[1] * TS + 11]);
  }
  QL.ev = { k: "d17", ids: [t.a].concat(eb ? [t.b] : []), st: 1, t: 0, obs: [] };
  Object.keys(BUB).forEach((k) => delete BUB[k]);
  const id = { a: t.a, b: t.b, eu: S.me },
    G0 = ["olha", "bracos", "aponta", "olha"],
    beats = d.f.map(([q, tx], n) => ({ i: id[q], t: t18Txt(tx, t), g: { [id[q]]: G0[(n + t.st) % 4] }, cam: ["medium", id[q]], ms: 0.7 }));
  beats.push({
    n: "O que você faz?",
    cam: ["medium"],
    g: { [t.a]: "olha" },
    op: d.o.map(([r, s, v, ef, [q, resp]]) => [
      t18Txt(r, t),
      s,
      () => {
        t.v += v;
        const ch = t18Ef(t, ef);
        t.st++;
        const out = [{ i: id[q], t: t18Txt(resp, t), ch, g: { [id[q]]: v > 0 ? "ri" : v < 0 ? "bracos" : "olha" }, em: { [id[q]]: v > 0 ? "💗" : v < 0 ? "💢" : "🤨" }, cam: ["close", id[q]] }];
        if (t.st >= 3) {
          const c2 = t18Fecha(t);
          out.push({ n: t.fim, ch: c2, g: t.b != null && eb ? { [t.a]: t.bom ? "abraca" : "costas", [t.b]: t.bom ? "abraca" : "costas" } : { [t.a]: t.bom ? "ri" : "costas" }, em: { [t.a]: t.bom ? "💗" : "💧" }, cam: ["medium"], sf: t.bom ? "win" : "sash", ms: 1 });
        }
        return out;
      },
    ]),
  });
  await c17Cena({ ttl: `📺 ${t18TrNome(t).toUpperCase()}`, par: [t.a, eb ? t.b : S.me], c: [ea.x, ea.y - 14], beats });
  if (WD !== W) return;
  u16CamOff();
  W.ctrl = true;
  [S.me, t.a, t.b].forEach((i) => {
    const e = i != null && c17E(i);
    if (e) (e.pose = e.jy = e.sfr = 0), c17Emo(i, "");
  });
  qlEvEnd(W);
  hudR();
  save();
}
{
  const cv0 = d16Convite;
  d16Convite = window.d16Convite = function (i) {
    const r = cv0.apply(this, arguments);
    if (r || !t18T() || !t18Eu() || !T18.dom || S.t18.cg !== S.ep) return r;
    const t = t18TrDe(i);
    return t ? { ic: "📺", lb: t18Txt(T18TR[t.k].c[t.st].l, t), go: () => t18Cena(t) } : r;
  };
}
