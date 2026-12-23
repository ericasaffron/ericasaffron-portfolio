// "Back to top" button: appears once the visitor has scrolled about a screen
// down, and jumps back to the top of the page when pressed.
(function () {
  var btn = document.querySelector('.to-top');
  if (!btn) return;

  // The button is hidden in the HTML so it never shows without this script.
  btn.hidden = false;

  var shown = false;
  function update() {
    var show = window.scrollY > window.innerHeight * 0.8;
    if (show !== shown) {
      shown = show;
      btn.classList.toggle('is-shown', show);
    }
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  btn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // Move keyboard focus to the top too, so the next Tab starts from the menu
    // instead of from the bottom of the page.
    var logo = document.querySelector('.nav__logo');
    if (logo) logo.focus({ preventScroll: true });
  });
})();
