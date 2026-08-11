(function () {
  // Hero parallax: scroll lag (kinda-fixed) + layered depth + pointer tilt
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroSection = document.querySelector('.hero');
  var heroArt = document.querySelector('.hero-art');
  var layers = heroArt ? heroArt.querySelectorAll('.hero-layer') : [];

  if (!reduceMotion && heroSection && heroArt && layers.length) {
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var scrollY = window.scrollY || 0;
    var ticking = false;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function clamp(n, min, max) {
      return Math.max(min, Math.min(max, n));
    }

    function render() {
      ticking = false;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      // Lag behind scroll so the art feels almost fixed in place
      var maxScroll = heroSection.offsetHeight + 160;
      var progress = clamp(scrollY / maxScroll, 0, 1);
      var stickyY = scrollY * 0.32;

      var tiltY = currentX * 7;
      var tiltX = -currentY * 5;
      heroArt.style.transform =
        'perspective(900px) rotateX(' +
        tiltX.toFixed(2) +
        'deg) rotateY(' +
        tiltY.toFixed(2) +
        'deg) translate3d(0,' +
        stickyY.toFixed(1) +
        'px,0) scale(' +
        (1 + progress * 0.03).toFixed(4) +
        ')';

      for (var i = 0; i < layers.length; i++) {
        var depth = parseFloat(layers[i].getAttribute('data-depth') || '0.2');
        var lx = currentX * depth * 28;
        var ly = currentY * depth * 22 - scrollY * depth * 0.22;
        var base = layers[i].getAttribute('data-base-transform') || '';
        layers[i].style.transform =
          base +
          ' translate3d(' +
          lx.toFixed(1) +
          'px,' +
          ly.toFixed(1) +
          'px,0)';
      }
    }

    function requestRender() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(render);
      }
    }

    // Preserve SVG attribute transforms (e.g. tooth position) as CSS-friendly values
    for (var j = 0; j < layers.length; j++) {
      var attr = layers[j].getAttribute('transform');
      if (attr) {
        var cssBase = attr.replace(
          /translate\(\s*([-\d.]+)[,\s]+([-\d.]+)\s*\)/i,
          'translate($1px, $2px)'
        );
        layers[j].setAttribute('data-base-transform', cssBase);
        layers[j].removeAttribute('transform');
      }
    }

    // Keep easing alive while pointer values settle
    var settling = false;
    function settleLoop() {
      var moving =
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001;
      if (moving) {
        requestRender();
        window.requestAnimationFrame(settleLoop);
      } else {
        settling = false;
        requestRender();
      }
    }
    function kickSettle() {
      if (!settling) {
        settling = true;
        window.requestAnimationFrame(settleLoop);
      }
    }

    window.addEventListener(
      'scroll',
      function () {
        scrollY = window.scrollY || 0;
        requestRender();
      },
      { passive: true }
    );

    if (finePointer) {
      heroSection.addEventListener('pointermove', function (e) {
        var rect = heroSection.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        heroArt.classList.add('is-tilting');
        kickSettle();
      });
      heroSection.addEventListener('pointerleave', function () {
        targetX = 0;
        targetY = 0;
        heroArt.classList.remove('is-tilting');
        kickSettle();
      });
    }

    requestRender();
  }

  // Reveal-on-scroll for cards
  var revealEls = document.querySelectorAll(
    '.service-card, .review-card, .info-panel, .team-card'
  );
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  // Self-upgrading photo placeholders: each .img-placeholder contains an
  // <img> pointing at /images/<file>. If the file doesn't exist yet, the
  // decorative placeholder pattern stays visible. As soon as the real photo
  // is added to the repo with the same filename, it swaps in automatically —
  // no HTML/CSS edits required. See images/README.md for the exact list.
  document.querySelectorAll('.img-placeholder img').forEach(function (img) {
    var wrap = img.closest('.img-placeholder');
    img.addEventListener('load', function () {
      wrap.classList.add('has-photo');
    });
    img.addEventListener('error', function () {
      wrap.classList.remove('has-photo');
      img.style.display = 'none';
    });
    // In case the image is already cached/loaded by the time this runs.
    if (img.complete && img.naturalWidth > 0) {
      wrap.classList.add('has-photo');
    }
  });
})();
