// Every sound on the Play and Records pages, made from noise and simple tones. No recordings.
// Each one takes an audio context and a start time.
const Sounds = {
  tone(ctx, t, hz, length, level, { to = hz, type = 'sine' } = {}) {
    const osc = ctx.createOscillator(), vol = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + length);
    vol.gain.setValueAtTime(0, t);
    vol.gain.linearRampToValueAtTime(level, t + Math.min(0.04, length / 10));
    vol.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(vol).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length);
  },
  noise(ctx, t, length, level, hz, { to = hz, q = 1, attack = 0.005 } = {}) {
    const size = Math.ceil(ctx.sampleRate * length);
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource(), band = ctx.createBiquadFilter(), vol = ctx.createGain();
    source.buffer = buffer;
    band.type = 'bandpass';
    band.Q.value = q;
    band.frequency.setValueAtTime(hz, t);
    band.frequency.exponentialRampToValueAtTime(to, t + length);
    vol.gain.setValueAtTime(0, t);
    vol.gain.linearRampToValueAtTime(level, t + attack);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.connect(band).connect(vol).connect(ctx.destination);
    source.start(t);
  },

  // A cube against glass: a few high notes that don't belong together, and a tiny knock.
  clink(ctx, t, level = 1) {
    const hz = 2300 + Math.random() * 900;
    [[1, 0.09, 0.3], [1.51, 0.06, 0.2], [2.27, 0.035, 0.13]].forEach(([times, loud, length]) => Sounds.tone(ctx, t, hz * times, length, loud * level));
    Sounds.noise(ctx, t, 0.03, 0.2 * level, 5000);
  },
  ice(ctx, t) { [0, 0.11, 0.3, 0.37, 0.62].forEach((at, i) => Sounds.clink(ctx, t + at, 1 - i * 0.14)); },
  pour(ctx, t) {
    Sounds.noise(ctx, t, 0.55, 0.6, 500, { to: 1500, q: 2, attack: 0.08 });
    for (let i = 0; i < 6; i++) Sounds.tone(ctx, t + 0.05 + i * 0.075, 380 + i * 60 + Math.random() * 120, 0.06, 0.09, { to: 900 + i * 70 });
  },
  shaker(ctx, t) {
    for (let i = 0; i < 10; i++) {
      const at = t + i * 0.125;
      Sounds.noise(ctx, at, 0.1, i % 2 ? 0.3 : 0.42, i % 2 ? 3800 : 2700, { q: 0.8, attack: 0.02 });
      Sounds.clink(ctx, at + 0.02 + Math.random() * 0.03, 0.4);
    }
  },
  slurp(ctx, t) {
    Sounds.noise(ctx, t, 0.5, 0.9, 500, { to: 2200, q: 5, attack: 0.1 });
    for (let i = 0; i < 7; i++) Sounds.noise(ctx, t + 0.4 + i * 0.05, 0.035, 0.9, 900 + Math.random() * 900, { q: 6 });
    Sounds.clink(ctx, t + 0.85, 0.6);
  },
  plate(ctx, t) {
    [820, 1370, 2210].forEach((hz, i) => Sounds.tone(ctx, t, hz, 0.45, 0.07 - i * 0.018));
    Sounds.noise(ctx, t, 0.05, 0.25, 1500);
  },
  kick(ctx, t) {
    Sounds.tone(ctx, t, 170, 0.16, 0.5, { to: 50 });
    Sounds.noise(ctx, t, 0.04, 0.3, 1200);
  },
  goal(ctx, t) {
    Sounds.noise(ctx, t, 1.8, 0.45, 700, { to: 1100, q: 0.7, attack: 0.25 });
    Sounds.noise(ctx, t + 0.05, 1.5, 0.25, 1700, { to: 1300, q: 0.9, attack: 0.3 });
  },
  saved(ctx, t) {
    Sounds.tone(ctx, t, 120, 0.12, 0.4, { to: 60 });
    Sounds.noise(ctx, t + 0.05, 0.9, 0.3, 750, { to: 320, q: 2, attack: 0.15 });
  },
  chip(ctx, t, list) { list.forEach((hz, i) => Sounds.tone(ctx, t + i * 0.09, hz, i === list.length - 1 ? 0.4 : 0.11, 0.06, { type: 'square' })); },
  buzz(ctx, t) { [98, 104, 92].forEach((hz, i) => Sounds.tone(ctx, t + i * 0.14, hz, 0.15, 0.08, { type: 'sawtooth' })); },
  crack(ctx, t) {
    Sounds.noise(ctx, t, 0.09, 0.9, 1900, { to: 700, q: 0.7 });
    Sounds.noise(ctx, t + 0.05, 0.12, 0.5, 900, { q: 1.5 });
    Sounds.tone(ctx, t, 240, 0.1, 0.3, { to: 90 });
  },
  groan(ctx, t, i = 0) { Sounds.tone(ctx, t, 92 + i * 9, 0.9, 0.09, { to: 58 + i * 5, type: 'sawtooth' }); },
  blow(ctx, t) { Sounds.noise(ctx, t, 0.5, 0.7, 900, { to: 1800, q: 0.8, attack: 0.12 }); },
  notes(ctx, t, list, length = 0.7) { list.forEach((hz, i) => Sounds.tone(ctx, t + i * 0.16, hz, length, 0.13, { type: 'triangle' })); },
};

let audio;
function hear(name, after = 0, ...rest) {
  if (!document.getElementById('sound').checked) return;
  try {
    audio = audio || new AudioContext();
    audio.resume();
    Sounds[name](audio, audio.currentTime + 0.02 + after, ...rest);
  } catch { /* No sound here: the game works without it. */ }
}
