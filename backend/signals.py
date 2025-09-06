from typing import List
from fastapi import APIRouter
from .models import Signal
from .sniffer import whale_cluster_hint, retail_fomo_penalty

router = APIRouter(prefix="/api", tags=["signals"])

def fake_price(pair: str) -> float:
    return {"BTC/USDT": 27500, "ETH/USDT": 1680}.get(pair, 1.0)

def ema(prices: list[float], span: int) -> float:
    if not prices: return 0.0
    k = 2/(span+1)
    e = prices[0]
    for p in prices[1:]:
        e = p*k + e*(1-k)
    return e

def score_signal(pair: str, side: str) -> tuple[float, float, list[str]]:
    px_series = [fake_price(pair) * (1.0 + i*0.0005) for i in range(60)]
    last = px_series[-1]; e26 = ema(px_series, 26)
    mom = (last - px_series[-6]) / px_series[-6] if px_series[-6] else 0.0
    base_score = 4.0
    if side == "LONG":
        base_score += 3.0 if last > e26 else 0.0
        base_score += 2.0 if mom > 0 else 0.0
    else:
        base_score += 3.0 if last < e26 else 0.0
        base_score += 2.0 if mom < 0 else 0.0

    tags = []
    if abs(mom) > 0.01: tags.append("Momentum")
    if (side == "LONG" and last > e26) or (side == "SHORT" and last < e26):
        tags.append("EMA26x")

    base_score += whale_cluster_hint(pair)
    base_score += retail_fomo_penalty(pair)

    import math
    prob = 1.0/(1.0 + math.e**(-(base_score - 5.0)/1.45))
    return round(base_score,2), round(prob,3), tags

def build_signal(pair: str, side: str) -> Signal:
    price = fake_price(pair)
    if side == "LONG":
        trigger = round(price * 1.002, 2)
        stop    = round(price * 0.987, 2)
        tps     = [round(trigger * f, 2) for f in [1.025, 1.05, 1.10]]
    else:
        trigger = round(price * 0.998, 2)
        stop    = round(price * 1.013, 2)
        tps     = [round(trigger * f, 2) for f in [0.975, 0.95, 0.90]]

    score, prob, tags = score_signal(pair, side)
    return Signal(pair=pair, side=side, score=score, prob=prob, trigger=trigger, stop=stop, tp=tps, tags=tags)

@router.get("/signals", response_model=dict)
def get_signals():
    pairs = ["BTC/USDT", "ETH/USDT"]
    out: List[Signal] = []
    for p in pairs:
        out.append(build_signal(p, "LONG"))
        out.append(build_signal(p, "SHORT"))
    best_by_pair = {}
    for s in out:
        if s.pair not in best_by_pair or (s.score, s.prob) > (best_by_pair[s.pair].score, best_by_pair[s.pair].prob):
            best_by_pair[s.pair] = s
    best = list(best_by_pair.values())
    best.sort(key=lambda x: (x.score, x.prob), reverse=True)
    return {"signals": [s.dict() for s in best[:6]]}
