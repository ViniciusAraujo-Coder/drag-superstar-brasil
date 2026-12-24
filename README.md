<div align="center">

<img src="assets/img/favicon.svg" width="72" alt="Coroa em pixel art">

# Drag Superstar Brasil

**Uma competição drag em pixel art, com muito brilho, barraco e batom.**<br>
Monte o look, vença as provas, sobreviva às amizades e dispute a coroa.

![Versão 23.0.0](https://img.shields.io/badge/vers%C3%A3o-23.0.0-ff4fa3?style=flat-square)
![JavaScript puro](https://img.shields.io/badge/JavaScript-puro-ffc83d?style=flat-square)
![Sem dependências para jogar](https://img.shields.io/badge/depend%C3%AAncias_para_jogar-nenhuma-35c9b0?style=flat-square)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-7b4fe0?style=flat-square)

[O jogo](#o-jogo) · [Como jogar](#como-jogar) · [Controles](#controles) · [Por dentro do código](#por-dentro-do-código) · [Documentação](#documentação)

<img src="docs/img/lip-sync.png" width="860" alt="Duas queens disputam um lip sync no palco, com o elenco ao fundo e a plateia à frente">

</div>

## O jogo

Você entra em uma temporada como uma das dez queens do elenco, ou cria a sua. A cada episódio há uma prova, um tema de passarela e uma eliminação. Entre uma coisa e outra, você decide com quem fazer aliança, em quem confiar e o que dizer no confessionário.

O universo é original: apresentadora, jurados, bordões e elenco foram criados para o jogo. Quem comanda é a **Madame Lantejoula**, e quem ensina tudo é a **Tina Claquete**, da produção.

### Um episódio, do começo ao fim

| | Etapa | O que acontece |
| :-: | --- | --- |
| 🪡 | **Werk Room** | costure, ensaie, faça a make, descanse ou investigue as rivais |
| ⚡ | **Mini desafio** | uma prova rápida que vale vantagem |
| 🎬 | **Prova principal** | a que mais pesa na nota |
| 👠 | **Passarela** | desfile com um look dentro do tema |
| ⚖️ | **Julgamento** | os jurados dão a nota, e você pode ver de onde veio cada ponto |
| 🎤 | **Lip sync** | as duas piores dublam para continuar |
| 🥂 | **Bastidores** | conversas e fofocas que mudam o próximo episódio |

### Veja em cena

<table>
  <tr>
    <td width="50%"><img src="docs/img/werk-room.png" alt="Werk Room com camarim, costura, figurino, estúdio de foto e fliperama"><br><b>Werk Room.</b> Cada estação é uma ação que você joga.</td>
    <td width="50%"><img src="docs/img/palco.png" alt="As dez queens lado a lado no palco, diante dos jurados"><br><b>Palco.</b> O elenco inteiro diante dos jurados.</td>
  </tr>
  <tr>
    <td><img src="docs/img/elenco.png" alt="Tela de escolha da queen, com dez retratos e atributos"><br><b>Elenco.</b> Escolha uma queen, sorteie outras ou crie a sua.</td>
    <td><img src="docs/img/bastidores.png" alt="Sala dos Bastidores à noite, com as queens nos sofás e no bar"><br><b>Bastidores.</b> Onde nascem as alianças e os barracos.</td>
  </tr>
</table>

### O que tem dentro

- **Provas de todo tipo:** costura, maquiagem, dança, canto, humor, novela, cinema, improviso e mais. Cada uma tem um passo a passo na primeira vez.
- **Visual de diva:** 28 perucas, 26 modelos de figurino, 19 acessórios e estilos de make que dão uma assinatura a cada queen.
- **Relações que contam:** amizades, rivalidades, romances e promessas mudam equipes, votos e brigas.
- **Temporadas diferentes:** temas, regras especiais, histórias do elenco e objetivos pessoais variam a cada edição.
- **Temporada solo e All Stars:** o All Stars tem regras e numeração próprias.
- **Você também é a produção:** acompanhe a audiência, lance temporadas e guarde as campeãs no Hall da Fama.

<table>
  <tr>
    <td><img src="docs/img/cena-foto.png" alt="Queen posando no estúdio de foto"></td>
    <td><img src="docs/img/cena-sofa.png" alt="Queen descansando no sofá com um gato"></td>
    <td><img src="docs/img/cena-petisco.png" alt="Queen escolhendo um petisco na bandeja"></td>
    <td><img src="docs/img/cena-som.png" alt="Queens dançando ao lado de uma caixa de som"></td>
  </tr>
</table>

## Como jogar

O jogo é feito para **computador**, com teclado e mouse. Não precisa instalar nada além de um navegador moderno.

**Jeito mais simples:** baixe o projeto (botão **Code → Download ZIP**), extraia e abra o `index.html`.

**Com servidor local**, útil para mexer no código (precisa de Python 3 e Node.js):

```bash
git clone https://github.com/ViniciusAraujo-Coder/drag-superstar-brasil.git
cd drag-superstar-brasil
npm run dev
```

Depois, abra `http://localhost:8000`.

> **Primeira vez?** Escolha o **Modo História**: a Tina acompanha você no primeiro episódio. O **Modo Livre** libera tudo desde o começo.

O progresso fica salvo no próprio navegador. Limpar os dados do site apaga os jogos salvos.

## Controles

| Tecla | Ação |
| --- | --- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> ou setas | andar (ou clique no chão) |
| <kbd>E</kbd>, <kbd>Espaço</kbd> ou <kbd>Enter</kbd> | interagir e confirmar |
| <kbd>M</kbd> | abrir o mapa, onde fica o Guia da Tina |
| <kbd>Esc</kbd> | fechar o que estiver aberto ou pausar |

Cada prova mostra as próprias teclas na tela.

## Por dentro do código

HTML, CSS e JavaScript puros, sem framework e sem etapa de build. Cenários e personagens são desenhados por código em **Canvas 2D**, e os efeitos e a trilha são sintetizados na hora com a **Web Audio API**.

```text
index.html     ordem de carregamento dos scripts
assets/        estilos, fonte de ícones e favicon
docs/img/      imagens deste README
src/
├── data/      elenco, episódios e regras principais
├── engine/    motor do mundo: câmera, colisão e entrada
├── render/    cenários, corpos, cabelos e luz
├── games/     provas e mini games
├── screens/   menus, painéis e telas
├── systems/   temporada, júri, relações, tutorial e áudio
└── modes/     modo Madame, para comandar os resultados
tools/         servidor local, simulações e robô de testes
```

Os scripts dividem o mesmo escopo global, então a ordem no `index.html` importa.

### Testes

| Comando | O que faz |
| --- | --- |
| `npm run check` | confere a sintaxe dos módulos |
| `npm run sim` | simula seis temporadas completas e acusa regra quebrada |
| `npm run invariante` | confere se o julgamento revela as classificações certas |
| `npm run qa` | um robô joga sozinho no navegador e acusa erros |

O robô precisa do Chrome ou do Edge e, na primeira vez, de `npm i --no-save puppeteer-core`.

## Documentação

| Documento | Para quem quer entender |
| --- | --- |
| [Game design](GAME_DESIGN_DOCUMENT.md) | regras, notas, relações e progressão |
| [Direção de arte](ART_DIRECTION.md) | identidade, paleta, personagens e vocabulário |
| [Documentação técnica](TECHNICAL_DOCUMENTATION.md) | arquitetura e como estender o jogo |
| [Registro de desenvolvimento](DEVELOPMENT_LOG.md) | o que mudou em cada versão e por quê |

## Licença

Distribuído sob a [licença MIT](LICENSE). Criado por **Vinicius Araujo**.

<div align="center"><br><b>Fica e brilha!</b> 👑</div>
