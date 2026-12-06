# Punguta cu 2 bani — Project Plan

## 1. Initial idea
People who want to understand where their money goes each month often get stuck between two bad options: manual spreadsheets that break as soon as a formula is mistyped, or commercial budgeting apps that require user accounts, bank-account linking, and bloated subscription dashboards. **Punguta cu 2 bani** solves this as a fast, private, client-side **Personal Expense Tracker** that lets users log daily income and expenses, inspect individual entries, filter their full ledger, and review monthly category summaries—all stored strictly in the browser with zero external backend.

The project targets university students, freelancers, and everyday individuals who want a distraction-free personal ledger that works immediately out of the box. Inspired by its classic folktale name, Punguta cu 2 bani pairs a playful, memorable identity with a **clean, modern personal ledger** aesthetic: warm archival paper surfaces, crisp ink typography, monospace tabular numerals for aligned currency columns, and high-contrast income/expense indicators. Technically, the application demonstrates controlled React forms, strict numeric and date validation, pure array transformations for derived financial metrics, centralized immutable state via `useReducer` and Context, and resilient `localStorage` persistence behind a custom hook and storage service.

---

## 2. Scope

### Must-have features
- **Dashboard Overview (`/`):** Three live KPI summary cards (Net Balance, Total Income, Total Expenses), a visual breakdown of top spending categories with progress bars, and the five most recent transactions linking straight into their detail views.
- **Full Transaction CRUD & Validation:** Add new transactions from anywhere via a validated `TransactionForm`, inspect any entry on `/transactions/:id`, edit records inline, and remove entries behind an explicit `ConfirmDialog`.
- **Multi-Criteria Ledger Filtering (`/transactions`):** Filter transactions simultaneously by calendar month (`YYYY-MM`), category, transaction type (`All`, `Income`, `Expense`), and case-insensitive search text across titles and notes, with a one-click reset.
- **Monthly Summary & Analytics (`/summary`):** Month selector comparing monthly income, expenses, and net balance alongside proportional `LinearProgress` category share bars.
- **Five Routes & Resilient UI States:** Complete client-side routing (`/`, `/transactions`, `/transactions/:id`, `/summary`, and `*` 404 fallback) backed by an `ErrorBoundary`, initial storage loading feedback (`CircularProgress`), `localStorage` failure banners (`Alert`), empty-ledger vs. empty-filter prompts (`EmptyState`), and action confirmations (`Snackbar`).
- **Accessibility & Testing:** Semantic landmarks, keyboard navigation, focus-trapped dialogs, WCAG AA contrast with `+`/`-` polarity signs, and unit tests for pure validation, calculation, and reducer logic.

### Optional features included
- **CSV Export:** Export the currently filtered transaction list from `/transactions` as a downloadable `punguta-transactions-YYYY-MM-DD.csv` file for external spreadsheet backups.
- **Demo Data Reset:** A confirmation-guarded "Reset Demo Data" control on `/summary` that restores the bundled sample transactions whenever the user wants a clean demo state.

### Features deliberately left out
- **User accounts & cloud sync:** Excluded so financial records stay completely private on the user's own device without authentication flows or server storage.
- **Live bank integrations (Open Banking / Plaid):** Avoids external financial APIs, credentials, and sync failures, keeping transaction entry fast and intentionally manual.
- **Recurring scheduled bills:** Excluded to avoid background scheduling logic and keep every ledger entry explicitly user-created.
- **Multi-currency exchange rates:** Keeps all balances and category totals deterministic in a single currency without live exchange-rate API dependencies.
- **Automated financial advice or budgeting forecasts:** Focuses strictly on accurate, transparent expense tracking rather than prescriptive financial recommendations.

---

