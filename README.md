# Gokul G — Digital Marketing Portfolio

Live URL: **`https://gokulkadakkal.github.io/portfolio/`**

## Architecture
- `index.html` — Pure public portfolio (no admin controls, no empty gallery placeholders, no frontend passwords)
- `styles.css` — Dark navy SaaS design system (`#0B1120` / `#111827` / `#1E293B` / `#3B82F6` / `#22D3EE`, Plus Jakarta Sans + Inter)
- `data.js` — Clean public portfolio data (no PINs, no credentials, no confidential client names)
- `app.js` — Public interactivity (EN/ML toggle, mobile menu, case study filters & comparison chart, case study detail modal, gallery lightbox, scroll reveal)
- `insights.html` — Dedicated Marketing Insights page (live Google News RSS feed via `rss2json` with curated fallback notes)
- `admin.html` / `admin.js` — Separate unlinked local `data.js` content builder (**not** authenticated; see Security Note below)
- `assets/gokul-dp.jpg` — Profile portrait
- `assets/Gokul_G_CV.pdf` — Direct downloadable CV PDF
- `images/` — Approved Scilinta Canva creatives

## Security & Backend Limitation
GitHub Pages is a **static file host** with no backend authentication or database. Frontend passwords/PINs do **not** provide real security, so the old hardcoded PIN (`2027`) has been removed from `data.js`. To edit content permanently without touching code or to accept private inquiries securely, connect a backend such as Firebase Auth + Firestore, Supabase, or a serverless form API.

## GitHub Pages Deployment Steps
1. Push all files to the `main` branch of `gokulkadakkal/portfolio`.
2. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
3. Wait 1–2 minutes for the build to complete at `https://gokulkadakkal.github.io/portfolio/`.
4. All asset links use relative paths (`styles.css`, `assets/...`, `images/...`, `insights.html`) so everything works cleanly under `/portfolio/`.
