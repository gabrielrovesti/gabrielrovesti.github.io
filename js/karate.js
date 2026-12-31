// Karate: every board you break ties the next belt. The last board is stronger than me.
const belts = [
  ['White', '#ffffff', 'White belt. Bow, breathe, then hit the board.'],
  ['Yellow', '#ffd34d', 'Yellow! You can now tie the belt without looking at your neighbour.'],
  ['Orange', '#f58a2a', 'Orange! Half of karate is folding the uniform. Nobody warns you.'],
  ['Green', '#2f9e57', 'Green! Time for kata: you fight people who aren\'t there, and you still get tired.'],
  ['Blue', '#2f7fe0', 'Blue! The shout counts too. The neighbours would like it to count less.'],
  ['Brown', '#8a5230', 'Brown! Nine years of mine, in five boards. You have a gift.'],
];
let belt = 0, striking = false, held = false;

function dress() {
  $('dojo').style.setProperty('--belt', belts[belt][1]);
  $('belt').textContent = `${belts[belt][0]} belt`;
}
function strike() {
  if (striking) return;
  striking = true;
  held = belt === belts.length - 1;
  const box = $('dojo').classList;
  box.add('hit');
  hear('kick');
  setTimeout(() => {
    if (held) {
      hear('buzz');
      $('kiai').textContent = 'The board won. This one is for the black belt, and I stopped at brown. It goes with everything.';
    } else {
      belt++;
      box.add('broken');
      hear('crack');
      dress();
      $('kiai').textContent = belts[belt][2];
      if (belt === belts.length - 1) sing([392, 523.25, 659.25, 783.99], 1.2, 0.3);
    }
  }, 180);
  setTimeout(() => { box.remove('hit', 'broken'); striking = false; }, 950);
}
function bow() {
  belt = 0;
  dress();
  $('kiai').textContent = belts[0][2];
}
$('strike').addEventListener('click', strike);
$('again').addEventListener('click', bow);
bow();
