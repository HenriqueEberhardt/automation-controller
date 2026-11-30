// Ponto de entrada: troca de abas e carregamento inicial.
window.App = window.App || {};

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

function showTab(name) {
  tabs.forEach(t => {
    const on = t.dataset.tab === name;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
  });
  panels.forEach(p => p.classList.toggle('is-active', p.id === `tab-${name}`));
  history.replaceState(null, '', `#${name}`);
}

tabs.forEach(t => t.addEventListener('click', () => showTab(t.dataset.tab)));
showTab(location.hash.slice(1) || 'automacoes');

App.automations.load();
App.errors.load();
