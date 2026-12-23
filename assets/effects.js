(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  if (header) {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    header.append(progress);
    let scheduled = false;
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${range > 0 ? Math.min(1, scrollY / range) : 0})`;
      scheduled = false;
    }
    function schedule() {
      if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
    }
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    update();
  }

  const visual = document.querySelector('.visual');
  if (visual) {
    visual.addEventListener('pointermove', event => {
      if (reduced.matches || event.pointerType !== 'mouse') return;
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      visual.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
      visual.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
      visual.style.setProperty('--glow-x', `${x * 100}%`);
      visual.style.setProperty('--glow-y', `${y * 100}%`);
    });
    visual.addEventListener('pointerleave', () => {
      ['--tilt-x', '--tilt-y', '--glow-x', '--glow-y'].forEach(key => visual.style.removeProperty(key));
    });
  }

  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('effect-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.module, .role-band .role, .shot, .quick-grid > div, .footer-grid > div').forEach((item, index) => {
      item.classList.add('effect-pending');
      item.style.transitionDelay = `${(index % 3) * 45}ms`;
      observer.observe(item);
    });
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.button, .header-action, .module-tabs button');
    if (!button || reduced.matches) return;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.left = `${event.detail ? event.clientX - rect.left : rect.width / 2}px`;
    ripple.style.top = `${event.detail ? event.clientY - rect.top : rect.height / 2}px`;
    button.append(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    setTimeout(() => ripple.remove(), 700);
  });

  const shots = [...document.querySelectorAll('.shot a')];
  if (!shots.length || !('HTMLDialogElement' in window)) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-label', 'Interface preview');
  dialog.innerHTML = '<div class="gallery-toolbar"><strong></strong><button type="button" class="gallery-close" aria-label="Close preview">Close ×</button></div><img alt=""><div class="gallery-controls"><button type="button" class="gallery-prev">← Previous</button><span aria-live="polite"></span><button type="button" class="gallery-next">Next →</button></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const title = dialog.querySelector('strong');
  const counter = dialog.querySelector('[aria-live]');
  let current = 0;
  let opener;
  let closing = false;
  function show(index, direction = 0) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    const source = shot.querySelector('img');
    image.src = shot.href;
    image.alt = source ? source.alt : 'Interface preview';
    title.textContent = shot.closest('figure')?.querySelector('figcaption strong')?.textContent || image.alt;
    counter.textContent = `${current + 1} / ${shots.length}`;
    if (direction && !reduced.matches && image.animate) image.animate([
      { opacity: 0, transform: `translateX(${direction * 14}px)` },
      { opacity: 1, transform: 'none' }
    ], { duration: 250, easing: 'ease-out' });
  }
  function close() {
    if (closing || !dialog.open) return;
    closing = true;
    const finish = () => {
      dialog.close();
      dialog.classList.remove('is-closing');
      document.body.classList.remove('gallery-open');
      closing = false;
      opener?.focus();
    };
    if (reduced.matches) { finish(); return; }
    dialog.classList.add('is-closing');
    setTimeout(finish, 180);
  }
  shots.forEach((shot, index) => shot.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = shot;
    show(index);
    dialog.showModal();
    document.body.classList.add('gallery-open');
  }));
  dialog.querySelector('.gallery-close').addEventListener('click', close);
  dialog.querySelector('.gallery-prev').addEventListener('click', () => show(current - 1, -1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => show(current + 1, 1));
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1, -1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1, 1); }
  });
})();
