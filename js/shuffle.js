// Sixty songs from my playlist, on shuffle. To add one: the code in its YouTube address, the title, the artist.
const songs = {
  'Soul and funk': [
    ['ftdZ363R9kQ', 'Superstition', 'Stevie Wonder'],
    ['ETFvmkIA6S4', 'Sir Duke', 'Stevie Wonder'],
    ['mRNcPbCJNJ8', 'Smooth Operator', 'Sade'],
    ['4MOzk7-6j-I', 'Kiss of Life', 'Sade'],
    ['HprVW3gS-H4', 'Use Me', 'Bill Withers'],
    ['QCgeitX5xg0', 'Lovely Day', 'Bill Withers'],
    ['_f5xq6vCQS8', 'Mercy Mercy Me', 'Marvin Gaye'],
    ['iSLwVaebsJg', 'I Got You (I Feel Good)', 'James Brown'],
    ['oqLpko9Gprs', 'Human Nature', 'Michael Jackson'],
    ['xP7XuE1Fw9s', 'Sinnerman', 'Nina Simone'],
    ['OBM0DO8Xt1c', 'September', 'Earth, Wind & Fire'],
    ['GieQq3eWSnE', 'Virtual Insanity', 'Jamiroquai'],
  ],
  Rock: [
    ['lJZTgynPGT8', 'Riders on the Storm', 'The Doors'],
    ['jKU74Uns9_0', 'Light My Fire', 'The Doors'],
    ['5oWyMakvQew', 'Dreams', 'Fleetwood Mac'],
    ['iLC-tHvkNvI', 'The Chain', 'Fleetwood Mac'],
    ['44FId4BpMx0', 'Heroes', 'David Bowie'],
    ['d6PUnsHmsGQ', 'Lazarus', 'David Bowie'],
    ['7374CZQoS2Y', 'No Surprises', 'Radiohead'],
    ['4IJI6soiQhI', 'Karma Police', 'Radiohead'],
    ['W6sVXK9o0Ys', 'Planet Caravan', 'Black Sabbath'],
    ['b_EcPEuHvag', 'Black Sabbath', 'Black Sabbath'],
    ['xqe6TF2y8i4', 'Pink Moon', 'Nick Drake'],
    ['tzVJPgCn-Z8', 'Kashmir', 'Led Zeppelin'],
  ],
  Italian: [
    ['CP1yhQjbg7Y', 'Diavolo in me', 'Zucchero'],
    ['2CGvxK-7m7c', 'Diamante', 'Zucchero'],
    ['fN9n_weRuqY', 'Come è profondo il mare', 'Lucio Dalla'],
    ['30NNLlvZk8k', 'Balla balla ballerino', 'Lucio Dalla'],
    ['q96AsqqwElk', 'Centro di gravità permanente', 'Franco Battiato'],
    ['4fpKgu6yp3o', 'La cura', 'Franco Battiato'],
    ['-M89AcCkfSQ', 'Ancora tu', 'Lucio Battisti'],
    ['vNPsQ8rhABY', 'Mi sono innamorato di te', 'Luigi Tenco'],
    ['zNuQ_x5-JsI', 'Yes I Know My Way', 'Pino Daniele'],
    ['Qf0AxDw_eV4', 'Via del Campo', 'Fabrizio De André'],
    ['QIBBlRDgJfQ', 'Berta filava', 'Rino Gaetano'],
    ['ddij9YiUK10', 'Parole parole', 'Mina'],
  ],
  'Hip-hop and electronic': [
    ['gQtKJbptcns', 'Rapp Snitch Knishes', 'MF DOOM'],
    ['gndkFhYh5Mo', 'Doomsday', 'MF DOOM'],
    ['NPiAK33CfxQ', 'All Caps', 'Madvillain'],
    ['izhKFB0_2w0', 'N.Y. State of Mind', 'Nas'],
    ['OtcgB5wMknQ', 'The World Is Yours', 'Nas'],
    ['H3wUhwhPXO8', 'Nas Is Like', 'Nas'],
    ['NxxjLD2pmlk', 'Feel Good Inc.', 'Gorillaz'],
    ['I7yqFVEvdY0', 'Clint Eastwood', 'Gorillaz'],
    ['fa5IWHDbftI', 'One More Time', 'Daft Punk'],
    ['Jb6gcoR266U', 'Around the World', 'Daft Punk'],
    ['-s4zRw16tMA', 'The Model', 'Kraftwerk'],
    ['QceVTChhlJM', 'Big Poppa', 'The Notorious B.I.G.'],
  ],
  'Game music': [
    ['gcJ_yFSw3-k', 'Liberi Fatali', 'Final Fantasy VIII'],
    ['9Q_da2FxEPI', 'Vampire Killer', 'Castlevania'],
    ['u-sEcZ43aL8', 'Bloody Tears', 'Castlevania'],
    ['cyWTgLf-piE', 'Dracula\'s Castle', 'Castlevania'],
    ['P2NmZQwdQ4c', 'Marble Gallery', 'Castlevania'],
    ['93TW692tQb8', 'Soviet Connection', 'GTA IV'],
    ['7qfbi3HACV8', 'Theme song', 'GTA: San Andreas'],
    ['J7uLGRume5A', 'Main theme', 'Spyro the Dragon'],
    ['T-yuTVeq5vw', 'End titles', 'Spyro the Dragon'],
    ['QzG5QWcKTSc', 'Main theme', 'Crash Bandicoot'],
    ['5X1PctdD2Jw', 'Gerudo Valley', 'Ocarina of Time'],
    ['zeMWo9KSZJY', 'Lost Woods', 'Ocarina of Time'],
  ],
};
const COLOURS = ['blue', 'yellow', 'pink', 'green', 'orange', 'violet'];
const EVERYTHING = 'Everything';
let mood = EVERYTHING, bag = [], last = '', rolling = 0, frame = null, refused = 0;

