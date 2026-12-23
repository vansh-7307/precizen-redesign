/* ==========================================================================
   Precizen Engineering — Shared Section Renderers
   Renders Industries Grid, Animated Stats Row, Process Timeline, Team Grid,
   and Material Table directly from centralized site-content.js data.
   ========================================================================== */

(function () {
  const { INDUSTRIES, STATS, PROCESS_PHASES, TEAM, MATERIALS, CONFIG } = window.PRECIZEN;

  function renderIndustries(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;
    el.innerHTML = INDUSTRIES.map(function (ind, i) {
      return (
        '<article class="industry-card reveal reveal-delay-' + ((i % 4) + 1) + '">' +
        '  <div class="industry-card__media">' +
        '    <img src="' + ind.image + '" alt="" loading="lazy" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, this.closest(\'article\').querySelector(\'.industry-card__title\').textContent)" />' +
        '  </div>' +
        '  <div class="industry-card__body">' +
        '    <h3 class="industry-card__title" data-i18n="industries.' + ind.key + '"></h3>' +
        '  </div>' +
        '</article>'
      );
    }).join('');
    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(el);
  }

  function renderStats(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;
    el.innerHTML = STATS.map(function (st, i) {
      const suffixAttr = st.suffixKey ? 'data-suffix-key="' + st.suffixKey + '"' : 'data-suffix="' + (st.suffix || '') + '"';
      return (
        '<div class="stat-card reveal reveal-delay-' + (i + 1) + '">' +
        '  <div class="stat-card__value" data-counter data-target="' + st.target + '" ' + suffixAttr + '>' + st.target + (st.suffix || '') + '</div>' +
        '  <div class="stat-card__label" data-i18n="' + st.labelKey + '"></div>' +
        '</div>'
      );
    }).join('');
    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(el);
  }

  function renderProcessTimeline(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;

    function build() {
      const { t, escapeHtml } = window.PRECIZEN.i18n;
      el.innerHTML = PROCESS_PHASES.map(function (phase, pIdx) {
        const steps = t(phase.stepsKey);
        const stepsHtml = Array.isArray(steps)
          ? steps.map(function (step, sIdx) {
              return (
                '<li class="process-step">' +
                '  <span class="process-step__dot">' + (sIdx + 1) + '</span>' +
                '  <span>' + escapeHtml(step) + '</span>' +
                '</li>'
              );
            }).join('')
          : '';
        return (
          '<article class="process-phase reveal reveal-delay-' + (pIdx + 1) + '">' +
          '  <div class="process-phase__top">' +
          '    <span class="process-phase__num">' + phase.num + '</span>' +
          '    <h3 class="process-phase__title">' + escapeHtml(t(phase.titleKey)) + '</h3>' +
          '  </div>' +
          '  <ol class="process-steps">' + stepsHtml + '</ol>' +
          '</article>'
        );
      }).join('');
      if (window.PRECIZEN.animations) window.PRECIZEN.animations.refreshReveals();
    }

    build();
    document.addEventListener('precizen:langchange', build);
  }

  function renderTeam(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;
    el.innerHTML = TEAM.map(function (member, i) {
      return (
        '<article class="team-card reveal reveal-delay-' + ((i % 4) + 1) + '">' +
        '  <div class="team-card__media">' +
        '    <img src="' + member.image + '" alt="' + member.name + '" loading="lazy" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, \'' + member.name + '\')" />' +
        '  </div>' +
        '  <div class="team-card__body">' +
        '    <h3 class="team-card__name">' + member.name + '</h3>' +
        '    <p class="team-card__role" data-i18n="' + member.roleKey + '"></p>' +
        '  </div>' +
        '</article>'
      );
    }).join('');
    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(el);
  }

  function renderMaterialsTable(mountId) {
    const el = document.getElementById(mountId);
    if (!el) return;
    el.innerHTML = MATERIALS.map(function (mat) {
      const pills = mat.grades.map(function (g) {
        return '<span class="grade-pill">' + g + '</span>';
      }).join('');
      return (
        '<tr>' +
        '  <td data-i18n="' + mat.nameKey + '"></td>' +
        '  <td><div class="grade-pills">' + pills + '</div></td>' +
        '</tr>'
      );
    }).join('');
    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(el);
  }

  function renderEquipmentGallery(mountId, items, catLabels, imgContain) {
    const el = document.getElementById(mountId);
    if (!el) return;

    function build() {
      const { t, escapeHtml } = window.PRECIZEN.i18n;
      el.innerHTML = items.map(function (item, i) {
        const catLabel = catLabels[item.category] ? t(catLabels[item.category]) : '';
        return (
          '<article class="gallery-card reveal reveal-delay-' + ((i % 3) + 1) + '" data-gallery-card data-category="' + item.category + '" data-src="' + item.image + '" data-title="' + escapeHtml(item.name) + '" data-cat-label="' + escapeHtml(catLabel) + '">' +
          '  <button type="button" class="gallery-card__trigger' + (imgContain ? ' gallery-card__trigger--contain' : '') + '" aria-label="' + escapeHtml(t('gallery.zoomAria') + ': ' + item.name) + '">' +
          '    <img class="gallery-card__img" src="' + item.image + '" alt="' + escapeHtml(item.name) + '" loading="lazy" decoding="async" onerror="window.PRECIZEN.animations.handleImageFallback(this, this.alt)" />' +
          '    <span class="gallery-card__zoom" aria-hidden="true">' +
          '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>' +
          '    </span>' +
          '  </button>' +
          '  <div class="gallery-card__body">' +
          (catLabel ? '    <span class="gallery-card__category">' + escapeHtml(catLabel) + '</span>' : '') +
          '    <h3 class="gallery-card__title">' + escapeHtml(item.name) + '</h3>' +
          '  </div>' +
          '</article>'
        );
      }).join('');
      if (window.PRECIZEN.gallery) window.PRECIZEN.gallery.bind(el.closest('section') || document);
      if (window.PRECIZEN.animations) window.PRECIZEN.animations.refreshReveals();
    }

    build();
    document.addEventListener('precizen:langchange', build);
  }

  function renderWorldMapBg(elId) {
    const img = document.getElementById(elId);
    if (img && CONFIG.worldMapUrl) img.src = CONFIG.worldMapUrl;
  }

  window.PRECIZEN.sections = {
    renderIndustries: renderIndustries,
    renderStats: renderStats,
    renderProcessTimeline: renderProcessTimeline,
    renderTeam: renderTeam,
    renderMaterialsTable: renderMaterialsTable,
    renderEquipmentGallery: renderEquipmentGallery,
    renderWorldMapBg: renderWorldMapBg,
  };
})();
