(function () {
  var d = document.documentElement;
  d.classList.add('js');

  /* Auto-detect real photos dropped into assets/photos/ inside showcase cards */
  document.querySelectorAll('.showcase-visual > img.real-photo').forEach(function (img) {
    var box = img.closest('.showcase-visual');
    if (!box) return;
    function show() {
      img.hidden = false;
      box.classList.add('has-photo');
    }
    function hide() {
      img.hidden = true;
      box.classList.remove('has-photo');
    }
    img.addEventListener('load', show);
    img.addEventListener('error', hide);
    if (img.complete) {
      if (img.naturalWidth > 0) show();
      else hide();
    }
  });

  /* Auto-reveal the optional Field Photos gallery section ONLY when at least one real photo exists */
  var stripWrap = document.querySelector('.photo-strip-wrap');
  if (stripWrap) {
    var loadedCount = 0;
    stripWrap.querySelectorAll('.photo-card img').forEach(function (img) {
      var card = img.closest('.photo-card');
      function showCard() {
        card.hidden = false;
        loadedCount++;
        stripWrap.hidden = false;
      }
      function hideCard() {
        card.hidden = true;
      }
      img.addEventListener('load', showCard);
      img.addEventListener('error', hideCard);
      if (img.complete) {
        if (img.naturalWidth > 0) showCard();
        else hideCard();
      }
    });
  }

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

  document.querySelectorAll('img.shot, .photo-card img').forEach(function (img) {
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
