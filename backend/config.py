import os
from pydantic import BaseModel

class Settings(BaseModel):
    env: str = os.getenv("ENV", "production")
    risk_per_trade: float = float(os.getenv("RISK_PER_TRADE", "0.02"))
    leverage: int = int(os.getenv("LEVERAGE", "5"))
    cors_origins: str = os.getenv("CORS_ORIGINS", "*")
    mexc_key: str = os.getenv("MEXC_API_KEY", "")
    mexc_secret: str = os.getenv("MEXC_API_SECRET", "")
    telegram_token: str = os.getenv("TELEGRAM_BOT_TOKEN", "")
    telegram_chat_id: str = os.getenv("TELEGRAM_CHAT_ID", "")
    use_ccxt: bool = os.getenv("USE_CCXT", "false").lower() == "true"

settings = Settings()
