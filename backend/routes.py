from fastapi import APIRouter
from typing import Dict
from .config import settings
from .connectors import list_markets
from .orders import ExecuteRequest, CancelRequest
from .execution import paper_execute, paper_cancel, paper_list, paper_mark_closed

api = APIRouter(prefix="/api", tags=["api"])

@api.get("/exchanges")
def get_exchanges() -> Dict:
    return {"markets": list_markets(), "env": settings.env}

@api.post("/paper/execute")
def execute_paper(req: ExecuteRequest):
    return paper_execute(req)

@api.post("/paper/cancel")
def cancel_paper(req: CancelRequest):
    return {"ok": paper_cancel(req)}

@api.get("/paper/trades")
def trades_paper():
    return {"trades": [o.dict() for o in paper_list()]}

@api.post("/paper/close/{oid}")
def close_paper(oid: str, pnl: float = 0.0):
    return {"ok": paper_mark_closed(oid, pnl)}
