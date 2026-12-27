/* --- LANGUAGE (DE/EN) --- */
const SITE_I18N = {
  en: {
    role: 'Interior Designer', about: 'About', contact: 'Contact', email: 'Email', phone: 'Phone', call: 'Call',
    closeAbout: 'Close about dialog', projectDetails: 'Project details', imageViewer: 'Image viewer',
    previousImage: 'Previous image', nextImage: 'Next image', closeImageViewer: 'Close image viewer',
    lightboxHint: 'Double-tap or pinch to zoom &middot; swipe for next', quickTour: 'Quick Tour', closeTour: 'Close tour',
    startTour: 'Start quick tour', services: 'Services', whatIDo: 'What I do', closeServices: 'Close services panel',
    logoHome: 'Fatih Gulen, back to start', catVr: 'VR / AR', catAi: 'AI', catInterior: 'Interior Design',
    chatLabel: 'Ask about Fatih and his work', sendQuestion: 'Send question',
    selectedWork: 'Selected work', swipeExplore: 'Swipe to explore <span aria-hidden="true">→</span>',
    previousProjects: 'Previous projects', nextProjects: 'Next projects',
    selectedProjectsScroll: 'Selected projects, scroll sideways', featuredProjects: 'Featured projects',
    aiAnswer: 'AI Answer', answer: 'Answer', suggestedQuestions: 'Suggested questions',
    location: 'Frankfurt am Main, Germany', legal: 'Legal', legalNotice: 'Legal Notice', privacy: 'Privacy',
    heroLine1: 'Ask me anything.', heroLine2: "I'll show you <em>the work.</em>",
    heroSub: 'Interior environments designed to be experienced, not just seen.',
    aboutBio: 'Interior designer with nearly 5 years of experience, from Net Mimarlık and DHK to experience and environment design at Huawei R&amp;D, freelance interior work, and now NSI. I design residential and commercial interiors and use AI tools and VR/AR visualization in my process, to test ideas early and show clients the space.<br><br>Based in <strong>Frankfurt am Main, Germany</strong> &middot; German B2 &middot; English C1 &middot; EU Blue Card',
    experienceEducation: 'Experience & Education',
    timelineNsi: '<strong>Interior Designer</strong> &mdash; NSI GmbH, Aschaffenburg',
    timelineFreelance: '<strong>Interior &amp; Spatial Design Consultant</strong> &mdash; Freelance',
    timelineHuawei: '<strong>Experience &amp; Environment Designer, R&amp;D</strong> &mdash; Huawei',
    timelineDhk: '<strong>Interior Designer</strong> &mdash; DHK',
    timelineNet: '<strong>Interior Designer</strong> &mdash; Net Mimarlık',
    timelineMa: '<strong>M.A. New Media Design</strong> &mdash; University of Europe, Berlin',
    timelineBa: '<strong>B.A. Interior Design</strong> &mdash; Mimar Sinan Fine Arts University, Istanbul',
    service1Title: 'Interior Design',
    service1Text: 'Residential and commercial interiors, from the first concept and layout to the drawings needed to build them.',
    service2Title: 'Space Planning on DWG Plans',
    service2Text: 'Measured furniture layouts drawn on the actual DWG plan, with circulation kept clear and every piece checked for overlaps.',
    service3Title: '3D Visualisation & 360° Tours',
    service3Text: 'Photorealistic renders and 360° Kuula tours, so the space can be seen from every angle before it is built.',
    service4Title: 'Unreal Engine Realtime & VR Walkthroughs',
    service4Text: 'Realtime Unreal Engine scenes and VR walkthroughs, as built for Dollvet, where colours, objects and lighting can be tested live.',
    service5Title: 'AI-Supported Design & ComfyUI',
    service5Text: 'Fast concept variants explored early, plus ComfyUI pipelines for consistent concept and character generation.',
    service6Title: 'AI Workflow Automation, Quantity Takeoff & Cost Estimation',
    service6Text: 'AI workflows that extract order data from technical drawings, as built at NSI, and turn quantities into clear quotes and cost estimates.',
    servicesContact: 'Have a space in mind?',
    closingSub: 'Tell me about the room, the building, or the idea. I will reply with a first direction.',
    initialState: 'Select a category or type a query to explore projects. Press <span class="keystroke">Enter</span> to search.',
    aiChecking: 'Checking AI...', aiOnline: 'AI ready', aiOffline: 'AI currently unavailable',
    aiOnlineTitle: 'The live AI assistant is available.', aiOfflineTitle: 'The live AI assistant is currently unavailable; local answers still work.',
    aiCheckingTitle: 'Checking live AI availability.',
    youAsked: 'You asked:', thinking: 'Thinking...',
    relatedProject: 'Related project', relatedQuestion: 'Would you like to see this related project?', openProject: 'Open project',
    viewProject: 'View project', viewFullscreen: 'View fullscreen', closeProject: 'Close project',
    previousVisual: 'Previous visual', nextVisual: 'Next visual', projectWalkthrough: 'Project Walkthrough',
    viewImageFullscreen: 'View image {n} fullscreen', summarize: 'Summarize it', summarizeTitle: 'Summarize with AI',
    projectSummary: 'Project Summary', expand: 'Expand', collapse: 'Collapse', close: 'Close',
    analyzingProject: 'Analyzing project...', summaryUnavailable: 'Project brief is not available yet.',
    summaryUnavailableNow: 'Project brief is not available right now.',
    projectsGallery: 'Projects Gallery', tools: 'Tools', tour360: '360 Tour', cover: 'Cover',
    noMatchesTitle: 'No matches found', noMatchesText: 'Try a different query or browse by category above.',
    relatedWorks: 'Related Works', light: 'Light', dark: 'Dark',
    switchToLight: 'Switch to light mode', switchToDark: 'Switch to dark mode',
    langToggleLabel: 'Auf Deutsch wechseln'
  },
  de: {
    role: 'Innenarchitekt', about: 'Über mich', contact: 'Kontakt', email: 'E-Mail', phone: 'Telefon', call: 'Anrufen',
    closeAbout: 'Über-mich-Dialog schließen', projectDetails: 'Projektdetails', imageViewer: 'Bildansicht',
    previousImage: 'Vorheriges Bild', nextImage: 'Nächstes Bild', closeImageViewer: 'Bildansicht schließen',
    lightboxHint: 'Doppelt tippen oder zoomen &middot; wischen für das nächste Bild', quickTour: 'Kurztour', closeTour: 'Tour schließen',
    startTour: 'Kurztour starten', services: 'Leistungen', whatIDo: 'Was ich mache', closeServices: 'Leistungspanel schließen',
    logoHome: 'Fatih Gulen, zurück zum Start', catVr: 'VR / AR', catAi: 'KI', catInterior: 'Innenarchitektur',
    chatLabel: 'Fragen Sie nach Fatih und seinen Arbeiten', sendQuestion: 'Frage senden',
    selectedWork: 'Ausgewählte Arbeiten', swipeExplore: 'Wischen zum Entdecken <span aria-hidden="true">→</span>',
    previousProjects: 'Vorherige Projekte', nextProjects: 'Nächste Projekte',
    selectedProjectsScroll: 'Ausgewählte Projekte, seitlich scrollen', featuredProjects: 'Ausgewählte Projekte',
    aiAnswer: 'KI-Antwort', answer: 'Antwort', suggestedQuestions: 'Vorgeschlagene Fragen',
    location: 'Frankfurt am Main, Deutschland', legal: 'Rechtliches', legalNotice: 'Impressum', privacy: 'Datenschutz',
    heroLine1: 'Fragen Sie mich alles.', heroLine2: 'Ich zeige Ihnen <em>die Arbeiten.</em>',
    heroSub: 'Innenräume, die erlebt werden wollen, nicht nur gesehen.',
    aboutBio: 'Innenarchitekt mit fast 5 Jahren Erfahrung, von Net Mimarlık und DHK über Experience- und Environment-Design bei Huawei R&amp;D und freiberufliche Innenarchitektur bis heute bei NSI. Ich gestalte Wohn- und Gewerbeinnenräume und nutze KI-Tools und VR/AR-Visualisierung, um Ideen früh zu testen und Kunden den Raum zu zeigen.<br><br>Ansässig in <strong>Frankfurt am Main, Deutschland</strong> &middot; Deutsch B2 &middot; Englisch C1 &middot; Blaue Karte EU',
    experienceEducation: 'Erfahrung & Ausbildung',
    timelineNsi: '<strong>Innenarchitekt</strong> &mdash; NSI GmbH, Aschaffenburg',
    timelineFreelance: '<strong>Berater für Innenarchitektur &amp; Raumgestaltung</strong> &mdash; freiberuflich',
    timelineHuawei: '<strong>Experience &amp; Environment Designer, R&amp;D</strong> &mdash; Huawei',
    timelineDhk: '<strong>Innenarchitekt</strong> &mdash; DHK',
    timelineNet: '<strong>Innenarchitekt</strong> &mdash; Net Mimarlık',
    timelineMa: '<strong>M.A. New Media Design</strong> &mdash; University of Europe, Berlin',
    timelineBa: '<strong>B.A. Innenarchitektur</strong> &mdash; Mimar Sinan Fine Arts University, Istanbul',
    service1Title: 'Innenarchitektur',
    service1Text: 'Wohn- und Gewerbeinnenräume, vom ersten Konzept und Grundriss bis zu den Plänen für die Umsetzung.',
    service2Title: 'Raumplanung auf DWG-Plänen',
    service2Text: 'Maßgenaue Möblierung direkt auf dem DWG-Plan, mit freien Laufwegen und geprüften Abständen ohne Überschneidungen.',
    service3Title: '3D-Visualisierung & 360°-Touren',
    service3Text: 'Fotorealistische Renderings und 360°-Kuula-Touren, damit der Raum aus jedem Winkel sichtbar wird, bevor er gebaut ist.',
    service4Title: 'Unreal Engine Realtime & VR-Begehungen',
    service4Text: 'Realtime-Szenen in der Unreal Engine und VR-Begehungen wie bei Dollvet, wo Farben, Objekte und Licht live getestet werden können.',
    service5Title: 'KI-gestütztes Design & ComfyUI',
    service5Text: 'Schnelle Konzeptvarianten in der Frühphase und ComfyUI-Pipelines für konsistente Konzept- und Charaktergenerierung.',
    service6Title: 'KI-Workflow-Automatisierung, Mengenermittlung & Kostenschätzung',
    service6Text: 'KI-Workflows, die Bestelldaten aus technischen Zeichnungen auslesen, wie bei NSI aufgebaut, und Mengen in klare Angebote und Kostenschätzungen überführen.',
    servicesContact: 'Haben Sie einen Raum im Kopf?',
    closingSub: 'Erzählen Sie mir vom Raum, vom Gebäude oder von der Idee. Ich antworte mit einer ersten Richtung.',
    initialState: 'Wählen Sie eine Kategorie oder geben Sie eine Frage ein. Drücken Sie <span class="keystroke">Enter</span> zum Suchen.',
    aiChecking: 'KI wird geprüft...', aiOnline: 'KI bereit', aiOffline: 'KI derzeit nicht verfügbar',
    aiOnlineTitle: 'Der Live-KI-Assistent ist verfügbar.', aiOfflineTitle: 'Der Live-KI-Assistent ist derzeit nicht verfügbar; lokale Antworten funktionieren weiterhin.',
    aiCheckingTitle: 'Verfügbarkeit der Live-KI wird geprüft.',
    youAsked: 'Sie fragten:', thinking: 'Denkt nach...',
    relatedProject: 'Verwandtes Projekt', relatedQuestion: 'Möchten Sie dieses verwandte Projekt sehen?', openProject: 'Projekt öffnen',
    viewProject: 'Projekt ansehen', viewFullscreen: 'Vollbild ansehen', closeProject: 'Projekt schließen',
    previousVisual: 'Vorherige Ansicht', nextVisual: 'Nächste Ansicht', projectWalkthrough: 'Projektbegehung',
    viewImageFullscreen: 'Bild {n} im Vollbild ansehen', summarize: 'Zusammenfassen', summarizeTitle: 'Mit KI zusammenfassen',
    projectSummary: 'Projektzusammenfassung', expand: 'Erweitern', collapse: 'Einklappen', close: 'Schließen',
    analyzingProject: 'Projekt wird analysiert...', summaryUnavailable: 'Die Projektbeschreibung ist noch nicht verfügbar.',
    summaryUnavailableNow: 'Die Projektbeschreibung ist derzeit nicht verfügbar.',
    projectsGallery: 'Projektgalerie', tools: 'Tools', tour360: '360°-Tour', cover: 'Titelbild',
    noMatchesTitle: 'Keine Treffer gefunden', noMatchesText: 'Versuchen Sie eine andere Frage oder stöbern Sie oben in den Kategorien.',
    relatedWorks: 'Verwandte Arbeiten', light: 'Hell', dark: 'Dunkel',
    switchToLight: 'Zum hellen Modus wechseln', switchToDark: 'Zum dunklen Modus wechseln',
    langToggleLabel: 'Switch to English'
  }
};

const PROJECT_I18N_DE = {
  p01: { title: 'AERONIX - EV-Dashboard-UI', kind: 'EV-Dashboard', description: 'Konzept für ein Elektroauto-Dashboard, 2026 mit Figma, Vizcom AI, ComfyUI und Procreate entworfen. Die Serie zeigt Fahrmodi, Ladebildschirme und das Display im Innenraum.' },
  p06: { title: 'Ogut Tarabya - Villendesign', kind: 'Villendesign', description: 'Steinvilla in Tarabya, Istanbul, 2026 mit 3ds Max, V-Ray und Photoshop entworfen und visualisiert. Die Präsentation zeigt die Travertinfassaden, Bogenbalkone, Poolterrasse und den Garten mit Blick auf den Bosporus.' },
  p07: { title: 'BSH - Büro-Innenarchitektur', kind: 'Büroinnenraum', description: 'Büroinnenraum für BSH, 2025 in Blender entworfen und visualisiert. Die Serie umfasst den Sitzbereich, das Chefbüro, die offene Arbeitsfläche und die Bäder, mit Tageslicht, Pflanzen und Terrakotta-Akzenten in jedem Raum.' },
  p08: { title: 'AI Character - ComfyUI-Pipeline', kind: 'ComfyUI-Pipeline', description: 'Pipeline zur Charaktergenerierung, 2026 in ComfyUI aufgebaut, mit Flux, LoRA-Training, Wan AI und RunPod. Der Workflow hält einen Charakter über generierte Bilder und kurze Animationen hinweg konsistent.' },
  p12: { title: 'Huawei VR - VR-Spielprojekte', kind: 'VR-Spielprojekte', description: 'VR-Spielprototypen, 2023 bei Huawei R&D mit Unity, C# und Blender gebaut. Ich arbeitete entlang der gesamten Pipeline, von Konzept und 3D-Umgebungen bis zur Engine-Integration, einschließlich Modellierung, Licht und Rendering.' },
  p13: { title: 'Dollvet - Villa-Büro-Design', kind: 'Villa-Büro', description: 'Villa-Büro für Dollvet in Levent, Istanbul, 2022 in 3ds Max entworfen und in der Unreal Engine als VR-Begehung nachgebaut. Der Kunde konnte das Gebäude vor dem Bau begehen und Änderungen an Farben, Objekten und Licht in Echtzeit testen.' },
  p14: { title: 'Istanbloom - Innenarchitektur', kind: 'Wohninnenraum', description: 'Wohninnenraum für Istanbloom, 2021 mit 3ds Max, V-Ray und Photoshop entworfen und visualisiert. Die Präsentation umfasst Schlafzimmer, Wohnräume und Bäder.' },
  p15: { title: 'Adaptive Environment - Thesis Project', kind: 'Thesis Project', description: 'Master-Forschungsprojekt von 2024, gebaut in Unity mit der OpenAI API und Hunyuan3D. Spieler beschreiben Änderungen in Text-Prompts, und das Spiel generiert und verändert Teile seiner Welt daraus.' },
  p17: { title: 'Gaze Garden - AR-TikTok-Projekt', kind: 'AR-Effekt', description: 'Augmented-Reality-Effekt, 2024 in TikTok Effect House mit Image Tracking gebaut. Der Effekt ist auf TikTok live und öffnet sich über den QR-Code in der Galerie.' },
  p20: { title: 'Gym - Fitnesscenter-Design', kind: 'Fitnesscenter', description: 'Innenraum eines Fitnesscenters, 2022 mit 3ds Max, V-Ray und Photoshop entworfen und visualisiert. Die Arbeit umfasst Geräteanordnung, Wegeführung durch die Trainingsfläche und die Präsentationsrenderings.' }
};

const PROMPT_I18N_DE = {
  'Show interior design projects': 'Innenarchitektur-Projekte zeigen',
  'What AI tools does he use?': 'Welche KI-Tools nutzt er?',
  'VR/AR experience?': 'VR/AR-Erfahrung?',
  'Who is Fatih?': 'Wer ist Fatih?',
  'Contact details': 'Kontaktdaten',
  'Show AI-assisted character creation projects': 'KI-gestützte Charakterprojekte zeigen',
  'Show the Adaptive Environment thesis project': 'Das Adaptive-Environment-Thesis-Project zeigen',
  'How does he use AI in interior design?': 'Wie nutzt er KI in der Innenarchitektur?',
  'Show ComfyUI workflows': 'ComfyUI-Workflows zeigen',
  'What was done at Huawei R&D?': 'Was wurde bei Huawei R&D gemacht?',
  'Show the Dollvet Unreal Engine walkthrough': 'Die Dollvet-Begehung in der Unreal Engine zeigen',
  'Show the Gaze Garden AR project': 'Das Gaze-Garden-AR-Projekt zeigen',
  'Which tools did he use for VR?': 'Welche Tools nutzte er für VR?',
  'Show villa interior design projects': 'Villa-Innenarchitektur zeigen',
  'Show office interior design': 'Büro-Innenarchitektur zeigen',
  'Tell me about his interior design background': 'Erzähl mir von seinem Hintergrund in der Innenarchitektur',
  'Which tools does he use for interior design?': 'Welche Tools nutzt er für Innenarchitektur?',
  'Show commercial interiors like the gym project': 'Gewerbeinnenräume wie das Gym-Projekt zeigen',
  'Where did he study?': 'Wo hat er studiert?',
  'Show AI projects': 'KI-Projekte zeigen',
  'Show VR/AR projects': 'VR/AR-Projekte zeigen',
  'How many years of experience?': 'Wie viele Jahre Erfahrung?',
  'What tools does he use?': 'Welche Tools nutzt er?',
  'Show VR projects': 'VR-Projekte zeigen',
  'Where is he based?': 'Wo ist er ansässig?',
  'Show these projects': 'Diese Projekte zeigen',
  'Show related categories': 'Verwandte Kategorien zeigen'
};

function getSiteLanguage() {
  return document.documentElement.dataset.lang === 'de' ? 'de' : 'en';
}
function isGerman() { return getSiteLanguage() === 'de'; }
function t(key) {
  const lang = getSiteLanguage();
  return (SITE_I18N[lang] && SITE_I18N[lang][key]) || SITE_I18N.en[key] || key;
}
function localizedProjectTitle(project) {
  if (isGerman() && project && PROJECT_I18N_DE[project.id]) return PROJECT_I18N_DE[project.id].title;
  return project ? project.title : '';
}
function localizedProjectDescription(project) {
  if (isGerman() && project && PROJECT_I18N_DE[project.id]) return PROJECT_I18N_DE[project.id].description;
  return project ? project.description : '';
}
function localizedPrompt(prompt) {
  return isGerman() ? (PROMPT_I18N_DE[prompt] || prompt) : prompt;
}
function canonicalPrompt(prompt) {
  const raw = String(prompt || '').trim();
  const entry = Object.entries(PROMPT_I18N_DE).find(([, de]) => de === raw);
  return entry ? entry[0] : raw;
}
window.getSiteLanguage = getSiteLanguage;
window.siteT = t;


/* Theme follows the system preference; a manual toggle is stored and wins. */
let themeManualOverride = null;
try {
  const storedTheme = window.localStorage.getItem('fatih-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') themeManualOverride = storedTheme;
} catch (e) {}
const systemThemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

function getActiveTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}
function getSystemTheme() {
  return systemThemeQuery && systemThemeQuery.matches ? 'light' : 'dark';
}
function setThemeMeta(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  meta.setAttribute('content', theme === 'light' ? '#f6f1e8' : '#1c1713');
}
function syncThemeToggle(theme) {
  const toggle = document.getElementById('themeToggle');
  const label = document.getElementById('themeToggleLabel');
  if (!toggle || !label) return;
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  toggle.dataset.theme = theme;
  const actionLabel = nextTheme === 'light' ? t('switchToLight') : t('switchToDark');
  toggle.setAttribute('aria-label', actionLabel);
  toggle.setAttribute('title', actionLabel);
  label.textContent = theme === 'light' ? t('light') : t('dark');
}
function applyTheme(theme) {
  const nextTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  syncThemeToggle(nextTheme);
  setThemeMeta(nextTheme);
  document.dispatchEvent(new CustomEvent('site-theme-change', { detail: { theme: nextTheme } }));
}
function toggleTheme() {
  themeManualOverride = getActiveTheme() === 'light' ? 'dark' : 'light';
  try { window.localStorage.setItem('fatih-theme', themeManualOverride); } catch (e) {}
  applyTheme(themeManualOverride);
}
applyTheme(themeManualOverride || getSystemTheme());
if (systemThemeQuery) {
  const onSystemThemeChange = () => {
    if (!themeManualOverride) applyTheme(getSystemTheme());
  };
  if (typeof systemThemeQuery.addEventListener === 'function') {
    systemThemeQuery.addEventListener('change', onSystemThemeChange);
  } else if (typeof systemThemeQuery.addListener === 'function') {
    systemThemeQuery.addListener(onSystemThemeChange);
  }
}

/* --- LANGUAGE SWITCH --- */
function applyLanguage(lang, options = {}) {
  const nextLang = lang === 'de' ? 'de' : 'en';
  document.documentElement.lang = nextLang;
  document.documentElement.dataset.lang = nextLang;
  window.currentLang = nextLang;
  if (!options.skipStore) {
    try { window.localStorage.setItem('fatih-lang', nextLang); } catch (e) {}
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.textContent = nextLang === 'de' ? 'EN' : 'DE';
    langToggle.setAttribute('aria-label', t('langToggleLabel'));
    langToggle.setAttribute('title', t('langToggleLabel'));
  }
  const privacyLink = document.getElementById('privacyLink');
  if (privacyLink) privacyLink.setAttribute('href', nextLang === 'de' ? '/datenschutz.html' : '/privacy.html');
  const legalNoticeLink = document.getElementById('legalNoticeLink');
  if (legalNoticeLink) legalNoticeLink.setAttribute('href', nextLang === 'de' ? '/impressum.html' : '/legal-notice.html');
  syncThemeToggle(getActiveTheme());
  if (typeof catLabels !== 'undefined') {
    catLabels.architecture = t('catInterior');
    catLabels.ai = t('catAi');
    catLabels['vr-ar'] = t('catVr');
  }
  if (typeof UI_TEXT !== 'undefined') {
    UI_TEXT.projectsGallery = t('projectsGallery');
    UI_TEXT.toolsLabel = t('tools');
    UI_TEXT.tourLabel = t('tour360');
    UI_TEXT.expandLabel = t('expand');
    UI_TEXT.coverLabel = t('cover');
  }
  if (typeof syncAiStatusText === 'function') syncAiStatusText();
  if (options.skipRerender) return;
  if (typeof renderSuggestedPrompts === 'function') {
    renderSuggestedPrompts(typeof getActiveCategoryId === 'function' ? getActiveCategoryId() : '');
  }
  if (typeof applyRandomSearchPlaceholder === 'function') {
    const input = document.getElementById('chatInput');
    if (input && !input.value.trim()) applyRandomSearchPlaceholder({ force: true });
  }
  if (typeof renderFeaturedProjects === 'function') renderFeaturedProjects(true);
  const activeCat = typeof getActiveCategoryId === 'function' ? getActiveCategoryId() : '';
  if (activeCat && typeof applyCategoryFilter === 'function') {
    window.__suppressCatalogScrollOnce = true;
    applyCategoryFilter(activeCat, { keepInput: true, skipUrl: true });
  } else if (typeof currentFilteredProjects !== 'undefined' && currentFilteredProjects.length &&
             document.querySelector('#responseArea .project-grid') &&
             typeof renderProjects === 'function') {
    renderProjects(currentFilteredProjects, null);
  }
  if (typeof currentProject !== 'undefined' && currentProject &&
      document.getElementById('projectModal')?.classList.contains('open') &&
      typeof renderProjectModal === 'function') {
    renderProjectModal(currentProject);
  }
  if (typeof applySeoMeta === 'function' && typeof buildHomeSeoMeta === 'function' &&
      typeof buildCategorySeoMeta === 'function') {
    applySeoMeta(activeCat ? buildCategorySeoMeta(activeCat) : buildHomeSeoMeta());
  }
}
function toggleLanguage() {
  applyLanguage(isGerman() ? 'en' : 'de');
}


// --- HERO MOTION (vector scenes replacing alpha-channel category videos) ---
const heroMotionCategories = ['ai', 'vr-ar', 'architecture'];

function setHeroMotion(categoryId) {
  const normalized = typeof categoryId === 'string' ? normalizeCategoryId(categoryId) : '';
  const scene = heroMotionCategories.includes(normalized) ? normalized : 'default';
  document.querySelectorAll('.hero-motion').forEach((stage) => {
    stage.setAttribute('data-motion', scene);
  });
  // hero-motion.js also watches data-motion; this call is a direct nudge when it's loaded
  if (window.HeroMotion && typeof window.HeroMotion.setScene === 'function') {
    window.HeroMotion.setScene(scene);
  }
  return scene;
}


// --- ABOUT MODAL ---
let aboutReturnFocus = null;
function openAbout() {
  aboutReturnFocus = document.activeElement;
  document.getElementById('aboutModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('aboutClose')?.focus({ preventScroll: true });
}
function closeAbout() {
  const modal = document.getElementById('aboutModal');
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (aboutReturnFocus && typeof aboutReturnFocus.focus === 'function') {
    aboutReturnFocus.focus({ preventScroll: true });
  }
  aboutReturnFocus = null;
}

// --- SERVICES PANEL ---
let servicesReturnFocus = null;
function isServicesOpen() {
  return document.getElementById('servicesPanel')?.classList.contains('open');
}
function openServices() {
  const panel = document.getElementById('servicesPanel');
  const backdrop = document.getElementById('servicesBackdrop');
  const tab = document.getElementById('servicesTab');
  if (!panel || panel.classList.contains('open')) return;
  servicesReturnFocus = document.activeElement;
  panel.classList.add('open');
  backdrop?.classList.add('open');
  document.body.classList.add('services-open');
  panel.setAttribute('aria-hidden', 'false');
  tab?.setAttribute('aria-expanded', 'true');
  document.getElementById('servicesClose')?.focus({ preventScroll: true });
}
function closeServices() {
  const panel = document.getElementById('servicesPanel');
  const backdrop = document.getElementById('servicesBackdrop');
  const tab = document.getElementById('servicesTab');
  if (!panel || !panel.classList.contains('open')) return;
  panel.classList.remove('open');
  backdrop?.classList.remove('open');
  document.body.classList.remove('services-open');
  panel.setAttribute('aria-hidden', 'true');
  tab?.setAttribute('aria-expanded', 'false');
  if (servicesReturnFocus && typeof servicesReturnFocus.focus === 'function') {
    servicesReturnFocus.focus({ preventScroll: true });
  }
  servicesReturnFocus = null;
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const lb = document.getElementById('imageLightbox');
    if (lb && lb.classList.contains('open')) { closeImageLightbox(); return; }
    if (isServicesOpen()) { closeServices(); return; }
    closeAbout();
    closeProject();
    return;
  }
  const lightbox = document.getElementById('imageLightbox');
  if (lightbox && lightbox.classList.contains('open')) {
    if (e.key === 'ArrowRight') { e.preventDefault(); navImageLightbox(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); navImageLightbox(-1); }
  }
});

// --- PROJECT DETAIL MODAL ---
let currentProjectIndex = -1;
let currentFilteredProjects = [];
let currentProject = null;
let currentProjectGallery = [];
let currentProjectCaptions = {};
let currentProjectImageIndex = 0;
let coverProjectImageIndex = 0;
let storyPreviewActive = false;
let projectStoryTrackScrollFrame = 0;
let projectStoryTrackIgnoreScroll = false;
let projectStoryTrackReleaseTimer = 0;
let projectEmbedObserver = null;
let projectReturnFocus = null;
const preferredImageCache = new Map();
const preferredImagePending = new Map();
let imageLightboxSources = [];
let imageLightboxIndex = 0;
let imageLightboxRequestId = 0;
const prefetchedImageAssets = new Set();

function onProjectModalScroll() {
  const modal = document.getElementById('projectModalContent');
  if (!modal) return;
  setProjectExpanded(modal.scrollTop > 56);
}

function toggleProjectExpanded() {
  const overlay = document.getElementById('projectModal');
  if (!overlay) return;
  overlay.classList.toggle('expanded');
}

