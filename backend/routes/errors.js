const router = require('express').Router();
const { errors } = require('../data/store');

router.get('/', (req, res) => {
  const { automation_id, severity, status } = req.query;
  res.json(errors.filter(e =>
    (!automation_id || e.automation_id === +automation_id) &&
    (!severity || e.severity === severity) &&
    (!status || e.status === status)
  ));
});

router.patch('/:id', (req, res) => {
  const e = errors.find(x => x.id === +req.params.id);
  if (!e) return res.status(404).json({ error: 'Erro não encontrado' });
  Object.assign(e, req.body);
  res.json(e);
});

router.post('/:id/retry', (req, res) => {
  // TODO: reexecutar a automação que gerou o erro
  res.json({ ok: true });
});

module.exports = router;
