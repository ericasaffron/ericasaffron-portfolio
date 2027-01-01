// nav.js — accessible mobile menu toggle
(function () {
  var toggle = document.getElementById('navToggle');
  var links  = document.getElementById('navLinks');
  var nav    = document.querySelector('.nav');
  if (!toggle || !links) return;

  // Labels come from the HTML so they can be translated.
  var labelOpen  = toggle.getAttribute('aria-label') || 'Open navigation menu';
  var labelClose = toggle.getAttribute('data-label-close') || 'Close navigation menu';

  function setHamburger(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? labelClose : labelOpen);

    var spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  function closeMenu() {
    setHamburger(false);
  }

  // On scroll the links fold into the menu button, but only below 1024px:
  // on wide screens there is room, so the links stay visible.
  function updateNavMode() {
    if (!nav) return;
    var compact = window.scrollY > 32 && window.innerWidth < 1024;
    if (!compact && nav.classList.contains('nav--compact')) closeMenu();
    nav.classList.toggle('nav--compact', compact);
  }

  toggle.type = 'button';
  toggle.setAttribute('aria-controls', 'navLinks');
  toggle.setAttribute('aria-haspopup', 'true');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', labelOpen);

  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    var open = toggle.getAttribute('aria-expanded') === 'true';
    setHamburger(!open);
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (event) {
    if (!toggle.contains(event.target) && !links.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('scroll', updateNavMode, { passive: true });
  window.addEventListener('resize', updateNavMode);
  updateNavMode();
})();