function openImageLightbox(src, galleryOverride) {
  if (!src) return;
  const lightbox = document.getElementById('imageLightbox');
  const img = document.getElementById('imageLightboxImg');
  const video = document.getElementById('imageLightboxVideo');
  if (!lightbox || !img || !video) return;
  const mediaSrc = normalizeImagePath(src);
  imageLightboxSources = (Array.isArray(galleryOverride) && galleryOverride.length)
    ? [...galleryOverride]
    : ((Array.isArray(currentProjectGallery) && currentProjectGallery.length)
      ? [...currentProjectGallery]
      : [mediaSrc]);
  const hitIndex = findLightboxIndexBySrc(mediaSrc, imageLightboxSources);
  imageLightboxIndex = hitIndex >= 0 ? hitIndex : 0;
  if (hitIndex < 0 && mediaSrc) {
    imageLightboxSources = [mediaSrc, ...imageLightboxSources.filter(s => normalizeImagePath(s) !== mediaSrc)];
    imageLightboxIndex = 0;
  }
  resetLightboxZoom();
  lightbox.classList.remove('lb-interacted');
  renderLightboxCurrentMedia();
  updateLightboxNavControls();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeImageLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const img = document.getElementById('imageLightboxImg');
  const video = document.getElementById('imageLightboxVideo');
  if (img) img.src = '';
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.style.display = 'none';
  }
  imageLightboxSources = [];
  imageLightboxIndex = 0;
  imageLightboxRequestId += 1;
  resetLightboxZoom();
  if (lightbox) lightbox.classList.remove('open');
  if (document.getElementById('projectModal').classList.contains('open')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function baseMediaName(src) {
  return normalizeImagePath(src).split('?')[0].replace(/\.[^/.]+$/, '').toLowerCase();
}

function findLightboxIndexBySrc(src, list) {
  if (!src || !Array.isArray(list) || !list.length) return -1;
  const cleanSrc = normalizeImagePath(src);
  const exact = list.findIndex(item => normalizeImagePath(item) === cleanSrc);
  if (exact >= 0) return exact;
  const base = baseMediaName(cleanSrc);
  return list.findIndex(item => baseMediaName(item) === base);
}

function buildLightboxOriginalCandidates(src) {
  if (isStoryImage(src)) return [storyImageData(src) || STORY_PLACEHOLDER];
  const clean = normalizeImagePath(src);
  if (!clean || isVideoMedia(clean)) return [clean];
  const m = clean.match(/^(.*)\.([a-zA-Z0-9]+)(\?.*)?$/);
  if (!m) return [clean];
  const base = m[1];
  const query = m[3] || '';
  return [
    clean,
    `${base}.png${query}`,
    `${base}.jpg${query}`,
    `${base}.jpeg${query}`,
    `${base}.webp${query}`
  ].filter((value, idx, arr) => value && arr.indexOf(value) === idx);
}

async function resolveOriginalLightboxImage(src) {
  const clean = normalizeImagePath(src);
  const candidates = buildLightboxOriginalCandidates(clean);
  for (const candidate of candidates) {
    if (await probeImageExists(candidate)) return candidate;
  }
  return clean;
}

function renderLightboxCurrentMedia() {
  const lightbox = document.getElementById('imageLightbox');
  const img = document.getElementById('imageLightboxImg');
  const video = document.getElementById('imageLightboxVideo');
  if (!lightbox || !img || !video || !imageLightboxSources.length) return;
  const rawActiveSrc = imageLightboxSources[imageLightboxIndex] || '';
  const activeSrc = isStoryImage(rawActiveSrc) ? rawActiveSrc : normalizeImagePath(rawActiveSrc);
  if (!activeSrc) return;
  if (isVideoMedia(activeSrc)) {
    img.style.display = 'none';
    img.src = '';
    video.style.display = 'block';
    video.src = activeSrc;
    video.currentTime = 0;
    video.play().catch(() => {});
    return;
  }
  video.pause();
  video.style.display = 'none';
  video.removeAttribute('src');
  img.style.display = 'block';
  if (isStoryImage(activeSrc)) {
    img.dataset.storyKey = storyImageKey(activeSrc);
    img.src = storyImageData(activeSrc) || STORY_PLACEHOLDER;
    ensureStoryImages();
    return;
  }
  img.src = activeSrc;
  const reqId = ++imageLightboxRequestId;
  resolveOriginalLightboxImage(activeSrc).then((bestSrc) => {
    if (reqId !== imageLightboxRequestId) return;
    if (!bestSrc || isVideoMedia(bestSrc)) return;
    img.src = bestSrc;
  });
}

function updateLightboxNavControls() {
  const prev = document.getElementById('imageLightboxPrev');
  const next = document.getElementById('imageLightboxNext');
  const show = imageLightboxSources.length > 1;
  if (prev) prev.style.display = show ? 'inline-flex' : 'none';
  if (next) next.style.display = show ? 'inline-flex' : 'none';
  const counter = document.getElementById('imageLightboxCounter');
  if (counter) counter.textContent = imageLightboxSources.length
    ? (imageLightboxIndex + 1) + ' / ' + imageLightboxSources.length : '';
}

function navImageLightbox(dir) {
  if (!imageLightboxSources.length) return;
  if (imageLightboxSources.length === 1) return;
  imageLightboxIndex = (imageLightboxIndex + dir + imageLightboxSources.length) % imageLightboxSources.length;
  resetLightboxZoom();
  renderLightboxCurrentMedia();
  updateLightboxNavControls();
}

/* --- Lightbox zoom: pinch, double-tap/click, drag pan, swipe nav --- */
let lbScale = 1, lbX = 0, lbY = 0;
function applyLightboxTransform() {
  const img = document.getElementById('imageLightboxImg');
  if (!img) return;
  img.style.transform = 'translate(' + lbX + 'px,' + lbY + 'px) scale(' + lbScale + ')';
  img.classList.toggle('lb-zoomed', lbScale > 1.01);
}
function resetLightboxZoom() {
  lbScale = 1; lbX = 0; lbY = 0;
  applyLightboxTransform();
}
function clampLightboxPan() {
  const img = document.getElementById('imageLightboxImg');
  if (!img || lbScale <= 1) { lbX = 0; lbY = 0; return; }
  const maxX = (img.clientWidth * lbScale - window.innerWidth) / 2 + 60;
  const maxY = (img.clientHeight * lbScale - window.innerHeight) / 2 + 60;
  lbX = Math.max(-Math.max(maxX, 0), Math.min(Math.max(maxX, 0), lbX));
  lbY = Math.max(-Math.max(maxY, 0), Math.min(Math.max(maxY, 0), lbY));
}
function setupImageLightboxSwipe() {
  const lightbox = document.getElementById('imageLightbox');
  const img = document.getElementById('imageLightboxImg');
  if (!lightbox || !img) return;
  const pointers = new Map();
  let pinchStartDist = 0, pinchStartScale = 1;
  let dragStart = null, swipeStart = null, lastTap = 0, moved = false;

  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  lightbox.addEventListener('pointerdown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.target.closest('button')) return;
    lightbox.classList.add('lb-interacted');
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = false;
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      pinchStartDist = dist(pts[0], pts[1]) || 1;
      pinchStartScale = lbScale;
      dragStart = null; swipeStart = null;
    } else if (pointers.size === 1) {
      dragStart = { x: e.clientX, y: e.clientY, lbX, lbY };
      swipeStart = { x: e.clientX, y: e.clientY, t: Date.now() };
    }
  });
  lightbox.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      lbScale = Math.max(1, Math.min(4, pinchStartScale * dist(pts[0], pts[1]) / pinchStartDist));
      if (lbScale <= 1.01) { lbScale = 1; lbX = 0; lbY = 0; }
      clampLightboxPan();
      applyLightboxTransform();
      moved = true;
    } else if (dragStart && lbScale > 1.01) {
      const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      lbX = dragStart.lbX + dx; lbY = dragStart.lbY + dy;
      clampLightboxPan();
      applyLightboxTransform();
    } else if (swipeStart && Math.abs(e.clientX - swipeStart.x) > 6) {
      moved = true;
    }
  });
  function endPointer(e) {
    const wasPinch = pointers.size >= 2;
    pointers.delete(e.pointerId);
    if (pointers.size > 0) { dragStart = null; swipeStart = null; return; }
    if (wasPinch) { dragStart = null; swipeStart = null; return; }
    const now = Date.now();
    if (!moved && swipeStart) {
      // tap: double-tap toggles zoom
      if (now - lastTap < 320) {
        lastTap = 0;
        if (lbScale > 1.01) resetLightboxZoom();
        else {
          lbScale = 2.5;
          lbX = (window.innerWidth / 2 - e.clientX) * 1.2;
          lbY = (window.innerHeight / 2 - e.clientY) * 1.2;
          clampLightboxPan();
          applyLightboxTransform();
        }
      } else lastTap = now;
    } else if (swipeStart && lbScale <= 1.01) {
      const dx = e.clientX - swipeStart.x, dy = e.clientY - swipeStart.y;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        navImageLightbox(dx < 0 ? 1 : -1);
      }
    }
    dragStart = null; swipeStart = null;
  }
  lightbox.addEventListener('pointerup', endPointer);
  lightbox.addEventListener('pointercancel', endPointer);
  lightbox.addEventListener('wheel', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.ctrlKey) {
      e.preventDefault();
      lbScale = Math.max(1, Math.min(4, lbScale * (e.deltaY < 0 ? 1.12 : 0.89)));
      if (lbScale <= 1.01) { lbScale = 1; lbX = 0; lbY = 0; }
      clampLightboxPan();
      applyLightboxTransform();
    }
  }, { passive: false });
  img.addEventListener('dblclick', (e) => { e.preventDefault(); });
}

/* Open the fullscreen lightbox for a project straight from a card. */
function openProjectLightbox(projectId, src) {
  const p = (typeof getProjectById === 'function') ? getProjectById(projectId) : null;
  const gallery = p ? getProjectGallery(p) : null;
  openImageLightbox(src || (p && p.image) || '', gallery);
}

function setProjectExpanded(expanded) {
  const overlay = document.getElementById('projectModal');
  if (!overlay) return;
  overlay.classList.toggle('expanded', !!expanded);
}

function normalizeImagePath(path) {
  const normalized = String(path || '').trim().replace(/\\/g, '/');
  if (!normalized) return '';
  if (
    normalized.startsWith('/') ||
    normalized.startsWith('#') ||
    /^[a-z]+:/i.test(normalized) ||
    normalized.startsWith('//')
  ) {
    return normalized;
  }
  return `/${normalized.replace(/^\.?\//, '')}`;
}

/* Story images live once in js/interior-story-images.js (base64 webp).
   Galleries/covers reference them as "story:<key>" and hydrate lazily. */
const STORY_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
let storyImagesLoading = null;
function isStoryImage(src) { return String(src || '').startsWith('story:'); }
function storyImageKey(src) { return isStoryImage(src) ? String(src).slice(6) : ''; }
function storyImageData(src) {
  const map = window.INTERIOR_STORY_IMAGES || {};
  return map[storyImageKey(src)] || '';
}
function storyKeyAttr(src) {
  const key = storyImageKey(src);
  return key ? ' data-story-key="' + key + '"' : '';
}
function hydrateStoryImages() {
  document.querySelectorAll('img[data-story-key]').forEach((img) => {
    const data = (window.INTERIOR_STORY_IMAGES || {})[img.dataset.storyKey];
    if (data && img.src !== data) img.src = data;
  });
}
function ensureStoryImages() {
  if (window.INTERIOR_STORY_IMAGES) { hydrateStoryImages(); return Promise.resolve(); }
  if (storyImagesLoading) return storyImagesLoading;
  storyImagesLoading = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'js/interior-story-images.js?v=20261226am';
    s.onload = () => { hydrateStoryImages(); resolve(); };
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
  return storyImagesLoading;
}

function isVideoMedia(src) {
  return /\.mp4(\?.*)?$/i.test(normalizeImagePath(src));
}

function buildPreferredCandidates(src) {
  if (isStoryImage(src)) return [storyImageData(src) || STORY_PLACEHOLDER];
  const clean = normalizeImagePath(src);
  const m = clean.match(/^(.*)\.([a-zA-Z0-9]+)(\?.*)?$/);
  if (!m) return [clean];
  const base = m[1];
  const ext = m[2].toLowerCase();
  const query = m[3] || '';
  if (ext === 'webp' || ext === 'gif' || ext === 'mp4' || ext === 'webm' || ext === 'mov') return [clean];
  return [
    `${base}.webp${query}`,
    clean
  ].filter((value, idx, arr) => value && arr.indexOf(value) === idx);
}

function getImmediatePreferredImage(src) {
  if (isStoryImage(src)) {
    if (!storyImageData(src)) ensureStoryImages();
    return storyImageData(src) || STORY_PLACEHOLDER;
  }
  const candidates = buildPreferredCandidates(src);
  return candidates.length ? candidates[0] : normalizeImagePath(src);
}

function probeImageExists(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function resolvePreferredImage(src) {
  if (isStoryImage(src)) return ensureStoryImages().then(() => storyImageData(src) || STORY_PLACEHOLDER);
  const clean = normalizeImagePath(src);
  if (!clean) return Promise.resolve(clean);
  if (preferredImageCache.has(clean)) return Promise.resolve(preferredImageCache.get(clean));
  if (preferredImagePending.has(clean)) return preferredImagePending.get(clean);
  const pending = (async () => {
    const candidates = buildPreferredCandidates(clean);
    for (const candidate of candidates) {
      const ok = await probeImageExists(candidate);
      if (ok) {
        preferredImageCache.set(clean, candidate);
        preferredImagePending.delete(clean);
        return candidate;
      }
    }
    preferredImageCache.set(clean, clean);
    preferredImagePending.delete(clean);
    return clean;
  })();
  preferredImagePending.set(clean, pending);
  return pending;
}

function setImageWithPreferredQuality(imgEl, source) {
  if (!imgEl) return;
  const rawSrc = source || imgEl.getAttribute('data-base-src') || imgEl.getAttribute('src') || '';
  const baseSrc = isStoryImage(rawSrc) ? rawSrc : normalizeImagePath(rawSrc);
  if (!baseSrc) return;
  imgEl.dataset.baseSrc = baseSrc;
  if (isStoryImage(baseSrc)) imgEl.dataset.storyKey = storyImageKey(baseSrc);
  imgEl.src = getImmediatePreferredImage(baseSrc);
  resolvePreferredImage(baseSrc).then((bestSrc) => {
    if (imgEl.dataset.baseSrc !== baseSrc) return;
    if (bestSrc && bestSrc !== imgEl.src) imgEl.src = bestSrc;
  });
}

function normalizeGalleryEntry(entry) {
  if (!entry) return null;
  if (typeof entry === 'string') {
    const src = normalizeImagePath(entry);
    return src ? { src, caption: '' } : null;
  }
  if (typeof entry === 'object') {
    const src = normalizeImagePath(entry.src || entry.image || '');
    if (!src) return null;
    return { src, caption: String(entry.caption || '').trim() };
  }
  return null;
}

const galleryConfig = {
  p01: [
    'images/UI/AERONIX/Drive.webp',
    'images/UI/AERONIX/Charge.webp',
    'images/UI/AERONIX/1230.mp4',
    'images/UI/AERONIX/1.webp',
    'images/UI/AERONIX/2.webp',
    'images/UI/AERONIX/fe022a73-4746-4b02-a481-e89392b3561b_rw_1920.png',
    'images/UI/AERONIX/ezgif-545218b14e7a7379.gif',
    'images/UI/AERONIX/Image 1.webp',
    'images/UI/AERONIX/Slide 16_9 - 1.webp',
    'images/UI/AERONIX/Slide 16_9 - 2.webp',
    'images/UI/AERONIX/Slide 16_9 - 3.webp',
    'images/UI/AERONIX/Slide 16_9 - 5.webp',
    'images/UI/AERONIX/Slide 16_9 - 4.webp',
    'images/UI/AERONIX/Slide 16_9 - 8.webp',
    'images/UI/AERONIX/Slide 16_9 - 9.webp',
    'images/UI/AERONIX/ian-tan-db10-comp-v003-100.webp',
    'images/UI/AERONIX/ian-tan-fronttop-v001.webp',
    'images/UI/AERONIX/ian-tan-reartop-v001.webp',
  ],
  p02: [
    'images/UI/GroceryMate/app (1).webp',
    'images/UI/GroceryMate/app (2).webp',
    'images/UI/GroceryMate/app (3).webp',
    'images/UI/GroceryMate/app (4).webp',
    'images/UI/GroceryMate/app (5).webp',
    'images/UI/GroceryMate/app (6).webp',
    'images/UI/GroceryMate/app (7).webp',
    'images/UI/GroceryMate/app (8).webp',
    'images/UI/GroceryMate/app (9).webp',
    'images/UI/GroceryMate/app (10).webp',
    'images/UI/GroceryMate/app (11).webp',
    'images/UI/GroceryMate/app (12).webp',
    'images/UI/GroceryMate/2.webp',
    'images/UI/GroceryMate/97904e66-e477-45d4-83e3-7d4c48d9c22a.webp',
    'images/UI/GroceryMate/0497cc64-cf65-4204-98d6-902663d07a5c.webp',
    'images/UI/GroceryMate/5740d681-f772-48ed-8763-10d15c4f36dd.webp',
    'images/UI/GroceryMate/464399c8-5ed4-4de5-bbcc-3a2d23274799.webp',
    'images/UI/GroceryMate/59f161fb-231b-42a6-bf4e-e623642d7077.webp',
    'images/UI/GroceryMate/96c6bd06-1cd4-4e2c-a9b0-ff6327eb993c.webp',
    'images/UI/GroceryMate/1ccd81f7-2f0d-4039-927c-b5c300b88d64.webp',
    'images/UI/GroceryMate/4b546f7f-3a77-4f15-bb71-5e7e7f6a8e6b.webp',
    'images/UI/GroceryMate/77694e4b-eea4-4a2b-acb2-d80ce1ac1b4f.webp',
    'images/UI/GroceryMate/73a2f167-73a3-4e0c-b0ce-1c7f4b0a8d07.webp',
    'images/UI/GroceryMate/5c053a12-60e1-4717-9618-521d6e9e6e52.webp',
  ],
  p03: [
    'images/UI/Hipicon/3045a34b-7d15-4e97-80b1-7c4169b84e62_rw_1200.webp',
    'images/UI/Hipicon/0e563a5d-167c-4d7c-849c-d97b0bd2d4e3_rw_600.webp',
    'images/UI/Hipicon/8acf3de6-e781-4c73-8ced-a6497bcaf2b6_rw_600.webp',
    'images/UI/Hipicon/40ca1d0a-9c16-42e9-8ad3-9ccb47228f54_rw_1920.webp',
    'images/UI/Hipicon/291b574d-dbe2-4579-b2ec-55d3d56dee8b_rw_600.webp',
    'images/UI/Hipicon/296f373f-15a9-4417-b93f-2921529aa5c5_rw_1200.webp',
  ],
  p04: [
    'images/3D/Material/untitled-002 (1).mp4',
    'images/3D/Material/e2d7dd6b-e78f-44f8-9c6f-aa3b12e30d8f_rw_1920.webp',
    'images/3D/Material/substance.png',
    'images/3D/Material/296bbee6-2962-4ffa-940d-deba4744484e_rw_1920.webp',
    'images/3D/Material/518f25f6-43d9-4828-871a-8c53ee994ada_rw_1920.webp',
    'images/3D/Material/761c1a94-4679-498b-8b6d-c16150a59055_rw_1920.webp',

  ],
  p05: [
    'images/3D/Material/material-main-camera-002.mp4',
    'images/3D/Material/2d3133cf-a710-4b19-a40a-87e3d42f7656_rw_1920.webp',
    'images/3D/Material/6e5a781c-d5df-411b-97c7-46dc6fe055d6_rw_1920.webp',
    'images/3D/Material/e6f5edd8-5370-4f05-a00a-602fc3c4cd4e_rw_1920.webp',
  ],
  p06: [
    'story:ogutFront',
    'story:ogutPool',
    'story:ogutSide',
    'story:ogutView',
  ],
  p07: [
    'story:bshOffice',
    'story:bshExecutive',
    'story:bshOpenOffice',
    'story:bshBathroom',
    'images/Architecture/BSH/4fb15cfe-b554-4711-8bba-7dcf136a7cd7_rw_1920.webp',
  ],
 p08: [
  'images/AI/Character_Comfyui/AnimateDiff_00007.mp4',
  'images/AI/Character_Comfyui/unit-reference.webp', 
  'images/AI/Character_Comfyui/ComfyUI_temp_rbsdl_00001_.webp',
  'images/AI/Character_Comfyui/Assignment-Workflow2_Explanation.jpeg',
  'images/AI/Character_Comfyui/Deliverables_1.webp',
  'images/AI/Character_Comfyui/Deliverables_2.webp',
  'images/AI/Character_Comfyui/Deliverables_3.webp',
  'images/AI/Character_Comfyui/Deliverables_4.webp',
  'images/AI/Character_Comfyui/Assignment-Workflow_Explanation.jpeg',
  'images/AI/Character_Comfyui/Deliverables_5.webp',
  'images/AI/Character_Comfyui/ChatGPT-Image-14-sub-2026-20_32_29.webp',
  'images/AI/Character_Comfyui/ChatGPT-Image-14-sub-2026-20_32_32.webp',
  'images/AI/Character_Comfyui/Assignment-Workflow3_Explanation.jpeg',
  'images/AI/Character_Comfyui/ChatGPT-Image-14-sub-2026-20_322_29.webp',
  'images/AI/Character_Comfyui/Gemini_Generated_Image_qrcod7qrcod7qrco.webp',
  'images/AI/Character_Comfyui/Wan2.2_image_to_video_00001_.mp4',
  'images/AI/Character_Comfyui/Comp 1_1.mp4',
 ],
  p09: [
    'images/UI/Resorsus/8e50e9a5-ad79-47a9-8529-8128556506cf_rw_1920.webp',
    'images/UI/Resorsus/28bb304b-afce-4e50-ad74-4b851da333e2_rw_1920.webp',
  ],
  p10: [
    'images/3D/Whaf/image (3).png',
    'images/3D/Whaf/image (4).png',
    'images/3D/Whaf/image (5).png',
    'images/3D/Whaf/New0028.jpg',
    'images/3D/Whaf/Whaf1.webp',
    'images/3D/Whaf/Whaf2.webp',
    'images/3D/Whaf/Whaf3.webp',
    
  ],
  p20: [
    'images/Architecture/Gym/0a7f0928-088b-4935-b340-184a4e98b039_rw_600.webp',
    'images/Architecture/Gym/2 (1) (2).webp',
    'images/Architecture/Gym/5 (10).webp',
    'images/Architecture/Gym/5f77331b-13b5-4882-a916-90307e1d6550_rw_600.webp',
    'images/Architecture/Gym/18f789de-20be-4ecb-a2e4-429b5524ac75_rw_600.webp',
  ],
  p15: [
    'images/AI/Thesis/15.07.2024_18.59.31_REC_2_1.mp4',
    'images/AI/Thesis/6da01b3c-5d56-4d91-aa01-73d61b043644_rw_1920.webp',
    'images/AI/Thesis/1 (1).jpeg',
    'images/AI/Thesis/1 (1).webp',
    'images/AI/Thesis/1 (2).webp',
    'images/AI/Thesis/1 (3).webp',
    'images/AI/Thesis/1 (4).webp',
    'images/AI/Thesis/1 (5).webp',
    'images/AI/Thesis/15a8a83e-8261-4348-b715-97d9986655d2_rw_1200.webp',
  
  ],
  p13: [
    'story:dollvetFacade',
    'story:dollvetRealFacade',
    'images/Architecture/Dollvet/9c55d376-8336-49a0-83d9-45f38b9067a3_rw_1920.webp',
    'story:meeting',
    'story:lounge',
    'images/Architecture/Dollvet/cb79d933-f8c3-4705-a249-353506df548c_rw_1920.webp',
    'images/Architecture/Dollvet/c8f2e1a5-c541-4e4f-8d8c-dbf6ffe0a39e_rw_1920.webp',
    'images/Architecture/Dollvet/8867060b-1e4f-4c5e-a43f-7bae23e99cca_rw_1920.webp',
    'images/Architecture/Dollvet/e1e8243a-f42a-4678-93f4-79ddcf625cac_rw_1920.webp',
    'images/Architecture/Dollvet/d1f1ac3b-4068-46d7-8f74-dbe68fdc6b4d_rw_1920.webp',
  ],
  p14: [
    'story:bedroom',
    'images/Architecture/Istanbloom/ff2 (1).webp',
    'images/Architecture/Istanbloom/ff3 (1).webp',
    'images/Architecture/Istanbloom/Banyo (2).webp',
  ],
  p16: [
    'images/3D/3D Badge Design/512x512_Frontside.png',
    'images/3D/3D Badge Design/512x512_backside.png',
],
  p17: [
    'images/VR/GazeGarden/Sequence 01_2.mp4',
    'images/VR/GazeGarden/PHOTO-2024-06-18-17-28-53.jpg',
],
  p12: [
    'images/VR/Huawei/4.webp',
    'images/VR/Huawei/3.webp',
    'images/VR/Huawei/757b462a-61b6-452c-ae8d-ae7df9baddd0.webp',
    'images/VR/Huawei/20230815-170122(WeLinkPC).webp',
    'images/VR/Huawei/2.webp',
    'images/VR/Huawei/Unity4.webp',
    'images/VR/Huawei/Unity6.webp',
    'images/VR/Huawei/u3.webp',
    'images/VR/Huawei/1.webp',
    'images/VR/Huawei/Racket_Training_1st.webp',
    'images/VR/Huawei/Racket_Training_5th.webp',  
  ],
  p18: [],
  p19: [
    'images/Architecture/Balikesir/12345 (2).webp',
    'images/Architecture/Balikesir/123456 (2).webp',
    'images/Architecture/Balikesir/12345678 (2).webp',
    'images/Architecture/Balikesir/123456789 (2).webp',
  ],
  p11: [],
  p21: [
    'images/3D/VFX/2 (1) (3).webp',
    'images/3D/VFX/EB055C3B-930B-43BC-B21A-82ABD9A06B89 (1).webp',
    'images/3D/VFX/EFD15A56-B0E5-41F8-8F8C-2D48C5023A8B.webp',
    'images/3D/VFX/posst.webp',
    'images/3D/VFX/s.webp',
  ],
};

const projectStoryLayouts = {
  p01: 'carousel',
  p02: 'carousel',
  p03: 'carousel',
  p08: 'carousel',
  p12: 'carousel',
  p13: 'carousel',
  p15: 'carousel',
};

const projectEmbeds = {
  p06: {
    type: 'iframe',
    useAsCover: false,
    src: 'https://kuula.co/share/collection/7DK1N?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1',
    width: '100%',
    height: '640',
    allow: 'xr-spatial-tracking; gyroscope; accelerometer',
    allowFullscreen: true,
    scrolling: 'no'
  },

  p10: {
    type: 'multi-iframe',
    useAsCover: false,
    items: [
      {
        title: 'Concept1',
        src: 'https://player.vimeo.com/video/734998143?h=38c45703ac',
        width: '100%',
        height: '640',
        allow: 'autoplay; fullscreen; picture-in-picture; encrypted-media',
        allowFullscreen: true,
        scrolling: 'no'
      },
      {
        title: 'Concept2',
        src: 'https://player.vimeo.com/video/821976916?h=1af925331c',
        width: '100%',
        height: '640',
        allow: 'autoplay; fullscreen; picture-in-picture; encrypted-media',
        allowFullscreen: true,
        scrolling: 'no'
      }
    ]
  },
  p13: {
    type: 'iframe',
    useAsCover: false,
    src: 'https://kuula.co/share/collection/7v3LL?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1',
    width: '100%',
    height: '640',
    allow: 'xr-spatial-tracking; gyroscope; accelerometer',
    allowFullscreen: true,
    scrolling: 'no'
  },
  p11: {
    type: 'multi-iframe',
    useAsCover: false,
    items: [
      {
        title: 'Unicycle',
        src: 'https://sketchfab.com/models/8b5d32b5cbad48cea6598baaee648ed5/embed',
        width: '100%',
        height: '640',
        allow: 'autoplay; fullscreen; xr-spatial-tracking',
        allowFullscreen: true,
        scrolling: 'no'
      },
      {
        title: 'Cap',
        src: 'https://sketchfab.com/models/a79defd0306741879e664b12246eb6c1/embed',
        width: '100%',
        height: '640',
        allow: 'autoplay; fullscreen; xr-spatial-tracking',
        allowFullscreen: true,
        scrolling: 'no'
      }
    ]
  }
};

// Detailed image captions for popup gallery thumbnails.
// Edit this area to map each project image to a hover description.
// Format: project id -> exact image path -> caption text
const projectImageDetails = {
  p01: {
    'images/UI/AERONIX/ian-tan-db10-comp-v003-100.webp': 'Designed by IANTAN',
    'images/UI/AERONIX/ian-tan-fronttop-v001.webp': 'Designed by IANTAN',
    'images/UI/AERONIX/ian-tan-reartop-v001.webp': 'Designed  by IANTAN',
  },
  p02: {
  },
  p08: {
    'images/AI/Character_Comfyui/unit-reference.webp': 'In this project, I designed and implemented a complete AI-driven pipeline for creating game-ready character assets and animations. The goal was to explore how generative AI can be integrated into a production workflow to rapidly generate, refine, and animate consistent game characters.',
    'images/AI/Character_Comfyui/e6a72b21-b680-4f4f-a415-54a16554e6eb.webp': 'To make the character usable for production, I created a full multi-view character sheet. Used ComfyUI with FLUX model. Applied ControlNet (OpenPose) to standardize poses. Generated multiple consistent angles. Applied upscaling and noise reduction. Final manual polish in Photoshop. This step resulted in a clean and consistent dataset, suitable for training and animation workflows.',
    'images/AI/Character_Comfyui/Gemini_Generated_Image_qrcod7qrcod7qrco.webp': 'For motion creation: Used WAN AI video model inside ComfyUI. Generated animations from start and end frames. Focused on loopable, game-ready motion sequence. The animations were designed to: Maintain character consistency. Avoid deformation and flickering. Be usable directly in game pipeline.',
  },
  p17: {
  },
};

function getManualImageCaptions(projectId) {
  const raw = projectImageDetails[projectId];
  if (!raw || typeof raw !== 'object') return {};
  const normalized = {};
  Object.entries(raw).forEach(([src, caption]) => {
    const key = normalizeImagePath(src);
    const text = String(caption || '').trim();
    if (key && text) normalized[key] = text;
  });
  return normalized;
}

// Source data for every project. Entries flagged hidden:true are kept for
// reference but never surface anywhere (grids, counts, search, AI answers,
// related projects, routes). Use `projects` (visible only) everywhere else.
const allProjects = [
  { id:"p01", title:"AERONIX - EV Dashboard UI", description:"Electric vehicle dashboard concept designed in 2026 with Figma, Vizcom AI, ComfyUI and Procreate. The set covers drive modes, charging screens and the in-car display in its interior setting.", categories:["ui-ux","ai"], tags:["dashboard","ev","automotive","dark-mode","figma","design-system","car"], tools:["Figma","VizcomAI","ComfyUI","Procreate"], thumbnail:"UI", image:"images/UI/AERONIX/Drive.webp", year:2026 },
  { id:"p02", hidden:true, title:"GroceryMate - Mobile App", description:"Complete mobile grocery shopping experience. Intuitive product browsing, cart management, and delivery tracking with clean UI.", categories:["ui-ux"], tags:["mobile","grocery","app","ios","figma","prototype","ecommerce"], tools:["Figma"], thumbnail:"APP", image:"images/UI/GroceryMate/26e8c458-b65e-4b0e-b1c0-8372f63651b9.webp", year:2025 },
  { id:"p03", hidden:true, title:"Hipicon - Brand Identity", description:"Brand identity and UI design for Hipicon. Visual language, component system, and marketing collateral.", categories:["ui-ux"], tags:["branding","identity","ui","web","interaction","design"], tools:["Figma","Photoshop","Canva"], thumbnail:"BRAND", image:"images/UI/Hipicon/296f373f-15a9-4417-b93f-2921529aa5c5_rw_1200.webp", cardImage:"images/UI/Hipicon/296f373f-15a9-4417-b93f-2921529aa5c5_rw_1200.webp", year:2020 },
  { id:"p04", hidden:true, title:"3D Materials - Trim Sheet Material", description:"Featured by Adobe. Custom Trim Sheet material. This trim sheet was created for use in a fantasy-style castle environment set in a harsh winter landscape. Designed with rich ornamentation and classical motifs, it enhances architectural elements such as walls, road edges, and decorative corners. The material blends icy wear with intricate sculptural details and golden accents, giving a sense of both elegance and age in a frozen world.", categories:["3d"], tags:["materials","textures","pbr","3d","substance","procedural","library"], tools:["Substance Painter","Blender","Photoshop"], thumbnail:"3D", image:"images/3D/Material/e2d7dd6b-e78f-44f8-9c6f-aa3b12e30d8f_rw_1920.webp", year:2025 },
  { id:"p05", hidden:true, title:"3D Materials - PBR Material", description:"This material artwork explores a stylized interpretation of a snow-covered, weathered stone path. Designed to emphasize the interplay between natural erosion and human interaction, the piece incorporates intricate surface details such as, bootprints, and scattered leaves. The contrast between snow accumulation and exposed rock highlights the passage of time and movement.", categories:["3d"], tags:["materials","textures","pbr","3d","substance","procedural","library"], tools:["Substance Painter","Blender","Photoshop"], thumbnail:"3D", image:"images/3D/Material/2d3133cf-a710-4b19-a40a-87e3d42f7656_rw_1920.webp", year:2025 },
  { id:"p06", title:"Ogut Tarabya - Villa Design ", description:"Stone villa in Tarabya, Istanbul, designed and visualised in 2026 with 3ds Max, V-Ray and Photoshop. The presentation covers the travertine facades, arched balconies, pool terrace and landscaped garden overlooking the Bosphorus.", categories:["architecture"], tags:["interior","residential","visualization","rendering","archviz","istanbul"], tools:["3ds Max","V-Ray","Photoshop"], thumbnail:"ARCH", image:"story:ogutFront", cardImage:"story:ogutFront", year:2026 },
  { id:"p07", title:"BSH - Office Interior Design", description:"Office interior for BSH, designed and visualised in Blender in 2025. The set covers the main seating area, executive office, open-plan workspace and bathrooms, with daylight, planting and terracotta accents carried through each room.", categories:["architecture"], tags:["spatial","architecture","office","BSH","interior"], tools:["Blender"], thumbnail:"ARCH", image:"story:bshOffice", cardImage:"story:bshOffice", year:2025 },
  { id:"p08", title:"AI Character - ComfyUI Pipeline", description:"Character generation pipeline built in ComfyUI in 2026, using Flux, LoRA training, Wan AI and RunPod. The workflow keeps a character consistent across generated images and short animations.", categories:["ai"], tags:["ai","creative-tool","text-to-image","comfyui","character","FLUX","WanAI"], tools:["ComfyUI","RunPod","Flux","LoRA","WanAI"], thumbnail:"AI", image:"images/AI/Character_Comfyui/Deliverables_1.webp", year:2026 },
  { id:"p09", hidden:true, title:"Resorsus - Platform UI", description:"UI/UX design for Resorsus platform. Clean, modern interface with comprehensive design system and dark theme.", categories:["ui-ux"], tags:["platform","saas","interface","dashboard","web","design","dark-mode"], tools:["Figma","HTML", "CSS"], thumbnail:"UI", image:"images/UI/Resorsus/8e50e9a5-ad79-47a9-8529-8128556506cf_rw_1920.webp", year:2025 },
  { id:"p10", hidden:true, title:"Whaf - 3D Product Visualization", description:"3D product visualization and rendering for Whaf. High-fidelity models with realistic materials and lighting.", categories:["3d"], tags:["3d","product","visualization","rendering","blender","materials","ecommerce"], tools:["Cinema4D","Substance Painter","Photoshop","After Effects"], thumbnail:"3D", image:"images/3D/Whaf/image (4).png", year:2022 },
  { id:"p11", hidden:true, title:"Mid poly 3D Assets", description:"Mid-poly asset collection presented with interactive Sketchfab embeds.", categories:["3d"], tags:["mid-poly","3d-assets","sketchfab","interactive","modeling"], tools:["Blender","Sketchfab"], thumbnail:"3D", image:"images/3D/Mid-Poly/midpoly.png", year:2022 },
  { id:"p12", title:"Huawei VR - VR Game Projects", description:"VR game prototypes built at Huawei R&D in 2023 with Unity, C# and Blender. I worked across the pipeline from concept and 3D environments to engine integration, including modelling, lighting and rendering.", categories:["vr-ar","3d","ui-ux"], tags:["vr","training","unity","immersive","spatial-ui","hand-tracking","huawei"], tools:["Unity","C#","VR","Blender"], thumbnail:"VR", image:"images/VR/Huawei/757b462a-61b6-452c-ae8d-ae7df9baddd0.webp", year:2023 },
  { id:"p13", title:"Dollvet  - Villa-Office Design", description:"Villa-office for Dollvet in Levent, Istanbul, designed in 3ds Max in 2022 and rebuilt in Unreal Engine for a VR walkthrough. The client could walk the building before construction and test changes to colours, objects and lighting in real time.", categories:["architecture","vr-ar"], tags:["interior","villa-office","unreal","vr","walkthrough","archviz"], tools:["V-Ray","VR","3DsMax","Unreal Engine"], thumbnail:"ARCH", image:"story:meeting", cardImage:"story:meeting", year:2022 },
  { id:"p14", title:"Istanbloom - Interior Design", description:"Residential interior for Istanbloom, designed and visualised in 2021 with 3ds Max, V-Ray and Photoshop. The presentation set covers the bedroom, living spaces and bathrooms.", categories:["architecture"], tags:["interior","residential","visualization","rendering","archviz","istanbul"], tools:["3ds Max","V-Ray","Photoshop"], thumbnail:"ARCH", image:"story:bedroom", cardImage:"story:bedroom", year:2021 },
  { id:"p15", title:"Adaptive Environment - Thesis Project", description:"Master's research project from 2024, built in Unity with the OpenAI API and Hunyuan3D. Players describe changes in text prompts and the game generates and customises parts of its world from those prompts.", categories:["ai","vr-ar"], tags:["ai","research","thesis","generative","automation","academic","design"], tools:["OpenAI - API","Unity","Hunyuan3D","C#"], thumbnail:"AI", image:"images/AI/Thesis/1 (1).webp", year:2024 },
  { id:"p16", hidden:true, title:"3D Badge Design - Token", description:"3D badge asset represents intelligence, focus, and mastery. The glowing brain icon symbolizes sharp thinking and deep knowledge. Players earn this badge by correctly answering a high number of questions, proving their expertise and consistent performance. It highlights achievement, accuracy, and cognitive excellence within the game. ", categories:["3d"], tags:["3D","Game","visualization","asset","stylized"], tools:["3ds Max","V-Ray","Photoshop"], thumbnail:"Game", image:"images/3D/3D Badge Design/512x512_Frontside.png", year:2025 },
  { id:"p17", title:"Gaze Garden - AR Tiktok Project", description:"Augmented reality effect built in TikTok Effect House in 2024, using image tracking. The effect is live on TikTok and opens by scanning the QR code in the gallery.", categories:["vr-ar"], tags:["immersive","media design","tiktok","berlin"], tools:["Tiktok Studio","AR","image tracking"], thumbnail:"AR", image:"images/VR/GazeGarden/PHOTO-2024-06-18-17-28-53.jpg", year:2024 },
  { id:"p18", hidden:true, title:"3D Concept - 3D Bathroom Stylized", description:"Digital sculpture and concept art. High-poly modeling with detailed surface work and cinematic composition.", categories:["3d"], tags:["concept","sculpture","3d","digital","modeling","zbrush","art"], tools:["ZBrush","Blender","Photoshop"], thumbnail:"3D", image:"images/3D/Concept/8089a030-25ee-409e-8036-c16b8cc426f4_rw_1920.webp", year:2020 },
  { id:"p19", hidden:true, title:"Balikesir - Architectural Viz", description:"Architectural visualization for Balikesir residential project. Photorealistic renders from concept to final presentation.", categories:["architecture"], tags:["parametric","residential","archviz","grasshopper","3dsmax","rendering"], tools:["Blender","Photoshop"], thumbnail:"ARCH", image:"images/Architecture/Balikesir/12345678 (2).webp", year:2021 },
  { id:"p20", title:"Gym - Fitness Center Design", description:"Fitness centre interior designed and visualised in 2022 with 3ds Max, V-Ray and Photoshop. The work covers the equipment layout, circulation through the training floor and the presentation renders.", categories:["architecture",], tags:["gym","fitness","interior","visualization","rendering","archviz","commercial"], tools:["3ds Max","V-Ray","Photoshop"], thumbnail:"ARCH", image:"images/Architecture/Gym/2 (1) (2).webp", year:2022 },
  { id:"p21", hidden:true, title:"VFX - 3D Visual Effects", description:"Real-time visual effects and 3D compositing. Particle systems, shader development, and post-processing pipelines.", categories:["3d"], tags:["vfx","visual-effects","shaders","3d","particles","compositing",], tools:["Houdini","After Effects","Touchdesigner"], thumbnail:"VFX", image:"images/3D/VFX/posst.webp", year:2020 },

];

// The only categories shown on the site (pill order: VR/AR, AI, Interior Design).
// "architecture" is the internal id of Interior Design (keeps /architecture working).
const VISIBLE_CATEGORY_IDS = ['vr-ar', 'ai', 'architecture'];

// Visible projects: hidden entries removed, retired categories (ui-ux, 3d)
// stripped from mixed projects. Copies, so allProjects keeps the raw data.
const projects = allProjects
  .filter((project) => project && !project.hidden)
  .map((project) => ({
    ...project,
    categories: (Array.isArray(project.categories) ? project.categories : [])
      .filter((category) => VISIBLE_CATEGORY_IDS.includes(category))
  }))
  .filter((project) => project.categories.length > 0);

projects.forEach((project) => {
  if (!project || !project.id || !project.image || project.cardImage) return;
  project.cardImage = `images/_card/${project.id}.webp`;
});

function buildProjectRouteSlug(project) {
  const raw = `${project && project.id ? project.id : 'project'}-${project && project.title ? project.title : ''}`;
  return raw
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-') || (project && project.id) || 'project';
}

const projectRouteSlugMap = new Map();
projects.forEach((project) => {
  if (!project) return;
  project.routeSlug = buildProjectRouteSlug(project);
  projectRouteSlugMap.set(project.routeSlug, project.id);
});

function getProjectCardImage(project) {
  return normalizeImagePath((project && (project.cardImage || project.image)) || '');
}

function getProjectById(projectId) {
  const normalizedProjectId = String(projectId || '').trim();
  if (!normalizedProjectId) return null;
  return projects.find((project) => project && project.id === normalizedProjectId) || null;
}

function getProjectByRouteSlug(slug) {
  const normalizedSlug = String(slug || '').trim().toLowerCase();
  if (!normalizedSlug) return null;
  const projectId = projectRouteSlugMap.get(normalizedSlug);
  return projectId ? getProjectById(projectId) : null;
}

function getProjectPrimaryCategory(project) {
  const primaryCategory = Array.isArray(project && project.categories) ? project.categories.find((category) => catLabels[category]) : '';
  return primaryCategory || '';
}

function getProjectSharePath(project) {
  if (!project) return '/';
  return `/project/${project.routeSlug || buildProjectRouteSlug(project)}`;
}

function getProjectGallery(p) {
  const fromConfig = (Array.isArray(galleryConfig[p.id]) ? galleryConfig[p.id] : []).map(normalizeGalleryEntry).filter(Boolean);
  const fromProject = (Array.isArray(p.images) ? p.images : []).map(normalizeGalleryEntry).filter(Boolean);
  const merged = [...fromConfig, ...fromProject].map(e => e.src);
  const mainImage = normalizeImagePath(p.image);
  if (mainImage && !merged.includes(mainImage)) merged.unshift(mainImage);
  return [...new Set(merged)];
}

function getProjectCaptionMap(p) {
  const map = getManualImageCaptions(p.id);
  const fromConfig = (Array.isArray(galleryConfig[p.id]) ? galleryConfig[p.id] : []).map(normalizeGalleryEntry).filter(Boolean);
  const fromProject = (Array.isArray(p.images) ? p.images : []).map(normalizeGalleryEntry).filter(Boolean);
  [...fromConfig, ...fromProject].forEach(e => {
    if (e.caption && !map[e.src]) map[e.src] = e.caption;
  });
  return map;
}

function getProjectStoryLayout(projectId) {
  return projectStoryLayouts[projectId] || 'stack';
}

function isProjectStoryCarousel(projectId) {
  return getProjectStoryLayout(projectId) === 'carousel';
}

function renderProjectStorySection(p) {
  if (currentProjectGallery.length <= 1) return '';

  const itemsHtml = currentProjectGallery.map((img, i) => `
    <article class="pm-story-item ${i === currentProjectImageIndex ? 'active' : ''}" data-story-index="${i}" onclick="setProjectImage(${i})">
      ${isVideoMedia(img)
        ? `<div class="pm-story-media pm-story-video-thumb" role="img" aria-label="${localizedProjectTitle(p) + ' video ' + (i + 1)}"><span class="pm-video-thumb-badge">Video</span><span class="pm-video-thumb-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6.5v11l9-5.5-9-5.5z"></path></svg></span></div>`
        : `<img class="pm-story-media pm-story-image" src="${getImmediatePreferredImage(img)}" data-base-src="${img}"${storyKeyAttr(img)} alt="${localizedProjectTitle(p) + ' visual ' + (i + 1)}" loading="lazy" decoding="async" fetchpriority="low" onclick="event.stopPropagation(); openImageLightbox(this.getAttribute('data-base-src') || this.currentSrc || this.src)">`
      }
      ${currentProjectCaptions[img] ? `<div class="pm-story-caption">${currentProjectCaptions[img]}</div>` : ''}
    </article>
  `).join('');

  if (!isProjectStoryCarousel(p.id)) {
    return `<div class="pm-story">${itemsHtml}</div>`;
  }

  return `
    <div class="pm-story-shell">
      <div class="pm-story-toolbar">
        <div class="pm-story-toolbar-title">${t('projectWalkthrough')}</div>
        <div class="pm-story-toolbar-actions">
          <button type="button" class="pm-story-nav-btn" onclick="navProjectStory(-1)" aria-label="${t('previousVisual')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <div class="pm-story-status" id="pmStoryCarouselStatus">${currentProjectImageIndex + 1} / ${currentProjectGallery.length}</div>
          <button type="button" class="pm-story-nav-btn" onclick="navProjectStory(1)" aria-label="${t('nextVisual')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
      <div class="pm-story is-carousel" id="pmStoryTrack">
        ${itemsHtml}
      </div>
    </div>
  `;
}

function mountKuulaEmbed(container, cfg) {
  if (!container || !cfg) return;
  container.innerHTML = '';
  const script = document.createElement('script');
  script.src = cfg.scriptSrc || 'https://static.kuula.io/embed.js';
  script.dataset.kuula = cfg.kuula || '';
  script.dataset.width = cfg.width || '100%';
  script.dataset.height = cfg.height || '640px';
  container.appendChild(script);
}

function mountIframeEmbed(container, cfg) {
  if (!container || !cfg) return;
  container.innerHTML = '';
  const iframe = createEmbedIframe(cfg);
  container.appendChild(iframe);
}

function disconnectProjectEmbedObserver() {
  if (!projectEmbedObserver) return;
  projectEmbedObserver.disconnect();
  projectEmbedObserver = null;
}

function renderProjectEmbedPlaceholder(host) {
  if (!host) return;
  host.innerHTML = '<div class="pm-embed-placeholder"><span class="pm-embed-placeholder-badge">Interactive Media</span></div>';
}

function mountProjectEmbedHost(host, cfg) {
  if (!host || !cfg || host.dataset.embedMounted === 'true') return;
  host.dataset.embedMounted = 'true';
  host.classList.add('is-mounted');
  if (cfg.type === 'kuula') mountKuulaEmbed(host, cfg);
  if (cfg.type === 'iframe') mountIframeEmbed(host, cfg);
  if (cfg.type === 'multi-iframe') mountMultiIframeEmbed(host, cfg);
}

function createEmbedIframe(cfg) {
  const iframe = document.createElement('iframe');
  iframe.width = cfg.width || '100%';
  iframe.height = cfg.height || '640';
  iframe.frameBorder = '0';
  iframe.setAttribute('allow', cfg.allow || 'xr-spatial-tracking; gyroscope; accelerometer');
  iframe.setAttribute('scrolling', cfg.scrolling || 'no');
  if (cfg.allowFullscreen !== false) iframe.setAttribute('allowfullscreen', '');
  iframe.src = cfg.src || '';
  return iframe;
}

function mountMultiIframeEmbed(container, cfg) {
  if (!container || !cfg || !Array.isArray(cfg.items)) return;
  container.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'pm-embed-grid';
  cfg.items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'pm-embed-card';
    const frameWrap = document.createElement('div');
    frameWrap.className = 'pm-embed-host';
    frameWrap.appendChild(createEmbedIframe(item));
    const cap = document.createElement('div');
    cap.className = 'pm-embed-credit';
    cap.textContent = item.title || '3D Asset';
    card.appendChild(frameWrap);
    card.appendChild(cap);
    wrap.appendChild(card);
  });
  container.appendChild(wrap);
}

