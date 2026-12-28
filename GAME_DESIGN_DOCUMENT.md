# Game Design Document · Drag Superstar Brasil

> Versão 3.1. Descreve as regras **como estão implementadas**. Quando um número aparece aqui,
> ele vem do código (o arquivo está indicado). Se mudar a regra, atualize este documento.

---

## 1. Visão

**Gênero:** simulação de competição drag com minijogos de habilidade, gestão de relações e narrativa emergente.
**Plataforma:** navegador desktop (teclado/mouse); funciona também com toque.
**Sessão:** uma temporada completa leva cerca de 40 a 70 minutos (estimativa).

**Fantasia do jogador:** "Eu sou uma queen tentando virar a próxima Drag Superstar do Brasil — e cada escolha, dentro e fora do palco, conta."

**Pilares de design**
1. **Habilidade decide, mas não sozinha.** Os minijogos pesam na nota, mas preparação, relações e estratégia também. Uma queen talentosa e mal preparada pode cair.
2. **Toda decisão tem consequência visível.** Amizades mudam notas, confessionários mudam relações, sabotagens podem ser descobertas.
3. **O resultado é explicável.** A Ficha de avaliação mostra de onde veio cada ponto (3.1). Sorte existe, mas é limitada e aparece com nome.
4. **Cada temporada conta uma história diferente.** Elenco gerado, episódios sorteados, narrativa definida pelas escolhas.

---

## 2. Ciclo de jogo

```
Seleção / criação da queen ─► Temporada (7 episódios + Grande Final)
                                      │
   ┌──────────────────────────────────┘
   ▼
 1 Cartela do episódio (tema, desafio)
 2 Werk Room ── 4 ações: ensaiar, glam, descansar, socializar, sabotar, investigar, treinar
 3 Mini Challenge ── minijogo curto; vencedora ganha +8 de vantagem na prova
 4 Maxi Challenge ── minijogo principal da semana (às vezes em grupo/dupla)
 5 Camarim ── escolha de look e acessório para o tema da passarela
 6 Passarela ── desfile + pose cronometrada
 7 Painel de jurados ── notas, críticas, colocações  ►  📋 Ficha de avaliação
 8 Lip Sync (as duas piores) ── minijogo + decisão da Madame Lantejoula
 9 Confessionário ── assunto + tom → fama, moral, narrativa, relações
10 Bastidores ── uma conversa com consequência
11 Próximo episódio (eventos, sabotagens, fofocas)
```

Arquivos: `src/data/core.js` (`start`, `nxt`, `run`, `judge`, `lsyn`, `elim`), `src/systems/season.js`, `src/systems/narrative.js`.

---

## 3. Elenco e personagens

- **10 queens** por temporada (`Q` em `src/data/core.js`). O elenco pode ser o fixo (10 queens com história) ou gerado (`gen()`), com nome, nome civil, cidade, estilo drag, frases de entrada e de saída.
- **Atributos (0–100):** Humor, Costura, Dança, Atuação, Passarela, Lip Sync (`L`).
- **Estilo drag** (`PE`) define os dois atributos fortes: ex. "Diva da Alta-Costura" → Costura e Passarela; "Comediante Caliente" → Humor e Atuação.
- **Criação da própria queen:** aparência (rosto, pele, peruca, maquiagem, figurino, acessórios), identidade, frase, e distribuição de pontos de atributo.
- **Relações iniciais:** duas alianças e duas rivalidades sorteadas entre as rivais (`S.pa`, `S.pr`), além da amizade de cada uma com a jogadora (300–500 de 1000).

As rivais agem: sabotam, brigam, formam alianças, assistem aos confessionários e reagem.

---

## 4. Episódios e desafios

Uma temporada sorteia 7 episódios do banco (`EPOOL` = 7 clássicos + 9 extras em `src/render/avatar.js`) e termina na **Grande Final**.

| Desafio | Pesos da prova (exemplo) | Minijogo principal |
|---|---|---|
| Design Challenge "Lixo de Luxo" | Costura 70% · Passarela 30% | Ateliê (escolha e costura de materiais) |
| Show de Imitações | Humor 60% · Atuação 30% · Lip Sync 10% | Painel de famosas |
| Musical "Samba-Enredo das Perucas" | Dança 45% · Lip Sync 40% · Atuação 15% | Dança (ritmo) |
| Acting "Novela das 9" | Atuação 60% · Humor 20% · Lip Sync 20% | Novela (emoções no tempo certo) |
| Baile "3 Looks" | Passarela 45% · Costura 45% · Dança 10% | Ateliê |
| Roast da Werk Room | Humor 75% · Atuação 15% · Lip Sync 10% | Roast ao Vivo |
| Makeover "Mães, Tias e Vizinhos" | Costura 45% · Passarela 30% · Humor 25% | Maquiagem |
| Extras | Girl Group, Reading, Comercial de TV, Filme de Terror, Cozinha da Diva, Lance sua Marca, Show de Talentos, Drag Família, Escola de Samba | variados |

