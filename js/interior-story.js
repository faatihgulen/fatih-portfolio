/* Interior Design scrollytelling — lazy-loads its images only when opened. */
(function () {
  var STEPS = [
    { img: 'meeting', chapter: '01', label: 'Meeting', kicker: 'Dollvet · Meeting Room', title: 'Wood, light, focus.',
      text: 'I wrapped the room in walnut and let the blinds draw lines across the table. A meeting room should hold attention the way good light holds a room.',
      project: 'p13', cta: 'View Dollvet project' },
    { img: 'lounge', chapter: '02', label: 'Lounge', kicker: 'Dollvet · Lounge', title: 'Leather, onyx, weight.',
      text: 'Next door the tone drops: tufted leather, backlit onyx, a ceiling that presses gently down. Warmth here is not decoration, it is the material itself.',
      project: 'p13', cta: 'View Dollvet project' },
    { img: 'bedroom', chapter: '03', label: 'Bedroom', kicker: 'Istanbloom · Bedroom', title: 'Concrete, city, sunset.',
      text: 'A bedroom above the city, kept quiet on purpose. Raw concrete, one round mirror, and the sunset doing the decorating every evening.',
      project: 'p14', cta: 'View Istanbloom project' },
    { img: 'bshOffice', chapter: '04', label: 'Office', kicker: 'BSH · Office', title: 'Daylight, plants, focus.',
      text: 'An open office that breathes: blinds striping the carpet with light, plants softening the desks, terracotta chairs pulling people together.',
      project: 'p07', cta: 'View BSH project' },
    { img: 'villaFront', chapter: '05', label: 'Front', kicker: 'Ogut Tarabya · Villa', title: 'Then the house turns.',
      text: 'Four facades, one language: travertine, black steel, arches. Keep scrolling and walk around it with me.',
      project: 'p06', cta: 'View villa project' },
    { img: 'villaStained', chapter: '05', label: 'Pool', kicker: 'Ogut Tarabya · Pool Facade', title: 'Stained glass, kept quiet.',
      text: 'The arches glow from inside at dusk, but the glass stays muted — earth tones, not a fairground. The pool doubles everything.',
      project: 'p06', cta: 'View villa project' },
    { img: 'villaSide', chapter: '05', label: 'Side', kicker: 'Ogut Tarabya · Side Facade', title: 'The calm side.',
      text: 'Fewer openings, longer shadows. A house needs a quiet face too, where the garden does the talking.',
      project: 'p06', cta: 'View villa project' },
    { img: 'villaRear', chapter: '05', label: 'Rear', kicker: 'Ogut Tarabya · Rear Facade', title: 'Stairs to the terrace.',
      text: 'The outside stair is the social spine of the house: kitchen below, terrace above, dinner in between.',
      project: 'p06', cta: 'View villa project' },
    { img: 'villaPool', chapter: '05', label: 'Evening', kicker: 'Ogut Tarabya · Evening', title: 'Last light, still water.',
      text: 'This is the moment I design for — when the interior light takes over and the house starts glowing from within. The projects below tell the rest.',
      project: 'p06', cta: 'View villa project' },
    { img: 'villaPool', chapter: '05', label: 'Projects', kicker: 'Ogut Tarabya · Villa', title: 'The rest is below.',
      text: 'Every facade, room and detail lives in the projects underneath. Keep scrolling, or jump straight into the villa.',
      project: 'p06', cta: 'Browse interior projects', ctaAction: 'storyScrollToGrid' }
  ];

  var loading = null;
  function loadImages() {
    if (window.INTERIOR_STORY_IMAGES) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/interior-story-images.js?v=20261226c';
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return loading;
  }

  var raf = 0, storyEl = null, imgs = [], cards = [], dots = [], counterEl = null, barEl = null;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function update() {
    raf = 0;
    if (!storyEl || !storyEl.isConnected) return;
    var rect = storyEl.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    var total = storyEl.offsetHeight - vh;
    var progress = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    var pos = progress * (STEPS.length - 1);
    var active = Math.round(pos);
    for (var i = 0; i < STEPS.length; i++) {
      var d = pos - i;
      var img = imgs[i];
      if (img) {
        // Hold each image fully opaque, crossfade only near the boundary,
        // so every facade gets its own clear moment while scrolling.
        var op = clamp(1 - Math.max(0, Math.abs(d) - 0.32) / 0.36, 0, 1);
        img.style.opacity = op.toFixed(3);
        var mobile = window.matchMedia('(max-width: 768px)').matches;
        var scale = mobile
          ? 1.01 + 0.025 * clamp(1 - Math.abs(d), 0, 1)
          : 1.04 + 0.05 * clamp(1 - Math.abs(d), 0, 1) + 0.02 * clamp(d + 0.5, 0, 1);
        var tx = d * (mobile ? -0.6 : -1.6);
        img.style.transform = 'scale(' + scale.toFixed(3) + ') translateX(' + tx.toFixed(2) + '%)';
        img.style.zIndex = i === active ? 2 : 1;
      }
      var card = cards[i];
      if (card) {
        var cd = Math.abs(d);
        card.style.opacity = clamp(1.15 - cd * 1.6, 0, 1).toFixed(3);
        card.style.transform = 'translateY(' + (clamp(d, -1, 1) * -36).toFixed(1) + 'px)';
        card.style.pointerEvents = i === active ? 'auto' : 'none';
      }
      if (dots[i]) dots[i].classList.toggle('active', i === active);
    }
    if (counterEl) counterEl.textContent = STEPS[active].chapter + ' · ' + STEPS[active].label + ' / 05';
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
      return '<img class="story-img" data-i="' + i + '" src="' + (images[s.img] || '') + '" alt="' + s.kicker + '" decoding="async" ' + (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + '>';
    }).join('');
    var stepsHtml = STEPS.map(function (s, i) {
      return '<div class="story-step" data-i="' + i + '"><article class="story-card' + (i % 2 ? ' right' : '') + '">' +
        '<div class="story-kicker"><span>' + s.chapter + '</span>' + s.kicker + '</div>' +
        '<h3>' + s.title + '</h3><p>' + s.text + '</p>' +
        '<button type="button" class="story-cta" onclick="' + (s.ctaAction ? s.ctaAction + '()' : 'openProject(\'' + s.project + '\')') + '">' + s.cta + ' <span aria-hidden="true">→</span></button>' +
        '</article></div>';
    }).join('');
    var dotsHtml = STEPS.map(function (s, i) {
      return '<button type="button" class="story-dot" data-i="' + i + '" aria-label="Go to ' + s.kicker + '"></button>';
    }).join('');
    section.innerHTML =
      '<div class="story-stage">' + stageImgs +
      '<div class="story-vignette"></div>' +
      '<div class="story-head"><span>Interior Design</span><span class="story-counter">01 / 05</span></div>' +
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
    counterEl = section.querySelector('.story-counter');
    barEl = section.querySelector('.story-progress-bar');
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var i = Number(dot.dataset.i);
        var total = section.offsetHeight - window.innerHeight;
        var top = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + total * (i / (STEPS.length - 1)), behavior: 'smooth' });
      });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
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