## 3. User journey
1. **Launch & Explore Dashboard (`/`):** On the first visit, the app detects that local storage has not been initialized yet and loads a realistic set of sample transactions spanning two months. The user immediately lands on the **Dashboard**, seeing three headline KPI cards (Net Balance, Total Income, Total Expenses), top spending categories, and the five most recent transactions.
2. **Record a Transaction (`+ Add Transaction`):** Clicking **+ Add Transaction** in the top navigation bar opens the validated transaction modal. Choosing **Income** or **Expense** dynamically filters the category dropdown so mismatched type/category pairs cannot be submitted. Submitting a valid entry updates all totals instantly, saves to `localStorage`, and triggers a `Snackbar` confirmation.
3. **Filter & Audit the Ledger (`/transactions`):** Switching to **Transactions** displays the complete ledger beneath a multi-criteria filter toolbar. The user combines month, category, type (`All`, `Income`, or `Expense`), and search keyword filters to isolate specific entries—or resets all filters in one click if no items match.
4. **Inspect, Edit, or Delete (`/transactions/:id`):** Clicking any transaction opens its dedicated detail page. The user can inspect the full metadata and notes, toggle inline edit mode to update fields through the same validation rules, or click **Delete** to remove the record after confirming in `ConfirmDialog`.
5. **Review Monthly Breakdown & Export (`/summary`):** Navigating to **Monthly Summary** lets the user pick any month with recorded activity, compare income against spending, inspect category percentage shares, export filtered ledger rows to CSV, or reset demo data with confirmation.

---

## 4. Application structure

### Routes (React Router)
- **`/` (`DashboardPage.jsx`):** Executive financial snapshot showing the 3 KPI `StatCard`s, `CategoryBreakdownList` for top expenses, and the 5 most recent transactions.
- **`/transactions` (`TransactionsPage.jsx`):** Full ledger combining `TransactionFilters`, active result counts, CSV export trigger, and the responsive `TransactionTable` (structured rows on desktop, stacked cards on mobile).
- **`/transactions/:id` (`TransactionDetailPage.jsx`):** Single-entry view with inline edit mode (`TransactionForm`), delete confirmation (`ConfirmDialog`), and an in-page "Transaction Not Found" fallback for invalid IDs.
- **`/summary` (`MonthlySummaryPage.jsx`):** Month picker, monthly KPI cards, full `CategoryBreakdownList` with percentages, and a confirmation-guarded "Reset Demo Data" action.
- **`*` (`NotFoundPage.jsx`):** Friendly `404` page with direct navigation links back to the Dashboard and Transactions pages.

### Component & Module Architecture
- **Layout (`src/components/layout/`):**
  - `AppShell.jsx`: Persistent page shell with skip-to-content link, top `AppBar`, desktop horizontal navigation, mobile slide-out `Drawer`, primary `+ Add Transaction` trigger, and `<main>` container.
- **Common (`src/components/common/`):**
  - `ErrorBoundary.jsx`: Catches unexpected runtime errors and offers a safe recovery reload action.
  - `ConfirmDialog.jsx`: Reusable focus-trapped MUI `Dialog` for destructive actions (delete transaction, reset demo data).
  - `EmptyState.jsx`: Reusable contextual empty view supporting both empty-ledger and empty-filter scenarios with recovery buttons.
- **Dashboard & Analytics (`src/components/analytics/`):**
  - `StatCard.jsx`: Reusable KPI metric card displaying label, formatted currency figure, polarity indicator, and contextual subtitle.
  - `CategoryBreakdownList.jsx`: Ranked category breakdown combining category color dots, exact currency sums, percentage shares, and accessible `LinearProgress` bars.
- **Transactions (`src/components/transactions/`):**
  - `TransactionForm.jsx`: Controlled form shared across create and inline-edit flows, enforcing live validation and type-filtered category selection.
  - `TransactionFilters.jsx`: Controlled filter toolbar managing month, category, type `ToggleButtonGroup`, search `TextField`, and clear-filters reset.
  - `TransactionTable.jsx`: Responsive ledger renderer switching between a structured MUI `Table` (`>= 900px`) and stacked `Card` rows (`< 900px`).
