# Drag Superstar Brasil

Jogo de competição drag em pixel art inspirado em reality shows de transformação e desempenho artístico.

## Objetivo

O projeto oferece uma temporada completa em português: escolha uma participante, cumpra provas e minijogos, desenvolva suas habilidades, construa relacionamentos e lute pela coroa em lip syncs.

O formato se inspira nos reality shows de competição drag, mas o universo é **original**: apresentadora, juradas, bordões, quadros e elenco foram criados para o jogo (veja o glossário em `ART_DIRECTION.md`).

## Documentação

| Arquivo | Conteúdo |
|---|---|
| `GAME_DESIGN_DOCUMENT.md` | regras, ciclo do episódio, fórmula de avaliação, lip sync, relações, narrativa, progressão |
| `ART_DIRECTION.md` | identidade, glossário do universo, resolução e escala, paleta, personagens, cenários, interface, animação |
| `TECHNICAL_DOCUMENTATION.md` | arquitetura, ordem dos módulos, estado, renderização, como estender, testes, decisões técnicas |
| `DEVELOPMENT_LOG.md` | o que mudou em cada versão, problemas encontrados e corrigidos |

## Funcionalidades

- Temporadas solo e All Stars
- Elenco gerado com atributos e identidades variadas
- Mini desafios e desafios principais
- Camarim, passarelas e looks temáticos
- Werk Room com ações sociais e estratégias
- Relacionamentos, alianças, rivalidades e romance
- Julgamentos, eliminatórias e Lip Syncs
- **Ficha de avaliação**: depois do veredito, veja parcela por parcela de onde veio a sua nota, quanto faltou para vencer ou escapar do Bottom e o que treinar na próxima semana (3.1)
- **Confessionário** depois de cada eliminação, com consequências quando o episódio vai ao ar (3.0)
- **Narrativa da temporada**: Vilã, Queridinha, Palhaça ou Coração Aberto, cada uma com bônus próprio (3.0)
- **Conquistas e talismãs** que passam de uma temporada para a outra (3.0)
- **Pausa e configurações**: volumes, velocidade dos textos, transições, flashes, filtro de TV e tela cheia (3.0)
- Salvamento local no navegador
- Modo Madame Lantejoula para gerenciar resultados manualmente
- Hall da Fama e track record das temporadas
- **Trajetória que pesa** (8.0): vitórias e tops ajudam em toda semana, lows e bottoms atrapalham, e a virada no fim da temporada é premiada; a final segue imprevisível
- **Make no próprio retrato** (8.0): a maquiagem é feita sobre o mesmo rosto das fotos de perfil
- **Comédia como roteiro** (8.0): premissa, voz, desenvolvimento, clímax e desfecho, com quadro de produção; na final, as respostas valem pelo quanto combinam com a sua queen
- **Modo História e Modo Livre** (9.0): a primeira temporada guiada, com imprevistos que entram aos poucos, ou tudo liberado desde o começo
- **Desafios em equipe** (11.0): cada prova é individual, em dupla, coletiva ou híbrida; as equipes se formam no palco, e o Quadro da semana mostra a nota da equipe, a individual e o motivo
- **Bastidores** (11.0): sala da noite com conversas, fofocas, alianças e barracos que mudam o próximo episódio
- **Aulas da Tina** (11.0): equipe, passarela, julgamento, Bastidores e fim do episódio, na primeira vez; dá para rever pelo mapa
- **Ritmo da jogadora** (12.0): falas e resultados importantes esperam você continuar
- **Aulas práticas** (12.0): confessionário, equipe, look, costura e improviso, aprendidos fazendo
- **Provas apresentadas** (12.0): cada Maxi explica objetivo e critérios antes de começar; a tecla I reabre a ficha
- **Look que pesa** (12.0): tema, risco e repetição de categoria mudam a nota
- **Barracos em cena** (12.0): motivo, plateia, intervenção opcional e seis finais
- **Cada temporada é outra** (13.0): nove regras que mudam a estratégia, três delas só do All Stars
- **Objetivo pessoal** (13.0): outro jeito de vencer além da coroa
- **Histórias do elenco** (13.0): três por temporada, com final que depende de você
- **Semanas especiais e memória** (13.0): episódios fora da rotina e queens antigas que voltam
- **Central da Franquia** (14.0): produções, numeração oficial dada só no lançamento, histórico e reputação
- **Audiência** (14.0): cinco públicos, nota por episódio, comentários, recepção da temporada e demanda para o All Stars
- **Visita aos bastidores** (10.0): depois das entradas, a Tina Claquete anda com você pela Werk Room; você pratica cada estação e aprende como a competição funciona. Dá para pular e refazer pelo mapa
- **Werk Room nova** (10.0): cada estação com letreiro e luz no chão na sua cor
- **Instrução na hora da ação** (9.2): as teclas ficam na tela durante a prova e um aviso muda conforme o momento, verde quando é agora
- **Quebra-cabeça do cenário** (10.0): nas provas de humor e atuação, arraste peças que encaixam para montar a cena; de 8 a 24 peças conforme a dificuldade
- **Canto em três dificuldades** (9.2): Fácil, Normal e Difícil, com sequências, saltos de tom e mudança de ritmo
- **Cartão de prova** (9.0, enxuto em 9.1): completo só na primeira vez de cada prova; depois, uma linha e o botão de começar
- **Guia oficial** com 15 capítulos, aberto pelo 📖 a qualquer momento da temporada
- Feito para computador: teclado e mouse
- Efeitos sonoros e trilha sintetizados pelo navegador, com música própria para cada cena

