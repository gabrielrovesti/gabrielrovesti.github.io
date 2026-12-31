// Born on 2 November, the Day of the Dead in Italy. Wake all six and they dance.
const graves = [
  ['My birthday party', 'Everyone was busy that day. At the cemetery.'],
  ['My presents', 'Chrysanthemums. Every shop is full of them on 2 November. Lovely, but in Italy they\'re for graves.'],
  ['My Michael Jackson fan club', 'I was a fan for years. Then I read about his life off stage and changed my mind about him. The zombies asked to keep the dance.'],
  ['Java 8', 'Buried many times. Still in production.'],
  ['SPAL', 'Has died and come back more often than anyone else here. Forza SPAL!'],
  ['Dead code', 'Nobody knows what it does. Nobody dares to delete it.'],
];
const awake = new Set();
let dancing = [];

$('graves').innerHTML = graves.map(([name], i) => `<li><button type="button" data-grave="${i}" aria-pressed="false"><svg viewBox="0 0 160 170" aria-hidden="true"><g class="zombie" style="--n:${i}"><path class="skin" d="M42 92V34M118 92V34"/><path class="rags" d="M46 170v-62q0-20 20-20h28q20 0 20 20v62z"/><path class="skin" d="M42 88l14 14M118 88l-14 14"/><rect class="head" x="54" y="34" width="52" height="54" rx="20"/><path class="hair" d="M60 36l6-12 7 9 7-13 7 13 7-9 6 12"/><circle class="eye" cx="70" cy="56" r="8"/><circle class="eye" cx="92" cy="58" r="6"/><circle cx="71" cy="57" r="2.500"/><circle cx="92" cy="58" r="2.500"/><path class="mouth" d="M68 75l6-4 6 4 6-4 6 4"/></g><path class="stone" d="M28 170v-52q0-30 52-30t52 30v52z"/><text x="80" y="138">R.I.P.</text><path class="soil" d="M4 170q20-14 38-6 18-10 38-2 20-8 38 2 20-8 38 6z"/></svg><span>${name}</span></button></li>`).join('');

function days() {
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), 10, 2);
  if (next < today) next = new Date(now.getFullYear() + 1, 10, 2);
  const left = Math.round((next - today) / 864e5);
  return left === 0 ? 'It\'s today! Best wishes to me, and to all of them.' : left === 1 ? 'It\'s tomorrow. They are already warming up.' : `${left} days to the next one. They can wait. They're good at it.`;
}
function rest() {
  dancing.forEach(clearTimeout);
  dancing = [];
  $('graves').classList.remove('dancing');
  $('dance').textContent = 'Make them dance';
}
function bury() {
  rest();
  awake.clear();
  for (const b of document.querySelectorAll('[data-grave]')) b.setAttribute('aria-pressed', 'false');
  $('dance').hidden = true;
  $('who').textContent = 'All quiet';
  $('epitaph').textContent = 'Knock on a grave. Gently.';
}
$('graves').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = Number(b.dataset.grave), had = awake.size;
  awake.add(i);
  b.setAttribute('aria-pressed', 'true');
  hear('groan', 0, i);
  $('who').textContent = graves[i][0];
  $('epitaph').textContent = graves[i][1] + (awake.size === graves.length && had < awake.size ? ' That\'s all six. Now they want to dance.' : '');
  $('dance').hidden = awake.size < graves.length;
});
$('dance').addEventListener('click', () => {
  if (dancing.length) return rest();
  $('graves').classList.add('dancing');
  $('dance').textContent = 'Let them rest';
  $('who').textContent = 'The living dead';
  $('epitaph').textContent = 'Two steps left, two steps right. If an arm falls off, keep going.';
  // My own few notes, not a famous song's.
  const bass = [110, 110, 164.81, 110, 146.83, 130.81, 98, 103.83];
  dancing = Array.from({ length: 8 }, (_, i) => setTimeout(() => { sing(bass, 0.3); hear('kick'); hear('kick', 0.64); }, i * 1280));
  dancing.push(setTimeout(rest, 8 * 1280));
});
$('again').addEventListener('click', bury);
$('until').textContent = days();
bury();
