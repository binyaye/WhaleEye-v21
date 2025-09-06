from pydantic import BaseModel
from typing import List, Optional, Literal

Side = Literal["LONG", "SHORT"]

class Signal(BaseModel):
    pair: str
    side: Side
    score: float
    prob: float
    trigger: Optional[float] = None
    stop: Optional[float] = None
    tp: Optional[list[float]] = None
    tags: List[str] = []
