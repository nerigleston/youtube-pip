async function avisar(tabId, erro) {
  await chrome.action.setBadgeText({ tabId, text: erro ? '!' : '' });
  await chrome.action.setTitle({ tabId, title: erro || 'Abrir/fechar Picture-in-Picture' });
}

chrome.action.onClicked.addListener(async (tab) => {
  let erro;
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['pip.js'],
    });
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => alternarPip(), // definida em pip.js
    });
    erro = result;
  } catch (e) {
    erro = e.message; // páginas chrome:// e a Chrome Web Store não aceitam scripts
  }
  await avisar(tab.id, erro).catch(() => {}); // a aba pode ter sido fechada
});

// Opção no menu do botão direito do ícone.
async function criarMenu() {
  const { auto } = await chrome.storage.local.get({ auto: false });
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: 'auto',
    type: 'checkbox',
    title: 'PiP automático ao trocar de aba',
    contexts: ['action'],
    checked: auto,
  });
}

chrome.runtime.onInstalled.addListener(criarMenu);
chrome.runtime.onStartup.addListener(criarMenu);
chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === 'auto') chrome.storage.local.set({ auto: info.checked });
});
