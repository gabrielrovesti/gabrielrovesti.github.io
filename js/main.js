// Language, mobile menu and footer year. Everything else is plain HTML.
// tr() picks the text for the page's language: it.html is Italian, everything else is English.
const tr = (en, it) => (document.documentElement.lang === 'it' ? it : en);
try {
  // Whoever chose Italian goes back to the Italian home page from everywhere.
  if (document.querySelector('.lang')) localStorage.setItem('lang', document.documentElement.lang);
  else if (localStorage.getItem('lang') === 'it') {
    for (const a of document.querySelectorAll('.top a[href*="index.html"]')) a.href = a.getAttribute('href').replace('index.html', 'it.html');
  }
} catch { /* Not remembered: the links go to the English page. */ }

const button = document.querySelector('.burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}

button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); button.focus(); }
});

document.getElementById('year').textContent = new Date().getFullYear();
