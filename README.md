<h1 align="center">
    <img alt="Alex Machin logo" title="Alex Machin logo" src=".github/logo.png" width="150px" />
</h1>

<h2 align="center">
	Portfolio Website
</h2>

<h3 align="center">
  <a href="https://github.com/AlexMachin1997/alexmachin.co.uk/commits/master" target="_blank">
    <img alt="Last commit" src="https://img.shields.io/github/last-commit/AlexMachin1997/alexmachin.co.uk.svg">
  </a>

  <a href="https://github.com/AlexMachin1997/alexmachin.co.uk/actions/workflows/linting-action.yml" target="_blank">
    <img alt="Lint, format and type-check status" src="https://github.com/AlexMachin1997/alexmachin.co.uk/actions/workflows/linting-action.yml/badge.svg">
  </a>

  <a href="https://app.netlify.com/sites/cranky-neumann-c471b4/deploys" target="_blank">
    <img src="https://api.netlify.com/api/v1/badges/9aba6ab8-7c62-44c1-be85-409199ddfdec/deploy-status" alt="Netlify Deployment Status">
  </a>
</h3>

## About the project

This is the repository for my portfolio site, [alexmachin.co.uk](https://www.alexmachin.co.uk).

It's built with [TanStack Start](https://tanstack.com/start) and prerendered to static HTML at build time. Netlify serves the files from its CDN, so no server code runs when someone visits. The two values that depend on today's date, my years of experience and the footer year, are worked out again in the browser so they stay current without a rebuild.

<h3 align="left">
    <img alt="Portfolio screenshot" src="./.github/screenshot.png" width="500px" />
</h3>

## Technologies used

### Core dependencies

- [@tanstack/react-start](https://www.npmjs.com/package/@tanstack/react-start)
- [@tanstack/react-router](https://www.npmjs.com/package/@tanstack/react-router)
- [react](https://www.npmjs.com/package/react) and [react-dom](https://www.npmjs.com/package/react-dom) (React 19)

### Development dependencies

- [vite](https://www.npmjs.com/package/vite) with [@vitejs/plugin-react](https://www.npmjs.com/package/@vitejs/plugin-react)
- [tailwindcss](https://www.npmjs.com/package/tailwindcss) v4 with [@tailwindcss/vite](https://www.npmjs.com/package/@tailwindcss/vite)
- [typescript](https://www.npmjs.com/package/typescript)
- [eslint](https://www.npmjs.com/package/eslint) 9 and [prettier](https://www.npmjs.com/package/prettier) 3
- [@playwright/test](https://www.npmjs.com/package/@playwright/test) for the end-to-end tests
- [serve](https://www.npmjs.com/package/serve) to preview the production build

The full list is in `package.json`.

## Getting started

You need Node 24 (see `.nvmrc`).

```bash
git clone https://github.com/AlexMachin1997/alexmachin.co.uk.git
cd alexmachin.co.uk
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

### Scripts

| Script                 | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| `npm run dev`          | Starts the Vite dev server on port 3000                                     |
| `npm run build`        | Builds and prerenders the site into `dist/client`                           |
| `npm run preview`      | Builds, then serves `dist/client` on port 4173, the same files Netlify gets |
| `npm run test:e2e`     | Builds and runs the Playwright tests against the built site                 |
| `npm run lint`         | Runs ESLint (`lint:fix` fixes what it can)                                  |
| `npm run format:check` | Checks formatting with Prettier (`format` rewrites the files)               |
| `npm run typecheck`    | Type-checks the app with `tsc`                                              |

CI runs `lint`, `format:check` and `typecheck` on every push and pull request.

### Project layout

- `src/routes` holds the pages. `index.tsx` is the home page, and `robots[.]txt.ts` and `sitemap[.]xml.ts` become static files at build time.
- `src/content` holds the projects, strengths and nav links shown on the page.
- `src/profile.ts` holds the site's name, description and URL, used for the meta tags, robots.txt and the sitemap.
- `e2e` holds the Playwright tests and their screenshot baselines.

### Google Analytics

Set `GOOGLE_ANALYTICS_TAG_CODE` in Netlify to load Google Analytics. Only production builds include it: `netlify.toml` clears it for deploy previews and branch deploys, and local builds leave it out.

## Contributing

### Reporting issues

If you find a problem with the site, report it [here](https://github.com/AlexMachin1997/alexmachin.co.uk/issues) and I'll fix it as soon as I can.

### Feature requests

To suggest a feature, post it [here](https://github.com/AlexMachin1997/alexmachin.co.uk/issues). Explain what it should do, so anyone picking it up knows what to build.

### Implementing features

To work on an issue or refactor existing code without breaking anything, fork the repo and open a [PR](https://github.com/AlexMachin1997/alexmachin.co.uk/pulls) describing the changes.

## Project information

### Author information

Alex Machin

If you want to connect with me on my professional social network platforms feel free to use the links located below, but please don't abuse them.

- [LinkedIn](https://www.linkedin.com/in/alex-machin/)
- [Twitter](https://twitter.com/AlexMachin97)
- [Instagram](https://www.instagram.com/alexmachin1997/?hl=en)
