# saman-jinadasa

Website for Jayanath Saman Jinadasa, mechanical engineer and consultant. Built with Next.js and exported as a static site for GitHub Pages.

Live address: https://merngo.github.io/saman-jinadasa/

## Edit the site

- **All text, contact details and projects:** `content/site.ts`
- **Projects:** the four in `content/site.ts` are samples. Replace each with a real one and set `sample` to `false` to remove its label.
- **Photos:** `assets/portrait.jpg` (square) and `assets/music-portrait.jpg` (4:5)
- **Design:** `app/globals.css`

## Run it on your computer

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Publish

Pushing to `main` builds and publishes the site (`.github/workflows/deploy.yml`). In **Settings > Pages**, **Source** must be set to **GitHub Actions**.

For a custom domain, set it in **Settings > Pages**, change `basePath` in `next.config.ts` to an empty string and update `siteUrl` in `content/site.ts`.
