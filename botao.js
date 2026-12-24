// Coloca o botão de PiP na barra do player, antes do botão de tamanho.
const CLASSE_BOTAO = 'pip-ext-button';

function criarBotao() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  // Ícone de 24x24 centralizado na área de 48x40 dos botões do YouTube.
  svg.setAttribute('viewBox', '-12 -8 48 40');
  svg.style.cssText = 'width:100%;height:100%;padding:0;display:block;pointer-events:none';

  const moldura = document.createElementNS(NS, 'path');
  moldura.setAttribute('d', 'M21 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h5');
  moldura.setAttribute('style', 'fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round');

  const janela = document.createElementNS(NS, 'rect');
  for (const [k, v] of Object.entries({ x: 12, y: 13, width: 11, height: 8, rx: 1.5 })) {
    janela.setAttribute(k, v);
  }
  janela.setAttribute('style', 'fill:#fff');
  svg.append(moldura, janela);

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = `ytp-button ${CLASSE_BOTAO}`;
  botao.title = 'Picture-in-Picture';
  botao.setAttribute('aria-label', 'Picture-in-Picture');
  botao.append(svg);
  botao.addEventListener('click', async () => {
    const erro = await alternarPip();
    botao.title = erro || 'Picture-in-Picture';
  });
  return botao;
}

function inserirBotao() {
  const controles = document.querySelector('#movie_player .ytp-right-controls');
  if (!controles) return false;
  if (controles.querySelector(`.${CLASSE_BOTAO}`)) return true;
  const vizinho = controles.querySelector('.ytp-size-button, .ytp-fullscreen-button');
  if (!vizinho) return false;
  vizinho.before(criarBotao());
  return true;
}

// O player pode aparecer um pouco depois da página: tenta por até 15 s.
let timer;
function tentarInserir() {
  clearInterval(timer);
  if (inserirBotao()) return;
  let restantes = 30;
  timer = setInterval(() => {
    if (inserirBotao() || --restantes === 0) clearInterval(timer);
  }, 500);
}

tentarInserir();
// O YouTube troca de vídeo sem recarregar a página.
document.addEventListener('yt-navigate-finish', tentarInserir);