Toda temporada tem moda, comédia, atuação e palco (pesos em `src/systems/equilibrio35.js`). O ensaio da Werk Room muda a dificuldade da prova principal (`preparo35.js`).

Cada episódio também tem **tema de passarela** com pesos próprios (ex. Terror, Camp, Alta-Costura, Preto e Branco).

**Formatos:** individual, **grupos** (`S.tm`: a nota do grupo puxa 60% da diferença para a média; a amizade com as colegas soma) e **duplas** (`S.hd`: a dupla recebe a média +3 e ambas ganham fama).

**Minijogos de habilidade** (`src/render/scenes.js`, `GAMES`): dança, pose, piada, novela, ateliê, maquiagem; lip syncs com dança, dublagem (manter o microfone na linha) e "plateia em êxtase" (pegar presentes, fugir de tomates). O atributo ligado ao minijogo facilita a execução (janelas maiores, círculo mais lento: `SKMAP`).

**Arcade da Werk Room** (`GN`): 15 minijogos rápidos para treinar; a nota vira ensaio extra (até +8) e gasta 1 ação.

---

## 5. Sistema de avaliação

### 5.1 Nota da semana (`run()` em `src/data/core.js`)

```
nota = 0,7 × (prova + fama) + 0,3 × (passarela + fama) + momento
```

**Prova** = talento (atributos × pesos do desafio)
+ execução no minijogo: `(nota − 50) × 0,4`
+ multiplicador de dificuldade × (ensaio × 0,5 + vantagem da mini 8 + (energia − 50) × 0,1 + clima com o elenco ±8 + romance 5 + 1,2 por aliada)
− sabotagem sofrida (metade se a jogadora protegeu as coisas)

**Passarela** = talento (atributos × pesos do tema)
+ multiplicador × (glamour × 0,5 + clima/2 + romance 2)
+ look escolhido `(adequação − 55) × 0,45` + pose final
+ imprevisto ±12 (≈ ±3,6 na nota final)

**Fama:** `(fama − 50) × 0,06`.

**Momento** (× 0,6 na final): trajetória na temporada (−3 a +4) · expectativa (boas notas recentes aumentam a cobrança) · fadiga de vitórias (−2,5 por vitória além da primeira) · redenção (+2,5 por Bottom além do primeiro) · forma da semana (±8, metade herdada) · imprevisto do dia (±5).

**Rivais:** talento + bônus de dificuldade (5 / 9 / 14) + variação ±8 na prova e ±12 na passarela + vantagem da mini + bônus de aliança. Mesmas regras de fama e momento.

**Por que há sorte?** Para que o elenco não termine sempre na mesma ordem e para que a semana "ruim" de uma favorita seja possível. A sorte é **limitada** e **mostrada com nome** na Ficha.

### 5.2 Colocações
Ordenadas pela nota: **WIN** (1ª) · **HIGH** (2ª, e 3ª se houver 6+) · **SAFE** · **LOW** (antepenúltima, com 6+) · **BOTTOM** (duas últimas). Na final: **TOP2** e **3º**.

| Colocação | Pontos | Fama |
|---|---|---|
| WIN | 5 | +8 |
| HIGH | 3 | +4 |
| SAFE | 2 | 0 |
| LOW | 1 | −3 |
| BOTTOM | 0 | −6 |

Nota exibida pelas juradas: `(nota − 35) / 5,5`, limitada entre 3 e 10.

### 5.3 Ficha de avaliação (3.1)
Depois do veredito, o botão **📋 Ver minha ficha** abre a decomposição da nota da jogadora: cada parcela com sinal, barra e explicação; posição; pontos que faltaram para a 1ª e para escapar do Bottom; e até duas **dicas** baseadas nos fatores controláveis que mais tiraram pontos (minijogo, ensaio, energia, clima, glamour, look, sabotagem). Efeitos de outros sistemas (narrativa, talismãs, grupo, eventos) aparecem numa linha própria, calculada pela diferença — **a soma sempre fecha com a nota real**.

Código: `src/systems/scorecard.js` (lê `S.card`, gravado em `run()`).

---

## 6. Lip Sync

