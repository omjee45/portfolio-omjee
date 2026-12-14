# Omjee Kumar — Portfolio

Personal portfolio for **Omjee Kumar** (Full-Stack & AI Engineer • Cloud & DevOps), built with React, Vite, Tailwind CSS, GSAP, and self-hosted `@fontsource` fonts (`Bricolage Grotesque`, `Inter`, `JetBrains Mono`).

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Optimize screenshots placed in `raw-screenshots/<slug>/`:

```bash
npm run images
```

This converts PNG/JPG files to WebP (`max-width: 1400px`, quality `78`, metadata stripped, fails if any file exceeds `120 KB`) under `src/assets/projects/<slug>/` and updates `src/assets/projects/manifest.json`.

## Content Editing Guide

- **Identity & links:** Edit `src/data/site.js` (`NAME`, `ROLE`, `PITCH`, `EMAIL`, `GITHUB`, `LINKEDIN`, `RESUME_URL`, `OPEN_TO`, `CREDIT_LINE`).
- **Categories, projects & notes:** Edit `src/data/projectIndex.js`. Routes, filters, navigation dropdowns, and detail pages are generated automatically from this file.
  - Projects without a `repo` or `live` URL omit those buttons.
  - Private projects (`status: "private"`) render `Redacted` bars and an `"Ask for a walkthrough"` `mailto:` link.
  - Optional project fields (`overview`, `problem`, `solution`, `flow`, `architecture`, `decisions`, `impact`, `learned`, `video`, `role`, `event`, `date`) render only when present.
- **Screenshots:** Drop sanitized PNG/JPG files into `raw-screenshots/<slug>/` (or `raw-screenshots/freelance-<note-id>/` for freelance service notes) and run `npm run images`.
- **SEO domain:** Replace `YOUR-DOMAIN.example` in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

## Deploy to Cloudflare

The site is configured for Cloudflare Workers static assets with SPA fallback in `wrangler.jsonc` (`"name": "omjee-portfolio"`, `"not_found_handling": "single-page-application"`).

```bash
npm run build
npm run deploy
```

Preview locally with Wrangler:

```powershell
npm run preview
```
