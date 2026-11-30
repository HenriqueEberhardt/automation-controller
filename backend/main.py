"""Servidor: entrega a página e expõe a API.

Rodar (dentro da pasta backend):
    uvicorn main:app --reload
"""
from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from routers import automations, errors

ROOT = Path(__file__).resolve().parent.parent  # pasta da página

app = FastAPI(title="Painel de Automações")
app.include_router(automations.router)
app.include_router(errors.router)

# Só estas pastas são públicas (o código do backend não é exposto).
for folder in ("css", "js", "assets"):
    app.mount(f"/{folder}", StaticFiles(directory=ROOT / folder), name=folder)


@app.get("/")
def index():
    return FileResponse(ROOT / "index.html")