function mountProjectEmbeds(projectId) {
  disconnectProjectEmbedObserver();
  const cfg = projectEmbeds[projectId];
  if (!cfg) return;
  const hosts = Array.from(document.querySelectorAll(`[data-project-embed="${projectId}"]`));
  if (!hosts.length) return;

  hosts.forEach((host) => {
    host.dataset.embedMounted = 'false';
    host.classList.remove('is-mounted');
    renderProjectEmbedPlaceholder(host);
  });

  if (typeof IntersectionObserver !== 'function') {
    hosts.forEach((host) => mountProjectEmbedHost(host, cfg));
    return;
  }

  const modalRoot = document.getElementById('projectModalContent');
  projectEmbedObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      mountProjectEmbedHost(entry.target, cfg);
      if (projectEmbedObserver) projectEmbedObserver.unobserve(entry.target);
    });
  }, {
    root: modalRoot || null,
    rootMargin: '120px 0px',
    threshold: 0.12
  });

  hosts.forEach((host) => projectEmbedObserver.observe(host));
}

function prefetchImageAsset(src) {
  if (isStoryImage(src)) { ensureStoryImages(); return; }
  const normalizedSrc = normalizeImagePath(src);
  if (!normalizedSrc || prefetchedImageAssets.has(normalizedSrc) || isVideoMedia(normalizedSrc)) return;
  prefetchedImageAssets.add(normalizedSrc);
  const img = new Image();
  img.decoding = 'async';
  img.loading = 'eager';
  img.src = normalizedSrc;
}

function prefetchProjectCardImages(projectList, limit = 6) {
  (Array.isArray(projectList) ? projectList : []).slice(0, limit).forEach((project) => {
    prefetchImageAsset(getProjectCardImage(project) || (project && project.image));
  });
}

function prefetchProjectMedia(project, limit = 3) {
  if (!project) return;
  getProjectGallery(project).slice(0, limit).forEach((src) => {
    if (isVideoMedia(src)) return;
    prefetchImageAsset(getImmediatePreferredImage(src));
  });
}

function warmCategoryProjectThumbs(catId, limit = 4) {
  const normalizedCatId = normalizeCategoryId(catId);
  if (!normalizedCatId) return;
  prefetchProjectCardImages(projects.filter((project) => Array.isArray(project.categories) && project.categories.includes(normalizedCatId)), limit);
}

function bindCategoryThumbnailPrefetch() {
  document.querySelectorAll('.cat-pill').forEach((pill) => {
    const warm = () => warmCategoryProjectThumbs(pill.dataset.cat, 4);
    pill.addEventListener('mouseenter', warm, { passive: true });
    pill.addEventListener('focus', warm, { passive: true });
    pill.addEventListener('touchstart', warm, { passive: true, once: true });
  });
}

function openProject(projectId, options = {}) {
  const p = projects.find(pr => pr.id === projectId);
  if (!p) return;
  projectStoryTrackIgnoreScroll = false;
  clearTimeout(projectStoryTrackReleaseTimer);
  if (projectStoryTrackScrollFrame) cancelAnimationFrame(projectStoryTrackScrollFrame);
  projectStoryTrackScrollFrame = 0;
  currentProject = p;
  currentProjectGallery = getProjectGallery(p);
  currentProjectCaptions = getProjectCaptionMap(p);
  currentProjectImageIndex = 0;
  coverProjectImageIndex = 0;
  storyPreviewActive = false;
  setProjectExpanded(false);
  currentProjectIndex = currentFilteredProjects.findIndex(pr => pr.id === projectId);
  if (!document.getElementById('projectModal').classList.contains('open')) {
    projectReturnFocus = document.activeElement;
  }
  renderProjectModal(p);
  document.getElementById('projectModal').classList.add('open');
  document.querySelector('#projectModalContent .pm-close')?.focus({ preventScroll: true });
  document.body.style.overflow = 'hidden';
  onProjectModalScroll();
  prefetchProjectMedia(p, 4);
  if (!options.skipUrl) {
    updateUrlForView({
      category: getActiveCategoryId() || getProjectPrimaryCategory(p),
      projectId: p.id,
      replace: Boolean(options.replaceUrl)
    });
  }
  applySeoMeta(buildProjectSeoMeta(p));
}

function closeProject(options = {}) {
  closeProjectSummary();
  closeImageLightbox();
  disconnectProjectEmbedObserver();
  projectStoryTrackIgnoreScroll = false;
  clearTimeout(projectStoryTrackReleaseTimer);
  if (projectStoryTrackScrollFrame) cancelAnimationFrame(projectStoryTrackScrollFrame);
  projectStoryTrackScrollFrame = 0;
  const overlay = document.getElementById('projectModal');
  const modal = document.getElementById('projectModalContent');
  const wasOpen = Boolean(overlay && overlay.classList.contains('open'));
  if (overlay) overlay.classList.remove('open');
  if (wasOpen && projectReturnFocus && typeof projectReturnFocus.focus === 'function') {
    projectReturnFocus.focus({ preventScroll: true });
  }
  if (wasOpen) projectReturnFocus = null;
  setProjectExpanded(false);
  currentProject = null;
  currentProjectGallery = [];
  currentProjectCaptions = {};
  currentProjectImageIndex = 0;
  coverProjectImageIndex = 0;
  storyPreviewActive = false;
  document.body.style.overflow = '';
  if (modal) {
    window.setTimeout(() => {
      if (overlay && !overlay.classList.contains('open')) {
        modal.innerHTML = '';
      }
    }, 220);
  }
  const activeCategoryId = getActiveCategoryId();
  if (!options.skipUrl) {
    updateUrlForView({
      category: activeCategoryId,
      replace: true
    });
  }
  applySeoMeta(activeCategoryId ? buildCategorySeoMeta(activeCategoryId) : buildHomeSeoMeta());
}

function navProject(dir) {
  if (currentFilteredProjects.length === 0) return;
  projectStoryTrackIgnoreScroll = false;
  clearTimeout(projectStoryTrackReleaseTimer);
  if (projectStoryTrackScrollFrame) cancelAnimationFrame(projectStoryTrackScrollFrame);
  projectStoryTrackScrollFrame = 0;
  currentProjectIndex = (currentProjectIndex + dir + currentFilteredProjects.length) % currentFilteredProjects.length;
  const p = currentFilteredProjects[currentProjectIndex];
  currentProject = p;
  currentProjectGallery = getProjectGallery(p);
  currentProjectCaptions = getProjectCaptionMap(p);
  currentProjectImageIndex = 0;
  coverProjectImageIndex = 0;
  storyPreviewActive = false;
  setProjectExpanded(false);
  renderProjectModal(p);
  prefetchProjectMedia(p, 4);
  updateUrlForView({
    category: getActiveCategoryId() || getProjectPrimaryCategory(p),
    projectId: p.id,
    replace: true
  });
  applySeoMeta(buildProjectSeoMeta(p));
}

function syncProjectImageState(options = {}) {
  const preventTrackScroll = !!options.preventTrackScroll;
  const activeImage = currentProjectGallery[currentProjectImageIndex] || '';
  const hero = document.getElementById('pmHeroImage');
  const heroVideo = document.getElementById('pmHeroVideo');
  const activeIsVideo = isVideoMedia(activeImage);
  const embedCfg = currentProject ? projectEmbeds[currentProject.id] : null;
  const usingEmbedCover = !!(embedCfg && embedCfg.useAsCover);
  if (!usingEmbedCover && ((activeIsVideo && !heroVideo) || (!activeIsVideo && !hero))) {
    if (currentProject) renderProjectModal(currentProject);
    return;
  }
  if (!usingEmbedCover && hero && activeImage && !activeIsVideo) setImageWithPreferredQuality(hero, activeImage);
  if (!usingEmbedCover && heroVideo && activeImage && activeIsVideo) {
    heroVideo.src = normalizeImagePath(activeImage);
    heroVideo.currentTime = 0;
    heroVideo.play().catch(() => {});
  }
  const counter = document.getElementById('pmImageCount');
  if (counter) counter.textContent = (currentProjectImageIndex + 1) + ' / ' + currentProjectGallery.length;
  document.querySelectorAll('.pm-gallery-thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === currentProjectImageIndex);
  });
  syncProjectStoryCarousel({ preventTrackScroll });
  const previewBtn = document.getElementById('pmPreviewClose');
  if (previewBtn) previewBtn.style.display = storyPreviewActive ? 'inline-flex' : 'none';
}

function syncProjectStoryCarousel(options = {}) {
  const preventTrackScroll = !!options.preventTrackScroll;
  const track = document.getElementById('pmStoryTrack');
  const status = document.getElementById('pmStoryCarouselStatus');
  if (status) status.textContent = (currentProjectImageIndex + 1) + ' / ' + currentProjectGallery.length;
  if (!track) return;

  const items = Array.from(track.querySelectorAll('.pm-story-item'));
  items.forEach((item, index) => {
    item.classList.toggle('active', index === currentProjectImageIndex);
  });

  const activeItem = items[currentProjectImageIndex];
  if (!activeItem || preventTrackScroll) return;

  const targetLeft = activeItem.offsetLeft - ((track.clientWidth - activeItem.offsetWidth) / 2);
  projectStoryTrackIgnoreScroll = true;
  clearTimeout(projectStoryTrackReleaseTimer);
  track.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: 'smooth'
  });
  projectStoryTrackReleaseTimer = window.setTimeout(() => {
    projectStoryTrackIgnoreScroll = false;
  }, 280);
}

