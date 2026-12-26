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
      s.src = 'js/interior-story-images.js?v=20261226j';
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
  // Snap state: the tuck-under completes at |d| = 0.58 of a step, so
  // crossing frac 0.58 forward (or 0.42 backward) settles the scroll
  // on the next/previous step; stopping between steps settles on the
  // nearest one. No mandatory lock: touch cancels, and the snap only
  // fires once the text has fully tucked under the image.
  var lastPos = 0, lastDir = 1, snapping = false, snapTarget = -1, snapTimer = 0, touching = false;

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

  function snapTo(i) {
    i = clamp(i, 0, STEPS.length - 1);
    if (!geo) measure();
    var top = geo.top + geo.targets[i];
    if (Math.abs(window.scrollY - top) < 4) return;
    snapping = true;
    snapTarget = i;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(function () { snapping = false; }, 1100);
  }

  function update() {
    raf = 0;
    if (!storyEl || !storyEl.isConnected) return;
    if (!geo) measure();
    var sy = window.scrollY;
    var y = sy - geo.top;
    var t = geo.targets;
    var pos;
    if (y <= t[0]) pos = 0;
    else if (y >= t[t.length - 1]) pos = t.length - 1;
    else {
      pos = t.length - 1;
      for (var k = 0; k < t.length - 1; k++) {
        if (y < t[k + 1]) { pos = k + (y - t[k]) / Math.max(1, t[k + 1] - t[k]); break; }
      }
    }
    // --- snap logic -------------------------------------------------
    if (snapping && Math.abs(pos - snapTarget) < 0.01) snapping = false;
    var engaged = sy >= geo.top - 4 && sy + geo.vh <= geo.bottom + 4;
    if (engaged && !snapping && !touching && pos !== lastPos && Math.abs(pos - lastPos) < 0.25) {
      var base = Math.floor(Math.min(lastPos, pos));
      if (pos > lastPos && lastPos < base + 0.58 && pos >= base + 0.58 && base + 1 <= STEPS.length - 1) {
        snapTo(base + 1);
      } else if (pos < lastPos && lastPos > base + 0.42 && pos <= base + 0.42 && pos > 0) {
        snapTo(base);
      }
    }
    if (engaged && pos !== lastPos) {
      clearTimeout(snapTimer);
      snapTimer = setTimeout(function () {
        if (touching || snapping || !storyEl || !geo) return;
        var sy2 = window.scrollY;
        if (sy2 < geo.top - 4 || sy2 + geo.vh > geo.bottom + 4) return;
        var frac = lastPos - Math.floor(lastPos);
        var nearest = frac > 0.52 ? Math.ceil(lastPos)
          : frac < 0.48 ? Math.floor(lastPos)
          : (lastDir > 0 ? Math.ceil(lastPos) : Math.floor(lastPos));
        if (Math.abs(lastPos - nearest) > 0.02) snapTo(nearest);
      }, 380);
    }
    if (pos !== lastPos) lastDir = pos > lastPos ? 1 : -1;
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
    window.addEventListener('touchstart', function () { touching = true; snapping = false; }, { passive: true });
    window.addEventListener('touchend', function () { touching = false; onScroll(); }, { passive: true });
    update();
    // Bring the story into view so the narrative starts immediately.
    requestAnimationFrame(function () {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  window.storyScrollToGrid = function () {
    var grid = document.querySelector('.project-grid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
