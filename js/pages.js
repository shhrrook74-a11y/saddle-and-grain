/* =========================================================
   SADDLE & GRAIN — inner page helpers
   Currently: the demo contact form.
   ========================================================= */
(() => {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form || !window.SG) return;

  const T = window.SG.strings;
  const message = form.querySelector('[data-contact-message]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!message) return;

    message.classList.remove('is-error');
    const name = form.querySelector('[name="name"]')?.value.trim() || '';
    const email = form.querySelector('[name="email"]')?.value.trim() || '';
    const body = form.querySelector('[name="message"]')?.value.trim() || '';
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (!name || !validEmail || !body) {
      message.textContent = T.contactError;
      message.classList.add('is-error');
      (form.querySelector('[name="name"]') || form).focus();
      return;
    }

    message.textContent = T.contactSuccess;
    form.reset();
  });
})();
