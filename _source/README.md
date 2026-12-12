# CINDER — contemporary fire kitchen

A complete brand site concept: eight routes, a fire-organised menu of 26 plates,
a five-step reservation request flow, and a bilingual-ready component system
(English only in this build).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # validates assets, type-checks, builds to dist/
npm run preview    # serve dist/ on :4173
```

`npm run build:client` runs the same build in client mode: it refuses to build
until every asset is `approved`, which is the gate for handing this to a real
restaurant.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router 7 · GSAP +
ScrollTrigger · React Hook Form · Zod · Lucide. Fonts self-hosted through
Fontsource (Instrument Serif, Manrope) — no external font requests.

## Layout

```
src/
  animations/     one GSAP pass per route, driven by data attributes
  components/     ui/ layout/ shared/
  data/           site, menu, navigation, asset registry
  pages/          Home, Menu, DishDetails, Story, People, Experience,
                  Reservations, Visit, NotFound
  sections/       the twelve home scenes
  utils/          analytics events, formatting, asset validation
scripts/
  build-images.mjs   downloads, grades and encodes every photograph
  validate-assets.ts the asset-status gate (portfolio | client)
  shoot.mjs          screenshot harness (desktop 1440 / mobile 390)
```

## Content model

`src/data/menu.ts` holds every dish: name, category, description, price, image,
cooking methods, spice, diet tags, ingredients, allergens, chef note. Editing
that file changes the menu page, the dish pages and the home preview together.
Nothing about the design lives in the content.

## Placeholder control

Every image is a `BrandAsset` with a status of `approved`, `concept` or
`placeholder`. `validateAssets()` runs before every build. Portfolio builds
allow approved and concept, block placeholders. Client builds allow approved
only. Open items that must be supplied before this becomes a live restaurant
site are listed in `CREDITS.md`.

## What is wired to real systems

Nothing external. The reservation flow validates, produces a reference and a
pending status, and offers an email handoff. No backend, no third-party calls,
no tracking beyond a typed `dataLayer` push for the conversion events in
`src/utils/analytics.ts`.
