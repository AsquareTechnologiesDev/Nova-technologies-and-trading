# Nova Technologies & Trading

A responsive B2B product catalogue website for electronics and low-voltage (ELV) systems. Visitors can browse products and services, filter the catalogue, view product details, and prepare an enquiry to send through WhatsApp.

> **Demo site:** Company contact details, product information, and enquiry destinations are fictional demonstration data. Replace them with verified business information before using this site publicly.

## Features

- Product catalogue with search, category and brand filters
- Product details, specifications, and related products
- Service pages for ELV and electronic systems
- About, home, and contact pages
- Contact form that prepares an enquiry in WhatsApp; no server-side form submission
- Responsive layout and local image assets
- Vercel rewrite configuration for client-side routes

## Technology

- React 19 and TypeScript
- Vite 6
- React Router
- Tailwind CSS 4
- Lucide icons

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

To build and preview the production version:

```bash
npm run build
npm run preview
```

## Main routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About the company |
| `/products` | Product and service catalogue |
| `/products/:slug` | Product details |
| `/services/:slug` | Service details |
| `/contact` | Contact and WhatsApp enquiry form |

Unknown routes redirect to the home page.

## Project structure

```text
public/
  images/        Site, category, brand, and product images
src/
  components/    Shared UI components
  data/          Catalogue, product, category, and company data
  pages/         Route-level pages
  styles/        Global styles
  App.tsx        Application routes and shared layout
```

Most catalogue and company content is maintained in `src/data/`. Images referenced by the site are stored under `public/images/` and use root-relative URLs such as `/images/cat-cctv.jpg`.

## Deployment

The project is configured for Vercel. Build with `npm run build` and deploy the generated `dist/` directory. The included `vercel.json` rewrites requests to `index.html` so client-side routes resolve correctly.

Before deployment, verify the company details, WhatsApp number, product specifications, brand assets, and any required licensing or usage permissions for supplied images.
