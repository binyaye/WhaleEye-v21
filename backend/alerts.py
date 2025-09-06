from fastapi import APIRouter
from pydantic import BaseModel
from .telegram import send_telegram

router = APIRouter(prefix="/api", tags=["alerts"])

class AlertMsg(BaseModel):
    text: str

@router.post("/alert")
def send_alert(msg: AlertMsg):
    ok = send_telegram(msg.text)
    return {"ok": ok}
