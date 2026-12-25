// The RAL simulator: a joke with a real 2026 tax calculation inside.
const $ = id => document.getElementById(id);
const euro = n => '€' + Math.round(n).toLocaleString('en-GB');
const BASE = 24000;
const SPRITZ = 4;

// Tax on income split into [upper limit, rate] bands.
function bands(income, table) {
  let tax = 0, from = 0;
  for (const [to, rate] of table) {
    if (income > from) tax += (Math.min(income, to) - from) * rate;
    from = to;
  }
  return tax;
}

// Yearly take-home pay for a private employee in Padua, for a RAL from 18,000 to 120,000.
function pay(ral) {
  const social = ral * 0.0919 + Math.max(0, ral - 56224) * 0.01;
  const income = ral - social;

  let off = 0;
  if (income <= 28000) off = 1910 + 1190 * (28000 - income) / 13000;
  else if (income <= 50000) off = 1910 * (50000 - income) / 22000;
  if (income > 25000 && income <= 35000) off += 65;
  if (income > 20000 && income <= 32000) off += 1000;
  else if (income > 32000 && income <= 40000) off += 1000 * (40000 - income) / 8000;

  const tax = Math.max(0, bands(income, [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]]) - off);
  const local = income * 0.0123 + bands(income, [[28000, 0.0078], [50000, 0.0079], [Infinity, 0.008]]);
  const bonus = income <= 20000 ? income * 0.048 : 0;
  return { social, tax, local, bonus, net: income - tax - local + bonus };
}

// The offer
const boxes = [...document.querySelectorAll('.cand input')];
const perks = [
  'Meal vouchers. They work in one bar.',
  'A young and dynamic environment.',
  'Table football, booked until March.',
  'Working from home, one Friday a month, if the Friday agrees.',
  'Real room for growth. The room is quite small.',
  'A water bottle with our logo.',
  'That was our final offer. HR has gone for coffee.'
];

function showOffer() {
  const offer = BASE + boxes.reduce((sum, b) => sum + (b.checked ? Number(b.dataset.d) : 0), 0);
  const month = pay(offer).net / 13;
  const spritz = Math.round(month / SPRITZ);
  $('offer').textContent = euro(offer);
  $('net').textContent = euro(month);
  $('count').textContent = spritz;
  $('glasses').innerHTML = '<svg><use href="#spritz"/></svg>'.repeat(Math.round(spritz / 10));
  for (const b of boxes) b.closest('li').querySelector('.hr').hidden = !b.checked;
  $('end').hidden = !boxes.every(b => b.checked);
  return euro(offer);
}

for (const box of boxes) box.addEventListener('change', () => {
  const offer = showOffer();
  const reply = box.checked ? box.closest('li').querySelector('.hr').textContent + ' ' : '';
  $('say').textContent = `${reply}Our offer: ${offer}.` + ($('end').hidden ? '' : ' There is a result below the list.');
});

$('all').addEventListener('click', () => {
  for (const b of boxes) b.checked = true;
  showOffer();
  $('end').focus();
});

let asked = 0;
$('ask').addEventListener('click', () => {
  if (asked === perks.length) return;
  const li = document.createElement('li');
  li.textContent = perks[asked++];
  $('perks').append(li);
  $('say').textContent = li.textContent;
  if (asked === perks.length) $('ask').setAttribute('aria-disabled', 'true');
});

// Your own pay
function showYours() {
  const ral = Number($('ral').value.replace(/[€\s.,]/g, ''));
  const ok = ral >= 18000 && ral <= 120000;
  $('ral').setAttribute('aria-invalid', String(!ok));
  if (!ok) { $('result').textContent = 'Type a whole number from 18,000 to 120,000.'; return; }
  const p = pay(ral), month = p.net / Number($('months').value);
  const rows = [['Social security', -p.social], ['Income tax', -p.tax], ['Veneto and Padua', -p.local]];
  if (p.bonus) rows.push(['Tax-wedge bonus', p.bonus]);
  rows.push(['Yours, per year', p.net]);
  $('result').innerHTML = `<p class="big">${euro(month)}</p><p>a month, or ${Math.round(month / SPRITZ)} spritz.</p><dl>` +
    rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v < 0 ? '\u2212' : ''}${euro(Math.abs(v))}</dd></div>`).join('') + '</dl>';
}
let wait;
$('ral').addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(showYours, 500); });
$('months').addEventListener('change', showYours);
$('form').addEventListener('submit', e => { e.preventDefault(); showYours(); });

showOffer();
showYours();
