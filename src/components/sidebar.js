const navItems = [
  { section: 'Analytics' },
  { label: 'Dashboard', icon: 'chart bar', href: '/' },
  { label: 'Providers', icon: 'server', href: '/providers.html' },
  { label: 'Users', icon: 'users', href: '/users.html' },
  { section: 'System' },
  { label: 'Settings', icon: 'cog', href: '/settings.html' },
];

function getCurrentPath() {
  let path = window.location.pathname;
  // Normalize: strip trailing slash, treat index.html as root
  path = path.replace(/\/$/, '') || '/';
  if (path === '/index.html' || path === '/index') return '/';
  return path;
}

export function renderSidebar(container) {
  const current = getCurrentPath();

  let html = `
    <a class="sidebar-brand" href="/">
      <span class="sidebar-brand-text">Token Burn</span>
    </a>
    <nav>
  `;

  for (const item of navItems) {
    if (item.section) {
      html += `<div class="nav-section">${item.section}</div>`;
    } else {
      const isActive =
        (item.href === '/' && current === '/') ||
        (item.href !== '/' && (current === item.href || current === item.href.replace('.html', '')));
      html += `
        <a class="nav-item ${isActive ? 'active' : ''}" href="${item.href}">
          <span>${item.label}</span>
        </a>
      `;
    }
  }

  html += '</nav>';
  container.innerHTML = html;
}
