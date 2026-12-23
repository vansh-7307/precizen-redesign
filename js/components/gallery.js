/* ==========================================================================
   Precizen Engineering — Interactive Gallery & Accessible Lightbox
   Supports category filters, keyboard navigation (Prev/Next/Escape),
   lazy loading, and graceful fallback states.
   ========================================================================== */

(function () {
  let activeItems = [];
  let activeIndex = 0;
  let lightboxEl = null;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement('div');
    lightboxEl.className = 'lightbox';
    lightboxEl.id = 'precizen-lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.setAttribute('aria-label', 'Enlarged image viewer');
    lightboxEl.innerHTML =
      '<div class="lightbox__dialog">' +
      '  <button type="button" class="lightbox__close" data-lb-close aria-label="Close lightbox">' +
      '    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      '  </button>' +
      '  <div class="lightbox__stage">' +
      '    <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Previous image">' +
      '      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>' +
      '    </button>' +
      '    <img class="lightbox__img" id="lb-img" src="" alt="" />' +
      '    <button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Next image">' +
      '      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>' +
      '    </button>' +
      '  </div>' +
      '  <div class="lightbox__caption">' +
      '    <span class="lightbox__title" id="lb-title"></span>' +
      '    <span class="lightbox__meta" id="lb-meta"></span>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(lightboxEl);

    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) close();
    });
    lightboxEl.querySelector('[data-lb-close]').addEventListener('click', close);
    lightboxEl.querySelector('[data-lb-prev]').addEventListener('click', function () { show(activeIndex - 1); });
    lightboxEl.querySelector('[data-lb-next]').addEventListener('click', function () { show(activeIndex + 1); });

    document.addEventListener('keydown', function (e) {
      if (!lightboxEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(activeIndex - 1);
      if (e.key === 'ArrowRight') show(activeIndex + 1);
    });

    return lightboxEl;
  }

  function show(idx) {
    if (!activeItems.length) return;
    activeIndex = (idx + activeItems.length) % activeItems.length;
    const item = activeItems[activeIndex];
    const lb = ensureLightbox();
    const img = lb.querySelector('#lb-img');
    img.src = item.src;
    img.alt = item.title;
    lb.querySelector('#lb-title').textContent = item.title;
    lb.querySelector('#lb-meta').textContent = (activeIndex + 1) + ' / ' + activeItems.length + (item.category ? ' · ' + item.category : '');
    const showNav = activeItems.length > 1;
    lb.querySelector('[data-lb-prev]').style.display = showNav ? 'inline-flex' : 'none';
    lb.querySelector('[data-lb-next]').style.display = showNav ? 'inline-flex' : 'none';
  }

  function open(items, startIdx) {
    activeItems = items;
    const lb = ensureLightbox();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    show(startIdx || 0);
    lb.querySelector('[data-lb-close]').focus();
  }

  function close() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function bindGallery(root) {
    const scope = root || document;
    const filterButtons = scope.querySelectorAll('[data-gallery-filter]');
    const cards = Array.from(scope.querySelectorAll('[data-gallery-card]'));

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-gallery-filter');
        filterButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          const match = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    cards.forEach(function (card) {
      const trigger = card.querySelector('.gallery-card__trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        const visibleCards = cards.filter(function (c) { return !c.classList.contains('is-hidden'); });
        const items = visibleCards.map(function (c) {
          return {
            src: c.getAttribute('data-src'),
            title: c.getAttribute('data-title'),
            category: c.getAttribute('data-cat-label') || '',
          };
        });
        const idx = visibleCards.indexOf(card);
        open(items, idx >= 0 ? idx : 0);
      });
    });
  }

  window.PRECIZEN.gallery = {
    bind: bindGallery,
    openLightbox: open,
  };
})();