function handleProjectStoryTrackScroll() {
  const track = document.getElementById('pmStoryTrack');
  if (!track || projectStoryTrackIgnoreScroll) return;
  if (projectStoryTrackScrollFrame) cancelAnimationFrame(projectStoryTrackScrollFrame);
  projectStoryTrackScrollFrame = requestAnimationFrame(() => {
    projectStoryTrackScrollFrame = 0;
    const items = Array.from(track.querySelectorAll('.pm-story-item'));
    if (!items.length) return;
    const trackCenter = track.scrollLeft + (track.clientWidth / 2);
    let closestIndex = currentProjectImageIndex;
    let closestDistance = Number.POSITIVE_INFINITY;
    items.forEach((item, index) => {
      const itemCenter = item.offsetLeft + (item.offsetWidth / 2);
      const distance = Math.abs(itemCenter - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    if (closestIndex === currentProjectImageIndex) {
      syncProjectStoryCarousel({ preventTrackScroll: true });
      return;
    }
    currentProjectImageIndex = closestIndex;
    syncProjectImageState({ preventTrackScroll: true });
  });
}

function attachProjectStoryTrack() {
  const track = document.getElementById('pmStoryTrack');
  if (!track) return;
  track.addEventListener('scroll', handleProjectStoryTrackScroll, { passive: true });
}

function applyStoryImageLayout() {
  document.querySelectorAll('.pm-story-item').forEach((item) => {
    const media = item.querySelector('.pm-story-media');
    if (!media) return;
    const setMode = () => {
      const w = media.tagName === 'VIDEO' ? (media.videoWidth || 0) : (media.naturalWidth || 0);
      const h = media.tagName === 'VIDEO' ? (media.videoHeight || 0) : (media.naturalHeight || 0);
      if (!w || !h) return;
      const ratio = w / h;
      item.classList.toggle('is-portrait', ratio < 0.95);
    };
    if ((media.tagName === 'VIDEO' && media.readyState >= 1) || (media.tagName !== 'VIDEO' && media.complete)) {
      setMode();
    } else {
      const ev = media.tagName === 'VIDEO' ? 'loadedmetadata' : 'load';
      media.addEventListener(ev, setMode, { once: true });
    }
  });
}

function enhanceModalImageQuality() {
  const hero = document.getElementById('pmHeroImage');
  if (hero) setImageWithPreferredQuality(hero, hero.getAttribute('data-base-src') || hero.src);
  document.querySelectorAll('.pm-gallery-thumb img, .pm-story-image').forEach((img) => {
    setImageWithPreferredQuality(img, img.getAttribute('data-base-src') || img.src);
  });
}

function setProjectImage(idx) {
  if (!currentProjectGallery.length) return;
  if (idx < 0 || idx >= currentProjectGallery.length) return;
  storyPreviewActive = false;
  currentProjectImageIndex = idx;
  syncProjectImageState();
}

function navProjectImage(dir) {
  if (!currentProjectGallery.length) return;
  storyPreviewActive = false;
  currentProjectImageIndex = (currentProjectImageIndex + dir + currentProjectGallery.length) % currentProjectGallery.length;
  syncProjectImageState();
}

function navProjectStory(dir) {
  navProjectImage(dir);
}

function previewStoryImage(idx) {
  if (!currentProjectGallery.length) return;
  if (idx < 0 || idx >= currentProjectGallery.length) return;
  if (!storyPreviewActive) coverProjectImageIndex = currentProjectImageIndex;
  storyPreviewActive = true;
  currentProjectImageIndex = idx;
  setProjectExpanded(true);
  syncProjectImageState();
  const modal = document.getElementById('projectModalContent');
  if (modal) modal.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeStoryPreview() {
  if (!storyPreviewActive) return;
  storyPreviewActive = false;
  currentProjectImageIndex = coverProjectImageIndex;
  syncProjectImageState();
}

// --- AI Project Summary ---
function formatProjectSummaryParagraphs(text) {
  return String(text || '')
    .split(/\n{2,}/)
    .map(block => block.split(/\n+/).map(line => line.trim()).filter(Boolean).join(' '))
    .filter(Boolean)
    .map(block => `<p>${escapeHtml(block)}</p>`)
    .join('');
}

function renderProjectSummaryStatus(message) {
  return `<p class="pm-ai-tooltip-status">${escapeHtml(message)}</p>`;
}

function renderProjectSummaryContent(summary) {
  const trimmed = String(summary || '').trim();
  if (!trimmed) return renderProjectSummaryStatus(t('summaryUnavailable'));

  const lines = trimmed.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const labelPattern = /^(?:[-*]\s*)?(?:\*\*)?(Goal|Problem|Approach|Result|Ziel|Vorgehen|Ergebnis)(?:\*\*)?\s*:\s*(.*)$/i;
  const sections = [];
  const intro = [];
  let currentSection = null;

  lines.forEach(line => {
    const match = line.match(labelPattern);
    if (match) {
      currentSection = {
        label: match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase(),
        body: match[2] ? [match[2].trim()] : []
      };
      sections.push(currentSection);
      return;
    }

    if (currentSection) {
      currentSection.body.push(line);
    } else {
      intro.push(line);
    }
  });

  if (!sections.length) {
    return `<div class="pm-ai-summary-plain">${formatProjectSummaryParagraphs(trimmed)}</div>`;
  }

  const introHtml = intro.length
    ? `<div class="pm-ai-tooltip-intro">${formatProjectSummaryParagraphs(intro.join('\n'))}</div>`
    : '';

  const sectionsHtml = sections.map(section => `
    <section class="pm-ai-summary-section">
      <div class="pm-ai-summary-kicker">${escapeHtml(section.label)}</div>
      <div class="pm-ai-summary-copy">${formatProjectSummaryParagraphs(section.body.join('\n'))}</div>
    </section>
  `).join('');

  return `${introHtml}<div class="pm-ai-summary-grid">${sectionsHtml}</div>`;
}

function syncProjectSummaryExpandedState() {
  const tooltip = document.getElementById('pmAiTooltip');
  const toggle = document.getElementById('pmAiTooltipExpand');
  if (!tooltip || !toggle) return;

  const expanded = tooltip.classList.contains('expanded');
  toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  toggle.setAttribute('title', expanded ? t('collapse') : t('expand'));
  toggle.setAttribute('aria-label', expanded ? t('collapse') : t('expand'));
}

function closeProjectSummary(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const tooltip = document.getElementById('pmAiTooltip');
  if (!tooltip) return;
  tooltip.classList.remove('show', 'expanded');
  syncProjectSummaryExpandedState();
}

function toggleProjectSummaryExpanded(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const tooltip = document.getElementById('pmAiTooltip');
  if (!tooltip) return;
  tooltip.classList.toggle('expanded');
  syncProjectSummaryExpandedState();
}

function getProjectSummary() {
  if (!currentProject) return;
  const btn = document.getElementById('pmAiWizard');
  const tooltip = document.getElementById('pmAiTooltip');
  const tooltipBody = document.getElementById('pmAiTooltipBody');
  
  if (!btn || !tooltip || !tooltipBody) return;
  
  btn.classList.add('loading');
  tooltipBody.innerHTML = renderProjectSummaryStatus(t('analyzingProject'));
  tooltip.classList.add('show');
  tooltip.classList.remove('expanded');
  syncProjectSummaryExpandedState();

  const projectInfo = [
    `Project ID: ${currentProject.id}`,
    `Project title: ${currentProject.title}`,
    `Project description: ${currentProject.description}`,
    `Categories: ${currentProject.categories.map(c => catLabels[c] || c).join(', ')}`,
    `Tools: ${currentProject.tools.join(', ')}`,
    `Year: ${currentProject.year || 'N/A'}`
  ].join('\n');

  const summaryLabels = isGerman()
    ? ["Ziel:", "Problem:", "Vorgehen:", "Ergebnis:"]
    : ["Goal:", "Problem:", "Approach:", "Result:"];
  const query = [
    `Explain project ${currentProject.id} (${currentProject.title}).`,
    "Use the canonical project source first.",
    "Return a short project breakdown with these labels:",
    ...summaryLabels,
    "If some fields are not fully filled in the project source, stay modest and rely on the provided project summary without inventing extra claims.",
    "",
    projectInfo
  ].join('\n');

  askProxy(query)
    .then(data => {
      btn.classList.remove('loading');
      const summary = data && data.answer
        ? data.answer
        : t('summaryUnavailable');
      tooltipBody.innerHTML = renderProjectSummaryContent(summary);
      tooltip.classList.add('show');
    })
    .catch(err => {
      btn.classList.remove('loading');
      tooltipBody.innerHTML = renderProjectSummaryStatus(t('summaryUnavailableNow'));
      tooltip.classList.add('show');
      console.error('AI summary error:', err);
    });
}

function renderProjectModal(p) {
  const embedCfg = projectEmbeds[p.id] || null;
  const useEmbedAsCover = !!(embedCfg && embedCfg.useAsCover);
  const activeImage = currentProjectGallery[currentProjectImageIndex] || p.image || '';
  const activeIsVideo = isVideoMedia(activeImage);
  const activePreviewImage = activeIsVideo ? activeImage : getImmediatePreferredImage(activeImage);
  const prevIdx = (currentProjectIndex - 1 + currentFilteredProjects.length) % currentFilteredProjects.length;
  const nextIdx = (currentProjectIndex + 1) % currentFilteredProjects.length;
  const prevTitle = (currentFilteredProjects[prevIdx] ? localizedProjectTitle(currentFilteredProjects[prevIdx]) : '').split(' - ')[0].trim();
  const nextTitle = (currentFilteredProjects[nextIdx] ? localizedProjectTitle(currentFilteredProjects[nextIdx]) : '').split(' - ')[0].trim();

  document.getElementById('projectModalContent').innerHTML = `
    <button class="pm-close" type="button" onclick="closeProject()" aria-label="${t('closeProject')}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
    <div class="pm-hero">
      ${useEmbedAsCover
        ? `<div class="pm-hero-embed" data-project-embed="${p.id}"></div>`
        : (activeImage ? (
        activeIsVideo
          ? '<video class="pm-hero-video" id="pmHeroVideo" src="'+activeImage+'" playsinline muted loop autoplay controls preload="metadata" onclick="openImageLightbox(this.currentSrc || this.src)"></video>'
          : '<img class="pm-hero-img" id="pmHeroImage" src="'+activePreviewImage+'" data-base-src="'+activeImage+'"'+storyKeyAttr(activeImage)+' alt="'+localizedProjectTitle(p)+'" loading="eager" decoding="async" fetchpriority="high" onclick="openImageLightbox(this.getAttribute(\'data-base-src\') || this.currentSrc || this.src)">'
      ) : '<div class="pm-hero-emoji">'+p.thumbnail+'</div>')}
      <div class="pm-hero-gradient"></div>
      ${activeImage && !useEmbedAsCover ? `
      <div class="pm-hero-controls">
        <div class="pm-hero-left">
          <button class="pm-hero-btn" type="button" onclick="navProjectImage(-1)" aria-label="${t('previousImage')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <div class="pm-image-count" id="pmImageCount">${currentProjectImageIndex + 1} / ${currentProjectGallery.length}</div>
          <button class="pm-hero-btn" type="button" onclick="navProjectImage(1)" aria-label="${t('nextImage')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="pm-expand-btn" onclick="toggleProjectExpanded()">${UI_TEXT.expandLabel}</button>
          <button class="pm-preview-close" id="pmPreviewClose" onclick="closeStoryPreview()">${UI_TEXT.coverLabel}</button>
        </div>
      </div>` : ''}
    </div>
    ${currentProjectGallery.length > 1 ? `
    <div class="pm-gallery">
      ${currentProjectGallery.map((img, i) => `
        <button class="pm-gallery-thumb ${i === currentProjectImageIndex ? 'active' : ''}" onclick="setProjectImage(${i}); openImageLightbox(currentProjectGallery[${i}])" aria-label="${t('viewImageFullscreen').replace('{n}', i + 1)}">
          ${isVideoMedia(img)
            ? `<div class="pm-gallery-video-thumb" role="img" aria-label="${localizedProjectTitle(p) + ' video ' + (i + 1)}"><span class="pm-video-thumb-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 6.5v11l9-5.5-9-5.5z"></path></svg></span><span class="pm-video-thumb-badge">Video</span></div>`
            : `<img src="${getImmediatePreferredImage(img)}" data-base-src="${img}"${storyKeyAttr(img)} alt="${localizedProjectTitle(p) + ' ' + (i + 1)}" loading="lazy" decoding="async" fetchpriority="low">`
          }
          ${currentProjectCaptions[img] ? `<div class="pm-gallery-caption">${currentProjectCaptions[img]}</div>` : ''}
        </button>
      `).join('')}
    </div>` : ''}
    <div class="pm-body">
      <div class="pm-tags" style="display:flex;align-items:center;">
        ${p.categories.map(c => '<span class="pm-tag">'+(catLabels[c]||c)+'</span>').join('')}
      </div>
      <div class="pm-title-row">
        <div class="pm-title">${localizedProjectTitle(p)}</div>
        ${currentProjectGallery.length > 1 ? `<div class="pm-gallery-chip">${UI_TEXT.projectsGallery}</div>` : ''}
      </div>
      <div class="pm-desc">${localizedProjectDescription(p)}</div>
      <div class="pm-ai-wrap">
        <button type="button" class="pm-ai-wizard" id="pmAiWizard" onclick="event.stopPropagation(); getProjectSummary();" title="${t('summarizeTitle')}" aria-label="${t('summarizeTitle')}">
          <span class="pm-ai-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5.2l1.45 3.85 3.85 1.45-3.85 1.45L12 15.8l-1.45-3.85-3.85-1.45 3.85-1.45L12 5.2z"></path>
              <path d="M18.4 5.4l.45 1.15L20 7l-1.15.45-.45 1.15-.45-1.15L16.8 7l1.15-.45.45-1.15z"></path>
            </svg>
          </span>
          <span class="pm-ai-label">${t('summarize')}</span>
        </button>
        <div class="pm-ai-tooltip" id="pmAiTooltip">
          <div class="pm-ai-tooltip-head">
            <div class="pm-ai-tooltip-title">${t('projectSummary')}</div>
            <div class="pm-ai-tooltip-actions">
              <button type="button" class="pm-ai-tooltip-action" id="pmAiTooltipExpand" onclick="toggleProjectSummaryExpanded(event)" title="${t('expand')}" aria-label="${t('expand')}" aria-expanded="false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
              </button>
              <button type="button" class="pm-ai-tooltip-action" onclick="closeProjectSummary(event)" title="${t('close')}" aria-label="${t('close')}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
          <div class="pm-ai-tooltip-body" id="pmAiTooltipBody"></div>
        </div>
      </div>
      <div class="pm-details">
        <div class="pm-detail-row">
          <div class="pm-detail-label">${UI_TEXT.toolsLabel}</div>
          <div class="pm-detail-value">${p.tools.map(t => '<span class="tool-chip">'+t+'</span>').join('')}</div>
        </div>
      </div>
      ${embedCfg && !useEmbedAsCover ? `
      <div class="pm-embed-block">
        <div class="pm-embed-title">${UI_TEXT.tourLabel}</div>
        <div class="pm-embed-host" data-project-embed="${p.id}"></div>
      </div>` : ''}
      ${renderProjectStorySection(p)}
      ${currentFilteredProjects.length > 1 ? `
      <div class="pm-nav">
        <button class="pm-nav-btn" onclick="navProject(-1)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          ${prevTitle}
        </button>
        <button class="pm-nav-btn" onclick="navProject(1)">
          ${nextTitle}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>` : ''}
    </div>`;
  const modal = document.getElementById('projectModalContent');
  if (modal) modal.onscroll = onProjectModalScroll;
  syncProjectImageState();
  applyStoryImageLayout();
  enhanceModalImageQuality();
  attachProjectStoryTrack();
  mountProjectEmbeds(p.id);
}
// --- KEYWORD MAP ---
const keywordMap = {
  "interior":"architecture","design":"architecture","villa":"architecture","office":"architecture",
  "ai":"ai","artificial":"ai","machine":"ai","ml":"ai","neural":"ai","generative":"ai","gpt":"ai","llm":"ai",
  "vr":"vr-ar","ar":"vr-ar","virtual":"vr-ar","augmented":"vr-ar","mixed":"vr-ar","immersive":"vr-ar","metaverse":"vr-ar","quest":"vr-ar","hololens":"vr-ar",
  "architecture":"architecture","architectural":"architecture","building":"architecture","urban":"architecture","residential":"architecture","city":"architecture",
  "unreal":"unreal","ue5":"unreal","unity":"unity",
  "figma":"figma","framer":"framer","webflow":"webflow",
  "comfyui":"comfyui","stable diffusion":"stable-diffusion","midjourney":"midjourney",
  "rhino":"rhino","grasshopper":"grasshopper",
  "react":"react","python":"python","threejs":"threejs",
  "touchdesigner":"touchdesigner","substance":"substance",
  "dashboard":"dashboard","ecommerce":"ecommerce","e-commerce":"ecommerce",
  "mobile":"mobile","banking":"banking",
  "configurator":"configurator","product":"product",
  "gallery":"gallery","visualization":"visualization","archviz":"archviz",
  "workflow":"workflow","pipeline":"pipeline","automation":"automation",
  "simulation":"simulation","training":"training","industrial":"industrial",
  "design system":"design-system","components":"components",
  "chatbot":"chatbot","conversational":"conversational","chat":"chatbot",
  "art":"ai-art","collection":"collection",
  "parametric":"parametric","algorithmic":"algorithmic",
  "spatial":"spatial","hand tracking":"hand-tracking",
  "dark":"dark-mode","luxury":"luxury","fashion":"fashion",
  "masterplan":"masterplan","smart city":"smart-city",
  "audio":"audio","music":"audio","visualizer":"visualizer",
  "shader":"shaders","shaders":"shaders",
  "asset":"asset","texture":"texturing","texturing":"texturing",
  "portfolio":"portfolio","website":"website",
  "innenarchitektur":"architecture","innenraum":"architecture","buro":"architecture","büro":"architecture",
  "wohnraum":"architecture","gewerbe":"architecture","ki":"ai","kunstliche":"ai","künstliche":"ai",
  "begehung":"vr-ar","begehungen":"vr-ar","virtuell":"vr-ar","erweitert":"vr-ar"
};

const catLabels = {"vr-ar":"VR/AR","ai":"AI","architecture":"Interior Design"};
const categoryAliases = {
  "ar-vr": "vr-ar",
  "vr/ar": "vr-ar",
  "ar/vr": "vr-ar",
  "interior-design": "architecture",
  "interior": "architecture"
};
const categoryRoutePaths = {
  "ai": "/ai",
  "vr-ar": "/vr-ar",
  "architecture": "/architecture"
};
const routeCategoryAliases = {
  "/ai": "ai",
  "/vr-ar": "vr-ar",
  "/vr": "vr-ar",
  "/architecture": "architecture",
  "/interior-design": "architecture"
};
const SITE_ORIGIN = "https://fatihgulen.com";
const SEO_DEFAULTS = {
  title: "Fatih Gulen | Interior Designer in Frankfurt am Main",
  description: "Fatih Gulen is an interior designer based in Frankfurt am Main, working on residential and commercial interiors with AI tools and VR/AR visualization.",
  path: "/",
  image: "images/_card/p06.webp",
  imageAlt: "Interior design work by Fatih Gulen"
};
const categorySeoMeta = {
  "ai": {
    title: "AI Projects | Fatih Gulen",
    description: "AI-assisted design workflows, generative visuals, and research projects by interior designer Fatih Gulen."
  },
  "vr-ar": {
    title: "VR/AR Projects | Fatih Gulen",
    description: "VR and AR work by Fatih Gulen, including interactive walkthroughs, Huawei R&D VR prototypes, and AR experiences."
  },
  "architecture": {
    title: "Interior Design Projects | Fatih Gulen",
    description: "Residential, villa, office, and commercial interior design projects by Fatih Gulen, interior designer in Frankfurt am Main."
  }
};

function stripMetaFormatting(text) {
  return String(text || '')
    .replace(/\*\*/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampMetaDescription(text, maxLength = 180) {
  const normalizedText = stripMetaFormatting(text);
  if (normalizedText.length <= maxLength) return normalizedText;
  const clipped = normalizedText.slice(0, maxLength - 1);
  const lastBreak = clipped.lastIndexOf(' ');
  return `${(lastBreak > 72 ? clipped.slice(0, lastBreak) : clipped).trim()}…`;
}

function toAbsoluteSiteUrl(path) {
  const normalizedPath = normalizeImagePath(path || '/');
  try {
    return new URL(normalizedPath.startsWith('/') ? normalizedPath : `/${normalizedPath}`, SITE_ORIGIN).toString();
  } catch (error) {
    return SITE_ORIGIN;
  }
}

function setMetaTagContent(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute('content', value);
}

function setLinkHref(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute('href', value);
}

function getActiveCategoryId() {
  const activePill = document.querySelector('.cat-pill.active');
  return normalizeCategoryId(activePill ? activePill.dataset.cat : '');
}

function buildHomeSeoMeta() {
  return {
    title: isGerman() ? 'Fatih Gulen | Innenarchitekt in Frankfurt am Main' : SEO_DEFAULTS.title,
    description: isGerman()
      ? 'Fatih Gulen ist Innenarchitekt in Frankfurt am Main und gestaltet Wohn- und Gewerbeinnenräume mit KI-Tools und VR/AR-Visualisierung.'
      : SEO_DEFAULTS.description,
    url: toAbsoluteSiteUrl(isGerman() ? '/de/' : SEO_DEFAULTS.path),
    image: toAbsoluteSiteUrl(SEO_DEFAULTS.image),
    imageAlt: isGerman() ? 'Innenarchitektur von Fatih Gulen' : SEO_DEFAULTS.imageAlt
  };
}

function buildCategorySeoMeta(catId) {
  const normalizedCatId = normalizeCategoryId(catId);
  const seoCopyDe = {
    'ai': { title: 'KI-Projekte | Fatih Gulen', description: 'KI-gestützte Design-Workflows, generative Visualisierungen und Forschungsprojekte von Innenarchitekt Fatih Gulen.' },
    'vr-ar': { title: 'VR/AR-Projekte | Fatih Gulen', description: 'VR- und AR-Arbeiten von Fatih Gulen, darunter interaktive Begehungen, VR-Prototypen bei Huawei R&D und AR-Erlebnisse.' },
    'architecture': { title: 'Innenarchitektur-Projekte | Fatih Gulen', description: 'Wohn-, Villa-, Büro- und Gewerbeinnenräume von Fatih Gulen, Innenarchitekt in Frankfurt am Main.' }
  };
  const seoCopy = (isGerman() ? seoCopyDe[normalizedCatId] : categorySeoMeta[normalizedCatId]) || {};
  const fallbackProject = projects.find((project) => Array.isArray(project.categories) && project.categories.includes(normalizedCatId));
  return {
    title: seoCopy.title || `${catLabels[normalizedCatId] || normalizedCatId} ${isGerman() ? 'Projekte' : 'Projects'} | Fatih Gulen`,
    description: seoCopy.description || SEO_DEFAULTS.description,
    url: toAbsoluteSiteUrl(getCategoryPath(normalizedCatId)),
    image: toAbsoluteSiteUrl([getProjectCardImage(fallbackProject), fallbackProject && fallbackProject.image].find((s) => s && !isStoryImage(s)) || SEO_DEFAULTS.image),
    imageAlt: isGerman() ? `${catLabels[normalizedCatId] || normalizedCatId} von Fatih Gulen` : `${catLabels[normalizedCatId] || normalizedCatId} work by Fatih Gulen`
  };
}

function buildProjectSeoMeta(project) {
  const primaryCategory = getProjectPrimaryCategory(project);
  return {
    title: `${stripMetaFormatting(localizedProjectTitle(project))} | Fatih Gulen`,
    description: clampMetaDescription(localizedProjectDescription(project) || SEO_DEFAULTS.description),
    url: toAbsoluteSiteUrl(getProjectSharePath(project)),
    image: toAbsoluteSiteUrl([getProjectCardImage(project), project.image].find((s) => s && !isStoryImage(s)) || SEO_DEFAULTS.image),
    imageAlt: isGerman() ? `${stripMetaFormatting(localizedProjectTitle(project))} von Fatih Gulen` : `${stripMetaFormatting(project.title)} by Fatih Gulen`,
    category: primaryCategory
  };
}

function applySeoMeta(meta) {
  const nextMeta = meta || buildHomeSeoMeta();
  document.title = nextMeta.title;
  setMetaTagContent('meta[name="description"]', nextMeta.description);
  setLinkHref('link[rel="canonical"]', nextMeta.url);
  setMetaTagContent('meta[property="og:locale"]', isGerman() ? 'de_DE' : 'en_US');
  setMetaTagContent('meta[property="og:locale:alternate"]', isGerman() ? 'en_US' : 'de_DE');
  setMetaTagContent('meta[property="og:title"]', nextMeta.title);
  setMetaTagContent('meta[property="og:description"]', nextMeta.description);
  setMetaTagContent('meta[property="og:url"]', nextMeta.url);
  setMetaTagContent('meta[property="og:image"]', nextMeta.image);
  setMetaTagContent('meta[property="og:image:alt"]', nextMeta.imageAlt);
  setMetaTagContent('meta[name="twitter:title"]', nextMeta.title);
  setMetaTagContent('meta[name="twitter:description"]', nextMeta.description);
  setMetaTagContent('meta[name="twitter:image"]', nextMeta.image);
  setMetaTagContent('meta[name="twitter:image:alt"]', nextMeta.imageAlt);
}
// UI text config area: edit these labels from one place.
const UI_TEXT = {
  projectsGallery: "Projects Gallery",
  toolsLabel: "Tools",
  tourLabel: "360 Tour",
  expandLabel: "Expand",
  coverLabel: "Cover"
};

const defaultSuggestedPrompts = [
  "Show interior design projects",
  "What AI tools does he use?",
  "VR/AR experience?",
  "Who is Fatih?",
  "Contact details"
];

const searchPlaceholderOptions = [
  'Try: "Show me villa interior projects"',
  'Try: "Show me office interior design"',
  'Try: "Show me AI workflows with ComfyUI"',
  'Try: "Show me VR walkthroughs in Unreal"',
  'Try: "Show me residential interiors"'
];
const searchPlaceholderOptionsDe = [
  'Z. B.: „Zeig mir Villa-Innenarchitektur“',
  'Z. B.: „Zeig mir Büro-Innenarchitektur“',
  'Z. B.: „Zeig mir KI-Workflows mit ComfyUI“',
  'Z. B.: „Zeig mir VR-Begehungen in Unreal“',
  'Z. B.: „Zeig mir Wohninnenräume“'
];

const categorySuggestedPrompts = {
  "ai": [
    "What AI tools does he use?",
    "Show AI-assisted character creation projects",
    "Show the Adaptive Environment thesis project",
    "How does he use AI in interior design?",
    "Show ComfyUI workflows"
  ],
  "vr-ar": [
    "VR/AR experience?",
    "What was done at Huawei R&D?",
    "Show the Dollvet Unreal Engine walkthrough",
    "Show the Gaze Garden AR project",
    "Which tools did he use for VR?"
  ],
  "architecture": [
    "Show villa interior design projects",
    "Show office interior design",
    "Tell me about his interior design background",
    "Which tools does he use for interior design?",
    "Show commercial interiors like the gym project"
  ]
};

function normalizeCategoryId(catId) {
  const normalized = String(catId || "").trim().toLowerCase();
  return categoryAliases[normalized] || normalized;
}

function getSuggestedPromptsForCategory(catId) {
  const normalizedCatId = normalizeCategoryId(catId);
  return categorySuggestedPrompts[normalizedCatId] || defaultSuggestedPrompts;
}

function renderSuggestedPrompts(catId) {
  const container = document.getElementById("suggestedPrompts");
  if (!container) return;
  const normalizedCatId = normalizeCategoryId(catId);
  const prompts = getSuggestedPromptsForCategory(normalizedCatId);
  const isCategoryMode = Boolean(categorySuggestedPrompts[normalizedCatId]);
  const renderChip = (prompt) => '<button class="suggest-chip" type="button" onclick="usePrompt(this)">' + escapeHtml(localizedPrompt(prompt)) + "</button>";

  container.classList.toggle("category-prompts", isCategoryMode);

  if (!isCategoryMode) {
    container.innerHTML = prompts.map(renderChip).join("");
    return;
  }

  const rows = [prompts.slice(0, 3), prompts.slice(3)];
  container.innerHTML = rows
    .filter((row) => row.length)
    .map((row) => '<div class="suggested-row">' + row.map(renderChip).join("") + "</div>")
    .join("");
}

function getRandomSearchPlaceholder(currentPlaceholder) {
  const current = String(currentPlaceholder || "").trim();
  const options = isGerman() ? searchPlaceholderOptionsDe : searchPlaceholderOptions;
  const pool = options.filter((item) => item !== current);
  const choices = pool.length ? pool : options;
  return choices[Math.floor(Math.random() * choices.length)];
}

function applyRandomSearchPlaceholder(options = {}) {
  const input = document.getElementById("chatInput");
  if (!input) return;
  if (!options.force && input.value.trim()) return;
  input.placeholder = getRandomSearchPlaceholder(input.placeholder);
}

function normalizeRoutePath(pathname) {
  let normalized = String(pathname || "/").trim() || "/";
  normalized = normalized.replace(/\/index\.html$/i, "/");
  if (!normalized.startsWith("/")) normalized = "/" + normalized;
  if (normalized.length > 1) normalized = normalized.replace(/\/+$/, "");
  return normalized || "/";
}

function getProjectFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const queryProjectId = String(params.get("project") || "").trim();
  if (getProjectById(queryProjectId)) return getProjectById(queryProjectId);
  const routePath = normalizeRoutePath(window.location.pathname);
  const projectMatch = routePath.match(/^\/project\/([^/]+)$/i);
  if (!projectMatch) return null;
  return getProjectByRouteSlug(decodeURIComponent(projectMatch[1]));
}

function getCategoryFromLocation(project) {
  const routePath = normalizeRoutePath(window.location.pathname);
  const routeCategory = routeCategoryAliases[routePath];
  if (routeCategory) return routeCategory;
  const params = new URLSearchParams(window.location.search);
  const queryCategory = normalizeCategoryId(params.get("category"));
  return catLabels[queryCategory] ? queryCategory : "";
}

function getCategoryPath(catId) {
  const normalizedCatId = normalizeCategoryId(catId);
  return categoryRoutePaths[normalizedCatId] || "/";
}

function buildUrlForView(options = {}) {
  const project = getProjectById(options.projectId);
  if (project) return getProjectSharePath(project);
  const normalizedCatId = normalizeCategoryId(options.category);
  return normalizedCatId && catLabels[normalizedCatId] ? getCategoryPath(normalizedCatId) : "/";
}

function updateUrlForView(options = {}) {
  if (typeof window === "undefined" || !window.history || typeof window.history.pushState !== "function") return;
  const nextPath = buildUrlForView(options);
  const currentPath = normalizeRoutePath(window.location.pathname);
  const currentSearch = window.location.search || "";
  const alreadySynced = currentPath === nextPath && !currentSearch;
  if (alreadySynced) return;
  const method = options.replace ? "replaceState" : "pushState";
  window.history[method]({
    category: options.category || null,
    projectId: options.projectId || null
  }, "", nextPath);
}

function updateUrlForCategory(catId, options = {}) {
  const normalizedCatId = normalizeCategoryId(catId);
  updateUrlForView({
    category: normalizedCatId,
    replace: Boolean(options.replace),
    projectId: options.projectId || ""
  });
}

function syncViewWithLocation(options = {}) {
  const project = getProjectFromLocation();
  const routeCategory = getCategoryFromLocation(project) || getProjectPrimaryCategory(project);
  const modalOpen = document.getElementById('projectModal')?.classList.contains('open');

  if (routeCategory) {
    applyCategoryFilter(routeCategory, { keepInput: true, replaceUrl: true, skipUrl: true });
  } else {
    resetView({ replaceUrl: true, skipUrl: true });
  }

  if (project) {
    if (!modalOpen || !currentProject || currentProject.id !== project.id) {
      openProject(project.id, { replaceUrl: true });
    } else {
      applySeoMeta(buildProjectSeoMeta(project));
    }
    return;
  }

  if (modalOpen) {
    closeProject({ skipUrl: true });
  }

  if (routeCategory) {
    applySeoMeta(buildCategorySeoMeta(routeCategory));
    if (!options.skipUrl) updateUrlForView({ category: routeCategory, replace: true });
    return;
  }

  applySeoMeta(buildHomeSeoMeta());
  if (!options.skipUrl) updateUrlForView({ replace: true });
}

function normalizeProjectCategories() {
  projects.forEach((project) => {
    const normalized = (Array.isArray(project.categories) ? project.categories : [])
      .map(normalizeCategoryId)
      .filter((category, index, list) => category && catLabels[category] && list.indexOf(category) === index);

    project.categories = normalized;
  });
}

function syncCategoryCounts() {
  document.querySelectorAll('#categories .cat-pill').forEach((pill) => {
    const catId = normalizeCategoryId(pill.dataset.cat);
    const countEl = pill.querySelector('.pill-count');
    if (!countEl) return;
    countEl.textContent = String(filterByCategory(catId).length);
  });
}

// --- SEARCH ---
function searchProjects(query) {
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);
  const scores = {};
  projects.forEach(p => {
    let score = 0;
    const searchable = [...p.categories,...p.tags,...p.tools.map(t=>t.toLowerCase()),p.title.toLowerCase(),p.description.toLowerCase()].join(' ');
    words.forEach(word => {
      if (keywordMap[word]) {
        const mapped = keywordMap[word];
        if (p.categories.includes(mapped)) score += 10;
        if (p.tags.includes(mapped)) score += 8;
        if (p.tools.map(t=>t.toLowerCase()).some(t=>t.includes(mapped))) score += 8;
        if (searchable.includes(mapped)) score += 3;
      }
    });
    for (let i = 0; i < words.length - 1; i++) {
      const bigram = words[i]+' '+words[i+1];
      if (keywordMap[bigram]) {
        const mapped = keywordMap[bigram];
        if (p.tags.includes(mapped)) score += 12;
        if (searchable.includes(mapped)) score += 5;
      }
    }
    words.forEach(word => { if (word.length >= 2 && searchable.includes(word)) score += 2; });
    if (score > 0) scores[p.id] = score;
  });
  return projects.filter(p=>scores[p.id]).sort((a,b)=>(scores[b.id]-scores[a.id])||((b.year||0)-(a.year||0)));
}
function sortByYearDesc(list) {
  return list
    .map((p, i) => [p, i])
    .sort((a, b) => ((b[0].year || 0) - (a[0].year || 0)) || (a[1] - b[1]))
    .map((pair) => pair[0]);
}
function filterByCategory(catId) {
  const normalizedCatId = normalizeCategoryId(catId);
  return sortByYearDesc(projects.filter((p) => p.categories.includes(normalizedCatId)));
}

const aiFallbackFollowups = [
  "Show interior design projects",
  "What AI tools does he use?",
  "VR/AR experience?",
  "Contact details"
];
const AI_ENDPOINT = (window.AI_ENDPOINT && String(window.AI_ENDPOINT).trim())
  ? String(window.AI_ENDPOINT).trim()
  : "https://fatih-portfolio-ai-proxy.fatihgulen-53.workers.dev/api/ask";
const AI_HEALTH_ENDPOINT = (window.AI_HEALTH_ENDPOINT && String(window.AI_HEALTH_ENDPOINT).trim())
  ? String(window.AI_HEALTH_ENDPOINT).trim()
  : (AI_ENDPOINT === "/api/ask"
    ? "/api/ask/health"
    : "");
const AI_SESSION_LIMIT = 15;
const AI_SESSION_ID_KEY = "pm_ai_session_id";
const AI_SESSION_USAGE_KEY = "pm_ai_session_usage_v1";
const aiUnknownFallback = "No exact match was found. Fatih's work is grouped into Interior Design, AI, and VR/AR projects.";
// Names of hidden projects; a live AI answer mentioning any of them is discarded
// in favour of the local, visible-data answer.
let hiddenProjectNameSignals = null; // built lazily (normalizeQuery depends on later consts)
function getHiddenProjectNameSignals() {
  if (hiddenProjectNameSignals) return hiddenProjectNameSignals;
  hiddenProjectNameSignals = allProjects
    .filter((project) => project && project.hidden)
    .map((project) => normalizeQuery(String(project.title || '').split(' - ')[0]))
    .concat(['trim sheet', 'pbr material', 'mid poly', 'badge design', 'bathroom stylized'])
    .filter((name, index, list) => name && name.length >= 3 && list.indexOf(name) === index && name !== '3d materials' && name !== '3d concept');
  return hiddenProjectNameSignals;
}
function mentionsHiddenProject(answer) {
  const normalized = ' ' + normalizeQuery(answer) + ' ';
  return getHiddenProjectNameSignals().some((name) => normalized.includes(' ' + name + ' '));
}
const EXPERIENCE_ANSWER = "Fatih has nearly 5 years of experience as an interior designer: Net Mimarlık, DHK, Huawei R&D (experience and environment design), freelance interior and spatial design, and now NSI GmbH in Aschaffenburg.";
const aiThreshold = 0.58;
let aiKbCache = null;
let aiSessionIdMemory = "";
let aiSessionUsageMemory = null;
const aiProfileLayoutSignals = {
  about: ["who is fatih", "about fatih", "tell me about fatih", "fatih profile", "who is he", "about him", "wer ist fatih", "uber fatih", "erzahl mir von fatih"],
  contact: ["contact", "contact details", "email", "e mail", "mail", "linkedin", "phone", "phone number", "how to reach", "reach fatih", "kontakt", "kontaktdaten", "telefon", "telefonnummer", "erreichen"]
};
const localKbPriorityIntents = new Set();
const inlinePriorityKb = [
  {
    intent: "about_fatih",
    keywords: ["who is fatih", "about fatih", "tell me about fatih", "fatih profile", "who is he"],
    responses: [
      "Fatih Gulen is an interior designer based in Frankfurt am Main, with nearly 5 years of experience: Net Mimarlık, DHK, Huawei R&D, freelance work, and now NSI. He uses AI tools and VR/AR visualization in his design process. German B2, English C1, EU Blue Card."
    ],
    followups: ["Show interior design projects", "What AI tools does he use?", "VR/AR experience?", "Contact details"]
  },
  {
    intent: "contact_info",
    keywords: ["contact", "contact details", "email", "e mail", "mail", "linkedin", "phone", "phone number", "how to reach", "reach fatih"],
    responses: [
      "Fatih can be contacted by email at faatihgulen@gmail.com or on LinkedIn at linkedin.com/in/faatihgulen."
    ],
    followups: ["Who is Fatih?", "Show interior design projects", "What AI tools does he use?", "VR/AR experience?"]
  }
];

const turkishCharMap = {
  "ı": "i",
  "ş": "s",
  "ğ": "g",
  "ü": "u",
  "ö": "o",
  "ç": "c"
};

const navigationalSignals = {
  "ai": ["ai", "artificial intelligence", "comfyui", "generative", "thesis", "ki", "kunstliche intelligenz", "ki thesis", "forschungsprojekt"],
  "vr-ar": ["vr", "ar", "xr", "virtual reality", "augmented", "spatial", "unity", "huawei", "begehung", "begehungen", "virtuelle realitat"],
  "architecture": ["architecture", "interior", "interior design", "archviz", "villa", "residential", "office", "ic mimari", "innenarchitektur", "innenraum", "buro", "wohninnenraume", "gewerbeinnenraume"]
};

function readSessionValue(key) {
  try { return window.sessionStorage.getItem(key); } catch (_) { return null; }
}

function writeSessionValue(key, value) {
  try { window.sessionStorage.setItem(key, value); } catch (_) {}
}

function createAiSessionId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return "pm-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
}

function getAiSessionId() {
  const stored = readSessionValue(AI_SESSION_ID_KEY);
  if (stored) {
    aiSessionIdMemory = stored;
    return stored;
  }
  if (!aiSessionIdMemory) {
    aiSessionIdMemory = createAiSessionId();
    writeSessionValue(AI_SESSION_ID_KEY, aiSessionIdMemory);
  }
  return aiSessionIdMemory;
}

function readAiSessionUsage() {
  const stored = readSessionValue(AI_SESSION_USAGE_KEY);
  if (stored !== null) {
    const parsed = Number.parseInt(stored, 10);
    aiSessionUsageMemory = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    return aiSessionUsageMemory;
  }
  if (aiSessionUsageMemory === null) aiSessionUsageMemory = 0;
  return aiSessionUsageMemory;
}

function writeAiSessionUsage(count) {
  const safeCount = Math.max(0, Number.parseInt(String(count), 10) || 0);
  aiSessionUsageMemory = safeCount;
  writeSessionValue(AI_SESSION_USAGE_KEY, String(safeCount));
}

function reserveAiSessionRequest() {
  const used = readAiSessionUsage();
  const sessionId = getAiSessionId();
  if (used >= AI_SESSION_LIMIT) {
    return {
      allowed: false,
      sessionId,
      used,
      remaining: 0,
      limit: AI_SESSION_LIMIT
    };
  }
  const nextUsed = used + 1;
  writeAiSessionUsage(nextUsed);
  return {
    allowed: true,
    sessionId,
    used: nextUsed,
    remaining: Math.max(0, AI_SESSION_LIMIT - nextUsed),
    limit: AI_SESSION_LIMIT
  };
}

function normalizeQuery(raw) {
  const lower = String(raw || "").toLowerCase().trim();
  const mapped = lower
    .replace(/ß/g, 'ss')
    .replace(/[ışğüöçä]/g, ch => turkishCharMap[ch] || (ch === 'ä' ? 'a' : ch));
  const noPunctuation = mapped.replace(/[^a-z0-9\s]/g, " ");
  return noPunctuation.replace(/\s+/g, " ").trim();
}

function shouldUseProfileAnswerLayout(query) {
  const normalized = normalizeQuery(query);
  if (!normalized) return false;
  return aiProfileLayoutSignals.about.some(signal => normalized.includes(signal)) ||
    aiProfileLayoutSignals.contact.some(signal => normalized.includes(signal));
}

function syncAiAnswerPresentation(query) {
  const answerMain = document.getElementById("aiAnswerMain");
  const profilePanel = document.getElementById("aiProfilePanel");
  const useProfileLayout = shouldUseProfileAnswerLayout(query);
  if (answerMain) answerMain.classList.toggle("profile-mode", useProfileLayout);
  if (profilePanel) profilePanel.hidden = !useProfileLayout;
}

function tokenize(text) {
  return normalizeQuery(text).split(" ").filter(Boolean);
}

function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function stringSimilarity(a, b) {
  if (!a || !b) return 0;
  const distance = levenshteinDistance(a, b);
  return 1 - distance / Math.max(a.length, b.length);
}

function tokenOverlapScore(aTokens, bTokens) {
  if (!aTokens.length || !bTokens.length) return 0;
  const bSet = new Set(bTokens);
  const overlap = aTokens.filter(t => bSet.has(t)).length;
  return overlap / Math.max(aTokens.length, bTokens.length);
}

const projectSuggestionStopWords = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "than", "to", "of", "in", "on", "at", "for", "from", "with", "by",
  "about", "around", "into", "through", "over", "under", "as", "show", "tell", "me", "his", "her", "their", "them",
  "this", "that", "these", "those", "he", "she", "it", "its", "does", "did", "do", "is", "are", "was", "were", "be",
  "being", "been", "what", "which", "who", "how", "when", "where", "why", "can", "could", "would", "should", "will",
  "like", "please", "project", "projects", "case", "study", "studies", "example", "examples", "work", "works",
  "portfolio", "tool", "tools", "used", "use", "using"
]);
const projectSuggestionIgnoreSignals = [
  "who is fatih",
  "contact details",
  "how many years of experience",
  "what roles is he looking for",
  "where is he based",
  "phone number",
  "linkedin profile",
  "resume",
  "cv",
  "what ai tools does he use",
  "vr ar experience"
];
const projectSuggestionContextSignals = [
  "project", "projects", "case study", "case studies", "visualization", "render", "renders", "dashboard", "mobile",
  "character", "comfyui", "interior", "archviz", "design system", "simulation", "spatial", "xr", "asset", "assets",
  "materials", "texture", "textures", "product", "car", "automotive", "ev", "unity", "huawei", "concept",
  "sculpture", "workflow", "pipeline", "marketing visuals", "diffusion", "portfolio website"
];
const projectSuggestionCategoryTokens = new Set(["ai", "vr", "ar", "xr", "architecture", "interior", "design"]);
const projectSuggestionEntries = projects.map(buildProjectSuggestionEntry);
const projectSuggestionTokenFrequency = buildProjectSuggestionTokenFrequency(projectSuggestionEntries);

function collectProjectSuggestionTokens(value) {
  return tokenize(value).filter((token) => {
    if (!token || projectSuggestionStopWords.has(token)) return false;
    return token.length > 1 || token === "ai";
  });
}

function buildProjectSuggestionPhrases(tokens, minSize = 2, maxSize = 3) {
  const phrases = [];
  for (let size = minSize; size <= maxSize; size += 1) {
    for (let i = 0; i <= tokens.length - size; i += 1) {
      phrases.push(tokens.slice(i, i + size).join(" "));
    }
  }
  return Array.from(new Set(phrases));
}

function buildProjectSuggestionEntry(project) {
  const titleText = normalizeQuery(project.title);
  const descriptionText = normalizeQuery(project.description);
  const tagTexts = (Array.isArray(project.tags) ? project.tags : []).map(normalizeQuery).filter(Boolean);
  const toolTexts = (Array.isArray(project.tools) ? project.tools : []).map(normalizeQuery).filter(Boolean);
  const categoryTexts = (Array.isArray(project.categories) ? project.categories : [])
    .map((catId) => normalizeQuery(catLabels[catId] || catId))
    .filter(Boolean);

  return {
    project,
    titleText,
    descriptionText,
    tagTexts,
    toolTexts,
    categoryTexts,
    titleTokens: Array.from(new Set(collectProjectSuggestionTokens(project.title))),
    descriptionTokens: Array.from(new Set(collectProjectSuggestionTokens(project.description))),
    tagTokens: Array.from(new Set(tagTexts.flatMap((text) => collectProjectSuggestionTokens(text)))),
    toolTokens: Array.from(new Set(toolTexts.flatMap((text) => collectProjectSuggestionTokens(text)))),
    categoryTokens: Array.from(new Set(categoryTexts.flatMap((text) => collectProjectSuggestionTokens(text)))),
    signatureTokens: []
  };
}

function buildProjectSuggestionTokenFrequency(entries) {
  const frequency = {};
  entries.forEach((entry) => {
    const signatureTokens = Array.from(new Set([
      ...entry.titleTokens,
      ...entry.tagTokens,
      ...entry.toolTokens
    ]));
    entry.signatureTokens = signatureTokens;
    signatureTokens.forEach((token) => {
      frequency[token] = (frequency[token] || 0) + 1;
    });
  });
  return frequency;
}

function getProjectSuggestionSpecificity(token) {
  const frequency = projectSuggestionTokenFrequency[token] || 1;
  if (projectSuggestionCategoryTokens.has(token)) return 0.28;
  if (frequency <= 1) return 1;
  if (frequency === 2) return 0.82;
  if (frequency === 3) return 0.62;
  if (frequency === 4) return 0.45;
  return 0.3;
}

function hasProjectSuggestionContext(normalizedQuery) {
  return projectSuggestionContextSignals.some((signal) => normalizedQuery.includes(signal));
}

function shouldSkipProjectSuggestionQuery(query) {
  const normalizedQuery = normalizeQuery(query);
  if (!normalizedQuery) return true;
  const hasIgnoreSignal = projectSuggestionIgnoreSignals.some((signal) => normalizedQuery.includes(signal));
  if (!hasIgnoreSignal) return false;
  return !hasProjectSuggestionContext(normalizedQuery);
}

function scoreProjectSuggestion(queryTokens, queryPhrases, entry) {
  let score = 0;
  let exactTitle = false;
  let matchedTitleTokens = 0;
  let matchedTagTokens = 0;
  let matchedToolTokens = 0;
  let matchedDescriptionTokens = 0;
  let matchedCategoryTokens = 0;
  let matchedPhrases = 0;
  let matchedRareTokens = 0;
  const matchedQueryTokens = new Set();
  const compactQuery = queryTokens.join(" ");

  if (queryTokens.length >= 2 && compactQuery.length >= 6) {
    if (compactQuery === entry.titleText) {
      score += 96;
      exactTitle = true;
    } else if (entry.titleText.includes(compactQuery) || compactQuery.includes(entry.titleText)) {
      score += 72;
      exactTitle = true;
    }
  }

  queryPhrases.forEach((phrase) => {
    if (phrase.length < 5) return;
    if (entry.titleText.includes(phrase)) {
      score += 24;
      matchedPhrases += 1;
      return;
    }
    if (entry.tagTexts.some((tag) => tag.includes(phrase))) {
      score += 20;
      matchedPhrases += 1;
      return;
    }
    if (entry.toolTexts.some((tool) => tool.includes(phrase))) {
      score += 17;
      matchedPhrases += 1;
      return;
    }
    if (entry.descriptionText.includes(phrase)) {
      score += 10;
      matchedPhrases += 1;
    }
  });

  queryTokens.forEach((token) => {
    const specificity = getProjectSuggestionSpecificity(token);
    const rareHit = specificity >= 0.82;
    if (entry.titleTokens.includes(token)) {
      score += Math.round(12 + (16 * specificity));
      matchedTitleTokens += 1;
      matchedQueryTokens.add(token);
      if (rareHit) matchedRareTokens += 1;
      return;
    }
    if (entry.tagTokens.includes(token)) {
      score += Math.round(9 + (14 * specificity));
      matchedTagTokens += 1;
      matchedQueryTokens.add(token);
      if (rareHit) matchedRareTokens += 1;
      return;
    }
    if (entry.toolTokens.includes(token)) {
      score += Math.round(8 + (12 * specificity));
      matchedToolTokens += 1;
      matchedQueryTokens.add(token);
      if (rareHit) matchedRareTokens += 1;
      return;
    }
    if (entry.descriptionTokens.includes(token)) {
      score += Math.round(4 + (7 * specificity));
      matchedDescriptionTokens += 1;
      matchedQueryTokens.add(token);
      return;
    }
    if (entry.categoryTokens.includes(token)) {
      score += Math.round(2 + (3 * specificity));
      matchedCategoryTokens += 1;
      matchedQueryTokens.add(token);
    }
  });

  if (matchedTitleTokens && matchedTagTokens) score += 10;
  if (matchedTagTokens && matchedToolTokens) score += 6;

  return {
    score,
    exactTitle,
    matchedTitleTokens,
    matchedTagTokens,
    matchedToolTokens,
    matchedDescriptionTokens,
    matchedCategoryTokens,
    matchedPhrases,
    matchedRareTokens,
    coverage: matchedQueryTokens.size / Math.max(queryTokens.length, 1)
  };
}

function findRelatedProjectForAiAnswer(query) {
  if (shouldSkipProjectSuggestionQuery(query)) return null;

  const queryTokens = Array.from(new Set(collectProjectSuggestionTokens(query)));
  if (!queryTokens.length) return null;

  const normalizedQuery = normalizeQuery(query);
  const queryPhrases = buildProjectSuggestionPhrases(queryTokens);
  const focusedTokens = queryTokens.filter((token) => !projectSuggestionCategoryTokens.has(token));
  const broadCategoryQuery = focusedTokens.length <= 1 && hasProjectSuggestionContext(normalizedQuery);
  const ranked = projectSuggestionEntries
    .map((entry) => ({
      entry,
      ...scoreProjectSuggestion(queryTokens, queryPhrases, entry)
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) return null;

  const best = ranked[0];
  const secondScore = ranked[1] ? ranked[1].score : 0;
  const hasSpecificEvidence = best.exactTitle ||
    best.matchedRareTokens > 0 ||
    best.matchedTitleTokens > 0 ||
    best.matchedPhrases > 0 ||
    best.matchedToolTokens > 0;
  const clearLead = !ranked[1] || best.score >= secondScore + 12 || best.score >= Math.round(secondScore * 1.24);
  const enoughCoverage = best.exactTitle || best.coverage >= 0.45 || best.matchedPhrases > 0;
  const minimumScore = best.exactTitle ? 30 : 36;

  if (best.score < minimumScore) return null;
  if (!hasSpecificEvidence) return null;
  if (!enoughCoverage) return null;
  if (!clearLead) return null;
  if (broadCategoryQuery && !best.exactTitle && best.matchedRareTokens === 0 && best.matchedPhrases === 0) return null;

  return best.entry.project;
}

async function loadAiKb() {
  if (aiKbCache) return aiKbCache;
  const res = await fetch("/data/ai_kb.json", { cache: "no-store" });
  if (!res.ok) throw new Error("KB load failed");
  aiKbCache = await res.json();
  return aiKbCache;
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function joinReadableList(items) {
  const safeItems = (Array.isArray(items) ? items : []).filter(Boolean);
  if (!safeItems.length) return "";
  if (safeItems.length === 1) return safeItems[0];
  if (safeItems.length === 2) return safeItems[0] + " and " + safeItems[1];
  return safeItems.slice(0, -1).join(", ") + ", and " + safeItems[safeItems.length - 1];
}

function isProjectBrowseQuery(query, navCategory) {
  const q = normalizeQuery(query);
  if (!navCategory || !q) return false;
  return q.includes("show") ||
    q.includes("zeig") ||
    q.includes("projekt") ||
    q.includes("project") ||
    q.includes("projects") ||
    q.includes("example") ||
    q.includes("examples") ||
    q.includes("work") ||
    q.includes("works") ||
    q.includes("portfolio");
}

function getCategoryBrowseFollowups(catId) {
  if (catId === "vr-ar") {
    return ["What was done at Huawei R&D?", "Show interior design projects", "What AI tools does he use?", "Contact details"];
  }
  if (catId === "ai") {
    return ["How does he use AI in interior design?", "Show interior design projects", "VR/AR experience?", "Contact details"];
  }
  if (catId === "architecture") {
    return ["Where did he study?", "What AI tools does he use?", "VR/AR experience?", "Contact details"];
  }
  return aiFallbackFollowups;
}

function buildCategoryBrowseAnswer(catId) {
  if (isGerman()) {
    const matchesDe = filterByCategory(catId);
    if (!matchesDe.length) return null;
    const titlesDe = matchesDe.slice(0, 4).map((project) => localizedProjectTitle(project));
    const labelDe = catLabels[catId] || catId;
    return {
      answer: `${labelDe}-Projekte sind unter anderem ${titlesDe.join(", ")}.`,
      followups: aiFallbackFollowupsDe
    };
  }
  const matches = filterByCategory(catId);
  if (!matches.length) return null;
  const featured = matches.slice(0, 4);
  const titles = featured.map(p => p.title);
  const tools = Array.from(new Set(featured.flatMap(p => Array.isArray(p.tools) ? p.tools : []))).slice(0, 5);

  let answer = "";
  if (catId === "vr-ar") {
    answer = `VR/AR projects include ${joinReadableList(titles)}. This covers VR prototyping at Huawei R&D, an Unreal Engine walkthrough for a villa-office, and a TikTok AR effect.`;
  } else if (catId === "ai") {
    answer = `AI projects include ${joinReadableList(titles)}. They cover ComfyUI workflows, AI-assisted concept work, and the Adaptive Environment research.`;
  } else if (catId === "architecture") {
    answer = `Interior design projects include ${joinReadableList(titles)}. They cover villas, offices, residential, and commercial spaces.`;
  } else {
    answer = `${catLabels[catId] || catId} projects include ${joinReadableList(titles)}.`;
  }

  if (tools.length) {
    answer += ` Common tools here include ${joinReadableList(tools)}.`;
  }

  return {
    answer,
    followups: getCategoryBrowseFollowups(catId)
  };
}

function isGreetingQuery(query) {
  const q = normalizeQuery(query);
  return ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"].includes(q);
}


const aiFallbackFollowupsDe = [
  "Innenarchitektur-Projekte zeigen",
  "Welche KI-Tools nutzt er?",
  "VR/AR-Erfahrung?",
  "Kontaktdaten"
];
function localizedFollowups(list) {
  const safe = Array.isArray(list) && list.length ? list : aiFallbackFollowups;
  return isGerman() ? safe.map(localizedPrompt) : safe;
}
function getGermanLocalAnswer(query) {
  const q = normalizeQuery(canonicalPrompt(query));
  const totalProjects = projects.length;
  const counts = {
    architecture: filterByCategory("architecture").length,
    ai: filterByCategory("ai").length,
    "vr-ar": filterByCategory("vr-ar").length
  };
  const followups = aiFallbackFollowupsDe;
  if (["hi", "hello", "hey", "hallo", "guten morgen", "guten tag", "guten abend"].includes(q) || isGreetingQuery(q)) {
    return { answer: `Fatih Gulen ist Innenarchitekt in Frankfurt am Main. Die Website zeigt ${totalProjects} Projekte aus Innenarchitektur, KI und VR/AR.`, followups };
  }
  if (q.includes("who is fatih") || q.includes("about fatih") || q.includes("wer ist fatih") || q.includes("uber fatih") || q.includes("tell me about")) {
    return { answer: "Fatih Gulen ist Innenarchitekt in Frankfurt am Main mit fast 5 Jahren Erfahrung: Net Mimarlık, DHK, Huawei R&D, freiberufliche Arbeit und heute NSI. Er nutzt KI-Tools und VR/AR-Visualisierung in seinem Designprozess. Deutsch B2, Englisch C1, Blaue Karte EU.", followups };
  }
  if (q.includes("contact") || q.includes("kontakt") || q.includes("email") || q.includes("linkedin") || q.includes("phone") || q.includes("telefon")) {
    return { answer: "Fatih ist per E-Mail unter faatihgulen@gmail.com und auf LinkedIn unter linkedin.com/in/faatihgulen erreichbar.", followups: ["Wer ist Fatih?", "Innenarchitektur-Projekte zeigen", "Welche KI-Tools nutzt er?", "VR/AR-Erfahrung?"] };
  }
  if (q.includes("years of experience") || q.includes("how many years") || q.includes("jahre erfahrung") || q.includes("erfahrung")) {
    return { answer: "Fatih hat fast 5 Jahre Erfahrung als Innenarchitekt: Net Mimarlık, DHK, Huawei R&D (Experience- und Environment-Design), freiberufliche Innenarchitektur und Raumgestaltung und heute NSI GmbH in Aschaffenburg.", followups };
  }
  if (q.includes("where did he study") || q.includes("wo hat er studiert") || q.includes("education") || q.includes("studium") || q.includes("universitat")) {
    return { answer: "Fatih hat einen B.A. in Innenarchitektur von der Mimar Sinan Fine Arts University in Istanbul (2017–2022) und einen M.A. in New Media Design von der University of Europe in Berlin (2023–2024).", followups };
  }
  if (q.includes("ai tools") || q.includes("ki tools") || q.includes("comfyui") || q.includes("how does he use ai") || q.includes("wie nutzt er ki")) {
    return { answer: "Fatih nutzt ComfyUI-Workflows (mit Flux, ControlNet und LoRA), Midjourney und Wan AI für Image-to-Video. In seiner Designarbeit hilft KI, Konzepte und visuelle Optionen schnell zu erkunden, bevor sie von Hand verfeinert werden.", followups: ["KI-Projekte zeigen", "Innenarchitektur-Projekte zeigen", "VR/AR-Erfahrung?", "Kontaktdaten"] };
  }
  if (q.includes("vr") || q.includes("huawei") || q.includes("begehung")) {
    return { answer: "Fatihs VR/AR-Arbeit umfasst VR-Spielprototypen bei Huawei R&D (Unity), das Villa-Büro Dollvet in der Unreal Engine, wo der Kunde Farben, Objekte und Licht erkunden und ändern konnte, sein Adaptive-Environment-Spiel in Unity und den Gaze-Garden-AR-Effekt für TikTok.", followups };
  }
  if (q.includes("projects") || q.includes("projekte") || q.includes("categories") || q.includes("kategorien")) {
    return { answer: `Es gibt ${totalProjects} Projekte: Innenarchitektur (${counts.architecture}), KI (${counts.ai}) und VR/AR (${counts["vr-ar"]}). Einige Projekte gehören zu mehreren Kategorien.`, followups };
  }
  const navCategory = detectNavigationalCategory(canonicalPrompt(query));
  if (navCategory) {
    const titles = filterByCategory(navCategory).slice(0, 4).map((project) => localizedProjectTitle(project));
    const label = catLabels[navCategory] || navCategory;
    return { answer: `${label}-Projekte sind unter anderem ${titles.join(", ")}.`, followups };
  }
  return { answer: "Kein genauer Treffer gefunden. Fatihs Arbeiten sind in Innenarchitektur, KI und VR/AR gegliedert.", followups };
}

function getSiteGroundedAnswer(query) {
  if (isGerman()) return getGermanLocalAnswer(query);
  const q = normalizeQuery(query);
  const totalProjects = Array.isArray(projects) ? projects.length : 0;
  const categoryCount = {
    "architecture": filterByCategory("architecture").length,
    "ai": filterByCategory("ai").length,
    "vr-ar": filterByCategory("vr-ar").length
  };

  if (isGreetingQuery(q)) {
    return {
      answer: `Fatih Gulen is an interior designer in Frankfurt am Main. The site shows ${totalProjects} projects across Interior Design, AI, and VR/AR.`,
      followups: ["Show interior design projects", "What AI tools does he use?", "VR/AR experience?", "Who is Fatih?"]
    };
  }

  if (q.includes("projects") || q.includes("portfolio") || q.includes("categories")) {
    return {
      answer: `There are ${totalProjects} projects: Interior Design (${categoryCount["architecture"]}), AI (${categoryCount["ai"]}), and VR/AR (${categoryCount["vr-ar"]}). Some projects belong to more than one category.`,
      followups: ["Show interior design projects", "Show AI projects", "Show VR/AR projects", "Contact details"]
    };
  }

  if (
    q.includes("years of experience") ||
    q.includes("how many years") ||
    q.includes("experience years")
  ) {
    return {
      answer: EXPERIENCE_ANSWER,
      followups: ["Show interior design projects", "What AI tools does he use?", "Who is Fatih?", "Contact details"]
    };
  }

  return {
    answer: aiUnknownFallback,
    followups: aiFallbackFollowups
  };
}

function getQueryAwareFallback(query, reason) {
  if (isGerman()) return getGermanLocalAnswer(query);
  const q = normalizeQuery(query);
  const navCategory = detectNavigationalCategory(query);
  const matches = searchProjects(query).slice(0, 3);

  if (
    q.includes("years of experience") ||
    q.includes("how many years") ||
    q.includes("experience years")
  ) {
    return {
      answer: EXPERIENCE_ANSWER,
      followups: ["Show interior design projects", "What AI tools does he use?", "Who is Fatih?", "Contact details"]
    };
  }

  if (navCategory) {
    const categoryAnswer = buildCategoryBrowseAnswer(navCategory);
    if (categoryAnswer) {
      return {
        answer: categoryAnswer.answer,
        followups: categoryAnswer.followups
      };
    }
  }

  if (matches.length) {
    return {
      answer: `Based on your query, relevant projects include ${matches.map(p => p.title).join(", ")}.`,
      followups: ["Show these projects", "Show related categories", "What tools does he use?", "Contact details"]
    };
  }

  return getSiteGroundedAnswer(query);
}

function getLiveAiUnavailableAnswer(reason) {
  if (isGerman()) {
    return {
      answer: reason === "rate_limited"
        ? "Der Live-KI-Dienst ist vorübergehend ausgelastet. Bitte versuchen Sie es gleich noch einmal."
        : "Der Live-KI-Dienst ist derzeit nicht verfügbar. Bitte versuchen Sie es in Kürze noch einmal.",
      followups: aiFallbackFollowupsDe
    };
  }
  if (reason === "auth_invalid") {
    return {
      answer: "The live AI service is currently unavailable because the current OpenAI model or API access is rejecting requests. Please check the Worker's OpenAI project access and try again.",
      followups: ["Who is Fatih?", "What tools does he use?", "Show VR projects", "Contact details"]
    };
  }

  if (reason === "model_unavailable") {
    return {
      answer: "The live AI service is currently unavailable because the configured OpenAI model is not available to this API project. Please check the Worker's model setting and project model access.",
      followups: ["Who is Fatih?", "What tools does he use?", "Show VR projects", "Contact details"]
    };
  }

  if (reason === "rate_limited") {
    return {
      answer: "The live AI service is temporarily rate-limited. Please try again in a moment.",
      followups: aiFallbackFollowups
    };
  }

  return {
    answer: "The live AI service is currently unavailable. Please try again shortly.",
    followups: aiFallbackFollowups
  };
}

function matchKbIntent(query, kb) {
  const normalizedQuery = normalizeQuery(query);
  const queryTokens = tokenize(query);
  let best = null;

  kb.forEach(entry => {
    const keywords = Array.isArray(entry.keywords) ? entry.keywords : [];
    let bestEntryScore = 0;
    let matchedByIncludes = false;

    keywords.forEach(rawKeyword => {
      const keyword = normalizeQuery(rawKeyword);
      if (!keyword) return;

      if (normalizedQuery.includes(keyword) || keyword.includes(normalizedQuery)) {
        matchedByIncludes = true;
        const includesScore = Math.max(
          keyword.length / Math.max(normalizedQuery.length || 1, 1),
          normalizedQuery.length / Math.max(keyword.length || 1, 1)
        );
        bestEntryScore = Math.max(bestEntryScore, 0.82 + Math.min(0.18, includesScore * 0.18));
        return;
      }

      const keywordTokens = tokenize(keyword);
      const overlap = tokenOverlapScore(queryTokens, keywordTokens);
      const fuzzy = stringSimilarity(normalizedQuery, keyword);
      const score = (overlap * 0.6) + (fuzzy * 0.4);
      bestEntryScore = Math.max(bestEntryScore, score);
    });

    if (!best || bestEntryScore > best.score) {
      best = {
        entry: entry,
        score: bestEntryScore,
        isConfident: matchedByIncludes || bestEntryScore >= aiThreshold
      };
    }
  });

  if (!best || !best.isConfident) return null;
  return best;
}

function queryHasSignal(normalizedQuery, normalizedSignal) {
  if (!normalizedQuery || !normalizedSignal) return false;
  return (` ${normalizedQuery} `).includes(` ${normalizedSignal} `);
}

function detectNavigationalCategory(query) {
  const normalized = normalizeQuery(query);
  let winner = null;
  let bestScore = 0;

  Object.keys(navigationalSignals).forEach(catId => {
    const signals = navigationalSignals[catId];
    let score = 0;
    signals.forEach(signal => {
      const normalizedSignal = normalizeQuery(signal);
      if (queryHasSignal(normalized, normalizedSignal)) score += normalizedSignal.length > 2 ? 2 : 1;
    });
    if (score > bestScore) {
      bestScore = score;
      winner = catId;
    }
  });

  return bestScore > 0 ? winner : null;
}

function shouldPreferLocalKbMatch(match) {
  const intent = match && match.entry && typeof match.entry.intent === "string"
    ? match.entry.intent
    : "";
  return localKbPriorityIntents.has(intent);
}

function revealAnswerContainer() {
  const container = document.getElementById("aiAnswerContainer");
  if (!container) return;
  container.hidden = false;
  requestAnimationFrame(() => container.classList.add("visible"));
  container.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setAnswerLoading(query) {
  revealAnswerContainer();
  const asked = document.getElementById("aiAsked");
  const answerText = document.getElementById("aiAnswerText");
  const followups = document.getElementById("aiFollowupChips");
  syncAiAnswerPresentation(query);
  if (asked) asked.innerHTML = escapeHtml(t('youAsked')) + ' <strong>' + escapeHtml(query) + "</strong>";
  if (answerText) {
    answerText.classList.add("loading");
    answerText.textContent = t('thinking');
  }
  if (followups) followups.innerHTML = "";
  renderAiRelatedProject(null);
}

function typeAnswerText(text) {
  const answerText = document.getElementById("aiAnswerText");
  if (!answerText) return;
  answerText.classList.remove("loading");
  answerText.textContent = "";
  const finalText = String(text || "").trim();
  if (!finalText) return;
  const stepMs = 8;
  let i = 0;
  const timer = setInterval(() => {
    i += 3;
    answerText.textContent = finalText.slice(0, i);
    if (i >= finalText.length) clearInterval(timer);
  }, stepMs);
}

function renderFollowups(questions) {
  const followups = document.getElementById("aiFollowupChips");
  if (!followups) return;
  const safeList = localizedFollowups(questions).slice(0, 4);
  followups.innerHTML = safeList
    .map(q => '<button class="ai-followup-chip" onclick="askFollowUp(\'' + escapeJs(q) + '\')">' + escapeHtml(q) + "</button>")
    .join("");
}

function renderAiRelatedProject(project) {
  const host = document.getElementById("aiRelatedProject");
  if (!host) return;

  if (!project) {
    host.hidden = true;
    host.innerHTML = "";
    return;
  }

  const projectImage = getProjectCardImage(project);
  const projectCategories = (Array.isArray(project.categories) ? project.categories : [])
    .map((catId) => catLabels[catId] || catId)
    .filter(Boolean)
    .join(" · ");
  const description = String(localizedProjectDescription(project) || "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .trim();
  const shortDescription = description.length > 140 ? description.slice(0, 137).trimEnd() + "..." : description;

  host.hidden = false;
  host.innerHTML =
    '<div class="ai-related-project-label">' + escapeHtml(t('relatedProject')) + '</div>' +
    '<button type="button" class="ai-related-project-card" onclick="openProject(\'' + escapeJs(project.id) + '\')">' +
      (projectImage
        ? '<span class="ai-related-project-thumb"><img src="' + escapeHtml(getImmediatePreferredImage(projectImage)) + '"' + storyKeyAttr(projectImage) + ' alt="' + escapeHtml(localizedProjectTitle(project)) + '" loading="lazy" decoding="async"></span>'
        : '<span class="ai-related-project-thumb">Project</span>') +
      '<span class="ai-related-project-meta">' +
        '<span class="ai-related-project-title">' + escapeHtml(t('relatedQuestion')) + '</span>' +
        '<span class="ai-related-project-name">' + escapeHtml(localizedProjectTitle(project)) + '</span>' +
        (projectCategories ? '<span class="ai-related-project-cats">' + escapeHtml(projectCategories) + '</span>' : '') +
        (shortDescription ? '<span class="ai-related-project-desc">' + escapeHtml(shortDescription) + '</span>' : '') +
      '</span>' +
      '<span class="ai-related-project-action">' + escapeHtml(t('openProject')) + '</span>' +
    '</button>';
}

function renderAiAnswer(query, answer, suggestions) {
  const heading = document.getElementById("aiAnswerHeading");
  const asked = document.getElementById("aiAsked");
  syncAiAnswerPresentation(query);
  if (asked) asked.innerHTML = escapeHtml(t('youAsked')) + ' <strong>' + escapeHtml(query) + "</strong>";
  typeAnswerText(answer);
  renderAiRelatedProject(findRelatedProjectForAiAnswer(query));
  renderFollowups(suggestions);
  if (heading) heading.focus({ preventScroll: true });
}

function normalizeAiAnswerTone(answer) {
  let text = String(answer || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .trim();

  if (!text) return text;

  const directRewrites = [
    [/\bYou can contact Fatih Gulen at\b/gi, "Fatih Gulen can be contacted at"],
    [/\bYou can contact Fatih at\b/gi, "Fatih can be contacted at"],
    [/\bYou can reach Fatih at\b/gi, "Fatih can be reached at"],
    [/\bYou can also connect with him on LinkedIn at\b/gi, "He is also available on LinkedIn at"],
    [/\bYou can browse by category or ask in natural language to find work related to\b/gi, "The work can be explored by category, including"],
    [/\bIf you want to see AI plus design integration, the AI section is the most relevant category\.?/gi, "The AI section is the strongest match for AI plus design integration."],
    [/^Hi\.\s*I can help you explore this portfolio\.\s*/i, ""],
    [/^Hi\.\s*I can help you explore portfolio projects across /i, "Fatih's work covers "],
    [/^I can help with portfolio topics like /i, "Fatih's work covers topics such as "],
    [/\bYou can ask about\b/gi, "Relevant areas here include"],
    [/\bYou can ask for\b/gi, "Relevant areas here include"]
  ];

  directRewrites.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });

  const assistantStyleSentence = [
    /^(?:if you(?:'d| would)? like|if you want|if needed|let me know|feel free to ask|just ask)\b/i,
    /^(?:i can also|i can help|i can walk through|i can break down|i can show|i can share)\b/i,
    /^(?:istersen|dilersen|yardimci olabilirim|yardımcı olabilirim)\b/i
  ];

  const paragraphs = text
    .split(/\n{2,}/)
    .map((paragraph) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("-")) return trimmed;

      const sentences = trimmed.match(/[^.!?]+[.!?]?/g) || [trimmed];
      const kept = sentences
        .map((sentence) => sentence.trim())
        .filter(Boolean)
        .filter((sentence) => !assistantStyleSentence.some((pattern) => pattern.test(sentence)));

      return kept.join(" ").trim();
    })
    .filter(Boolean);

  return paragraphs
    .join("\n\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slightlyExpandAnswer(answer) {
  const text = normalizeAiAnswerTone(answer);
  if (!text) return text;
  return text;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJs(value) {
  return String(value || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

let aiServiceState = 'pending';
function syncAiStatusText() {
  const dot = document.getElementById("aiStatusDot");
  const text = document.getElementById("aiStatusText");
  const link = document.getElementById("aiStatusLink");
  if (!dot || !text || !link) return;
  dot.classList.toggle("pending", aiServiceState === 'pending');
  dot.classList.toggle("offline", aiServiceState === 'offline');
  if (aiServiceState === 'online') {
    text.textContent = t('aiOnline');
    link.title = t('aiOnlineTitle');
  } else if (aiServiceState === 'offline') {
    text.textContent = t('aiOffline');
    link.title = t('aiOfflineTitle');
  } else {
    text.textContent = t('aiChecking');
    link.title = t('aiCheckingTitle');
  }
}
function setAiServiceStatus(isOnline) {
  aiServiceState = isOnline ? 'online' : 'offline';
  syncAiStatusText();
}
function setAiServiceStatusPending() {
  aiServiceState = 'pending';
  syncAiStatusText();
}

async function askProxy(query, options = {}) {
  const isStatusPing = Boolean(options && options.isStatusPing);
  const sessionId = !isStatusPing
    ? String((options && options.sessionId) || getAiSessionId()).trim()
    : "";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  const language = getSiteLanguage();
  const localizedQuery = (!isStatusPing && language === 'de')
    ? 'Bitte antworte auf Deutsch.\n\n' + query
    : query;
  const res = await fetch(AI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(
      sessionId
        ? { query: localizedQuery, sessionId: sessionId, language: language }
        : { query: localizedQuery, language: language }
    ),
    cache: "no-store",
    signal: controller.signal
  }).finally(() => clearTimeout(timeout));
  if (!res.ok) {
    let payload = null;
    try { payload = await res.json(); } catch (_) {}
    const err = new Error("Proxy request failed");
    err.status = res.status;
    err.payload = payload;
    throw err;
  }
  const data = await res.json();
  return {
    answer: (data && typeof data.answer === "string") ? data.answer.trim() : "",
    fallback: Boolean(data && data.fallback),
    reason: data && data.reason ? String(data.reason) : "",
    upstream_status: data && data.upstream_status ? Number(data.upstream_status) : 0
  };
}

let aiStatusTimer = null;
async function refreshAiServiceStatus() {
  try {
    if (AI_HEALTH_ENDPOINT === "/api/ask/health" || AI_HEALTH_ENDPOINT.endsWith("/api/ask/health")) {
      const res = await fetch(AI_HEALTH_ENDPOINT, { cache: "no-store" });
      if (!res.ok) throw new Error("Health request failed");
      const data = await res.json();
      setAiServiceStatus(Boolean(data && data.ok));
      return;
    }

    const ping = await askProxy("__status_ping__", { isStatusPing: true });
    const isOnline = Boolean(ping.answer);
    setAiServiceStatus(isOnline);
  } catch (_) {
    setAiServiceStatus(false);
  }
}

function initAiServiceStatus() {
  setAiServiceStatusPending();
  refreshAiServiceStatus();
  if (aiStatusTimer) clearInterval(aiStatusTimer);
  aiStatusTimer = setInterval(refreshAiServiceStatus, 120000);
}

let aiStatusBooted = false;
function scheduleAiServiceStatusInit() {
  const boot = () => {
    if (aiStatusBooted) return;
    aiStatusBooted = true;
    initAiServiceStatus();
  };
  const bootSelectors = '#chatInput, #submitBtn, .suggest-chip, .ai-followup-chip, #pmAiWizard';
  const earlyBoot = (event) => {
    const target = event && event.target && typeof event.target.closest === 'function'
      ? event.target.closest(bootSelectors)
      : null;
    if (!target) return;
    window.removeEventListener('pointerdown', earlyBoot);
    window.removeEventListener('keydown', earlyBoot);
    window.removeEventListener('touchstart', earlyBoot);
    document.removeEventListener('focusin', earlyBoot);
    boot();
  };
  window.addEventListener('pointerdown', earlyBoot, { passive: true });
  window.addEventListener('keydown', earlyBoot);
  window.addEventListener('touchstart', earlyBoot, { passive: true });
  document.addEventListener('focusin', earlyBoot);

  const idleBoot = () => boot();
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(idleBoot, { timeout: 2400 });
  } else {
    window.setTimeout(idleBoot, 1600);
  }
}

function applyCategoryFilter(catId, options = {}) {
  setFeaturedProjectsVisible(false);
  const normalizedCatId = normalizeCategoryId(catId);
  const el = document.querySelector('.cat-pill[data-cat="' + normalizedCatId + '"]');
  if (el) {
    document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
    el.classList.add("active");
  }
  const results = filterByCategory(normalizedCatId);
  const catName = catLabels[normalizedCatId] || normalizedCatId;
  renderProjects(results, isGerman()
    ? '<strong>' + catName + '</strong> – ' + results.length + (results.length === 1 ? ' Projekt' : ' Projekte') + ' in dieser Kategorie'
    : 'Browsing <strong>' + catName + "</strong> - " + results.length + " project" + (results.length > 1 ? "s" : "") + " in this category");
  renderSuggestedPrompts(normalizedCatId);
  setHeroMotion(normalizedCatId);
  prefetchProjectCardImages(results, 6);
  if (!options.keepInput) {
    const input = document.getElementById("chatInput");
    if (input) input.value = "";
    toggleSubmit();
  }
  if (!options.skipUrl) {
    updateUrlForView({
      category: normalizedCatId,
      replace: Boolean(options.replaceUrl)
    });
  }
  applySeoMeta(buildCategorySeoMeta(normalizedCatId));
  if (typeof window.mountCategoryCatalog === 'function') {
    window.mountCategoryCatalog(normalizedCatId);
  }
}

function generateResponse(query, count) {
  if (count === 0) return null;
  if (isGerman()) {
    const de = [
      `<strong>${count} ${count > 1 ? 'Projekte' : 'Projekt'}</strong> für „${query}“ gefunden`,
      `Hier ${count > 1 ? 'sind' : 'ist'} <strong>${count} ${count > 1 ? 'Ergebnisse' : 'Ergebnis'}</strong> für „${query}“`,
      `<strong>${count}</strong> passende ${count > 1 ? 'Projekte' : 'Projekt'} – nach Relevanz sortiert`
    ];
    return de[Math.floor(Math.random() * de.length)];
  }
  const t = [
    `Found <strong>${count} project${count>1?'s':''}</strong> matching "${query}"`,
    `Here ${count>1?'are':'is'} <strong>${count} result${count>1?'s':''}</strong> for "${query}"`,
    `Showing <strong>${count}</strong> relevant project${count>1?'s':''} - sorted by relevance`,
  ];
  return t[Math.floor(Math.random()*t.length)];
}

/* Featured cards under the search box: the strongest work is visible on
   the opening view without preselecting a category. They step aside once
   a category or a query takes over the page. */
const FEATURED_PROJECTS = [
  { id: 'p06', name: 'Ogut Tarabya', kind: 'Villa Design' },
  { id: 'p13', name: 'Dollvet', kind: 'Villa-Office' },
  { id: 'p01', name: 'AERONIX', kind: 'EV Dashboard' },
  { id: 'p15', name: 'Adaptive Environment', kind: 'Thesis Project' }
].map((item) => ({ ...item, kindDe: (PROJECT_I18N_DE[item.id] || {}).kind || item.kind }));

function renderFeaturedProjects(force) {
  const grid = document.getElementById('featuredGrid');
  if (!grid || (grid.children.length && !force)) return;
  grid.innerHTML = FEATURED_PROJECTS.map((item, itemIndex) => {
    const project = getProjectById(item.id);
    if (!project) return '';
    const cardImage = getProjectCardImage(project);
    const kind = isGerman() ? item.kindDe : item.kind;
    return '<button type="button" class="featured-card" onclick="openProject(\'' + project.id + '\')" aria-label="' + escapeHtml(t('viewProject')) + ': ' + item.name + '">' +
      '<span class="featured-media">' +
        (cardImage ? '<img src="' + getImmediatePreferredImage(cardImage) + '"' + storyKeyAttr(cardImage) + ' alt="' + item.name + ' — ' + kind + '" loading="lazy" decoding="async" fetchpriority="low">' : '') +
        '<span class="featured-index" aria-hidden="true">' + String(itemIndex + 1).padStart(2, '0') + '</span>' +
        '<span class="featured-year">' + (project.year || '') + '</span>' +
      '</span>' +
      '<span class="featured-body">' +
        '<span class="featured-name">' + item.name + '</span>' +
        '<span class="featured-kind">' + kind + ' <span aria-hidden="true">→</span></span>' +
      '</span>' +
    '</button>';
  }).join('');
}

function initFeaturedStrip() {
  const track = document.getElementById('featuredGrid');
  if (!track || track.dataset.stripReady) return;
  track.dataset.stripReady = '1';
  const counter = document.getElementById('featuredCounter');
  const bar = document.getElementById('featuredProgressBar');
  const dotsWrap = document.getElementById('featuredDots');
  const hint = document.getElementById('featuredHint');
  const pad = (n) => String(n).padStart(2, '0');
  function update() {
    const cards = Array.from(track.children);
    if (dotsWrap && dotsWrap.children.length !== cards.length) {
      dotsWrap.innerHTML = cards.map(() => '<span></span>').join('');
    }
    const dots = dotsWrap ? Array.from(dotsWrap.children) : [];
    const max = Math.max(1, track.scrollWidth - track.clientWidth);
    const ratio = Math.min(1, Math.max(0, track.scrollLeft / max));
    let idx = 0, best = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - track.scrollLeft);
      if (d < best) { best = d; idx = i; }
    });
    if (ratio > 0.98) idx = cards.length - 1;
    if (counter) counter.textContent = pad(idx + 1) + ' / ' + pad(cards.length);
    if (bar) bar.style.transform = 'scaleX(' + Math.max(0.08, ratio) + ')';
    dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
    if (hint) hint.classList.toggle('featured-hint-hidden', track.scrollLeft > 24);
  }
  let ticking = false;
  track.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  const step = () => {
    const card = track.children[0];
    return card ? card.offsetWidth + 14 : track.clientWidth * 0.8;
  };
  const prev = document.getElementById('featuredPrev');
  const next = document.getElementById('featuredNext');
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });
  /* Desktop mouse drag; native touch scrolling stays untouched.
     A real drag suppresses the click so the modal does not open. */
  let dragging = false, startX = 0, startScroll = 0, moved = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true; moved = 0; startX = e.clientX; startScroll = track.scrollLeft;
    track.classList.add('featured-dragging');
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    if (moved > 4) track.scrollLeft = startScroll - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('featured-dragging');
    if (moved > 6) {
      const suppress = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
      track.addEventListener('click', suppress, { capture: true, once: true });
      setTimeout(() => track.removeEventListener('click', suppress, { capture: true }), 350);
    }
  });
  update();
}

