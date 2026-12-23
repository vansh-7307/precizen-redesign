/* ==========================================================================
   Precizen Engineering — Multilingual Engine (EN / HI / GU)
   Persists language choice in localStorage, updates <html lang>, translates
   static & dynamic elements immediately across all pages.
   ========================================================================== */

(function () {
  window.PRECIZEN = window.PRECIZEN || {};

  const STORAGE_KEY = 'precizen_lang';
  const SUPPORTED = ['en', 'hi', 'gu'];

  function resolveKey(dict, path) {
    return path.split('.').reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : undefined;
    }, dict);
  }

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return 'en';
  }

  let currentLang = getSavedLang();

  function t(key, lang) {
    const code = lang || currentLang;
    const dict = window.PRECIZEN.TRANSLATIONS || {};
    const val = resolveKey(dict[code], key);
    if (val !== undefined) return val;
    const fallback = resolveKey(dict.en, key);
    return fallback !== undefined ? fallback : key;
  }

  function applyTranslations(root) {
    const scope = root || document;
    document.documentElement.lang = currentLang;

    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (typeof val === 'string') el.innerHTML = val;
    });

    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    scope.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    scope.querySelectorAll('[data-i18n-list]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-list');
      const items = t(key);
      if (Array.isArray(items)) {
        el.innerHTML = items.map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('');
      }
    });

    // Sync active language indicator buttons
    const langLabel = document.getElementById('header-lang-label');
    if (langLabel) langLabel.textContent = t('meta.langLabel');

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      const isActive = btn.getAttribute('data-set-lang') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function setLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore storage errors */
    }
    applyTranslations(document);
    document.dispatchEvent(new CustomEvent('precizen:langchange', { detail: { lang: currentLang } }));
  }

  function getLanguage() {
    return currentLang;
  }

  window.PRECIZEN.i18n = {
    t: t,
    apply: applyTranslations,
    setLanguage: setLanguage,
    getLanguage: getLanguage,
    escapeHtml: escapeHtml,
    supported: SUPPORTED,
  };

  // Set lang attribute immediately to prevent font jump
  document.documentElement.lang = currentLang;
})();
