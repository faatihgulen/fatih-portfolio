/* Interior Design scrollytelling — lazy-loads its images only when opened. */
(function () {
  var STEPS = [
    { img: 'villaStained', chapter: '01', label: 'Villa', kicker: 'Ogut Tarabya · Pool Facade', title: 'Stained glass, kept quiet.',
      text: 'The arches glow from inside at dusk, but the glass stays muted — earth tones, not a fairground. The pool doubles everything.',
      project: 'p06', cta: 'View villa project' },
    { img: 'bshOffice', chapter: '02', label: 'BSH', kicker: 'BSH · Office', title: 'Daylight, plants, focus.',
      text: 'An open office that breathes: blinds striping the carpet with light, plants softening the desks, terracotta chairs pulling people together.',
      project: 'p07', cta: 'View BSH project' },
    { img: 'meeting', chapter: '03', label: 'Dollvet', kicker: 'Dollvet · Meeting Room', title: 'Wood, light, focus.',
      text: 'I wrapped the room in walnut and let the blinds draw lines across the table. A meeting room should hold attention the way good light holds a room.',
      project: 'p13', cta: 'View Dollvet project' },
    { img: 'bedroom', chapter: '04', label: 'Istanbloom', kicker: 'Istanbloom · Bedroom', title: 'Concrete, city, sunset.',
      text: 'A bedroom above the city, kept quiet on purpose. Raw concrete, one round mirror, and the sunset doing the decorating every evening.',
      project: 'p14', cta: 'View Istanbloom project' },
    { img: 'bedroom', chapter: '04', label: 'Projects', kicker: 'Interior Design', title: 'The rest is below.',
      text: 'Every room, facade and detail lives in the projects underneath, newest first. Keep scrolling to browse them all.',
      project: 'p14', cta: 'Browse interior projects', ctaAction: 'storyScrollToGrid' }
  ];

  var loading = null;
  function loadImages() {
    if (window.INTERIOR_STORY_IMAGES) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/interior-story-images.js?v=20261226k';
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return loading;
  }

  var raf = 0, storyEl = null, imgs = [], cards = [], dots = [], stepEls = [], counterEl = null, barEl = null;
  // Geometry is cached on build/resize: the scroll frame must never
  // read layout (offsetTop/offsetHeight/getBoundingClientRect after
  // style writes forces a synchronous reflow every frame).
  var geo = null, lastActive = -1, layerState = [];
  // Gesture lock: ONE gesture = ONE step. While the story is engaged,
  // wheel/touch/keyboard input is intercepted and a single swipe, flick
  // or wheel burst moves exactly one step; the momentum tail of that
  // same gesture is swallowed. A new step needs a new gesture (finger
  // lifted and touching again, wheel quiet then restarted) plus a
  // short cooldown after the step animation settles. Exiting the story
  // (closing -> grid, first step -> hero) is a normal animated scroll
  // and the rest of the page is never intercepted.
  var lastPos = 0, prevSy = -1, prevT = 0;
  var animating = false, animRaf = 0, lockUntil = 0;
  var wheelAcc = 0, wheelUsed = false, wheelQuiet = 0;
  var touchId = null, touchStartY = 0, touchStartX = 0, touchUsed = false, touchEngaged = false;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  function measure() {
    if (!storyEl) return;
    var rect = storyEl.getBoundingClientRect();
    geo = {
      top: rect.top + window.scrollY,
      bottom: rect.bottom + window.scrollY,
      vh: window.innerHeight,
      mobile: window.matchMedia('(max-width: 768px)').matches,
      targets: stepEls.map(function (el) { return el.offsetTop; }),
      cardH: cards.map(function (el) { return el.offsetHeight || 300; })
    };
  }

  function posNow() {
    if (!geo) measure();
    var y = window.scrollY - geo.top;
    var t = geo.targets;
    if (y <= t[0]) return 0;
    if (y >= t[t.length - 1]) return t.length - 1;
    for (var k = 0; k < t.length - 1; k++) {
      if (y < t[k + 1]) return k + (y - t[k]) / Math.max(1, t[k + 1] - t[k]);
    }
    return t.length - 1;
  }

  function closingTop() { return geo.top + geo.targets[STEPS.length - 1]; }

  // In the story proper, or close enough that a gesture towards it
  // should land on the nearest end step instead of flying through.
  function zoneState() {
    if (!storyEl || !storyEl.isConnected) return 'out';
    if (!geo) measure();
    var sy = window.scrollY;
    if (sy < geo.top - geo.vh * 0.6 || sy > geo.bottom + geo.vh * 0.3) return 'out';
    if (sy < geo.top - 4) return 'above';
    if (sy > closingTop() + 4) return 'below';
    return 'in';
  }

  function inputBlocked(e) {
    if (document.querySelector('#projectModal.open')) return true;
    var t = e && e.target;
    return !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'));
  }

  function animateScrollTo(top) {
    var startY = window.scrollY;
    var dist = top - startY;
    if (Math.abs(dist) < 4) { lockUntil = performance.now() + 250; return; }
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      window.scrollTo(0, top);
      lockUntil = performance.now() + 200;
      onScroll();
      return;
    }
    cancelAnimationFrame(animRaf);
    animating = true;
    var dur = 500 + Math.min(250, Math.abs(dist) / Math.max(1, geo.vh) * 160);
    var t0 = performance.now();
    (function frame(now) {
      var p = clamp((now - t0) / dur, 0, 1);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, startY + dist * e);
      if (p < 1) { animRaf = requestAnimationFrame(frame); return; }
      animating = false;
      lockUntil = performance.now() + 300; // cooldown after settle
      onScroll();
    })(t0);
  }

  function snapTo(i) {
    i = clamp(i, 0, STEPS.length - 1);
    if (!geo) measure();
    animateScrollTo(geo.top + geo.targets[i]);
  }

  function exitStory(dir) {
    if (dir > 0) {
      var grid = document.querySelector('.project-grid');
      var top = grid ? grid.getBoundingClientRect().top + window.scrollY - 70 : geo.bottom;
      animateScrollTo(top);
    } else {
      animateScrollTo(Math.max(0, geo.top - geo.vh * 0.92));
    }
  }

  // One accepted gesture: move at most one step from the settled step.
  function stepGesture(dir) {
    if (animating || performance.now() < lockUntil) return;
    var zone = zoneState();
    if (zone === 'above') { if (dir > 0) snapTo(0); return; }
    if (zone === 'below') { if (dir < 0) snapTo(STEPS.length - 1); return; }
    if (zone !== 'in') return;
    var pos = posNow();
    var current = Math.round(pos);
    if (Math.abs(pos - current) > 0.08) { snapTo(current); return; } // settle first, gesture consumed
    var target = current + dir;
    if (target < 0 || target > STEPS.length - 1) exitStory(dir);
    else snapTo(target);
  }

  function onWheel(e) {
    if (inputBlocked(e)) return;
    var zone = zoneState();
    if (zone === 'out') return;
    var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? geo.vh : 1);
    if (Math.abs(dy) < 1 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var dir = dy > 0 ? 1 : -1;
    if ((zone === 'above' && dir < 0) || (zone === 'below' && dir > 0)) return; // leaving: native
    e.preventDefault();
    // Momentum tail: keep resetting the quiet timer so the same flick
    // can never retrigger; a fresh burst after 160ms of quiet can.
    clearTimeout(wheelQuiet);
    wheelQuiet = setTimeout(function () { wheelAcc = 0; wheelUsed = false; }, 200);
    if (animating || performance.now() < lockUntil) { wheelUsed = true; return; } // burst born in lock is spent
    if (wheelUsed) return;
    wheelAcc += dy;
    if (Math.abs(wheelAcc) >= 24) {
      wheelUsed = true;
      wheelAcc = 0;
      stepGesture(dir);
    }
  }

  function onTouchStart(e) {
    if (e.touches.length !== 1 || inputBlocked(e)) { touchEngaged = false; touchId = null; return; }
    var zone = zoneState();
    touchEngaged = zone !== 'out';
    touchUsed = animating || performance.now() < lockUntil; // touch born in lock is spent
    touchId = e.touches[0].identifier;
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
  }

  function onTouchMove(e) {
    if (!touchEngaged || touchId === null) return;
    var t = null;
    for (var i = 0; i < e.touches.length; i++) if (e.touches[i].identifier === touchId) t = e.touches[i];
    if (!t) return;
    var dy = touchStartY - t.clientY; // swipe up = next
    var dx = touchStartX - t.clientX;
    if (Math.abs(dy) < 8 && Math.abs(dx) >= Math.abs(dy)) return;
    var zone = zoneState();
    if ((zone === 'above' && dy < 0) || (zone === 'below' && dy > 0)) { touchEngaged = false; return; }
    e.preventDefault(); // no native scroll/momentum inside the story
    if (animating || performance.now() < lockUntil) { touchUsed = true; return; }
    if (touchUsed) return;
    if (Math.abs(dy) >= 38) {
      touchUsed = true; // rest of this touch is swallowed
      stepGesture(dy > 0 ? 1 : -1);
    }
  }

  function onTouchEnd() { touchEngaged = false; touchId = null; }

  function onKey(e) {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || inputBlocked(e)) return;
    var dir = 0;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') dir = 1;
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') dir = -1;
    else return;
    if (e.key === ' ' && e.target && e.target.closest && e.target.closest('button, a')) return;
    if (zoneState() !== 'in') return;
    e.preventDefault();
    if (animating || performance.now() < lockUntil) return;
    stepGesture(dir);
  }

  function update() {
    raf = 0;
    if (!storyEl || !storyEl.isConnected) return;
    if (!geo) measure();
    var sy = window.scrollY;
    var pos = posNow();
    // Entry guard: native momentum (e.g. a flick started above the
    // story) must not fly through it — crossing into the story fast
    // settles on the entry step and that gesture is spent.
    var now = performance.now();
    if (!animating && prevSy >= 0 && now > prevT) {
      var speed = Math.abs(sy - prevSy) / (now - prevT); // px/ms
      var wasIn = prevSy >= geo.top - 4 && prevSy <= closingTop() + 4;
      var isIn = sy >= geo.top - 4 && sy <= closingTop() + 4;
      if (!wasIn && isIn && speed > 1.2 && touchId === null) {
        snapTo(sy > prevSy ? 0 : STEPS.length - 1);
      }
    }
    prevSy = sy;
    prevT = now;
    lastPos = pos;
    var progress = pos / (STEPS.length - 1);
    var active = Math.round(pos);
    var mobile = geo.mobile;
    for (var i = 0; i < STEPS.length; i++) {
      var d = pos - i;
      // Far layers: hide once and skip all per-frame style writes.
      if (Math.abs(d) > 1.25) {
        if (layerState[i] !== 'far') {
          layerState[i] = 'far';
          if (imgs[i]) { imgs[i].style.visibility = 'hidden'; imgs[i].style.willChange = 'auto'; }
          if (cards[i]) { cards[i].style.visibility = 'hidden'; cards[i].style.willChange = 'auto'; }
        }
        continue;
      }
      if (layerState[i] !== 'near') {
        layerState[i] = 'near';
        if (imgs[i]) { imgs[i].style.visibility = 'visible'; imgs[i].style.willChange = 'opacity, transform'; }
        if (cards[i]) cards[i].style.willChange = 'opacity, transform';
      }
      var img = imgs[i];
      if (img) {
        // Image holds fully opaque, then crossfades with a soft ease
        // near the boundary; incoming settles from a slight zoom,
        // outgoing drifts down and shrinks a touch as it leaves.
        var op = 1 - smooth((Math.abs(d) - 0.30) / 0.42);
        img.style.opacity = op.toFixed(3);
        var near = smooth(1 - Math.abs(d));
        var scale = (mobile ? 1.005 : 1.02) + (mobile ? 0.02 : 0.045) * near
          + (d < 0 ? -d * 0.03 : -d * 0.015);
        var ty = d * (mobile ? 0.8 : 1.4);
        img.style.transform = 'scale(' + scale.toFixed(3) + ') translateY(' + ty.toFixed(2) + '%)';
        img.style.zIndex = i === active ? 2 : 1;
      }
      var card = cards[i];
      if (card) {
        // Text slides UP and tucks under the image: the card moves
        // up by its full height while a top clip anchored at its
        // settled top edge eats it, so it reads as sliding behind
        // the photo. The next card emerges the same way in reverse,
        // sliding down out from under the image. e = visible share.
        var cd = Math.abs(d);
        var e = 1 - smooth((cd - 0.10) / 0.48);
        var h = geo.cardH[i];
        card.style.opacity = smooth(e / 0.4).toFixed(3);
        card.style.visibility = e <= 0.001 ? 'hidden' : 'visible';
        card.style.transform = 'translateY(' + (-(1 - e) * h).toFixed(1) + 'px) scale(' + (1 - (1 - e) * 0.03).toFixed(3) + ')';
        // Mobile: the card is literally behind the image band
        // (z-index), so the photo itself occludes it — no clip.
        // Desktop full-bleed: anchored top clip fakes the tuck.
        card.style.clipPath = mobile ? 'none' : 'inset(' + ((1 - e) * 100).toFixed(1) + '% 0 0 0)';
        card.style.zIndex = i === active ? 2 : 1;
        card.style.pointerEvents = i === active && e > 0.6 ? 'auto' : 'none';
      }
    }
    if (active !== lastActive) {
      lastActive = active;
      for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('active', j === active);
      if (counterEl) counterEl.textContent = STEPS[active].chapter + ' · ' + STEPS[active].label + ' / 04';
    }
    if (barEl) barEl.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
  }

  function onScroll() { if (!raf) raf = requestAnimationFrame(update); }

  function build(area) {
    if (!area || area.querySelector('.interior-story')) return;
    var section = document.createElement('section');
    section.className = 'interior-story';
    section.setAttribute('aria-label', 'Interior design story');
    var images = window.INTERIOR_STORY_IMAGES || {};
    var stageImgs = STEPS.map(function (s, i) {
      return '<img class="story-img" data-i="' + i + '" src="' + (images[s.img] || '') + '" alt="' + s.kicker + '" decoding="async">';
    }).join('');
    var stepsHtml = STEPS.map(function (s, i) {
      return '<div class="story-step" data-i="' + i + '"></div>';
    }).join('');
    var cardsHtml = STEPS.map(function (s, i) {
      return '<article class="story-card' + (i % 2 ? ' right' : '') + '" data-i="' + i + '">' +
        '<div class="story-kicker"><span>' + s.chapter + '</span>' + s.kicker + '</div>' +
        '<h3>' + s.title + '</h3><p>' + s.text + '</p>' +
        '<button type="button" class="story-cta" onclick="' + (s.ctaAction ? s.ctaAction + '()' : 'openProject(\'' + s.project + '\')') + '">' + s.cta + ' <span aria-hidden="true">→</span></button>' +
        '</article>';
    }).join('');
    var dotsHtml = STEPS.map(function (s, i) {
      return '<button type="button" class="story-dot" data-i="' + i + '" aria-label="Go to ' + s.kicker + '"></button>';
    }).join('');
    section.innerHTML =
      '<div class="story-stage">' + stageImgs +
      '<div class="story-vignette"></div>' +
      '<div class="story-cards">' + cardsHtml + '</div>' +
      '<div class="story-head"><span>Interior Design</span><span class="story-counter">01 / 04</span></div>' +
      '<div class="story-progress"><div class="story-progress-bar"></div></div>' +
      '<div class="story-dots">' + dotsHtml + '</div>' +
      '<div class="story-scroll-hint">Scroll<span></span></div>' +
      '</div>' +
      '<div class="story-steps">' + stepsHtml + '</div>';
    area.insertBefore(section, area.firstChild);
    storyEl = section;
    imgs = Array.prototype.slice.call(section.querySelectorAll('.story-img'));
    cards = Array.prototype.slice.call(section.querySelectorAll('.story-card'));
    dots = Array.prototype.slice.call(section.querySelectorAll('.story-dot'));
    stepEls = Array.prototype.slice.call(section.querySelectorAll('.story-step'));
    counterEl = section.querySelector('.story-counter');
    barEl = section.querySelector('.story-progress-bar');
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        snapTo(Number(dot.dataset.i));
      });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        document.documentElement.classList.toggle('story-snap', entries[0].isIntersecting);
      }, { threshold: 0.05 }).observe(section);
    }
    // Decode every step image up front (idle) so no decode lands
    // mid-scroll; then cache geometry once layout settles.
    imgs.forEach(function (im) { if (im.decode) im.decode().catch(function () {}); });
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { measure(); onScroll(); }, 120);
    }, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    lockUntil = performance.now() + 700; // entry scroll settles first
    update();
    // Bring the story into view so the narrative starts immediately.
    requestAnimationFrame(function () {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  window.storyScrollToGrid = function () {
    if (storyEl && geo) exitStory(1);
    else {
      var grid = document.querySelector('.project-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.mountInteriorStory = function () {
    var area = document.getElementById('responseArea');
    if (!area) return;
    loadImages().then(function () {
      // renderProjects replaces responseArea in a rAF; wait until grid exists.
      var tries = 0;
      (function wait() {
        if (area.querySelector('.project-grid') || tries++ > 40) { build(area); return; }
        requestAnimationFrame(wait);
      })();
    }).catch(function () { /* story is an enhancement; grid still works */ });
  };
})();
