/* ==========================================================================
   Precizen Engineering — Products List & Product Detail Renderer
   Includes original-site responsive framing, cursor-tracking hover zoom
   (1.8x transform-origin tracking), and click-to-open Lightbox popup.
   ========================================================================== */

(function () {
  const { PRODUCTS } = window.PRECIZEN;
  const ZOOM_ICON =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' +
    '<line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';

  const supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function attachCursorZoom(container, scale) {
    if (!container || !supportsHover || reducedMotion) return;
    const img = container.querySelector('img');
    if (!img) return;
    const factor = scale || 1.8;

    container.addEventListener('mousemove', function (e) {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      img.style.transformOrigin = x.toFixed(1) + '% ' + y.toFixed(1) + '%';
      img.style.transform = 'scale(' + factor + ')';
    });

    container.addEventListener('mouseleave', function () {
      img.style.transformOrigin = 'center center';
      img.style.transform = 'scale(1)';
    });
  }

  function renderProductsList(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;

    function build() {
      const { t, escapeHtml } = window.PRECIZEN.i18n;
      el.innerHTML = PRODUCTS.map(function (p, i) {
        const title = t(p.titleKey);
        const intro = t(p.introKey);
        const detailUrl = 'product-detail.html?slug=' + encodeURIComponent(p.slug);
        return (
          '<article class="product-card reveal reveal-delay-' + ((i % 3) + 1) + '" data-product-card data-category="' + p.category + '">' +
          '  <div class="product-card__media" data-zoom-box>' +
          '    <a href="' + detailUrl + '" style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">' +
          '      <img src="' + p.image + '" alt="' + escapeHtml(title) + '" loading="lazy" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, this.alt)" />' +
          '    </a>' +
          '    <button type="button" class="product-card__zoom-hint" data-product-lightbox="' + i + '" aria-label="' + escapeHtml(t('gallery.zoomAria') + ': ' + title) + '">' + ZOOM_ICON + '</button>' +
          '  </div>' +
          '  <div class="product-card__body">' +
          '    <h3 class="product-card__title">' + escapeHtml(title) + '</h3>' +
          '    <p class="product-card__desc">' + escapeHtml(intro) + '</p>' +
          '    <a href="' + detailUrl + '" class="btn btn--secondary btn--sm">' +
          '      <span>' + escapeHtml(t('products.viewDetails')) + '</span>' +
          '      <svg class="arrow-shift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
          '    </a>' +
          '  </div>' +
          '</article>'
        );
      }).join('');

      el.querySelectorAll('[data-zoom-box]').forEach(function (box) {
        attachCursorZoom(box, 1.8);
      });

      el.querySelectorAll('[data-product-lightbox]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (!window.PRECIZEN.gallery) return;
          const idx = Number(btn.getAttribute('data-product-lightbox'));
          const items = PRODUCTS.map(function (p) {
            return { src: p.image, title: t(p.titleKey), category: t('nav.products') };
          });
          window.PRECIZEN.gallery.openLightbox(items, idx);
        });
      });

      const filterBtns = document.querySelectorAll('[data-product-filter]');
      const cards = el.querySelectorAll('[data-product-card]');
      filterBtns.forEach(function (btn) {
        btn.onclick = function () {
          const filter = btn.getAttribute('data-product-filter');
          filterBtns.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          cards.forEach(function (c) {
            const match = filter === 'all' || c.getAttribute('data-category') === filter;
            c.classList.toggle('is-hidden', !match);
          });
        };
      });

      if (window.PRECIZEN.animations) window.PRECIZEN.animations.refreshReveals();
    }

    build();
    document.addEventListener('precizen:langchange', build);
  }

  function renderProductDetail() {
    const mount = document.getElementById('product-detail-mount');
    const relatedMount = document.getElementById('related-products-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug') || PRODUCTS[0].slug;
    const product = PRODUCTS.find(function (p) { return p.slug === slug; }) || PRODUCTS[0];

    function build() {
      const { t, escapeHtml } = window.PRECIZEN.i18n;
      const title = t(product.titleKey);
      const intro = t(product.introKey);
      const desc = t(product.descKey);

      document.title = title + ' | Precizen Engineering Pvt. Ltd.';
      const bannerTitle = document.getElementById('pd-banner-title');
      const crumb = document.getElementById('pd-breadcrumb-current');
      if (bannerTitle) bannerTitle.textContent = title;
      if (crumb) crumb.textContent = title;

      mount.innerHTML =
        '<div class="product-detail-card">' +
        '  <div class="product-detail__media" data-zoom-box>' +
        '    <button type="button" class="product-detail__trigger" id="pd-open-lightbox" aria-label="' + escapeHtml(t('gallery.zoomAria') + ': ' + title) + '">' +
        '      <img src="' + product.image + '" alt="' + escapeHtml(title) + '" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, this.alt)" />' +
        '      <span class="product-detail__zoom-badge" aria-hidden="true">' + ZOOM_ICON + '</span>' +
        '    </button>' +
        '  </div>' +
        '  <div class="product-detail__info prose">' +
        '    <span class="badge mb-4">' + escapeHtml(t('nav.products')) + '</span>' +
        '    <h2 style="font-size:clamp(1.6rem,2.6vw,2.2rem);margin-bottom:1rem;">' + escapeHtml(title) + '</h2>' +
        '    <p style="font-weight:600;color:var(--color-navy-900);">' + escapeHtml(intro) + '</p>' +
        '    <p>' + escapeHtml(desc) + '</p>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.75rem;">' +
        '      <a href="contact.html?subject=' + encodeURIComponent('Enquiry: ' + title) + '" class="btn btn--primary">' +
        '        <span>' + escapeHtml(t('products.enquireProduct')) + '</span>' +
        '      </a>' +
        '      <a href="products.html" class="btn btn--secondary">' + escapeHtml(t('products.backToProducts')) + '</a>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      attachCursorZoom(mount.querySelector('[data-zoom-box]'), 1.65);

      const lbBtn = document.getElementById('pd-open-lightbox');
      if (lbBtn) {
        lbBtn.addEventListener('click', function () {
          if (!window.PRECIZEN.gallery) return;
          window.PRECIZEN.gallery.openLightbox([{ src: product.image, title: title, category: t('nav.products') }], 0);
        });
      }

      if (relatedMount) {
        const others = PRODUCTS.filter(function (p) { return p.slug !== product.slug; }).slice(0, 3);
        relatedMount.innerHTML = others.map(function (p) {
          const ot = t(p.titleKey);
          const url = 'product-detail.html?slug=' + encodeURIComponent(p.slug);
          return (
            '<article class="product-card">' +
            '  <div class="product-card__media" data-zoom-box>' +
            '    <a href="' + url + '" style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">' +
            '      <img src="' + p.image + '" alt="' + escapeHtml(ot) + '" loading="lazy" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, this.alt)" />' +
            '    </a>' +
            '  </div>' +
            '  <div class="product-card__body">' +
            '    <h3 class="product-card__title">' + escapeHtml(ot) + '</h3>' +
            '    <p class="product-card__desc">' + escapeHtml(t(p.introKey)) + '</p>' +
            '    <a href="' + url + '" class="btn btn--secondary btn--sm">' + escapeHtml(t('products.viewDetails')) + '</a>' +
            '  </div>' +
            '</article>'
          );
        }).join('');
        relatedMount.querySelectorAll('[data-zoom-box]').forEach(function (box) {
          attachCursorZoom(box, 1.8);
        });
      }
    }

    build();
    document.addEventListener('precizen:langchange', build);
  }

  window.PRECIZEN.products = {
    renderList: renderProductsList,
    renderDetail: renderProductDetail,
  };
})();
