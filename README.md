# BidPulse AI — Grant & RFP Response Automation Platform

Zero-backend, zero-API-key client-side demo built with React, Vite, TypeScript, Tailwind CSS, `lucide-react`, and `react-router-dom` (`HashRouter`).

All synthetic data, deterministic AI agents (Agent A Extractor & Agent B Matcher/Drafter), readiness scoring, human approval gates, audit logs, and the 6-case AI evaluation harness run completely in the browser and persist to `localStorage` with `try/catch` protection and a 30-day TTL.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm install
npm run build
```

The static production bundle is emitted to `dist/`.

## Static Deployment (GitHub Pages / Vercel / Netlify)

Because routing uses `HashRouter`, all 12 routes (`/`, `/app`, `/features`, `/demo-user`, `/demo-admin`, `/admin`, `/data`, `/security`, `/architecture`, `/presentation`, `/pitchdeck`, `/audit`) work cleanly on static hosting without rewrite rules.

### GitHub Pages

```bash
npm install
npm run build
npx gh-pages -d dist
```

(If hosting under a repository subpath like `https://<user>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.ts` before building.)

### Vercel

```bash
npm install -g vercel
npm run build
vercel --prod
```

## Key Routes

- `/#/` — Landing page, metrics, launch post, 3-channel plan, first-100-customers plan
- `/#/app` — Interactive 3-step workspace (Extract, Match EV-*, Score, <=150w Draft, Approve, Pipeline, Export MD/JSON)
- `/#/features` — Verifiable F1–F8 feature claims matrix
- `/#/demo-user` & `/#/demo-admin` — One-click role presets
- `/#/admin` — Go threshold slider (60–90), role switcher, strict citations, export all JSON, reset
- `/#/data` — Data model counts, source lineage, EV-101–EV-110 table, 30-day TTL, one-click deletion
- `/#/security` — 4-role RBAC matrix, input sanitization, zero-secrets policy
- `/#/architecture` — Visual 5-stage AI harness flow
- `/#/presentation` — 4 executive slide cards
- `/#/pitchdeck` — Unit economics, 5-year US$100M Projection, and expansion roadmap
- `/#/audit` — Live audit log, Responsible AI note, and 6-case AI evaluation runner
