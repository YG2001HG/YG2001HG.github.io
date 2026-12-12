(function () {
  var d = document.documentElement;
  d.classList.add('js');

  /* Optional field photos: a tile whose file is not there yet is removed, never shown empty */
  document.querySelectorAll('img[data-optional]').forEach(function (img) {
    var tile = img.closest('figure');
    function drop() { if (tile) tile.hidden = true; }
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });

  /* Subtle reveal on scroll — above-the-fold stays immediately visible */
  var els = [].slice.call(document.querySelectorAll('.reveal'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -2% 0px' });
    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) el.classList.add('in');
      else io.observe(el);
    });
  }

  /* Lightbox for clickable screenshots & photos */
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.tabIndex = -1;
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', d.lang === 'ko' ? '확대된 사진' : 'Expanded photo');
  var pic = document.createElement('img');
  lightbox.appendChild(pic);
  document.body.appendChild(lightbox);

  function close() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    pic.removeAttribute('src');
    pic.alt = '';
    document.body.style.overflow = '';
  }
  function open(src, alt) {
    pic.src = src;
    pic.alt = alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  lightbox.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  document.querySelectorAll('img.shot, .hero-photo img, .case-photos img, .field-strip img, .case-map img, .case-gallery img, .hero-avatar').forEach(function (img) {
    function trigger(e) {
      if (img.hidden) return;
      e.preventDefault();
      e.stopPropagation();
      open(img.currentSrc || img.src, img.getAttribute('alt') || '');
    }
    img.addEventListener('click', trigger);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') trigger(e);
    });
  });
})();

// Case pages: keep the photo column sticky only when it fits the screen
(function () {
  var aside = document.querySelector('.case-photos');
  if (!aside) return;
  function fit() {
    aside.style.position = aside.offsetHeight > window.innerHeight - 110 ? 'static' : '';
  }
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
})();
