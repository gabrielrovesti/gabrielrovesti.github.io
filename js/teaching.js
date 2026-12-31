// Teaching: the wall of lessons. Without it the dots, the totals and the table still work.
const wall = document.querySelector('.wall');
const month = document.getElementById('month');
const keys = [...document.querySelectorAll('.keys-row button')];
const names = keys.map(key => key.childNodes[1].textContent.trim());

function show(e) {
  const g = e.target.closest('g');
  if (!g) return;
  const counts = g.dataset.c.split(',').map(Number);
  const total = counts.reduce((a, b) => a + b, 0);
  const parts = counts.map((n, i) => (n ? `${names[i]} ${n}` : '')).filter(Boolean);
  month.textContent = total ? `${g.dataset.m}: ${total} ${total === 1 ? 'lesson' : 'lessons'}. ${parts.join(', ')}.` : `${g.dataset.m}: nothing on file.`;
}
wall.addEventListener('pointerover', show);
wall.addEventListener('click', show);

for (const key of keys) {
  key.addEventListener('click', () => {
    const on = key.getAttribute('aria-pressed') !== 'true';
    for (const k of keys) k.setAttribute('aria-pressed', String(on && k === key));
    if (on) wall.dataset.only = key.dataset.f;
    else delete wall.dataset.only;
  });
}

// Dots land and red circles are drawn the first time they are seen.
const once = new IntersectionObserver(list => {
  for (const { target, isIntersecting } of list) if (isIntersecting) { target.classList.add('go'); once.unobserve(target); }
}, { threshold: 0.25 });
document.querySelectorAll('.wall, .notebook li').forEach(el => once.observe(el));
