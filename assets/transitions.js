(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const menus = [...document.querySelectorAll('.nav-dropdown, .mobile-nav')];
  const closing = new Map();
  function closeMenu(menu, focus = false) {
    if (!menu.open || closing.has(menu)) return;
    const panel = menu.querySelector('.dropdown-panel, nav');
    const finish = () => {
      menu.open = false;
      const animation = closing.get(menu);
      closing.delete(menu);
      if (animation) animation.cancel();
      if (focus) menu.querySelector('summary').focus();
    };
    if (!panel || reduced.matches || !panel.animate) { finish(); return; }
    const animation = panel.animate([
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(-6px) scale(.98)' }
    ], { duration: 150, easing: 'ease-in', fill: 'forwards' });
    closing.set(menu, animation);
    animation.onfinish = finish;
  }
  menus.forEach(menu => {
    menu.querySelector('summary').addEventListener('click', event => {
      if (menu.open) { event.preventDefault(); closeMenu(menu); }
      else menus.forEach(other => { if (other !== menu) closeMenu(other); });
    });
  });
  document.addEventListener('click', event => {
    menus.forEach(menu => { if (!menu.contains(event.target)) closeMenu(menu); });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') menus.forEach(menu => closeMenu(menu, true));
  });

  // Cross-document transitions are handled by CSS where supported.
  const nativeTransitions = 'onpagereveal' in window && CSS.supports('view-transition-name: root');
  let cover;
  let pending;
  function clearCover() {
    clearTimeout(pending);
    if (cover) { cover.remove(); cover = null; }
  }
  window.addEventListener('pageshow', clearCover);
  if (!nativeTransitions) document.addEventListener('click', event => {
    if (reduced.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith('/altitude-campus/') || !url.pathname.endsWith('/')) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    event.preventDefault();
    if (cover) return;
    cover = document.createElement('div');
    cover.className = 'page-cover';
    cover.setAttribute('aria-hidden', 'true');
    document.body.append(cover);
    requestAnimationFrame(() => requestAnimationFrame(() => cover && cover.classList.add('is-active')));
    pending = setTimeout(() => {
      location.assign(url.href);
      pending = setTimeout(clearCover, 1500);
    }, 200);
  });
})();
