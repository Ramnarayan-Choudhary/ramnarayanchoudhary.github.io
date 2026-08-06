# Ramnarayan Choudhary — Personal website

A focused, multi-page portfolio for Ramnarayan Choudhary: NLP researcher, AI product builder, MS student at MBZUAI, and IIT Bombay graduate.

The site is designed as a professional introduction for research, engineering, entrepreneurial, and recruiting conversations. Its public structure is intentionally compact:

- `/` — positioning, current focus, and selected work
- `/work/` — products and research projects
- `/work/lifebook/` — an evidence-backed project case study
- `/background/` — experience, working style, and résumé access
- `/cv/` — redirects legacy links to the unified background page
- `/contact/` — email and professional profiles

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

The default development URL is `http://localhost:4321`.

## Quality checks

```bash
npm run check
npm run build
npm run preview
```

The site uses Astro, produces static HTML, and has no CMS or runtime database. Shared content and identity details live in `src/data/site.ts`; page copy lives beside its route in `src/pages`; the approved visual system lives in `src/styles/v3.css`.

## Deployment

Pushes to `main` are configured to build and deploy through GitHub Actions. One repository setting must be selected once: **Settings → Pages → Source → GitHub Actions**.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the release checklist.

## Content principles

- Lead with what was built, investigated, or learned.
- Distinguish prototypes, research systems, and deployed products.
- Preserve limitations and negative results where they are decision-relevant.
- Link only to real artifacts.
- Keep the homepage selective; add depth on dedicated pages.
