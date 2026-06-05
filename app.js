/* ============================================================
   SAFE 'N' SAVE — Shared App JS
   Nav/footer injection, reveal, interactions
   ============================================================ */
(function () {
  var PAGE = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  
  /* ---- NAV ---- */
  var NAV_EN = {index:'Home',story:'Our Story',family:'The Family',offerings:'What We Carry',visit:'Visit Us',journal:'Journal'};
  var NAV_BN = {index:'হোম',story:'আমাদের গল্প',family:'পরিবার',offerings:'আমাদের পণ্য',visit:'আমাদের শাখা',journal:'জার্নাল'};

  function navLink(page, label) {
    var cls = (PAGE === page || (PAGE.indexOf('journal-') === 0 && page === 'journal')) ? ' active' : '';
    var bn = NAV_BN[page] || label;
    return '<a href="' + page + '.html" class="' + cls + '" data-nav="' + page + '" data-bn="' + bn + '">' + label + '</a>';
  }

  var navHTML = '<nav class="nav" id="nav"><div class="nav-inner">'
    + '<a href="index.html" class="brand" aria-label="Home">'
    + '<img src="images/emblem.png" alt="" />'
    + '<span class="bt"><span class="bn">Safe \'N\' Save</span><span class="bs">Safe Quality · Save Money</span></span>'
    + '</a>'
    + '<button class="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>'
    + '<div class="nav-links" id="navLinks">'
    + navLink('index', 'Home')
    + navLink('story', 'Our Story')
    + navLink('family', 'The Family')
    + navLink('offerings', 'What We Carry')
    + navLink('visit', 'Visit Us')
    + navLink('journal', 'Journal')
    + '<button class="lang-btn" id="langBtn" aria-label="Toggle language"><span class="lb-en">EN</span><span class="lb-div">|</span><span class="lb-bn">বাং</span></button>'
    + '</div></div></nav>';

  /* ---- FOOTER ---- */
  var footHTML = '<footer class="footer"><div class="wrap footer-top">'
    + '<div class="f-brand">'
    + '<img src="images/emblem.png" alt="" style="height:54px;filter:drop-shadow(0 4px 12px rgba(237,27,36,0.4))" />'
    + '<p class="f-name">Safe \'N\' Save</p>'
    + '<p class="f-tag">Safe Quality · Save Money</p>'
    + '<p>Khulna Division\'s largest and most trusted supermarket chain. A family legacy, still growing. Incorporated as Safe N Save Private Limited, July 2025.</p>'
    + '</div>'
    + '<div><h5>New Market Branch</h5><ul><li>Irfan Market</li><li>20 KDA Approach Road</li><li>Khulna, Bangladesh</li><li>+880 14 0400 4501</li><li>9 AM – 10 PM, Daily</li></ul></div>'
    + '<div><h5>Boyra Branch</h5><ul><li>Nasir Tower</li><li>87 Mojgunni C/R Area</li><li>Boyra Bazar, Khulna</li><li>+880 13 3493 3448</li><li>9 AM – 10 PM, Daily</li></ul></div>'
    + '<div><h5>Navigate</h5><ul>'
    + '<li><a href="index.html">Home</a></li>'
    + '<li><a href="story.html">Our Story</a></li>'
    + '<li><a href="family.html">The Family</a></li>'
    + '<li><a href="offerings.html">What We Carry</a></li>'
    + '<li><a href="visit.html">Visit Us</a></li>'
    + '<li><a href="journal.html">Journal</a></li>'
    + '</ul></div>'
    + '</div>'
    + '<div class="wrap footer-bottom"><span>© 2025 <span class="grad">Safe N Save Private Limited</span>, Khulna, Bangladesh.</span><span>Designed by <span class="grad">Ayesha Irfan</span></span></div>'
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
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.classList.remove('open'); }
  });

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
  var IS_BN = PAGE.indexOf('-bn') > -1;
  var BASE_PAGE = PAGE.replace('-bn', '');

  if (IS_BN) {
    document.documentElement.classList.add('lang-bn');
    setTimeout(function() {
      document.querySelectorAll('[data-nav]').forEach(function (a) {
        var key = a.dataset.nav;
        if (NAV_BN[key]) a.textContent = NAV_BN[key];
        a.href = key + '-bn.html';
      });
      var bs = document.querySelector('.brand .bs');
      if (bs) bs.textContent = '\u09a8\u09bf\u09b0\u09be\u09aa\u09a6 \u0997\u09c1\u09a3\u09ae\u09be\u09a8 \u00b7 \u0985\u09b0\u09cd\u09a5 \u09b8\u09be\u09b6\u09cd\u09b0\u09af\u09bc';
      var lb = document.getElementById('langBtn');
      if (lb) lb.classList.add('is-bn');
      var ft = document.querySelector('.f-tag');
      if (ft) ft.textContent = '\u09a8\u09bf\u09b0\u09be\u09aa\u09a6 \u0997\u09c1\u09a3\u09ae\u09be\u09a8 \u00b7 \u0985\u09b0\u09cd\u09a5 \u09b8\u09be\u09b6\u09cd\u09b0\u09af\u09bc';
      document.querySelectorAll('.footer a').forEach(function(a) {
        if (a.href && a.href.endsWith('.html') && a.href.indexOf('-bn') === -1) {
          a.href = a.href.replace('.html', '-bn.html');
        }
      });
      var brandLink = document.querySelector('.brand');
      if (brandLink) brandLink.href = 'index-bn.html';
    }, 0);
  }

  document.addEventListener('click', function(e) {
    if (e.target.closest('#langBtn')) {
      if (IS_BN) { location.href = BASE_PAGE + '.html'; }
      else { location.href = PAGE + '-bn.html'; }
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
