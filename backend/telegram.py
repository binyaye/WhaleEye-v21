import requests
from .config import settings

def send_telegram(text: str) -> bool:
    if not settings.telegram_token or not settings.telegram_chat_id:
        return False
    url = f"https://api.telegram.org/bot{settings.telegram_token}/sendMessage"
    try:
        r = requests.post(url, json={"chat_id": settings.telegram_chat_id, "text": text})
        return r.status_code == 200
    except Exception:
        return False
