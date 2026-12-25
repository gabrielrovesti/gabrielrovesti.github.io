// Watch and listen: one screen for the radio, the news and YouTube.
// The channels are the links in index.html. Nothing loads from YouTube until someone presses Play.
const channels = [...document.querySelectorAll('.channels a[data-title]')].map((link, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.append(...link.childNodes);
  button.addEventListener('click', () => tune(i));
  link.replaceWith(button);
  return { url: link.href, ...link.dataset, button, colour: button.parentElement.style.getPropertyValue('--c') };
});

const tv = document.createElement('div');
tv.className = 'tv';
tv.innerHTML = `<div class="screen"></div>
<div class="now"><div role="status"><h3></h3><p class="text"></p><p class="muted"></p></div>
<div class="keys"><button type="button" aria-label="${tr('Previous channel', 'Canale precedente')}">\u2190</button><button type="button" aria-label="${tr('Next channel', 'Canale successivo')}">\u2192</button><a hidden>YouTube</a></div></div>`;
document.querySelector('.channels').before(tv);
const screen = tv.querySelector('.screen');
const [back, forward] = tv.querySelectorAll('.keys button');
let current = 0;

function tune(i) {
  current = (i + channels.length) % channels.length;
  const channel = channels[current];
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'start';
  start.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l14 8-14 8z"/></svg>' + tr('Play', 'Riproduci');
  start.addEventListener('click', play);
  screen.className = 'screen';
  screen.style.setProperty('--c', channel.colour);
  screen.replaceChildren(channel.button.querySelector('.art').cloneNode(true), start);
  screen.getBoundingClientRect();
  screen.classList.add('on');
  tv.querySelector('h3').textContent = channel.title;
  tv.querySelector('.text').textContent = channel.text;
  tv.querySelector('.now .muted').textContent = channel.meta;
  const link = tv.querySelector('.keys a');
  link.hidden = !channel.url.includes('youtube.com');
  link.href = channel.url;
  for (const c of channels) c.button.toggleAttribute('aria-current', false);
  channel.button.setAttribute('aria-current', 'true');
}

function play() {
  const { url, title } = channels[current];
  const id = new URL(url).searchParams.get('v');
  if (id) {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&cc_load_policy=1&rel=0`;
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    screen.replaceChildren(frame);
    frame.focus();
    return;
  }
  const radio = url.endsWith('.mp3');
  const media = document.createElement(radio ? 'audio' : 'video');
  media.src = url;
  media.controls = true;
  media.playsInline = true;
  media.setAttribute('aria-label', title);
  if (radio) {
    // The bars are the real sound of the interview. They fill as it plays, and a click on them jumps there.
    screen.classList.add('playing');
    screen.querySelector('.start').replaceWith(media);
    const bars = [...screen.querySelectorAll('.wave rect')];
    media.addEventListener('timeupdate', () => {
      const done = bars.length * media.currentTime / media.duration;
      bars.forEach((bar, i) => bar.classList.toggle('past', i < done));
    });
    screen.querySelector('.art').addEventListener('click', e => {
      const box = screen.querySelector('.wave').getBoundingClientRect();
      const at = (e.clientX - box.left) / box.width;
      if (media.duration && at >= 0 && at <= 1) media.currentTime = at * media.duration;
    });
  } else {
    screen.replaceChildren(media);
  }
  media.focus();
  media.play().catch(() => { /* The controls are there. */ });
}

back.addEventListener('click', () => tune(current - 1));
forward.addEventListener('click', () => tune(current + 1));
tune(0);
