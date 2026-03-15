# ChatApp

Node.js + Express + Socket.IO chat app with a React (Vite) frontend that can call OpenAI to generate replies.

If the React app is not built yet, the server falls back to a simple HTML UI at `http://localhost:3000`.

## Docs

- `docs/QUICKSTART.md`
- `docs/ARCHITECTURE.md`
- `docs/ENV.md`
- `docs/TROUBLESHOOTING.md`

## Requirements

- Node.js (the project includes `package-lock.json`)
- An OpenAI API key

## Setup

1. Install dependencies:
   - `npm install`

2. Create a `.env` file (copy from `.env.example`):
   - `PORT=3000`
   - `OPENAI_API_KEY=...`
   - `OPENAI_MODEL=gpt-5-nano` (optional)

## Run

### Backend (Express + Socket.IO)

- Dev (auto-reload): `npm run dev`
- Start: `npm start`
  - This command will try to self-bootstrap on first run (install deps + build React) so `http://localhost:3000` serves the React UI.
  - Set `SKIP_BOOTSTRAP=1` to disable self-bootstrap.
  - Set `SKIP_CLIENT_BUILD=1` to skip building the React UI (fallback UI will be used).

Open `http://localhost:3000`.

### Frontend (React / Vite)

- Start the Vite dev server: `npm run client:dev`
  - Open `http://localhost:5173` (Vite proxies `/socket.io` and `/health` to `http://localhost:3000`).

- Build the React app and serve it from Express:
  - `npm run client:build`
  - Refresh `http://localhost:3000`

## Endpoints & events

- `GET /health` -> `{ ok: true, ts: ... }`
- Socket.IO:
  - client emits: `sendmessage` with `{ text, id }`
  - server emits: `message` with `{ text, id }`

## Troubleshooting

- If you see `ENOENT ... src\\frontend\\index.html`, ensure `src/frontend/index.html` exists (this repo includes it).
- If the UI replies with an error, check that `OPENAI_API_KEY` is set in `.env`.
