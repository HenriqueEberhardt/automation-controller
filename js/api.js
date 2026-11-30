// Camada de comunicação com o backend. Troque BASE_URL se a API estiver em outro endereço.
window.App = window.App || {};

App.api = (() => {
  const BASE_URL = '/api';

  async function request(path, options = {}) {
    const res = await fetch(BASE_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) throw new Error(`Falha na requisição (${res.status}) em ${path}`);
    return res.json();
  }

  return {
    listAutomations: () => request('/automations'),
    runAutomation:   (id) => request(`/automations/${id}/run`, { method: 'POST' }),
    pauseAutomation: (id) => request(`/automations/${id}/pause`, { method: 'POST' }),

    listErrors:   (params = {}) => request('/errors?' + new URLSearchParams(params)),
    resolveError: (id) => request(`/errors/${id}`, { method: 'PATCH', body: JSON.stringify({ status: 'resolved' }) }),
    retryError:   (id) => request(`/errors/${id}/retry`, { method: 'POST' }),
  };
})();
