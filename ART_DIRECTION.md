# Direção de Arte · Drag Superstar Brasil

> Documento de referência para qualquer pessoa (ou agente) que vá desenhar, animar ou montar telas do jogo.
> Antes de criar algo novo, compare com as **amostras de referência** no fim deste arquivo.

---

## 1. Identidade em uma frase

**Um programa de auditório brasileiro dos anos 90 visto por um fliperama de luxo:**
tinta roxa profunda, rosa-choque, folha de ouro, lâmpadas de camarim e pixels nítidos.

Os três pilares do jogo — **GLAMOUR + COMPETIÇÃO + PERSONALIDADE** — viram três regras visuais:

| Pilar | Regra visual | Exemplo no jogo |
|---|---|---|
| Glamour | Ouro só para o que é nobre: coroa, vitória, botões principais, molduras | Botão "Nova temporada", moldura dos painéis, nota da Ficha |
| Competição | Rosa e vermelho marcam tensão; turquesa marca ganho | Pill BOTTOM, barras da Ficha de avaliação |
| Personalidade | Cada queen tem silhueta própria (peruca, figurino, cor de pele, acessório) | Elenco no palco, retratos do painel de jurados |

### O universo é original
O formato lembra os reality shows de competição drag, mas **nenhuma marca, bordão, nome de quadro ou pessoa real do programa de TV aparece no jogo**. Use sempre o vocabulário do universo: Exceção pedida pelo autor em dez/2026: o Show de Imitações homenageia, em caricatura, personagens e artistas da TV e da internet brasileiras.

| Momento | Nome no universo do jogo |
|---|---|
| Apresentadora e jurada principal | **Madame Lantejoula** |
| Demais juradas | Zeca Strass, Dona Lacre, Tia Brilho |
| A queen fica após o lip sync | **"Fica e brilha!"** |
| A queen é eliminada | **"Apaga a luz"** (plural: "apaguem a luz") |
| Ninguém sai / duas saem | **Brilho Duplo / Apagão Duplo** |
| Lip sync de eliminação | **Lip Sync de Sobrevivência** |
| Lip sync das All Stars | **Lip Sync pelo Legado** |
| Duelo do Top 4 na final | **Duelo Final de Lip Sync** |
| Conversa depois da eliminação | **Bastidores** |
| Prova de imitação | **Show de Imitações** |
| Parabéns | **"Parabrilhos!"** |
| Sala de trabalho | Werk Room (gíria drag de uso geral) |

---

## 2. Resolução e escala

| Item | Valor | Onde está no código |
|---|---|---|
| Resolução lógica de referência | **330 × 235 px** (área mínima visível) | `gsize()` em `src/engine/world.js` |
| Escala | **inteira**, mínimo 2×: `floor(min(W/330, H/235))` | `G.sc` |
| Tile do cenário | **16 × 16 px** | `TS` em `src/data/core.js` |
| Cenário padrão | 20 × 12 tiles = **320 × 192 px** | `world(cfg)` |
| Sprite de corpo inteiro | **32 × 64 px** (pé na linha 63) | `spr4()` em `src/render/body.js` (cabeça vem de `spr3()`) |
| Retrato (painéis) | gerado na hora a partir do mesmo modelo da queen | `av(q, tamanho)` |

**Regras de nitidez (não negociáveis)**
- `imageSmoothingEnabled = false` em todo contexto 2D novo.
- `image-rendering: pixelated` em qualquer `<canvas>` ou imagem de pixel art no DOM.
- Nada de escala fracionária no canvas principal. Se precisar caber, aumente a área visível, nunca reduza para 1,5×.
- Texto *dentro* do canvas usa as fontes pixel do jogo; nunca desenhe texto com fonte do sistema no cenário.

---

## 3. Paleta

### Interface (variáveis CSS em `assets/css/game.css` e `theme.css`)

