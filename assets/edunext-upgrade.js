(() => {
  /* Floating right-edge BOOK A DEMO tab (Edunext style) */
  if (!document.querySelector('.demo-edge-tab')) {
    const tab = document.createElement('a');
    tab.className = 'demo-edge-tab';
    tab.href = '/altitude-campus/#enquiry';
    tab.textContent = 'BOOK A DEMO';
    document.body.append(tab);
  }

  /* Overlapping quick demo form */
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

  /* Interactive 7-pillar Why Altitude Campus switcher */
  const tabs = [...document.querySelectorAll('.why-tab')];
  const card = document.querySelector('.why-copy-card');
  const tag = document.querySelector('.why-tag');
  const title = document.querySelector('.why-copy-card h3');
  const desc = document.querySelector('.why-copy-card p');
  const img = document.querySelector('.why-visual img');
  const data = [
    {
      tag: 'MODERN INTERFACE',
      title: 'Clean, zero-clutter UI across desktop & mobile',
      desc: 'Designed with high-contrast Plus Jakarta Sans & Inter typography, collapsible sidebar navigation, and uniform responsive tiles so every role finds what they need in seconds.',
      img: '/altitude-campus/altitude-campus-erp/screen-01-new.png',
      alt: 'New Altitude Campus unified login screen preview'
    },
    {
      tag: 'ROLE-BASED SECURITY',
      title: 'Dedicated portals for Admin, Teachers & Students',
      desc: 'Unified login with separate role workflows, account password management, quick demo testing accounts, and controlled access to campus records.',
      img: '/altitude-campus/altitude-campus-erp/screen-04.webp',
      alt: 'Student accounts and directory preview'
    },
    {
      tag: 'CLOUD + OFFLINE SYNC',
      title: 'Works smoothly online and keeps queuing offline',
      desc: 'Real Cloud Run API synchronization paired with automatic offline mutation queueing, cross-tab BroadcastChannel updates, and installable PWA Service Worker caching.',
      img: '/altitude-campus/altitude-campus-erp/screen-02.webp',
      alt: 'Admin command dashboard preview'
    },
    {
      tag: 'MOBILE-READY PWA',
      title: 'Built like a native app for phones and tablets',
      desc: 'Slide-over navigation drawer, sticky bottom navigation bar, safe-area layout spacing, and fast touch-friendly attendance and homework workflows.',
      img: '/altitude-campus/altitude-campus-erp/screen-14.webp',
      alt: 'Teacher workspace preview'
    },
    {
      tag: '8-THEME ENGINE',
      title: '4 Light & 4 Dark themes with instant persistence',
      desc: 'Switch effortlessly between Classic Slate, Emerald Oxford, Amber Cambridge, Crimson Heritage, Midnight Indigo, AMOLED Obsidian, Cyber Emerald, and Ruby Sunset.',
      img: '/altitude-campus/altitude-campus-erp/screen-15.webp',
      alt: 'Student dashboard preview'
    },
    {
      tag: 'SMART COMMUNICATION',
      title: 'WhatsApp alerts & class-targeted broadcasts',
      desc: 'Send circulars, daily homework reminders, attendance updates, and fee notices directly to selected classes alongside instant in-app toast alerts.',
      img: '/altitude-campus/altitude-campus-erp/screen-05.webp',
      alt: 'Attendance pie analytics preview'
    },
    {
      tag: 'PAPERLESS OPERATIONS',
      title: '14 PDF templates, fees, HR payroll & GPS fleet',
      desc: 'Digitize report cards, grade ledgers, fee structures, library inventory, digital study archives, staff payroll, and transport records in one connected workspace.',
      img: '/altitude-campus/altitude-campus-erp/screen-13.webp',
      alt: 'PDF document center preview'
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
