// Projects as a home menu: one icon per project, one open at a time.
// The projects themselves stay in index.html. Without this script they are listed in full.
const panels = [...document.querySelectorAll('#projects .panel')];
const tiles = document.createElement('div');
tiles.className = 'tiles';
tiles.setAttribute('role', 'tablist');
tiles.setAttribute('aria-labelledby', 'p');

const tabs = panels.map((panel, i) => {
  const { icon } = panel.dataset;
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = `tab-${i}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', `panel-${i}`);
  tab.innerHTML = `<span class="tile"><svg aria-hidden="true"><use href="#i-${icon}"/></svg></span><b></b>`;
  tab.querySelector('b').textContent = icon === 'more' ? 'Seven more' : icon;
  panel.id = `panel-${i}`;
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => select(i));
  tiles.append(tab);
  return tab;
});

function select(n) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === n));
    tab.tabIndex = i === n ? 0 : -1;
    panels[i].hidden = i !== n;
  });
}

tiles.addEventListener('keydown', e => {
  const now = tabs.indexOf(document.activeElement);
  const to = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  const n = (to + tabs.length) % tabs.length;
  select(n);
  tabs[n].focus();
});

panels[0].before(tiles);
select(0);
