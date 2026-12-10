/* =========================================================
   SADDLE & GRAIN — interactions
   Cart, quick view, search, menu, newsletter
   ========================================================= */
(() => {
  'use strict';

  const LANG = document.documentElement.lang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  const IS_AR = LANG === 'ar';
  const T = (window.SG_I18N && (window.SG_I18N[LANG] || window.SG_I18N.en)) || {};
  const tr = (key, fallback) => (T[key] !== undefined ? T[key] : fallback);
  const TEMPLATE = window.SG_TEMPLATE || {};
  const COMMERCE = TEMPLATE.commerce || {};
  const CURRENCY = COMMERCE.currency || 'USD';
  const CURRENCY_LOCALE = COMMERCE.locale || 'en-US';

  /* ------------------------------
     Catalog
     ------------------------------ */
  const PRODUCTS = {
    'field-bifold': {
      name: 'The Field Bifold',
      kicker: 'Everyday carry · No. 01',
      price: 160,
      image: 'assets/img/wallet-chestnut.jpg',
      alt: 'Chestnut full-grain leather bifold wallet, closed',
      color: 'Chestnut',
      description: 'Our most-carried piece. Two panels of full-grain hide, skived thin, saddle-stitched by hand and burnished until the edge shines. It starts stiff and finishes personal.',
      specs: [
        ['Material', 'Vegetable-tanned full-grain'],
        ['Capacity', 'Six card slots, two bill pockets'],
        ['Stitch', 'Hand-pulled linen thread'],
        ['Size', '4.5 × 3.6 in, folded']
      ],
      keywords: 'wallet bifold leather chestnut everyday cards money'
    },
    'slim-cardholder': {
      name: 'The Slim Cardholder',
      kicker: 'Minimal carry · No. 04',
      price: 95,
      image: 'assets/img/wallet-ebony.jpg',
      alt: 'Ebony leather cardholder with two card slots',
      color: 'Ebony',
      description: 'A front-pocket piece for the days you travel light. Two card slots and a center pocket, cut from one piece of ebony hide and closed with a single row of hand stitching.',
      specs: [
        ['Material', 'Vegetable-tanned full-grain'],
        ['Capacity', 'Two card slots, center pocket'],
        ['Stitch', 'Hand-pulled linen thread'],
        ['Size', '4 × 2.8 in']
      ],
      keywords: 'cardholder card holder slim wallet ebony black minimal'
    },
    'legacy-wallet': {
      name: 'The Legacy Wallet',
      kicker: 'Everyday carry · No. 07',
      price: 185,
      image: 'assets/img/wallet-espresso.jpg',
      alt: 'Espresso leather bifold wallet held open in two hands',
      color: 'Espresso',
      description: 'Built with room for a full life: eight card slots, two bill compartments and a hidden pocket for the things you would rather not lose. The kind of wallet you hand down.',
      specs: [
        ['Material', 'Vegetable-tanned full-grain'],
        ['Capacity', 'Eight slots, two bill pockets'],
        ['Stitch', 'Hand-pulled linen thread'],
        ['Size', '4.7 × 3.8 in, folded']
      ],
      keywords: 'wallet bifold espresso brown leather gift legacy'
    },
    'saddle-bag': {
      name: 'The Saddle Bag',
      kicker: 'The icon · No. 09',
      price: 420,
      image: 'assets/img/satchel.jpg',
      alt: 'The Saddle Bag in vintage brown leather on concrete',
      color: 'Vintage brown',
      description: 'Our first silhouette, unchanged since 2014. Cut from a single hide, built around solid brass hardware, and finished with a hand-burnished edge that only gets better with use.',
      specs: [
        ['Material', 'Vegetable-tanned full-grain'],
        ['Hardware', 'Solid brass'],
        ['Stitch', 'Hand-pulled linen thread'],
        ['Dimensions', '15 × 11 × 5 in']
      ],
      keywords: 'satchel saddle bag briefcase leather brown brass carry'
    },
    'wayfarer': {
      name: 'The Wayfarer',
      kicker: 'The everyday · No. 12',
      price: 260,
      image: 'assets/img/crossbody.jpg',
      alt: 'The Wayfarer crossbody bag carried over the shoulder',
      color: 'Vintage brown',
      description: 'A crossbody with room for the day and nothing more. The strap is cut from the same hide as the body, so it softens and takes your shape instead of fighting it.',
      specs: [
        ['Material', 'Vegetable-tanned full-grain'],
        ['Strap', 'Adjustable to 48 in'],
        ['Interior', 'One slip pocket, suede lined'],
        ['Dimensions', '11 × 9 × 3 in']
      ],
      keywords: 'crossbody shoulder bag purse wayfarer leather everyday'
    }
  };

  const CART_KEY = 'saddle-grain-cart-v1';
  const FREE_SHIP = Number(COMMERCE.freeShipping) > 0 ? Number(COMMERCE.freeShipping) : 150;

  /* ------------------------------
     Arabic catalogue + shared meta
     ------------------------------ */
  const PRODUCT_META = {
    'field-bifold': {
      category: 'wallets',
      nameAr: 'محفظة الميدان',
      kickerAr: 'للاستخدام اليومي · رقم 01',
      colorAr: 'كستنائي',
      altAr: 'محفظة جلد كستنائية كاملة الحبيبات، مغلقة',
      descriptionAr: 'أكثر قطعنا رفقًا بك. لوحان من الجلد كامل الحبيبات، مشطوفان بدقة، مخيطان يدويًا، وحافته مصقولة حتى تلمع. تبدأ صلبة ثم تصبح أكثر شخصية مع الوقت.',
      keywordsAr: 'محفظة جلد كستنائي بطاقات نقود هدية',
      gallery: ['assets/img/wallet-chestnut.jpg', 'assets/img/process-wallet.jpg', 'assets/img/story-craftsman.jpg'],
      specsAr: [
        ['المادة', 'جلد طبيعي كامل الحبيبات'],
        ['السعة', 'ستة جيوب بطاقات وجيبان للأوراق'],
        ['الخياطة', 'خيط كتان مخيط يدويًا'],
        ['المقاس', '4.5 × 3.6 بوصة مطوية']
      ]
    },
    'slim-cardholder': {
      category: 'wallets',
      nameAr: 'حافظة البطاقات',
      kickerAr: 'حمل خفيف · رقم 04',
      colorAr: 'أبنوسي',
      altAr: 'حافظة بطاقات جلدية أبنوسية بجيبين',
      descriptionAr: 'قطعة للجيب الأمامي في الأيام التي تسافر فيها خفيفًا. جيبا بطاقات وجيب أوسط، مقطوعة من قطعة واحدة من جلد أبنوسي ومغلقة بصف واحد من الخياطة اليدوية.',
      keywordsAr: 'حافظة بطاقات محفظة صغيرة جلد أبنوسي',
      gallery: ['assets/img/wallet-ebony.jpg', 'assets/img/process-wallet.jpg', 'assets/img/process-tools.jpg'],
      specsAr: [
        ['المادة', 'جلد طبيعي كامل الحبيبات'],
        ['السعة', 'جيبا بطاقات وجيب أوسط'],
        ['الخياطة', 'خيط كتان مخيط يدويًا'],
        ['المقاس', '4 × 2.8 بوصة']
      ]
    },
    'legacy-wallet': {
      category: 'wallets',
      nameAr: 'محفظة الإرث',
      kickerAr: 'للاستخدام اليومي · رقم 07',
      colorAr: 'إسبريسو',
      altAr: 'محفظة جلد إسبريسو كاملة الحبيبات',
      descriptionAr: 'صُنعت لتتسع لحياة كاملة: ثمانية جيوب للبطاقات، وجيبان للأوراق النقدية، وجيب مخفي لما تفضّل ألا تفقده. محفظة تُسلّمها لمن بعدك.',
      keywordsAr: 'محفظة جلد إسبريسو هدية إرث بطاقات',
      gallery: ['assets/img/wallet-espresso.jpg', 'assets/img/process-wallet.jpg', 'assets/img/story-craftsman.jpg'],
      specsAr: [
        ['المادة', 'جلد طبيعي كامل الحبيبات'],
        ['السعة', 'ثمانية جيوب وجيبا نقود'],
        ['الخياطة', 'خيط كتان مخيط يدويًا'],
        ['المقاس', '4.7 × 3.8 بوصة مطوية']
      ]
    },
    'saddle-bag': {
      category: 'bags',
      nameAr: 'حقيبة السرج',
      kickerAr: 'الأيقونة · رقم 09',
      colorAr: 'بني عتيق',
      altAr: 'حقيبة السرج بالجلد البني العتيق على الخرسانة',
      descriptionAr: 'أول تصميم لنا، لم يتغير منذ 2014. مقطوعة من جلد واحد، مبنية على أجزاء نحاسية صلبة، وحوافها مصقولة يدويًا لتصبح أجمل مع الاستخدام.',
      keywordsAr: 'حقيبة سرج جلد بني نحاس حمل',
      gallery: ['assets/img/satchel.jpg', 'assets/img/process-cut.jpg', 'assets/img/story-craftsman.jpg'],
      specsAr: [
        ['المادة', 'جلد طبيعي كامل الحبيبات'],
        ['المعدن', 'نحاس صلب'],
        ['الخياطة', 'خيط كتان مخيط يدويًا'],
        ['الأبعاد', '15 × 11 × 5 بوصة']
      ]
    },
    'wayfarer': {
      category: 'bags',
      nameAr: 'حقيبة المسافر',
      kickerAr: 'للأيام · رقم 12',
      colorAr: 'بني عتيق',
      altAr: 'حقيبة المسافر الكروس على الكتف',
      descriptionAr: 'حقيبة كتف تتسع ليومك ولا أكثر. الحزام مقطوع من الجلد نفسه، لذا يلين ويأخذ شكل كتفك بدلًا من أن يقاومه.',
      keywordsAr: 'حقيبة كروس كتف جلد بني يومية',
      gallery: ['assets/img/crossbody.jpg', 'assets/img/satchel.jpg', 'assets/img/process-wallet.jpg'],
      specsAr: [
        ['المادة', 'جلد طبيعي كامل الحبيبات'],
        ['الحزام', 'قابل للتعديل حتى 48 بوصة'],
        ['الداخل', 'جيب داخلي واحد مبطن بالشامواه'],
        ['الأبعاد', '11 × 9 × 3 بوصة']
      ]
    }
  };

  Object.entries(PRODUCT_META).forEach(([id, meta]) => {
    if (PRODUCTS[id]) Object.assign(PRODUCTS[id], meta);
  });

  const pField = (product, field) => (
    IS_AR && product[`${field}Ar`] ? product[`${field}Ar`] : product[field]
  );
  const pName = (product) => pField(product, 'name');
  const pKicker = (product) => pField(product, 'kicker');
  const pColor = (product) => pField(product, 'color');
  const pAlt = (product) => pField(product, 'alt');
  const pDescription = (product) => pField(product, 'description');
  const pSpecs = (product) => (IS_AR && product.specsAr) || product.specs;
  const pKeywords = (product) => `${product.keywords} ${product.keywordsAr || ''}`.trim();
  const pGallery = (product) => product.gallery || [product.image];

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const money = (value) => new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0
  }).format(value);

  const asset = (path) => (
    IS_AR && path && path.startsWith('assets/') ? `../${path}` : path
  );

  const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  /* ------------------------------
     Elements
     ------------------------------ */
  const header = $('[data-header]');
  const menuButton = $('[data-menu-open]');
  const menu = $('[data-menu]');
  const searchOverlay = $('[data-search-overlay]');
  const searchInput = $('[data-search-input]');
  const searchResults = $('[data-search-results]');
  const cartDrawer = $('[data-cart-drawer]');
  const cartPanel = $('.cart');
  const cartItems = $('[data-cart-items]');
  const cartEmpty = $('[data-cart-empty]');
  const cartFoot = $('[data-cart-foot]');
  const cartShip = $('.cart__ship');
  const cartSubtotal = $('[data-cart-subtotal]');
  const shipBar = $('[data-ship-bar]');
  const shipMessage = $('[data-ship-message]');
  const quickviewModal = $('[data-quickview-modal]');
  const quickviewPanel = $('.quickview');
  const qvImage = $('[data-qv-image]');
  const qvKicker = $('[data-qv-kicker]');
  const qvTitle = $('[data-qv-title]');
  const qvPrice = $('[data-qv-price]');
  const qvCopy = $('[data-qv-copy]');
  const qvSpecs = $('[data-qv-specs]');
  const qvAdd = $('[data-qv-add]');
  const accountModal = $('[data-account-modal]');
  const accountPanel = $('.account');
  const accountForm = $('[data-account-form]');
  const toast = $('[data-toast]');
  const cartButton = $('[data-cart-open]');
  const searchButton = $('[data-search-open]');

  /* ------------------------------
     Cart state
     ------------------------------ */
  const readCart = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(CART_KEY));
      if (!Array.isArray(stored)) return [];
      return stored
        .filter((item) => item && PRODUCTS[item.id] && Number.isInteger(item.qty) && item.qty > 0)
        .map((item) => ({ id: item.id, qty: Math.min(item.qty, 99) }));
    } catch (error) {
      return [];
    }
  };

  let cart = readCart();

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* Storage can be unavailable in private modes; the demo still works. */
    }
  };

  const cartCount = () => cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = () => cart.reduce((total, item) => {
    const product = PRODUCTS[item.id];
    return total + (product ? product.price * item.qty : 0);
  }, 0);

  const renderCart = () => {
    const count = cartCount();
    const total = cartTotal();
    const hasItems = count > 0;

    $$('[data-cart-count]').forEach((node) => { node.textContent = String(count); });
    $$('[data-cart-count-inline]').forEach((node) => {
      node.textContent = T.cartCount ? T.cartCount(count) : `(${count})`;
    });
    $$('[data-cart-open]').forEach((button) => {
      button.setAttribute('aria-label', T.bagAria ? T.bagAria(count) : `Open your bag, ${count} items`);
    });

    cartItems.hidden = !hasItems;
    cartEmpty.hidden = hasItems;
    cartFoot.hidden = !hasItems;
    cartShip.hidden = !hasItems;

    cartItems.innerHTML = cart.map((item) => {
      const product = PRODUCTS[item.id];
      if (!product) return '';
      const name = pName(product);
      return `
        <article class="cart-item" data-cart-id="${item.id}">
          <img class="cart-item__img" src="${asset(product.image)}" alt="" width="78" height="100" loading="lazy">
          <div class="cart-item__info">
            <div class="cart-item__top">
              <h3 class="cart-item__name">${escapeHtml(name)}</h3>
              <button class="cart-item__remove" type="button" data-cart-action="remove" aria-label="${escapeHtml(T.removeAria ? T.removeAria(name) : `Remove ${name}`)}">
                <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
              </button>
            </div>
            <p class="cart-item__meta">${escapeHtml(pColor(product))} · ${escapeHtml(T.fullGrain || 'Full-grain')}</p>
            <div class="cart-item__bottom">
              <div class="qty">
                <button type="button" data-cart-action="minus" aria-label="${escapeHtml(T.decQtyAria ? T.decQtyAria(name) : `Decrease quantity of ${name}`)}">
                  <svg class="icon" aria-hidden="true"><use href="#i-minus"></use></svg>
                </button>
                <span aria-live="polite">${item.qty}</span>
                <button type="button" data-cart-action="plus" aria-label="${escapeHtml(T.incQtyAria ? T.incQtyAria(name) : `Increase quantity of ${name}`)}">
                  <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
                </button>
              </div>
              <p class="cart-item__price">${money(product.price * item.qty)}</p>
            </div>
          </div>
        </article>`;
    }).join('');

    cartSubtotal.textContent = money(total);

    const remaining = Math.max(0, FREE_SHIP - total);
    if (!hasItems) {
      shipMessage.textContent = T.shipFreeAt
        ? T.shipFreeAt(money(FREE_SHIP))
        : (T.shipNone || `Free shipping on orders over ${money(FREE_SHIP)}.`);
    } else if (remaining > 0) {
      shipMessage.textContent = T.shipRemaining ? T.shipRemaining(money(remaining)) : `You are ${money(remaining)} away from free shipping.`;
    } else {
      shipMessage.textContent = T.shipUnlocked || 'Free shipping unlocked. Nicely done.';
    }
    shipBar.style.width = `${Math.min(100, (total / FREE_SHIP) * 100)}%`;
  };

  const addToCart = (id, qty = 1) => {
    const product = PRODUCTS[id];
    if (!product) return;
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + qty);
    } else {
      cart.push({ id, qty });
    }
    saveCart();
    renderCart();
    openCart();
  };

  const changeQty = (id, delta) => {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((entry) => entry.id !== id);
    }
    saveCart();
    renderCart();
  };

  const removeFromCart = (id) => {
    cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
  };

  cartItems.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-cart-action]');
    if (!actionButton) return;
    const row = actionButton.closest('[data-cart-id]');
    if (!row) return;
    const id = row.dataset.cartId;
    const action = actionButton.dataset.cartAction;
    if (action === 'remove') removeFromCart(id);
    if (action === 'plus') changeQty(id, 1);
    if (action === 'minus') changeQty(id, -1);
  });

  /* ------------------------------
     Overlay helpers
     ------------------------------ */
  const isOpen = (node) => node.classList.contains('is-open');

  const syncScrollLock = () => {
    const locked = isOpen(cartDrawer)
      || isOpen(quickviewModal)
      || isOpen(searchOverlay)
      || isOpen(menu)
      || isOpen(accountModal);
    document.documentElement.classList.toggle('no-scroll', locked);
  };

  const focusIfPossible = (element) => {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none') return false;
    if (!element.getClientRects().length) return false;
    element.focus({ preventScroll: true });
    return true;
  };

  const focusFallback = () => {
    if (!focusIfPossible(cartButton)) focusIfPossible(menuButton);
  };

  const setOverlay = (node, open) => {
    node.classList.toggle('is-open', open);
    node.setAttribute('aria-hidden', open ? 'false' : 'true');
    syncScrollLock();
  };

  /* ------------------------------
     Cart drawer
     ------------------------------ */
  const openCart = () => {
    renderCart();
    setOverlay(cartDrawer, true);
    focusIfPossible(cartPanel);
  };

  const closeCart = (restore = true) => {
    setOverlay(cartDrawer, false);
    if (restore && !focusIfPossible(cartButton)) focusFallback();
  };

  $$('[data-cart-open]').forEach((button) => {
    button.addEventListener('click', openCart);
  });
  $$('[data-cart-close]').forEach((button) => {
    button.addEventListener('click', () => closeCart());
  });
  $$('[data-empty-shop]').forEach((button) => {
    button.addEventListener('click', () => {
      closeCart(false);
      const shop = $('#shop');
      if (shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  $$('[data-checkout]').forEach((button) => {
    button.addEventListener('click', () => {
      showToast(T.checkoutToast || 'Demo checkout — no payment has been taken.');
    });
  });

  /* ------------------------------
     Quick view
     ------------------------------ */
  let currentProductId = null;
  let quickviewTrigger = null;

  const openQuickview = (id, trigger = null) => {
    const product = PRODUCTS[id];
    if (!product) return;
    currentProductId = id;
    quickviewTrigger = trigger;
    qvImage.src = asset(product.image);
    qvImage.alt = pAlt(product);
    qvKicker.textContent = pKicker(product);
    qvTitle.textContent = pName(product);
    qvPrice.textContent = money(product.price);
    qvCopy.textContent = pDescription(product);
    qvSpecs.innerHTML = pSpecs(product)
      .map(([label, value]) => `<li><span>${escapeHtml(label)}</span><span>${escapeHtml(value)}</span></li>`)
      .join('');
    qvAdd.dataset.qvAdd = id;
    const detailsLink = $('[data-qv-link]');
    if (detailsLink) detailsLink.href = `product.html?id=${encodeURIComponent(id)}`;
    setOverlay(quickviewModal, true);
    focusIfPossible(quickviewPanel);
  };

  const closeQuickview = (restore = true) => {
    setOverlay(quickviewModal, false);
    if (restore) {
      if (!focusIfPossible(quickviewTrigger)) focusFallback();
    }
    currentProductId = null;
  };

  document.addEventListener('click', (event) => {
    const quickviewButton = event.target.closest('[data-quickview]');
    if (!quickviewButton) return;
    event.preventDefault();
    openQuickview(quickviewButton.dataset.quickview, quickviewButton);
  });

  $$('[data-quickview-close]').forEach((button) => {
    button.addEventListener('click', () => closeQuickview());
  });

  qvAdd.addEventListener('click', () => {
    if (!currentProductId) return;
    const id = currentProductId;
    closeQuickview(false);
    addToCart(id);
  });

  /* ------------------------------
     Add to bag (global)
     ------------------------------ */
  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (!addButton) return;
    event.preventDefault();
    addToCart(addButton.dataset.add);
  });

  /* ------------------------------
     Header + nav spy
     ------------------------------ */
  const navLinks = $$('[data-nav]');
  const navSections = ['shop', 'process', 'makers', 'reviews']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const hasScrollSpy = navSections.length > 0;

  const updateActiveNav = () => {
    if (!hasScrollSpy) return;
    const marker = window.innerHeight * 0.42;
    let current = null;
    navSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', !!current && link.getAttribute('href') === `#${current}`);
    });
  };

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    updateActiveNav();
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------
     Reveal on scroll
     ------------------------------ */
  const revealNodes = $$('[data-reveal]');
  if ('IntersectionObserver' in window && revealNodes.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  /* ------------------------------
     Mobile menu
     ------------------------------ */
  let menuReturnFocus = null;

  const openMenu = () => {
    menuReturnFocus = menuButton;
    setOverlay(menu, true);
    menuButton.setAttribute('aria-expanded', 'true');
    const closeButton = $('.menu .close-btn');
    if (closeButton) requestAnimationFrame(() => closeButton.focus({ preventScroll: true }));
  };

  const closeMenu = (restore = true) => {
    setOverlay(menu, false);
    menuButton.setAttribute('aria-expanded', 'false');
    if (restore) {
      if (!focusIfPossible(menuReturnFocus)) focusFallback();
    }
  };

  menuButton.addEventListener('click', openMenu);
  $$('[data-menu-close]').forEach((element) => {
    element.addEventListener('click', () => closeMenu(false));
  });

  /* ------------------------------
     Search
     ------------------------------ */
  let searchReturnFocus = null;

  const searchResultMarkup = (id) => {
    const product = PRODUCTS[id];
    return `
      <button class="search-result" type="button" data-result="${id}">
        <img src="${asset(product.image)}" alt="" width="58" height="72" loading="lazy">
        <span class="search-result__info">
          <span class="search-result__text">
            <span class="search-result__name">${escapeHtml(pName(product))}</span>
            <span class="search-result__price">${money(product.price)}</span>
          </span>
          <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>
        </span>
      </button>`;
  };

  const renderSearch = (query = '') => {
    const term = query.trim().toLowerCase();
    if (!term) {
      searchResults.innerHTML = `
        <p class="search__hint">${escapeHtml(T.searchBrowse || 'Browse all pieces')}</p>
        ${Object.keys(PRODUCTS).map(searchResultMarkup).join('')}`;
      return;
    }
    const matches = Object.keys(PRODUCTS).filter((id) => {
      const product = PRODUCTS[id];
      const haystack = `${product.name} ${product.nameAr || ''} ${product.color} ${product.colorAr || ''} ${product.kicker} ${product.kickerAr || ''} ${pKeywords(product)}`.toLowerCase();
      return haystack.includes(term);
    });
    if (!matches.length) {
      const noResults = T.searchNoResults
        ? T.searchNoResults(query.trim())
        : `No pieces found for “${query.trim()}”. Try “wallet” or “bag”.`;
      searchResults.innerHTML = `<p class="search__empty">${escapeHtml(noResults)}</p>`;
      return;
    }
    const found = T.searchFound ? T.searchFound(matches.length) : `${matches.length} pieces found`;
    searchResults.innerHTML = `
      <p class="search__hint">${escapeHtml(found)}</p>
      ${matches.map(searchResultMarkup).join('')}`;
  };

  const openSearch = (trigger = searchButton) => {
    searchReturnFocus = trigger || searchButton;
    renderSearch('');
    searchInput.value = '';
    setOverlay(searchOverlay, true);
    window.setTimeout(() => {
      if (isOpen(searchOverlay)) searchInput.focus({ preventScroll: true });
    }, 220);
  };

  const closeSearch = (restore = true) => {
    setOverlay(searchOverlay, false);
    if (restore) {
      if (!focusIfPossible(searchReturnFocus)) focusFallback();
    }
  };

  $$('[data-search-open]').forEach((button) => {
    button.addEventListener('click', () => openSearch(button));
  });
  $$('[data-search-close]').forEach((button) => {
    button.addEventListener('click', () => closeSearch());
  });
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  $('[data-search-form]').addEventListener('submit', (event) => {
    event.preventDefault();
    const firstResult = searchResults.querySelector('[data-result]');
    if (firstResult) firstResult.click();
  });
  searchResults.addEventListener('click', (event) => {
    const result = event.target.closest('[data-result]');
    if (!result) return;
    const id = result.dataset.result;
    closeSearch(false);
    openQuickview(id, result);
  });

  /* ------------------------------
     Account
     ------------------------------ */
  let accountReturnFocus = null;

  const openAccount = () => {
    accountReturnFocus = $('.menu.is-open [data-account-open]') || $('.header__actions [data-account-open]');
    setOverlay(accountModal, true);
    focusIfPossible(accountPanel);
  };

  const closeAccount = (restore = true) => {
    setOverlay(accountModal, false);
    if (restore) {
      if (!focusIfPossible(accountReturnFocus)) focusFallback();
    }
  };

  $$('[data-account-open]').forEach((button) => {
    button.addEventListener('click', () => {
      if (isOpen(menu)) closeMenu(false);
      openAccount();
    });
  });
  $$('[data-account-close]').forEach((button) => {
    button.addEventListener('click', () => closeAccount());
  });

  accountForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!accountForm.reportValidity()) return;
    accountForm.reset();
    closeAccount(false);
    showToast(T.accountSuccess || 'Signed in. Welcome back to the workshop. (Demo only)');
  });

  /* ------------------------------
     Newsletter
     ------------------------------ */
  const newsletterForm = $('[data-newsletter]');
  const newsletterMessage = $('[data-newsletter-message]');

  if (newsletterForm) {
    const emailInput = $('input', newsletterForm);
    const submitButton = $('button', newsletterForm);

    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      newsletterMessage.classList.remove('is-error');
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!valid) {
        newsletterMessage.textContent = T.newsletterInvalid || 'Please enter a valid email address.';
        newsletterMessage.classList.add('is-error');
        emailInput.focus();
        return;
      }

      newsletterMessage.textContent = T.newsletterSuccess || 'You are on the list. Welcome to the workshop.';
      newsletterForm.reset();
      submitButton.disabled = true;
      submitButton.textContent = T.subscribed || 'Subscribed';
      submitButton.style.opacity = '.55';
      submitButton.style.cursor = 'default';
    });
  }

  /* ------------------------------
     Placeholder links + toast
     ------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  $$('[data-soon]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      // A template owner can replace "#" with a real social URL; let it navigate.
      if (href && href !== '#' && !href.startsWith('#')) return;
      event.preventDefault();
      const message = T.socialToast
        ? T.socialToast(link.dataset.soon)
        : `${link.dataset.soon} is a placeholder in this demo.`;
      showToast(message);
    });
  });

  /* ------------------------------
     Escape key
     ------------------------------ */
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isOpen(quickviewModal)) {
      closeQuickview();
    } else if (isOpen(accountModal)) {
      closeAccount();
    } else if (isOpen(searchOverlay)) {
      closeSearch();
    } else if (isOpen(menu)) {
      closeMenu();
    } else if (isOpen(cartDrawer)) {
      closeCart();
    }
  });

  /* ------------------------------
     Boot
     ------------------------------ */
  $$('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });
  renderCart();

  /* Shared API for shop, product and static inner pages */
  window.SG = {
    lang: LANG,
    isArabic: IS_AR,
    strings: T,
    products: PRODUCTS,
    money,
    asset,
    addToCart,
    openQuickview,
    openCart,
    closeCart,
    pName,
    pKicker,
    pColor,
    pAlt,
    pDescription,
    pSpecs,
    pGallery
  };
})();
