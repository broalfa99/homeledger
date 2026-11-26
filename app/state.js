// HomeLedger state: loads the sample data, keeps every change the household
// makes, and saves it in the browser so a refresh keeps their work. All
// money maths lives here, so every view shows the same figures.

import { HOUSEHOLD, CATEGORIES, INCOME, TRANSACTIONS, BILLS, GOALS, MONTHLY_TOTALS, MONTHS } from './data.js';

const STORE_KEY = 'homeledger-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function defaultState() {
  return {
    household: clone(HOUSEHOLD),
    categories: clone(CATEGORIES),
    income: clone(INCOME),
    transactions: clone(TRANSACTIONS),
    bills: clone(BILLS),
    goals: clone(GOALS),
    monthlyTotals: clone(MONTHLY_TOTALS),
    month: '2026-11',
    currency: '$',
  };
}

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const state = loadStored() || defaultState();

export function save() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Private browsing or a host that blocks storage: the site still works
    // for this visit, it just does not remember changes.
  }
}

export function resetSampleData() {
  const fresh = defaultState();
  Object.keys(fresh).forEach((key) => { state[key] = fresh[key]; });
  save();
}

// --- money and dates -------------------------------------------------------

export function money(amount) {
  const n = Number(amount) || 0;
  const sign = n < 0 ? '-' : '';
  return sign + state.currency + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1000) return state.currency + (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return money(n);
}

export function niceDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function monthLabel(id) {
  const found = MONTHS.find((m) => m.id === id);
  return found ? found.label : id;
}

// --- figures for the selected month ---------------------------------------

export function monthTransactions(monthId) {
  return state.transactions
    .filter((t) => t.month === monthId)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function totalIncome() {
  return state.income.reduce((sum, item) => sum + item.amount, 0);
}

export function spentByCategory(monthId) {
  const spent = {};
  state.categories.forEach((c) => { spent[c.id] = 0; });
  state.transactions.forEach((t) => {
    if (t.month === monthId && t.category in spent) spent[t.category] += t.amount;
  });
  return spent;
}

export function totalSpent(monthId) {
  return Object.values(spentByCategory(monthId)).reduce((a, b) => a + b, 0);
}

// Spending without the savings transfer, so "spent" means money that left
// the household for goods and services.
export function totalSpentExcludingSavings(monthId) {
  const spent = spentByCategory(monthId);
  let total = 0;
  Object.keys(spent).forEach((id) => { if (id !== 'savings') total += spent[id]; });
  return total;
}

export function totalPlanned() {
  return state.categories.reduce((sum, c) => sum + c.planned, 0);
}

export function unpaidBillsTotal() {
  return state.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function nextBill() {
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay);
  return unpaid[0] || null;
}

export function categoryById(id) {
  return state.categories.find((c) => c.id === id) || { id, label: id, planned: 0, color: '#888888', note: '' };
}

// --- changes the household makes ------------------------------------------

export function addTransaction({ merchant, category, amount, date, note }) {
  const clean = {
    id: 't-u' + Date.now().toString(36),
    month: (date || '2026-11-01').slice(0, 7),
    date: date || '2026-11-26',
    merchant: merchant.trim(),
    category,
    amount: Math.round(Number(amount) * 100) / 100,
    note: (note || '').trim(),
  };
  state.transactions.push(clean);
  save();
  return clean;
}

export function deleteTransaction(id) {
  const index = state.transactions.findIndex((t) => t.id === id);
  if (index !== -1) state.transactions.splice(index, 1);
  save();
}

export function updatePlanned(categoryId, planned) {
  const cat = state.categories.find((c) => c.id === categoryId);
  if (!cat) return;
  cat.planned = Math.max(0, Math.round(Number(planned) || 0));
  save();
}

export function addCategory(label, planned) {
  const id = 'c-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36);
  const colors = ['#2f6f6a', '#7a9a3f', '#4a7fb5', '#c98a2b', '#b5546e', '#6a5fb0'];
  const cat = { id, label: label.trim(), planned: Math.max(0, Math.round(Number(planned) || 0)), color: colors[state.categories.length % colors.length], note: 'Added by the household' };
  state.categories.push(cat);
  save();
  return cat;
}

export function toggleBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  save();
}

export function addBill({ name, category, amount, dueDay }) {
  const bill = {
    id: 'b-u' + Date.now().toString(36),
    name: name.trim(),
    category,
    amount: Math.round(Number(amount) * 100) / 100,
    dueDay: Math.min(28, Math.max(1, Number(dueDay) || 1)),
    autopay: false,
    paid: false,
    note: 'Added by the household',
  };
  state.bills.push(bill);
  save();
  return bill;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + Math.round(Number(amount) * 100) / 100);
  save();
}

export function addGoal({ name, target, monthly }) {
  const goal = {
    id: 'g-u' + Date.now().toString(36),
    name: name.trim(),
    saved: 0,
    target: Math.max(1, Math.round(Number(target) || 0)),
    monthly: Math.max(0, Math.round(Number(monthly) || 0)),
    note: 'Added by the household',
  };
  state.goals.push(goal);
  save();
  return goal;
}

export function setMonth(monthId) {
  if (MONTHS.some((m) => m.id === monthId)) state.month = monthId;
  save();
}

export function setCurrency(symbol) {
  state.currency = symbol;
  save();
}

// Monthly totals for the trend chart: November is computed live from the
// transactions, the earlier months are the household's recorded totals.
export function trendMonths() {
  return state.monthlyTotals.map((row) => {
    if (row.month === '2026-11') return { ...row, spent: totalSpentExcludingSavings('2026-11') };
    return row;
  });
}