## Tecnologias

- HTML5
- CSS3
- JavaScript clássico
- Canvas 2D
- Web Audio API
- Local Storage
- Python HTTP Server para desenvolvimento

O projeto não usa framework nem etapa de build. Ele é distribuído como uma aplicação estática.

## Estrutura

```text
assets/
  css/
    base.css      Estilos básicos do documento
    game.css      Interface, telas, HUD e componentes visuais
    theme.css     Direção de arte 3.0: painéis, botões, abertura, pausa, avisos, confessionário, conquistas
  img/
    favicon.svg   Ícone da aba (coroa em pixel art)
src/
  data/
    core.js       Dados principais, estado inicial e regras compartilhadas
  engine/
    world.js      Motor visual, cenário e loop de interação
  render/
    scenes.js     Cenários e elementos renderizados no Canvas
    avatar.js     Retratos, perucas, rosto e montagem dos avatares (cabeça dos sprites)
    body.js       Corpo dos sprites 32x64: esqueleto, ciclo de caminhada e jeitos de andar (3.2)
    fx.js         Luz, profundidade, tremor de câmera, cortinas entre cenas e vinheta (3.0)
  screens/
    ui.js         HUD, painéis, telas e interface principal
    videoteca9.js Menu principal: a TV e o catálogo de temporadas
    canal10.js    Telas internas: moldura, seta de voltar, Hall, Conquistas, guia, ajustes
    pixel11.js    Pixel art na interface: barras, fliperama dos jogos rápidos, cenas na grade de pixels
    menus.js      Abertura, cartela de episódio, coroação e trilha da temporada no HUD (3.0)
  systems/
    season.js     Temporada, relações, julgamentos e sistemas da campanha
    settings.js   Configurações, pausa e avisos (3.0)
    audio.js      Mixer, efeitos sonoros e trilha por cena (3.0)
    narrative.js  Confessionário e narrativa da temporada (3.0)
    progress.js   Conquistas e talismãs (3.0)
    scorecard.js  Ficha de avaliação da semana (3.1)
  modes/
    madame.js     Modo Madame Lantejoula e gerenciamento manual
tools/
  qa-bot.cjs      Robô de QA: joga sozinho no navegador e acusa erros (3.1)
  harness.cjs     Carrega o jogo no Node, sem navegador, para as simulações (4.4)
  sim.cjs         Simula temporadas inteiras e checa as regras da competição (4.4)
  test-invariant.cjs  Confere que o julgamento revela as classificações certas (4.4)
  flowtest.cjs    Força eliminação/coroação no navegador e segue as telas (4.4)
index.html        Estrutura da aplicação e ordem de carregamento dos scripts
package.json      Comandos de execução e validação
README.md         Este arquivo (veja também os quatro documentos acima)
```

Os scripts são carregados deliberadamente nesta ordem porque compartilham estado e funções no escopo global do navegador. Cada módulo pode estender um anterior "embrulhando" uma função (por exemplo, `const nx0 = nxt; nxt = function () { … nx0() … }`). Por isso os módulos 3.0 vêm por último, e a abertura (`title()`) é chamada no fim de `src/screens/menus.js`.

## Executar

Requisitos:

- Python 3
- Node.js apenas para o comando de validação

No diretório do projeto:

```bash
npm run dev
```

Abra `http://localhost:8000`.

