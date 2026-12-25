// The retro corner: a television, a shelf of games, and cartridges that don't always start.
// Every picture is a small pixel drawing: one letter, one colour.
const INK = { k: '#16161a', w: '#fff', s: '#aab0bf', r: '#e0364a', o: '#f58a2c', y: '#ffd23f', g: '#3fbf6a', c: '#7fd6ff', b: '#2f6fe0', v: '#7a4fd6', p: '#ff7ac0', n: '#8a5630' };
const games = [
  ['A Link to the Past', '1991', 'Super Nintendo', '#1f5a3a', 'It starts in the rain, in the middle of the night. Of course your uncle took the sword.', '.....ww.....|.....wc.....|.....wc.....|.....wc.....|.....wc.....|.....wc.....|.....wc.....|..yyyyyyyy..|..y..bb..y..|.....bb.....|.....bb.....|.....yy.....'],
  ['Super Metroid', '1994', 'Super Nintendo', '#2a1740', '"The last Metroid is in captivity. The galaxy is at peace." That lasts about five minutes.', '....rrrr....|..rrrrrrrr..|.rrrrrrrrrr.|.rrrrrrrrrr.|rrkkkkkkkkrr|rrkggggggkrr|rrkgwggggkrr|rrrkkggkkrrr|.rrrkggkrrr.|.rrrrkkrrrr.|..yyyyyyyy..|...yyyyyy...'],
  ['EarthBound', '1994', 'Super Nintendo', '#2b6b8f', 'Save the world with a baseball bat. And call your mum, or you get homesick and miss your turn.', '..........nn|.........nnn|........nnn.|.......nnn..|......nnn...|.....nnn....|....nnn.....|...nn.......|..nn....ww..|.nn....wwrw.|rr.....wrww.|rr......ww..'],
  ['Donkey Kong Country', '1994', 'Super Nintendo', '#2f5d3a', 'Two apes, one barrel, and mine carts nobody has ever forgiven. All three games, please.', '.........nn.|.........yy.|........yyy.|.......yyyy.|......yyyyo.|..n..yyyyo..|..yyyyyyo...|..yyyyyo....|...yyoo.....'],
  ['Chrono Trigger', '1995', 'Super Nintendo', '#2c3f86', 'You eat somebody\'s lunch at the fair. Later it comes up at your trial.', '....yyyy....|..yywwwwyy..|.ywwwkwwwwy.|.ywwwkwwwwy.|ywwwwkwwwwwy|ywwwwkkkwwwy|ywwwwwwwwwwy|.ywwwwwwwwy.|.ywwwwwwwwy.|..yywwwwyy..|....yyyy....'],
  ['Crash Bandicoot', '1996', 'PlayStation', '#2f7a4a', 'Run towards the camera. Don\'t ask why. There\'s a boulder.', 'nnnnnnnnnnnn|nonoooooonon|noonoooonoon|nooonoonooon|noooonnoooon|noooonnoooon|nooonoonooon|noonoooonoon|nonoooooonon|nnnnnnnnnnnn'],
  ['Castlevania: Symphony of the Night', '1997', 'PlayStation', '#3a1020', 'You finish the castle. Then the castle turns upside down, and you start again.', 'v..........v|vv..v..v..vv|vvv.vvvv.vvv|vvvvrvvrvvvv|vvvvvvvvvvvv|.vvvvvvvvvv.|.vv.vvvv.vv.|.v..vvvv..v.|.....vv.....'],
  ['Ocarina of Time', '1998', 'Nintendo 64', '#1d4f3f', '"Hey! Listen!" All right, all right. I\'m listening.', '.......bbb..|.......bwb..|..bbbbbbbb..|.bccccccccb.|bccwccwccccb|bccccccccccb|bcwccwccwccb|.bccccccccb.|..bbbbbbbb..'],
  ['Banjo-Kazooie', '1998', 'Nintendo 64', '#2b7f8f', 'A bear with a bird in his backpack. The bird does all the insults.', '....yyy.....|....yyy.....|.yyyyyyyyy..|.ywwyyyyyy..|.ywyyyyyyyyy|.yyyyyyyyyyy|.yyyyyyyyyyy|.yyyyyyyyy..|.yyy...yyy..|.yyy...yyy..'],
  ['Half-Life', '1998', 'PC', '#5a4a2a', 'A physicist, a crowbar and a very bad day at work.', '..rrrr......|.rr..rr.....|.r....rr....|......rr....|......rr....|......rr....|......rr....|......rr....|......rr....|......rr....|......rr....|.....rrr....'],
  ['Spyro the Dragon', '1998', 'PlayStation', '#22408a', 'A small purple dragon who can\'t leave a single gem behind. All three games, please.', '..pppppppp..|.pwwppppppp.|pwwppppppppp|pppppppppppp|.vppppppppv.|..vppppppv..|...vppppv...|....vppv....|.....vv.....'],
  ['Final Fantasy VIII', '1999', 'PlayStation', '#17315f', 'The world is in danger. First, one quick game of cards.', '.wwwwww.....|.wrrrrw.....|.wryyrwwwww.|.wryyrwbbbw.|.wrrrrwbcbw.|.wrrrrwbcbw.|.wwwwwwbbbw.|....wbbbbbw.|....wwwwwww.'],
  ['Crash Team Racing', '1999', 'PlayStation', '#c9862f', 'You\'re first, and the finish line is right there. Then you hear the missile.', '.....ooo....|.....oko....|....rrrr....|.k.rrrrrr.k.|.krrrrrrrrk.|kkkrrrrrrkkk|kwkrryyrrkwk|kkkrrrrrrkkk|.k........k.'],
  ['GTA III', '2001', 'PlayStation 2', '#44506b', 'The hero never says a word. His name is Claude.', '...ssssss...|..scccsccs..|..scccsccs..|yyyyyyyyyyyy|ywyyyyyyyyry|yyyyyyyyyyyy|yykkyyyykkyy|.kwwk..kwwk.|..kk....kk..'],
  ['GTA: Vice City', '2002', 'PlayStation 2', '#b8407f', 'It\'s 1986, everything is pink, and you stay in the car until the song ends.', '...gg..gg...|..gggggggg..|.gg.ggnn.gg.|.g.gg.nn..g.|...g..nn....|......nn....|.....nn.....|.....nn.....|....nn......|....nn......|.yyyyyyyyyy.|yyyyyyyyyyyy'],
  ['Ratchet & Clank', '2002', 'PlayStation 2', '#3b2f7a', 'A mechanic, a robot, and a shop that sells far too many weapons. Perfect.', '..ss...ss...|.sss...sss..|.ss.....ss..|.sss...sss..|..sssssss...|...sssss....|....sss.....|....sss.....|....ooo.....|....ooo.....|....ooo.....|....ooo.....'],
  ['GTA: San Andreas', '2004', 'PlayStation 2', '#7a6a2a', 'All we had to do was follow the train.', '..rrrrrrrr..|.rrrrrrrrrr.|.rcccrrcccr.|.rcccrrcccr.|.rrrrrrrrrr.|.rwwwwwwwwr.|.ryyrrrryyr.|.rrrrrrrrrr.|..kkkkkkkk..|..s.s..s.s..|.s..ssss..s.|s..........s'],
  ['Half-Life 2', '2004', 'PC', '#8a4a1c', '"Pick up that can." Yes, and we all threw it at him.', '...ssssss...|..swwsssss..|..bbbbbbbb..|..bwwwwwbb..|..bwbbbbbb..|..bbwwwwbb..|..bbbbbwbb..|..bwwwwwbb..|..bbbbbbbb..|..swwsssss..|...ssssss...'],
  ['GTA IV', '2008', 'PlayStation 3', '#3d4a3f', 'The phone rings. It\'s your cousin. He wants to go bowling.', '....bbbb....|..bbbbbbbb..|.bccbbbkbkb.|.bcbbbbbbbb.|bcbbbbbbkbbb|bbbbbbbbbbbb|bbbbbbbbbbbb|bbbbbbbbbbbb|.bbbbbbbbbb.|.bbbbbbbbbb.|..bbbbbbbb..|....bbbb....'],
  ['Red Dead Redemption', '2010', 'PlayStation 3', '#a83a2a', 'You ride into Mexico, a song starts, and you slow the horse down.', '.....gg.....|.....gg..g..|..g..gg..g..|..g..gg..g..|..g..ggggg..|..gggggg....|.....gg.....|.....gg.....|.....gg.....|.nnnnnnnnnn.'],
  ['Super Mario Odyssey', '2017', 'Nintendo Switch', '#c46a2b', 'Not retro yet. But you throw your hat at a dinosaur, and then you are the dinosaur.', '....rrrr....|..rrrwwrrr..|.rrrwwwwrrr.|.rrrrwwrrrr.|.rrrrrrrrrr.|rrrrrrrrrrrr|nnnnnnnnnnnn|..nn....nn..'],
];
const cartridge = console => /Super N|64/.test(console);

