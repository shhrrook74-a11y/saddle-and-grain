/* =========================================================
   SADDLE & GRAIN — TEMPLATE BOOTSTRAP
   Applies config, theme presets and shared contact/social data.
   ========================================================= */
(() => {
  'use strict';

  const config = window.SG_TEMPLATE;
  if (!config) return;

  const root = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  const allowedThemes = config.theme.allowed || [];
  const requestedTheme = params.get('theme');
  const storedTheme = (() => {
    try { return window.sessionStorage.getItem('sg-template-theme'); } catch (error) { return null; }
  })();

  let theme = config.theme.preset;
  if (config.theme.allowUrlOverride && requestedTheme && allowedThemes.includes(requestedTheme)) {
    theme = requestedTheme;
    try { window.sessionStorage.setItem('sg-template-theme', requestedTheme); } catch (error) { /* ignore */ }
  } else if (storedTheme && allowedThemes.includes(storedTheme)) {
    theme = storedTheme;
  }
  if (theme) root.setAttribute('data-theme', theme);

  const lang = root.lang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  const brand = config.brand;
  const contact = config.contact;

  const applyTemplateData = () => {
    document.querySelectorAll('[data-template-brand]').forEach((node) => {
      node.textContent = brand.script;
    });

    document.querySelectorAll('[data-template-brand-sub]').forEach((node) => {
      node.textContent = brand.subtitle[lang] || brand.subtitle.en;
    });

    document.querySelectorAll('[data-template-address]').forEach((node) => {
      const address = contact.address[lang] || contact.address.en;
      node.innerHTML = address.replace(/\n/g, '<br>');
    });

    document.querySelectorAll('[data-template-email]').forEach((node) => {
      node.textContent = contact.email;
      if (node.tagName === 'A') node.href = `mailto:${contact.email}`;
    });

    document.querySelectorAll('[data-template-phone]').forEach((node) => {
      node.textContent = contact.phone;
      if (node.tagName === 'A') {
        node.href = `tel:${contact.phoneHref || contact.phone.replace(/[^\d+]/g, '')}`;
        node.setAttribute('dir', 'ltr');
      }
    });

    document.querySelectorAll('[data-template-social]').forEach((node) => {
      const network = config.social.find((item) => item.key === node.dataset.templateSocial);
      if (!network) return;
      node.href = network.url || '#';
      if (network.label) node.textContent = network.label;
      if (network.url && network.url !== '#') {
        node.target = '_blank';
        node.rel = 'noopener';
      }
    });

    document.querySelectorAll('[data-template-email-href]').forEach((node) => {
      node.href = `mailto:${contact.email}`;
    });

    document.querySelectorAll('a.brand').forEach((node) => {
      const homeLabel = lang === 'ar' ? 'الرئيسية' : 'home';
      node.setAttribute('aria-label', `${brand.name} — ${homeLabel}`);
    });

    document.querySelectorAll('[data-template-copyright]').forEach((node) => {
      const year = new Date().getFullYear();
      node.textContent = lang === 'ar'
        ? `© ${year} ${brand.name}. جميع الحقوق محفوظة.`
        : `© ${year} ${brand.name}. All rights reserved.`;
    });

    document.querySelectorAll('.brand__sub').forEach((node) => {
      if (!node.hasAttribute('data-template-brand-sub')) {
        node.textContent = brand.subtitle[lang] || brand.subtitle.en;
      }
    });

    if (document.title.includes('Saddle & Grain')) {
      document.title = document.title.replaceAll('Saddle & Grain', brand.name);
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      const ink = getComputedStyle(root).getPropertyValue('--ink').trim();
      if (ink) themeColor.setAttribute('content', ink);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTemplateData, { once: true });
  } else {
    applyTemplateData();
  }
})();
