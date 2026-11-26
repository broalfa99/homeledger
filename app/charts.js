// HomeLedger charts: small SVG builders, no library. Every chart is drawn
// from the household's own figures, with a text fallback beside it so the
// numbers are readable even before the picture loads.

import { money } from './state.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Donut of spending by category. `parts` is [{ label, value, color }].
// `caption` is the small line under the total in the middle of the ring.
export function donut(parts, size = 220, caption = null) {
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  if (total <= 0) return '<p class="chart-empty">No spending recorded yet.</p>';
  const radius = 84;
  const circ = 2 * Math.PI * radius;
  let offset = 0;
  const segments = parts.filter((p) => p.value > 0).map((p) => {
    const share = p.value / total;
    const len = share * circ;
    const seg = `<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return seg;
  }).join('');
  const top = parts.slice().sort((a, b) => b.value - a.value)[0];
  const small = caption || ('spent · top: ' + top.label);
  return `<svg class="donut" viewBox="0 0 220 220" width="${size}" height="${size}" role="img" aria-label="Spending by category chart">
    <circle cx="110" cy="110" r="${radius}" fill="none" stroke="#eef0ea" stroke-width="34" />
    ${segments}
    <text x="110" y="104" text-anchor="middle" class="donut-big">${money(total)}</text>
    <text x="110" y="126" text-anchor="middle" class="donut-small">${esc(small)}</text>
  </svg>`;
}

export function donutLegend(parts) {
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  return '<ul class="legend">' + parts.filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value)
    .map((p) => {
      const pct = total > 0 ? Math.round((p.value / total) * 100) : 0;
      return `<li><span class="swatch" style="background:${p.color}"></span><span class="legend-label">${esc(p.label)}</span><span class="legend-value">${money(p.value)} · ${pct}%</span></li>`;
    }).join('') + '</ul>';
}

// Vertical bars for the six-month trend. `rows` is [{ label, spent, income }].
export function trendBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.income)), 1);
  const height = 180;
  const bars = rows.map((r, i) => {
    const x = 14 + i * 52;
    const spentH = Math.round((r.spent / max) * height);
    const incomeH = Math.round((r.income / max) * height);
    return `<g>
      <rect x="${x}" y="${height - incomeH}" width="20" height="${incomeH}" rx="3" fill="#cfe3d8" />
      <rect x="${x + 22}" y="${height - spentH}" width="20" height="${spentH}" rx="3" fill="#2f6f6a" />
      <text x="${x + 21}" y="${height + 18}" text-anchor="middle" class="bar-label">${esc(r.label)}</text>
      <text x="${x + 21}" y="${height - spentH - 6}" text-anchor="middle" class="bar-value">${money(r.spent).replace('.00', '')}</text>
    </g>`;
  }).join('');
  return `<svg class="trend" viewBox="0 0 340 210" role="img" aria-label="Six month spending trend chart">${bars}</svg>
  <p class="chart-key"><span class="key-chip teal"></span> Spent &nbsp; <span class="key-chip pale"></span> Income ${money(rows[0].income)}</p>`;
}

// Horizontal budget bars: planned vs spent per category.
export function budgetBar(spent, planned) {
  const pct = planned > 0 ? Math.min(100, Math.round((spent / planned) * 100)) : 0;
  const over = planned > 0 && spent > planned;
  const cls = over ? 'bar-fill over' : pct >= 85 ? 'bar-fill warm' : 'bar-fill';
  return `<div class="h-bar" role="img" aria-label="${pct}% of budget spent"><div class="${cls}" style="width:${pct}%"></div></div>`;
}
