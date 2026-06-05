/* ============================================================
   SAFE 'N' SAVE — Shared App JS
   Nav/footer injection, reveal, interactions
   ============================================================ */
(function () {
  /* Detect which page we're on from the filename */
  var parts = location.pathname.split('/');
  var filename = (parts.pop() || 'index.html').replace('.html', '');
  var IS_BN = filename.indexOf('-bn') > -1;
  var BASE_NAME = filename.replace('-bn', '') || 'index';
  var PAGE = BASE_NAME; /* e.g. 'story', 'family', 'journal-1', 'index' */

  /* ---- PAGE → absolute path maps ---- */
  var EN_PATHS = {
    index:      '/index.html',
    story:      '/pages/en/story.html',
    family:     '/pages/en/family.html',
    offerings:  '/pages/en/offerings.html',
    visit:      '/pages/en/visit.html',
    journal:    '/pages/en/journal.html',
    'journal-1': '/pages/en/journal/journal-1.html',
    'journal-2': '/pages/en/journal/journal-2.html',
    'journal-3': '/pages/en/journal/journal-3.html',
    'journal-4': '/pages/en/journal/journal-4.html',
    'journal-5': '/pages/en/journal/journal-5.html',
    'journal-6': '/pages/en/journal/journal-6.html',
  };
  var BN_PATHS = {
    index:      '/pages/bn/index-bn.html',
    story:      '/pages/bn/story-bn.html',
    family:     '/pages/bn/family-bn.html',
    offerings:  '/pages/bn/offerings-bn.html',
    visit:      '/pages/bn/visit-bn.html',
    journal:    '/pages/bn/journal-bn.html',
    'journal-1': '/pages/bn/journal/journal-1-bn.html',
    'journal-2': '/pages/bn/journal/journal-2-bn.html',
    'journal-3': '/pages/bn/journal/journal-3-bn.html',
    'journal-4': '/pages/bn/journal/journal-4-bn.html',
    'journal-5': '/pages/bn/journal/journal-5-bn.html',
    'journal-6': '/pages/bn/journal/journal-6-bn.html',
  };

  /* NAV labels */
  var NAV_EN = {index:'Home',story:'Our Story',family:'The Family',offerings:'What We Carry',visit:'Visit Us',journal:'Journal'};
  var NAV_BN = {index:'\u09b9\u09cb\u09ae',story:'\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u0997\u09b2\u09cd\u09aa',family:'\u09aa\u09b0\u09bf\u09ac\u09be\u09b0',offerings:'\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09aa\u09a3\u09cd\u09af',visit:'\u0986\u09ae\u09be\u09a6\u09c7\u09b0 \u09b6\u09be\u09b0\u09cd\u0996\u09be',journal:'\u099c\u09be\u09b0\u09cd\u09a8\u09be\u09b2'};

  var NAV_PAGES = ['index','story','family','offerings','visit','journal'];
  var PATHS = IS_BN ? BN_PATHS : EN_PATHS;
  var LABELS = IS_BN ? NAV_BN : NAV_EN;

  function navLink(page) {
    var isJournalPage = PAGE.indexOf('journal-') === 0;
    var isCurrent = (PAGE === page) || (isJournalPage && page === 'journal');
    var cls = isCurrent ? ' active' : '';
    var href = PATHS[page] || EN_PATHS[page];
    var label = IS_BN ? (NAV_BN[page] || NAV_EN[page]) : NAV_EN[page];
    return '<a href="' + href + '" class="' + cls + '" data-nav="' + page + '">' + label + '</a>';
  }

  /* ---- NAV HTML ---- */
  var navHTML = '<nav class="nav" id="nav"><div class="nav-inner">'
    + '<a href="/index.html" class="brand" aria-label="Home">'
    + '<img src="/assets/images/emblem.png" alt="" />'
    + '<span class="bt"><span class="bn">Safe \'N\' Save</span><span class="bs">Safe Quality \xb7 Save Money</span></span>'
    + '</a>'
    + '<button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>'
    + '<div class="nav-links" id="navLinks">'
    + NAV_PAGES.map(navLink).join('')
    + '<button class="lang-btn' + (IS_BN ? ' is-bn' : '') + '" id="langBtn" aria-label="Toggle language"><span class="lb-en">EN</span><span class="lb-div">|</span><span class="lb-bn">\u09ac\u09be\u0982</span></button>'
    + '</div></div></nav>';

  /* ---- FOOTER HTML ---- */
  var footLinks = NAV_PAGES.map(function(p) {
    return '<li><a href="' + (PATHS[p] || EN_PATHS[p]) + '">' + (IS_BN ? (NAV_BN[p] || NAV_EN[p]) : NAV_EN[p]) + '</a></li>';
  }).join('');

  var footHTML = '<footer class="footer"><div class="wrap footer-top">'
    + '<div class="f-brand">'
    + '<img src="/assets/images/emblem.png" alt="" style="height:54px;filter:drop-shadow(0 4px 12px rgba(237,27,36,0.4))" />'
    + '<p class="f-name">Safe \'N\' Save</p>'
    + '<p class="f-tag">' + (IS_BN ? '\u09a8\u09bf\u09b0\u09be\u09aa\u09a6 \u0997\u09c1\u09a3\u09ae\u09be\u09a8 \u00b7 \u0985\u09b0\u09cd\u09a5 \u09b8\u09be\u09b6\u09cd\u09b0\u09af\u09bc' : 'Safe Quality \xb7 Save Money') + '</p>'
    + '<p>Khulna Division\'s largest and most trusted supermarket chain. A family legacy, still growing. Incorporated as Safe N Save Private Limited, July 2025.</p>'
    + '</div>'
    + '<div><h5>New Market Branch</h5><ul><li>Irfan Market</li><li>20 KDA Approach Road</li><li>Khulna, Bangladesh</li><li>+880 14 0400 4501</li><li>9 AM \u2013 10 PM, Daily</li></ul></div>'
    + '<div><h5>Boyra Branch</h5><ul><li>Nasir Tower</li><li>87 Mojgunni C/R Area</li><li>Boyra Bazar, Khulna</li><li>+880 13 3493 3448</li><li>9 AM \u2013 10 PM, Daily</li></ul></div>'
    + '<div><h5>' + (IS_BN ? '\u09a8\u09cd\u09af\u09be\u09ad\u09bf\u0997\u09c7\u099f' : 'Navigate') + '</h5><ul>' + footLinks + '</ul></div>'
    + '</div>'
    + '<div class="wrap footer-bottom"><span>\u00a9 2025 <span class="grad">Safe N Save Private Limited</span>, Khulna, Bangladesh.</span><span>Designed by <span class="grad">Ayesha Irfan</span></span></div>'
    + '</footer>';

  /* ---- BACKGROUND ORBS ---- */
  var bgHTML = '<div class="bg-field"></div><div class="orb r"></div><div class="orb g"></div>';

  /* ---- INJECT ---- */
  document.body.insertAdjacentHTML('afterbegin', bgHTML + navHTML);
  document.body.insertAdjacentHTML('beforeend', footHTML);

  /* ---- NAV SCROLL ---- */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- MOBILE MENU ---- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  /* Inject scrim element */
  var scrim = document.createElement('div');
  scrim.className = 'nav-scrim';
  document.body.appendChild(scrim);

  function closeMenu() {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    scrim.classList.remove('visible');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    scrim.classList.toggle('visible', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { closeMenu(); }
  });
  scrim.addEventListener('click', closeMenu);

  /* ---- SCROLL REVEAL (progressive) ---- */
  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  function revealCheck() {
    var vh = window.innerHeight;
    for (var i = revealEls.length - 1; i >= 0; i--) {
      var r = revealEls[i].getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        revealEls[i].classList.add('in');
        revealEls.splice(i, 1);
      }
    }
  }
  requestAnimationFrame(function () {
    document.documentElement.classList.add('js-anim');
    revealCheck();
    window.addEventListener('scroll', revealCheck, { passive: true });
    window.addEventListener('resize', revealCheck, { passive: true });
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('in'); });
      revealEls.length = 0;
    }, 3000);
  });

  /* ---- CARD GLOW FOLLOW (pointer light) ---- */
  document.addEventListener('mousemove', function (e) {
    var cards = document.querySelectorAll('.card, .founder-card, .blog-card, .branch');
    cards.forEach(function (c) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---- ANIMATED COUNTERS ---- */
  function animateCounters() {
    var els = document.querySelectorAll('[data-count]');
    els.forEach(function (el) {
      if (el.dataset.done) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
        el.dataset.done = '1';
        var target = parseInt(el.dataset.count, 10);
        var prefix = el.dataset.prefix || '';
        var suffix = el.dataset.suffix || '';
        var dur = 1600, start = Date.now();
        (function tick() {
          var p = Math.min(1, (Date.now() - start) / dur);
          p = 1 - Math.pow(1 - p, 4);
          el.textContent = prefix + Math.round(target * p) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })();
      }
    });
  }
  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters();

  /* ---- EN / BN LANGUAGE TOGGLE ---- */
  if (IS_BN) {
    document.documentElement.classList.add('lang-bn');
    var bs = document.querySelector('.brand .bs');
    if (bs) bs.textContent = '\u09a8\u09bf\u09b0\u09be\u09aa\u09a6 \u0997\u09c1\u09a3\u09ae\u09be\u09a8 \u00b7 \u0985\u09b0\u09cd\u09a5 \u09b8\u09be\u09b6\u09cd\u09b0\u09af\u09bc';
    var brandLink = document.querySelector('.brand');
    if (brandLink) brandLink.href = '/pages/bn/index-bn.html';
  }

  document.addEventListener('click', function(e) {
    if (e.target.closest('#langBtn')) {
      var target = IS_BN ? (EN_PATHS[PAGE] || '/index.html') : (BN_PATHS[PAGE] || '/pages/bn/index-bn.html');
      location.href = target;
    }
  });

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
})();
