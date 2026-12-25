// Poems: one at a time, with previous and next. Without this script they are all on the page, one below the other.
const box = document.getElementById('poems');
const poems = [...box.children];
const index = [...document.querySelectorAll('.poems a')];
let now = 0;

// The same bar above and below the poem.
const bars = ['before', 'after'].map(side => {
  const bar = document.createElement('div');
  bar.className = 'turn';
  bar.innerHTML = '<button type="button">\u2190 <span></span></button><p></p><button type="button"><span></span> \u2192</button>';
  const [back, forward] = bar.querySelectorAll('button');
  back.addEventListener('click', () => turn(-1, side));
  forward.addEventListener('click', () => turn(1, side));
  box[side](bar);
  return bar;
});
bars[0].querySelector('p').setAttribute('role', 'status');

const at = i => (i + poems.length) % poems.length;
const title = i => poems[at(i)].querySelector('h2').textContent;

function show(i) {
  now = at(i);
  poems.forEach((poem, n) => { poem.hidden = n !== now; });
  index.forEach((link, n) => { if (n === now) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); });
  for (const bar of bars) {
    const [back, forward] = bar.querySelectorAll('button');
    back.firstElementChild.textContent = title(now - 1);
    back.setAttribute('aria-label', `Precedente: ${title(now - 1)}`);
    forward.firstElementChild.textContent = title(now + 1);
    forward.setAttribute('aria-label', `Successiva: ${title(now + 1)}`);
    bar.querySelector('p').textContent = `${now + 1} di ${poems.length}`;
    bar.hidden = poems.length < 2;
  }
}

function open(i) {
  show(i);
  poems[now].querySelector('h2').focus({ preventScroll: true });
  bars[0].scrollIntoView();
}

// The address always points to the poem on screen, so it can be shared.
function turn(by, side) {
  if (side === 'after') open(now + by); else show(now + by);
  history.replaceState(null, '', `#${poems[now].id}`);
}

function fromAddress() {
  const i = poems.findIndex(poem => poem.id === decodeURIComponent(location.hash.slice(1)));
  if (i >= 0) open(i);
}

document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || poems.length < 2) return;
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'ArrowRight') turn(1);
});
addEventListener('hashchange', fromAddress);
show(0);
box.classList.add('ready');
fromAddress();
