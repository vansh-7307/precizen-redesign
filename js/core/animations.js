/* ==========================================================================
   Precizen Engineering — Subtle Motion & Interaction Utilities
   Scroll reveals, count-up statistics, sticky header elevation, back-to-top,
   and graceful image fallbacks. Respects prefers-reduced-motion.
   ========================================================================== */

(function () {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px 80px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  }

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-target') || 0);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1200;

    if (reducedMotion || !target) {
      el.textContent = target + suffix;
      return;
    }

    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = val + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function updateSuffixes() {
      counters.forEach(function (el) {
        const suffixKey = el.getAttribute('data-suffix-key');
        if (suffixKey && window.PRECIZEN.i18n) {
          const s = window.PRECIZEN.i18n.t(suffixKey);
          el.setAttribute('data-suffix', s);
          if (el.dataset.counted === 'true') {
            el.textContent = el.getAttribute('data-target') + s;
          }
        }
      });
    }
    updateSuffixes();
    document.addEventListener('precizen:langchange', updateSuffixes);

    if (reducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.dataset.counted = 'true';
        el.textContent = el.getAttribute('data-target') + (el.getAttribute('data-suffix') || '');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && entry.target.dataset.counted !== 'true') {
          entry.target.dataset.counted = 'true';
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  function initScrollUI() {
    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      const header = document.getElementById('site-header');
      const topBtn = document.getElementById('back-to-top');
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 380);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.addEventListener('click', function (e) {
      const btn = e.target.closest('#back-to-top');
      if (btn) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  function handleImageFallback(img, label) {
    if (!img || img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    const parent = img.parentElement;
    if (!parent) return;
    img.style.display = 'none';
    const box = document.createElement('div');
    box.className = 'img-fallback';
    box.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' +
      '<polyline points="21 15 16 10 5 21"/></svg>' +
      '<span>' + (window.PRECIZEN.i18n ? window.PRECIZEN.i18n.escapeHtml(label || img.alt || 'Image') : (label || 'Image')) + '</span>';
    parent.appendChild(box);
  }

  function init() {
    initReveals();
    initCounters();
    initScrollUI();
  }

  window.PRECIZEN.animations = {
    init: init,
    refreshReveals: initReveals,
    handleImageFallback: handleImageFallback,
  };

  document.addEventListener('DOMContentLoaded', function () {
    // Wait briefly so layout.js injects header/footer elements
    setTimeout(init, 0);
  });
})();
