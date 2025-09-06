from .config import settings

def position_size(account_equity: float, entry: float, stop: float) -> dict:
    if entry <= 0 or stop <= 0 or entry == stop:
        return {"qty": 0.0, "notional": 0.0, "risk": 0.0}
    risk_perc = settings.risk_per_trade
    risk_amount = account_equity * risk_perc
    per_unit_risk = abs(entry - stop)
    qty = (risk_amount / per_unit_risk) * settings.leverage
    return {
        "qty": round(qty, 6),
        "notional": round(qty * entry, 2),
        "risk": round(risk_amount, 2),
    }
