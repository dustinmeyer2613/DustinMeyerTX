# Ranch Favorites

Public bio-link site for Rancher Dustin (`@DustinMeyerTX`).

Live site: https://dustinmeyer2613.github.io/DustinMeyerTX/

## Develop

```bash
npm install
npm run dev
```

The dev server runs under `/DustinMeyerTX/` to match GitHub Pages.

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

Preview is served at `http://localhost:4173/DustinMeyerTX/`.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml` and publish `./dist` to GitHub Pages. In the repository settings, set Pages source to **GitHub Actions**.

Product data lives in `src/data/favorites.ts`. Add a new item there and it will show up in the matching category filter.
