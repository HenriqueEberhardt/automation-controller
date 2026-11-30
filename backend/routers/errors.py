from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from data.store import errors

router = APIRouter(prefix="/api/errors", tags=["errors"])


class ErrorUpdate(BaseModel):
    status: str  # "open" ou "resolved"


def _get(error_id: int) -> dict:
    for e in errors:
        if e["id"] == error_id:
            return e
    raise HTTPException(status_code=404, detail="Erro não encontrado")


@router.get("")
def list_errors(
    automation_id: Optional[int] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
):
    return [
        e for e in errors
        if (automation_id is None or e["automation_id"] == automation_id)
        and (not severity or e["severity"] == severity)
        and (not status or e["status"] == status)
    ]


@router.patch("/{error_id}")
def update_error(error_id: int, body: ErrorUpdate):
    e = _get(error_id)
    e["status"] = body.status
    return e


@router.post("/{error_id}/retry")
def retry_error(error_id: int):
    _get(error_id)
    # TODO: reexecutar a automação que gerou o erro
    return {"ok": True}
