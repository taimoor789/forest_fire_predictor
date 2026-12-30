# Forest Fire Risk Predictor

A live map of wildfire risk across Canada. Each of 7,537 grid cells shows today's chance of a fire starting nearby, from a machine learning model built on the Canadian Fire Weather Index.

**[See the live map](https://fire-risk-predictor.vercel.app/)** (free hosting, so the first load can take a minute)

This repo is the frontend. The daily pipeline, model and API are in [Forest-Fire-Predictor](https://github.com/taimoor789/Forest-Fire-Predictor).

## How it works

- **Map.** All 7,537 cells are drawn on one canvas layer instead of one marker each, so the full grid stays fast.
- **Details.** Hover a cell for a quick reading. Click it for the weather and the full set of Fire Weather Index codes.
- **Stations.** A second view groups the grid into 38 named cities.
- **Filtering.** Tap a tier in the legend to show only those cells.
- **Tiers.** Loaded from the API rather than hardcoded, so changing them on the backend needs no frontend release.
- **Freshness.** Caches the last result for a fast repeat visit and checks for new data every minute. If the API is down, it says so instead of showing made-up numbers.

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Leaflet, Jest. Hosted on Vercel.

## Run it

Needs Node 20 or later.

```sh
npm install
npm run dev
```

The app reads the API address from `NEXT_PUBLIC_API_URL` in `.env.local`. Point it at a local copy of the backend on `localhost:8000`, or at `https://forest-fire-predictor-api.onrender.com`. Run the tests with `npm test`.
