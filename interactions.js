function findScrollTrack(carousel) {
  const candidates = [...carousel.querySelectorAll('*')];
  let best = null;
  let bestOverflow = 0;
  for (const el of candidates) {
    const style = getComputedStyle(el);
    const overflow = style.overflowX;
    if (overflow !== 'auto' && overflow !== 'scroll') continue;
    const amount = el.scrollWidth - el.clientWidth;
    if (amount > bestOverflow) {
      bestOverflow = amount;
      best = el;
    }
  }
  return best;
}

document.addEventListener('click', (event) => {
  const arrow = event.target.closest('button[aria-label^="Previous in"], button[aria-label^="Next in"]');
  if (arrow) {
    const carousel = arrow.closest('[aria-roledescription="carousel"]');
    const track = carousel && findScrollTrack(carousel);
    if (track) {
      const direction = arrow.getAttribute('aria-label').startsWith('Previous') ? -1 : 1;
      const card = track.querySelector('[data-testid="card-container"], [role="group"] > div');
      const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
      track.scrollBy({ left: step * direction, behavior: 'smooth' });
    }
    return;
  }

  const menuBtn = event.target.closest('button[aria-label="Main navigation menu"], a[aria-label="Main navigation menu"]');
  if (menuBtn) {
    event.preventDefault();
    const menu = document.getElementById('guest-header-dropdownmenu');
    if (!menu) return;
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    const parent = menuBtn.closest('[data-profile-menu-open]');
    if (parent) parent.setAttribute('data-profile-menu-open', String(!isOpen));
    menu.style.display = isOpen ? 'none' : 'block';
    return;
  }

  const activeMenu = document.getElementById('guest-header-dropdownmenu');
  const activeMenuBtn = document.querySelector('button[aria-label="Main navigation menu"], a[aria-label="Main navigation menu"]');
  if (activeMenu && activeMenuBtn && activeMenu.style.display === 'block' && !event.target.closest('#guest-header-dropdownmenu')) {
    activeMenu.style.display = 'none';
    activeMenuBtn.setAttribute('aria-expanded', 'false');
    const parent = activeMenuBtn.closest('[data-profile-menu-open]');
    if (parent) parent.setAttribute('data-profile-menu-open', 'false');
  }

  const save = event.target.closest('button[data-testid="listing-card-save-button"]');
  if (save) {
    event.preventDefault();
    event.stopPropagation();
    const svg = save.querySelector('svg');
    if (!svg) return;
    const saved = save.getAttribute('aria-pressed') === 'true';
    save.setAttribute('aria-pressed', String(!saved));
    svg.style.fill = saved
      ? 'color-mix(in srgb, var(--palette-always-black) 50%, transparent)'
      : 'var(--palette-rausch)';
    return;
  }

  const tab = event.target.closest('[role="tab"][data-tabid]');
  if (tab) {
    const list = tab.closest('[role="tablist"]');
    if (list) {
      list.querySelectorAll('[role="tab"]').forEach((el) => {
        el.setAttribute('aria-selected', String(el === tab));
        el.setAttribute('tabindex', el === tab ? '0' : '-1');
      });
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const menuBtn = document.querySelector('button[aria-label="Main navigation menu"], a[aria-label="Main navigation menu"]');
    const menu = document.getElementById('guest-header-dropdownmenu');
    if (menuBtn && menu) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menu.style.display = 'none';
      const parent = menuBtn.closest('[data-profile-menu-open]');
      if (parent) parent.setAttribute('data-profile-menu-open', 'false');
    }
  }
});
