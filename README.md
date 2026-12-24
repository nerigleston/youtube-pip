# YouTube PiP

Extensão do Chrome que abre o vídeo do YouTube em janela flutuante (Picture-in-Picture).

## Instalar

1. Abra `chrome://extensions` e ligue o **Modo do desenvolvedor**.
2. Clique em **Carregar sem compactação** e escolha esta pasta.
3. Recarregue as abas do YouTube que já estavam abertas.

## Usar

- **Manual:** botão na barra do player, ícone da extensão ou `Alt+P` (`Option+P` no Mac). O ícone e o atalho também funcionam em outros sites.
- **Automático:** clique com o botão direito no ícone e marque **PiP automático ao trocar de aba**. Vem desligado.

O automático precisa do Chrome 134 ou mais novo e só abre com o vídeo tocando e com som. O Chrome pode pedir permissão na primeira vez.

## Arquivos

- `pip.js`: abre e fecha o PiP
- `botao.js`: botão na barra do player
- `auto.js`: modo automático
- `background.js`: clique no ícone e menu de opções
