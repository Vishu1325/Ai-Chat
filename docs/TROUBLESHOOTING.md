# Troubleshooting

## `npm start` is slow on first run

On the first run, `npm start` may install dependencies and build the React frontend so `http://localhost:3000` serves the React UI.

You can disable this behavior:

- `SKIP_BOOTSTRAP=1 npm start`
- `SKIP_CLIENT_BUILD=1 npm start`

## UI loads, but AI replies fail

Set `OPENAI_API_KEY` in `.env`.

## Port already in use

Change `PORT` in `.env` (or stop the other process).