O servidor (`tools/serve.py`) manda o navegador não guardar cache, então um F5 já carrega o código novo depois de qualquer mudança.

Também é possível abrir o `index.html` diretamente em um navegador moderno.

## Validar

```bash
npm run check
```

Esse comando verifica a sintaxe JavaScript de todos os módulos.

### Robô de QA (3.1)

```bash
npm i --no-save puppeteer-core   # só na primeira vez
npm run qa                       # joga sozinho por 4 minutos
```

O robô abre o jogo num Chrome (ou Edge) sem janela, cria uma queen, anda pela Werk Room, joga os minijogos, passa pelo painel de jurados, lip syncs e coroação, começa temporadas novas e **termina com erro se qualquer exceção de JavaScript acontecer**, inclusive as que o jogo esconde atrás da tela "Ops!". Para uma rodada longa com prints de cada tela: `node tools/qa-bot.cjs --secs 600 --shots qa-shots`.

### Simulações (4.4)

```bash
npm run sim          # 6 temporadas completas, com cenas
npm run sim:rapido   # 6 temporadas sem cenas (mais rápido)
npm run invariante   # confere o julgamento em 6 temporadas
```

Rodam no Node, sem navegador, e não precisam de instalar nada. Um robô clica nos botões do jogo até coroar alguém. No fim aparece um resumo; qualquer regra quebrada (vencedora do lip sync saindo, duas eliminações no mesmo episódio, jogo repetido, spoiler) aparece em seções `###`. Opções: `node tools/sim.cjs [temporadas] [prob. de expulsão] [spec] [as] [nocine]`.

## Controles

- **WASD / setas**: andar (ou clique no chão)
- **E / Espaço / Enter**: interagir e confirmar nas provas
- **Esc**: fecha menus abertos; sem nada aberto, abre a pausa
- **Barra de baixo**: amizades, desempenho (com a sua narrativa), acordos e diário

## Dados locais

Ficam no navegador (`localStorage`): progresso (`dsb_1` a `dsb_3`), Hall da Fama (`dsb_hof`), relações entre temporadas, configurações (`dsb_cfg`) e conquistas (`dsb_prog`). As músicas do jogador ficam no IndexedDB. Limpar os dados do site remove esses registros.

## Novidades da versão 3.4

**De volta ao visual original, mais bonito.** As queens voltaram à cabeça desenhada à mão da primeira versão, sobre o corpo animado da 3.2. Foram corrigidos:
- o **perfil**, agora com testa, nariz de botão, lábios e queixo;
- o **cabelo de trás**, que sumia (black power e cabelos longos aparecem inteiros de novo).

A caminhada de 8 fases, as poses de passarela e o cabelo que não "voa" continuam.

## Novidades da versão 3.3

**Rostos e cabelos redesenhados**
- **Rostos novos** desenhados para cada visão. O perfil agora tem testa, nariz pequeno e arrebitado, lábios (o de baixo recuado), queixo e linha da mandíbula. Antes era a cabeça de frente cortada ao meio.
- **Cada queen com rosto próprio:** o sprite passa a usar os traços do criador que antes eram ignorados:
  - formato do rosto, olhos, sobrancelha, nariz e boca;
  - maquiagem, blush, sardas e pinta;
  - estilo de make, que agora inclui contorno de bochecha e iluminador.
- **Perucas em volume:** os 18 penteados são modelados como formas 3D simples e projetados em cada visão. Por isso frente, perfil e costas mostram o mesmo penteado. Os fios, o brilho em faixa, a risca, a franja com pontas desiguais, os cachos, as tranças e os coques seguem a forma.
- **Cabelo na passarela corrigido:** as pontas não duplicam nem "voam" mais. Elas balançam presas à cabeça.
- **Poses de passarela por personalidade:**
  - mão no cabelo;
  - mãos na cintura;
  - "vogue";
  - "tcharam";
  - braços em V.
- O contorno externo é tingido pela cor vizinha, então cabelo claro não ganha mais borda preta. Os ombros estão um pouco mais largos.

## Novidades da versão 3.2

