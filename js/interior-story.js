/* Category catalog strips — a horizontal, swipeable catalog that
   sits inside the normal vertical page flow. No scroll lock, no snap
   hijack: the page scrolls naturally everywhere, the strip scrolls
   sideways on its own. Images lazy-load only when the catalog opens. */
(function () {
  var ITEMS = [
    { img: 'ogutFront', index: '01', name: 'Ogut Tarabya', kind: 'Villa Design', year: '2026',
      line: 'Travertine facades, arched balconies, olive trees — a stone villa composed around light and garden.',
      project: 'p06' },
    { img: 'bshOffice', index: '02', name: 'BSH', kind: 'Office Interior', year: '2025',
      line: 'Daylight, plants, focus. Blinds striping the carpet with light, terracotta chairs pulling people together.',
      project: 'p07' },
    { img: 'meeting', index: '03', name: 'Dollvet', kind: 'Villa-Office', year: '2022',
      line: 'Wood, light, focus. A walnut-wrapped meeting room where the blinds draw lines across the table.',
      project: 'p13' },
    { img: 'images/Architecture/Gym/2 (1) (2).webp', index: '04', name: 'Gym', kind: 'Fitness Center', year: '2022',
      line: 'A fitness center with atmosphere — equipment laid out for flow, light doing the motivating.',
      project: 'p20' },
    { img: 'bedroom', index: '05', name: 'Istanbloom', kind: 'Residential Interior', year: '2021',
      line: 'Concrete, city, sunset. A quiet bedroom above the city, the evening light doing the decorating.',
      project: 'p14' }
  ];

  var CATALOGS = {
    'architecture': {
      eyebrow: 'Interior Design', listTitle: 'All interior projects',
      aria: 'Interior design catalog', trackAria: 'Interior projects, scroll sideways',
      items: ITEMS
    },
    'ai': {
      eyebrow: 'AI', listTitle: 'All AI projects',
      aria: 'AI catalog', trackAria: 'AI projects, scroll sideways',
      items: [
        { img: 'images/_card/p01.webp', index: '01', name: 'AERONIX', kind: 'EV Dashboard', year: '2026',
          line: 'Electric vehicle dashboard concept — drive modes, charging screens and the in-car display.',
          project: 'p01' },
        { img: 'images/_card/p08.webp', index: '02', name: 'AI Character', kind: 'ComfyUI Pipeline', year: '2026',
          line: 'A character generation pipeline that keeps one character consistent across images and animation.',
          project: 'p08' },
        { img: 'images/_card/p15.webp', index: '03', name: 'AI Thesis', kind: 'Research Project', year: '2024',
          line: 'Players describe changes in text prompts and the game generates parts of its world from them.',
          project: 'p15' }
      ]
    },
    'vr-ar': {
      eyebrow: 'VR / AR', listTitle: 'All VR / AR projects',
      aria: 'VR and AR catalog', trackAria: 'VR and AR projects, scroll sideways',
      items: [
        { img: 'images/_card/p15.webp', index: '01', name: 'AI Thesis', kind: 'Research Project', year: '2024',
          line: 'Players describe changes in text prompts and the game generates parts of its world from them.',
          project: 'p15' },
        { img: 'images/_card/p17.webp', index: '02', name: 'Gaze Garden', kind: 'AR Effect', year: '2024',
          line: 'An augmented reality effect built in TikTok Effect House, live via QR code.',
          project: 'p17' },
        { img: 'images/_card/p12.webp', index: '03', name: 'Huawei VR', kind: 'VR Game Projects', year: '2023',
          line: 'VR game prototypes at Huawei R&D — concept, 3D environments, lighting and engine integration.',
          project: 'p12' },
        { img: 'meeting', index: '04', name: 'Dollvet', kind: 'Villa-Office', year: '2022',
          line: 'Walk the building before construction and test colours, objects and lighting in real time.',
          project: 'p13' }
      ]
    }
  };

  var loading = null;
  function loadImages() {
    if (window.INTERIOR_STORY_IMAGES) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'js/interior-story-images.js?v=20261226am';
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return loading;
  }

  function imgSrc(item) {
    if (item.img.indexOf('/') !== -1) return item.img;
    return (window.INTERIOR_STORY_IMAGES || {})[item.img] || '';
  }

  function build(area, catalog) {
    if (!area || area.querySelector('.interior-catalog')) return;
    var items = catalog.items;
    var total = ('0' + items.length).slice(-2);
    var section = document.createElement('section');
    section.className = 'interior-catalog';
    section.setAttribute('aria-label', catalog.aria);

    var cardsHtml = items.map(function (item) {
      return '<article class="catalog-card" data-project="' + item.project + '">' +
        '<div class="catalog-media">' +
          '<img src="' + imgSrc(item) + '" alt="' + item.name + ' — ' + item.kind + '" decoding="async" draggable="false">' +
          '<span class="catalog-year">' + item.year + '</span>' +
          '<button type="button" class="catalog-expand-btn" data-expand="' + item.project + '" aria-label="View ' + item.name + ' fullscreen">⤢</button>' +
        '</div>' +
        '<div class="catalog-body">' +
          '<div class="catalog-kicker"><span>' + item.index + '</span>' + item.kind + '</div>' +
          '<h3>' + item.name + '</h3>' +
          '<p>' + item.line + '</p>' +
          '<button type="button" class="catalog-cta">View project <span aria-hidden="true">→</span></button>' +
        '</div>' +
      '</article>';
    }).join('');

    var dotsHtml = items.map(function (item, i) {
      return '<button type="button" class="catalog-dot' + (i === 0 ? ' active' : '') +
        '" data-i="' + i + '" aria-label="Go to ' + item.name + '"></button>';
    }).join('');

    section.innerHTML =
      '<div class="catalog-head">' +
        '<div class="catalog-title-wrap">' +
          '<div class="catalog-eyebrow">' + catalog.eyebrow + '</div>' +
          '<h2 class="catalog-title">The catalog</h2>' +
        '</div>' +
        '<div class="catalog-tools">' +
          '<span class="catalog-hint">Swipe to explore <span class="catalog-hint-arrow" aria-hidden="true">→</span></span>' +
          '<span class="catalog-counter">01 / ' + total + '</span>' +
          '<button type="button" class="catalog-arrow catalog-prev" aria-label="Previous project">←</button>' +
          '<button type="button" class="catalog-arrow catalog-next" aria-label="Next project">→</button>' +
        '</div>' +
      '</div>' +
      '<div class="catalog-track" tabindex="0" aria-label="' + catalog.trackAria + '">' + cardsHtml + '</div>' +
      '<div class="catalog-foot">' +
        '<div class="catalog-progress"><div class="catalog-progress-bar"></div></div>' +
        '<div class="catalog-dots">' + dotsHtml + '</div>' +
      '</div>';

    // Catalog first; below it a short index instead of repeating the
    // same projects as a full grid with long descriptions.
    area.insertBefore(section, area.firstChild);
    var grid = area.querySelector('.project-grid');
    if (grid) {
      var indexNav = document.createElement('nav');
      indexNav.className = 'catalog-index';
      indexNav.setAttribute('aria-label', catalog.listTitle);
      indexNav.innerHTML = '<div class="catalog-index-title">' + catalog.listTitle + '</div>' + items.map(function (item) {
        return '<button type="button" class="catalog-index-row" data-project="' + item.project + '">' +
          '<span class="catalog-index-num">' + item.index + '</span>' +
          '<span class="catalog-index-name">' + item.name + '</span>' +
          '<span class="catalog-index-kind">' + item.kind + '</span>' +
          '<span class="catalog-index-year">' + item.year + '</span>' +
          '<span class="catalog-index-arrow" aria-hidden="true">→</span></button>';
      }).join('');
      grid.replaceWith(indexNav);
      indexNav.querySelectorAll('.catalog-index-row').forEach(function (row) {
        row.addEventListener('click', function () {
          if (typeof window.openProject === 'function') window.openProject(row.dataset.project);
        });
      });
    }

    var track = section.querySelector('.catalog-track');
    var cards = Array.prototype.slice.call(section.querySelectorAll('.catalog-card'));
    var dots = Array.prototype.slice.call(section.querySelectorAll('.catalog-dot'));
    var bar = section.querySelector('.catalog-progress-bar');
    var counter = section.querySelector('.catalog-counter');
    var prevBtn = section.querySelector('.catalog-prev');
    var nextBtn = section.querySelector('.catalog-next');

    // Decode every catalog image up front so swiping never waits.
    section.querySelectorAll('.catalog-media img').forEach(function (im) {
      if (im.decode) im.decode().catch(function () {});
    });

    function activeIndex() {
      var mid = track.scrollLeft + track.clientWidth / 2;
      var best = 0, bestDist = Infinity;
      cards.forEach(function (card, i) {
        var center = card.offsetLeft + card.offsetWidth / 2;
        var dist = Math.abs(center - mid);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    function goTo(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      var card = cards[i];
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }

    var raf = 0;
    function onTrackScroll() {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var max = track.scrollWidth - track.clientWidth;
        var progress = max > 0 ? track.scrollLeft / max : 0;
        bar.style.transform = 'scaleX(' + Math.max(0.04, progress).toFixed(4) + ')';
        var active = activeIndex();
        dots.forEach(function (dot, i) { dot.classList.toggle('active', i === active); });
        counter.textContent = items[active].index + ' / ' + total;
        prevBtn.disabled = track.scrollLeft <= 4;
        nextBtn.disabled = track.scrollLeft >= max - 4;
        section.classList.toggle('catalog-scrolled', track.scrollLeft > 24);
      });
    }
    track.addEventListener('scroll', onTrackScroll, { passive: true });
    onTrackScroll();

    prevBtn.addEventListener('click', function () { goTo(activeIndex() - 1); });
    nextBtn.addEventListener('click', function () { goTo(activeIndex() + 1); });
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () { goTo(Number(dot.dataset.i)); });
    });

    // Keyboard: arrows move the catalog when the track is focused.
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(activeIndex() + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(activeIndex() - 1); }
    });

    // Mouse drag to scroll (touch uses native sideways scrolling).
    var dragging = false, dragMoved = false, dragStartX = 0, dragStartScroll = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true; dragMoved = false;
      dragStartX = e.clientX;
      dragStartScroll = track.scrollLeft;
    });
    track.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) {
        dragMoved = true;
        track.classList.add('catalog-dragging');
        track.scrollLeft = dragStartScroll - dx;
      }
    });
    function endDrag() {
      dragging = false;
      track.classList.remove('catalog-dragging');
      // Let the click that follows a real drag die quietly.
      setTimeout(function () { dragMoved = false; }, 60);
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', endDrag);

    cards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (dragMoved) return;
        var expandBtn = e.target.closest ? e.target.closest('[data-expand]') : null;
        if (expandBtn) {
          e.stopPropagation();
          var item = items.filter(function (it) { return it.project === expandBtn.dataset.expand; })[0];
          var src = item ? (item.img.indexOf('/') !== -1 ? item.img : 'story:' + item.img) : '';
          if (typeof window.openProjectLightbox === 'function') window.openProjectLightbox(expandBtn.dataset.expand, src);
          return;
        }
        if (typeof window.openProject === 'function') window.openProject(card.dataset.project);
      });
    });

    // Bring the catalog into view once; after that the page is the
    // user's — no locks, no snap, nothing intercepts scrolling.
    requestAnimationFrame(function () {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  var mountSeq = 0;
  window.mountCategoryCatalog = function (catId) {
    var seq = ++mountSeq;
    var catalog = CATALOGS[catId];
    var area = document.getElementById('responseArea');
    if (!catalog || !area) return;
    loadImages().then(function () {
      // renderProjects replaces responseArea in a rAF; wait for the grid.
      var tries = 0;
      (function wait() {
        if (seq !== mountSeq) return;
        var activePill = document.querySelector('.cat-pill.active');
        if (!activePill || activePill.dataset.cat !== catId) return;
        if (area.querySelector('.project-grid') || tries++ > 40) { build(area, catalog); return; }
        requestAnimationFrame(wait);
      })();
    }).catch(function () { /* catalog is an enhancement; grid still works */ });
  };
  window.mountInteriorCatalog = function () { window.mountCategoryCatalog('architecture'); };
})();