| Papel | Variável | Cor | Uso |
|---|---|---|---|
| Fundo | `--bg` / `--ink` | `#14031f` / `#0b0214` | fundo do jogo, letterbox |
| Painel | `--cd` / `--plum` / `--plum2` | `#2a0845` / `#2a0845` / `#3a0f5a` | painéis, cartões |
| Rosa-choque | `--pk` | `#ff2bd6` | ação principal, moldura interna, títulos |
| Violeta | `--pu` | `#7b2cff` | ação secundária (`.btn.ghost`) |
| Ouro | `--gd` / `--gold2` / `--gold3` | `#ffd24a` / `#fff2b0` / `#a8801a` | vitória, coroa, moldura externa |
| Turquesa | `--tq` | `#2fd4c4` | ganho, dica, positivo |
| Vermelho | `--rd` | `#ff2d55` | perda, Bottom, perigo |

**Proporção recomendada numa tela:** 70% roxos escuros · 20% rosa/violeta · 7% ouro · 3% turquesa/vermelho.
Se uma tela parece "carnaval sem foco", provavelmente tem ouro demais.

### Cenários
Cada ambiente tem uma **cor-assinatura** (usada pela vinheta e pelas cortinas de transição em `src/render/fx.js`, objeto `FXPAL`):

| Ambiente | Assinatura | Clima |
|---|---|---|
| Werk Room | rosa sobre roxo, lâmpadas do espelho | trabalho, fofoca |
| Palco / passarela | vermelho-cortina + ouro + feixes de luz | espetáculo |
| Painel de jurados | roxo frio + spot rosa | tensão |
| Coroação | ouro quente `#ffd24a` | apoteose |
| Confessionário | magenta escuro `#ff4fa8` | intimidade |
| Bastidores | neon rosa `#ff9bf0` | ressaca emocional |
| Minijogos | turquesa `#2fd4c4` | arcade |

Não reutilize um cenário com outra cor para fingir que é outro ambiente: cada ambiente precisa de composição e objetos próprios.

---

## 4. Personagens

**Proporção:** cabeça grande e expressiva (estilo cartoon fofo, cabeça original desenhada à mão em `spr3`) sobre o corpo de 64 px da 3.2, com salto sempre visível. Não aumentar a cabeça nem esticar o corpo: as tentativas de 3.3/3.4 nesse sentido foram rejeitadas pelo jogador.

**Silhueta primeiro.** Teste: pinte a queen inteira de preto. Ainda dá para saber quem é? A peruca e o figurino precisam garantir isso.
- Peruca: volume e forma únicos (cachos, franja reta, coque alto, fios longos).
- Figurino: decote, comprimento e cauda mudam a silhueta; textura (paetê, lamê, plumas) muda o brilho.
- Acessório: coroa, flor, chifres, óculos — um por queen basta.

**Rosto (área pequena, cada pixel conta)**
- Olhos com 1 pixel de brilho branco.
- Cílios e delineado como 1 pixel escuro acima do olho.
- Boca em cor de batom da queen; expressões trocam 2–4 pixels (sorriso, choque, choro).
- Pele: 12 tons em `SKT` (`src/data/core.js`), inclusive tons fantasia (verde, lilás).

**Contorno:** contorno escuro de 1 px *colorido* (tom mais escuro da cor vizinha), nunca preto puro em pele; preto puro só em sapatos, cílios e molduras de UI.

**Rosto (3.4):** a cabeça é a original (`spr3`). De frente: olho grande de 4×3 com dois brilhos, cílio grosso e nariz só com luz e sombra. **Perfil** (linha `SPL` em `avatar.js`):
- testa reta em x9 (linhas 13–20);
- nariz de botão de 1 px (x8, linhas 21–22), com luz na ponta e a narina logo atrás;
- lábios em 24–26;
- queixo em 27–28;
- mandíbula subindo até a nuca;
- olho de 3 px recuado do contorno, com os cílios saindo do perfil.

Nunca desenhar o perfil como o círculo da frente cortado.

**Rosto (3.3, histórico — `head.js` removido na 3.4)**:

