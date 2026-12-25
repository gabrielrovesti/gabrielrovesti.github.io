// Three cities, one glass. Each city is a note, so a mix is also a chord.
const $ = id => document.getElementById(id);
const FULL = 6;
const HEIGHTS = [44, 28, 24, 22, 21, 21];

const cities = {
  padova: { name: 'Padua', note: 392.0, lines: [
    'I came to study. Two degrees and a job later, I\'m still here.',
    '"Ciò!" The start of every sentence here, and sometimes the whole sentence.',
    'A café without doors, a meadow without grass, a saint without a name. Ask a local, and clear your afternoon.',
    '"Just one spritz." Nobody in Padua has ever had just one.',
    'Galileo taught here for eighteen years. He couldn\'t find parking either.',
    'More spritz. At this point it\'s a food group.'
  ] },
  ferrara: { name: 'Ferrara', note: 329.63, lines: [
    'Home was Serravalle, in Riva del Po, with the big river next door.',
    '"Maial!" It means joy, shock, pain or admiration. Literally, it means pig.',
    'Forza SPAL! Supporting them builds character. So much character.',
    'Fog. You can\'t see Ferrara, but it can see you.',
    'Everybody cycles here. In the fog. Without lights.',
    'Maial, that\'s a lot of Ferrara.'
  ] },
  bologna: { name: 'Bologna', note: 261.63, lines: [
    'I was born here, so this is the first ingredient.',
    '"Mi dai il tiro?" Not a fight. I\'m asking you to buzz the door open.',
    'An umarell has stopped to watch you pour. Hands behind his back. He\'d do it differently.',
    '"Che bazza!" What a bargain.',
    'Two leaning towers, in case one of them straightens up.',
    'Never say "spaghetti bolognese". They\'ll know.'
  ] }
};

const mixes = {
  bologna: ['Pure umarell', 'You are now an old man watching roadworks. It\'s a calling. But I\'m not only this.'],
  ferrara: ['Maial, che nebbia!', 'That\'s not a drink, that\'s fog. There may be a glass in there somewhere.'],
  padova: ['Just a spritz', 'Perfectly good, and gone in five minutes. But I\'m not only this.'],
  'bologna+ferrara': ['The filled pasta war', 'Tortellini against cappellacci. Nobody wins, everybody eats. Now cross the river.'],
  'ferrara+padova': ['Over the Po', 'New region, new dialect, same fog. But you forgot where I was born.'],
  'bologna+padova': ['Straight up the motorway', 'You drove past Ferrara without stopping. Everyone does. Maial!'],
  nearly: ['Nearly me', ''],
  me: ['Misto mare, ibrido Toyota', '']
};

let glass = [];
let served = false;

// The mixes found so far, remembered in this browser only.
const names = Object.keys(mixes);
const load = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Not remembered: still playable. */ } };
const found = new Set((load('three-cities') || []).filter(n => names.includes(n)));
const count = city => glass.filter(c => c === city).length;

const sing = (notes, length, after = 0) => hear('notes', after, notes, length);

function result() {
  const used = Object.keys(cities).filter(count).sort();
  if (used.length < 3) return used.join('+');
  return used.every(c => count(c) === 2) ? 'me' : 'nearly';
}

function draw() {
  let y = 212;
  $('drink').innerHTML = glass.map((city, i) => {
    y -= HEIGHTS[i];
    return `<rect class="${city}${i === glass.length - 1 ? ' new' : ''}" x="0" y="${y}" width="240" height="${HEIGHTS[i] + 1}"/>`;
  }).join('');
  const full = glass.length === FULL;
  for (const b of document.querySelectorAll('[data-city]')) {
    b.setAttribute('aria-disabled', String(full));
    b.querySelector('.n').textContent = count(b.dataset.city) || '';
  }
  $('glass').classList.toggle('full', full);
  $('glass').classList.toggle('fog', full && count('ferrara') === FULL);
  $('empty').textContent = full ? 'Mix another' : 'Empty the glass';
  $('empty').hidden = !glass.length;
  $('shake').hidden = !full || served;
  $('me').hidden = !(full && result() === 'me');
}

