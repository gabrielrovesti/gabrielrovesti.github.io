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
const found = new Set();
const count = city => glass.filter(c => c === city).length;

// Sound: short soft notes, only ever after a click.
let audio;
function sing(notes, length = 0.7) {
  if (!$('sound').checked) return;
  try {
    audio = audio || new AudioContext();
    audio.resume();
    notes.forEach((hz, i) => {
      const t = audio.currentTime + 0.02 + i * 0.16;
      const osc = audio.createOscillator(), vol = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = hz;
      vol.gain.setValueAtTime(0, t);
      vol.gain.linearRampToValueAtTime(0.13, t + 0.04);
      vol.gain.exponentialRampToValueAtTime(0.001, t + length);
      osc.connect(vol).connect(audio.destination);
      osc.start(t);
      osc.stop(t + length);
    });
  } catch { /* No sound here: the game works without it. */ }
}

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
  $('me').hidden = !(full && result() === 'me');
}

function pour(city) {
  if (glass.length === FULL) return;
  const { note, lines } = cities[city];
  const line = lines[count(city)];
  glass.push(city);
  draw();
  if (glass.length < FULL) {
    sing([note]);
    $('engine').textContent = `Running on the ${cities[city].name} engine`;
    $('line').textContent = line;
    return;
  }
  const key = result();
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
  $('found').textContent = `Mixes found: ${found.size} of ${Object.keys(mixes).length}`;
  const chord = Object.keys(cities).filter(count).map(c => cities[c].note).reverse();
  sing(key === 'me' ? [...chord, 523.25] : chord, 2);
}

for (const b of document.querySelectorAll('[data-city]')) b.addEventListener('click', () => pour(b.dataset.city));
$('empty').addEventListener('click', () => {
  glass = [];
  draw();
  $('engine').textContent = 'Empty glass';
  $('line').textContent = 'Six pours fill it. Start anywhere.';
  document.querySelector('[data-city]').focus({ preventScroll: true });
});
draw();
