// Notes page: the bookshelf and the course search. Both are built from the list in notes.html,
// so adding a course means adding one row there. data-p is the page count, data-k extra search words.
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const courses = [...document.querySelectorAll('.course')].map(el => ({
  el,
  text: plain(`${el.querySelector('h4').textContent} ${el.dataset.k || ''}`),
  spines: [],
}));

// One spine per PDF, as thick as its page count. Main notes stand taller than the extras.
const stacks = [...document.querySelectorAll('.shelf a')].map(link => {
  const spines = document.createElement('span');
  spines.className = 'spines';
  spines.setAttribute('aria-hidden', 'true');
  let pages = 0;
  for (const course of courses) {
    if (!course.el.closest(link.hash)) continue;
    course.el.querySelectorAll('[data-p]').forEach((pdf, n) => {
      const spine = document.createElement('i');
      spine.style.setProperty('--p', pdf.dataset.p);
      spine.title = `${course.el.querySelector('h4').textContent}: ${pdf.textContent}, ${pdf.dataset.p} pages`;
      if (n === 0) spine.className = 'tall';
      pages += Number(pdf.dataset.p);
      course.spines.push(spine);
      spines.append(spine);
    });
  }
  const name = document.createElement('b');
  name.textContent = link.textContent;
  const size = document.createElement('small');
  size.textContent = `${pages.toLocaleString('en')} pages`;
  link.replaceChildren(spines, name, ' ', size);
  link.style.setProperty('--pages', pages);
  link.style.setProperty('--count', spines.childElementCount);
  return { link, pages };
});
const most = Math.max(...stacks.map(s => s.pages));
for (const { link, pages } of stacks) link.style.setProperty('--w', `${100 * pages / most}%`);

const input = document.getElementById('q');
const found = document.getElementById('found');

function search() {
  const words = plain(input.value).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { el, text, spines } of courses) {
    // Match from the start of a word, so "ai" finds AI and not "main".
    const hit = words.every(w => ` ${text}`.includes(` ${w}`));
    el.hidden = !hit;
    spines.forEach(s => s.classList.toggle('off', !hit));
    if (hit) count++;
  }
  document.querySelectorAll('.group').forEach(g => { g.hidden = !g.querySelector('.course:not([hidden])'); });
  document.querySelectorAll('.part').forEach(p => { p.hidden = words.length > 0 && !p.querySelector('.group:not([hidden])'); });
  if (!words.length) found.textContent = '';
  else if (!count) found.textContent = 'Nothing found. Try a shorter word, or the course name in the other language.';
  else found.textContent = `${count} ${count === 1 ? 'result' : 'results'}`;
}

input.addEventListener('input', search);
input.closest('.find').hidden = false;
search();
