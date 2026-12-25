// The record player. Each record gets a short groove of my own, played with noise and simple tones:
// kick, snare, hats, bass and chords on a grid of sixteen steps. None of them is the real song.
const el = id => document.getElementById(id);
const M = [0, 4, 7, 11], m = [0, 3, 7, 10], D = [0, 4, 7, 10];
const grooves = {
  mj: { bpm: 118, root: 45, k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.', b: '0..0..c.0..a.7..', c: '..x...x.....x...', ch: [[0, m], [5, m], [0, m], [7, m]] },
  sade: { bpm: 98, root: 45, k: 'x.........x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.....7.0...a...', c: 'x.....x.........', ch: [[0, m], [5, m], [8, M], [7, m]] },
  brown: { bpm: 112, root: 50, k: 'x.x.......x..x..', s: '....x..x.x..x..x', h: 'x.x.x.x.x.x.x.x.', b: '0.0..a..0..c.a..', c: '....x.......x.x.', ch: [[0, D], [0, D], [5, D], [0, D]] },
  zucchero: { bpm: 122, root: 45, k: 'x.......x.x.....', s: '....x.......x...', h: 'x..xx..xx..xx..x', b: '0..0..4.7..7..9.', c: 'x..x....x..x....', ch: [[0, D], [5, D], [7, D], [0, D]] },
  doom: { bpm: 90, root: 43, k: 'x..x......x.....', s: '....x.......x...', h: 'x.x.x.x.x.xxx.x.', b: '0...0..3..5.....', c: 'x.....x...x.....', ch: [[0, m], [0, m], [3, M], [2, m]] },
  mac: { bpm: 120, root: 41, k: 'x.....x.x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.......0.....7.', c: 'x.......x.......', ch: [[0, M], [2, D], [0, M], [2, D]] },
  nicks: { bpm: 112, root: 48, k: 'x...x...x...x...', s: '....x.......x...', h: '................', b: '0.0.0.0.0.0.0.0.', c: 'x.xxx.xxx.xxx.xx', ch: [[0, M], [2, m], [9, m], [0, M]] },
  withers: { bpm: 80, root: 45, k: 'x......xx.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.....0.7...a...', c: 'x.....x.....x...', ch: [[0, m], [0, m], [7, m], [5, m]] },
  gaye: { bpm: 100, root: 40, k: 'x..x..x...x.....', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', b: '0..7..9.0..4..7.', c: 'x..x......x.....', ch: [[0, M], [9, m], [2, m], [7, D]] },
  wonder: { bpm: 106, root: 47, k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.0.3.0.5.6.7.a.', c: 'x..x..x..x.x..x.', ch: [[0, m], [0, m], [5, D], [7, D]] },
  drake: { bpm: 96, root: 43, k: '................', s: '................', h: '................', b: '0.......7.......', c: 'a', ch: [[0, M], [5, M], [9, m], [7, D]] },
  doors: { bpm: 124, root: 45, k: 'x...x...x...x...', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', b: '0.7.c.7.0.7.a.7.', c: '..x...x...x...x.', ch: [[0, m], [2, m], [0, m], [2, m]] },
  sabbath: { bpm: 68, root: 40, k: 'x.....x.x.......', s: '....x.......x.x.', h: 'x...x...x...x...', b: '0...0...c.a.7...', c: 'x.......x.......', ch: [[0, [0, 7, 12]], [1, [0, 7, 12]], [0, [0, 7, 12]], [10, [0, 7, 12]]] },
  radiohead: { bpm: 80, root: 41, k: 'x.........x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.......7.......', c: 'a', ch: [[0, M], [9, m], [5, M], [5, m]] },
  bowie: { bpm: 92, root: 47, k: 'x..x..x..x.x....', s: '..x..x..x....x..', h: 'x.xx.xx.x.xx.xx.', b: '0.....a...7.....', c: 'x..........x....', ch: [[0, m], [8, M], [0, m], [6, D]] },
  nas: { bpm: 88, root: 46, k: 'x.x.......x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0.0.....7.a.....', c: 'a', ch: [[0, m], [8, M], [0, m], [5, m]] },
  tenco: { bpm: 84, root: 45, k: '................', s: '................', h: 'x...x.x.x...x.x.', b: '0...7...0...7...', c: 'a', ch: [[0, m], [5, m], [7, D], [0, m]] },
};

function groove(ctx, t, { bpm, root, k, s, h, b, c, ch }) {
  const step = 15 / bpm, hz = n => 440 * 2 ** ((n - 69) / 12);
  const soft = c === 'a';
  for (let i = 0; i < 12; i++) Sounds.noise(ctx, t + i * 0.09, 0.02, 0.05, 3000 + Math.random() * 3000);
  ch.forEach(([up, chord], bar) => {
    for (let i = 0; i < 16; i++) {
      const at = t + 0.8 + (bar * 16 + i) * step;
      if (k[i] === 'x') Sounds.tone(ctx, at, 120, 0.18, 0.32, { to: 45 });
      if (s[i] === 'x') Sounds.noise(ctx, at, 0.14, 0.3, 1800, { q: 0.7 });
      if (h[i] === 'x') Sounds.noise(ctx, at, 0.04, 0.12, 8000);
      if (b[i] !== '.') Sounds.tone(ctx, at, hz(root - 12 + up + parseInt(b[i], 16)), step * 2.6, 0.16, { type: 'triangle' });
      if (soft && i % 2 === 0) Sounds.tone(ctx, at, hz(root + 12 + up + chord[[0, 2, 1, 3, 2, 1, 3, 2][i / 2]]), 0.9, 0.1, { type: 'triangle' });
      if (c[i] === 'x') for (const n of chord) Sounds.tone(ctx, at, hz(root + 12 + up + n), step * 3, 0.03, { type: 'triangle' });
    }
  });
  // One last chord to end on.
  const end = 0.8 + 64 * step;
  for (const n of ch[0][1]) Sounds.tone(ctx, t + end, hz(root + 12 + n), 2, 0.06, { type: 'triangle' });
  return end + 2;
}

let room, timer;
function lift() {
  clearTimeout(timer);
  if (room) room.close();
  room = null;
  el('deck').classList.remove('playing');
  el('stop').hidden = true;
}
function play(button) {
  lift();
  dispatchEvent(new Event('needle'));
  const record = button.closest('li');
  for (const b of document.querySelectorAll('.crate button')) b.setAttribute('aria-pressed', String(b === button));
  el('deck').className = `deck ${record.className}`;
  el('r-artist').textContent = record.querySelector('.who').textContent;
  el('r-title').textContent = record.querySelector('b').textContent;
  el('r-about').textContent = record.querySelector('.about span').textContent;
  el('listen').href = record.querySelector('a').href;
  el('listen').hidden = false;
  el('stop').hidden = false;
  let length = 10;
  try {
    room = new AudioContext();
    length = groove(room, room.currentTime + 0.05, grooves[record.dataset.record]);
  } catch { /* No sound here: the records still turn. */ }
  el('deck').classList.add('playing');
  timer = setTimeout(() => { if (document.activeElement === el('stop')) button.focus({ preventScroll: true }); lift(); }, length * 1000);
}
for (const b of document.querySelectorAll('.crate [data-record] b')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.textContent = b.textContent;
  b.replaceChildren(button);
  button.addEventListener('click', () => {
    play(button);
    // On a phone the player is above the crate, so bring it into view.
    if (el('deck').getBoundingClientRect().top < 0) el('deck').scrollIntoView({ block: 'start' });
  });
}
el('stop').addEventListener('click', () => { lift(); document.querySelector('.crate [aria-pressed=true]').focus({ preventScroll: true }); });
