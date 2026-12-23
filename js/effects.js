/* A little movement on the homepage only: the headline highlight draws
   itself in, the headline briefly cycles through a few words, and sections
   and case study cards ease in as they scroll into view.
   Everything is skipped for visitors who ask their device to reduce motion,
   and without JavaScript the page shows in its final, static state. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  if (!document.querySelector('.home-hero')) return;

  var root = document.documentElement;
  root.classList.add('fx');

  /* 1. Highlights draw in when they come into view */
  var draw = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-drawn');
        draw.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.home-hero h1 em').forEach(function (el) {
    draw.observe(el);
  });

  /* 2. Content eases in as it scrolls into view. Case study cards come in one
        by one; other sections (not the first) come in as a whole. Once a card
        has arrived, its own hover transitions take over again. */
  // Content already on screen waits until the page has settled, so the
  // visitor actually sees it arrive instead of it finishing during loading.
  var start = performance.now();
  var reveal = new IntersectionObserver(function (entries) {
    var n = 0;
    var wait = Math.max(0, 450 - (performance.now() - start)) / 1000;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.style.setProperty('--reveal-delay', (wait + n++ * 0.12).toFixed(2) + 's');
      el.classList.add('is-visible');
      reveal.unobserve(el);
      var delay = wait + (n - 1) * 0.12;
      var finish = function () {
        el.classList.remove('reveal', 'is-visible');
        el.style.removeProperty('--reveal-delay');
      };
      el.addEventListener('transitionend', function done(e) {
        if (e.target !== el || e.propertyName !== 'opacity') return;
        el.removeEventListener('transitionend', done);
        finish();
      });
      setTimeout(finish, (delay + 1) * 1000);  // in case transitionend never fires
    });
  }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
  var targets = [];
  document.querySelectorAll('main > section:not(:first-of-type)').forEach(function (sec) {
    var cards = sec.querySelectorAll('.project-card');
    if (cards.length) {
      cards.forEach(function (c) { targets.push(c); });
    } else {
      targets.push(sec);
    }
  });
  targets.forEach(function (el) {
    el.classList.add('reveal');
    reveal.observe(el);
  });

  /* 3. Homepage headline: intuitive -> inclusive -> playful -> human -> intuitive,
        once (under 5 seconds), then it stays put. English page only. Screen readers hear the
        static word. */
  var em = document.querySelector('.home-hero h1 em');
  if (em && /^en/.test(root.lang)) {
    var first = em.textContent;
    var words = [first, 'inclusive', 'playful', 'human', first];
    em.innerHTML = '<span class="visually-hidden"></span><span class="home-hero__word" aria-hidden="true"></span>';
    em.firstChild.textContent = first;
    var word = em.lastChild;
    word.textContent = first;
    var i = 0;
    var next = function () {
      i += 1;
      if (i >= words.length) return;
      word.classList.add('is-swapping');
      setTimeout(function () {
        word.textContent = words[i];
        word.classList.remove('is-swapping');
        setTimeout(next, 750);
      }, 180);
    };
    setTimeout(next, 1000);
  }
})();