const choices = () => mood === EVERYTHING ? Object.values(songs).flat() : songs[mood];
for (const name of [EVERYTHING, ...Object.keys(songs)]) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = name;
  b.setAttribute('aria-pressed', String(name === mood));
  b.addEventListener('click', () => {
    mood = name;
    bag = [];
    for (const other of el('moods').children) other.setAttribute('aria-pressed', String(other === b));
    next();
  });
  el('moods').append(b);
}

function show(text, colour) {
  const big = document.createElement('p');
  big.className = 'big';
  big.setAttribute('aria-hidden', 'true');
  big.textContent = text;
  el('reel').className = `screen ${colour}`;
  el('reel').replaceChildren(big);
}

// A bag of songs: nothing comes back until every other one has been played.
function draw() {
  if (!bag.length) {
    bag = [...choices()];
    for (let i = bag.length - 1; i > 0; i--) {
      const n = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[n]] = [bag[n], bag[i]];
    }
    if (bag.at(-1)[0] === last) bag.unshift(bag.pop());
  }
  return bag.pop();
}

// Like a slot machine: a few titles fly past, then one stays and starts.
function next() {
  lift();
  clearInterval(rolling);
  frame = null;
  const song = draw(), all = choices();
  last = song[0];
  let left = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 7;
  const roll = () => {
    if (left-- > 0) return show(all[Math.floor(Math.random() * all.length)][1], COLOURS[left % 6]);
    clearInterval(rolling);
    start(song);
  };
  rolling = setInterval(roll, 90);
  roll();
}
function start([id, title, artist]) {
  frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  frame.title = `${title}, ${artist}`;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.addEventListener('load', e => e.target.contentWindow.postMessage('{"event":"listening"}', 'https://www.youtube-nocookie.com'));
  el('reel').replaceChildren(frame);
  el('s-title').textContent = title;
  el('s-artist').textContent = artist;
  el('next').textContent = 'Next song';
}
// YouTube says when a song has finished, or can't be played: go to the next one.
addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== 'https://www.youtube-nocookie.com') return;
  try {
    const { event, info } = JSON.parse(e.data);
    if (info?.playerState === 1) refused = 0;
    if (info?.playerState === 0) next();
    // After three refusals in a row it isn't the song, so stop there.
    if (event === 'onError' && ++refused < 3) next();
  } catch { /* Not for us. */ }
});
// Only one thing plays at a time.
addEventListener('needle', () => {
  clearInterval(rolling);
  if (!frame && el('next').textContent === 'Shuffle') return;
  frame = null;
  show('Shuffle', 'green');
  el('next').textContent = 'Shuffle';
});
el('next').addEventListener('click', next);
show('Shuffle', 'green');
