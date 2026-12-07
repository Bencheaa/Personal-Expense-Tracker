# Punguta cu 2 bani

A private, browser-based personal expense tracker for recording income and expenses, reviewing recent activity, and understanding monthly spending. Built with **React**, **Vite**, and **Material UI (MUI)**.

The app runs entirely in your browser: no account, backend, or external API is required. Transactions are stored in the browser's `localStorage`, and amounts are displayed in Romanian lei (RON).

---

## Visual Concept

- **Porcelain canvas:** A warm off-white background (`#FFFEFA`) with matching paper-colored cards.
- **Wine-and-charcoal palette:** Wine-plum primary actions (`#702632`), burnt-rose accents (`#912F40`), charcoal-blue secondary text (`#40434E`), and near-black body text (`#080705`).
- **Editorial typography:** Georgia serif page headings paired with a clean Segoe UI sans-serif interface.
- **Responsive layout:** Desktop navigation and a transaction table adapt to a compact mobile drawer and transaction cards.

---

## Main Features

- **Dashboard (`/`):**
  - Shows overall net balance, total income, and total expenses.
  - Breaks down spending by category and highlights recent transactions.
  - Displays an empty state when the ledger has no transactions.
- **Transaction ledger (`/transactions`):**
  - Browse transactions sorted by date, newest first.
  - Search transaction titles and notes; filter by month, category, and income/expense type.
  - Clear active filters and see the matching transaction count.
  - Open any transaction to see its full details.
- **Add, edit, and delete transactions:**
  - Record a title, amount, type, category, date, and optional notes.
  - Form validation requires a 2–60 character title, a positive amount up to 1,000,000 with no more than two decimal places, a valid date, and a category matching the transaction type.
  - Review transaction details, edit existing records, or delete them after confirmation.
- **Monthly summary (`/summary`):**
  - Select a month with recorded transactions and review its balance, income, expenses, and spending by category.
  - Restore the bundled sample ledger after confirming the reset.
- **Browser storage and feedback:**
  - Starts with bundled example transactions on first use and saves subsequent changes in `localStorage`.
  - Shows a warning if transaction changes cannot be saved to the browser.
  - Provides confirmation dialogs and success notifications for important actions.
- **Accessibility and responsive behavior:**
  - Includes a skip-to-main-content link, labeled navigation, semantic page sections, and accessible loading and status messages.
  - Adapts the navigation, forms, and transaction list for smaller screens and honors the reduced-motion preference.

---

## Screenshots

| Desktop dashboard | Mobile dashboard |
| --- | --- |
| ![Desktop dashboard](docs/screenshots/dashboard-desktop.png) | ![Mobile dashboard](docs/screenshots/dashboard-mobile.png) |

---

## Setup & Running Locally

### Prerequisites

- **Node.js 22.12 or newer**
- **npm**

### Run the app

1. Clone the repository and enter the project directory:

   ```sh
   git clone https://github.com/Bencheaa/Personal-expense-Tracker.git
   cd Personal-expense-Tracker
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the Vite development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite (typically `http://localhost:5173`).

To create and inspect a production build locally:

```sh
npm run build
npm run preview
```

---

## Available npm Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm run dev` | `vite` | Starts the local development server with hot module replacement. |
| `npm run build` | `vite build` | Creates the production bundle in `dist/`. |
| `npm run preview` | `vite preview` | Serves the production build locally for verification. |

---

## Data Source & Persistence

- **Bundled sample data:** `src/data/seedTransactions.json` provides example income and expenses across October and November 2026. `src/data/categories.json` defines the available income and expense categories.
- **Browser-only storage:** Transactions are stored under the `punguta_transactions` `localStorage` key. The `punguta_initialized` key records whether the sample ledger has been initialized in that browser.
- **Local to this browser:** Data does not sync across browsers or devices and is not uploaded to a server. Clearing the browser's site data can remove saved transactions.
- **Reset behavior:** **Reset demo data** replaces the current local ledger with the bundled sample transactions; the app asks for confirmation before replacing it.
- **Currency and formatting:** Amounts use RON and dates use English (UK) formatting.

---

## Project Structure

```text
Personal-expense-Tracker/
├── docs/
│   ├── plan.md                         # Development plan and progress notes
│   └── screenshots/
│       ├── dashboard-desktop.png       # Desktop dashboard
│       └── dashboard-mobile.png        # Mobile dashboard
├── src/
│   ├── App.jsx                         # Providers, routes, lazy-loaded pages, error boundary
│   ├── main.jsx                        # React application entry point
│   ├── theme.js                        # Material UI theme and color palette
│   ├── styles.css                      # Global styles and reduced-motion behavior
│   ├── components/
│   │   ├── analytics/                  # Summary cards, category breakdown, recent activity
│   │   ├── common/                     # Confirmation dialog, empty state, error boundary
│   │   ├── layout/AppShell.jsx         # Navigation, add-transaction dialog, notifications
│   │   └── transactions/               # Form, filters, responsive transaction list
│   ├── context/
│   │   ├── TransactionsContext.jsx     # Shared transaction state and actions
│   │   └── transactionsReducer.js      # Transaction and notification state transitions
│   ├── data/
│   │   ├── categories.json             # Income and expense categories
│   │   └── seedTransactions.json       # Initial example ledger
│   ├── hooks/useLocalStorage.js        # React hook for browser storage
│   ├── pages/                          # Dashboard, ledger, detail, and monthly summary
│   ├── services/storageService.js      # JSON localStorage read/write and initialization
│   └── utils/
│       ├── calculations.js             # Totals, sorting, filtering, and category summaries
│       ├── formatters.js               # Currency, date, and month formatting
│       └── validation.js               # Transaction form validation
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## Known Limitations

- **No accounts or backend:** All transaction data stays in the current browser profile. There is no cross-device synchronization, cloud backup, or account system.
- **No import/export:** Transactions cannot currently be backed up or restored as a file; resetting demo data replaces the current ledger.
- **Fixed categories and currency:** Categories are bundled with the app, and amounts are formatted in RON.
- **No automated test or lint scripts:** The available npm scripts are listed above; the project does not currently define `npm test` or `npm run lint`.