**Personagens redesenhadas**
- Sprite novo de **32×64** (antes 32×56): corpo montado sobre um esqueleto simples (quadril, joelho, tornozelo, ombro, cotovelo, punho), com joelhos, saltos de perfil, ombros, cintura e quadril.
- **Caminhada de 8 fases** (antes 2): contato, apoio, passagem e impulso, com o corpo subindo e descendo, quadril balançando e pé de apoio sempre no chão. A fase avança pela **distância percorrida**, então o pé não "patina".
- **Movimento secundário:** cabelo e saia acompanham o passo com atraso; parada com respiração e peso em uma perna.
- **Cinco jeitos de andar**, escolhidos pelo atributo mais forte da queen: Passarela (cruza os pés), Imponente (passada longa e reta), Dançante (joelho e braços soltos), Dramática (braços amplos, mão na cintura parada) e Divertida (passinho curto e rebolado).
- Dez modelos de figurino desenhados no corpo: vestido midi, sereia, pantalona, corpete e calça, mini com botas, gala, body com arrastão, terno, vestido com capa e cropped com short.

## Novidades da versão 3.1

**Jogabilidade**
- **Ficha de avaliação** (📋 no fim do painel de jurados): nota dos jurados, posição, pontos que faltaram para a 1ª colocada e para escapar do Bottom, cada parcela da nota com barra (talento, minijogo, ensaio, energia, clima com o elenco, look, pose, sabotagem, fama, trajetória, forma e imprevistos) e até duas dicas para a semana seguinte. A soma fecha exatamente com a nota real.

**Identidade**
- Universo próprio: a apresentadora agora é a **Madame Lantejoula**; os bordões do programa de TV viraram "Fica e brilha!", "Apaga a luz", Brilho Duplo, Apagão Duplo, Lip Sync de Sobrevivência, Lip Sync pelo Legado, Duelo Final de Lip Sync, Bastidores, Show de Imitações, Musical e "Parabrilhos!". Os 24 nomes que parodiavam queens reais foram trocados por nomes originais.

**Correções**
- Os botões "Menu", "Voltar ao menu" e "Salvar e voltar ao menu" (12 no total) não funcionavam: davam erro e a tela "Ops!".
- Amizade aparecia com casas decimais (ex. 550.4194577).
- A final mostrava "GRANDE FINAL · Grande Final" no HUD.
- Uma fofoca da Werk Room podia aparecer em cima da coroação.
- Erros capturados pela tela "Ops!" agora também aparecem no console do navegador.

**Técnico**
- Robô de QA (`npm run qa`) e documentação completa (GDD, direção de arte, documentação técnica, log).

## Novidades da versão 3.0

**Jogabilidade**
- Confessionário depois de cada eliminação: escolha o assunto (você, a vencedora, quem saiu, sua rival ou seu crush) e o tom (😇 humilde, 💅 shade, 😂 piada, 😭 emoção). Fama e moral mudam na hora; a queen citada assiste quando o episódio vai ao ar e a amizade muda.
- Narrativa da temporada, definida pelo tom que você repete: 😈 Vilã (+6 na prova), 😇 Queridinha (+5 no lip sync, fama a cada episódio), 😂 Palhaça (+10 em provas de humor), 😭 Coração Aberto (moral, energia e +4 no lip sync). Aparece no painel 📊 Desempenho.
- 14 conquistas persistentes; 6 delas liberam talismãs (um por temporada, escolhido na seleção da queen).
- Pausa real: o cenário congela, a música abaixa e dá para salvar e sair.

**Visual e animação**
- Cortina de teatro com o nome da cena entre os ambientes; cartela de abertura de cada episódio.
- Fundo vivo fora do cenário, moldura de lâmpadas no palco, feixes de luz que cruzam o palco, flashes da plateia que aumentam nos momentos de impacto, raios dourados na coroação, tom frio na eliminação e vinheta.
- Tremor de câmera e clarões no veredito, no lip sync e na coroação (podem ser desligados).
- Nova abertura (queens dançando nas laterais, logo com letreiro de lâmpadas), painéis com moldura dourada, botões com relevo e brilho, avisos animados.
- Coroação em duas etapas: cerimônia no palco com rufar de tambores e, depois, os resultados.

**Áudio**
- Um único mixer (música, efeitos e mestre, com compressor e eco de teatro).
- Efeitos novos: plateia, suspiro, rufar de tambores, cortina, shade, conquistas, cliques e hover.
- Trilha por cena (menu, Werk Room, julgamento tenso, balada da eliminação, confessionário e hino da coroação), ligada por padrão.

**Técnico**
- Removido o código morto do sprite antigo 28x48 (`src/render/sprite.js` e um bloco de `avatar.js`): cerca de 33 KB a menos para carregar.
- Corrigidos: “Copiar resumo” falhava sem aviso; a coroação dizia “Você chegou ao topo” para quem perdeu e podia quebrar sem 3º lugar; favicon ausente (erro 404).