function pour(city) {
  if (glass.length === FULL) return;
  hear('pour');
  const { note, lines } = cities[city];
  const line = lines[count(city)];
  wobble($('glass'));
  glass.push(city);
  draw();
  if (glass.length < FULL) {
    sing([note], 0.7, 0.1);
    $('engine').textContent = `Running on the ${cities[city].name} engine`;
    $('line').textContent = line;
    return;
  }
  const key = result();
  const had = found.has(key);
  found.add(key);
  let [title, text] = mixes[key];
  if (key === 'nearly') {
    const most = Math.max(...Object.keys(cities).map(count));
    const top = Object.keys(cities).filter(c => count(c) === most).map(c => cities[c].name);
    text = `All three are in there, but there's too much ${top.join(' and ')}. I'm more balanced than that. Usually.`;
  }
  if (key === 'me') text = 'Mixed seafood, with a Toyota hybrid engine. You found me!';
  $('engine').textContent = title;
  $('line').textContent = text;
  if (!had) { save('three-cities', [...found]); shelf(); }
  $('say').textContent = had ? '' : `New glass: ${mixes[key][0]}. ${found.size} of ${names.length} found.`;
  const chord = Object.keys(cities).filter(count).map(c => cities[c].note).reverse();
  hear('ice', 0.45);
  sing(key === 'me' ? [...chord, 523.25] : chord, 2, 0.9);
}

for (const b of document.querySelectorAll('[data-city]')) b.addEventListener('click', () => pour(b.dataset.city));
// The singing glasses: eight mixes, eight notes. A fuller glass sings lower, as real ones do.
const SCALE = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
const BLEND = { nearly: ['bologna', 'bologna', 'ferrara', 'padova'], me: ['bologna', 'ferrara', 'padova'] };
const JOY = [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1, 0, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0, 0, 7];
let playing = [];

function wobble(el) {
  el.classList.remove('wobble');
  el.getBoundingClientRect();
  el.classList.add('wobble');
}

function picture(name, i) {
  const layers = BLEND[name] || name.split('+');
  const high = (150 - i * 14) / layers.length;
  const drink = layers.map((c, n) => `<rect class="${c}" y="${212 - (n + 1) * high}" width="240" height="${high + 1}"/>`).join('');
  return `<svg viewBox="0 0 240 350" aria-hidden="true">${found.has(name) ? `<g clip-path="url(#bowl)">${drink}</g>` : ''}<path class="rim" d="M46 30C28 130 48 212 120 212S212 130 194 30M120 212V334M74 336h92"/></svg>`;
}

function ring(i) {
  const cell = $('glasses').children[i].firstElementChild;
  if (cell.tagName === 'BUTTON') wobble(cell.firstElementChild);
  sing([SCALE[i]], 1.1);
}

function shelf() {
  $('glasses').innerHTML = names.map((name, i) => found.has(name)
    ? `<li><button type="button" class="cell" data-i="${i}">${picture(name, i)}<span>${mixes[name][0]}</span></button></li>`
    : `<li><div class="cell">${picture(name, i)}<span>Not found yet</span></div></li>`).join('');
  const all = found.size === names.length;
  $('found').textContent = all ? 'All eight, a full octave. Tap the glasses to play them, or let them play for you.'
    : found.size ? `${found.size} of ${names.length} found. Tap a glass to hear it. Find them all and they'll play you something.`
    : 'Every mix you find becomes a glass here, and every glass sings a note. Find all eight and they\'ll play you something.';
  $('extras').hidden = !all;
}

function stop() {
  playing.forEach(clearTimeout);
  playing = [];
  $('tune').textContent = 'Play me something';
}

$('glasses').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) ring(Number(b.dataset.i));
});
$('tune').addEventListener('click', () => {
  if (playing.length) return stop();
  playing = JOY.map((n, i) => setTimeout(() => ring(n), i * 360));
  playing.push(setTimeout(stop, JOY.length * 360 + 600));
  $('tune').textContent = 'Stop';
});
shelf();

$('empty').addEventListener('click', () => {
  hear(glass.length === FULL ? 'slurp' : 'clink');
  glass = [];
  served = false;
  draw();
  $('engine').textContent = 'Empty glass';
  $('line').textContent = 'Six pours fill it. Start anywhere.';
  document.querySelector('[data-city]').focus({ preventScroll: true });
});
draw();

