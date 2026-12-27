
(() => {
  const menu = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (menu && links) menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    links?.classList.remove('open'); menu?.setAttribute('aria-expanded','false'); if(menu) menu.textContent='☰';
  }));
  const reveal = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold: .12});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === button));
    let visible = 0;
    document.querySelectorAll('.index-grid article').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show; if (show) visible++;
    });
    const empty = document.querySelector('.empty-state'); if (empty) empty.hidden = visible > 0;
  }));
  const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
})();
