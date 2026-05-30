# AGENTS.md

Guidance for AI agents working in the **Linkq** repository.

## Product overview

Linkq is a [Google AI Studio](https://ai.studio/apps/a3eeed8e-716f-4372-aefe-a504ec357161) web application that uses the **Gemini API**. The intended local workflow is a single Node.js full-stack app (typical AI Studio export: React + Vite frontend with server-side or client-side Gemini integration).

## Current repository state

As of setup, this repository may contain **only `README.md`** if the app was linked to GitHub from AI Studio without pushing source. There is no `package.json`, application code, or `.env.local` until the owner exports the app from AI Studio (Download ZIP or GitHub push with full source).

If `package.json` is missing, local dev cannot start. Do not invent application source; ask the user to export from AI Studio.

## Prerequisites

- **Node.js 18+** (Cloud VM ships with Node 22 via nvm)
- **npm** (bundled with Node)
- **`GEMINI_API_KEY`** in `.env.local` at the repo root (not committed; AI Studio does not export secrets)

## Standard commands (after source is present)

See [README.md](./README.md):

```bash
npm install
# set GEMINI_API_KEY in .env.local
npm run dev
```

Typical AI Studio exports use Vite and serve on `http://localhost:5173` or `http://localhost:3000`. Check `package.json` scripts and terminal output for the exact port.

## Services

| Service | Required | Notes |
|---------|----------|-------|
| Linkq dev server (`npm run dev`) | Yes | Single process; no separate backend or database in the README |
| Docker / docker-compose | No | Not used in this repo |
| Database | No | Not referenced |

## Lint / test / build

No lint or test scripts exist until application source is exported. After export, inspect `package.json` for scripts such as `lint`, `test`, `build`, and `preview`. Many AI Studio exports only define `dev`, `build`, and `preview`.

## Cursor Cloud specific instructions

- **Stub repo:** If only `README.md` is present, environment setup is limited to verifying Node/npm. The VM update script runs `npm install` only when `package.json` exists.
- **No setup scripts:** There are no `Makefile`, Docker, devcontainer, or shell bootstrap scripts in the minimal repo layout.
- **Secrets:** `GEMINI_API_KEY` must be provided by the user (Cursor secret or `.env.local`). It is not available in the Cloud Agent environment by default.
- **Export blocker:** The AI Studio app URL requires Google sign-in. Exporting source (ZIP or GitHub push with files) requires the repo owner to authenticate in AI Studio and push/download the full project.
- **Starting dev:** After source and `.env.local` exist, run `npm run dev` in the repo root. Use tmux for long-running dev servers.
- **Hello-world validation:** Once the app runs, open the dev server URL in the browser and perform one core Gemini interaction (e.g. submit a prompt) to confirm API key and UI work end-to-end.
