/* ============================================================
   SAFE 'N' SAVE — Interactions
   ============================================================ */
(function () {
  // --- Nav scroll state ---
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile menu ---
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // --- Scroll reveal (progressive enhancement) ---
  // Only arm the hide-then-reveal once we confirm the page is actively painting
  // (rAF fires). In throttled/offscreen contexts rAF never fires, so we leave
  // content fully visible instead of trapping it at opacity:0.
  var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = els.length - 1; i >= 0; i--) {
      var r = els[i].getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        els[i].classList.add('in');
        els.splice(i, 1);
      }
    }
  }
  requestAnimationFrame(function () {
    document.documentElement.classList.add('js-anim');
    revealCheck();
    window.addEventListener('scroll', revealCheck, { passive: true });
    window.addEventListener('resize', revealCheck, { passive: true });
    // safety net: reveal anything still hidden after a moment
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('in'); });
      els.length = 0;
    }, 2600);
  });
})();
