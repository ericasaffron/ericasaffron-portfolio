/* Light interactive touches: the background glow drifts towards the cursor,
   highlights draw themselves in, sections ease in as they scroll into view,
   and the homepage headline briefly cycles through a few words.
   Everything is skipped for visitors who ask their device to reduce motion,
   and without JavaScript the page shows in its final, static state. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var root = document.documentElement;
  root.classList.add('fx');

  /* 1. Glow follows the cursor (mouse and trackpad only) */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, ticking = false;
    var step = function () {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      root.style.setProperty('--glow-x', cx.toFixed(1) + 'px');
      root.style.setProperty('--glow-y', cy.toFixed(1) + 'px');
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        requestAnimationFrame(step);
      } else {
        ticking = false;
      }
    };
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 120;
      ty = (e.clientY / window.innerHeight - 0.5) * 90;
      if (!ticking) { ticking = true; requestAnimationFrame(step); }
    }, { passive: true });
  }

  /* 2. Highlights draw in when they come into view */
  var draw = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-drawn');
        draw.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.home-hero h1 em, .about-hero__note-hl').forEach(function (el) {
    draw.observe(el);
  });

  /* 3. Sections ease in as they scroll into view (not the first one) */
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main > section:not(:first-of-type)').forEach(function (el) {
    el.classList.add('reveal');
    reveal.observe(el);
  });

  /* 4. Homepage headline: intuitive -> inclusive -> playful -> human -> intuitive,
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
