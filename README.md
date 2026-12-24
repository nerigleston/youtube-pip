# YouTube PiP

Extensão do Chrome que abre o vídeo do YouTube em janela flutuante (Picture-in-Picture).

## Instalar

1. Baixe o projeto em **Code > Download ZIP** e descompacte, ou clone:
   ```bash
   git clone https://github.com/nerigleston/youtube-pip.git
   ```
2. Abra `chrome://extensions` e ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta `youtube-pip`.
4. Recarregue as abas do YouTube que já estavam abertas.

## Usar

- **Manual:** botão na barra do player, ícone da extensão ou `Alt+P` (`Option+P` no Mac). O ícone e o atalho também funcionam em outros sites.
- **Automático:** clique com o botão direito no ícone e marque **PiP automático ao trocar de aba**. Vem desligado.

O automático precisa do Chrome 134 ou mais novo e só abre com o vídeo tocando e com som. O Chrome pode pedir permissão na primeira vez.

Se o automático não abrir, clique no ícone à esquerda do endereço do YouTube e confira se o Picture-in-Picture automático está permitido.

## Permissões e privacidade

A extensão não coleta nem envia dados.

| Permissão | Uso |
|---|---|
| Acesso a `www.youtube.com` | Colocar o botão no player e ativar o modo automático |
| `activeTab` e `scripting` | Abrir o PiP na aba atual pelo ícone ou atalho |
| `storage` | Guardar se o automático está ligado |
| `contextMenus` | Mostrar a opção no menu do ícone |

## Limitações

- Vídeos dentro de iframe, como um YouTube incorporado em outro site, não funcionam.
- Se o YouTube mudar o layout do player, o botão pode sumir até os seletores de `botao.js` serem ajustados.

## Arquivos

- `pip.js`: abre e fecha o PiP
- `botao.js`: botão na barra do player
- `auto.js`: modo automático
- `background.js`: clique no ícone e menu de opções
