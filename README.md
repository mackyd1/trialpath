# TrialPath

Product-led growth demo: a guided React trial that takes a user from sign-up to publishing their **first real-time message**, with NestJS APIs, Redis as the message bus, and a simple funnel dashboard.

Built to practice SaaS onboarding / PLG journeys (inspired by Solace Cloud–style trial → first result).

## Stack

- **Web:** React + TypeScript (Vite)
- **API:** NestJS (TypeScript) — REST
- **Bus:** Redis pub/sub
- **Ops:** Docker Compose

## Quick start

```bash
docker compose up --build
```

- App: http://localhost:5173  
- API: http://localhost:3001  
- Funnel: http://localhost:5173/funnel  

Without Docker (three terminals):

```bash
# Redis must be running locally on 6379
cd api && npm install && npm run start:dev
cd web && npm install && npm run dev
```

## Journey

1. Start trial → create session  
2. Connect → join message channel  
3. Publish → first real-time message via Redis  
4. Success → mark funnel complete  
5. Funnel page → drop-off counts  

## API

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/trial` | Start trial session |
| `POST` | `/trial/:id/connect` | Mark connected |
| `POST` | `/trial/:id/publish` | Publish first message |
| `GET`  | `/trial/:id` | Session + messages |
| `GET`  | `/funnel` | Aggregated funnel events |
| `GET`  | `/health` | Health check |

## License

MIT
