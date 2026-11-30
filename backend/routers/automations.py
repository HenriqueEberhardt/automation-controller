from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from data.store import automations

router = APIRouter(prefix="/api/automations", tags=["automations"])


def _get(automation_id: int) -> dict:
    for a in automations:
        if a["id"] == automation_id:
            return a
    raise HTTPException(status_code=404, detail="Automação não encontrada")


@router.get("")
def list_automations():
    return automations


@router.post("/{automation_id}/run")
def run_automation(automation_id: int):
    a = _get(automation_id)
    a["last_run"] = datetime.now(timezone.utc).isoformat()  # TODO: disparar a automação de verdade
    return a


@router.post("/{automation_id}/pause")
def toggle_pause(automation_id: int):
    a = _get(automation_id)
    a["status"] = "active" if a["status"] == "paused" else "paused"
    return a
