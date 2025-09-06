from typing import List, Dict
from .config import settings
try:
    import ccxt  # type: ignore
except Exception:
    ccxt = None

class MarketInfo(Dict[str, str]):
    pass

def list_demo_markets() -> List[MarketInfo]:
    return [
        {"exchange": "MEXC", "symbol": "BTC/USDT", "type": "swap"},
        {"exchange": "MEXC", "symbol": "ETH/USDT", "type": "swap"},
        {"exchange": "BYBIT", "symbol": "BTC/USDT", "type": "swap"},
        {"exchange": "BYBIT", "symbol": "SOL/USDT", "type": "swap"},
    ]

def list_markets() -> List[MarketInfo]:
    if not settings.use_ccxt or not ccxt:
        return list_demo_markets()
    out: List[MarketInfo] = []
    for exid in ["mexc", "bybit"]:
        try:
            ex_class = getattr(ccxt, exid)
            ex = ex_class({"enableRateLimit": True})
            ex.load_markets()
            for sym, m in ex.markets.items():
                if not m.get("active", True): continue
                q = (m.get("quote") or "").upper()
                if q not in ("USDT","USDC","USD"): continue
                if m.get("swap") or m.get("spot"):
                    out.append({"exchange": exid.upper(), "symbol": sym, "type": "swap" if m.get("swap") else "spot"})
        except Exception:
            continue
    return out
