# Punguta cu 2 bani

A private, browser-based personal expense tracker for recording income and expenses and understanding monthly spending.

The repository is being developed in small steps. The current version has a responsive Material UI shell, navigation for the planned routes, and a not-found page. Transaction management, filtering, and reporting are not implemented yet.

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

No external API or backend is used. The planned application will use bundled sample data and browser `localStorage`; these features are not available in the current scaffold.

## Known limitations

Adding, editing, filtering, and summarizing transactions will be implemented in later development steps. No environment variables are required.
