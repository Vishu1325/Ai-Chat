# Architecture

## High level

- **Backend**: Express + Socket.IO (`src/`)
- **Frontend**: React + Vite (`client/`)
- **AI**: OpenAI Responses API (`src/services/openai.service.js`)

## Request flow (Socket.IO)

1. Browser connects to Socket.IO on the same origin.
2. Client emits `sendmessage` with `{ text, id }`.
3. Server calls OpenAI and emits `message` back with `{ text, id }`.

## Frontend serving

When you open `http://localhost:3000`:

- If `client/dist/` exists, Express serves the built React app.
- Otherwise, Express serves the fallback single-file UI at `src/frontend/index.html`.