function setFeaturedProjectsVisible(visible) {
  const section = document.getElementById('featuredProjects');
  if (section) section.hidden = !visible;
}

function renderProjectCardMarkup(project, index) {
  const cardImage = getProjectCardImage(project);
  const eagerAboveFold = index < 2;
  const fetchPriority = index === 0 ? 'high' : (eagerAboveFold ? 'auto' : 'low');
  const tools = Array.isArray(project.tools) ? project.tools.filter(Boolean) : [];
  const toolsHtml = tools.length
    ? '<span class="card-tools">' + tools.join(' <span class="card-meta-sep">&middot;</span> ') + '</span>'
    : '';
  const yearHtml = project.year
    ? '<span class="card-year">' + project.year + '</span>'
    : '';
  const metaHtml = toolsHtml && yearHtml
    ? toolsHtml + '<span class="card-meta-sep" aria-hidden="true">&middot;</span>' + yearHtml
    : (toolsHtml || yearHtml);
  return '<div class="project-card" role="button" tabindex="0" aria-label="' + escapeHtml(t('viewProject')) + ': ' + escapeHtml(localizedProjectTitle(project)) + '" onclick="openProject(\''+project.id+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProject(\''+project.id+'\')}" style="transition-delay:'+Math.min(index, 5)*0.05+'s"><div class="card-thumbnail">'+(cardImage ? '<img class="card-thumbnail-img" src="'+getImmediatePreferredImage(cardImage)+'"'+storyKeyAttr(cardImage)+' alt="'+escapeHtml(localizedProjectTitle(project))+'" loading="'+(eagerAboveFold ? 'eager' : 'lazy')+'" decoding="async" fetchpriority="'+fetchPriority+'">' : '<div class="card-thumbnail-inner">'+project.thumbnail+'</div>')+'<div class="card-gradient"></div>'+(cardImage ? '<button type="button" class="card-expand-btn" aria-label="' + escapeHtml(t('viewFullscreen')) + '" onclick="event.stopPropagation(); openProjectLightbox(\''+project.id+'\', \''+String(project.image||'').replace(/'/g,'')+'\')">⤢</button>' : '')+'</div><div class="card-body"><div class="card-tags">'+project.categories.map(c=>'<span class="card-tag">'+(catLabels[c]||c)+'</span>').join('')+'</div><div class="card-title">'+escapeHtml(localizedProjectTitle(project))+'</div><div class="card-desc">'+escapeHtml(localizedProjectDescription(project))+'</div><div class="card-meta"><div class="card-tools-wrap">'+metaHtml+'</div><div class="card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></div></div></div></div>';
}

function renderRelatedProjectCardMarkup(project) {
  const cardImage = getProjectCardImage(project);
  return '<article class="related-card" role="button" tabindex="0" aria-label="' + escapeHtml(t('viewProject')) + ': ' + escapeHtml(localizedProjectTitle(project)) + '" onclick="openProject(\''+project.id+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProject(\''+project.id+'\')}"><div class="related-thumb">'+(cardImage ? '<img src="'+getImmediatePreferredImage(cardImage)+'"'+storyKeyAttr(cardImage)+' alt="'+escapeHtml(localizedProjectTitle(project))+'" loading="lazy" decoding="async" fetchpriority="low">' : '')+'</div><div class="related-name">'+escapeHtml(localizedProjectTitle(project))+'</div></article>';
}

// --- RENDER ---
function renderProjects(filteredProjects, responseHtml) {
  currentFilteredProjects = filteredProjects;
  const area = document.getElementById('responseArea');
  const init = document.getElementById('initialState');
  if (init) init.remove();
  area.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
  setTimeout(() => {
    let html = '';
    if (responseHtml) {
      html += '<div class="response-header" id="responseHeader"><div class="response-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><div class="response-text">'+responseHtml+'</div></div>';
    }
    if (filteredProjects.length === 0) {
      html += '<div class="no-results"><h3>' + escapeHtml(t('noMatchesTitle')) + '</h3><p>' + escapeHtml(t('noMatchesText')) + '</p></div>';
    } else {
      html += '<div class="project-grid">';
      filteredProjects.forEach((p, i) => {
        html += renderProjectCardMarkup(p, i);
      });
      html += '</div>';
    }
    area.innerHTML = html;
    requestAnimationFrame(() => {
      const header = document.getElementById('responseHeader');
      if (header) header.classList.add('visible');
      document.querySelectorAll('.project-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 80);
      });
    });
  }, 600);
}

// --- HANDLERS ---
async function handleQuery() {
  const input = document.getElementById('chatInput');
  const query = input.value.trim();
  if (!query) return;
  setFeaturedProjectsVisible(false);
  setAnswerLoading(query);
  try {
    const canonicalQuery = canonicalPrompt(query);
    const normalized = normalizeQuery(canonicalQuery);
    const navCategory = detectNavigationalCategory(canonicalQuery);
    let answerText = "";
    let followups = aiFallbackFollowups;
    let shouldUseLocalFallback = false;
    let fallbackReason = "unavailable";
    let localKbMatch = null;
    let preferLocalKb = false;

    if (isGerman()) {
      const germanLocal = getGermanLocalAnswer(query);
      const germanKnown = canonicalQuery !== query ||
        /wer ist fatih|kontakt|erfahrung|studiert|ki tools|comfyui|huawei|projekte zeigen|vr ar erfahrung/.test(normalizeQuery(query));
      if (germanKnown) {
        renderAiAnswer(query, germanLocal.answer, germanLocal.followups);
        if (navCategory) { applyCategoryFilter(navCategory, { keepInput: true }); return; }
        setHeroMotion(false);
        const germanResults = searchProjects(canonicalQuery);
        renderProjects(germanResults, germanResults.length ? generateResponse(query, germanResults.length) : null);
        document.querySelectorAll('.cat-pill').forEach(pill => pill.classList.remove('active'));
        renderSuggestedPrompts();
        updateUrlForView({ replace: true });
        applySeoMeta(buildHomeSeoMeta());
        return;
      }
    }
    localKbMatch = matchKbIntent(canonicalQuery, inlinePriorityKb);
    preferLocalKb = shouldPreferLocalKbMatch(localKbMatch);
    if (preferLocalKb && localKbMatch && localKbMatch.entry && Array.isArray(localKbMatch.entry.responses) && localKbMatch.entry.responses.length) {
      answerText = pickRandom(localKbMatch.entry.responses);
      followups = Array.isArray(localKbMatch.entry.followups) && localKbMatch.entry.followups.length
        ? localKbMatch.entry.followups
        : aiFallbackFollowups;
    }

    try {
      if (!localKbMatch) {
        const kb = await loadAiKb();
        localKbMatch = matchKbIntent(canonicalQuery, kb);
      }
      preferLocalKb = shouldPreferLocalKbMatch(localKbMatch);
      if (preferLocalKb && localKbMatch && localKbMatch.entry && Array.isArray(localKbMatch.entry.responses) && localKbMatch.entry.responses.length) {
        answerText = pickRandom(localKbMatch.entry.responses);
        followups = Array.isArray(localKbMatch.entry.followups) && localKbMatch.entry.followups.length
          ? localKbMatch.entry.followups
          : aiFallbackFollowups;
      }
    } catch (err) {
      console.warn("KB preload failed:", err);
    }

    if (!preferLocalKb) {
      const sessionReservation = reserveAiSessionRequest();
      if (!sessionReservation.allowed) {
        shouldUseLocalFallback = true;
        fallbackReason = "session_limited";
      } else {
        try {
          const proxyResult = await askProxy(query, { sessionId: sessionReservation.sessionId });
          const proxyAnswer = proxyResult.answer;
          if (proxyAnswer && !proxyResult.fallback && mentionsHiddenProject(proxyAnswer)) {
            // live answer referenced a hidden project: answer from visible data instead
            shouldUseLocalFallback = true;
            fallbackReason = "filtered";
            setAiServiceStatus(true);
          } else if (proxyAnswer && !proxyResult.fallback) {
            answerText = proxyAnswer;
            followups = aiFallbackFollowups;
            setAiServiceStatus(true);
          } else {
            shouldUseLocalFallback = true;
            fallbackReason = proxyResult.reason || "unavailable";
            if (proxyResult.fallback) {
              console.warn("Worker returned fallback:", {
                reason: proxyResult.reason || "",
                upstreamStatus: proxyResult.upstream_status || ""
              });
            }
            if (fallbackReason !== "session_limited") {
              setAiServiceStatus(false);
            }
          }
        } catch (err) {
          console.warn("Proxy fallback failed:", err);
          shouldUseLocalFallback = true;
          fallbackReason = err && err.payload && err.payload.reason
            ? String(err.payload.reason)
            : "unavailable";
          if (fallbackReason !== "session_limited") {
            setAiServiceStatus(false);
          }
        }
      }
    }

    // Use local KB when preferred for profile/contact topics or when live AI is unavailable.
    if (shouldUseLocalFallback) {
      try {
        if (!localKbMatch) {
          const kb = await loadAiKb();
          localKbMatch = matchKbIntent(canonicalQuery, kb);
        }
        if (localKbMatch && localKbMatch.entry && Array.isArray(localKbMatch.entry.responses) && localKbMatch.entry.responses.length) {
          answerText = pickRandom(localKbMatch.entry.responses);
          followups = Array.isArray(localKbMatch.entry.followups) && localKbMatch.entry.followups.length
            ? localKbMatch.entry.followups
            : aiFallbackFollowups;
        }
      } catch (err) {
        console.warn("KB matching failed:", err);
      }
      if (!answerText) {
        const mappedReason = fallbackReason === "quota_limited" ? "rate_limited" : fallbackReason;
        const grounded = getQueryAwareFallback(canonicalQuery, mappedReason);
        answerText = grounded.answer;
        followups = grounded.followups;
      }
    }

    renderAiAnswer(query, slightlyExpandAnswer(answerText), followups);

    if (navCategory) {
      applyCategoryFilter(navCategory, { keepInput: true });
      return;
    }

    setHeroMotion(false);
    const results = searchProjects(canonicalQuery);
    const response = results.length > 0 ? generateResponse(query, results.length) : null;
    renderProjects(results, response || (isGerman()
      ? 'Keine Treffer für „' + query + '“ – versuchen Sie allgemeinere Begriffe oder wählen Sie eine Kategorie.'
      : 'No matches for "' + query + '" - try broader terms or pick a category.'));
    prefetchProjectCardImages(results, 6);
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    renderSuggestedPrompts();
    updateUrlForView({ replace: true });
    applySeoMeta(buildHomeSeoMeta());
  } catch (err) {
    console.error("handleQuery failed:", err);
    setHeroMotion(false);
    const grounded = getSiteGroundedAnswer(query);
    renderAiAnswer(query, slightlyExpandAnswer(grounded.answer), grounded.followups);
  }
}

function filterCategory(el) {
  if (document.getElementById('projectModal')?.classList.contains('open')) {
    closeProject();
  }
  const cat = el.dataset.cat;
  const wasActive = el.classList.contains('active');
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  if (wasActive) { resetView(); return; }
  applyCategoryFilter(cat);
}

function usePrompt(el) {
  if (document.getElementById('projectModal')?.classList.contains('open')) {
    closeProject();
  }
  const prompt = el.textContent.trim().replace(/\s+/g, " ");
  const input = document.getElementById('chatInput');
  input.value = prompt;
  toggleSubmit();
  handleQuery();
}

function askFollowUp(question) {
  const input = document.getElementById("chatInput");
  input.value = question;
  toggleSubmit();
  handleQuery();
}

function toggleSubmit() {
  const btn = document.getElementById('submitBtn');
  btn.classList.toggle('active', document.getElementById('chatInput').value.trim().length > 0);
}

/* Page-level horizontal swipe:
   - right-to-left (a clear pull from the right) opens the Services panel;
     this takes priority and never cycles categories.
   - left-to-right cycles categories (Interior Design -> AI -> VR/AR),
     or closes the Services panel while it is open.
   Swipes starting inside a catalog, the featured strip, a modal/lightbox,
   the services panel content links or a form control are ignored for
   opening, so inner horizontal scrolling and vertical page scroll stay
   intact. */
function initPageSwipeCategories() {
  if (window.__pageSwipeReady) return;
  window.__pageSwipeReady = true;
  const order = ['architecture', 'ai', 'vr-ar'];
  let startX = 0, startY = 0, startT = 0, tracking = false, fromTab = false;
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { tracking = false; return; }
    const t = e.target;
    fromTab = Boolean(t.closest('#servicesTab'));
    if (!fromTab && t.closest('.catalog-track, .featured-grid, .modal, .modal-overlay, .lightbox, .image-lightbox, #projectModal, .tour-dialog, .tour-bot, input, textarea, select, .suggested, .categories, .cat-pill')) {
      tracking = false; return;
    }
    if (!isServicesOpen() && document.getElementById('projectModal')?.classList.contains('open')) { tracking = false; return; }
    if (!isServicesOpen() && document.getElementById('aboutModal')?.classList.contains('open')) { tracking = false; return; }
    const touch = e.touches[0];
    startX = touch.clientX; startY = touch.clientY; startT = Date.now(); tracking = true;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!tracking) return;
    tracking = false;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Date.now() - startT > 800) return;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (isServicesOpen()) {
      if (dx > 0) closeServices();
      return;
    }
    if (dx < 0) { openServices(); return; }
    if (fromTab) return;
    const active = document.querySelector('.cat-pill.active');
    const current = active ? order.indexOf(active.dataset.cat) : -1;
    const nextIdx = current === -1 ? order.length - 1 : (current - 1 + order.length) % order.length;
    applyCategoryFilter(order[nextIdx]);
    const catalog = document.querySelector('.interior-catalog');
    if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, { passive: true });
}
function resetView(options = {}) {
  setFeaturedProjectsVisible(true);
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  document.getElementById('chatInput').value = '';
  applyRandomSearchPlaceholder({ force: true });
  toggleSubmit();
  renderSuggestedPrompts();
  setHeroMotion(false);
  renderAiRelatedProject(null);
  const answerContainer = document.getElementById("aiAnswerContainer");
  if (answerContainer) {
    answerContainer.classList.remove("visible");
    answerContainer.hidden = true;
  }
  document.getElementById('responseArea').innerHTML = '<div class="initial-state" id="initialState" data-i18n-html="initialState">' + t('initialState') + '</div>';
  if (!options.skipUrl) {
    updateUrlForView({ replace: Boolean(options.replaceUrl) });
  }
  applySeoMeta(buildHomeSeoMeta());
}

