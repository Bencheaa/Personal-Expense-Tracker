# Punguta cu 2 bani

Keep a simple record of money coming in and going out. Punguta cu 2 bani is a small personal finance app built with React, Vite, and Material UI. It has no sign-in, server, or external service: your ledger lives in this browser.

The interface uses a warm off-white canvas, wine-red accents, serif page headings, and layouts that adjust from a desktop ledger to mobile-friendly transaction cards.

## Take it for a spin

The app opens on the dashboard, where you can see your all-time balance, income, expenses, spending categories, and latest activity. Use **Add transaction** to record an income or expense. Each entry has a title, amount, date, and matching category; notes are optional.

| Page | Purpose |
| --- | --- |
| `/` | Dashboard overview and recent activity |
| `/transactions` | Search and filter the ledger by title or notes, month, category, and transaction type |
| `/transactions/:id` | Inspect, edit, or delete one transaction |
| `/summary` | Compare totals and category spending for a selected month |

The app comes with example transactions so the dashboard and monthly summary are populated on first launch. On the summary page, **Reset demo data** restores those examples after confirmation.

## Run it on your machine

You'll need **Node.js 22.12 or newer** and npm.

```sh
git clone https://github.com/Bencheaa/Personal-expense-Tracker.git
cd Personal-expense-Tracker
npm install
npm run dev
```

Open the address printed by Vite (usually `http://localhost:5173`). To check the production build locally:

```sh
npm run build
npm run preview
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot module replacement |
| `npm run build` | Create the optimized site in `dist/` |
| `npm run preview` | Serve that build locally |

## Your ledger, your browser

Transactions are saved in `localStorage` under `punguta_transactions`. On first use, the app seeds the ledger from `src/data/seedTransactions.json`; category names and types come from `src/data/categories.json`. Updates stay in the current browser profile and are not shared with another browser or device. If the browser blocks storage, the app warns that changes will only last for the current session.

There is no sign-in, sync, or backup/import flow yet. Clearing site data can erase your ledger, and resetting demo data replaces it with the bundled examples. Amounts are shown in RON.

## Where things live

```text
src/
├── App.jsx                          # Routes, providers, lazy loading, error boundary
├── main.jsx                         # React entry point
├── theme.js                         # Material UI palette and typography
├── components/
│   ├── analytics/                   # Dashboard cards and category/recent activity lists
│   ├── common/                      # Empty state, confirmation dialog, error boundary
│   ├── layout/AppShell.jsx          # Navigation and add-transaction dialog
│   └── transactions/                # Form, filters, responsive ledger
├── context/                         # Shared state and transaction reducer
├── data/                            # Seed transactions and category definitions
├── hooks/useLocalStorage.js         # React interface to browser storage
├── pages/                           # Dashboard, ledger, detail, and monthly summary
├── services/storageService.js       # Safe JSON reads/writes and seed initialization
└── utils/
    ├── calculations.js              # Totals, sorting, filtering, category shares
    ├── formatters.js                 # RON, date, and month display
    └── validation.js                 # Transaction form rules
```

Dashboard screenshots are available in [`docs/screenshots/`](docs/screenshots/). The project currently has no automated test or lint commands configured in `package.json`.
