# WhaleEye v20.3 (Full, Northflank-ready)

Services:
- **backend**: FastAPI
  - `/health`, `/api/signals`, `/api/exchanges`
  - Paper trading: `/api/paper/*`
  - Risk: `POST /api/position-size`
  - Alerts: `POST /api/alert` (Telegram relay)
- **frontend**: React (Nginx)
  - Signal cards (with mini sparkline), leaderboard, markets, position-size tool, paper trade panel

## Run locally
```bash
docker compose up --build
# Frontend → http://localhost:3000
# Backend  → http://localhost:8000/health
```

## Env (backend)
- `RISK_PER_TRADE` (default 0.02)
- `LEVERAGE` (default 5)
- `CORS_ORIGINS` (default *)
- `USE_CCXT` (default false; set true to list real markets)
- Optional: `MEXC_API_KEY`, `MEXC_API_SECRET`
- Optional: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`

## Northflank
- Create Docker Compose service (path `/docker-compose.yml`)
- Expose: backend 8000 HTTP; frontend 3000 HTTP
- Frontend env: `REACT_APP_API_URL=https://<backend>.code.run` if backend exposed
