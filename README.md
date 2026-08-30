# FINWISE — AI Financial Twin

A demo app that builds a "financial twin" from your accounts or bank
statement, then lets you simulate a spending decision by forking your
finances into two projected futures (buy vs. don't buy).

```
finwise/
  backend/    Node.js + Express API (auth, accounts, statements, twin, simulator)
  frontend/   Static HTML/CSS/JS client that talks to the backend
```

## Quick start (do this every time you pull new changes)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env      # Mac/Linux
# or on Windows PowerShell:
# Copy-Item .env.example .env
```

Open the new `.env` file and set `JWT_SECRET` to your own long random
string — **do not** use the placeholder value, and never commit your real
`.env` (it's already git-ignored).

```bash
npm start
```

You should see `FINWISE backend listening on http://localhost:4000`.
Leave this running in its own terminal.

### 2. Frontend

The frontend is a single static file — no build step needed.

- Open `frontend/index.html` directly in your browser, **or**
- Right-click it in VS Code and choose "Open with Live Server" (if you
  have that extension installed)

The backend must be running on `localhost:4000` for the page to work —
it calls that address directly.

### 3. Using the app

1. Register or log in from the box in the top nav (this creates a real
   account in your **local** backend — each teammate's data is separate
   and only exists on their own machine)
2. Connect a mock source (bank/card/investments/loans) and/or upload a
   sample bank statement CSV under "Connect"
3. Click "Build my financial twin" to fetch your snapshot from the API
4. Use the sliders under "Simulate" to compare outcomes for a decision

## Notes for the team

- Everyone runs their **own** local backend and local database
  (`backend/src/data/db.json`, git-ignored) — there's no shared server
  yet, so accounts and data don't sync between teammates.
- Full API reference (endpoints, request/response shapes, example
  `curl` calls) lives in [`backend/README.md`](backend/README.md).
- If you want one shared backend everyone can hit instead of running it
  locally, that's a deployment step (e.g. Render, Railway, Fly.io) —
  not set up yet.
