"""Armazenamento em memória. Troque por um banco (SQLite, Postgres...) quando precisar."""
from datetime import datetime, timezone

def _now() -> str:
    return datetime.now(timezone.utc).isoformat()

automations = [
    {"id": 1, "name": "Backup diário", "status": "active", "last_run": _now()},
    {"id": 2, "name": "Envio de relatório", "status": "active", "last_run": None},
]

errors = [
    {
        "id": 1,
        "automation_id": 1,
        "automation_name": "Backup diário",
        "severity": "error",  # critical | error | warning
        "message": "Falha ao conectar no destino do backup",
        "code": "ECONNREFUSED",
        "stack": "ConnectionRefusedError: [Errno 111] Connection refused\n    at ...",
        "occurred_at": _now(),
        "status": "open",  # open | resolved
    }
]
