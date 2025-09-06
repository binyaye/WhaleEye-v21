from pydantic import BaseModel
from typing import Literal, Optional, List
from datetime import datetime

Side = Literal["LONG","SHORT"]
Mode = Literal["MARKET","LIMIT"]

class PaperOrder(BaseModel):
    id: str
    pair: str
    side: Side
    mode: Mode = "MARKET"
    qty: float
    entry: float
    stop: float
    tps: List[float] = []
    status: Literal["OPEN","FILLED","CANCELLED","CLOSED"] = "OPEN"
    opened_at: datetime
    closed_at: Optional[datetime] = None
    pnl: float = 0.0
    notes: str = ""

class ExecuteRequest(BaseModel):
    pair: str
    side: Side
    qty: float
    entry: float
    stop: float
    tps: List[float] = []
    mode: Mode = "MARKET"
    notes: str = ""

class CancelRequest(BaseModel):
    id: str
