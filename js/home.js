// Projects: each card opens in a sheet, with previous and next.
// Everything shown comes from the cards in index.html, which are complete without this script.
const cards = [...document.querySelectorAll('.card')];
const sheet = document.createElement('dialog');
sheet.className = 'sheet';
sheet.setAttribute('aria-labelledby', 'sheet-title');
document.body.append(sheet);

const links = cards.map((card, i) => {
  const title = card.querySelector('h3');
  const link = title.querySelector('a');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = title.textContent;
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => { show(i); sheet.showModal(); title2().focus(); });
  title.replaceChildren(button);
  return link;
});

const title2 = () => sheet.querySelector('h2');
let now = 0;

function show(i) {
  now = (i + cards.length) % cards.length;
  const card = cards[now];
  const art = card.querySelector('.art').cloneNode(true);
  const inside = document.createElement('div');
  inside.className = 'inside';
  inside.innerHTML = '<h2 id="sheet-title" tabindex="-1"></h2>';
  inside.firstChild.textContent = card.querySelector('h3').textContent;
  inside.append(card.querySelector('.simple').cloneNode(true), ...[...card.querySelector('.full').children].map(e => e.cloneNode(true)));
  // One level up: in the sheet these sit right under the title.
  for (const h4 of inside.querySelectorAll('h4')) {
    const h3 = document.createElement('h3');
    h3.textContent = h4.textContent;
    h4.replaceWith(h3);
  }
  const keys = document.createElement('div');
  keys.className = 'keys';
  keys.innerHTML = `<button type="button" data-step="-1" aria-label="${tr('Previous project', 'Progetto precedente')}">←</button><button type="button" data-step="1" aria-label="${tr('Next project', 'Progetto successivo')}">→</button><button type="button" class="close">${tr('Close', 'Chiudi')}</button>`;
  if (links[now]) {
    const link = links[now].cloneNode();
    link.textContent = 'GitHub';
    keys.prepend(link);
  }
  sheet.style.setProperty('--c', card.style.getPropertyValue('--c'));
  sheet.classList.add('go');
  sheet.replaceChildren(art, inside, keys);
  sheet.scrollTop = 0;
}

function step(by) { show(now + by); title2().focus(); }

sheet.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('.close')) sheet.close();
  else if (e.target.dataset.step) step(Number(e.target.dataset.step));
});
sheet.addEventListener('keydown', e => {
  if (e.target.closest('pre')) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
sheet.addEventListener('close', () => cards[now].querySelector('button').focus());

// Each drawing moves once whenever it scrolls into view.
const seen = new IntersectionObserver(list => {
  for (const { target, isIntersecting } of list) target.classList.toggle('go', isIntersecting);
}, { threshold: 0.6 });
cards.forEach(card => seen.observe(card));

// Bursts pop and stickers land the first time they are seen.
const once = new IntersectionObserver(list => {
  for (const { target, isIntersecting } of list) if (isIntersecting) { target.classList.add('go'); once.unobserve(target); }
}, { threshold: 0.25 });
document.querySelectorAll('.album li').forEach((li, i) => li.style.setProperty('--n', i));
document.querySelectorAll('.frame, .album').forEach(el => once.observe(el));

// Notes: the bookshelf, read from the notes page so it is always up to date.
const library = document.querySelector('.library');
fetch(library.href).then(r => r.text()).then(text => {
  const page = new DOMParser().parseFromString(text, 'text/html');
  let n = 0;
  for (const part of ['bachelor', 'master']) {
    for (const course of page.querySelectorAll(`#${part} .course`)) {
      const spine = document.createElement('i');
      const pages = [...course.querySelectorAll('[data-p]')].reduce((sum, a) => sum + Number(a.dataset.p), 0);
      spine.style.cssText = `--p:${pages + 40};--n:${n++}`;
      spine.className = course.className;
      library.firstElementChild.append(spine);
    }
  }
  seen.observe(library);
}).catch(() => { /* The link works without its picture. */ });

// Teaching: the wall of lessons, read from the teaching page. Without it the card shows only its text.
const slate = document.querySelector('.slate');
fetch(slate.href).then(r => r.text()).then(text => {
  const svg = new DOMParser().parseFromString(text, 'text/html').querySelector('.wall svg');
  svg.querySelectorAll('text, rect').forEach(el => el.remove());
  svg.removeAttribute('role');
  svg.removeAttribute('aria-label');
  slate.firstElementChild.append(svg);
  once.observe(slate);
}).catch(() => {});
