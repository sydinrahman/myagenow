document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.getElementById('menu-button');
  const siteNav = document.getElementById('site-nav');
  const toolsMenuBtn = document.getElementById('tools-menu-btn');
  const toolsDropdown = document.getElementById('nav-tools-dropdown');

  function isMobileView() {
    return window.matchMedia('(max-width: 768px)').matches;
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

  // Close menus on resize across breakpoints
  window.addEventListener('resize', function () {
    if (!isMobileView()) {
      closeMobileNav();
    }
  });
});
