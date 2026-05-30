# AGENTS.md

Guidance for AI agents working in the **Linkq** repository.

## Product overview

Linkq is a premium **digital business card** builder: Vite + React (TypeScript) with bilingual EN/AR (RTL/LTR), 15 CSS theme layouts, live QR generation, PDF export, vCard download, drag-and-drop form fields, and a 7-phase GSAP ScrollTrigger cinematic scroll journey.

## Prerequisites

- **Node.js 18+**
- **npm**

No API keys required for local development (Gemini/README steps are legacy AI Studio scaffold text).

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Architecture

| Area | Location |
|------|----------|
| Entry | `src/main.tsx`, `index.html` (GSAP + ScrollTrigger + Flip via CDN) |
| App logic | `src/App.tsx` |
| Styles + 15 themes | `src/index.css`, `src/themes.css` |
| Card UI | `src/components/BusinessCard.tsx` |
| GSAP journey | `src/hooks/useGsapJourney.ts` |
| i18n | `src/i18n.ts` |
| PDF / vCard | `src/utils/pdfExport.ts`, `src/utils/vcard.ts` |

Dependencies: `html-to-image`, `jspdf`, `qrcode`; GSAP loaded from CDN in `index.html`.

## Cursor Cloud specific instructions

- **Dev server:** Run `npm run dev` in tmux; default port **5173**.
- **Update script:** `npm install` (see VM environment config).
- **No Docker or database.**
- **Hello-world validation:** Open the app, toggle Arabic (RTL), switch a theme (e.g. Egypt Landmarks), edit a field, confirm QR updates, export PDF and download vCard.
- **GSAP:** Requires CDN scripts in `index.html` before the Vite bundle; do not remove them when editing the HTML shell.
