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
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      root.style.setProperty('--glow-x', cx.toFixed(1) + 'px');
      root.style.setProperty('--glow-y', cy.toFixed(1) + 'px');
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        requestAnimationFrame(step);
      } else {
        ticking = false;
      }
    };
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 360;
      ty = (e.clientY / window.innerHeight - 0.5) * 240;
      if (!ticking) { ticking = true; requestAnimationFrame(step); }
    }, { passive: true });

    /* A soft colour spotlight that trails the cursor. Strongest over the glow
       at the top of the page, fading out further down. */
    var spot = document.createElement('div');
    spot.className = 'cursor-glow';
    spot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spot);
    var sx = 0, sy = 0, px = 0, py = 0, shown = false, moving = false;
    var follow = function () {
      sx += (px - sx) * 0.18;
      sy += (py - sy) * 0.18;
      spot.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0)';
      if (Math.abs(px - sx) > 0.3 || Math.abs(py - sy) > 0.3) {
        requestAnimationFrame(follow);
      } else {
        moving = false;
      }
    };
    window.addEventListener('pointermove', function (e) {
      px = e.pageX;
      py = e.pageY;
      if (!shown) { sx = px; sy = py; shown = true; }
      spot.style.opacity = Math.max(0, 1 - Math.max(0, py - 700) / 500).toFixed(2);
      if (!moving) { moving = true; requestAnimationFrame(follow); }
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () {
      spot.style.opacity = '0';
    });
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

  /* 3. Content eases in as it scrolls into view. Case study cards come in one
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
