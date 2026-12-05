# Punguta cu 2 bani

A private, browser-based personal expense tracker for recording income and expenses and understanding monthly spending.

The repository is being developed in small steps. The dashboard and transaction creation are implemented inside the responsive Material UI shell. The transaction ledger, editing, filtering, and monthly summary are still in progress.

## Setup

Requires Node.js 22.12 or newer.

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open the local URL printed by Vite.

## Available scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.

## Data source

No external API or backend is used. Bundled categories and sample transactions are provided in `src/data/`; the app initializes the seed transactions in browser `localStorage`. Amounts are displayed in RON. The dashboard and transaction creation are available; the ledger, editing, filtering, and monthly summaries are not implemented yet.

## Known limitations

Editing, filtering, and summarizing transactions will be implemented in later development steps. No environment variables are required.
