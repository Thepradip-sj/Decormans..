(function () {
  window.__animInit = true;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // [selector, animation class, stagger step in seconds]
  // Selectors that don't exist on a page are simply skipped.
  var rules = [
    ['.section-title',                      'reveal-up',    0],
    // Home page
    ['.enquiry__box h4, .enquiry__box h2',  'reveal-up',    0.1],
    ['.enquiry__field, .enquiry__full',     'reveal-up',    0.08],
    ['.work__slider',                       'reveal-up',    0],
    ['.why-content > *',                    'reveal-right',  0.1],
    ['.why-image-wrap',                     'reveal-left', 0],
    ['.designs__card',                      'reveal-up',    0.15],
    // About (also used on the home page)
    ['.about-content > *',                  'reveal-left',  0.12],
    ['.about-image-wrap',                   'reveal-right', 0],
    // Services page
    ['.service-v2-card',                    'reveal-up',    0.12],
    // Projects page
    ['.project-tabs',                       'reveal-up',    0],
    ['.project-wrap',                       'reveal-up',    0.12],
    // Contact page
    ['.studio',                             'reveal-left',  0],
    ['.info',                               'reveal-up',    0.1],
    ['.form-card',                          'reveal-right', 0],
    // Shared
    ['.stats__item',                        'reveal-up',    0.15],
    ['.footer__col',                        'reveal-up',    0.12]
  ];

  var targets = [];
  rules.forEach(function (r) {
    var perParent = new Map();   // stagger restarts inside each parent / grid / tab
    document.querySelectorAll(r[0]).forEach(function (el) {
      if (el.classList.contains('reveal')) return;
      var i = perParent.get(el.parentNode) || 0;
      perParent.set(el.parentNode, i + 1);
      el.classList.add('reveal', r[1]);
      el.style.setProperty('--d', Math.min(i * r[2], 0.6).toFixed(2) + 's');
      targets.push(el);
    });
  });

  // Count-up for numbers like "10,000+ Homes Delivered"
  function countUp(el) {
    var m = el.textContent.trim().match(/^([\d,]+)(.*)$/);
    if (!m) return;
    var end = parseInt(m[1].replace(/,/g, ''), 10), rest = m[2], start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString('en-IN') + rest;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function show(el) {
    el.classList.add('is-visible');
    if (el.matches('.stats__item')) {
      var h = el.querySelector('h3');
      if (h && !reduce) countUp(h);
    }
    // Hand control back to your own CSS once the reveal has finished
    setTimeout(function () {
      el.classList.remove('reveal', 'reveal-up', 'reveal-left', 'reveal-right', 'reveal-zoom', 'is-visible');
      el.style.removeProperty('--d');
    }, 1900);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) { io.observe(el); });
})();
