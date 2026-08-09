// Soft parallax on hero art, tied to scroll position
(function () {
  var heroArt = document.querySelector('.arc-ring');
  var heroSection = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    if (heroArt && heroSection && y < heroSection.offsetHeight + 200) {
      heroArt.style.transform =
        'translateY(' + y * 0.18 + 'px) scale(' + (1 + y * 0.0002) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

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