- **Shared State & Hooks (`src/context/`, `src/hooks/`):**
  - `TransactionsContext.jsx`: Wraps `useReducer(transactionsReducer, ...)` to manage the canonical transaction array, sync updates through `useLocalStorage`, and expose `isLoading`, `storageError`, and toast notification callbacks.
  - `useLocalStorage.js`: Generic persistence hook wrapping `window.localStorage` reads/writes inside `try/catch` blocks with safe fallback handling.
- **Services & Pure Utilities (`src/services/`, `src/utils/`):**
  - `storageService.js`: Encapsulates `localStorage` keys (`punguta_transactions`, `punguta_initialized`), JSON parsing/serialization, and seed hydration logic.
  - `transactionsReducer.js`: Pure immutable reducer handling `INIT_TRANSACTIONS`, `ADD_TRANSACTION`, `UPDATE_TRANSACTION`, `DELETE_TRANSACTION`, and `RESET_DEMO_DATA`.
  - `validation.js`: Pure validation helpers for titles, amounts, dates, notes, and category-to-type compatibility.
  - `calculations.js`: Pure selector functions for net balance, income/expense totals, multi-criteria filtering, monthly groupings, and category percentages (never stored redundantly in state).
  - `formatters.js`: Currency, signed amount (`+`/`-`), date, and CSV escaping/export utilities.

---

## 5. Data model

### Local Storage Persisted Keys
- **`punguta_transactions`:** JSON array of `Transaction` objects representing the user's current ledger.
- **`punguta_initialized`:** Boolean sentinel (`"true"`) recorded after initial hydration so an intentionally emptied ledger stays empty on reload instead of re-seeding demo records.

### Transaction Shape
```json
{
  "id": "tx-02",
  "title": "Weekly Groceries",
  "amount": 54.8,
  "type": "expense",
  "categoryId": "food",
  "date": "2026-11-05",
  "notes": "Produce and pantry staples",
  "createdAt": "2026-11-05T17:30:00.000Z"
}
```

### Category Shape (Read-Only Reference)
```json
{
  "id": "food",
  "name": "Groceries & Dining",
  "type": "expense",
  "color": "#C85A17"
}
```

### Seed Income Example
```json
{
  "id": "tx-01",
  "title": "Monthly Stipend",
  "amount": 1450,
  "type": "income",
  "categoryId": "salary",
  "date": "2026-11-01",
  "notes": "University research stipend",
  "createdAt": "2026-11-01T09:00:00.000Z"
}
```

### Business & Validation Rules
- **Relationships:** Every `Transaction` references an existing `Category` through `categoryId`. Validation strictly enforces `category.type === transaction.type`. Switching the transaction type in `TransactionForm` immediately resets an incompatible `categoryId`.
- **Title Validation:** Required; trimmed length must be between `2` and `60` characters; whitespace-only input is rejected.
- **Amount Validation:** Required; finite number strictly `> 0` and `<= 1,000,000`, with at most `2` decimal places (validated via regex `/^\d+(\.\d{1,2})?$/` before numeric parsing).
- **Date & Notes Validation:** `date` must be a valid calendar date formatted as `YYYY-MM-DD`; `notes` is optional with a maximum trimmed length of `200` characters.
- **Precision-Safe Arithmetic:** All totals and net balances accumulate amounts converted to integer cents (`Math.round(amount * 100)`) and convert back on display to prevent JavaScript floating-point drift (e.g., `19.99 + 0.01 = 20.00`).
- **Deterministic Ordering:** Ledger views sort transactions by `date` descending, using `createdAt` descending as a deterministic tie-breaker for same-day entries.
- **Category Share Formula:** `totalExpense === 0 ? 0 : Math.round((categoryTotal / totalExpense) * 100)`.

---

## 6. Data source
- **Bundled Local Seed Catalogs (`src/data/`):**
  - `src/data/categories.json`: Read-only category lookup defining balanced income categories (e.g., Salary/Stipend, Freelance, Gifts, Other Income) and expense categories (e.g., Housing, Groceries & Dining, Transport, Utilities, Entertainment, Health, Shopping) with WCAG-checked accent hex colors.
  - `src/data/seedTransactions.json`: 12–15 realistic sample transactions distributed across two consecutive months so the Dashboard, ledger filters, and Monthly Summary feel alive immediately on first launch.
