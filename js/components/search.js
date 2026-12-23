/* ==========================================================================
   Precizen Engineering — Instant Client-Side Site Search
   Searches across all pages, products, machines, instruments, materials,
   and services without requiring any external search engine widget.
   ========================================================================== */

(function () {
  function buildIndex() {
    const t = window.PRECIZEN.i18n.t;
    const items = [
      { title: t('nav.home'), desc: t('hero.slide1Title'), url: 'index.html', tag: 'Page' },
      { title: t('nav.about'), desc: t('about.heading'), url: 'about.html', tag: 'Page' },
      { title: t('nav.capabilities'), desc: t('capabilities.matTitle'), url: 'capabilities.html', tag: 'Page' },
      { title: t('nav.infrastructure'), desc: t('infrastructure.heading'), url: 'infrastructure.html', tag: 'Page' },
      { title: t('nav.manufacturingFacility'), desc: t('gallery.mfgBannerSubtitle'), url: 'manufacturing-facility.html', tag: 'Facility' },
      { title: t('nav.qualityMeasuring'), desc: t('gallery.qmBannerSubtitle'), url: 'quality-measuring.html', tag: 'Facility' },
      { title: t('nav.coreServices'), desc: t('coreServices.bannerSubtitle'), url: 'core-services.html', tag: 'Services' },
      { title: t('nav.managedServices'), desc: t('managedServices.bannerSubtitle'), url: 'managed-services.html', tag: 'Services' },
      { title: t('nav.products'), desc: t('products.bannerSubtitle'), url: 'products.html', tag: 'Products' },
      { title: t('nav.quality'), desc: t('quality.certTitle'), url: 'quality.html', tag: 'Quality' },
      { title: t('nav.contact'), desc: t('contact.bannerSubtitle'), url: 'contact.html', tag: 'Contact' },
      { title: t('footer.sitemap'), desc: t('sitemap.bannerSubtitle'), url: 'sitemap.html', tag: 'Page' },
      { title: t('footer.privacy'), desc: t('legal.effectiveDate'), url: 'privacy-policy.html', tag: 'Legal' },
      { title: t('footer.terms'), desc: t('legal.effectiveDate'), url: 'terms-condition.html', tag: 'Legal' },
    ];

    (window.PRECIZEN.PRODUCTS || []).forEach(function (p) {
      items.push({
        title: t(p.titleKey),
        desc: t(p.introKey),
        url: 'product-detail.html?slug=' + encodeURIComponent(p.slug),
        tag: t('nav.products'),
      });
    });

    (window.PRECIZEN.MACHINES || []).forEach(function (m) {
      items.push({
        title: m.name,
        desc: t('nav.manufacturingFacility'),
        url: 'manufacturing-facility.html',
        tag: 'Machine',
      });
    });

    (window.PRECIZEN.INSTRUMENTS || []).forEach(function (ins) {
      items.push({
        title: ins.name,
        desc: t('nav.qualityMeasuring'),
        url: 'quality-measuring.html',
        tag: 'Instrument',
      });
    });

    (window.PRECIZEN.MATERIALS || []).forEach(function (mat) {
      items.push({
        title: t(mat.nameKey),
        desc: mat.grades.join(', '),
        url: 'capabilities.html#materials',
        tag: 'Material',
      });
    });

    (window.PRECIZEN.CORE_SERVICES || []).forEach(function (srv) {
      items.push({
        title: t(srv.titleKey),
        desc: t('nav.coreServices'),
        url: 'core-services.html#' + srv.id,
        tag: 'Service',
      });
    });

    return items;
  }

  function init() {
    const input = document.getElementById('site-search-input');
    const list = document.getElementById('site-search-results');
    if (!input || !list) return;

    function render(query) {
      const { t, escapeHtml } = window.PRECIZEN.i18n;
      const q = (query || '').trim().toLowerCase();
      const index = buildIndex();
      const matches = q
        ? index.filter(function (item) {
            return (item.title + ' ' + item.desc + ' ' + item.tag).toLowerCase().includes(q);
          }).slice(0, 12)
        : index.slice(0, 8);

      if (!matches.length) {
        list.innerHTML = '<li class="search-empty">' + escapeHtml(t('searchModal.noResults')) + '</li>';
        return;
      }

      list.innerHTML = matches.map(function (item) {
        return (
          '<li class="search-result-item">' +
          '  <a href="' + item.url + '">' +
          '    <div><div class="search-result-title">' + escapeHtml(item.title) + '</div>' +
          '    <div class="search-result-desc">' + escapeHtml(item.desc.slice(0, 88)) + (item.desc.length > 88 ? '…' : '') + '</div></div>' +
          '    <span class="badge">' + escapeHtml(item.tag) + '</span>' +
          '  </a>' +
          '</li>'
        );
      }).join('');
    }

    input.addEventListener('input', function () { render(input.value); });
    document.addEventListener('precizen:langchange', function () { render(input.value); });
    render('');
  }

  window.PRECIZEN.search = { init: init };
})();
