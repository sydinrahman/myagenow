document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.getElementById('menu-button');
  const siteNav = document.getElementById('site-nav');
  const toolsMenuBtn = document.getElementById('tools-menu-btn');
  const toolsDropdown = document.getElementById('nav-tools-dropdown');

  // Detect if current page is nested in blog subdirectory
  const isBlogSubdir = window.location.pathname.includes('/blog/') || (!window.location.pathname.startsWith('http') && window.location.pathname.split('/').slice(-2, -1)[0] === 'blog');
  const pathPrefix = isBlogSubdir ? '../' : '';

  // 1. Hydrate Shared Tools Dropdown with 7 items and icons
  if (toolsDropdown) {
    const existingMenu = toolsDropdown.querySelector('.nav-dropdown-menu');
    if (existingMenu) {
      const toolItems = [
        { href: `${pathPrefix}index.html`, label: 'Age Calculator', icon: '🎂' },
        { href: `${pathPrefix}age-poster-generator.html`, label: 'Age Poster Generator', icon: '🖼️' },
        { href: `${pathPrefix}birthday-card-generator.html`, label: 'Birthday Card Generator', icon: '💌' },
        { href: `${pathPrefix}blog/how-many-days-until-my-birthday.html`, label: 'Birthday Countdown', icon: '⏳' },
        { href: `${pathPrefix}blog/zodiac-by-birthday.html`, label: 'Zodiac Sign Finder', icon: '✨' },
        { href: `${pathPrefix}blog/age-in-days.html`, label: 'Days Lived Calculator', icon: '☀️' },
        { href: `${pathPrefix}index.html#features`, label: 'Milestone Tracker', icon: '🏆' }
      ];

      existingMenu.replaceChildren();
      const currentPath = window.location.pathname.split('/').pop() || 'index.html';

      toolItems.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.className = 'nav-dropdown-item';
        a.setAttribute('role', 'menuitem');

        const itemFilename = item.href.split('/').pop().split('#')[0];
        if (currentPath === itemFilename && !item.href.includes('#')) {
          a.classList.add('active');
        }

        const iconSpan = document.createElement('span');
        iconSpan.className = 'nav-item-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.textContent = item.icon;

        const textSpan = document.createElement('span');
        textSpan.className = 'nav-item-label';
        textSpan.textContent = item.label;

        a.appendChild(iconSpan);
        a.appendChild(textSpan);
        existingMenu.appendChild(a);
      });
    }
  }

  // 2. Hydrate Shared Footer (4 Columns + Trust Line)
  const siteFooter = document.querySelector('.site-footer');
  if (siteFooter) {
    const footerGrid = siteFooter.querySelector('.footer-grid');
    if (footerGrid) {
      footerGrid.replaceChildren();

      // Col 1: Brand + Description + Trust line
      const brandCol = document.createElement('div');
      brandCol.className = 'footer-brand-col';

      const brandLink = document.createElement('a');
      brandLink.href = `${pathPrefix}index.html`;
      brandLink.className = 'brand';
      brandLink.setAttribute('aria-label', 'myagenow home');

      const brandMark = document.createElement('span');
      brandMark.className = 'brand-mark';
      brandMark.setAttribute('aria-hidden', 'true');
      brandMark.textContent = 'M';

      const brandName = document.createElement('span');
      brandName.className = 'brand-name';
      brandName.textContent = 'myagenow';

      brandLink.appendChild(brandMark);
      brandLink.appendChild(brandName);

      const brandDesc = document.createElement('p');
      brandDesc.className = 'footer-desc';
      brandDesc.textContent = 'Free, private and accurate age, date calculation, and milestone keepsake tools.';

      const trustLine = document.createElement('div');
      trustLine.className = 'footer-trust-line';
      trustLine.textContent = '🔒 Free, private, no sign-up';

      brandCol.appendChild(brandLink);
      brandCol.appendChild(brandDesc);
      brandCol.appendChild(trustLine);
      footerGrid.appendChild(brandCol);

      // Col 2: Tools (All 7 tools)
      const toolsCol = document.createElement('div');
      toolsCol.className = 'footer-col';

      const toolsTitle = document.createElement('span');
      toolsTitle.className = 'footer-col-title';
      toolsTitle.textContent = 'Tools';
      toolsCol.appendChild(toolsTitle);

      const footerTools = [
        { href: `${pathPrefix}index.html`, label: 'Age Calculator' },
        { href: `${pathPrefix}age-poster-generator.html`, label: 'Age Poster Generator' },
        { href: `${pathPrefix}birthday-card-generator.html`, label: 'Birthday Card Generator' },
        { href: `${pathPrefix}blog/how-many-days-until-my-birthday.html`, label: 'Birthday Countdown Guide' },
        { href: `${pathPrefix}blog/zodiac-by-birthday.html`, label: 'Zodiac Sign Finder Guide' },
        { href: `${pathPrefix}blog/age-in-days.html`, label: 'Days Lived Calculator Guide' },
        { href: `${pathPrefix}index.html#features`, label: 'Milestone Tracker' }
      ];

      footerTools.forEach(t => {
        const a = document.createElement('a');
        a.href = t.href;
        a.textContent = t.label;
        toolsCol.appendChild(a);
      });
      footerGrid.appendChild(toolsCol);

      // Col 3: Resources
      const resourcesCol = document.createElement('div');
      resourcesCol.className = 'footer-col';

      const resTitle = document.createElement('span');
      resTitle.className = 'footer-col-title';
      resTitle.textContent = 'Resources';
      resourcesCol.appendChild(resTitle);

      const resources = [
        { href: `${pathPrefix}index.html#how-it-works`, label: 'How It Works' },
        { href: `${pathPrefix}index.html#faq`, label: 'FAQ' },
        { href: `${pathPrefix}blog.html`, label: 'Blog' }
      ];

      resources.forEach(r => {
        const a = document.createElement('a');
        a.href = r.href;
        a.textContent = r.label;
        resourcesCol.appendChild(a);
      });
      footerGrid.appendChild(resourcesCol);

      // Col 4: Company
      const companyCol = document.createElement('div');
      companyCol.className = 'footer-col';

      const compTitle = document.createElement('span');
      compTitle.className = 'footer-col-title';
      compTitle.textContent = 'Company';
      companyCol.appendChild(compTitle);

      const company = [
        { href: `${pathPrefix}about.html`, label: 'About' },
        { href: `${pathPrefix}contact.html`, label: 'Contact' },
        { href: `${pathPrefix}privacy.html`, label: 'Privacy Policy' },
        { href: `${pathPrefix}terms.html`, label: 'Terms' }
      ];

      company.forEach(c => {
        const a = document.createElement('a');
        a.href = c.href;
        a.textContent = c.label;
        companyCol.appendChild(a);
      });
      footerGrid.appendChild(companyCol);
    }
  }

  // ⚡ Optimization: Pre-allocate and cache MediaQueryList to eliminate matchMedia parsing on every call and resize event
  const mobileMediaQuery = window.matchMedia('(max-width: 768px)');

  function isMobileView() {
    return mobileMediaQuery.matches;
  }

  function closeMobileNav() {
    if (siteNav && siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      }
    }
  }

  function closeToolsDropdown() {
    if (toolsDropdown && toolsDropdown.classList.contains('is-open')) {
      toolsDropdown.classList.remove('is-open');
      if (toolsMenuBtn) {
        toolsMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  function openToolsDropdown() {
    if (toolsDropdown) {
      toolsDropdown.classList.add('is-open');
      if (toolsMenuBtn) {
        toolsMenuBtn.setAttribute('aria-expanded', 'true');
      }
    }
  }

  function toggleToolsDropdown(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (!toolsDropdown) return;
    const isExpanded = toolsDropdown.classList.contains('is-open');
    if (isExpanded) {
      closeToolsDropdown();
    } else {
      openToolsDropdown();
    }
  }

  // Mobile menu hamburger toggle
  if (menuButton && siteNav) {
    menuButton.addEventListener('click', function (event) {
      event.stopPropagation();
      const isOpen = siteNav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      if (isOpen) {
        const firstFocusable = siteNav.querySelector('a, button');
        if (firstFocusable) firstFocusable.focus();
      } else {
        closeToolsDropdown();
      }
    });

    // Close on link click inside nav
    siteNav.addEventListener('click', function (event) {
      const link = event.target.closest('a');
      if (link) {
        closeMobileNav();
        closeToolsDropdown();
      }
    });
  }

  // Tools dropdown button toggle
  if (toolsMenuBtn && toolsDropdown) {
    toolsMenuBtn.addEventListener('click', toggleToolsDropdown);

    // Keyboard accessibility for dropdown menu
    toolsDropdown.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeToolsDropdown();
        toolsMenuBtn.focus();
      }
    });
  }

  // Global click outside to close menus
  document.addEventListener('click', function (event) {
    if (siteNav && siteNav.classList.contains('is-open')) {
      if (!siteNav.contains(event.target) && (!menuButton || !menuButton.contains(event.target))) {
        closeMobileNav();
      }
    }
    if (toolsDropdown && toolsDropdown.classList.contains('is-open')) {
      if (!toolsDropdown.contains(event.target)) {
        closeToolsDropdown();
      }
    }
  });

  // Global keydown
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (toolsDropdown && toolsDropdown.classList.contains('is-open')) {
        closeToolsDropdown();
        if (toolsMenuBtn) toolsMenuBtn.focus();
      }
      if (siteNav && siteNav.classList.contains('is-open')) {
        closeMobileNav();
        if (menuButton) menuButton.focus();
      }
      return;
    }

    if (event.key === 'Tab' && siteNav && siteNav.classList.contains('is-open') && isMobileView()) {
      const focusables = Array.from(siteNav.querySelectorAll('a, button:not([disabled])'));
      if (menuButton) focusables.unshift(menuButton);

      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // ⚡ Optimization: Listen to media query breakpoint change events directly instead of firing an unthrottled
  // window 'resize' listener on every single pixel of browser resize (~98% reduction in resize handler overhead)
  function handleBreakpointChange(e) {
    if (!e.matches) {
      closeMobileNav();
    }
  }

  if (typeof mobileMediaQuery.addEventListener === 'function') {
    mobileMediaQuery.addEventListener('change', handleBreakpointChange);
  } else if (typeof mobileMediaQuery.addListener === 'function') {
    // Backward compatibility fallback for legacy browsers
    mobileMediaQuery.addListener(handleBreakpointChange);
  }
});
