// PiP automático: o Chrome (134+) chama a ação "enterpictureinpicture" quando
// o usuário troca de aba com o vídeo tocando. Só é registrada com a opção ligada.
// Ao voltar para a aba, o próprio Chrome fecha a janela que abriu sozinha;
// fechar por aqui também conflita com ele e deixa a janela aberta.
let autoLigado = false;

function registrarAuto(ligar) {
  try {
    navigator.mediaSession.setActionHandler('enterpictureinpicture', ligar ? abrirSozinho : null);
  } catch {
    // Chrome sem suporte: o modo manual continua funcionando.
  }
}

async function abrirSozinho() {
  if (!autoLigado || document.pictureInPictureElement) return;
  const tocando = [...document.querySelectorAll('video.html5-main-video')]
    .some((v) => !v.paused && !v.ended);
  if (!tocando) return;
  await alternarPip();
}

function aplicarAuto(valor) {
  const antes = autoLigado;
  autoLigado = Boolean(valor);
  // Se nunca foi ligado, não mexe no que o próprio YouTube registrou.
  if (autoLigado || antes) registrarAuto(autoLigado);
}

chrome.storage.local.get({ auto: false }).then(({ auto }) => aplicarAuto(auto));
chrome.storage.onChanged.addListener((mudancas, area) => {
  if (area === 'local' && mudancas.auto) aplicarAuto(mudancas.auto.newValue);
});

// O YouTube pode registrar as ações dele a cada vídeo; registra de novo ao tocar.
document.addEventListener('playing', () => autoLigado && registrarAuto(true), true);
