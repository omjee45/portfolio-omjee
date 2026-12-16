# Omjee Kumar — Portfolio

## Local Development

```bash
npm install
npm run dev
```

Build and preview locally:

```bash
npm run build
npm run preview
```

## Deploy on Vercel

This project is configured as a static Vite SPA for Vercel (`vercel.json` rewrites all non-file routes to `/index.html`).

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** `>=20`

### CLI Deploy (optional)

```bash
npm i -g vercel
vercel --prod
```