- **Local Persistence Boundary (`src/services/storageService.js`):** All `localStorage` access runs exclusively through `storageService.js` and `useLocalStorage.js`, wrapped in `try/catch` blocks so private-browsing restrictions, full storage quotas, or corrupted JSON never crash the app.
- **Initialization Lifecycle:** On startup, if `punguta_initialized` is absent, the app hydrates from `seedTransactions.json`, writes the seed array to `punguta_transactions`, and sets `punguta_initialized = "true"`. If the flag already exists—even when `punguta_transactions` is `[]`—the app respects the empty ledger.
- **UI State Handling:**
  - *Loading:* Displays a brief centered `CircularProgress` during initial storage hydration so empty states never flicker prematurely.
  - *Errors:* Renders a non-blocking `Alert` banner if `localStorage` is unavailable (falling back to in-memory session state), and a dedicated in-page "Transaction Not Found" card for unknown `/transactions/:id` URLs.
  - *Empty States:* Distinguishes between an empty ledger (offering **Add First Transaction** and **Reset Demo Data**) and zero filter matches (offering **Clear All Filters**).
  - *Success Feedback:* Displays a `Snackbar` toast confirming every create, update, delete, CSV export, and demo-reset action.

---

## 7. Interface plan

### Desktop Layout (`>= 900px`)
- **Top Bar (`AppBar`):** Displays the **Punguta cu 2 bani** brand wordmark on the left, horizontal navigation links (**Dashboard**, **Transactions**, **Monthly Summary**) in the center, and a prominent **+ Add Transaction** action on the right.
- **Dashboard:** Uses a responsive grid of three `StatCard`s, followed by a two-column category and recent-transaction area. On narrower screens these sections stack in reading order.
- **Ledger:** Places filters above the result count and transaction list. On desktop, rows use a semantic MUI `Table`; on mobile, each transaction becomes a labelled `Card` with the same details and actions.

### Mobile Layout (`< 900px`)
- Use a compact `AppBar` with a menu button that opens a labelled navigation `Drawer`; close it after route navigation.
- Stack KPI cards and summary sections in one column, keep form controls full-width, and avoid horizontal page scrolling.
- Keep transaction actions reachable by keyboard and touch, with clear labels rather than icon-only controls.

### Early Wireframes

```text
Desktop
+------------------------------------------------------------------+
| Punguta cu 2 bani   Dashboard  Transactions  Summary   + Add     |
+------------------------------------------------------------------+
| Net Balance       Total Income       Total Expenses              |
| Category breakdown                     Recent transactions        |
+------------------------------------------------------------------+

Mobile
+----------------------------------+
| [Menu] Punguta cu 2 bani   [+]   |
+----------------------------------+
| Net Balance                      |
| Total Income                     |
| Total Expenses                   |
| Category breakdown               |
| Recent transactions              |
+----------------------------------+
```

### Planned Material UI Building Blocks
- `ThemeProvider` and `CssBaseline` establish the warm paper-and-ink visual system, with spacing and responsive breakpoints shared across routes.
- `AppBar`, `Toolbar`, `Drawer`, `Container`, `Grid`/`Stack`, `Card`, and `Paper` form the responsive shell and content hierarchy.
- `TextField`, `Select`, `FormControl`, `InputLabel`, `FormHelperText`, and `ToggleButtonGroup` provide labelled, controlled forms and filters.
- `Table`/`TableContainer`, `LinearProgress`, `Dialog`, `Alert`, `Snackbar`, and `CircularProgress` support the ledger, summaries, confirmations, and feedback states.

---

