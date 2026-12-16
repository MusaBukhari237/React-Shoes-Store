# React Shoes Store

Use Node.js 22.12 or newer on the 22 LTS line, or Node.js 24.

```sh
npm ci
npm start
npm run build
```

Vite writes the production site to `dist/`. To check the built app with Chromium, run `npx playwright install chromium` followed by `npm test`.

Product routes use the URL hash so they can be opened directly on a static host.
