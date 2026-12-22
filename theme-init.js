(() => {
  const root = document.documentElement;
  const palettes = { obsidian: 'Obsidian & Silver', graphite: 'Graphite & Acid', mineral: 'Mineral & Copper' };
  const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const mq = matchMedia('(prefers-color-scheme: dark)');
  let chosen = ['dark', 'light'].includes(read('theme')) ? read('theme') : null;
  const stored = read('palette');
  root.dataset.theme = chosen || (mq.matches ? 'dark' : 'light');
  root.dataset.palette = Object.hasOwn(palettes, stored) ? stored : 'obsidian';

  addEventListener('DOMContentLoaded', () => {
    const dock = document.createElement('div');
    dock.className = 'dock';
    const mode = document.createElement('button');
    const pick = document.createElement('select');
    mode.type = 'button';
    pick.setAttribute('aria-label', 'Accent palette');
    for (const [value, label] of Object.entries(palettes)) pick.add(new Option(label, value));
    pick.value = root.dataset.palette;
    const paint = () => { mode.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; };
    mode.addEventListener('click', () => {
      chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = chosen; save('theme', chosen); paint();
    });
    pick.addEventListener('change', () => {
      if (!Object.hasOwn(palettes, pick.value)) return;
      root.dataset.palette = pick.value; save('palette', pick.value);
    });
    mq.addEventListener('change', e => {
      if (!chosen) { root.dataset.theme = e.matches ? 'dark' : 'light'; paint(); }
    });
    paint(); dock.append(mode, pick); document.body.append(dock);
  });
})();
