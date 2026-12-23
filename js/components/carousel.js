/* ==========================================================================
   Precizen Engineering — Premium Hero Image Carousel
   Features: fade + gentle Ken Burns zoom, arrows, pagination dots, counter,
   auto-rotation, pause on hover/focus/button, touch/swipe, keyboard arrows,
   ARIA accessibility & prefers-reduced-motion support.
   ========================================================================== */

(function () {
  const AUTO_INTERVAL = 4500;

  function createCarousel(container) {
    const slides = window.PRECIZEN.HERO_SLIDES || [];
    if (!container || !slides.length) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0;
    let isPaused = false;
    let isControlPaused = false;
    let timer = null;
    let touchStartX = 0;

    const slidesHtml = slides.map(function (s, i) {
      const loadingAttr = i === 0 ? 'eager' : 'lazy';
      const fetchAttr = i === 0 ? ' fetchpriority="high"' : '';
      return (
        '<div class="hero-slide' + (i === 0 ? ' is-active' : '') + '" role="group" aria-roledescription="slide" aria-label="Slide ' + (i + 1) + ' of ' + slides.length + '">' +
        '  <img class="hero-slide__bg" src="' + s.image + '" alt="" loading="' + loadingAttr + '"' + fetchAttr + ' decoding="async" />' +
        '  <div class="hero-slide__overlay"></div>' +
        '  <div class="container hero-slide__content">' +
        '    <div class="hero-slide__box">' +
        '      <div class="hero-slide__badge"><span class="badge badge--dark" data-i18n="' + s.badgeKey + '"></span></div>' +
        '      <' + (i === 0 ? 'h1' : 'h2') + ' class="hero-slide__title" data-i18n="' + s.titleKey + '"></' + (i === 0 ? 'h1' : 'h2') + '>' +
        '      <p class="hero-slide__subtitle" data-i18n="' + s.subtitleKey + '"></p>' +
        '      <div class="hero-slide__actions">' +
        '        <a href="' + s.primaryHref + '" class="btn btn--primary btn--lg">' +
        '          <span data-i18n="' + s.primaryCtaKey + '"></span>' +
        '          <svg class="arrow-shift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
        '        </a>' +
        '        <a href="' + s.secondaryHref + '" class="btn btn--outline-light btn--lg" data-i18n="' + s.secondaryCtaKey + '"></a>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>'
      );
    }).join('');

    const dotsHtml = slides.map(function (_, i) {
      return '<button type="button" class="hero-dot' + (i === 0 ? ' is-active' : '') + '" data-slide-to="' + i + '" aria-label="Go to slide ' + (i + 1) + '" aria-current="' + (i === 0 ? 'true' : 'false') + '"></button>';
    }).join('');

    container.innerHTML =
      slidesHtml +
      '<button type="button" class="hero-arrow hero-arrow--prev" data-hero-prev data-i18n-aria="hero.prevSlide" aria-label="Previous slide">' +
      '  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
      '</button>' +
      '<button type="button" class="hero-arrow hero-arrow--next" data-hero-next data-i18n-aria="hero.nextSlide" aria-label="Next slide">' +
      '  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
      '</button>' +
      '<div class="container hero-bottom-bar">' +
      '  <div class="hero-dots" role="tablist" aria-label="Slide pagination">' + dotsHtml + '</div>' +
      '  <div class="hero-counter">' +
      '    <span id="hero-counter-text">01 / 0' + slides.length + '</span>' +
      '    <button type="button" class="hero-pause-btn" id="hero-pause-btn" aria-label="Pause slideshow">' +
      '      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>' +
      '    </button>' +
      '  </div>' +
      '</div>' +
      '<div class="hero-progress" aria-hidden="true"><div class="hero-progress__bar" id="hero-progress-bar"></div></div>';

    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(container);

    const slideEls = container.querySelectorAll('.hero-slide');
    const dotEls = container.querySelectorAll('.hero-dot');
    const counterText = container.querySelector('#hero-counter-text');
    const pauseBtn = container.querySelector('#hero-pause-btn');
    const progressBar = container.querySelector('#hero-progress-bar');

    function restartProgressBar() {
      if (!progressBar) return;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      if (isPaused || isControlPaused || reducedMotion) return;
      void progressBar.offsetWidth;
      progressBar.style.transition = 'width ' + AUTO_INTERVAL + 'ms linear';
      progressBar.style.width = '100%';
    }

    function updatePauseBtn() {
      if (!pauseBtn) return;
      const t = window.PRECIZEN.i18n.t;
      if (isPaused) {
        pauseBtn.setAttribute('aria-label', t('hero.play'));
        pauseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      } else {
        pauseBtn.setAttribute('aria-label', t('hero.pause'));
        pauseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      }
    }

    function goTo(nextIdx) {
      index = (nextIdx + slides.length) % slides.length;
      slideEls.forEach(function (el, i) { el.classList.toggle('is-active', i === index); });
      dotEls.forEach(function (el, i) {
        el.classList.toggle('is-active', i === index);
        el.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
      if (counterText) {
        counterText.textContent = '0' + (index + 1) + ' / 0' + slides.length;
      }
      restartProgressBar();
    }

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
      if (progressBar) {
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
      }
    }

    function startTimer() {
      stopTimer();
      if (isPaused || isControlPaused) return;
      restartProgressBar();
      timer = setInterval(function () { goTo(index + 1); }, AUTO_INTERVAL);
    }

    container.querySelector('[data-hero-prev]').addEventListener('click', function () {
      goTo(index - 1);
      startTimer();
    });
    container.querySelector('[data-hero-next]').addEventListener('click', function () {
      goTo(index + 1);
      startTimer();
    });
    dotEls.forEach(function (dot) {
      dot.addEventListener('click', function () {
        goTo(Number(dot.getAttribute('data-slide-to')));
        startTimer();
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        isPaused = !isPaused;
        updatePauseBtn();
        if (isPaused) stopTimer(); else startTimer();
      });
    }

    // Pause only while interacting with controls/buttons or keyboard focus (except pause toggle)
    container.querySelectorAll('.hero-arrow, .hero-dot, .hero-slide__actions .btn').forEach(function (el) {
      el.addEventListener('mouseenter', function () { isControlPaused = true; stopTimer(); });
      el.addEventListener('mouseleave', function () { isControlPaused = false; startTimer(); });
    });
    container.addEventListener('focusin', function (e) {
      if (e.target && e.target.id === 'hero-pause-btn') return;
      isControlPaused = true;
      stopTimer();
    });
    container.addEventListener('focusout', function () {
      isControlPaused = false;
      startTimer();
    });

    // Keyboard navigation
    container.setAttribute('tabindex', '0');
    container.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); startTimer(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); startTimer(); }
    });

    // Touch / swipe support
    container.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    container.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        goTo(dx < 0 ? index + 1 : index - 1);
        startTimer();
      }
    }, { passive: true });

    document.addEventListener('precizen:langchange', updatePauseBtn);
    updatePauseBtn();
    startTimer();
  }

  window.PRECIZEN.carousel = { create: createCarousel };
})();
