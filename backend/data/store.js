// Armazenamento em memória. Troque por um banco (SQLite, Postgres...) quando precisar.
const automations = [
  { id: 1, name: 'Backup diário', status: 'active', last_run: new Date().toISOString() },
  { id: 2, name: 'Envio de relatório', status: 'active', last_run: null },
];

const errors = [
  { id: 1, automation_id: 1, automation_name: 'Backup diário', severity: 'error',
    message: 'Falha ao conectar no destino do backup', code: 'ECONNREFUSED',
    stack: 'Error: connect ECONNREFUSED 10.0.0.5:22\n    at ...',
    occurred_at: new Date().toISOString(), status: 'open' },
];

module.exports = { automations, errors };
