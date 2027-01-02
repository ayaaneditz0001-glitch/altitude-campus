(() => {
  /* Quick demo form */
  const quickForm = document.getElementById('en-quick-demo');
  if (quickForm) {
    quickForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(quickForm);
      const subject = encodeURIComponent('Altitude Campus Demo Request');
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nSchool: ${data.get('school')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\n\nPlease schedule a live demo of Altitude Campus ERP.`
      );
      window.location.href = `mailto:ayanshamsi99072@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* Interactive 7-pillar Why Altitude Campus switcher (all NEW SVG-icon screenshots!) */
  const tabs = [...document.querySelectorAll('.why-tab')];
  const card = document.querySelector('.why-copy-card');
  const tag = document.querySelector('.why-tag');
  const title = document.querySelector('.why-copy-card h3');
  const desc = document.querySelector('.why-copy-card p');
  const img = document.querySelector('.why-visual img');
  const data = [
    {
      tag: 'MODERN INTERFACE',
      title: 'Clean SVG-icon UI across desktop & mobile',
      desc: 'Crisp categorized module directory, debounced search, high-contrast typography, and zero clutter so every user finds tools in seconds.',
      img: '/altitude-campus/altitude-campus-erp/04_menu_hub.png',
      alt: 'All Modules and Menu Hub with crisp SVG icons'
    },
    {
      tag: 'ROLE-BASED SECURITY',
      title: 'Dedicated portals for Admin, Teachers & Students',
      desc: 'Unified login with separate role workflows, account password management, quick demo testing accounts, and synced web & APK test access.',
      img: '/altitude-campus/altitude-campus-erp/01_login_screen.png',
      alt: 'Altitude Campus unified login screen'
    },
    {
      tag: 'CLOUD + OFFLINE SYNC',
      title: 'Command Center with real-time cloud synchronization',
      desc: 'Manage students, faculty, circulars, annual tuition, and class-targeted broadcasts with automatic offline queueing and cross-tab sync.',
      img: '/altitude-campus/altitude-campus-erp/14_admin_command_center.png',
      alt: 'Admin Command Center dashboard'
    },
    {
      tag: 'ANDROID APP (APK) & PWA',
      title: 'Native Android app synced live with the Web ERP',
      desc: 'Use the exact same Admin, Teacher, or Student login on both the Android APK and web portal — with daily thought, attendance ring, house status, homework tasks, and offline sync.',
      img: '/altitude-campus/altitude-campus-erp/02_student_home_top.png',
      alt: 'Student Home Dashboard on Altitude Campus ERP & Android App'
    },
    {
      tag: '4-HOUSES & THEMES',
      title: 'Championship 4-Houses Hub & 8 Light/Dark themes',
      desc: 'Color-coded Sun, Venus, Earth & Moon houses with live leaderboard points plus 8 customizable Light & Dark themes across the app.',
      img: '/altitude-campus/altitude-campus-erp/18_houses_hub.png',
      alt: 'Altitude Campus 4-Houses Hub leaderboard'
    },
    {
      tag: 'SMART ALERTS',
      title: 'Instant circulars, alerts & WhatsApp broadcasts',
      desc: 'Keep every class informed with targeted broadcast circulars, daily homework reminders, attendance alerts, and fee notifications.',
      img: '/altitude-campus/altitude-campus-erp/10_circulars_and_alerts.png',
      alt: 'Circulars and Alerts screen'
    },
    {
      tag: 'PAPERLESS ACADEMICS',
      title: 'Date sheets, syllabus, timetable & PDF center',
      desc: 'Digitize exam date sheets, syllabus outlines, class-wise uploaded timetable PDFs, fee accounts, leave approvals, and 14 PDF document templates.',
      img: '/altitude-campus/altitude-campus-erp/09_datesheet_and_syllabus.png',
      alt: 'Date Sheet and Syllabus preview'
    }
  ];

  if (tabs.length && card && img) {
    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-selected') === 'true') return;
        tabs.forEach(t => t.setAttribute('aria-selected', String(t === btn)));
        const item = data[idx];
        if (!item) return;
        card.classList.add('is-swapping');
        img.style.opacity = '0.25';
        setTimeout(() => {
          tag.textContent = item.tag;
          title.textContent = item.title;
          desc.textContent = item.desc;
          img.src = item.img;
          img.alt = item.alt;
          card.classList.remove('is-swapping');
          img.style.opacity = '1';
        }, 150);
      });
    });
  }
})();
