/* ==========================================================================
   Precizen Engineering — Independent Contact & Enquiry System
   - Full client-side validation with accessible inline error messages
   - HTML5 Canvas CAPTCHA with refresh button (no external dependency)
   - Invisible honeypot + minimum timing spam check
   - Honest submission handling: posts to CONFIG.api.enquiryEndpoint
     (served by included Node server.js). NEVER fakes success when no
     backend endpoint is reachable; offers a pre-filled mailto draft instead.
   ========================================================================== */

(function () {
  const { CONFIG } = window.PRECIZEN;
  const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';

  let currentCaptcha = '';
  let formLoadedAt = Date.now();

  function generateCaptchaText(length) {
    let out = '';
    for (let i = 0; i < length; i++) {
      out += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
    }
    return out;
  }

  function drawCaptcha(canvas) {
    if (!canvas) return;
    currentCaptcha = generateCaptchaText(6);
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#f2f6fb';
    ctx.fillRect(0, 0, w, h);

    // Subtle distortion lines
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(12, 102, 189, 0.28)' : 'rgba(13, 52, 102, 0.2)';
      ctx.lineWidth = 1 + Math.random();
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.lineTo(Math.random() * w, Math.random() * h);
      ctx.stroke();
    }

    // Subtle noise dots
    for (let d = 0; d < 28; d++) {
      ctx.fillStyle = 'rgba(13, 52, 102, 0.22)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    // Render characters with slight tilt
    ctx.font = 'bold 24px "Cabin", monospace';
    ctx.textBaseline = 'middle';
    const step = (w - 26) / currentCaptcha.length;
    for (let c = 0; c < currentCaptcha.length; c++) {
      ctx.save();
      const x = 16 + c * step + step * 0.3;
      const y = h / 2 + (Math.random() * 8 - 4);
      const angle = (Math.random() * 0.36) - 0.18;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = c % 2 === 0 ? '#0d3466' : '#0c66bd';
      ctx.fillText(currentCaptcha[c], 0, 0);
      ctx.restore();
    }
  }

  function setFieldError(id, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById('err-' + id);
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) {
      err.textContent = msg || '';
      err.classList.toggle('is-visible', Boolean(msg));
    }
  }

  function showAlert(type, title, htmlBody) {
    const box = document.getElementById('contact-alert');
    if (!box) return;
    box.className = 'form-alert is-visible form-alert--' + type;
    box.innerHTML = '<strong>' + title + '</strong><div>' + htmlBody + '</div>';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const canvas = document.getElementById('captcha-canvas');
    const refreshBtn = document.getElementById('captcha-refresh-btn');
    const submitBtn = document.getElementById('contact-submit-btn');

    drawCaptcha(canvas);
    formLoadedAt = Date.now();

    // Prefill subject if navigated from a product page
    const params = new URLSearchParams(window.location.search);
    const preSubject = params.get('subject');
    if (preSubject) {
      const subEl = document.getElementById('subject');
      if (subEl) subEl.value = preSubject;
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', function () {
        drawCaptcha(canvas);
        const capInput = document.getElementById('captcha');
        if (capInput) capInput.value = '';
        setFieldError('captcha', '');
      });
    }

    // Clear field errors on input
    ['fullName', 'mobile', 'email', 'subject', 'message', 'captcha'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', function () { setFieldError(id, ''); });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const { t, escapeHtml } = window.PRECIZEN.i18n;

      // Honeypot check (silent discard for bots)
      const hp = document.getElementById('website_url');
      if (hp && hp.value.trim() !== '') return;

      // Basic timing guard (< 1.5s likely bot)
      if (Date.now() - formLoadedAt < 1500) {
        showAlert('error', 'Error', 'Please wait a moment before submitting the form.');
        return;
      }

      const fullName = (document.getElementById('fullName').value || '').trim();
      const mobile = (document.getElementById('mobile').value || '').replace(/\s+/g, '');
      const email = (document.getElementById('email').value || '').trim();
      const subject = (document.getElementById('subject').value || '').trim();
      const message = (document.getElementById('message').value || '').trim();
      const captchaVal = (document.getElementById('captcha').value || '').trim();

      let valid = true;
      let firstInvalid = null;

      function fail(id, msg) {
        setFieldError(id, msg);
        valid = false;
        if (!firstInvalid) firstInvalid = document.getElementById(id);
      }

      if (fullName.length < 2) fail('fullName', t('contact.errName')); else setFieldError('fullName', '');
      if (!/^\+?[0-9]{10,15}$/.test(mobile)) fail('mobile', t('contact.errMobile')); else setFieldError('mobile', '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('email', t('contact.errEmail')); else setFieldError('email', '');
      if (subject.length < 2) fail('subject', t('contact.errSubject')); else setFieldError('subject', '');
      if (message.length < 10) fail('message', t('contact.errMessage')); else setFieldError('message', '');
      if (captchaVal.toLowerCase() !== currentCaptcha.toLowerCase()) fail('captcha', t('contact.errCaptcha')); else setFieldError('captcha', '');

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const payload = {
        fullName: fullName,
        mobile: mobile,
        email: email,
        subject: subject,
        message: message,
        language: window.PRECIZEN.i18n.getLanguage(),
      };

      submitBtn.disabled = true;
      submitBtn.textContent = t('contact.sendingBtn');

      try {
        const res = await fetch(CONFIG.api.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!data || !data.ok) throw new Error(data && data.error ? data.error : 'Backend rejected submission');

        showAlert('success', escapeHtml(t('contact.successTitle')), escapeHtml(t('contact.successBody')) + '<strong>' + escapeHtml(data.id || 'SAVED') + '</strong>');
        form.reset();
        drawCaptcha(canvas);
        formLoadedAt = Date.now();
      } catch (_) {
        const mailtoBody =
          'Full Name: ' + fullName + '\n' +
          'Mobile: ' + mobile + '\n' +
          'Email: ' + email + '\n\n' +
          message;
        const mailtoHref =
          'mailto:' + CONFIG.contact.email +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(mailtoBody);

        showAlert(
          'warning',
          escapeHtml(t('contact.backendMissingTitle')),
          t('contact.backendMissingBody') +
          '<div style="margin-top:0.85rem;"><a class="btn btn--secondary btn--sm" href="' + mailtoHref + '">' +
          escapeHtml(t('contact.openMailDraft')) + '</a></div>'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t('contact.sendBtn');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