| Elemento | Frente (linhas / colunas) | Perfil (olha para a esquerda) |
|---|---|---|
| Sobrancelha | 10–13, separada da sombra por 1 linha de pele clara (14) | 3–4 px (x10–13), sobe para trás |
| Sombra / pálpebra | linha 15 | linha 15, x11–13 |
| Olho | 16 cílio · 17–18 amêndoa (canto de fora continua o cílio, o de dentro afina) · 19 cílio de baixo | recuado 1 px do contorno: íris na frente (x11), branco atrás; cílios saem do perfil |
| Nariz | só luz (15,18–19) e sombra (16,20); narinas conforme o tipo | ponta na linha 20 (1–2 px à frente), narina logo atrás |
| Boca | 22 lábio de cima · 23 linha · 24 lábio de baixo · 25 sombra | 22 lábio de cima · 23 canto · 24 lábio de baixo recuado |
| Queixo / mandíbula | 25–27, varia com o formato do rosto | covinha 25, queixo 26, linha da mandíbula até a orelha |

- **Contorno drag:** sombra diagonal sob a maçã do rosto e iluminador no alto da bochecha. O blush é arredondado, nunca em bloco.
- **Identidade:** cada traço do criador aparece no sprite. Formato do rosto, olhos, sobrancelha, nariz, boca, maquiagem, blush, sardas, pinta e estilo de make diferenciam as queens.

**Cabelo (3.3):**
- A peruca é um **volume**, não um desenho por visão. Por isso frente, perfil e costas sempre concordam.
- **Mechas:** fios verticais com 1 tom de variação, brilho em faixa ("anel de luz") no lado iluminado, risca de 1 px e franja com 2–3 pontas desiguais.
- **Cachos:** círculos de 4×4 com luz em cima à esquerda, em fileiras desencontradas e com silhueta ondulada.
- **Contorno:** o contorno de fora é tingido pela cor vizinha. Nunca preto puro em cabelo claro.
- **Movimento:** o cabelo abaixo do queixo balança como pêndulo. O deslocamento cresce aos poucos da nuca até as pontas (máx. ~1,5 px), então ele nunca se separa da cabeça.

**Poses de passarela (3.3):** cada personalidade tem a sua quando para na marca:

| Personalidade | Pose |
|---|---|
| Passarela | mão no cabelo |
| Imponente | mãos na cintura |
| Dançante | vogue |
| Dramática | "tcharam" |
| Divertida | braços em V |

**Corpo (3.2, substituído pela proporção 3.4 acima):** cabeça ≈ 26 px de 64 (≈ 40%), ombros de 13–14 px (3.3), cintura marcada de 8 px, quadril de 11 px, pernas com joelho e salto. De frente, os braços caem junto ao quadril (nunca abertos em V); de perfil, o antebraço não passa de ~60° à frente no balanço. Pescoço visível de no máximo 2 linhas.

**Luz:** fonte principal de cima e da frente (refletores). Uma sombra de 1 tom abaixo; um brilho de 1 tom acima em tecido brilhante. Sombra no chão em elipse com transparência.

---

## 5. Cenários

- Composição em três faixas: **fundo** (parede, letreiro, cortina) · **meio** (móveis, juradas, elenco) · **frente** (plateia, cordas, degraus).
- Todo ambiente tem pelo menos **um elemento animado discreto** (lâmpadas piscando, plateia balançando, glitter caindo, fumaça).
- Objetos interativos da Werk Room têm rótulo com ícone e efeito ("💄 Penteadeira · fazer Glam (+10)") e destaque quando a queen está perto.
- Letreiros em neon desenhados em pixel (`ntext`), sempre centrados e legíveis na escala 2×.

---

## 6. Interface

**Tipografia**
| Uso | Fonte | Tamanho |
|---|---|---|
| Títulos, botões, pills, números de destaque | Press Start 2P | 7–14 px (UI), até 30 px em números de impacto |
| Texto corrido, descrições, falas | VT323 | 16–22 px |

**Componentes (use os existentes antes de criar novos)**
| Componente | Classe | Quando usar |
|---|---|---|
| Painel com moldura dourada | `.pan`, `#panel`, `.pz-card` | qualquer bloco de conteúdo |
| Quadro de estúdio | `reality33.css` | painéis, cartões e fichas: luz em degraus no fundo, cetim no cabeçalho, friso e tachas douradas; nunca roxo liso |
| Botão principal | `.btn` (rosa) | uma ação principal por tela |
| Botão secundário | `.btn.ghost` (violeta) | ações alternativas |
| Botão de destaque | `.btn.big` (ouro pulsante) | só no título e em decisões grandes |
| Etiqueta de colocação | `.pill.WIN/.HIGH/.SAFE/.LOW/.BOTTOM` | resultados |
| Cartão de jurado/queen | `.jc` | painel de jurados, passarela |
| Overlay modal | `#pause` + `.pz-card` | pausa, configurações, Ficha de avaliação |
| Linha de avaliação | `.sc-row` + `.sc-bar` (barra divergente) | qualquer "de onde veio esse número" |