function sprite(rows) {
  const lines = rows.split('|'), top = (12 - lines.length) / 2;
  const dots = lines.map((line, y) => [...line].map((c, x) => INK[c] ? `<rect x="${x}" y="${y + top}" width="1.03" height="1.03" fill="${INK[c]}"/>` : '').join('')).join('');
  return `<svg class="pix" viewBox="-2 -2 16 16" aria-hidden="true">${dots}</svg>`;
}
function garbage() {
  const keys = Object.keys(INK);
  return Array.from({ length: 12 }, () => Array.from({ length: 12 }, () => Math.random() < 0.45 ? '.' : keys[Math.floor(Math.random() * keys.length)]).join('')).join('|');
}

$('carts').innerHTML = games.map(([name, year, console, colour, , art], i) =>
  `<li><button type="button" class="${cartridge(console) ? 'cart' : 'disc'}" data-game="${i}" aria-pressed="false"><span class="label" style="background:${colour}">${sprite(art)}</span><b>${name}</b><span class="yr">${year}</span></button></li>`).join('');

let inside = null;
const clean = new Set();
function screen(art, colour, broken) {
  $('crt').style.background = colour;
  $('crt').classList.toggle('broken', broken);
  $('crt').innerHTML = sprite(art);
  wobbleOn($('crt'));
}
function wobbleOn(el) {
  el.classList.remove('on');
  el.getBoundingClientRect();
  el.classList.add('on');
}
function start(i) {
  const [name, year, console, colour, line, art] = games[i];
  clean.add(i);
  screen(art, colour, false);
  $('blow').hidden = true;
  $('g-name').textContent = name;
  $('g-year').textContent = `${console}, ${year}`;
  $('g-line').textContent = line;
  // Five notes that belong to nobody's soundtrack, different for each game.
  hear('chip', 0.05, [0, 1, 2, 3, 4].map(n => 261.63 * 2 ** ([0, 2, 4, 7, 9, 12][(i * (n + 2) + n * n) % 6] / 12)).concat(523.25));
}
function insert(i) {
  inside = i;
  for (const b of document.querySelectorAll('[data-game]')) b.setAttribute('aria-pressed', String(Number(b.dataset.game) === i));
  const console = games[i][2];
  hear('kick');
  // The first cartridge never works. After that, one in three.
  if (cartridge(console) && !clean.has(i) && (!clean.size || Math.random() < 0.34)) {
    screen(garbage(), '#1b1b1f', true);
    hear('buzz', 0.1);
    $('blow').hidden = false;
    $('g-name').textContent = 'It doesn\'t start';
    $('g-year').textContent = console;
    $('g-line').textContent = 'Take it out. You know what to do.';
    return;
  }
  start(i);
}
$('carts').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) insert(Number(b.dataset.game));
});
$('blow').addEventListener('click', () => {
  hear('blow');
  const back = document.querySelector(`[data-game="${inside}"]`);
  setTimeout(() => { if (!$('blow').hidden) { start(inside); back.focus({ preventScroll: true }); } }, 550);
});
