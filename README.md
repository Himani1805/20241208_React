# Country Finder

**Live:** https://20241208-react.vercel.app

## About

Country Finder is a small React + Vite app to explore the world’s countries.

It fetches country data, shows each country as a card with flag, population, region, and capital, and lets you search, filter by region, and sort by name or population. Clicking **More details** opens a detail page with native name, subregion, currency, languages, area, and border countries.

The app uses a responsive card layout, light / dark theme toggle, loading skeletons, and fallbacks for API errors.

## Features

- Search countries by name
- Filter by region (Africa, Americas, Asia, Europe, Oceania)
- Sort by name or population
- Country detail page (`/country/:name`)
- Flag images via FlagCDN
- Light / dark theme (persisted in React state)
- Responsive grid (mobile → desktop)
- Loading skeleton + error/retry states

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 6, React Router v7, Axios |
| UI | Custom CSS (no UI library) |
| Data | `mledoze/countries` dataset via jsDelivr / GitHub + FlagCDN (`flagcdn.com`) |
| Hosting | Vercel |

> **Note on data:** `restcountries.com` v3/v2 APIs are deprecated and return `countries.version_deprecated`. This app uses the GitHub/jsDelivr `countries.json` dataset instead, so it keeps working without an API key.

## Project Structure

```text
20241208_React/
├── index.html
├── package.json
├── vercel.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Card.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── CountryPage.jsx
│   └── services/
│       └── countriesApi.js
└── README.md
```

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy

- Vercel (Root Directory: repo root)
- Build Command: `npm run build`
- Output: `dist`
- SPA rewrites are in `vercel.json` (`/(.*)` → `/index.html`)

**Suggested deploy name:** `country-finder`

Then your URL becomes:
`https://country-finder.vercel.app`
(or `country-finder-<team>.vercel.app` if the short name is taken).

> To change the Vercel project name: Vercel Dashboard → Project → Settings → General → Project Name → change to `country-finder` → redeploy. The GitHub repo name can stay `20241208_React` (optional to rename later).

## API / Data Check

- Country list: `https://cdn.jsdelivr.net/gh/mledoze/countries@master/dist/countries.json`
- Flags: `https://flagcdn.com/w320/{cca2}.png`
- Detail: filtered client-side from the same dataset (no extra API call)

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
