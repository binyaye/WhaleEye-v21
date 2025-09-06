from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .signals import router as signals_router
from .routes import api as api_router
from .risk_api import router as risk_router
from .alerts import router as alerts_router

app = FastAPI(title="WhaleEye v20 Backend", version="20.3.0")

origins = ["*"] if settings.cors_origins == "*" else [o.strip() for o in settings.cors_origins.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok", "version": "v20.3"}

app.include_router(signals_router)
app.include_router(api_router)
app.include_router(risk_router)
app.include_router(alerts_router)

@app.get("/api/ping")
def ping():
    return {"pong": True}
