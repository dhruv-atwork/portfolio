(() => {
  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const link = (label, value) => {
    let url;
    try { url = new URL(value, location.href); } catch { return el('span', label); }
    if (!['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol)) return el('span', label);
    const a = el('a', label);
    a.setAttribute('href', url.href);
    if (url.protocol.startsWith('http') && url.origin !== location.origin) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  };
  const row = (parent, ...children) => {
    const div = el('div', '', 'row');
    div.append(...children);
    parent.append(div);
  };
  const d = portfolioData;

  d.links.forEach(([label, url]) => $('actions').append(link(label, url)));
  d.contacts.forEach(([name, label, url]) => row($('contacts'), el('div', name, 'meta'), link(label, url)));
  d.about.forEach(t => $('about').append(el('p', t)));
  d.experience.forEach(x => row($('experience'), el('strong', x.title), el('div', x.meta, 'meta'), el('p', x.text)));
  d.certifications.forEach(([name, date, url]) => row($('certs'), link(name, url), el('div', date, 'meta')));
  d.labs.forEach(([name, stat, url]) => row($('labs'), link(name, url), el('div', stat, 'meta')));

  const show = filter => {
    const list = d.projects.filter(p => filter === 'all' || p.category === filter);
    $('projects').replaceChildren(...list.map((p, i) => {
      const item = el('details');
      const head = el('summary');
      head.append(el('i', String(i).padStart(2, '0')), el('span', p.name));
      const body = el('div', '', 'body');
      body.append(el('p', p.description), el('p', p.tags.join(', '), 'meta'),
        p.link ? link('View repository', p.link) : el('span', 'Not released yet', 'meta'));
      item.append(head, body);
      return item;
    }));
    if (!list.length) $('projects').append(el('p', 'No automation projects yet. Choose “all” to see current work.', 'meta'));
  };
  ['all', 'tools', 'research', 'automation'].forEach(name => {
    const b = el('button', name);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(name === 'all'));
    b.addEventListener('click', () => {
      [...$('filters').children].forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      show(name);
    });
    $('filters').append(b);
  });
  show('all');

  $('portraitBtn').addEventListener('click', e => {
    const open = $('portrait').hidden;
    $('portrait').hidden = !open;
    e.target.setAttribute('aria-expanded', String(open));
    e.target.textContent = open ? 'hide portrait' : 'show portrait';
  });

  const navs = [...document.querySelectorAll('.rail a')];
  const mark = id => navs.forEach(a => a.hash === '#' + id
    ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) mark(e.target.id);
  }), { rootMargin: '-20% 0px -70% 0px' });
  navs.forEach(a => spy.observe($(a.hash.slice(1))));
  mark('index');

  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  const tick = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round(scrollY / max * 100)) : 0;
    $('telemetry').textContent = `scroll ${pct}%\nIST ${clock.format(new Date())}\n${location.pathname}`;
    if (max > 0 && pct === 100) mark('contact');
  };
  addEventListener('scroll', tick, { passive: true });
  setInterval(tick, 15000);
  tick();
})();
