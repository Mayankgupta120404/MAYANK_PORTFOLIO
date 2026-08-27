# Mayank Gupta — Portfolio

A production-ready personal portfolio built for **Data / Business / Product Analyst** roles. Content and design were derived from resume + LinkedIn data, rewritten into achievement-driven copy, and paired with an analytical, dashboard-inspired visual identity — not a generic AI-template look.

## Role classification & reasoning

- **Primary role:** Data Analyst / Business Analyst (with Product Analyst crossover)
- **Seniority:** Junior — final-year undergraduate, pre-full-time, internship + case-study track record
- **Key strengths:** BI/dashboarding (Power BI, Qlik Sense, DAX), SQL/Python analysis, growth & retention modeling, and translating analysis into recruiter-legible business recommendations
- **Reasoning:** The candidate's internships (POWERGRID KPI dashboards, edtech backend/data workflows), self-driven case studies (Zomato Gold, Rooter), and tool stack (SQL, Python, Power BI, Qlik Sense) all center on turning operational/business data into decisions — not software architecture or ML research. Design and content were adapted accordingly: visual + analytical, metric-forward, dashboard-style structural devices (the KPI ticker, impact call-outs) rather than a GitHub-terminal engineering aesthetic.

## Design system

- **Palette:** Ink navy (`#0B1220`) base, off-white (`#F7F7F5`) text, signal amber (`#E8A33D`) accent, muted teal (`#3D8B8B`) secondary accent, slate grey (`#5A6472`) supporting tone.
- **Type:** Space Grotesk (display), Inter (body), IBM Plex Mono (data/labels/metrics) — falls back gracefully to system fonts, no external font fetch required.
- **Signature element:** A horizontally auto-scrolling **KPI ticker** styled like a live dashboard header bar, plus an animated SVG sparkline in the hero — both reflect the candidate's actual metrics (11 divisions, 20% renewal lift, etc.) rather than decorative numbers.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons
- Zero external runtime dependencies (no API keys, no env vars, no font CDN calls)

## Project structure

```
app/
  layout.js        # Root layout, metadata
  page.js           # Assembles all sections
  globals.css       # Tailwind + base styles
components/
  Nav.jsx
  Hero.jsx
  KpiTicker.jsx     # Signature scrolling metrics bar
  About.jsx
  Work.jsx          # Featured + minor projects
  Experience.jsx     # Experience, leadership, education
  Skills.jsx         # Skills + achievements
  Contact.jsx
  Footer.jsx
lib/
  data.js           # All content — single source of truth, edit here
```

All resume/LinkedIn content lives in **`lib/data.js`**. To update copy, metrics, projects, or links, edit that file only — no need to touch components.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Customization checklist

- [ ] Replace placeholder project links (`#`) in `lib/data.js` with real GitHub/report URLs
- [ ] Swap `profile.github` / `profile.linkedin` if handles change
- [ ] Add a resume PDF to `/public` and link it from `Contact.jsx` if desired
- [ ] Install Space Grotesk / Inter / IBM Plex Mono locally (or self-host via `next/font/local`) for pixel-exact typography — the site already looks correct on system-font fallbacks
