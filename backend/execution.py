import uuid
from datetime import datetime
from typing import Dict, List
from .orders import PaperOrder, ExecuteRequest, CancelRequest

LEDGER: Dict[str, PaperOrder] = {}

def _now() -> datetime:
    return datetime.utcnow()

def paper_execute(req: ExecuteRequest) -> PaperOrder:
    oid = uuid.uuid4().hex[:12]
    order = PaperOrder(
        id=oid, pair=req.pair, side=req.side, mode=req.mode,
        qty=max(0.0, float(req.qty)), entry=float(req.entry),
        stop=float(req.stop), tps=[float(x) for x in req.tps],
        opened_at=_now(), notes=req.notes
    )
    if req.mode == "MARKET":
        order.status = "FILLED"
    LEDGER[oid] = order
    return order

def paper_cancel(req: CancelRequest) -> bool:
    o = LEDGER.get(req.id)
    if not o: return False
    if o.status in ("CLOSED","CANCELLED"): return False
    o.status = "CANCELLED"; o.closed_at = _now()
    return True

def paper_list() -> List[PaperOrder]:
    return sorted(LEDGER.values(), key=lambda x: x.opened_at, reverse=True)

def paper_mark_closed(oid: str, pnl: float = 0.0) -> bool:
    o = LEDGER.get(oid)
    if not o: return False
    o.status = "CLOSED"; o.closed_at = _now(); o.pnl = float(pnl)
    return True
