// Servidor mínimo: entrega a página e expõe a API (dados em memória, para começar).
const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());

app.use('/api/automations', require('./routes/automations'));
app.use('/api/errors', require('./routes/errors'));

// Arquivos da página (index.html, css, js, assets)
app.use(express.static(path.join(__dirname, '..')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Painel em http://localhost:${PORT}`));
