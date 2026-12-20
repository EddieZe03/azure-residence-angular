# Azure Residence — Property Landing Page (Portfolio Demo)

Website URL: https://mtd-elysia-heights-showcase.ai.studio

A modern, responsive real estate landing page built with **Angular** (Standalone Components, Signals, Reactive Forms), **RxJS**, and **Tailwind CSS**.

> **Note:** For public portfolio showcase and privacy purposes, this repository uses **100% fictional sample data** (`public/data/demo-project.json`) and locally generated placeholder visuals (`public/images/`). No proprietary company endpoints, documents, or branding are included.

## Key Features

- **Reactive Data Layer:** Consumes a structured JSON endpoint via `HttpClient` with RxJS polling (`timer`, `switchMap`, `shareReplay(1)`) and `AsyncPipe` to prevent memory leaks.
- **Interactive Floor Plans:** Tabbed unit explorer with image zoom lightbox modal.
- **Responsive UI/UX:** Mobile-first Tailwind CSS layouts, skeleton loading state, parallax hero, scroll-triggered animations (`IntersectionObserver`), scroll progress indicator, and a floating Back-to-Top button.
- **Validated Inquiry Form:** Angular Reactive Forms with floating labels and inline validation.
- **Location Map:** Embedded map centered on a generic city-center location (Kuala Lumpur City Centre).

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

Open `http://localhost:3000/` in your browser.

**Note:** If you encounter a Node.js version error when running the app, `npm run dev`, `npm start`, and `npm run build` are configured with `NG_DISABLE_VERSION_CHECK=1`.

## Building for Production

```bash
npm run build
```

Compiled output is written to the `dist/` directory.

## Connecting a Live API

To connect your own REST API endpoint matching the `ApiResponse` schema in `src/app/models/property.model.ts`, update `apiUrl` inside `src/app/services/property.service.ts`.
