/**
 * main.js — Arpita Shukla Portfolio
 * Vanilla JS: nav toggle, form validation, footer year
 */

/* 1. CURRENT YEAR */
document.querySelectorAll('#year, .year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

/* 2. MOBILE NAV TOGGLE */
const navToggle = document.querySelector('.nav-toggle');
const navList   = document.querySelector('#primary-nav ul');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
    navList.classList.toggle('open', !open);
  });

  // Close on link click
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      navList.classList.remove('open');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      navList.classList.remove('open');
      navToggle.focus();
    }
  });
}

/* 3. CONTACT FORM VALIDATION */
const form       = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (form) {
  const showError = (id, msg) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(`${id}-error`);
    input?.classList.add('invalid');
    input?.setAttribute('aria-invalid', 'true');
    if (err) err.textContent = msg;
  };

  const clearError = (id) => {
    const input = document.getElementById(id);
    const err   = document.getElementById(`${id}-error`);
    input?.classList.remove('invalid');
    input?.removeAttribute('aria-invalid');
    if (err) err.textContent = '';
  };

  const setStatus = (msg, type) => {
    if (!formStatus) return;
    formStatus.textContent  = msg;
    formStatus.className    = `form-status ${type}`;
  };

  // Validate on blur
  form.querySelectorAll('.field-input').forEach(input => {
    input.addEventListener('blur', () => validate(input));
  });

  const validate = (input) => {
    clearError(input.id);
    if (input.required && !input.value.trim()) {
      const labelText = input.labels?.[0]?.textContent.replace('*','').trim() || 'This field';
      showError(input.id, `${labelText} is required.`);
      return false;
    }
    if (input.id === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        showError('email', 'Please enter a valid email address.');
        return false;
      }
    }
    if (input.id === 'message' && input.value.trim().length < 10) {
      showError('message', 'Message must be at least 10 characters.');
      return false;
    }
    return true;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot
    const honeypot = form.querySelector('[name="website"]');
    if (honeypot?.value) return;

    const fields = [...form.querySelectorAll('.field-input')];
    const allValid = fields.map(f => validate(f)).every(Boolean);

    if (!allValid) {
      setStatus('Please fix the errors above.', 'error');
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const btn = document.getElementById('submit-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; btn.setAttribute('aria-busy','true'); }

    // Simulate send (replace with fetch to Formspree or backend)
    await new Promise(r => setTimeout(r, 1000));

    setStatus('Message sent! I\'ll get back to you soon.', 'success');
    form.reset();
    if (btn) { btn.disabled = false; btn.textContent = 'Send Message'; btn.removeAttribute('aria-busy'); }
    formStatus?.focus();
  });
}