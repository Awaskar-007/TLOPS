if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.replace(/\\/g, '/');
  const isStudent = path.includes('/student/');
  const isTeacher = path.includes('/teacher/');
  if (!isStudent && !isTeacher) return;

  const drawer = document.querySelector('aside.sidebar') || document.querySelector('body > nav');
  const headerLeft = document.querySelector('.top-header .header-left');

  // 1. Add Hamburger Toggle Button + Backdrop for the slide-over drawer
  if (drawer && headerLeft && !document.querySelector('.tlops-menu-btn')) {
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'tlops-menu-btn';
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    menuBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    headerLeft.prepend(menuBtn);

    const backdrop = document.createElement('div');
    backdrop.className = 'tlops-nav-backdrop';
    document.body.appendChild(backdrop);

    const closeDrawer = () => document.body.classList.remove('tlops-nav-open');
    menuBtn.addEventListener('click', () => document.body.classList.toggle('tlops-nav-open'));
    backdrop.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // 2. Add Thumb-Friendly Bottom Navigation Bar on Mobile
  if (!document.querySelector('.tlops-bottom-nav')) {
    const items = isStudent
      ? [
          { href: 'dashboard.html', label: 'Home', icon: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect>' },
          { href: 'inventory.html', label: 'Catalog', icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>' },
          { href: 'requests.html', label: 'Requests', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>' },
          { href: 'cart.html', label: 'Cart', icon: '<circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>' },
          { href: 'profile.html', label: 'Profile', icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>' }
        ]
      : [
          { href: 'dashboard.html', label: 'Home', icon: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect>' },
          { href: 'requests.html', label: 'Requests', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>' },
          { href: 'inventory.html', label: 'Inventory', icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>' },
          { href: 'history.html', label: 'History', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' },
          { href: 'profile.html', label: 'Profile', icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>' }
        ];

    const currentFile = path.split('/').pop() || 'dashboard.html';
    const nav = document.createElement('nav');
    nav.className = 'tlops-bottom-nav';
    nav.setAttribute('aria-label', 'Mobile navigation');
    nav.innerHTML = items
      .map((item) => {
        const active = currentFile === item.href ? ' class="active"' : '';
        return `<a href="${item.href}"${active}><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg><span>${item.label}</span></a>`;
      })
      .join('');
    document.body.appendChild(nav);
  }
});
