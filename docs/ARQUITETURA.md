# Arquitetura

Interface (index.html + css + js)  →  API FastAPI (backend/routers)  →  Dados (backend/data)

- **Interface:** abas Automações, Execuções, Erros e Configurações. Cada aba tem seu módulo em `js/`.
- **API (Python/FastAPI):** `GET /api/automations`, `POST /api/automations/{id}/run`, `POST /api/automations/{id}/pause`,
  `GET /api/errors`, `PATCH /api/errors/{id}`, `POST /api/errors/{id}/retry`.
  Documentação interativa automática em `/docs`.
- **Dados:** hoje em memória (`backend/data/store.py`). Substitua por um banco.
- **Executor:** quando uma automação falhar, registre um erro em `errors` com o formato descrito em `js/errors.js`.

Módulos do front-end usam o namespace global `App` (sem build, funciona abrindo o index.html).
