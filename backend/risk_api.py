from fastapi import APIRouter
from pydantic import BaseModel
from .risk import position_size

router = APIRouter(prefix="/api", tags=["risk"])

class SizeReq(BaseModel):
    account_equity: float
    entry: float
    stop: float

@router.post("/position-size")
def calc_size(req: SizeReq):
    return position_size(req.account_equity, req.entry, req.stop)