// The table: shake a finished drink and something from one of its cities lands next to it.
const table = {
  salama: ['ferrara', 'Salama da sugo', 'You cook it hanging from a wooden spoon, so it never touches the pot. More respect than most people get.', '<path d="M21 14q-4-10 3-10t3 10M24 14q17 4 17 17 0 12-17 12T7 31q0-13 17-17zM24 14q-13 14-6 29M24 14q13 14 6 29"/>'],
  coppia: ['ferrara', 'Coppia ferrarese', 'Two pieces of bread that hold on to each other. In 1536 it was already good enough for the Duke.', '<path d="M6 8q10 2 18 16Q32 10 42 8M6 40q10-2 18-16 8 14 18 16"/><circle cx="24" cy="24" r="5"/>'],
  cappellacci: ['ferrara', 'Cappellacci di zucca', 'Pumpkin inside. Do not call them tortellini. We talked about this.', '<path d="M6 34Q8 10 24 8q16 2 18 26-9 8-18 0-9 8-18 0zM24 8v14"/>'],
  pampapato: ['ferrara', 'Pampapato', 'Chocolate, almonds and spices, invented by nuns in the 1600s. Maial, those nuns.', '<path d="M6 36q0-24 18-24t18 24zM4 36h40M17 21l2 3M27 18l2 3M32 26l2 3M20 29l2 3"/>'],
  tortellini: ['bologna', 'Tortellini in brodo', 'Legend says an innkeeper saw the navel of Venus through a keyhole, and went to make pasta.', '<path d="M24 6q16 4 16 20T24 42 8 26 24 6z"/><circle cx="24" cy="28" r="6"/>'],
  mortadella: ['bologna', 'Mortadella', 'Please do not call it baloney. They named that after us, and we are still upset.', '<ellipse cx="24" cy="24" rx="19" ry="17"/><path d="M15 18h4M28 15h4M23 26h4M14 30h4M31 29h4"/>'],
  lasagne: ['bologna', 'Green lasagne', 'The green is spinach, so technically it is a salad.', '<path d="M5 14q5-5 10 0t9 0 10 0 9 0v7q-5 5-10 0t-9 0-10 0-9 0zM5 29q5-5 10 0t9 0 10 0 9 0v7q-5 5-10 0t-9 0-10 0-9 0z"/>'],
  tagliatelle: ['bologna', 'Tagliatelle al ragù', 'This is what you wanted when you said "spaghetti bolognese".', '<path d="M6 28h36q-2 13-18 13T6 28zM12 28q0-14 6-14t6 14M20 28q0-18 6-18t6 18M28 28q0-12 5-12t5 12"/>'],
  bigoli: ['padova', 'Bigoli', 'Spaghetti that went to the gym.', '<path d="M8 8q8 8 0 16t0 16M18 8q8 8 0 16t0 16M28 8q8 8 0 16t0 16M38 8q8 8 0 16t0 16"/>'],
  folpetti: ['padova', 'Folpetti', 'Little octopuses, warm, with oil and lemon, eaten standing in the square. They look at you. Be brave.', '<path d="M12 24q-2-18 12-18t12 18M12 24q0 8-7 10M18 26q0 10-5 16M24 26v16M30 26q0 10 5 16M36 24q0 8 7 10M12 24h24M20 16v.1M28 16v.1"/>'],
  pazientina: ['padova', 'Pazientina', 'A cake named after patience, because you need so much of it. Like SPAL.', '<path d="M6 30l30-16q6 4 6 16zM6 30v9h36v-9M6 34h36"/>'],
  pedrocchi: ['padova', 'Pedrocchi coffee', 'Coffee with mint cream on top. Do not stir it. Somebody will notice.', '<path d="M8 18h26v12q0 10-10 10h-6Q8 40 8 30zM34 21h4q5 0 5 6t-9 7M8 24h26M16 12q-3-3 0-6M25 12q-3-3 0-6"/>'],
};
const TINT = { ferrara: 'blue', bologna: 'pink', padova: 'orange' };
const dishes = Object.keys(table);
const eaten = new Set((load('three-cities-table') || []).filter(d => dishes.includes(d)));

function lay() {
  $('table').innerHTML = dishes.map(d => {
    const [city, name, , icon] = table[d];
    return eaten.has(d)
      ? `<li class="${TINT[city]}"><span class="face"><svg class="ico" viewBox="0 0 48 48" aria-hidden="true">${icon}</svg></span><b>${name}</b><span>${cities[city].name}</span></li>`
      : `<li class="miss"><span class="face" aria-hidden="true">?</span><b>Not served yet</b><span>${cities[city].name}</span></li>`;
  }).join('');
  $('served').textContent = eaten.size === dishes.length ? 'All twelve. You can let your belt out now.'
    : eaten.size ? `${eaten.size} of ${dishes.length} served. The next one comes from a city in your glass.`
    : 'Fill the glass, then shake it. Something from one of its cities will land here.';
}

