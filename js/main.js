// Mobile menu and footer year. Everything else is plain HTML.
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
