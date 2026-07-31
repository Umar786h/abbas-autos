# Abbas Autos — Premium Car Dealership

A production-ready dealership website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS** and **Framer Motion**.

## Features

- Cinematic animated hero with mouse-follow lighting and a drive-in car
- 20-car inventory with live search, filters (make / body / fuel / price) and sorting
- Dynamic vehicle detail pages (statically generated) with specs, features, gallery tabs, a 360° tour placeholder and per-car finance
- Interactive finance calculator with live monthly estimates
- Sell Your Car valuation form and Contact form (react-hook-form + zod validation)
- WhatsApp / call / back-to-top floating actions
- Full SEO: metadata, Open Graph, JSON-LD (AutoDealer + Car schema), `sitemap.xml`, `robots.txt`
- Fully responsive, keyboard-accessible, reduced-motion friendly, dark luxury theme

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy

Push to GitHub and import into **Vercel** — zero config. Or run `vercel`.

## Business details

Edit `lib/utils.ts` → `BUSINESS` to change phone, WhatsApp, email and address.
Phone `+44 7877 665732` and WhatsApp `447877665732` are already set.

## Images

The site ships with a stylised SVG car placeholder so it renders with zero
external images. See `public/README.txt` for how to swap in real photography.

## Structure

```
app/            routes (home, inventory, [slug], finance, sell-your-car, about, contact)
components/     UI + sections
data/           vehicles.ts (edit inventory here)
lib/            utils + business config
types/          Vehicle type
```
