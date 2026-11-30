// Aba "Erros": a forma de exibir os erros é por sua conta.
// Os pontos de entrada já estão prontos; preencha os TODOs.
//
// Formato esperado de um erro:
// { id, automation_id, automation_name, severity: 'critical'|'error'|'warning',
//   message, code, stack, occurred_at, status: 'open'|'resolved' }
window.App = window.App || {};

App.errors = (() => {
  const els = {
    list:     document.getElementById('errors-list'),
    badge:    document.getElementById('errors-badge'),
    template: document.getElementById('error-item-template'),
    countOpen:     document.getElementById('count-open'),
    count24h:      document.getElementById('count-24h'),
    countResolved: document.getElementById('count-resolved'),
    filters: {
      automation: document.getElementById('filter-automation'),
      severity:   document.getElementById('filter-severity'),
      status:     document.getElementById('filter-status'),
      search:     document.getElementById('filter-search'),
    },
  };

  let all = []; // todos os erros carregados

  async function load() {
    // TODO: all = await App.api.listErrors(); refresh();
  }

  function getFiltered() {
    // TODO: aplicar os filtros de els.filters sobre `all`
    return all;
  }

  function render(items) {
    // TODO: para cada erro, clonar els.template.content, preencher os
    // campos [data-role] e anexar em els.list
    els.list.replaceChildren();
  }

  function updateSummary() {
    // TODO: preencher countOpen, count24h, countResolved e o badge do menu
  }

  function refresh() {
    render(getFiltered());
    updateSummary();
  }

  function bindEvents() {
    Object.values(els.filters).forEach(el => {
      el.addEventListener('input', refresh);
    });
    els.list.addEventListener('click', (e) => {
      const action = e.target.closest('[data-action]')?.dataset.action;
      if (!action) return;
      // TODO: 'details' (mostrar stack), 'retry', 'resolve'
    });
  }

  bindEvents();
  return { load, refresh };
})();
