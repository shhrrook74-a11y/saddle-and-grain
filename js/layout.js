/* =========================================================
   SADDLE & GRAIN — shared chrome for inner pages
   Injects the header, cart, search, menu, quick view,
   account dialog and footer. Loaded before main.js.
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const lang = root.lang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  const T = window.SG_I18N[lang];
  const CFG = window.SG_TEMPLATE || {};
  const brandCfg = CFG.brand || {};
  const contactCfg = CFG.contact || {};
  const socialCfg = (CFG.social && CFG.social.length) ? CFG.social : [
    { key: 'instagram', label: 'Instagram', url: '#' },
    { key: 'pinterest', label: 'Pinterest', url: '#' },
    { key: 'youtube', label: 'YouTube', url: '#' }
  ];
  const brandName = brandCfg.script || 'Saddle & Grain';
  const brandSub = (brandCfg.subtitle && (brandCfg.subtitle[lang] || brandCfg.subtitle.en)) || T.brandSub;
  const footerAddress = (contactCfg.address && (contactCfg.address[lang] || contactCfg.address.en)) || T.footerAddress;
  const footerEmail = contactCfg.email || 'hello@saddlegrain.co';
  const page = document.body.dataset.page || 'home';
  const isHome = page === 'home';
  const activePage = page === 'product' ? 'shop' : page;
  const fileForPage = page === 'home' ? 'index.html' : `${page}.html`;
  const otherLang = lang === 'ar' ? 'en' : 'ar';
  const otherHref = lang === 'ar'
    ? `../${fileForPage}${location.search}`
    : `ar/${fileForPage}${location.search}`;

  const navItems = [
    { label: T.navShop, href: 'shop.html', match: 'shop' },
    { label: T.navProcess, href: 'index.html#process', match: 'process' },
    { label: T.navMakers, href: 'index.html#makers', match: 'makers' },
    { label: T.navAbout, href: 'about.html', match: 'about' },
    { label: T.navContact, href: 'contact.html', match: 'contact' }
  ];

  const navMarkup = navItems.map((item) => (
    `<a href="${item.href}"${item.match === activePage ? ' class="is-active" aria-current="page"' : ''}>${item.label}</a>`
  )).join('');

  const menuNavMarkup = navItems.map((item, index) => (
    `<a href="${item.href}" data-menu-close><span>0${index + 1}</span> ${item.label}</a>`
  )).join('');

  const brandMarkup = (extraClass = '') => `
    <a class="brand ${extraClass}" href="index.html" aria-label="${brandName} — ${T.breadcrumbHome}">
      <span class="brand__script">${brandName}</span>
      <span class="brand__sub">${brandSub}</span>
    </a>`;

  const socialMarkup = () => socialCfg.map((item) => (
    item.url && item.url !== '#'
      ? `<a href="${item.url}" target="_blank" rel="noopener">${item.label}</a>`
      : `<a href="#top" data-soon="${item.label}">${item.label}</a>`
  )).join('');

  const year = new Date().getFullYear();

  const headerMarkup = `
    <header class="site-header${isHome ? '' : ' site-header--solid'}" data-header>
      <div class="header__inner">
        <nav class="nav" aria-label="${T.navPrimary}">
          ${navMarkup}
        </nav>

        <button class="menu-btn" type="button" data-menu-open aria-label="${T.menuOpen}" aria-expanded="false" aria-controls="mobile-menu">
          <span></span><span></span><span></span>
        </button>

        ${brandMarkup()}

        <div class="header__actions">
          <button class="icon-btn" type="button" data-search-open aria-label="${T.searchOpen}">
            <svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>
          </button>
          <a class="lang-btn" href="${otherHref}" lang="${otherLang}" aria-label="${T.langSwitchAria}">${T.langSwitch}</a>
          <button class="account-btn" type="button" data-account-open>${T.login}</button>
          <button class="cart-btn" type="button" data-cart-open aria-label="${T.bagOpen}">
            <svg class="icon" aria-hidden="true"><use href="#i-bag"></use></svg>
            <span class="cart-btn__count" data-cart-count>0</span>
          </button>
        </div>
      </div>
    </header>`;

  const menuMarkup = `
    <div class="menu" id="mobile-menu" data-menu aria-hidden="true" role="dialog" aria-modal="true" aria-label="${T.navMobile}">
      <div class="menu__top">
        ${brandMarkup()}
        <button class="close-btn" type="button" data-menu-close aria-label="${T.menuClose}">
          <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
      </div>

      <nav class="menu__nav" aria-label="${T.navMobile}">
        ${menuNavMarkup}
      </nav>

      <div class="menu__foot">
        <button class="btn btn--ghost" type="button" data-account-open>${T.login}</button>
        <a class="lang-btn lang-btn--menu" href="${otherHref}" lang="${otherLang}" aria-label="${T.langSwitchAria}">${T.langSwitch}</a>
        <div class="menu__social">
          ${socialMarkup()}
        </div>
        <a class="menu__mail" href="mailto:${footerEmail}">${footerEmail}</a>
      </div>
    </div>`;

  const overlaysMarkup = `
    <div class="drawer" data-cart-drawer aria-hidden="true">
      <div class="drawer__backdrop" data-cart-close></div>
      <aside class="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
        <header class="cart__head">
          <h2 id="cart-title">${T.cartTitle} <span data-cart-count-inline>${T.cartCount(0)}</span></h2>
          <button class="close-btn" type="button" data-cart-close aria-label="${T.closeBag}">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
        </header>

        <div class="cart__ship">
          <p data-ship-message>${T.shipNone}</p>
          <div class="meter"><span data-ship-bar></span></div>
        </div>

        <div class="cart__body">
          <div class="cart__items" data-cart-items></div>
          <div class="cart__empty" data-cart-empty>
            <p class="eyebrow">${T.emptyEyebrow}</p>
            <p class="cart__empty-title">${T.emptyTitle}</p>
            <p class="cart__empty-copy">${T.emptyCopy}</p>
            <a class="btn btn--dark" href="shop.html" data-empty-shop>${T.emptyCta}</a>
          </div>
        </div>

        <footer class="cart__foot" data-cart-foot>
          <div class="cart__subtotal"><span>${T.subtotal}</span><span data-cart-subtotal>$0</span></div>
          <p class="cart__note">${T.shippingNote}</p>
          <button class="btn btn--dark btn--full" type="button" data-checkout>${T.checkout}
            <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>
          </button>
          <button class="cart__continue" type="button" data-cart-close>${T.continueShopping}</button>
        </footer>
      </aside>
    </div>

    <div class="modal" data-quickview-modal aria-hidden="true">
      <div class="modal__backdrop" data-quickview-close></div>
      <div class="quickview" role="dialog" aria-modal="true" aria-labelledby="qv-title" tabindex="-1">
        <button class="close-btn quickview__close" type="button" data-quickview-close aria-label="${T.closeDetails}">
          <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
        <div class="quickview__media">
          <img data-qv-image alt="" width="900" height="900">
        </div>
        <div class="quickview__body">
          <p class="eyebrow" data-qv-kicker>${T.quickView}</p>
          <h2 id="qv-title" data-qv-title></h2>
          <p class="quickview__price" data-qv-price></p>
          <p class="quickview__copy" data-qv-copy></p>
          <ul class="spec-list" data-qv-specs></ul>
          <div class="quickview__actions">
            <button class="btn btn--dark" type="button" data-qv-add>${T.addToBag}
              <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
            </button>
            <a class="text-link quickview__more" data-qv-link href="product.html">${T.fullDetails}
              <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>
            </a>
          </div>
          <p class="fine">${T.quickviewFine}</p>
        </div>
      </div>
    </div>

    <div class="search" data-search-overlay aria-hidden="true" role="dialog" aria-modal="true" aria-label="${T.searchEyebrow}">
      <button class="close-btn search__close" type="button" data-search-close aria-label="${T.searchClose}">
        <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
      </button>
      <div class="container search__inner">
        <p class="eyebrow">${T.searchEyebrow}</p>
        <form class="search__form" role="search" data-search-form>
          <label class="sr-only" for="search-input">${T.searchPlaceholder}</label>
          <input id="search-input" type="search" placeholder="${T.searchPlaceholder}" autocomplete="off" data-search-input>
          <button type="submit" class="search__submit" aria-label="${T.searchSubmitAria}">
            <svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>
          </button>
        </form>
        <div class="search__results" data-search-results aria-live="polite">
          <p class="search__hint">${T.searchBrowse}</p>
        </div>
      </div>
    </div>

    <div class="modal" data-account-modal aria-hidden="true">
      <div class="modal__backdrop" data-account-close></div>
      <div class="account" role="dialog" aria-modal="true" aria-labelledby="account-title" tabindex="-1">
        <button class="close-btn account__close" type="button" data-account-close aria-label="${T.closeSignIn}">
          <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
        </button>
        <p class="eyebrow">${T.accountEyebrow}</p>
        <h2 id="account-title">${T.accountTitle}</h2>
        <p class="account__copy">${T.accountCopy}</p>
        <form class="account__form" data-account-form>
          <label>${T.emailLabel}
            <input type="email" name="email" autocomplete="email" required>
          </label>
          <label>${T.passwordLabel}
            <input type="password" name="password" autocomplete="current-password" minlength="6" required>
          </label>
          <button class="btn btn--dark btn--full" type="submit">${T.signIn}
            <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>
          </button>
        </form>
        <p class="fine">${T.accountDemo}</p>
      </div>
    </div>

    <div class="toast" data-toast role="status" aria-live="polite"></div>`;

  const footerMarkup = `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            ${brandMarkup('brand--footer')}
            <p>${T.footerDesc}</p>
            <p class="footer__address">${footerAddress.replace(/\n/g, '<br>')}</p>
          </div>

          <nav class="footer__col" aria-label="${T.footerShop}">
            <h3>${T.footerShop}</h3>
            <ul>
              <li><a href="shop.html">${T.filterAll}</a></li>
              <li><a href="shop.html?filter=wallets">${T.filterWallets}</a></li>
              <li><a href="shop.html?filter=bags">${T.filterBags}</a></li>
              <li><a href="product.html?id=saddle-bag">${T.footerFeatured}</a></li>
            </ul>
          </nav>

          <nav class="footer__col" aria-label="${T.footerAtelier}">
            <h3>${T.footerAtelier}</h3>
            <ul>
              <li><a href="index.html#process">${T.navProcess}</a></li>
              <li><a href="index.html#makers">${T.navMakers}</a></li>
              <li><a href="about.html">${T.navAbout}</a></li>
              <li><a href="contact.html">${T.navContact}</a></li>
            </ul>
          </nav>

          <nav class="footer__col" aria-label="${T.footerCare}">
            <h3>${T.footerCare}</h3>
            <ul>
              <li><a href="mailto:${footerEmail}">${T.careLeather}</a></li>
              <li><a href="mailto:${footerEmail}">${T.careRepairs}</a></li>
              <li><a href="mailto:${footerEmail}">${T.careShipping}</a></li>
              <li><a href="contact.html">${T.careContact}</a></li>
            </ul>
          </nav>
        </div>

        <div class="footer__bottom">
          <p data-template-copyright>${T.copyright(year)}</p>
          <p class="footer__credit">${T.creditPrefix} <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> ${T.creditSuffix}</p>
          <div class="footer__social">
            ${socialMarkup()}
            <a class="lang-btn lang-btn--footer" href="${otherHref}" lang="${otherLang}" aria-label="${T.langSwitchAria}">${T.langSwitch}</a>
          </div>
        </div>
      </div>
    </footer>`;

  const spriteMarkup = `
    <svg xmlns="http://www.w3.org/2000/svg" class="sprite" aria-hidden="true" focusable="false">
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
      <symbol id="i-arrow-down" viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
      <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M16 16l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
      <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5.5 8.5h13l1 12h-15l1-12z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
      <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
      <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
      <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8z" fill="currentColor"/></symbol>
      <symbol id="i-tools" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2.5 4"/>
        <path d="M17 47L47 17" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M41 10l13 13-6 6-13-13z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M17 47l-4 4" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M47 47L17 17" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M46 46l5 5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M28 33c3-3 6 3 9 0" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>
      </symbol>
    </svg>`;

  document.body.insertAdjacentHTML('afterbegin', spriteMarkup);

  const headerSlot = document.querySelector('[data-site-header]');
  const footerSlot = document.querySelector('[data-site-footer]');
  const overlaySlot = document.querySelector('[data-site-overlays]');
  if (headerSlot) headerSlot.outerHTML = headerMarkup;
  if (footerSlot) footerSlot.outerHTML = footerMarkup;
  if (overlaySlot) overlaySlot.outerHTML = overlaysMarkup + menuMarkup;
})();
