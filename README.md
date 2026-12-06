# ShadJohn Airways — Flight Booking & Travel Experience Platform

A modern, responsive flight-booking web application for **ShadJohn Airways**, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, and React Router.

> **Simulation Notice:** All flight schedules, sample USD fares, seat maps, Executive Club sign-in, and PNR confirmations in this project are simulated frontend mock data for demonstration purposes only. No real reservations or payments are processed.

## Features

- **Cinematic Hero & Motion System**: Scroll-linked aircraft parallax, staggered typography, subtle light effects, and reduced-motion accessibility support (`MotionConfig reducedMotion="user"`).
- **Interactive Flight Search Widget**: Round Trip, One Way, and Multi-City (2–4 segments) search with airport swap, date validation, passenger counts, and cabin class selection (`Economy`, `Premium Economy`, `Business Class`, `First Class`).
- **Multi-Page Booking Flow**:
  - `/` — Editorial homepage (Featured Destinations, Why Fly With ShadJohn Airways, Cabin Experience, Exclusive Offers, Travel Experience, Newsletter).
  - `/flights` — Dynamic mock flight results, non-stop/sort filters, itinerary preview, and simulated PNR generation.
  - `/manage-booking` — Sample booking lookup (`SJ-8492`, `SJ-3104`, or session-generated PNRs), outbound seat selector, and simulated digital boarding pass.
  - `/flight-status` — Filterable simulated flight operations tracker (`SJ101`, `SJ204`, `SJ408`, `SJ712`, `SJ890`).
  - `/destinations`, `/experience`, `/about` — Route network explorer, cabin & hospitality showcase, and fleet/company overview.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Run TypeScript type-checking (`tsc -b`) and build production assets
- `npm run lint` — Run `oxlint` across `src/`
- `npm run preview` — Preview the production build locally
