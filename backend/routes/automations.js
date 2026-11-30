const router = require('express').Router();
const { automations } = require('../data/store');

router.get('/', (req, res) => res.json(automations));

router.post('/:id/run', (req, res) => {
  const a = automations.find(x => x.id === +req.params.id);
  if (!a) return res.status(404).json({ error: 'Automação não encontrada' });
  a.last_run = new Date().toISOString(); // TODO: disparar a automação de verdade
  res.json(a);
});

router.post('/:id/pause', (req, res) => {
  const a = automations.find(x => x.id === +req.params.id);
  if (!a) return res.status(404).json({ error: 'Automação não encontrada' });
  a.status = a.status === 'paused' ? 'active' : 'paused';
  res.json(a);
});

module.exports = router;