normalizeProjectCategories();
applyLanguage(getSiteLanguage(), { skipStore: true, skipRerender: true });
syncCategoryCounts();
renderFeaturedProjects();
initFeaturedStrip();
initPageSwipeCategories();
setupImageLightboxSwipe();
scheduleAiServiceStatusInit();
applyRandomSearchPlaceholder({ force: true });

// =========== SKELETON LOADING UI ===========
function buildSkeletonHTML(count) {
  let html = '<div class="skeleton-grid">';
  for (let i = 0; i < count; i++) {
    html += `<div class="skeleton-card" style="animation-delay:${i * 0.08}s">
      <div class="skeleton-thumb"></div>
      <div class="skeleton-body">
        <div class="skeleton-line w60"></div>
        <div class="skeleton-line title"></div>
        <div class="skeleton-line w80"></div>
        <div class="skeleton-line w40"></div>
        <div class="skeleton-meta">
          <div class="skeleton-meta-line"></div>
          <div class="skeleton-circle"></div>
        </div>
      </div>
    </div>`;
  }
  html += '</div>';
  return html;
}

// Override renderProjects to use skeleton loading
const _originalRenderProjects = renderProjects;
const PROJECT_RENDER_DELAY_MS = 0;
renderProjects = function(filteredProjects, responseHtml, relatedProjects = []) {
  currentFilteredProjects = filteredProjects;
  const area = document.getElementById('responseArea');
  const init = document.getElementById('initialState');
  if (init) init.remove();

  // Show skeleton loading instead of typing dots
  const skeletonCount = Math.min(filteredProjects.length || 3, 6);
  area.classList.add('is-transitioning');
  area.innerHTML = buildSkeletonHTML(skeletonCount);

  const finalizeRender = () => {
    let html = '';
    if (responseHtml) {
      html += '<div class="response-header" id="responseHeader"><div class="response-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div><div class="response-text">'+responseHtml+'</div></div>';
    }
    if (filteredProjects.length === 0) {
      html += '<div class="no-results"><h3>' + escapeHtml(t('noMatchesTitle')) + '</h3><p>' + escapeHtml(t('noMatchesText')) + '</p></div>';
    } else {
      html += '<div class="project-grid">';
      filteredProjects.forEach((p, i) => {
        html += renderProjectCardMarkup(p, i);
      });
      html += '</div>';
      if (relatedProjects && relatedProjects.length) {
        html += '<section class="related-works"><h4>' + escapeHtml(t('relatedWorks')) + '</h4><div class="related-grid">';
        relatedProjects.forEach((p) => {
          html += renderRelatedProjectCardMarkup(p);
        });
        html += '</div></section>';
      }
    }
    area.innerHTML = html;
    requestAnimationFrame(() => {
      area.classList.remove('is-transitioning');
      const header = document.getElementById('responseHeader');
      if (header) header.classList.add('visible');
      document.querySelectorAll('.project-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 48);
      });
    });
    prefetchProjectCardImages(filteredProjects, 6);
  };

  if (PROJECT_RENDER_DELAY_MS > 0) {
    setTimeout(finalizeRender, PROJECT_RENDER_DELAY_MS);
    return;
  }

  requestAnimationFrame(finalizeRender);
};

