(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');

  /* Scroll progress bar + glass header + back-to-top ring */
  let progress;
  let backBtn;
  let ringFill;
  const ringCircumference = 125.6;

  if (header) {
    progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    header.append(progress);
  }

  backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'back-to-top';
  backBtn.setAttribute('aria-label', 'Back to top');
  backBtn.innerHTML = '<svg class="ring" viewBox="0 0 46 46" aria-hidden="true"><circle class="track" cx="23" cy="23" r="20"/><circle class="fill" cx="23" cy="23" r="20"/></svg><svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  document.body.append(backBtn);
  ringFill = backBtn.querySelector('circle.fill');
  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  let scheduled = false;
  function updateScroll() {
    const range = document.documentElement.scrollHeight - innerHeight;
    const ratio = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    if (header) header.classList.toggle('is-scrolled', scrollY > 18);
    if (backBtn) {
      backBtn.classList.toggle('is-visible', scrollY > 280);
      if (ringFill) ringFill.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }
    scheduled = false;
  }
  function scheduleScroll() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
  }
  addEventListener('scroll', scheduleScroll, { passive: true });
  addEventListener('resize', scheduleScroll);
  updateScroll();

  /* Toast helper */
  function showToast(text) {
    let toast = document.querySelector('.toast-banner');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast-banner';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.append(toast);
    }
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  const enquiryForm = document.getElementById('enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', () => {
      showToast('Opening your email app with your enquiry...');
    });
  }

  /* Hero 3D tilt + glowing grid */
  const visual = document.querySelector('.visual');
  if (visual) {
    visual.addEventListener('pointermove', event => {
      if (reduced.matches || event.pointerType !== 'mouse') return;
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      visual.style.setProperty('--tilt-x', `${(0.5 - y) * 6}deg`);
      visual.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`);
      visual.style.setProperty('--glow-x', `${x * 100}%`);
      visual.style.setProperty('--glow-y', `${y * 100}%`);
    });
    visual.addEventListener('pointerleave', () => {
      ['--tilt-x', '--tilt-y', '--glow-x', '--glow-y'].forEach(key => visual.style.removeProperty(key));
    });
  }

  /* Animated number counters */
  function animateCounter(el, targetText) {
    if (reduced.matches) { el.textContent = targetText; return; }
    const match = targetText.match(/^([^0-9]*)([\d,]+)(.*)$/);
    if (!match) { el.textContent = targetText; return; }
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr.replace(/,/g, ''));
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${value.toLocaleString('en-US')}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = targetText;
    }
    requestAnimationFrame(tick);
  }

  /* Interactive hero dashboard sidebar views */
  const dashSidebarItems = [...document.querySelectorAll('.dash-sidebar span')];
  const dashContent = document.querySelector('.dash-content');
  if (dashSidebarItems.length && dashContent) {
    const views = [
      {
        label: 'CAMPUS OVERVIEW',
        title: 'Dashboard',
        stats: [['Students', '1,248'], ['Teachers', '86']],
        chartTitle: 'Attendance',
        chartSub: 'Weekly overview',
        path: 'M0 68 C18 66 26 43 42 48 S66 58 84 37 S108 20 125 34 S146 46 160 28 S186 19 202 24 S220 14 230 9',
        floatTitle: 'Attendance',
        floatSub: 'Daily overview'
      },
      {
        label: 'STUDENT DIRECTORY',
        title: 'Enrolment',
        stats: [['Active', '1,248'], ['New Admissions', '94']],
        chartTitle: 'Growth',
        chartSub: 'Term intake trend',
        path: 'M0 72 C24 62 42 54 68 46 S114 40 140 28 S188 18 230 12',
        floatTitle: 'Records',
        floatSub: 'All profiles synced'
      },
      {
        label: 'ACADEMICS HUB',
        title: 'Timetable',
        stats: [['Classes', '42'], ['Resources', '318']],
        chartTitle: 'Completion',
        chartSub: 'Syllabus progress',
        path: 'M0 64 C28 52 50 60 80 39 S132 25 162 31 S200 18 230 15',
        floatTitle: 'Academics',
        floatSub: 'Schedules updated'
      },
      {
        label: 'ATTENDANCE LOG',
        title: 'Presence',
        stats: [['Present Today', '96%'], ['Classes Logged', '38']],
        chartTitle: 'Attendance',
        chartSub: '7-day average',
        path: 'M0 50 C30 34 55 44 82 28 S126 19 156 26 S196 15 230 10',
        floatTitle: 'Live Status',
        floatSub: '96% present today'
      }
    ];
    const dashLabel = dashContent.querySelector('.dash-label');
    const dashTitle = dashContent.querySelector('h2');
    const dashStats = [...dashContent.querySelectorAll('.dash-stats > div')];
    const chartTitle = dashContent.querySelector('.chart-box strong');
    const chartSub = dashContent.querySelector('.chart-box small');
    const chartPaths = [...dashContent.querySelectorAll('.chart-box svg path')];
    const floatTitle = document.querySelector('.float-card strong');
    const floatSub = document.querySelector('.float-card small');

    dashStats.forEach(box => {
      const strong = box.querySelector('strong');
      if (strong) setTimeout(() => animateCounter(strong, strong.textContent.trim()), 450);
    });

    dashSidebarItems.forEach((item, index) => {
      const view = views[index];
      if (!view) return;
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      const activate = () => {
        if (item.classList.contains('selected')) return;
        dashSidebarItems.forEach(s => s.classList.remove('selected'));
        item.classList.add('selected');
        dashContent.classList.remove('is-switching');
        void dashContent.offsetWidth;
        dashContent.classList.add('is-switching');
        if (dashLabel) dashLabel.textContent = view.label;
        if (dashTitle) dashTitle.textContent = view.title;
        dashStats.forEach((box, idx) => {
          const sm = box.querySelector('small');
          const st = box.querySelector('strong');
          if (sm && view.stats[idx]) sm.textContent = view.stats[idx][0];
          if (st && view.stats[idx]) animateCounter(st, view.stats[idx][1]);
        });
        if (chartTitle) chartTitle.textContent = view.chartTitle;
        if (chartSub) chartSub.textContent = view.chartSub;
        if (chartPaths.length >= 3) {
          chartPaths[1].setAttribute('d', `${view.path} L230 85 L0 85Z`);
          chartPaths[2].setAttribute('d', view.path);
          if (!reduced.matches) {
            chartPaths[2].style.animation = 'none';
            void chartPaths[2].getBBox();
            chartPaths[2].style.animation = 'draw-line .9s cubic-bezier(.22,1,.36,1) forwards';
          }
        }
        if (floatTitle) floatTitle.textContent = view.floatTitle;
        if (floatSub) floatSub.textContent = view.floatSub;
      };
      item.addEventListener('click', activate);
      item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      });
    });
  }

  /* Homepage interactive interface showcase switcher */
  const showcaseTabs = [...document.querySelectorAll('.showcase-tab')];
  const showcaseImg = document.querySelector('.showcase .preview img');
  const showcaseBadge = document.querySelector('.showcase .preview-badge');
  if (showcaseTabs.length && showcaseImg) {
    showcaseTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        if (tab.getAttribute('aria-selected') === 'true') return;
        showcaseTabs.forEach(t => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.tabIndex = active ? 0 : -1;
        });
        const nextSrc = tab.dataset.src;
        const nextAlt = tab.dataset.alt || '';
        const nextLabel = tab.textContent.trim();
        if (reduced.matches) {
          showcaseImg.src = nextSrc;
          showcaseImg.alt = nextAlt;
          if (showcaseBadge) showcaseBadge.textContent = `Open full gallery · ${nextLabel}`;
          return;
        }
        showcaseImg.style.opacity = '0';
        showcaseImg.style.transform = 'scale(0.985)';
        setTimeout(() => {
          showcaseImg.src = nextSrc;
          showcaseImg.alt = nextAlt;
          if (showcaseBadge) showcaseBadge.textContent = `Open full gallery · ${nextLabel}`;
          const reveal = () => {
            showcaseImg.style.opacity = '1';
            showcaseImg.style.transform = 'scale(1)';
          };
          if (showcaseImg.complete) reveal();
          else showcaseImg.addEventListener('load', reveal, { once: true });
        }, 160);
      });
    });
  }

  /* Cursor-tracking spotlight on cards */
  if (!reduced.matches) {
    document.querySelectorAll('.module-card, .role-card, .module, .role-band .role, .service-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  /* Scroll reveal observer */
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('effect-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.module, .role-band .role, .shot, .quick-grid > div, .footer-grid > div, .service-card, .erp-pillar').forEach((item, index) => {
      item.classList.add('effect-pending');
      item.style.transitionDelay = `${(index % 4) * 50}ms`;
      observer.observe(item);
    });
  }

  /* Click ripple feedback */
  document.addEventListener('click', event => {
    const button = event.target.closest('.button, .header-action, .module-tabs button, .showcase-tab');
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

  /* Lightbox dialog for interface gallery */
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
      { opacity: 0, transform: `translateX(${direction * 18}px) scale(.99)` },
      { opacity: 1, transform: 'none' }
    ], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' });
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
