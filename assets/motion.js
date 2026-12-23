(() => {
  const tabs = [...document.querySelectorAll('.module-tabs [role="tab"]')];
  const panel = document.getElementById('module-panel');
  if (tabs.length && panel) {
    document.querySelector('.module-tabs').classList.add('tabs-ready');
    const select = (tab, focus = false) => {
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tab.id);
      panel.querySelectorAll('.module-card').forEach(card => {
        card.hidden = tab.dataset.filter !== 'all' && card.dataset.category !== tab.dataset.filter;
      });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        [...panel.querySelectorAll('.module-card:not([hidden])')].forEach((card, index) => {
          if (card.animate) card.animate([
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 280, delay: Math.min(index, 4) * 35, easing: 'ease-out', fill: 'backwards' });
        });
      }
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) { event.preventDefault(); select(tabs[next], true); }
      });
    });
  }
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = [...document.querySelectorAll('.section-title, .module-card, .role-card, .showcase > *, .enquiry-grid')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach((item, index) => {
      item.classList.add('reveal');
      item.style.transitionDelay = `${Math.min(index % 3, 2) * 55}ms`;
      observer.observe(item);
    });
    document.documentElement.classList.add('reveal-ready');
  }
})();
