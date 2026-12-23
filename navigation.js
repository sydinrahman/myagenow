document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.getElementById('menu-button');
  const siteNav = document.getElementById('site-nav');

  // Pre-allocate and cache MediaQueryList
  const mobileMediaQuery = window.matchMedia('(max-width: 768px)');

  function isMobileView() {
    return mobileMediaQuery.matches;
  }

  // Create backdrop element dynamically if on mobile
  let backdrop = document.querySelector('.mobile-nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'mobile-nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);
  }

  function openMobileNav() {
    if (siteNav) {
      siteNav.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-visible');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'true');
        menuButton.setAttribute('aria-label', 'Close navigation');
      }
      document.body.style.overflow = 'hidden';
      const firstFocusable = siteNav.querySelector('a, button');
      if (firstFocusable) firstFocusable.focus();
    }
  }

  function closeMobileNav() {
    if (siteNav && siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-visible');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      }
      document.body.style.overflow = '';
    }
  }

  // Mobile menu hamburger toggle
  if (menuButton && siteNav) {
    menuButton.addEventListener('click', function (event) {
      event.stopPropagation();
      const isOpen = siteNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close on link click inside nav
    siteNav.addEventListener('click', function (event) {
      const link = event.target.closest('a');
      if (link) {
        closeMobileNav();
      }
    });
  }

  // Close when clicking the backdrop
  if (backdrop) {
    backdrop.addEventListener('click', function () {
      closeMobileNav();
    });
  }

  // Global click outside to close menus
  document.addEventListener('click', function (event) {
    if (siteNav && siteNav.classList.contains('is-open')) {
      if (!siteNav.contains(event.target) && (!menuButton || !menuButton.contains(event.target))) {
        closeMobileNav();
      }
    }
  });

  // Global keydown (Escape and focus trapping)
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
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

  function handleBreakpointChange(e) {
    if (!e.matches) {
      closeMobileNav();
    }
  }

  if (typeof mobileMediaQuery.addEventListener === 'function') {
    mobileMediaQuery.addEventListener('change', handleBreakpointChange);
  } else if (typeof mobileMediaQuery.addListener === 'function') {
    mobileMediaQuery.addListener(handleBreakpointChange);
  }
});