bindCategoryThumbnailPrefetch();
if ('requestIdleCallback' in window) {
  window.requestIdleCallback(() => prefetchProjectCardImages(projects, 4), { timeout: 1800 });
} else {
  window.setTimeout(() => prefetchProjectCardImages(projects, 4), 900);
}
syncViewWithLocation({ replaceUrl: true });
window.addEventListener('popstate', () => syncViewWithLocation({ replaceUrl: true }));

// =========== SHARED FRAME LOOP ===========
// One requestAnimationFrame drives every continuous effect (stars, cursor,
// sun drift). Tasks return false when they are done; the loop sleeps when
// no task is active and while the tab is hidden.
const siteFrame = (function() {
  const tasks = new Set();
  let raf = 0;
  let last = 0;
  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    tasks.forEach((task) => {
      let keep = false;
      try { keep = task(dt, now) !== false; } catch (e) { keep = false; }
      if (!keep) tasks.delete(task);
    });
    if (tasks.size && !document.hidden) raf = window.requestAnimationFrame(tick);
    else last = 0;
  }
  function wake() {
    if (!raf && tasks.size && !document.hidden) raf = window.requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else {
      wake();
    }
  });
  return {
    add(task) { tasks.add(task); wake(); },
    remove(task) { tasks.delete(task); },
    has(task) { return tasks.has(task); }
  };
})();
// The lantern cursor lives in the LIGHT SYSTEM section at the end of this file.

