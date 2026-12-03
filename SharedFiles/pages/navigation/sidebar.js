const SIDEBAR_TEMPLATE = `
<button class="menu-open" type="button" aria-controls="preview-nav" aria-expanded="false" aria-label="Open navigation">☰</button>
<div class="nav-backdrop" hidden></div>
<nav id="preview-nav" class="preview-nav" aria-label="DBD tools">
<div class="nav-title">
<a class="nav-mark" href="https://steamcommunity.com/id/qlemi/" target="_blank" rel="noopener noreferrer" aria-label="Lemi - Steam Profile">
<svg class="nav-steam-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0ZM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015s1.35 3.015 3.015 3.015c1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266s-1.017 2.265-2.266 2.265c-1.253 0-2.265-1.014-2.265-2.265z"/>
        </svg></a><span class="nav-text">LEMI <small>DBD TOOLS</small></span>
<button class="nav-pin" type="button" aria-pressed="false" aria-label="Pin navigation">⌖</button>
<button class="nav-close" type="button" aria-label="Close navigation">×</button></div>
<div class="nav-label">NAVIGATION</div>
<div class="nav-links"></div></nav>
`;

const HEADER_NAVIGATION_TEMPLATE = `
<nav class="dbd-site-nav" aria-label="DBD tools">
  <div class="dbd-site-inner">
    <a class="dbd-site-home"><span aria-hidden="true">←</span><span></span></a>
    <div class="dbd-site-desktop"></div>
    <details class="dbd-site-menu">
      <summary><span class="dbd-site-current"></span><span class="dbd-site-chevron" aria-hidden="true"></span></summary>
      <div class="dbd-site-mobile-links"></div>
    </details>
  </div>
</nav>
`;

(() => {
  const mount = document.querySelector('[data-site-sidebar], [data-site-header-nav]');
  if (!mount) return;

  const siteRoot = new URL('../../../', document.currentScript.src);
  const currentPage = new URL(location.href);
  currentPage.search = '';
  currentPage.hash = '';
  const activePage = mount.dataset.activePage;
  const template = document.createElement('template');

  function isCurrentPage(entry, target = new URL(entry.path, siteRoot)) {
    return activePage === entry.path || currentPage.href === target.href ||
      (currentPage.pathname.endsWith('/') && currentPage.href + 'index.html' === target.href);
  }

  function createLink(entry, className) {
    const target = new URL(entry.path, siteRoot);
    const isCurrent = isCurrentPage(entry, target);
    const link = document.createElement(isCurrent ? 'span' : 'a');
    link.className = className;
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.href = target.href;
    }
    return link;
  }

  if (mount.hasAttribute('data-site-header-nav')) {
    template.innerHTML = HEADER_NAVIGATION_TEMPLATE;
    const header = template.content;
    const home = SIDEBAR_LINKS.find(entry => entry.path === 'index.html');
    const homeLink = header.querySelector('.dbd-site-home');
    homeLink.href = new URL(home.path, siteRoot).href;
    homeLink.lastElementChild.textContent = home.label;

    const containers = header.querySelectorAll('.dbd-site-desktop, .dbd-site-mobile-links');
    const entries = SIDEBAR_LINKS.filter(entry => entry.path && entry !== home);
    for (const container of containers) {
      for (const entry of entries) {
        const link = createLink(entry, 'dbd-site-link');
        link.textContent = entry.label;
        container.append(link);
      }
    }

    const label = entries.find(entry => isCurrentPage(entry))?.label ?? 'DBD tools';
    header.querySelector('.dbd-site-current').textContent = label;
    header.querySelector('summary').setAttribute('aria-label', 'DBD pages: ' + label);
    mount.replaceWith(header);
    return;
  }

  template.innerHTML = SIDEBAR_TEMPLATE;
  const sidebar = template.content;
  const nav = sidebar.querySelector('.preview-nav');
  const openButton = sidebar.querySelector('.menu-open');
  const closeButton = sidebar.querySelector('.nav-close');
  const backdrop = sidebar.querySelector('.nav-backdrop');
  const pinButton = sidebar.querySelector('.nav-pin');
  const links = sidebar.querySelector('.nav-links');
  const canHover = matchMedia('(hover:hover)');
  const mobile = matchMedia(`(max-width: ${mount.dataset.mobileMax ?? '700'}px)`);
  const modalRegions = mount.hasAttribute('data-modal-nav')
    ? [...document.querySelectorAll('body > header, body > main, .dbd-site-skip, #back-to-top'), openButton]
    : [];
  const previousInert = new Map();

  for (const entry of SIDEBAR_LINKS) {
    if (entry.group) {
      const group = document.createElement('div');
      group.className = 'sidebar-group-label';
      group.textContent = entry.group;
      links.append(group);
      continue;
    }

    const link = createLink(entry, 'preview-link');
    link.setAttribute('aria-label', entry.label);

    const icon = document.createElement('span');
    icon.className = 'nav-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = entry.icon;

    const label = document.createElement('span');
    label.className = 'nav-text';
    label.textContent = entry.label;

    link.append(icon, label);
    links.append(link);
  }

  function setOpen(open, restoreFocus = true) {
    open = open && mobile.matches;
    document.body.classList.toggle('nav-open', open);
    openButton.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    nav.inert = mobile.matches && !open;
    for (const element of modalRegions) {
      if (open && !previousInert.has(element)) {
        previousInert.set(element, element.inert);
        element.inert = true;
      } else if (!open && previousInert.has(element)) {
        element.inert = previousInert.get(element);
        previousInert.delete(element);
      }
    }
    if (open) closeButton.focus();
    else if (restoreFocus) openButton.focus();
  }

  mount.replaceWith(sidebar);
  nav.inert = mobile.matches;
  openButton.addEventListener('click', () => setOpen(true));
  closeButton.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (!document.body.classList.contains('nav-open')) return;
    if (event.key === 'Escape') setOpen(false);
    if (event.key !== 'Tab' || !modalRegions.length) return;
    const focusable = nav.querySelectorAll('a[href], .nav-close');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false, mobile.matches && nav.contains(document.activeElement)));
  pinButton.addEventListener('click', () => {
    const pinned = document.body.classList.toggle('nav-pinned');
    pinButton.setAttribute('aria-pressed', String(pinned));
    pinButton.setAttribute('aria-label', pinned ? 'Unpin navigation' : 'Pin navigation');
    if (!pinned && canHover.matches) pinButton.blur();
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && canHover.matches) link.blur();
  });
})();