let shaking = false;
function shake() {
  if (shaking || served || glass.length < FULL) return;
  shaking = true;
  hear('shaker');
  $('glass').classList.add('shaking');
  $('engine').textContent = 'Shaking';
  $('line').textContent = 'Purists, please look away.';
  $('me').hidden = true;
  setTimeout(() => {
    shaking = false;
    $('glass').classList.remove('shaking');
    if (glass.length < FULL) return;
    // From a city in the glass, more likely the more of it there is. New dishes first.
    const mine = glass.flatMap(city => dishes.filter(d => table[d][0] === city));
    const fresh = mine.filter(d => !eaten.has(d));
    const from = fresh.length ? fresh : mine;
    const dish = from[Math.floor(Math.random() * from.length)];
    served = true;
    eaten.add(dish);
    save('three-cities-table', [...eaten]);
    lay();
    hear('plate');
    hear('clink', 0.25);
    $('engine').textContent = table[dish][1];
    $('line').textContent = table[dish][2];
    if (document.activeElement === $('shake')) $('empty').focus();
    $('shake').hidden = true;
  }, 1300);
}
$('shake').addEventListener('click', shake);
$('glass').addEventListener('click', () => {
  if (!glass.length || shaking) return;
  wobble($('glass'));
  hear(glass.length === FULL ? 'ice' : 'clink');
});
// On phones that allow it, shaking the phone works too.
addEventListener('devicemotion', e => {
  const a = e.acceleration;
  if (a && Math.hypot(a.x, a.y, a.z) > 18) shake();
});
lay();

// The number 20: a penalty shoot-out. Every goal fills a bit more of the shirt.
const SIDES = ['left', 'centre', 'right'];
const CHEERS = ['Goal!', 'Batigol!', 'Goal! The keeper is in Ferrara, lost in the fog.', 'What a goal!', 'Goal! Even the umarell is clapping.'];
const SIGHS = ['Saved. Maial!', 'Saved. The keeper read your mind.', 'Saved. The umarell is shaking his head.'];
const any = list => list[Math.floor(Math.random() * list.length)];
let goals = Math.min(20, Math.max(0, Number(load('three-cities-goals')) || 0));
let running = false;

function shirt() {
  $('fill').setAttribute('y', 154 - 3.4 * goals);
  $('shirt').classList.toggle('won', goals === 20);
  $('score').textContent = goals === 20 ? '20 of 20' : `${goals} of 20 goals`;
}
function shoot(side) {
  if (running) return;
  running = true;
  const dive = any(SIDES), goal = dive !== side;
  hear('kick');
  $('pitch').dataset.ball = side;
  $('pitch').dataset.keeper = dive;
  setTimeout(() => {
    hear(goal ? 'goal' : 'saved');
    if (goal && goals < 20) save('three-cities-goals', ++goals);
    shirt();
    $('call').textContent = goal && goals === 20 ? 'Twenty! The shirt is yours.' : any(goal ? CHEERS : SIGHS);
    if (goal && goals === 20) sing([392, 523.25, 659.25, 783.99], 1.2, 0.3);
  }, 350);
  setTimeout(() => {
    delete $('pitch').dataset.ball;
    delete $('pitch').dataset.keeper;
    running = false;
  }, 1050);
}
for (const b of document.querySelectorAll('[data-side]')) b.addEventListener('click', () => shoot(b.dataset.side));
shirt();

$('again').addEventListener('click', () => {
  stop();
  found.clear();
  eaten.clear();
  goals = 0;
  save('three-cities', []);
  save('three-cities-table', []);
  save('three-cities-goals', 0);
  shelf();
  lay();
  shirt();
  $('call').textContent = 'Pick a side.';
  $('say').textContent = 'Everything is empty again.';
});

// Once the big buttons scroll away, small ones appear under the menu and show where you are.
const stops = [...document.querySelectorAll('#sections a[href^="#"]')].map(a => [a, document.querySelector(a.hash)]);
let here;
function locate() {
  $('bar').hidden = document.querySelector('.shortcuts').getBoundingClientRect().bottom > 72;
  if ($('bar').hidden) return;
  const line = innerHeight * 0.4;
  const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const [a] = (!end && stops.findLast(([, at]) => at.getBoundingClientRect().top < line)) || stops[end && scrollY ? stops.length - 1 : 0];
  if (a !== here) here?.removeAttribute('aria-current');
  here = a;
  a.setAttribute('aria-current', 'true');
  $('sections').scrollTo({ left: a.offsetLeft - ($('sections').clientWidth - a.offsetWidth) / 2 });
}
addEventListener('scroll', locate, { passive: true });
addEventListener('resize', locate);
locate();
