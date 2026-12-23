/* ==========================================================================
   Precizen Engineering — Shared Layout Renderer
   Header (working Facility & Services dropdowns), Mobile Drawer, Language
   Modal, Search Modal, Animated Footer, Back-to-Top & Mobile Quick-Bar
   ========================================================================== */

(function () {
  const { CONFIG } = window.PRECIZEN;

  function currentPage() {
    const path = (window.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function isActive(href) {
    const cur = currentPage();
    if (href === 'products.html' && cur === 'product-detail.html') return true;
    return cur === href;
  }

  const ICONS = {
    chevronDown: '<svg class="desktop-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',
  };

  function logoMarkup() {
    return (
      '<img src="' + CONFIG.logoUrl + '" alt="Precizen Engineering Pvt. Ltd." width="196" height="44" decoding="async" ' +
      'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';" />' +
      '<span class="brand-logo__fallback" style="display:none;">PRE<span>CIZEN</span></span>'
    );
  }

  function renderHeader() {
    const facilityActive = ['infrastructure.html', 'manufacturing-facility.html', 'quality-measuring.html'].includes(currentPage());
    const servicesActive = ['core-services.html', 'managed-services.html'].includes(currentPage());

    return '' +
      '<a class="skip-link" href="#main-content" data-i18n="meta.skipToContent">Skip to main content</a>' +
      '<header class="site-header" id="site-header">' +
      '  <div class="container container--wide site-header__inner">' +
      '    <a href="index.html" class="brand-logo" aria-label="Precizen Engineering Pvt. Ltd. — Home">' +
             logoMarkup() +
      '    </a>' +
      '    <nav class="desktop-nav" aria-label="Primary navigation">' +
      '      <ul class="desktop-nav__list">' +
      '        <li class="desktop-nav__item"><a href="about.html" class="desktop-nav__link' + (isActive('about.html') ? ' is-active' : '') + '" data-i18n="nav.about">About Us</a></li>' +
      '        <li class="desktop-nav__item"><a href="capabilities.html" class="desktop-nav__link' + (isActive('capabilities.html') ? ' is-active' : '') + '" data-i18n="nav.capabilities">Capabilities</a></li>' +
      '        <li class="desktop-nav__item" data-dropdown>' +
      '          <button type="button" class="desktop-nav__link' + (facilityActive ? ' is-active' : '') + '" aria-expanded="false" aria-haspopup="true">' +
      '            <span data-i18n="nav.facility">Facility</span>' + ICONS.chevronDown +
      '          </button>' +
      '          <ul class="nav-dropdown" role="menu">' +
      '            <li role="none"><a role="menuitem" href="infrastructure.html" class="nav-dropdown__link' + (isActive('infrastructure.html') ? ' is-active' : '') + '"><span class="nav-dropdown__title" data-i18n="nav.infrastructure">Infrastructure</span><span class="nav-dropdown__desc" data-i18n="nav.infrastructureDesc">Overview of our precision manufacturing setup</span></a></li>' +
      '            <li role="none"><a role="menuitem" href="manufacturing-facility.html" class="nav-dropdown__link' + (isActive('manufacturing-facility.html') ? ' is-active' : '') + '"><span class="nav-dropdown__title" data-i18n="nav.manufacturingFacility">Manufacturing Facility</span><span class="nav-dropdown__desc" data-i18n="nav.manufacturingFacilityDesc">13 CNC, VMC, grinding &amp; finishing machines</span></a></li>' +
      '            <li role="none"><a role="menuitem" href="quality-measuring.html" class="nav-dropdown__link' + (isActive('quality-measuring.html') ? ' is-active' : '') + '"><span class="nav-dropdown__title" data-i18n="nav.qualityMeasuring">Quality Measurement Facility</span><span class="nav-dropdown__desc" data-i18n="nav.qualityMeasuringDesc">8 in-house inspection &amp; measuring instruments</span></a></li>' +
      '          </ul>' +
      '        </li>' +
      '        <li class="desktop-nav__item" data-dropdown>' +
      '          <button type="button" class="desktop-nav__link' + (servicesActive ? ' is-active' : '') + '" aria-expanded="false" aria-haspopup="true">' +
      '            <span data-i18n="nav.services">Services</span>' + ICONS.chevronDown +
      '          </button>' +
      '          <ul class="nav-dropdown" role="menu">' +
      '            <li role="none"><a role="menuitem" href="core-services.html" class="nav-dropdown__link' + (isActive('core-services.html') ? ' is-active' : '') + '"><span class="nav-dropdown__title" data-i18n="nav.coreServices">Core Services</span><span class="nav-dropdown__desc" data-i18n="nav.coreServicesDesc">Turning, milling, sub-assembly &amp; machining</span></a></li>' +
      '            <li role="none"><a role="menuitem" href="managed-services.html" class="nav-dropdown__link' + (isActive('managed-services.html') ? ' is-active' : '') + '"><span class="nav-dropdown__title" data-i18n="nav.managedServices">Managed Services</span><span class="nav-dropdown__desc" data-i18n="nav.managedServicesDesc">Forging, casting, welding, heat treatment &amp; plating</span></a></li>' +
      '          </ul>' +
      '        </li>' +
      '        <li class="desktop-nav__item"><a href="products.html" class="desktop-nav__link' + (isActive('products.html') ? ' is-active' : '') + '" data-i18n="nav.products">Products</a></li>' +
      '        <li class="desktop-nav__item"><a href="quality.html" class="desktop-nav__link' + (isActive('quality.html') ? ' is-active' : '') + '" data-i18n="nav.quality">Quality</a></li>' +
      '        <li class="desktop-nav__item"><a href="contact.html" class="desktop-nav__link' + (isActive('contact.html') ? ' is-active' : '') + '" data-i18n="nav.contact">Contact</a></li>' +
      '      </ul>' +
      '    </nav>' +
      '    <div class="header-actions">' +
      '      <button type="button" class="header-icon-btn" id="open-lang-modal" data-i18n-aria="nav.changeLanguage" aria-label="Change Language">' +
               ICONS.globe + '<span class="header-lang-label" id="header-lang-label">EN</span>' +
      '      </button>' +
      '      <button type="button" class="header-icon-btn" id="open-search-modal" data-i18n-aria="nav.search" aria-label="Search Website">' +
               ICONS.search +
      '      </button>' +
      '      <a href="contact.html" class="btn btn--primary header-cta" data-i18n="nav.enquireNow">Enquire Now</a>' +
      '      <button type="button" class="mobile-menu-toggle" id="open-mobile-menu" data-i18n-aria="nav.openMenu" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">' +
               ICONS.menu +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</header>' +
      '<div class="drawer-backdrop" id="drawer-backdrop"></div>' +
      '<aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">' +
      '  <div class="mobile-drawer__head">' +
      '    <a href="index.html" class="brand-logo">' + logoMarkup() + '</a>' +
      '    <button type="button" class="mobile-drawer__close" id="close-mobile-menu" data-i18n-aria="nav.closeMenu" aria-label="Close navigation menu">' + ICONS.close + '</button>' +
      '  </div>' +
      '  <div class="mobile-drawer__body">' +
      '    <ul class="mobile-nav__list">' +
      '      <li><a href="index.html" class="mobile-nav__link' + (isActive('index.html') ? ' is-active' : '') + '" data-i18n="nav.home">Home</a></li>' +
      '      <li><a href="about.html" class="mobile-nav__link' + (isActive('about.html') ? ' is-active' : '') + '" data-i18n="nav.about">About Us</a></li>' +
      '      <li><a href="capabilities.html" class="mobile-nav__link' + (isActive('capabilities.html') ? ' is-active' : '') + '" data-i18n="nav.capabilities">Capabilities</a></li>' +
      '      <li class="mobile-nav__group' + (facilityActive ? ' is-open' : '') + '">' +
      '        <button type="button" class="mobile-nav__group-toggle" aria-expanded="' + (facilityActive ? 'true' : 'false') + '"><span data-i18n="nav.facility">Facility</span>' + ICONS.chevronDown + '</button>' +
      '        <ul class="mobile-nav__sublist">' +
      '          <li><a href="infrastructure.html" class="mobile-nav__sublink' + (isActive('infrastructure.html') ? ' is-active' : '') + '" data-i18n="nav.infrastructure">Infrastructure</a></li>' +
      '          <li><a href="manufacturing-facility.html" class="mobile-nav__sublink' + (isActive('manufacturing-facility.html') ? ' is-active' : '') + '" data-i18n="nav.manufacturingFacility">Manufacturing Facility</a></li>' +
      '          <li><a href="quality-measuring.html" class="mobile-nav__sublink' + (isActive('quality-measuring.html') ? ' is-active' : '') + '" data-i18n="nav.qualityMeasuring">Quality Measurement Facility</a></li>' +
      '        </ul>' +
      '      </li>' +
      '      <li class="mobile-nav__group' + (servicesActive ? ' is-open' : '') + '">' +
      '        <button type="button" class="mobile-nav__group-toggle" aria-expanded="' + (servicesActive ? 'true' : 'false') + '"><span data-i18n="nav.services">Services</span>' + ICONS.chevronDown + '</button>' +
      '        <ul class="mobile-nav__sublist">' +
      '          <li><a href="core-services.html" class="mobile-nav__sublink' + (isActive('core-services.html') ? ' is-active' : '') + '" data-i18n="nav.coreServices">Core Services</a></li>' +
      '          <li><a href="managed-services.html" class="mobile-nav__sublink' + (isActive('managed-services.html') ? ' is-active' : '') + '" data-i18n="nav.managedServices">Managed Services</a></li>' +
      '        </ul>' +
      '      </li>' +
      '      <li><a href="products.html" class="mobile-nav__link' + (isActive('products.html') ? ' is-active' : '') + '" data-i18n="nav.products">Products</a></li>' +
      '      <li><a href="quality.html" class="mobile-nav__link' + (isActive('quality.html') ? ' is-active' : '') + '" data-i18n="nav.quality">Quality</a></li>' +
      '      <li><a href="contact.html" class="mobile-nav__link' + (isActive('contact.html') ? ' is-active' : '') + '" data-i18n="nav.contact">Contact</a></li>' +
      '    </ul>' +
      '  </div>' +
      '  <div class="mobile-drawer__footer">' +
      '    <div class="mobile-drawer__lang" role="group" aria-label="Language selector">' +
      '      <button type="button" class="mobile-lang-btn" data-set-lang="en">English</button>' +
      '      <button type="button" class="mobile-lang-btn" data-set-lang="hi">हिन्दी</button>' +
      '      <button type="button" class="mobile-lang-btn" data-set-lang="gu">ગુજરાતી</button>' +
      '    </div>' +
      '    <a href="contact.html" class="btn btn--primary" style="width:100%;" data-i18n="nav.enquireNow">Enquire Now</a>' +
      '  </div>' +
      '</aside>';
  }

  function renderFooter() {
    return '' +
      '<footer class="site-footer" id="site-footer">' +
      '  <div class="container footer-main reveal">' +
      '    <div class="footer-brand">' +
      '      <a href="index.html" class="brand-logo">' + logoMarkup() + '</a>' +
      '      <h4 class="footer-heading" data-i18n="footer.contactTitle">Contact information</h4>' +
      '      <ul class="footer-contact-list">' +
      '        <li class="footer-contact-item">' + ICONS.phone + '<a href="' + CONFIG.contact.phoneHref + '">' + CONFIG.contact.phoneDisplay + '</a></li>' +
      '        <li class="footer-contact-item">' + ICONS.mail + '<a href="' + CONFIG.contact.emailHref + '">' + CONFIG.contact.email + '</a></li>' +
      '        <li class="footer-contact-item">' + ICONS.pin + '<span>' + CONFIG.contact.address + '</span></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <h4 class="footer-heading" data-i18n="footer.companyTitle">Company</h4>' +
      '      <ul class="footer-links-grid">' +
      '        <li><a href="about.html" data-i18n="nav.about">About Us</a></li>' +
      '        <li><a href="sitemap.html" data-i18n="footer.sitemap">Sitemap</a></li>' +
      '        <li><a href="capabilities.html" data-i18n="nav.capabilities">Capabilities</a></li>' +
      '        <li><a href="privacy-policy.html" data-i18n="footer.privacy">Privacy Policy</a></li>' +
      '        <li><a href="infrastructure.html" data-i18n="nav.infrastructure">Infrastructure</a></li>' +
      '        <li><a href="terms-condition.html" data-i18n="footer.terms">Terms &amp; Condition</a></li>' +
      '        <li><a href="products.html" data-i18n="nav.products">Products</a></li>' +
      '        <li><a href="core-services.html" data-i18n="nav.coreServices">Core Services</a></li>' +
      '        <li><a href="quality.html" data-i18n="nav.quality">Quality</a></li>' +
      '        <li><a href="managed-services.html" data-i18n="nav.managedServices">Managed Services</a></li>' +
      '        <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>' +
      '        <li><a href="manufacturing-facility.html" data-i18n="nav.manufacturingFacility">Manufacturing Facility</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div>' +
      '      <h4 class="footer-heading" data-i18n="footer.stayInTouch">Stay in touch</h4>' +
      '      <p class="footer-newsletter-desc" data-i18n="footer.newsletterText">Subscribe to our Newsletter for the Latest Updates</p>' +
      '      <form class="newsletter-form" id="newsletter-form" novalidate>' +
      '        <label for="newsletter-email" class="sr-only" data-i18n="footer.newsletterPlaceholder">Enter your email</label>' +
      '        <input type="email" id="newsletter-email" name="email" data-i18n-placeholder="footer.newsletterPlaceholder" placeholder="Enter your email" required autocomplete="email" />' +
      '        <button type="submit" data-i18n-aria="footer.newsletterAria" aria-label="Subscribe to newsletter">' + ICONS.send + '</button>' +
      '      </form>' +
      '      <div class="newsletter-status" id="newsletter-status" role="status" aria-live="polite"></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="footer-bottom">' +
      '    <div class="container footer-bottom__inner">' +
      '      <div><a href="index.html">Precizen Engineering Pvt. Ltd.</a> &copy; 2026 <span data-i18n="footer.rights">all right reserved.</span></div>' +
      '      <div><span data-i18n="footer.createdBy">Created by</span> <a href="' + CONFIG.contact.creditHref + '">' + CONFIG.contact.creditName + '</a></div>' +
      '    </div>' +
      '  </div>' +
      '</footer>' +
      '<button type="button" class="back-to-top" id="back-to-top" aria-label="Scroll back to top">' + ICONS.up + '</button>' +
      '<nav class="mobile-quick-bar" aria-label="Quick contact">' +
      '  <a href="' + CONFIG.contact.phoneHref + '" class="mobile-quick-bar__item">' + ICONS.phone + '<span data-i18n="quickBar.call">Call</span></a>' +
      '  <a href="' + CONFIG.contact.emailHref + '" class="mobile-quick-bar__item">' + ICONS.mail + '<span data-i18n="quickBar.email">Email</span></a>' +
      '  <a href="contact.html" class="mobile-quick-bar__item mobile-quick-bar__item--primary">' + ICONS.message + '<span data-i18n="quickBar.enquire">Enquire</span></a>' +
      '</nav>';
  }

  function renderModals() {
    return '' +
      '<div class="modal-overlay" id="lang-modal" role="dialog" aria-modal="true" aria-labelledby="lang-modal-title">' +
      '  <div class="modal-panel">' +
      '    <div class="modal-panel__head">' +
      '      <h3 class="modal-panel__title" id="lang-modal-title" data-i18n="langModal.title">Choose Language</h3>' +
      '      <button type="button" class="modal-panel__close" data-close-modal="lang-modal" aria-label="Close">' + ICONS.close + '</button>' +
      '    </div>' +
      '    <div class="modal-panel__body">' +
      '      <p style="font-size:0.92rem;color:var(--color-text-secondary);margin-bottom:1.25rem;" data-i18n="langModal.subtitle">Select your preferred language. Your choice is saved across all pages.</p>' +
      '      <div class="lang-grid">' +
      '        <button type="button" class="lang-card" data-set-lang="en"><span class="lang-card__code">EN</span><span class="lang-card__native">English</span><span class="lang-card__en">Default</span></button>' +
      '        <button type="button" class="lang-card" data-set-lang="hi"><span class="lang-card__code">HI</span><span class="lang-card__native">हिन्दी</span><span class="lang-card__en">Hindi</span></button>' +
      '        <button type="button" class="lang-card" data-set-lang="gu"><span class="lang-card__code">GU</span><span class="lang-card__native">ગુજરાતી</span><span class="lang-card__en">Gujarati</span></button>' +
      '      </div>' +
      '      <div class="text-center mt-6">' +
      '        <button type="button" class="btn btn--secondary btn--sm" data-set-lang="en" data-i18n="langModal.reset">View Website in Default Language (English)</button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="modal-overlay" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">' +
      '  <div class="modal-panel">' +
      '    <div class="modal-panel__head">' +
      '      <h3 class="modal-panel__title" id="search-modal-title" data-i18n="searchModal.title">Search Precizen Engineering</h3>' +
      '      <button type="button" class="modal-panel__close" data-close-modal="search-modal" aria-label="Close">' + ICONS.close + '</button>' +
      '    </div>' +
      '    <div class="modal-panel__body">' +
      '      <div class="search-input-wrap">' +
               ICONS.search +
      '        <input type="search" id="site-search-input" class="search-input" data-i18n-placeholder="searchModal.placeholder" placeholder="Search pages, products, machines, materials, services..." autocomplete="off" />' +
      '      </div>' +
      '      <p style="font-size:0.82rem;color:var(--color-text-muted);margin-bottom:0.85rem;" data-i18n="searchModal.hint">Search works instantly across all website pages, products, machinery, instruments, and materials.</p>' +
      '      <ul class="search-results" id="site-search-results"></ul>' +
      '    </div>' +
      '  </div>' +
      '</div>';
  }

  function bindHeaderEvents() {
    // Desktop dropdown keyboard/click toggle
    document.querySelectorAll('[data-dropdown]').forEach(function (item) {
      const btn = item.querySelector('button');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const open = item.classList.contains('is-open');
        closeAllDropdowns();
        if (!open) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
    document.addEventListener('click', closeAllDropdowns);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        closeDrawer();
        closeAllModals();
      }
    });

    function closeAllDropdowns() {
      document.querySelectorAll('[data-dropdown].is-open').forEach(function (el) {
        el.classList.remove('is-open');
        const b = el.querySelector('button');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const openBtn = document.getElementById('open-mobile-menu');
    const closeBtn = document.getElementById('close-mobile-menu');

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.classList.remove('is-open');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('.mobile-nav__group-toggle').forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        const group = toggle.closest('.mobile-nav__group');
        const isOpen = group.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    // Modals
    function openModal(id) {
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      const firstInput = modal.querySelector('input, button');
      if (firstInput && id === 'search-modal') {
        setTimeout(function () { document.getElementById('site-search-input')?.focus(); }, 60);
      }
    }
    function closeAllModals() {
      document.querySelectorAll('.modal-overlay.is-open').forEach(function (m) {
        m.classList.remove('is-open');
      });
      document.body.style.overflow = '';
    }

    document.getElementById('open-lang-modal')?.addEventListener('click', function () { openModal('lang-modal'); });
    document.getElementById('open-search-modal')?.addEventListener('click', function () { openModal('search-modal'); });
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeAllModals);
    });
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeAllModals();
      });
    });

    // Language switch buttons
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lang = btn.getAttribute('data-set-lang');
        window.PRECIZEN.i18n.setLanguage(lang);
        if (btn.closest('#lang-modal')) closeAllModals();
      });
    });

    // Newsletter submission (independent, honest backend handling)
    const nlForm = document.getElementById('newsletter-form');
    const nlInput = document.getElementById('newsletter-email');
    const nlStatus = document.getElementById('newsletter-status');
    if (nlForm) {
      nlForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const email = (nlInput.value || '').trim();
        const { t } = window.PRECIZEN.i18n;
        nlStatus.className = 'newsletter-status';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          nlStatus.textContent = t('footer.newsletterInvalid');
          nlStatus.classList.add('is-error');
          nlInput.focus();
          return;
        }
        try {
          const res = await fetch(CONFIG.api.newsletterEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email }),
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const data = await res.json();
          if (data && data.ok) {
            nlStatus.textContent = t('footer.newsletterSuccess');
            nlStatus.classList.add('is-success');
            nlForm.reset();
          } else {
            throw new Error('Unexpected response');
          }
        } catch (_) {
          nlStatus.textContent = t('footer.newsletterUnconfigured');
          nlStatus.classList.add('is-warning');
        }
      });
    }
  }

  function initLayout() {
    const headerMount = document.getElementById('site-header-mount');
    const footerMount = document.getElementById('site-footer-mount');
    if (headerMount) headerMount.innerHTML = renderHeader();
    if (footerMount) footerMount.innerHTML = renderFooter() + renderModals();

    bindHeaderEvents();
    if (window.PRECIZEN.i18n) window.PRECIZEN.i18n.apply(document);
    if (window.PRECIZEN.search && typeof window.PRECIZEN.search.init === 'function') {
      window.PRECIZEN.search.init();
    }
  }

  window.PRECIZEN.layout = { init: initLayout, ICONS: ICONS };
  document.addEventListener('DOMContentLoaded', initLayout);
})();
