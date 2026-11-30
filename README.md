# Painel de Automações

## Rodar com o backend (Python 3.9+)
```
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Acesse http://localhost:8000 (documentação da API em http://localhost:8000/docs).

## Estrutura
```
painel-automacoes/
├── index.html
├── assets/favicon.svg
├── css/styles.css
├── js/
│   ├── api.js          # chamadas ao backend
│   ├── automations.js  # aba Automações
│   ├── errors.js       # aba Erros (a desenvolver)
│   └── app.js          # abas e inicialização
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── routers/automations.py
│   ├── routers/errors.py
│   └── data/store.py
└── docs/ARQUITETURA.md
```