// =========== 3D BOT ONBOARDING TOUR ===========
(function() {
  const TOUR_KEY = 'portfolio_tour_seen';
  const BOT_RIGHT = 24;
  const BOT_BOTTOM = 96;
  const BOT_RIGHT_MOBILE = 12;
  const BOT_BOTTOM_MOBILE = 18;
  const DIALOG_MOBILE_BOTTOM = 100;
  const TOUR_EDGE = 14;
  let refreshFrame = 0;
  let refreshTimer = 0;

  const tourSteps = [
    {
      target: '#categories .cat-pill[data-cat="vr-ar"]',
      content: 'Start here: <strong>category filters</strong> narrow projects to VR/AR, AI, or Interior Design.',
      contentDe: 'Starten Sie hier: <strong>Kategoriefilter</strong> grenzen Projekte auf VR/AR, KI oder Innenarchitektur ein.',
      pad: 4,
      radius: 10,
      scroll: 'center'
    },
    {
      targetAll: '#suggestedPrompts .suggest-chip',
      content: 'These ready prompts adapt to the active category: <span class="tour-highlight">Interior Design</span> shows villa and office questions, <span class="tour-highlight">AI</span> shows tool and workflow questions, and <span class="tour-highlight">VR/AR</span> shows immersive work.',
      contentDe: 'Diese fertigen Fragen passen sich der aktiven Kategorie an: <span class="tour-highlight">Innenarchitektur</span> zeigt Villa- und Bürofragen, <span class="tour-highlight">KI</span> Tool- und Workflow-Fragen und <span class="tour-highlight">VR/AR</span> immersive Arbeiten.',
      pad: 4,
      radius: 10,
      scroll: 'center'
    },
    {
      target: '.chat-input-container',
      content: 'Type your own query in <strong>search</strong>. Example: <span class="tour-highlight">"villa interior projects"</span>.',
      contentDe: 'Geben Sie Ihre eigene Frage in die <strong>Suche</strong> ein. Beispiel: <span class="tour-highlight">„Villa-Innenarchitektur“</span>.',
      pad: 6,
      radius: 12,
      scroll: 'center'
    },
    {
      target: 'footer',
      content: 'The <strong>footer section</strong> gives direct access to LinkedIn and email, and the Contact button in the header opens an email to Fatih.',
      contentDe: 'Der <strong>Fußbereich</strong> bietet direkten Zugang zu LinkedIn und E-Mail, und die Kontakt-Schaltfläche oben öffnet eine E-Mail an Fatih.',
      pad: 6,
      radius: 16,
      scroll: 'end'
    },
    {
      target: '#aboutTrigger',
      content: '<strong>About</strong> opens profile photo, bio, and contact links.',
      contentDe: '<strong>Über mich</strong> öffnet Profilfoto, Biografie und Kontaktlinks.',
      pad: 4,
      radius: 10,
      scroll: 'start'
    }
  ];

  let currentStep = 0;
  let tourActive = false;
  const storage = {
    get(key) {
      try { return window.sessionStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, value) {
      try { window.sessionStorage.setItem(key, value); } catch (_) {}
    }
  };

  function isMobileTour() {
    return window.matchMedia('(max-width: 768px)').matches;
  }

  function getViewportSize() {
    const vv = window.visualViewport;
    return {
      width: vv ? vv.width : window.innerWidth,
      height: vv ? vv.height : window.innerHeight
    };
  }

  function scheduleTourRefresh(delay = 0) {
    if (!tourActive) return;
    if (refreshTimer) {
      window.clearTimeout(refreshTimer);
      refreshTimer = 0;
    }

    const run = () => {
      if (!tourActive) return;
      refreshTimer = 0;
      if (refreshFrame) {
        window.cancelAnimationFrame(refreshFrame);
      }
      refreshFrame = window.requestAnimationFrame(() => {
        const step = tourSteps[currentStep];
        if (!step) return;
        const rect = getCombinedRect(getStepTargets(step));
        updateStepVisual(step, rect);
        positionDialogNearTarget(rect);
      });
    };

    if (delay > 0) {
      refreshTimer = window.setTimeout(run, delay);
      return;
    }

    run();
  }

  function queueTourRefreshes(delays) {
    delays.forEach((delay) => {
      window.setTimeout(() => scheduleTourRefresh(), delay);
    });
  }

  function pinTourBot() {
    const bot = document.getElementById('tourBot');
    if (!bot) return;
    const mobile = isMobileTour();
    bot.style.right = `calc(${mobile ? BOT_RIGHT_MOBILE : BOT_RIGHT}px + env(safe-area-inset-right, 0px))`;
    bot.style.bottom = `calc(${mobile ? BOT_BOTTOM_MOBILE : BOT_BOTTOM}px + env(safe-area-inset-bottom, 0px))`;
    bot.style.left = 'auto';
    bot.style.top = 'auto';
    bot.style.display = 'block';
    bot.classList.add('floating');
    bot.classList.add('pinned');
  }

  function clearOverlayHole() {
    const overlay = document.getElementById('tourOverlay');
    if (!overlay) return;
    overlay.style.removeProperty('--tour-left');
    overlay.style.removeProperty('--tour-top');
    overlay.style.removeProperty('--tour-right');
    overlay.style.removeProperty('--tour-bottom');
  }

  function setOverlayHole(rect, pad) {
    const overlay = document.getElementById('tourOverlay');
    if (!overlay || !rect) return null;
    const viewport = getViewportSize();
    const l = Math.max(TOUR_EDGE, Math.round(rect.left - pad));
    const t = Math.max(TOUR_EDGE, Math.round(rect.top - pad));
    const r = Math.min(viewport.width - TOUR_EDGE, Math.round(rect.right + pad));
    const b = Math.min(viewport.height - TOUR_EDGE, Math.round(rect.bottom + pad));
    overlay.style.setProperty('--tour-left', l + 'px');
    overlay.style.setProperty('--tour-top', t + 'px');
    overlay.style.setProperty('--tour-right', r + 'px');
    overlay.style.setProperty('--tour-bottom', b + 'px');
    return { l, t, r, b };
  }

  function getStepTargets(step) {
    const list = step.targetAll
      ? Array.from(document.querySelectorAll(step.targetAll))
      : (step.target ? [document.querySelector(step.target)] : []);
    return list.filter(Boolean).filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  function getCombinedRect(elements) {
    if (!elements || !elements.length) return null;
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    elements.forEach((el) => {
      const r = el.getBoundingClientRect();
      left = Math.min(left, r.left);
      top = Math.min(top, r.top);
      right = Math.max(right, r.right);
      bottom = Math.max(bottom, r.bottom);
    });
    return {
      left,
      top,
      right,
      bottom,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top)
    };
  }

  function getTourScrollBounds() {
    const viewport = getViewportSize();
    const header = document.querySelector('header');
    const headerRect = header ? header.getBoundingClientRect() : null;
    const top = Math.max(TOUR_EDGE + 10, headerRect ? Math.round(headerRect.bottom + 12) : TOUR_EDGE + 10);
    const bottom = Math.max(top + 120, Math.round(viewport.height - TOUR_EDGE - 14));
    return { top, bottom };
  }

  function scrollStepIntoView(step, rect) {
    if (!rect) return false;
    const bounds = getTourScrollBounds();
    let delta = 0;

    if (step.scroll === 'start') {
      delta = rect.top - bounds.top;
    } else if (step.scroll === 'end') {
      delta = rect.bottom - bounds.bottom;
    } else {
      if (rect.top < bounds.top) delta = rect.top - bounds.top;
      else if (rect.bottom > bounds.bottom) delta = rect.bottom - bounds.bottom;
    }

    if (Math.abs(delta) < 8) return false;

    window.scrollBy({
      top: Math.round(delta),
      behavior: isMobileTour() ? 'auto' : 'smooth'
    });
    return true;
  }

  function positionDialogNearTarget(rect) {
    const dialog = document.getElementById('tourDialog');
    if (!dialog) return;
    const viewport = getViewportSize();
    const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
    const dialogWidth = Math.min(dialog.offsetWidth || 360, viewport.width - (TOUR_EDGE * 2));
    const dialogHeight = Math.min(dialog.offsetHeight || 280, viewport.height - (TOUR_EDGE * 2));

    if (isMobileTour()) {
      dialog.style.width = 'auto';
      dialog.style.maxWidth = 'none';
      dialog.style.left = `calc(15px + env(safe-area-inset-left, 0px))`;
      dialog.style.right = `calc(15px + env(safe-area-inset-right, 0px))`;

      if (!rect) {
        dialog.style.bottom = `calc(${DIALOG_MOBILE_BOTTOM}px + env(safe-area-inset-bottom, 0px))`;
        dialog.style.top = 'auto';
        dialog.classList.add('active');
        return;
      }

      const spacing = 12;
      const spaceAbove = rect.top - TOUR_EDGE - spacing;
      const spaceBelow = viewport.height - rect.bottom - TOUR_EDGE - spacing;
      const shouldPlaceBelow = spaceBelow >= dialogHeight || spaceBelow >= spaceAbove;
      const proposedTop = shouldPlaceBelow
        ? rect.bottom + spacing
        : rect.top - dialogHeight - spacing;
      const top = clamp(proposedTop, TOUR_EDGE, viewport.height - dialogHeight - TOUR_EDGE);

      dialog.style.top = Math.round(top) + 'px';
      dialog.style.bottom = 'auto';
      dialog.classList.add('active');
      return;
    }

    dialog.style.width = '';
    dialog.style.maxWidth = '';
    const spacing = 14;

    if (!rect) {
      dialog.style.left = 'auto';
      dialog.style.top = 'auto';
      dialog.style.right = '24px';
      dialog.style.bottom = '120px';
      dialog.classList.add('active');
      return;
    }

    let left = rect.right + spacing;
    if (left + dialogWidth > viewport.width - TOUR_EDGE) {
      left = rect.left - dialogWidth - spacing;
    }
    left = clamp(left, TOUR_EDGE, viewport.width - dialogWidth - TOUR_EDGE);

    const spaceBelow = viewport.height - rect.top - TOUR_EDGE;
    const spaceAbove = rect.bottom - TOUR_EDGE;
    const shouldAlignTop = spaceBelow >= dialogHeight || spaceBelow >= spaceAbove;
    const proposedTop = shouldAlignTop
      ? rect.top
      : rect.bottom - dialogHeight;
    const top = clamp(proposedTop, TOUR_EDGE, viewport.height - dialogHeight - TOUR_EDGE);

    dialog.style.left = left + 'px';
    dialog.style.top = top + 'px';
    dialog.style.right = 'auto';
    dialog.style.bottom = 'auto';
    dialog.classList.add('active');
  }

  function updateStepVisual(step, rect) {
    const focus = document.getElementById('tourFocus');
    const pointer = document.getElementById('tourPointer');
    if (!focus) return;

    if (!rect) {
      clearOverlayHole();
      focus.classList.remove('active');
      if (pointer) pointer.classList.remove('active');
      return;
    }

    const pad = step.pad != null ? step.pad : 6;
    const radius = step.radius != null ? step.radius : 10;
    const hole = setOverlayHole(rect, pad);
    if (!hole) return;

    focus.style.left = hole.l + 'px';
    focus.style.top = hole.t + 'px';
    focus.style.width = Math.max(24, hole.r - hole.l) + 'px';
    focus.style.height = Math.max(20, hole.b - hole.t) + 'px';
    focus.style.borderRadius = radius + 'px';
    focus.classList.add('active');
    if (pointer) pointer.classList.remove('active');
  }

  window.startTour = function() {
    tourActive = true;
    currentStep = 0;
    const bot = document.getElementById('tourBot');
    bot.style.display = 'none';
    bot.classList.remove('pinned');
    document.getElementById('tourOverlay').classList.add('active');
    showStep(0);
  };

  window.closeTour = function() {
    tourActive = false;
    document.getElementById('tourOverlay').classList.remove('active');
    document.getElementById('tourDialog').classList.remove('active');
    document.getElementById('tourPointer').classList.remove('active');
    document.getElementById('tourFocus').classList.remove('active');
    clearOverlayHole();
    pinTourBot();
    storage.set(TOUR_KEY, '1');
  };

  function showStep(idx) {
    currentStep = idx;
    const step = tourSteps[idx];
    const targets = getStepTargets(step);
    const primaryTarget = targets[0] || null;
    const combinedRect = getCombinedRect(targets);

    const indicator = document.getElementById('tourStepIndicator');
    indicator.innerHTML = tourSteps.map((_, i) =>
      `<div class="tour-step-dot ${i === idx ? 'active' : i < idx ? 'completed' : ''}"></div>`
    ).join('');

    document.getElementById('tourStepContent').innerHTML =
      `<span class="tour-step-num">${isGerman() ? 'Schritt' : 'Step'} ${idx + 1} ${isGerman() ? 'von' : 'of'} ${tourSteps.length}</span>${isGerman() && step.contentDe ? step.contentDe : step.content}`;

    const footer = document.getElementById('tourFooter');
    let footerHtml = `<button class="tour-btn tour-btn-skip" onclick="closeTour()">${isGerman() ? 'Überspringen' : 'Skip'}</button><div style="display:flex;gap:8px;">`;
    if (idx > 0) {
      footerHtml += `<button class="tour-btn tour-btn-back" onclick="tourNav(-1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg> ${isGerman() ? 'Zurück' : 'Back'}</button>`;
    }
    if (idx < tourSteps.length - 1) {
      footerHtml += `<button class="tour-btn tour-btn-next" onclick="tourNav(1)">${isGerman() ? 'Weiter' : 'Next'} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>`;
    } else {
      footerHtml += `<button class="tour-btn tour-btn-next" onclick="closeTour()">${isGerman() ? 'Verstanden!' : 'Got it!'}</button>`;
    }
    footerHtml += '</div>';
    footer.innerHTML = footerHtml;

    if (combinedRect) {
      scrollStepIntoView(step, combinedRect);
      queueTourRefreshes([80, 260, 520]);
    } else {
      updateStepVisual(step, null);
    }

    if (primaryTarget) {
      queueTourRefreshes([160]);
    } else {
      scheduleTourRefresh();
    }
  }

  window.tourNav = function(dir) {
    const next = currentStep + dir;
    if (next < 0 || next >= tourSteps.length) return;
    const dialog = document.getElementById('tourDialog');
    dialog.classList.remove('active');
    document.getElementById('tourPointer').classList.remove('active');
    document.getElementById('tourFocus').classList.remove('active');
    setTimeout(() => showStep(next), 300);
  };

  window.addEventListener('resize', () => {
    pinTourBot();
    scheduleTourRefresh(80);
  });

  window.addEventListener('scroll', () => {
    if (!tourActive) return;
    scheduleTourRefresh();
  }, { passive: true });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      pinTourBot();
      scheduleTourRefresh(80);
    });
    window.visualViewport.addEventListener('scroll', () => {
      if (!tourActive) {
        pinTourBot();
        return;
      }
      scheduleTourRefresh();
    });
  }

  // Tour never auto-starts: it blocked the page (and the About link) on
  // first visit. The bot button remains for anyone who wants the tour.
  pinTourBot();
})();
// =========== NEON STAR PARTICLES ===========
(function() {
  const canvas = document.getElementById('neonStarsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w, h;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = window.requestAnimationFrame(() => { resizeFrame = 0; resize(); updateFocus(); });
  }, { passive: true });

  // Phones get a lighter field so scrolling never stutters.
  const lightweight = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 769;
  const STAR_COUNT = lightweight ? 30 : 64;
  const OBJECT_COUNT = lightweight ? 3 : 6;
  let focusY = window.innerHeight * 0.45;
  function updateFocus() {
    const hero = document.querySelector('.hero');
    const heroRect = hero ? hero.getBoundingClientRect() : null;
    focusY = heroRect ? Math.min(h * 0.56, heroRect.top + heroRect.height * 0.6) : h * 0.45;
  }
  window.addEventListener('scroll', updateFocus, { passive: true });
  let paletteCache = null;
  let paletteLight = false;
  document.addEventListener('site-theme-change', () => { paletteCache = null; });
  const stars = [];
  const objects = [];

  function getSpacePalette() {
    if (!paletteCache) {
      paletteLight = document.documentElement.dataset.theme === 'light';
      paletteCache = buildSpacePalette();
    }
    return paletteCache;
  }
  function buildSpacePalette() {
    return document.documentElement.dataset.theme === 'light'
      ? [
          { r: 163, g: 78, b: 40 },   // terracotta
          { r: 190, g: 110, b: 62 },  // clay
          { r: 111, g: 113, b: 57 },  // olive
          { r: 198, g: 152, b: 82 },  // amber sand
          { r: 222, g: 206, b: 188 }, // sand
        ]
      : [
          { r: 217, g: 119, b: 74 },  // terracotta
          { r: 227, g: 162, b: 74 },  // amber
          { r: 240, g: 196, b: 140 }, // light sand
          { r: 150, g: 152, b: 92 },  // olive
          { r: 255, g: 240, b: 214 }, // cream
        ];
  }

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2 + 0.5,
      baseAlpha: Math.random() * 0.46 + 0.12,
      alpha: 0,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.15,
      driftY: (Math.random() - 0.5) * 0.08,
      colorIndex: Math.floor(Math.random() * 5),
      glowSize: Math.random() * 8 + 4,
      isBright: Math.random() < 0.15 // 15% chance of being a brighter "feature" star
    });
  }

  function createObject(initial = false) {
    const z = Math.random();
    const initialSpread = Math.max(150, Math.min(h * 0.58, Math.max(150, h - 180)));
    return {
      x: Math.random() * w,
      y: initial
        ? (Math.random() * initialSpread) + 56
        : Math.random() * h,
      z,
      baseSize: 14 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.15,
      wobblePhase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      trail: [],
      colorIndex: Math.floor(Math.random() * 5),
      alpha: 0.12 + z * 0.15
    };
  }

  function isObjectSeparated(candidate, placed) {
    return placed.every((other) => {
      const dx = other.x - candidate.x;
      const dy = other.y - candidate.y;
      const minDistance = 170 + ((other.baseSize + candidate.baseSize) * 0.75);
      return (dx * dx) + (dy * dy) > (minDistance * minDistance);
    });
  }

  for (let i = 0; i < OBJECT_COUNT; i++) {
    let next = createObject(true);
    let attempts = 0;
    while (attempts < 32 && !isObjectSeparated(next, objects)) {
      next = createObject(true);
      attempts += 1;
    }
    objects.push(next);
  }

  function drawStar(star) {
    const palette = getSpacePalette();
    const lightMode = paletteLight;
    const color = palette[star.colorIndex % palette.length];
    const a = star.alpha * (lightMode ? 1.08 : 1);
    if (a < 0.01) return;

    const { x, y, size, glowSize, isBright } = star;
    const s = isBright ? size * 2 : size;
    const g = (isBright ? glowSize * 1.5 : glowSize) * (lightMode ? 1.04 : 1);

    // Outer glow
    const grad = ctx.createRadialGradient(x, y, 0, x, y, g);
    grad.addColorStop(0, `rgba(${color.r},${color.g},${color.b},${a * 0.5})`);
    grad.addColorStop(0.4, `rgba(${color.r},${color.g},${color.b},${a * 0.15})`);
    grad.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, g, 0, Math.PI * 2);
    ctx.fill();

    // Soft amber dust core (no star cross; earth-tone light motes)
    ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},${a})`;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawObject(obj, focusY) {
    const palette = getSpacePalette();
    const lightMode = paletteLight;
    const color = palette[obj.colorIndex % palette.length];
    const accentColor = palette[(obj.colorIndex + 1) % palette.length];
    const highlightColor = palette[(obj.colorIndex + 2) % palette.length];
    const perspective = 0.55 + obj.z * 0.95;
    const size = obj.baseSize * perspective;
    const yDist = Math.abs(obj.y - focusY);
    const focusFade = Math.max(0.12, 1 - (yDist / (h * 0.95)));
    const baseAlpha = obj.alpha * focusFade * (lightMode ? 1.14 : 1);
    if (baseAlpha < 0.02) return;

    // Motion blur trail
    for (let i = 0; i < obj.trail.length; i++) {
      const t = obj.trail[i];
      const progress = i / obj.trail.length;
      const a = t.a * (1 - progress) * 0.55 * focusFade;
      ctx.strokeStyle = `rgba(${color.r},${color.g},${color.b},${a})`;
      ctx.lineWidth = (size * 0.22) * (1 - progress * 0.7);
      ctx.beginPath();
      ctx.moveTo(t.x, t.y);
      ctx.lineTo(obj.x, obj.y);
      ctx.stroke();
    }

    // Soft glow body
    const grad = ctx.createRadialGradient(obj.x, obj.y, 0, obj.x, obj.y, size * 1.35);
    grad.addColorStop(0, `rgba(${color.r},${color.g},${color.b},${baseAlpha * (lightMode ? 0.58 : 0.45)})`);
    if (lightMode) {
      grad.addColorStop(0.36, `rgba(${accentColor.r},${accentColor.g},${accentColor.b},${baseAlpha * 0.24})`);
      grad.addColorStop(0.68, `rgba(${highlightColor.r},${highlightColor.g},${highlightColor.b},${baseAlpha * 0.1})`);
    }
    grad.addColorStop(1, `rgba(${color.r},${color.g},${color.b},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(obj.x, obj.y, size * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Fake 3D wireframe sphere with rotating rings
    ctx.save();
    ctx.translate(obj.x, obj.y);
    ctx.rotate(obj.rotation);
    ctx.scale(1, 0.62);
    if (lightMode) {
      const outerRing = ctx.createLinearGradient(-size, -size * 0.25, size, size * 0.25);
      outerRing.addColorStop(0, `rgba(${color.r},${color.g},${color.b},${baseAlpha * 1.02})`);
      outerRing.addColorStop(0.38, `rgba(${accentColor.r},${accentColor.g},${accentColor.b},${baseAlpha * 0.78})`);
      outerRing.addColorStop(0.7, `rgba(${highlightColor.r},${highlightColor.g},${highlightColor.b},${baseAlpha * 0.5})`);
      outerRing.addColorStop(1, `rgba(${color.r},${color.g},${color.b},${baseAlpha * 0.88})`);
      ctx.shadowBlur = Math.max(10, size * 0.24);
      ctx.shadowColor = `rgba(${accentColor.r},${accentColor.g},${accentColor.b},${baseAlpha * 0.22})`;
      ctx.strokeStyle = outerRing;
    } else {
      ctx.strokeStyle = `rgba(${color.r},${color.g},${color.b},${baseAlpha * 0.9})`;
    }
    ctx.lineWidth = Math.max(0.6, size * 0.045);
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(Math.PI / 2.8);
    if (lightMode) {
      const innerRing = ctx.createLinearGradient(-size * 0.78, size * 0.18, size * 0.78, -size * 0.18);
      innerRing.addColorStop(0, `rgba(${accentColor.r},${accentColor.g},${accentColor.b},${baseAlpha * 0.84})`);
      innerRing.addColorStop(0.52, `rgba(${highlightColor.r},${highlightColor.g},${highlightColor.b},${baseAlpha * 0.56})`);
      innerRing.addColorStop(1, `rgba(${color.r},${color.g},${color.b},${baseAlpha * 0.56})`);
      ctx.strokeStyle = innerRing;
    } else {
      ctx.strokeStyle = `rgba(${color.r},${color.g},${color.b},${baseAlpha * 0.55})`;
    }
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.78, size * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Core highlight
    ctx.fillStyle = lightMode
      ? `rgba(255,255,255,${baseAlpha * 0.24})`
      : `rgba(255,255,255,${baseAlpha * 0.35})`;
    ctx.beginPath();
    ctx.arc(obj.x - size * 0.22, obj.y - size * 0.18, Math.max(1, size * 0.09), 0, Math.PI * 2);
    ctx.fill();
    if (lightMode) {
      ctx.fillStyle = `rgba(${highlightColor.r},${highlightColor.g},${highlightColor.b},${baseAlpha * 0.16})`;
      ctx.beginPath();
      ctx.arc(obj.x + size * 0.16, obj.y + size * 0.12, Math.max(0.8, size * 0.06), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let time = 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function animate(dt) {
    if (prefersReducedMotion.matches) {
      ctx.clearRect(0, 0, w, h);
      return false;
    }
    // Frame-rate independent: 120 Hz screens move at the same speed as 60 Hz.
    const k = (dt || 16.7) / 16.7;
    ctx.clearRect(0, 0, w, h);
    time += 0.016 * k;

    for (const star of stars) {
      // Twinkle
      star.alpha = star.baseAlpha * (0.5 + 0.5 * Math.sin(time * star.twinkleSpeed * 60 + star.twinklePhase));

      // Slow drift
      star.x += star.driftX * k;
      star.y += star.driftY * k;

      // Wrap around
      if (star.x < -20) star.x = w + 20;
      if (star.x > w + 20) star.x = -20;
      if (star.y < -20) star.y = h + 20;
      if (star.y > h + 20) star.y = -20;

      drawStar(star);
    }

    for (const obj of objects) {
      const speed = 0.35 + obj.z * 0.8;
      obj.x += obj.vx * speed * k;
      obj.y += ((obj.vy * speed) + (Math.sin(time * 1.1 + obj.wobblePhase) * 0.1)) * k;
      obj.rotation += obj.rotSpeed * (0.4 + obj.z) * k;

      let wrapped = false;
      if (obj.x < -100) {
        obj.x = w + 100;
        wrapped = true;
      }
      if (obj.x > w + 100) {
        obj.x = -100;
        wrapped = true;
      }
      if (obj.y < -120) {
        obj.y = h + 120;
        wrapped = true;
      }
      if (obj.y > h + 120) {
        obj.y = -120;
        wrapped = true;
      }

      if (wrapped) {
        obj.trail.length = 0;
      } else {
        obj.trail.unshift({ x: obj.x, y: obj.y, a: obj.alpha });
        if (obj.trail.length > 8) obj.trail.pop();
      }

      drawObject(obj, focusY);
    }
    return true;
  }

  updateFocus();
  if (!prefersReducedMotion.matches) siteFrame.add(animate);
  prefersReducedMotion.addEventListener('change', () => {
    if (!prefersReducedMotion.matches) siteFrame.add(animate);
    else {
      siteFrame.remove(animate);
      ctx.clearRect(0, 0, w, h);
    }
  });
})();


/* ============================================================
   LIGHT SYSTEM: one sun, daypart temperature, sliding lit
   category window, lantern cursor states and touch pools.
   ============================================================ */
(function initLightSystem() {
  const root = document.documentElement;
  const body = document.body;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const narrowQuery = window.matchMedia('(max-width: 768px)');
  const canAnimate = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
  const EASE = 'cubic-bezier(.2,.75,.15,1)';
  let reduced = reduceQuery.matches;

  function layer(className, parent) {
    const el = document.createElement('div');
    el.className = className;
    el.setAttribute('aria-hidden', 'true');
    (parent || body).appendChild(el);
    return el;
  }
  // Web Animations never leave styles behind: when an animation is
  // cancelled or finishes (fill: none) the element returns to its CSS rest
  // state, which for every light layer is opacity 0.
  function play(el, frames, options) {
    if (!canAnimate) return null;
    const anim = el.animate(frames, Object.assign({ fill: 'none', easing: EASE }, options));
    anim.onfinish = () => anim.cancel();
    return anim;
  }
  function stop(anim) {
    if (anim) { try { anim.cancel(); } catch (e) {} }
    return null;
  }

  /* ---- Daypart temperature: morning / noon / evening / night ---- */
  function setDaypart() {
    const hour = new Date().getHours();
    const daypart = hour >= 5 && hour < 11 ? 'morning'
      : hour >= 11 && hour < 17 ? 'noon'
      : hour >= 17 && hour < 21 ? 'evening' : 'night';
    if (root.dataset.daypart !== daypart) root.dataset.daypart = daypart;
  }
  setDaypart();
  window.setInterval(setDaypart, 5 * 60 * 1000);

  /* ---- One sun: a single compositor layer. Its anchor comes from the
     daypart tokens; a fine pointer drifts it a few pixels (transform only,
     no CSS-variable writes, so nothing else repaints). ---- */
  const sun = layer('sun-layer');
  body.prepend(sun);
  let sunTX = 0, sunTY = 0, sunX = 0, sunY = 0;
  function sunTask(dt) {
    const f = 1 - Math.pow(1 - 0.06, dt / 16.7);
    sunX += (sunTX - sunX) * f;
    sunY += (sunTY - sunY) * f;
    sun.style.transform = 'translate3d(' + sunX.toFixed(1) + 'px,' + sunY.toFixed(1) + 'px,0)';
    return Math.abs(sunTX - sunX) > 0.2 || Math.abs(sunTY - sunY) > 0.2;
  }
  function sunDriftEnabled() { return fineQuery.matches && !reduced; }
  sun.classList.toggle('is-tracking', sunDriftEnabled());
  function resetSun() {
    sunTX = sunTY = sunX = sunY = 0;
    siteFrame.remove(sunTask);
    sun.style.transform = '';
  }
  // Blur / mouse leaving: glide back to the daypart anchor instead of jumping.
  function relaxSun() {
    sunTX = sunTY = 0;
    if (sunDriftEnabled() && (sunX || sunY)) siteFrame.add(sunTask);
    else resetSun();
  }

  /* ---- Theme change: a sunrise/sunset sweep, content never moves ---- */
  const sweep = layer('theme-sun-sweep');
  let sweepAnim = null;
  let lastTheme = root.dataset.theme || 'dark';
  document.addEventListener('site-theme-change', (event) => {
    const nextTheme = (event.detail && event.detail.theme) || root.dataset.theme || 'dark';
    if (nextTheme === lastTheme) return;
    lastTheme = nextTheme;
    sweepAnim = stop(sweepAnim);
    sweepAnim = reduced
      ? play(sweep, [{ opacity: 0 }, { opacity: 0.55 }, { opacity: 0 }], { duration: 420, easing: 'ease' })
      : play(sweep, [
          { opacity: 0, transform: 'translate3d(-70%,0,0)' },
          { opacity: 1, transform: 'translate3d(-20%,0,0)', offset: 0.25 },
          { opacity: 0, transform: 'translate3d(70%,0,0)' }
        ], { duration: 900 });
  });

  /* ---- Categories: matte niches; the active one is a lit window. One
     light slides between windows (FLIP on transform, never width). ---- */
  const categories = document.getElementById('categories');
  let placeCategoryLight = null;
  if (categories) {
    const light = document.createElement('span');
    light.className = 'cat-light';
    light.setAttribute('aria-hidden', 'true');
    categories.prepend(light);
    let lastBox = null;
    let lightAnim = null;
    let lightFrame = 0;
    let animateNext = false;
    const measure = () => {
      const active = categories.querySelector('.cat-pill.active');
      if (!active || !active.offsetWidth) return null;
      return { x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight };
    };
    placeCategoryLight = (animate) => {
      const box = measure();
      if (!box) {
        lightAnim = stop(lightAnim);
        light.classList.remove('is-visible');
        categories.classList.remove('has-light');
        lastBox = null;
        return;
      }
      const prev = lastBox;
      const wasVisible = light.classList.contains('is-visible');
      light.style.width = box.w + 'px';
      light.style.height = box.h + 'px';
      light.style.transform = 'translate3d(' + box.x + 'px,' + box.y + 'px,0)';
      light.classList.add('is-visible');
      categories.classList.add('has-light');
      lastBox = box;
      const moved = prev && (prev.x !== box.x || prev.y !== box.y || prev.w !== box.w);
      if (!animate || !wasVisible || !moved || reduced) { lightAnim = stop(lightAnim); return; }
      lightAnim = stop(lightAnim);
      lightAnim = play(light, [
        { transform: 'translate3d(' + prev.x + 'px,' + prev.y + 'px,0) scale(' + (prev.w / box.w).toFixed(3) + ',' + (prev.h / box.h).toFixed(3) + ')' },
        { transform: 'translate3d(' + box.x + 'px,' + box.y + 'px,0) scale(1,1)' }
      ], { duration: 520 });
    };
    const queue = (animate) => {
      animateNext = animateNext || animate;
      if (lightFrame) return;
      lightFrame = window.requestAnimationFrame(() => {
        lightFrame = 0;
        const doAnimate = animateNext;
        animateNext = false;
        placeCategoryLight(doAnimate);
      });
    };
    // Only react to pill changes; the light's own class writes must not
    // re-trigger the observer (that would spin a rAF loop forever).
    new MutationObserver((records) => {
      if (records.some((r) => r.target !== light && r.target !== categories)) queue(true);
    }).observe(categories, {
      attributes: true, subtree: true, attributeFilter: ['class']
    });
    if ('ResizeObserver' in window) new ResizeObserver(() => queue(false)).observe(categories);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => queue(false));
    queue(false);
  }

  /* ---- Room-entry opening: a project arrives like stepping into a
     sunlit room. A warm glow blooms behind the dialog, the surface
     rises forward in perspective, the hero image opens inside a
     soft rounded aperture while settling from a gentle parallax,
     one broad wash of sunlight crosses the material, and the text
     follows in a short stagger. No slit, no line, no filter and no
     blend mode (those can seam on iOS); transient layers live in
     the overlay, rest at opacity 0 and are removed on finish. ---- */
  let depthAnims = [];
  let depthLayers = [];
  let depthDialog = null;
  let depthTimer = 0;
  // Last tap/click, so the room opens from where the visitor touched.
  let depthTap = null;
  document.addEventListener('pointerdown', (event) => {
    depthTap = { x: event.clientX, y: event.clientY, t: Date.now() };
  }, { passive: true, capture: true });
  function depthClamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function freshDepthTap() {
    return depthTap && Date.now() - depthTap.t < 1500 ? depthTap : null;
  }
  function stopDepthOpening() {
    depthAnims.forEach((anim) => stop(anim));
    depthAnims = [];
    depthLayers.forEach((node) => node.remove());
    depthLayers = [];
    if (depthDialog) { depthDialog.classList.remove('depth-opening'); depthDialog = null; }
    if (depthTimer) { window.clearTimeout(depthTimer); depthTimer = 0; }
  }
  function addDepthAnim(el, frames, options) {
    if (!el) return null;
    const anim = play(el, frames, options);
    if (anim) depthAnims.push(anim);
    return anim;
  }
  function addDepthLayer(className, parent, frames, options) {
    const node = layer(className, parent);
    depthLayers.push(node);
    const anim = addDepthAnim(node, frames, options);
    if (anim) {
      anim.onfinish = () => {
        anim.cancel();
        node.remove();
        depthLayers = depthLayers.filter((item) => item !== node);
      };
    } else {
      node.remove();
      depthLayers = depthLayers.filter((item) => item !== node);
    }
    return node;
  }
  function playDepthOpening(el) {
    stopDepthOpening();
    const isLightbox = el.id === 'imageLightbox';
    const dialog = isLightbox ? el : el.querySelector('.project-modal,.modal');
    if (!dialog) return;
    const media = isLightbox
      ? Array.from(el.querySelectorAll('img,video')).find((node) => node.style.display !== 'none')
      : dialog.querySelector('.pm-hero-img,.pm-hero-video,.modal-avatar img');
    const surface = isLightbox && media ? media : dialog;
    const tap = freshDepthTap();
    let origin = '50% 42%';
    if (tap && !isLightbox) {
      const box = dialog.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) {
        const ox = depthClamp((tap.x - box.left) / box.width * 100, 20, 80);
        const oy = depthClamp((tap.y - box.top) / box.height * 100, 15, 70);
        origin = ox.toFixed(1) + '% ' + oy.toFixed(1) + '%';
      }
    }

    if (reduced) {
      addDepthAnim(surface, [{ opacity: 0.35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
      return;
    }

    if (!isLightbox) {
      depthDialog = dialog;
      dialog.classList.add('depth-opening');
      depthTimer = window.setTimeout(stopDepthOpening, 1250);
    }

    // Sunlight blooms in the room behind the dialog, then settles away.
    const glow = addDepthLayer('depth-backdrop-glow', el, [
      { opacity: 0, transform: 'scale(.86)' },
      { opacity: 1, transform: 'scale(1.02)', offset: 0.38 },
      { opacity: 0, transform: 'scale(1.1)' }
    ], { duration: 1050 });
    if (tap && glow.isConnected) {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      glow.style.setProperty('--depth-x', depthClamp(tap.x / vw * 100, 12, 88).toFixed(1) + '%');
      glow.style.setProperty('--depth-y', depthClamp(tap.y / vh * 100, 10, 80).toFixed(1) + '%');
    }

    // The surface comes forward out of the room's depth and settles.
    // In the lightbox the photo is the surface and already has its own
    // entrance below; animating it twice would fight over transform.
    if (surface !== media) {
      addDepthAnim(surface, [
        {
          opacity: 0,
          transformOrigin: origin,
          transform: 'perspective(1400px) translate3d(0,44px,-150px) rotateX(5deg) scale(.935)'
        },
        {
          opacity: 1,
          transformOrigin: origin,
          transform: 'perspective(1400px) translate3d(0,-5px,24px) rotateX(-.7deg) scale(1.009)',
          offset: 0.66
        },
        {
          opacity: 1,
          transformOrigin: origin,
          transform: 'perspective(1400px) translate3d(0,0,0) rotateX(0deg) scale(1)'
        }
      ], { duration: 860 });
    }

    // The hero opens inside a rounded aperture, easing out of parallax.
    if (media) {
      const frames = isLightbox
        ? [
            { opacity: 0, transform: 'scale(.94) translate3d(0,18px,0)' },
            { opacity: 1, transform: 'scale(1.006) translate3d(0,-2px,0)', offset: 0.7 },
            { opacity: 1, transform: 'scale(1) translate3d(0,0,0)' }
          ]
        : [
            {
              clipPath: 'inset(7% 5% 12% 5% round 28px)',
              transform: 'scale(1.14) translate3d(0,-16px,0)'
            },
            {
              clipPath: 'inset(1.5% 1% 3% 1% round 18px)',
              transform: 'scale(1.02) translate3d(0,2px,0)',
              offset: 0.68
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              transform: 'scale(1) translate3d(0,0,0)'
            }
          ];
      addDepthAnim(media, frames, { duration: 1020, delay: 30, fill: 'backwards' });
    }

    // One broad wash of sunlight crosses the material and leaves.
    addDepthLayer('depth-light-wash', el, [
      { opacity: 0, transform: 'translate3d(-14%,-9%,0) scale(1.16)' },
      { opacity: 0.95, transform: 'translate3d(0,0,0) scale(1.03)', offset: 0.42 },
      { opacity: 0, transform: 'translate3d(12%,8%,0) scale(1)' }
    ], { duration: 980, delay: 60, fill: 'backwards' });

    const reveals = isLightbox
      ? el.querySelectorAll('.image-lightbox-nav,.image-lightbox-close,.image-lightbox-counter,.image-lightbox-hint')
      : dialog.querySelectorAll('.pm-gallery,.pm-body,.modal-header,.modal-body');
    reveals.forEach((node, index) => {
      addDepthAnim(node, [
        { opacity: 0, transform: 'translate3d(0,22px,0)' },
        { opacity: 1, transform: 'translate3d(0,0,0)' }
      ], { duration: 640, delay: 170 + index * 85, fill: 'backwards' });
    });
  }
  ['aboutModal', 'projectModal', 'imageLightbox'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    let wasOpen = el.classList.contains('open');
    new MutationObserver(() => {
      const isOpen = el.classList.contains('open');
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      if (isOpen) playDepthOpening(el);
      else stopDepthOpening();
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---- Lantern cursor: aperture closes on buttons, opens on images,
     becomes a caret line on inputs. Transform-only, sleeps when still. ---- */
  const cursor = document.getElementById('neonCursor');
  let cursorEnabled = false;
  let hideCursor = () => {};
  if (cursor) {
    const trails = [];
    let mx = -200, my = -200, cx = -200, cy = -200;
    let visible = false;
    let currentTarget = null;
    const CLICKABLE = 'a,button,[onclick],[role="button"],label,select,summary,.cat-pill,.suggest-chip,.ai-followup-chip,.project-card,.modal-link,.pm-nav-btn,.tour-bot-avatar,.tour-btn';
    const MEDIA = 'img,video,.pm-hero,.pm-gallery-thumb,.featured-card-media,.catalog-card-media';
    const TEXT = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]),textarea,[contenteditable="true"]';
    const setState = (target) => {
      if (target === currentTarget) return;
      currentTarget = target;
      const el = target instanceof Element ? target : null;
      const onText = Boolean(el && el.closest(TEXT));
      const onImage = !onText && Boolean(el && el.closest(MEDIA));
      const hovering = !onText && !onImage && Boolean(el && el.closest(CLICKABLE));
      cursor.classList.toggle('on-text', onText);
      cursor.classList.toggle('on-image', onImage);
      cursor.classList.toggle('hovering', hovering);
    };
    const cursorTask = (dt) => {
      const f = reduced ? 1 : 1 - Math.pow(1 - 0.32, dt / 16.7);
      cx += (mx - cx) * f;
      cy += (my - cy) * f;
      cursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      let moving = Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1;
      for (let i = 0; i < trails.length; i++) {
        const t = trails[i];
        const lead = i === 0 ? { x: cx, y: cy } : trails[i - 1];
        const tf = 1 - Math.pow(1 - (0.24 - i * 0.04), dt / 16.7);
        t.x += (lead.x - t.x) * tf;
        t.y += (lead.y - t.y) * tf;
        t.el.style.transform = 'translate3d(' + t.x.toFixed(1) + 'px,' + t.y.toFixed(1) + 'px,0)';
        if (Math.abs(lead.x - t.x) > 0.1 || Math.abs(lead.y - t.y) > 0.1) moving = true;
      }
      return moving;
    };
    const buildTrails = () => {
      trails.splice(0).forEach((t) => t.el.remove());
      if (reduceQuery.matches) return;
      for (let i = 0; i < 3; i++) {
        const el = layer('neon-cursor-trail');
        el.style.setProperty('--trail-i', String(i));
        trails.push({ el, x: cx, y: cy });
      }
    };
    hideCursor = () => {
      visible = false;
      cursor.classList.add('is-hidden');
      cursor.classList.remove('clicking');
      body.classList.remove('cursor-visible');
      currentTarget = null;
    };
    const enable = () => {
      if (cursorEnabled) return;
      cursorEnabled = true;
      cursor.style.display = '';
      body.classList.add('cursor-enabled');
      cursor.classList.add('is-hidden');
      buildTrails();
    };
    const disable = () => {
      cursorEnabled = false;
      hideCursor();
      siteFrame.remove(cursorTask);
      trails.splice(0).forEach((t) => t.el.remove());
      body.classList.remove('cursor-enabled');
      cursor.style.display = 'none';
    };
    const syncCursorSupport = () => {
      if (fineQuery.matches && !narrowQuery.matches) enable();
      else disable();
    };
    syncCursorSupport();
    fineQuery.addEventListener?.('change', syncCursorSupport);
    narrowQuery.addEventListener?.('change', syncCursorSupport);
    reduceQuery.addEventListener?.('change', () => { if (cursorEnabled) buildTrails(); });

    document.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') {
        if (visible) hideCursor();
        return;
      }
      if (sunDriftEnabled()) {
        sunTX = ((event.clientX / Math.max(1, window.innerWidth)) - 0.5) * 36;
        sunTY = ((event.clientY / Math.max(1, window.innerHeight)) - 0.5) * 22;
        siteFrame.add(sunTask);
      }
      if (!cursorEnabled) return;
      mx = event.clientX;
      my = event.clientY;
      if (!visible) {
        // Appear in place instead of flying in from the last position.
        visible = true;
        cx = mx; cy = my;
        trails.forEach((t) => { t.x = mx; t.y = my; });
        cursor.classList.remove('is-hidden');
        body.classList.add('cursor-visible');
      }
      setState(event.target);
      siteFrame.add(cursorTask);
    }, { passive: true });
    document.addEventListener('pointerover', (event) => {
      if (cursorEnabled && event.pointerType === 'mouse') setState(event.target);
    }, { passive: true });
    document.addEventListener('pointerdown', (event) => {
      if (cursorEnabled && event.pointerType === 'mouse') cursor.classList.add('clicking');
    }, { passive: true });
    const release = () => cursor.classList.remove('clicking');
    document.addEventListener('pointerup', release, { passive: true });
    document.addEventListener('pointercancel', release, { passive: true });
    document.addEventListener('mouseout', (event) => {
      if (event.relatedTarget) return;
      hideCursor();
      relaxSun();
    }, { passive: true });
    // Content can scroll under a still mouse: re-read the target once it settles.
    let scrollCheck = 0;
    window.addEventListener('scroll', () => {
      if (!visible || scrollCheck) return;
      scrollCheck = window.setTimeout(() => {
        scrollCheck = 0;
        if (visible) { currentTarget = null; setState(document.elementFromPoint(mx, my)); }
      }, 120);
    }, { passive: true });
  }

  /* ---- Touch: a pool of sunlight under the finger. Three reusable
     layers, so nothing is ever left in the DOM; each pool has a hard
     lifetime cap and is cleared on scroll, resize, blur and page hide. ---- */
  const POOL_SIZE = 3;
  const pools = [];
  for (let i = 0; i < POOL_SIZE; i++) pools.push({ el: layer('touch-light-pool'), anim: null, id: null, timer: 0, x: 0, y: 0 });
  let poolCursor = 0;
  const activeTouches = new Map();
  const INTERACTIVE = 'a,button,[onclick],[role="button"],label,select,summary,input,textarea';
  function poolAt(x, y) { return 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'; }
  function releasePool(pool, quick) {
    window.clearTimeout(pool.timer);
    pool.timer = 0;
    if (pool.id !== null) activeTouches.delete(pool.id);
    pool.id = null;
    if (!pool.anim) return;
    const from = getComputedStyle(pool.el);
    const startOpacity = Number(from.opacity) || 0;
    const startTransform = from.transform && from.transform !== 'none' ? from.transform : poolAt(pool.x, pool.y) + ' scale(.6)';
    pool.anim = stop(pool.anim);
    if (startOpacity < 0.02) return;
    pool.anim = reduced
      ? play(pool.el, [{ opacity: startOpacity, transform: poolAt(pool.x, pool.y) }, { opacity: 0, transform: poolAt(pool.x, pool.y) }], { duration: quick ? 140 : 320, easing: 'ease-out' })
      : play(pool.el, [
          { opacity: startOpacity, transform: startTransform },
          { opacity: 0, transform: poolAt(pool.x, pool.y) + ' scale(' + (quick ? 0.9 : 1.25) + ')' }
        ], { duration: quick ? 160 : 460 });
    if (pool.anim) {
      const anim = pool.anim;
      anim.onfinish = () => { anim.cancel(); if (pool.anim === anim) pool.anim = null; };
    }
  }
  function clearPools() { pools.forEach((pool) => { window.clearTimeout(pool.timer); pool.timer = 0; pool.id = null; pool.anim = stop(pool.anim); }); activeTouches.clear(); }
  function fadePools() { pools.forEach((pool) => { if (pool.anim) releasePool(pool, true); }); }

  // iOS only paints :active feedback when a touch listener exists.
  document.addEventListener('touchstart', () => {}, { passive: true });
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    if (activeTouches.size >= 1) { fadePools(); return; } // pinch / multi-touch: no pools
    const pool = pools[poolCursor];
    poolCursor = (poolCursor + 1) % POOL_SIZE;
    releasePool(pool, true);
    pool.anim = stop(pool.anim);
    pool.x = event.clientX;
    pool.y = event.clientY;
    pool.id = event.pointerId;
    activeTouches.set(event.pointerId, pool);
    pool.anim = canAnimate ? pool.el.animate(reduced
      ? [{ opacity: 0, transform: poolAt(pool.x, pool.y) }, { opacity: 0.8, transform: poolAt(pool.x, pool.y) }]
      : [{ opacity: 0, transform: poolAt(pool.x, pool.y) + ' scale(.3)' }, { opacity: 0.95, transform: poolAt(pool.x, pool.y) + ' scale(.85)' }],
      { duration: reduced ? 120 : 260, easing: EASE, fill: 'forwards' }) : null;
    // Long press keeps the pool lit, but never longer than 1.6 s.
    pool.timer = window.setTimeout(() => releasePool(pool, false), 1600);
  }, { passive: true });
  let lastTick = 0;
  document.addEventListener('pointerup', (event) => {
    const pool = activeTouches.get(event.pointerId);
    if (!pool) return;
    releasePool(pool, false);
    const target = event.target instanceof Element ? event.target.closest(INTERACTIVE) : null;
    const now = Date.now();
    if (target && event.pointerType === 'touch' && navigator.vibrate && now - lastTick > 250) {
      lastTick = now;
      try { navigator.vibrate(6); } catch (e) {}
    }
  }, { passive: true });
  document.addEventListener('pointercancel', (event) => {
    // The browser took over (scroll / zoom): fade quickly, no tick.
    const pool = activeTouches.get(event.pointerId);
    if (pool) releasePool(pool, true);
  }, { passive: true });

  /* ---- Global cleanup: no effect may outlive its moment. ---- */
  let scrollFade = 0;
  window.addEventListener('scroll', () => {
    if (scrollFade) return;
    scrollFade = window.requestAnimationFrame(() => { scrollFade = 0; fadePools(); });
  }, { passive: true });
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      clearPools();
      if (placeCategoryLight) placeCategoryLight(false);
    });
  }, { passive: true });
  function resetTransient() {
    clearPools();
    sweepAnim = stop(sweepAnim);
    stopDepthOpening();
    hideCursor();
    relaxSun();
  }
  window.addEventListener('blur', resetTransient);
  window.addEventListener('pagehide', resetTransient);
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    resetTransient();
    setDaypart();
    if (placeCategoryLight) placeCategoryLight(false);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetTransient();
    else setDaypart();
  });
  const onMotionChange = () => {
    reduced = reduceQuery.matches;
    sun.classList.toggle('is-tracking', sunDriftEnabled());
    resetTransient();
    if (!sunDriftEnabled()) resetSun();
  };
  reduceQuery.addEventListener?.('change', onMotionChange);
  fineQuery.addEventListener?.('change', onMotionChange);
})();
