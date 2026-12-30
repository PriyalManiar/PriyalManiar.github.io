// Menu, project filters, 2026 calendar, bookshelf and gentle reveals.
{
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  root.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));

  // Mobile menu
  const top = $('.top'), menu = $('.menu');
  const setMenu = open => {
    top.classList.toggle('show', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!top.classList.contains('show')));
  $('nav', top).addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Project filters
  const filters = $$('.filters button');
  filters.forEach(b => b.addEventListener('click', () => {
    press(filters, b);
    $$('.grid > li').forEach(li => {
      li.hidden = b.dataset.f !== 'all' && li.dataset.k !== b.dataset.f;
      li.classList.add('in');
    });
  }));

  // Calendar: shows one month at a time
  const months = $$('.months button'), leaves = $$('.leaf');
  const showMonth = b => {
    press(months, b);
    leaves.forEach(l => {
      l.hidden = l.dataset.m !== b.dataset.m;
      l.classList.toggle('flip', !l.hidden);
    });
  };
  months.forEach(b => b.addEventListener('click', () => showMonth(b)));
  if (months.length) {
    $('.months').hidden = false;
    showMonth(months[2]);
  }

  // Bookshelf: pull a book out and it opens
  const books = $$('.bk'), open = $('.open');
  books.forEach(b => b.addEventListener('click', () => {
    press(books, b);
    open.classList.remove('on');
    open.style.setProperty('--c', b.style.getPropertyValue('--c'));
    open.style.setProperty('--p', b.style.getPropertyValue('--p'));
    $('.cover', open).textContent = '';
    $('.inside h3', open).textContent = b.dataset.t;
    $('.inside .by', open).textContent = 'by ' + b.dataset.a;
    $('.inside .why', open).textContent = b.dataset.p;
    setTimeout(() => open.classList.add('on'), calm ? 0 : 350);
  }));

  if (calm) {
    $$('svg').forEach(s => s.pauseAnimations && s.pauseAnimations());
  } else if ('IntersectionObserver' in window) {
    root.classList.add('motion');
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), { rootMargin: '0px 0px -5% 0px' });
    $$('.rise').forEach(el => seen.observe(el));
  }
}