- **Quem:** as duas do Bottom (Lip Sync de Sobrevivência); as duas melhores na All Stars (Lip Sync pelo Legado, a vencedora escolhe quem sai); Top 2 na final (pela coroa); Top 4 no **Duelo Final de Lip Sync**.
- **Jogadora no lip sync:** minijogo (dança, dublagem ou plateia em êxtase, sem repetir o anterior). A nota entra em 5 rounds: **Sincronia** (Lip Sync), **Dança**, **Presença** (Passarela), **Expressão** (Atuação), **Surpresa**.
- **Golpe especial** (opcional): Death Drop, Revelação de peruca ou Entrega emocional — bônus num round específico, com risco diferente.
- **Plateia:** cada rival que gosta de você (amizade > 600) torce (+2,5); cada inimiga (< 200) vaia (−2).
- **Resultado:** "Fica e brilha!" / "Apaga a luz". Raramente: **Brilho Duplo** (ninguém sai) ou **Apagão Duplo** (as duas saem).

---

## 7. Werk Room e relações

**Ações (4 por episódio):**

| Lugar | Efeito |
|---|---|
| 🎤 Tablado | ensaiar (+10 de preparo) |
| 💄 Penteadeira / 🧵 Máquina | Glam (+10) |
| 🛋️ Sofá | +30 de energia |
| 👗 Arara | proteger o look (sabotagem pela metade) |
| 🔍 Mesa de costura | investigar sabotagem |
| 🕹️ Fliperama | treino em minijogo (ensaio até +8) |
| 👥 Conversar com uma queen | amigável, romance, estratégia (alianças, pactos) ou maldade (shade, barraco, esconder joias, trocar a música, fofoca ao júri) |

**Amizade (0–1000)** com cada rival: muda com conversas, brigas, confessionários, lip syncs e eventos. Abaixo de 250, a rival pode sabotar você; acima de 600, ela torce no lip sync.
**Romance:** paquera 70+ forma casal (bônus de confiança e energia).
**Eventos entre episódios:** brigas, sabotagens entre rivais (45% por par rival), fofocas, barracos em que você escolhe um lado, pactos com prazo.

---

## 8. Confessionário e narrativa

Depois de cada eliminação, a jogadora grava um confessionário: escolhe o **assunto** (você, a vencedora, quem saiu, a rival, o crush) e o **tom**:

| Tom | Narrativa (se repetido 2× e mais que os outros) | Bônus |
|---|---|---|
| 😈 shade | **Vilã** | +6 na prova |
| 😇 humilde | **Queridinha** | +5 no lip sync, fama a cada episódio |
| 😂 piada | **Palhaça** | +10 em provas de humor |
| 😭 emoção | **Coração Aberto** | moral, energia e +4 no lip sync |

Quando o episódio "vai ao ar", a queen citada assiste e a amizade muda.

---

## 9. Progressão

- **Temporada:** pontos, estrelas (vitórias), fama e track record (W/H/S/L/B/X) por queen.
- **Retorno:** entre os episódios 3 e 4, uma eliminada pode voltar (fora da All Stars).
- **Grande Final:** conversas com a Madame Lantejoula, Top 4 em Duelo Final de Lip Sync ou Top 2 pela coroa, cerimônia de coroação em duas etapas.
- **Entre temporadas:** Hall da Fama, relações que continuam, **All Stars** (veteranas, Lip Sync pelo Legado), 3 espaços de salvamento.
- **Conquistas:** 14 conquistas persistentes; 6 liberam **talismãs** (um por temporada, escolhido na seleção).
- **Dificuldade:** Normal / Difícil / Real — aumenta o bônus das rivais (5 / 9 / 14) e reduz o efeito da sua preparação (90% / 70% / 50%).

---

## 10. Modo Madame Lantejoula

Modo sandbox em que **você é a jurada**: monta o elenco, escolhe as provas, decide colocações, lip syncs e eliminações. Serve para brincar com o elenco e testar narrativas.

---

## 11. Feedback e legibilidade (checklist para sistemas novos)

Todo sistema novo precisa responder, na tela:
1. **O que eu posso fazer?** (rótulo com ícone e efeito numérico, ex. "+10")
2. **O que aconteceu?** (aviso, fala, animação, som)
3. **Por que aconteceu?** (número explicável: Ficha, painel de Desempenho, Diário)
4. **O que mudou no meu futuro?** (relação, fama, narrativa, conquista)

---

## 12. Próximas evoluções de design (backlog)

| Prioridade | Ideia | Motivo |
|---|---|---|
| Alta | Ficha também para o lip sync (rounds explicados) | completar o pilar "resultado explicável" |
| Alta | Histórico de fichas no painel 📊 Desempenho | ver a evolução semana a semana |
| Média | Desafio de costura com orçamento de materiais | o pedido de "restrições de orçamento" ainda não existe |
| Média | Rivais com estratégia declarada (ex. "vai sabotar quem estiver na frente") | rivalidades mais legíveis |
| Média | Modo Carreira: várias temporadas com a mesma queen, atributos evoluindo | progressão de longo prazo |
| Baixa | Desafios livres (jogar qualquer prova fora da temporada) | o Arcade cobre parte disso |