**Regras**
- Uma ação principal (rosa) por tela. Se há duas igualmente importantes, uma vira `ghost`.
- Todo botão precisa de estado de *hover*, *foco visível* (contorno dourado de 3 px) e *desabilitado*.
- Emojis são ícones de apoio, nunca a única informação (o texto do botão precisa se explicar sozinho).
- Números que decidem o jogo (nota, posição, pontos) sempre visíveis e com explicação ao alcance de um clique.
- Sombras duras (`4px 4px 0 #000`), nada de sombra difusa cinza. Brilho só como halo colorido.

---

## 7. Animação e game feel

| Tipo | Duração | Curva | Exemplo |
|---|---|---|---|
| Entrada de painel | 0,25–0,32 s | `cubic-bezier(.2, 1.3, .4, 1)` (passa e volta) | `appin` |
| Cartão de jurado | 0,45 s | `cubic-bezier(.2, 1.4, .5, 1)` | `jcin` |
| Clique de botão | 0,06 s | `steps(2)` | `.btn` |
| Transição de cena | cortina de teatro com o nome do ambiente | — | `fxCurtain()` |
| Impacto (veredito, coroação) | tremor 0,3–0,5 s + clarão | — | `fxShake()`, `fxFlash()` |

### Caminhada e jeitos de andar (3.2)
- Ciclo de **8 fases** por passada dupla: contato → apoio → passagem → impulso, para cada perna; a outra perna está 4 fases à frente. O corpo desce 1 px no contato e sobe na passagem; o pé de apoio nunca sai da linha do chão.
- A fase avança pela **distância andada**, não pelo tempo (sem pé patinando). Ao parar, o passo termina antes da pose de respiração (4 quadros, sobe 1 px).
- Cabelo e saia atrasam meio passo (movimento secundário).

| Jeito | Atributo | Assinatura |
|---|---|---|
| Passarela | passarela | pés cruzam na linha central, quadril solto, braços contidos |
| Imponente | costura | passada longa, tronco reto para trás, pouco balanço |
| Dançante | dança | joelho dobrado, cotovelo solto, braços amplos |
| Dramática | atuação | braços amplos, mão na cintura quando parada |
| Divertida | humor | passo curto, muito rebolado, cotovelo dobrado |
| Neutra | figurantes | caminhada simples |

- **Antecipação:** veredito tem pausa e rufar antes do nome; coroação em duas etapas.
- **Continuidade:** queens ociosas balançam, plateia se mexe, glitter cai.
- **Acessibilidade:** tremor e clarões obedecem às opções "Movimento" e "Flashes" (`CFG.motion`, `CFG.fx`); `prefers-reduced-motion` desliga animações CSS.

---

## 8. Áudio (resumo; o detalhe está no GDD)
Tudo é sintetizado pela Web Audio API: disco, house, funk, samba, bossa e lounge, com melodia própria em cada cena; som de videogame (chiptune) só nos minigames. Nenhuma música comercial ou do programa de TV. O jogador pode importar faixas próprias para os lip syncs (ficam só no navegador dele).

---

## 9. Amostras de referência (o padrão de qualidade)

Antes de produzir algo novo, abra o jogo e compare com:

1. **Tela-título** — logo com letreiro de lâmpadas, queens dançando nas laterais, plateia em pixel. Referência de composição.
2. **Werk Room** — referência de cenário interativo: três faixas, objetos com rótulo, letreiro neon, queens circulando.
3. **Palco do painel de jurados** — referência de iluminação (feixes, spot rosa) e de leitura de elenco.
4. **Ficha de avaliação** (3.1) — referência de interface explicativa: número grande em ouro, linhas com sinal e barra, dica em turquesa.

Se a peça nova parece mais simples, mais genérica ou com outra lógica de cor do que essas quatro, ela ainda não está pronta.
