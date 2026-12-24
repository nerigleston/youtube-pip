// Roda dentro da página. Devolve null se deu certo ou a mensagem de erro.
async function alternarPip() {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
      return null;
    }

    const doYoutube = [...document.querySelectorAll('video.html5-main-video')];
    const candidatos = doYoutube.length ? doYoutube : [...document.querySelectorAll('video')];
    const area = (v) => v.clientWidth * v.clientHeight;

    // Prefere o vídeo que está tocando; no empate, o maior.
    const [video] = candidatos
      .filter((v) => v.readyState > 0)
      .sort((a, b) => a.paused - b.paused || area(b) - area(a));

    if (!video) return 'Nenhum vídeo carregado nesta página';
    await video.requestPictureInPicture();
    return null;
  } catch (e) {
    return e.message;
  }
}
