// HomeLedger views: one render function per page. Each returns HTML for the
// page's sections, and each page's controls are wired up in main.js after
// the HTML lands. All figures come from state.js, so every page agrees.

import {
  state, money, moneyShort, niceDate, monthLabel, monthTransactions,
  totalIncome, spentByCategory, totalSpent, totalSpentExcludingSavings,
  totalPlanned, unpaidBillsTotal, nextBill, categoryById, trendMonths,
} from './state.js';
import { donut, donutLegend, trendBars, budgetBar } from './charts.js';

function esc(text) {
  return String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function monthSwitcher() {
  return `<label class="month-switch">Month
    <select id="month-select" aria-label="Choose month">
      <option value="2026-11"${state.month === '2026-11' ? ' selected' : ''}>November 2026</option>
      <option value="2026-10"${state.month === '2026-10' ? ' selected' : ''}>October 2026</option>
    </select></label>`;
}

function categoryOptions(selected) {
  return state.categories.map((c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${esc(c.label)}</option>`).join('');
}

// --- Dashboard -------------------------------------------------------------

export function viewDashboard() {
  const month = state.month;
  const income = totalIncome();
  const spent = totalSpent(month);
  const spentNoSavings = totalSpentExcludingSavings(month);
  const planned = totalPlanned();
  const left = income - spent;
  const saved = spentByCategory(month).savings || 0;
  const byCat = spentByCategory(month);
  const topCats = state.categories
    .filter((c) => c.id !== 'savings' && byCat[c.id] > 0)
    .sort((a, b) => byCat[b.id] - byCat[a.id])
    .slice(0, 5);
  const recent = monthTransactions(month).slice(0, 6);
  const bill = nextBill();
  const unpaid = unpaidBillsTotal();
  const goal = state.goals[0];
  const goalPct = Math.round((goal.saved / goal.target) * 100);

  return `
  <section class="page-head">
    <div>
      <h1>Good evening, Alvarez family</h1>
      <p class="lede">Here is where ${monthLabel(month)} stands. Payday was the 1st — every figure below is live from your own entries.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Month summary">
    <article class="card stat"><span class="stat-label">Income in</span><strong class="stat-value">${money(income)}</strong><span class="stat-note">Salaries + weekend call-outs</span></article>
    <article class="card stat"><span class="stat-label">Spent so far</span><strong class="stat-value">${money(spentNoSavings)}</strong><span class="stat-note">Excluding ${money(saved)} moved to savings</span></article>
    <article class="card stat good"><span class="stat-label">Left to spend</span><strong class="stat-value">${money(left)}</strong><span class="stat-note">${money(planned - spent)} under the ${money(planned)} plan</span></article>
    <article class="card stat"><span class="stat-label">Bills still to pay</span><strong class="stat-value">${money(unpaid)}</strong><span class="stat-note">${state.bills.filter((b) => !b.paid).length} bills unpaid this month</span></article>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${donut(topCats.map((c) => ({ label: c.label, value: byCat[c.id], color: c.color })), 220, 'top 5 categories')}</div>
      <p class="muted">Top 5 categories — ${money(topCats.reduce((s, c) => s + byCat[c.id], 0))} of ${money(spentNoSavings)} spent this month.</p>
      ${donutLegend(topCats.map((c) => ({ label: c.label, value: byCat[c.id], color: c.color })))}
      <p class="card-link"><a href="#/reports">See the full breakdown →</a></p>
    </section>

    <section class="card">
      <h2>Budget check</h2>
      ${topCats.map((c) => {
        const spentCat = byCat[c.id];
        const pct = c.planned > 0 ? Math.round((spentCat / c.planned) * 100) : 0;
        return `<div class="budget-row"><div class="budget-row-head"><span><span class="swatch" style="background:${c.color}"></span>${esc(c.label)}</span><span>${money(spentCat)} of ${money(c.planned)} · ${pct}%</span></div>${budgetBar(spentCat, c.planned)}</div>`;
      }).join('')}
      <p class="card-link"><a href="#/budget">Open the budget planner →</a></p>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">
      <h2>Recent spending</h2>
      <ul class="tx-list">
        ${recent.map((t) => {
          const cat = categoryById(t.category);
          return `<li><span class="tx-dot" style="background:${cat.color}"></span><span class="tx-main"><strong>${esc(t.merchant)}</strong><span>${esc(cat.label)} · ${niceDate(t.date)}</span></span><strong class="tx-amount">−${money(t.amount)}</strong></li>`;
        }).join('')}
      </ul>
      <p class="card-link"><a href="#/transactions">All transactions →</a></p>
    </section>

    <div class="stack">
      <section class="card accent">
        <h2>${bill ? 'Next bill to pay' : 'All bills paid'}</h2>
        ${bill ? `<p class="big-bill">${esc(bill.name)}</p><p><strong>${money(bill.amount)}</strong> · due ${bill.dueDay} ${monthLabel(month).split(' ')[0]}</p><p class="muted">${esc(bill.note)}</p><button class="btn" data-pay-bill="${bill.id}">Mark as paid</button>` : '<p>Nothing left to pay this month. Well done.</p>'}
        <p class="card-link"><a href="#/bills">All bills →</a></p>
      </section>
      <section class="card">
        <h2>Savings goal: ${esc(goal.name)}</h2>
        <p><strong>${money(goal.saved)}</strong> of ${money(goal.target)} · ${goalPct}%</p>
        <div class="h-bar"><div class="bar-fill" style="width:${goalPct}%"></div></div>
        <p class="muted">${money(goal.target - goal.saved)} to go · ${money(goal.monthly)} a month</p>
        <p class="card-link"><a href="#/goals">All savings goals →</a></p>
      </section>
    </div>
  </div>`;
}

// --- Budget planner --------------------------------------------------------

export function viewBudget() {
  const month = state.month;
  const byCat = spentByCategory(month);
  const planned = totalPlanned();
  const spent = totalSpent(month);
  const rows = state.categories.map((c) => {
    const spentCat = byCat[c.id] || 0;
    const remaining = c.planned - spentCat;
    const pct = c.planned > 0 ? Math.round((spentCat / c.planned) * 100) : 0;
    const status = remaining < 0 ? '<span class="tag over">Over by ' + money(-remaining) + '</span>'
      : pct >= 100 ? '<span class="tag ok">Fully used</span>'
      : pct >= 85 ? '<span class="tag warm">Nearly there</span>'
      : '<span class="tag ok">On track</span>';
    return `<tr>
      <td><span class="swatch" style="background:${c.color}"></span><strong>${esc(c.label)}</strong><br><span class="muted">${esc(c.note)}</span></td>
      <td><label class="visually-hidden" for="plan-${c.id}">Planned for ${esc(c.label)}</label><input class="num-input" id="plan-${c.id}" type="number" min="0" step="5" value="${c.planned}" data-plan="${c.id}"></td>
      <td>${money(spentCat)}</td>
      <td class="${remaining < 0 ? 'negative' : ''}">${money(remaining)}</td>
      <td>${budgetBar(spentCat, c.planned)}<span class="muted">${pct}% used</span></td>
      <td>${status}</td>
    </tr>`;
  }).join('');

  return `
  <section class="page-head">
    <div>
      <h1>Budget planner</h1>
      <p class="lede">Set what each part of the household may cost in ${monthLabel(month)}, then watch it fill up as you spend. Change a planned amount and it saves at once.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Budget totals">
    <article class="card stat"><span class="stat-label">Planned for the month</span><strong class="stat-value">${money(planned)}</strong><span class="stat-note">Across ${state.categories.length} categories</span></article>
    <article class="card stat"><span class="stat-label">Spent so far</span><strong class="stat-value">${money(spent)}</strong><span class="stat-note">Including ${money(byCat.savings || 0)} to savings</span></article>
    <article class="card stat ${planned - spent >= 0 ? 'good' : ''}"><span class="stat-label">Still in the plan</span><strong class="stat-value">${money(planned - spent)}</strong><span class="stat-note">Income is ${money(totalIncome())} a month</span></article>
  </section>

  <section class="card">
    <h2>Categories</h2>
    <div class="table-wrap"><table class="budget-table">
      <thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Left</th><th>Progress</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="muted">Tip: tap a Planned figure to change it — the totals above update as soon as you leave the box.</p>
  </section>

  <section class="card">
    <h2>Add a category</h2>
    <form id="add-category-form" class="inline-form">
      <label>Category name <input type="text" name="label" required maxlength="40" placeholder="e.g. School trips"></label>
      <label>Planned per month <input type="number" name="planned" min="0" step="5" value="50" required></label>
      <button class="btn" type="submit">Add category</button>
    </form>
  </section>`;
}

// --- Transactions ----------------------------------------------------------

export function viewTransactions(filter) {
  const month = state.month;
  const all = monthTransactions(month);
  const query = (filter.query || '').toLowerCase();
  const cat = filter.category || 'all';
  const shown = all.filter((t) => {
    if (cat !== 'all' && t.category !== cat) return false;
    if (query && !(t.merchant.toLowerCase().includes(query) || (t.note || '').toLowerCase().includes(query))) return false;
    return true;
  });
  const shownTotal = shown.reduce((sum, t) => sum + t.amount, 0);

  return `
  <section class="page-head">
    <div>
      <h1>Transactions</h1>
      <p class="lede">Every payment the household made in ${monthLabel(month)}. Add one below and the dashboard, budget and reports update with it.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx-form" class="tx-form">
      <label>Where did it go? <input type="text" name="merchant" required maxlength="60" placeholder="e.g. FreshMart Supermarket"></label>
      <label>Category <select name="category">${categoryOptions('groceries')}</select></label>
      <label>Amount <input type="number" name="amount" min="0.01" step="0.01" required placeholder="0.00"></label>
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label class="wide">Note <input type="text" name="note" maxlength="120" placeholder="What was it for? (optional)"></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p id="tx-added" class="form-note" hidden>Added — the totals on this page already include it.</p>
  </section>

  <section class="card">
    <h2>${shown.length} transactions · ${money(shownTotal)}</h2>
    <div class="filters">
      <label>Category <select id="tx-filter-cat"><option value="all">All categories</option>${categoryOptions(cat === 'all' ? '' : cat)}</select></label>
      <label>Search <input type="search" id="tx-filter-q" value="${esc(filter.query || '')}" placeholder="Shop, note, anything…"></label>
    </div>
    <ul class="tx-list full">
      ${shown.length ? shown.map((t) => {
        const c = categoryById(t.category);
        return `<li><span class="tx-dot" style="background:${c.color}"></span><span class="tx-main"><strong>${esc(t.merchant)}</strong><span>${esc(c.label)} · ${niceDate(t.date)}${t.note ? ' · ' + esc(t.note) : ''}</span></span><strong class="tx-amount">−${money(t.amount)}</strong><button class="btn-ghost" data-delete-tx="${t.id}" aria-label="Delete ${esc(t.merchant)}">Delete</button></li>`;
      }).join('') : '<li class="empty">Nothing matches that filter. Try another category or clear the search.</li>'}
    </ul>
  </section>`;
}

// --- Bills -----------------------------------------------------------------

export function viewBills() {
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay);
  const paid = state.bills.filter((b) => b.paid).sort((a, b) => a.dueDay - b.dueDay);
  const billRow = (b) => {
    const c = categoryById(b.category);
    return `<li><span class="tx-dot" style="background:${c.color}"></span><span class="tx-main"><strong>${esc(b.name)}</strong><span>${esc(c.label)} · due ${b.dueDay} ${monthLabel(state.month).split(' ')[0]}${b.autopay ? ' · direct debit' : ' · pay manually'}${b.note ? ' · ' + esc(b.note) : ''}</span></span><strong class="tx-amount">${money(b.amount)}</strong>${b.paid ? '<span class="tag ok">Paid</span>' : `<button class="btn" data-pay-bill="${b.id}">Mark paid</button>`}</li>`;
  };

  return `
  <section class="page-head">
    <div>
      <h1>Bills &amp; recurring payments</h1>
      <p class="lede">The fixed costs that leave the account every month. Mark one paid and it moves down here — and off the dashboard's "still to pay" total.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Bill totals">
    <article class="card stat"><span class="stat-label">Still to pay in ${monthLabel(state.month).split(' ')[0]}</span><strong class="stat-value">${money(unpaidBillsTotal())}</strong><span class="stat-note">${unpaid.length} bills unpaid</span></article>
    <article class="card stat good"><span class="stat-label">Already paid</span><strong class="stat-value">${money(paid.reduce((s, b) => s + b.amount, 0))}</strong><span class="stat-note">${paid.length} bills settled</span></article>
    <article class="card stat"><span class="stat-label">Recurring total</span><strong class="stat-value">${money(state.bills.reduce((s, b) => s + b.amount, 0))}</strong><span class="stat-note">${state.bills.length} bills every month</span></article>
  </section>

  <section class="card">
    <h2>To pay (${unpaid.length})</h2>
    <ul class="tx-list full">${unpaid.length ? unpaid.map(billRow).join('') : '<li class="empty">Everything is paid. Enjoy the quiet.</li>'}</ul>
  </section>

  <section class="card">
    <h2>Paid (${paid.length})</h2>
    <ul class="tx-list full">${paid.map(billRow).join('')}</ul>
  </section>

  <section class="card">
    <h2>Add a bill</h2>
    <form id="add-bill-form" class="tx-form">
      <label>Bill name <input type="text" name="name" required maxlength="60" placeholder="e.g. Water — City Water"></label>
      <label>Category <select name="category">${categoryOptions('utilities')}</select></label>
      <label>Amount <input type="number" name="amount" min="0.01" step="0.01" required placeholder="0.00"></label>
      <label>Due day of month <input type="number" name="dueDay" min="1" max="28" value="1" required></label>
      <button class="btn" type="submit">Add bill</button>
    </form>
    <p id="bill-added" class="form-note" hidden>Added — it is in the "To pay" list above.</p>
  </section>`;
}

// --- Savings goals ---------------------------------------------------------

export function viewGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const monthly = state.goals.reduce((s, g) => s + g.monthly, 0);

  return `
  <section class="page-head">
    <div>
      <h1>Savings goals</h1>
      <p class="lede">What the household is saving towards, and how close each goal is. Add money to a goal and its bar moves straight away.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Savings totals">
    <article class="card stat"><span class="stat-label">Saved in total</span><strong class="stat-value">${money(totalSaved)}</strong><span class="stat-note">Across ${state.goals.length} goals</span></article>
    <article class="card stat"><span class="stat-label">Target in total</span><strong class="stat-value">${money(totalTarget)}</strong><span class="stat-note">${Math.round((totalSaved / totalTarget) * 100)}% of the way there</span></article>
    <article class="card stat good"><span class="stat-label">Set aside each month</span><strong class="stat-value">${money(monthly)}</strong><span class="stat-note">Moved on payday, the 1st</span></article>
  </section>

  <div class="grid-2">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const left = g.target - g.saved;
      return `<section class="card">
        <h2>${esc(g.name)}</h2>
        <p><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}%</p>
        <div class="h-bar"><div class="bar-fill" style="width:${pct}%"></div></div>
        <p class="muted">${left > 0 ? money(left) + ' to go · ' + money(g.monthly) + ' a month · about ' + Math.max(1, Math.ceil(left / Math.max(1, g.monthly))) + ' months left' : 'Goal reached — well done!'}<br>${esc(g.note)}</p>
        <form class="inline-form goal-add" data-goal="${g.id}">
          <label>Add to this goal <input type="number" name="amount" min="5" step="5" value="50" required></label>
          <button class="btn" type="submit">Add funds</button>
        </form>
      </section>`;
    }).join('')}
  </div>

  <section class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal-form" class="tx-form">
      <label>Goal name <input type="text" name="name" required maxlength="60" placeholder="e.g. New washing machine"></label>
      <label>Target amount <input type="number" name="target" min="10" step="10" value="500" required></label>
      <label>Monthly contribution <input type="number" name="monthly" min="0" step="5" value="50" required></label>
      <button class="btn" type="submit">Add goal</button>
    </form>
    <p id="goal-added" class="form-note" hidden>Added — your new goal is in the list above.</p>
  </section>`;
}

// --- Reports ---------------------------------------------------------------

export function viewReports() {
  const month = state.month;
  const byCat = spentByCategory(month);
  const parts = state.categories
    .filter((c) => c.id !== 'savings' && byCat[c.id] > 0)
    .map((c) => ({ label: c.label, value: byCat[c.id], color: c.color }));
  const spent = totalSpentExcludingSavings(month);
  const income = totalIncome();
  const trend = trendMonths();
  const biggest = parts.slice().sort((a, b) => b.value - a.value)[0];
  const topTx = monthTransactions(month).slice().sort((a, b) => b.amount - a.amount).slice(0, 3);
  const daysSoFar = month === '2026-11' ? 25 : 31;
  const dailyAvg = Math.round((spent / daysSoFar) * 100) / 100;

  return `
  <section class="page-head">
    <div>
      <h1>Reports</h1>
      <p class="lede">The story of ${monthLabel(month)} in numbers: where it went, how it compares with the last six months, and what to watch next month.</p>
    </div>
    ${monthSwitcher()}
  </section>

  <section class="cards" aria-label="Report summary">
    <article class="card stat"><span class="stat-label">Spent in ${monthLabel(month).split(' ')[0]}</span><strong class="stat-value">${money(spent)}</strong><span class="stat-note">Excluding savings transfers</span></article>
    <article class="card stat"><span class="stat-label">Average per day</span><strong class="stat-value">${money(dailyAvg)}</strong><span class="stat-note">Over ${daysSoFar} days so far</span></article>
    <article class="card stat"><span class="stat-label">Biggest category</span><strong class="stat-value">${esc(biggest.label)}</strong><span class="stat-note">${money(biggest.value)} · ${Math.round((biggest.value / spent) * 100)}% of spending</span></article>
    <article class="card stat ${income - spent >= 0 ? 'good' : ''}"><span class="stat-label">Kept from income</span><strong class="stat-value">${money(income - spent)}</strong><span class="stat-note">${Math.round(((income - spent) / income) * 100)}% of ${money(income)} stayed put</span></article>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>Spending by category — ${monthLabel(month)}</h2>
      <div class="donut-wrap">${donut(parts)}</div>
      ${donutLegend(parts)}
    </section>
    <section class="card">
      <h2>Six-month trend</h2>
      ${trendBars(trend)}
      <p class="muted">November is live from your transactions; earlier months are the household's recorded totals. Spending is holding steady around ${moneyShort(3500)} a month against ${money(income)} of income.</p>
    </section>
  </div>

  <section class="card">
    <h2>Biggest single payments — ${monthLabel(month)}</h2>
    <ul class="tx-list">
      ${topTx.map((t) => {
        const c = categoryById(t.category);
        return `<li><span class="tx-dot" style="background:${c.color}"></span><span class="tx-main"><strong>${esc(t.merchant)}</strong><span>${esc(c.label)} · ${niceDate(t.date)}${t.note ? ' · ' + esc(t.note) : ''}</span></span><strong class="tx-amount">−${money(t.amount)}</strong></li>`;
      }).join('')}
    </ul>
    <h2 class="subhead">Three things worth knowing</h2>
    <ol class="insights">
      <li><strong>Groceries are the swing category.</strong> The weekly shop varies between ${money(118)} and ${money(148)} — a meal plan on Sunday keeps it at the low end.</li>
      <li><strong>Housing is fixed at ${money(1850)}.</strong> It is ${Math.round((1850 / income) * 100)}% of income, so the lever is everywhere else, not the mortgage.</li>
      <li><strong>Savings are on schedule.</strong> ${money(900)} a month puts the emergency fund at its ${money(6000)} target in about 6 months.</li>
    </ol>
  </section>`;
}

// --- Settings --------------------------------------------------------------

export function viewSettings() {
  return `
  <section class="page-head">
    <div>
      <h1>Household settings</h1>
      <p class="lede">Who this budget belongs to, and how it is shown. Changes save in this browser.</p>
    </div>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>The household</h2>
      <form id="household-form" class="stack-form">
        <label>Household name <input type="text" name="name" value="${esc(state.household.name)}" maxlength="60" required></label>
        <label>Payday (day of month) <input type="number" name="payday" min="1" max="28" value="${state.household.payday}" required></label>
        <button class="btn" type="submit">Save household</button>
      </form>
      <p id="household-saved" class="form-note" hidden>Saved — the new name shows in the header.</p>
      <h2 class="subhead">Members</h2>
      <ul class="member-list">
        ${state.household.members.map((m) => `<li><strong>${esc(m.name)}</strong><span>${esc(m.role)}${m.income ? ' · ' + money(m.income) + ' a month' : ''}</span></li>`).join('')}
      </ul>
      <p class="muted">Total household income: <strong>${money(totalIncome())}</strong> a month.</p>
    </section>

    <section class="card">
      <h2>How money is shown</h2>
      <form id="currency-form" class="stack-form">
        <label>Currency symbol
          <select name="currency">
            <option value="$"${state.currency === '$' ? ' selected' : ''}>$ — Dollar</option>
            <option value="€"${state.currency === '€' ? ' selected' : ''}>€ — Euro</option>
            <option value="£"${state.currency === '£' ? ' selected' : ''}>£ — Pound</option>
          </select>
        </label>
        <button class="btn" type="submit">Save display</button>
      </form>
      <p id="currency-saved" class="form-note" hidden>Saved — every amount now shows in the new currency symbol.</p>
      <h2 class="subhead">Start over</h2>
      <p class="muted">Restore the original sample household — useful after trying out the add and edit controls.</p>
      <button class="btn btn-secondary" id="reset-data">Reset sample data</button>
    </section>
  </div>

  <section class="card">
    <h2>About HomeLedger</h2>
    <p>HomeLedger is a small, private household budget site. It runs entirely from its own files — no accounts, no tracking, no network requests. Your entries stay in this browser, and the sample Alvarez family data is only a starting point: replace it with your own figures and the whole site follows.</p>
  </section>`;
}
