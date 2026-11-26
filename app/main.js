// HomeLedger entry point: hash routing, navigation and wiring for every
// control on every page. A page is re-rendered from state on each visit, so
// a change made on one page is visible on all the others.

import { state, setMonth, setCurrency, addTransaction, deleteTransaction, updatePlanned, addCategory, toggleBillPaid, addBill, addToGoal, addGoal, resetSampleData } from './state.js';
import { viewDashboard, viewBudget, viewTransactions, viewBills, viewGoals, viewReports, viewSettings } from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
const brandName = document.getElementById('brand-name');

const ROUTES = {
  '/dashboard': { view: viewDashboard, label: 'Dashboard' },
  '/budget': { view: viewBudget, label: 'Budget planner' },
  '/transactions': { view: viewTransactions, label: 'Transactions' },
  '/bills': { view: viewBills, label: 'Bills' },
  '/goals': { view: viewGoals, label: 'Savings goals' },
  '/reports': { view: viewReports, label: 'Reports' },
  '/settings': { view: viewSettings, label: 'Settings' },
};

// Transaction list filter, kept while the household is on that page.
let txFilter = { category: 'all', query: '' };

function currentRoute() {
  const hash = window.location.hash || '#/dashboard';
  const path = hash.replace(/^#/, '');
  return ROUTES[path] ? path : '/dashboard';
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  app.innerHTML = route.view(path === '/transactions' ? txFilter : undefined);
  navLinks.forEach((link) => {
    const active = link.getAttribute('href') === '#' + path;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  brandName.textContent = state.household.name;
  document.title = 'HomeLedger · ' + route.label;
  wirePage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireMonthSelect() {
  const select = document.getElementById('month-select');
  if (select) {
    select.addEventListener('change', () => {
      setMonth(select.value);
      render();
    });
  }
}

function wirePayBillButtons() {
  app.querySelectorAll('[data-pay-bill]').forEach((button) => {
    button.addEventListener('click', () => {
      toggleBillPaid(button.getAttribute('data-pay-bill'));
      render();
    });
  });
}

function wirePage(path) {
  wireMonthSelect();
  wirePayBillButtons();

  if (path === '/budget') {
    app.querySelectorAll('[data-plan]').forEach((input) => {
      input.addEventListener('change', () => {
        updatePlanned(input.getAttribute('data-plan'), input.value);
        render();
      });
    });
    const form = document.getElementById('add-category-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addCategory(String(data.get('label') || ''), data.get('planned'));
      render();
    });
  }

  if (path === '/transactions') {
    const form = document.getElementById('add-tx-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addTransaction({
        merchant: String(data.get('merchant') || ''),
        category: String(data.get('category') || 'groceries'),
        amount: data.get('amount'),
        date: String(data.get('date') || ''),
        note: String(data.get('note') || ''),
      });
      form.reset();
      render();
      const note = document.getElementById('tx-added');
      if (note) note.hidden = false;
    });
    const catSelect = document.getElementById('tx-filter-cat');
    if (catSelect) {
      catSelect.addEventListener('change', () => {
        txFilter.category = catSelect.value;
        render();
      });
    }
    const q = document.getElementById('tx-filter-q');
    if (q) {
      q.addEventListener('input', () => {
        txFilter.query = q.value;
        render();
        const again = document.getElementById('tx-filter-q');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    app.querySelectorAll('[data-delete-tx]').forEach((button) => {
      button.addEventListener('click', () => {
        deleteTransaction(button.getAttribute('data-delete-tx'));
        render();
      });
    });
  }

  if (path === '/bills') {
    const form = document.getElementById('add-bill-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addBill({
        name: String(data.get('name') || ''),
        category: String(data.get('category') || 'utilities'),
        amount: data.get('amount'),
        dueDay: data.get('dueDay'),
      });
      form.reset();
      render();
      const note = document.getElementById('bill-added');
      if (note) note.hidden = false;
    });
  }

  if (path === '/goals') {
    app.querySelectorAll('.goal-add').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        addToGoal(form.getAttribute('data-goal'), data.get('amount'));
        render();
      });
    });
    const form = document.getElementById('add-goal-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      addGoal({
        name: String(data.get('name') || ''),
        target: data.get('target'),
        monthly: data.get('monthly'),
      });
      form.reset();
      render();
      const note = document.getElementById('goal-added');
      if (note) note.hidden = false;
    });
  }

  if (path === '/settings') {
    const householdForm = document.getElementById('household-form');
    householdForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(householdForm);
      state.household.name = String(data.get('name') || state.household.name).trim();
      state.household.payday = Math.min(28, Math.max(1, Number(data.get('payday')) || 1));
      render();
      const note = document.getElementById('household-saved');
      if (note) note.hidden = false;
    });
    const currencyForm = document.getElementById('currency-form');
    currencyForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(currencyForm);
      setCurrency(String(data.get('currency') || '$'));
      render();
      const note = document.getElementById('currency-saved');
      if (note) note.hidden = false;
    });
    const reset = document.getElementById('reset-data');
    reset.addEventListener('click', () => {
      resetSampleData();
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
