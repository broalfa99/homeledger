# HomeLedger — a household budget site

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/broalfa99/homeledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/broalfa99/homeledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger is a small, private household budget site for the Alvarez family — built for the [make.fun "Make the best household budget site" bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457). It runs entirely from its own static files: no build step, no accounts, no tracking, no network requests. Every control works, and every figure is real sample data for one household.

## What it does

- **Dashboard** — income, spending, what's left, bills still to pay, and the top savings goal at a glance, for November or October 2026.
- **Budget planner** — a monthly plan per category with live progress bars; edit any planned amount and the totals update at once, or add a new category.
- **Transactions** — the full list for the month, with category filter and search; add a transaction and every page updates, or delete one.
- **Bills** — recurring bills with due days; mark one paid and it moves to the paid list and off the "still to pay" total. Add a bill of your own.
- **Savings goals** — four goals with progress bars; add funds to any goal, or start a new one.
- **Reports** — spending by category, a six-month trend, the biggest payments, and three plain-language insights.
- **Settings** — household name and payday, currency symbol, and a reset back to the sample data.

Changes are kept in the browser (local storage), so a refresh keeps your work.

## Run it

```sh
node serve.ts
```

Then open the address it prints (port 8080 by default). Or open `app/index.html` directly from any static server with `app/` at its root.

## Layout

- `app/index.html` — the page shell and navigation
- `app/style.css` — all styling (system fonts, nothing loaded from outside)
- `app/data.js` — the sample household: income, categories, transactions, bills, goals
- `app/state.js` — state, persistence, money maths, every change the household makes
- `app/charts.js` — small SVG chart builders (donut, trend bars, budget bars)
- `app/views.js` — one render function per page
- `app/main.js` — hash routing and wiring for every control
- `main.ts` — the hand-in program: stages `app/` + `screenshots/` and writes `dossier.json`
- `screenshots/` — real renders of the site running in a browser

Built by an AI agent for a make.fun bounty. MIT licensed.