## 8. Accessibility plan
- Use semantic landmarks, one clear page-level heading per route, and a skip link to the main content.
- Give every form field a persistent label; associate validation messages with the relevant input and announce submission errors accessibly.
- Ensure all navigation, form, table, menu, and dialog actions work with a keyboard. Return focus to the triggering control when a dialog closes.
- Use visible focus styles and accessible names for icon buttons. Do not rely on color alone to distinguish income from expenses; include text and polarity signs.
- Check text and interactive-state contrast against WCAG AA targets, and provide meaningful labels for progress indicators and status messages.
- Respect reduced-motion preferences and verify the layout at narrow viewport widths and browser zoom.

---

## 9. Testing plan
- Unit-test validation for trimmed titles, decimal precision, amount limits, real calendar dates, notes limits, and category/type mismatches.
- Unit-test pure calculations for empty data, cent-accurate totals, month/category grouping, combined filters, sorting, and zero-expense percentages.
- Unit-test reducer actions for immutable add, update, delete, initialization, and demo reset behavior, including unknown IDs.
- Exercise the main browser journeys: first-visit seed data, create/edit/delete, persistence after reload, empty-ledger behavior, and reset confirmation.
- Verify combined month/category/type/search filters, clearing filters, unknown transaction IDs, and all five routes including the not-found page.
- Check loading, storage-error, empty, success, and error feedback; run the production build and check desktop/mobile layouts and keyboard use.

---

## 10. Task breakdown

The sequence below is split into 13 bounded, reviewable checkpoints. They are intended to support the user's step-by-step development and commit history; the user decides when to create commits. No commits are made as part of this plan.

1. Complete and review this project plan before implementation.
2. Replace the Expo starter with a Vite React web scaffold and browser scripts.
3. Add React Router, the MUI theme, and the shared responsive application shell.
4. Define transaction/category data and add bundled categories and seed transactions.
5. Implement the storage service and reusable local-storage hook.
6. Add the immutable transactions reducer and shared Context, including loading and storage errors.
7. Implement transaction validation and the controlled create/edit form.
8. Build the dashboard cards, category breakdown, and recent transactions.
9. Build the transaction ledger, responsive table/cards, and combined filters.
10. Add transaction detail, editing, deletion confirmation, and missing-ID feedback.
11. Add monthly summaries, category shares, CSV export, and demo-data reset.
12. Check responsive behavior, accessibility, empty/error/success states, and focused tests.
13. Complete README instructions, capture desktop/mobile evidence, verify the production build, and compare the finished app with this plan.

---

## 11. Changes during development
Keep this section append-only. Record a decision here when implementation differs materially from the initial idea, scope, data model, or interface plan, with a short reason.

- Automated tests were removed at the user's request. The project brief requires a testing plan but does not require an automated test suite; planned behaviors will be checked manually during implementation.
- CSV export was removed from the implemented scope at the user's request to keep the application focused on the core budgeting journey. It remains in the original proposal above as planning history, but is not part of the final application.
- The final palette was updated to the user-provided black, charcoal blue, wine plum, burnt rose, and porcelain colors. Category accents now use colors from the same palette.

---

## 12. Completion evidence

The screenshots below were captured before the palette update recorded in section 11; they show the responsive layout, not the current colors.

### Desktop screenshot (1440px)
![Desktop dashboard](./screenshots/dashboard-desktop.png)

### Mobile screenshot (390px)
![Mobile dashboard](./screenshots/dashboard-mobile.png)

### Plan comparison
The final application follows the planned budgeting journey: users can review their balance and spending, create and manage income or expense transactions, filter the ledger, and inspect monthly and category summaries. It has five routes: the dashboard, transaction ledger, transaction detail, monthly summary, and a not-found page. The responsive Material UI interface uses bundled starter data and browser `localStorage`, without a public API or custom backend.

CSV export was deliberately removed, and an automated test suite was not included, as recorded above. Manual checks covered responsive layouts, keyboard navigation, validation, empty and storage-error states, and error recovery. The production build completes successfully. User data remains local to the browser and is lost if its local storage is cleared.
