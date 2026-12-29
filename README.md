# Interactive Cleaning Quote & Booking Widget

A responsive multi-step quote and booking-request demo for a residential cleaning business. The interface helps customers describe their home, choose a service, receive an estimated price range, and send a booking request through one guided flow.

**Live demo:** [jovite-demo.pages.dev](https://jovite-demo.pages.dev/)

## Interface preview

![Residential cleaning quote widget shown inside a business website](reference/quote-demo-reference.png)

## Features

- Multi-step home and service questionnaire
- Estimated price range based on configurable pricing rules
- Standard, recurring, deep, move-in or move-out, and post-construction cleaning options
- Optional cleaning add-ons
- Contact and preferred schedule collection
- Review screen before submission
- Frontend success state with a mock owner-notification preview
- Responsive standalone and modal presentation

## Tech stack

- React
- Vite
- JavaScript
- Plain CSS
- Cloudflare Pages

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Demo notice

This is a demonstration project created for a developer portfolio. It does not provide live scheduling, payment processing, or confirmed bookings. Prices are estimates, submissions are simulated in the browser, and the displayed business content is demo material.

## Asset library for maintainers

Authorized project maintainers should consult the [Echo Unified Asset Library](https://github.com/Ramoomes/Echo/tree/feature/unified-asset-library/asset-library) (private; project filter: `Cleaning-Calculator`) before creating new reusable design material. This catalogue distinguishes verified storage from design approval. Existing build assets remain in this repository; private Drive identifiers are never published here.
