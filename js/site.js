// Shared site behavior: header shrink-on-scroll, mobile nav toggle, broken-photo fallback.
(function () {
  // Swap any photo that fails to load for a plain placeholder instead of a broken-image icon.
  document.querySelectorAll('img.img-cover').forEach(function (img) {
    img.addEventListener('error', function () {
      var ph = document.createElement('div');
      ph.className = 'img-placeholder';
      ph.style.cssText = img.getAttribute('style') || '';
      ph.textContent = img.alt || 'Photo coming soon';
      img.replaceWith(ph);
    }, { once: true });
  });

  // Wordmark logos fall back to text if the logo file is missing or unreadable.
  document.querySelectorAll('img[alt="Cavalier Clays"]').forEach(function (img) {
    img.addEventListener('error', function () {
      var span = document.createElement('span');
      span.textContent = 'CAVALIER CLAYS';
      span.style.cssText = 'font-family:var(--font-heading);font-weight:var(--font-heading-weight);' +
        'font-size:' + (img.style.height === '120px' ? '26px' : '18px') + ';letter-spacing:-0.01em;color:var(--color-text);white-space:nowrap';
      img.replaceWith(span);
    }, { once: true });
  });

  var nav = document.querySelector('.nav');
  if (!nav) return;

  var logo = nav.querySelector('.nav-brand img');
  function onScroll() {
    var small = window.scrollY > 40;
    nav.classList.toggle('nav--scrolled', small);
    nav.style.paddingBlock = small ? '6px' : '14px';
    if (logo) logo.style.height = small ? '44px' : '64px';
    nav.style.boxShadow = small ? 'var(--shadow-sm)' : 'none';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = nav.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      });
    });
  }
})();
