// Notes page: the library and the course search. Both are built from the list in notes.html,
// so adding a course means adding one row there. data-p is the page count, data-k extra search words,
// and the colour class is the subject.
const SUBJECTS = {
  blue: 'Maths', violet: 'Algorithms and theory', orange: 'Programming and software',
  green: 'Systems and security', pink: 'AI and data', yellow: 'Business and society',
};
const $ = id => document.getElementById(id);
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const make = (tag, className = '', text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

const courses = [...document.querySelectorAll('.course')].map(el => {
  const name = el.querySelector('h4').textContent;
  const subject = Object.keys(SUBJECTS).find(c => el.classList.contains(c));
  const pages = [...el.querySelectorAll('[data-p]')].reduce((sum, a) => sum + Number(a.dataset.p), 0);
  return { el, name, subject, pages, text: plain(`${name} ${el.dataset.k || ''} ${SUBJECTS[subject] || ''}`) };
});

// An opened book: what it is, and the files inside.
const sheet = make('dialog', 'sheet opened');
sheet.setAttribute('aria-labelledby', 'book-title');
document.body.append(sheet);
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('.close')) sheet.close(); });

function open({ el, name, subject, pages }) {
  const group = el.closest('.group').querySelector('h3').textContent;
  const degree = el.closest('.part').querySelector('h2').textContent;
  sheet.className = `sheet opened ${subject}`;
  const cover = make('div', 'cover');
  const title = make('h2', '', name);
  title.id = 'book-title';
  title.tabIndex = -1;
  cover.append(make('p', '', SUBJECTS[subject]), title);
  const inside = make('div', 'inside');
  inside.append(make('p', 'muted', `${degree}, ${group.toLowerCase()}. ${pages.toLocaleString('en')} pages.`));
  const files = el.querySelector('ul').cloneNode(true);
  files.className = 'files';
  inside.append(files);
  const close = make('button', 'close', 'Close');
  close.type = 'button';
  const keys = make('div', 'keys');
  keys.append(close);
  sheet.replaceChildren(cover, inside, keys);
  sheet.showModal();
  title.focus();
}

// One bookcase per degree, one shelf per year.
for (const part of [$('bachelor'), $('master')]) {
  const mine = courses.filter(c => part.contains(c.el));
  const total = mine.reduce((sum, c) => sum + c.pages, 0);
  const box = make('div', 'case');
  const heading = make('h3', '', part.querySelector('h2').textContent);
  heading.append(' ', make('small', 'muted', `${mine.length} courses, ${total.toLocaleString('en')} pages`));
  box.append(heading);
  const shelves = make('div', 'shelves');
  for (const group of part.querySelectorAll('.group')) {
    const shelf = make('div', 'shelf');
    const books = make('ul', 'books');
    const label = group.querySelector('h3').textContent;
    books.setAttribute('aria-label', label);
    for (const course of mine.filter(c => group.contains(c.el))) {
      const book = make('button', course.subject);
      book.type = 'button';
      book.append(make('span', '', course.name));
      book.addEventListener('click', () => open(course));
      course.book = make('li');
      course.book.style.setProperty('--p', course.pages);
      course.book.append(book);
      books.append(course.book);
    }
    shelf.style.setProperty('--n', books.childElementCount);
    shelf.append(books, make('p', 'muted', label));
    shelves.append(shelf);
  }
  box.append(shelves);
  $('cases').append(box);
}

let subject = '';
for (const [colour, name] of [['', 'Everything'], ...Object.entries(SUBJECTS)]) {
  const b = make('button', colour, name);
  b.type = 'button';
  b.setAttribute('aria-pressed', String(!colour));
  b.addEventListener('click', () => {
    subject = colour;
    for (const other of $('subjects').children) other.setAttribute('aria-pressed', String(other === b));
    search();
  });
  $('subjects').append(b);
}

function search() {
  const words = plain($('q').value).split(/\s+/).filter(Boolean);
  const all = !words.length && !subject;
  let count = 0;
  for (const c of courses) {
    // Match from the start of a word, so "ai" finds AI and not "main".
    const hit = words.every(w => ` ${c.text}`.includes(` ${w}`)) && (!subject || c.subject === subject);
    c.el.hidden = !hit;
    if (c.book) c.book.hidden = !hit;
    if (hit) count++;
  }
  for (const [box, item] of [['.group', '.course'], ['.shelf', 'li'], ['.case', '.shelf']]) {
    document.querySelectorAll(box).forEach(b => { b.hidden = !b.querySelector(`${item}:not([hidden])`); });
  }
  document.querySelectorAll('.part').forEach(p => { p.hidden = !all && !p.querySelector('.group:not([hidden])'); });
  if (all) $('found').textContent = '';
  else if (!count) $('found').textContent = 'Nothing found. Try a shorter word, or the course name in the other language.';
  else $('found').textContent = `${count} ${count === 1 ? 'result' : 'results'}`;
}
$('q').addEventListener('input', search);
$('library').hidden = false;
search();
