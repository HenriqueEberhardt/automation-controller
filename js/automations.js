// Aba "Automações": carregar e controlar as automações.
window.App = window.App || {};

App.automations = (() => {
  async function load() {
    // TODO: const data = await App.api.listAutomations(); render(data);
  }

  function render(list) {
    // TODO: desenhar os cards dentro de #automations-list
  }

  return { load, render };
})();
