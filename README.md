# Precizen Engineering Pvt. Ltd. — Independent Website Redesign

This is a **completely independent local redesign** created in a separate project folder (`precizen-redesign/`) using [precizeneng.com](https://precizeneng.com/) as the reference source of truth. It does **not** modify, overwrite, or depend on the live website's backend.

## Quick Start (Localhost)

### Option 1: One-click on Windows
Double-click `start-local.bat`. It starts the zero-dependency Node.js server (if installed) and opens `http://localhost:3000/`.

### Option 2: Node.js (Recommended — includes working local enquiry & newsletter storage)
```bash
cd precizen-redesign
node server.js
```
Open **http://localhost:3000/** in your browser.

- Contact enquiries submitted via `contact.html` are validated and stored locally in `data/enquiries.json`.
- Newsletter signups submitted via the footer form are validated and stored locally in `data/newsletter.json`.

### Option 3: Python static server (visual preview only)
```bash
cd precizen-redesign
python -m http.server 3000
```
*Note: With a pure static server, `/api/enquiry` and `/api/newsletter` are not active. The form will honestly report that no backend is connected and offer a pre-filled `mailto:` email draft instead of faking success.*

## Pages Included
- `index.html` — Home (Hero Carousel, Industries We Serve, About Split, Animated Statistics, Facility Highlights, Standard Process Flow Timeline, CTA Band)
- `about.html` — About Us (Full Story, Vision & Mission, 4 Directors, Industries, Impact Stats)
- `capabilities.html` — Capabilities (Material Grades Table, Core Strengths, Standard Process Flow Timeline, Manufacturing Capacity)
- `infrastructure.html` — Infrastructure (Verified overview linking to Machines, Instruments & Capacity)
- `manufacturing-facility.html` — Manufacturing Facility (13 machines, category filters + accessible Lightbox)
- `quality-measuring.html` — Quality Measurement Facility (8 instruments, category filters + accessible Lightbox)
- `core-services.html` — Core Services (CNC Turning, CNC Milling, Sub Assembly, Machined Forging, Machined Casting)
- `managed-services.html` — Managed Services (Forging, Casting, Welding & Fabrication, Heat Treatment, Surface Plating)
- `products.html` — Products (7 categories with filter controls)
- `product-detail.html?slug=...` — Individual product detail pages (`carbon-steel`, `aluminium`, `stainless-steel`, `plastic`, `copper-alloy`, `forged-components`, `cast-components`)
- `quality.html` — Quality (ISO 9001:2015 & Start-Up India certificates with Lightbox)
- `contact.html` — Contact (Independent enquiry form, validation, HTML5 Canvas CAPTCHA with refresh, honeypot & timing guard)
- `sitemap.html` — Complete HTML directory of pages and products
- `privacy-policy.html` — Privacy Policy (Effective Date: 23 April 2026)
- `terms-condition.html` — Terms & Condition (Effective Date: 23 April 2026)

## Seven Improvements Implemented
1. **Premium Hero Image Carousel**: 3 slides with real live photography, smooth fade + subtle zoom, arrows, pagination dots, slide counter, auto-play with pause toggle, hover/focus pause, touch/swipe support, and keyboard arrow support.
2. **Animated Company Statistics**: Exact figures (`15 +`, `1 Million`, `60 %`, `500 +`) with smooth IntersectionObserver count-up animation.
3. **Interactive Manufacturing & Quality Gallery**: Category filter tabs, subtle hover zoom, lazy loading, and accessible keyboard-navigable Lightbox (`Prev` / `Next` / `Esc`) across machines, instruments, and certificates.
4. **Standard Process Flow Timeline**: Organized directly from the live `/capabilities` workflow (`01 Inquiry Phase` → `02 Planning & Prep` → `03 Finalization`).
5. **Complete Multilingual Experience (EN / HI / GU)**: Client-side translation engine (`js/core/i18n.js` + `js/data/translations.js`) covering navigation, hero, pages, forms, validation errors, modals, and footer — persists in `localStorage` across page navigations and refreshes. Includes Google Fonts support for `Noto Sans Devanagari` and `Noto Sans Gujarati`.
6. **Mobile Quick-Contact Bar**: Sticky mobile-only bottom bar (`Call`, `Email`, `Enquire`) using verified contact info (`+91 7405455886`, `sales@precizeneng.com`).
7. **Premium Animated Footer**: 3-column dark `#111111` layout with blueprint grid background, entrance reveal, complete working navigation links, newsletter signup hook, and verified copyright info.

## Reference Site Gaps & Notes (No Content Invented)
- **Header Dropdowns on Live Site**: On the live site, the `Facility` and `Services` dropdown menus were empty (`javascript:void(0);`). They are now properly wired to the live pages (`infrastructure.html`, `manufacturing-facility.html`, `quality-measuring.html`, `core-services.html`, `managed-services.html`).
- **Infrastructure Page**: The live `/infrastructure` page only displayed the heading `Precision Manufacturing Facility` with an empty second column. Our redesign keeps that heading and provides a clean directory to verified machines (13), quality instruments (8), and capacity specs without inventing square footage or utility specs.
- **Social Links**: The live footer's `Follow us` social container is empty; no fake social URLs were invented.
- **Minor Typo Corrections from Live Site**: Corrected `Agricuture` → `Agriculture`, `Muti Purpose` → `Multi Purpose`, `Air Guage` → `Air Gauge`, `Presure Die` → `Pressure Die`, and `Phospheting` → `Phosphating`.
- **Product Card Links**: Live `/products` cards had empty `href=""` links even though `/product/*` detail pages exist in `sitemap.xml`; all 7 product cards now link cleanly to `product-detail.html?slug=...`.
- **Assets**: Images load from the live reference URLs (`https://precizeneng.com/assets/public/...`) with built-in graceful fallback cards if viewed offline. If you wish to host images completely offline, download those assets into an `assets/` folder and update URLs in `js/data/site-content.js`.
- **Contact Form & Newsletter Backend Activation**: To send real emails in production, update `CONFIG.api.enquiryEndpoint` and `CONFIG.api.newsletterEndpoint` in `js/data/site-content.js` or wire Nodemailer/SMTP/SendGrid/Formspree inside `server.js`.
- **Legal Pages Body Translation**: The legal clause body text on `privacy-policy.html` and `terms-condition.html` is kept verbatim in English from the reference site (effective date 23 April 2026) while headings, navigation, breadcrumbs, and footer translate across EN/HI/GU.
