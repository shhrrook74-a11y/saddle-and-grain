/* =========================================================
   SADDLE & GRAIN — interactions
   Cart, quick view, search, menu, newsletter
   ========================================================= */
(() => {
  'use strict';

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
  const FREE_SHIP = 150;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const money = (value) => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);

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
    $$('[data-cart-count-inline]').forEach((node) => { node.textContent = `(${count})`; });
    $$('[data-cart-open]').forEach((button) => {
      button.setAttribute('aria-label', count === 0 ? 'Open your bag, empty' : `Open your bag, ${count} ${count === 1 ? 'item' : 'items'}`);
    });

    cartItems.hidden = !hasItems;
    cartEmpty.hidden = hasItems;
    cartFoot.hidden = !hasItems;
    cartShip.hidden = !hasItems;

    cartItems.innerHTML = cart.map((item) => {
      const product = PRODUCTS[item.id];
      if (!product) return '';
      return `
        <article class="cart-item" data-cart-id="${item.id}">
          <img class="cart-item__img" src="${product.image}" alt="" width="78" height="100" loading="lazy">
          <div class="cart-item__info">
            <div class="cart-item__top">
              <h3 class="cart-item__name">${escapeHtml(product.name)}</h3>
              <button class="cart-item__remove" type="button" data-cart-action="remove" aria-label="Remove ${escapeHtml(product.name)}">
                <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
              </button>
            </div>
            <p class="cart-item__meta">${escapeHtml(product.color)} · Full-grain</p>
            <div class="cart-item__bottom">
              <div class="qty">
                <button type="button" data-cart-action="minus" aria-label="Decrease quantity of ${escapeHtml(product.name)}">
                  <svg class="icon" aria-hidden="true"><use href="#i-minus"></use></svg>
                </button>
                <span aria-live="polite">${item.qty}</span>
                <button type="button" data-cart-action="plus" aria-label="Increase quantity of ${escapeHtml(product.name)}">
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
      shipMessage.textContent = `Free shipping on orders over ${money(FREE_SHIP)}.`;
    } else if (remaining > 0) {
      shipMessage.textContent = `You are ${money(remaining)} away from free shipping.`;
    } else {
      shipMessage.textContent = 'Free shipping unlocked. Nicely done.';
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
      showToast('Demo checkout — no payment has been taken.');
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
    qvImage.src = product.image;
    qvImage.alt = product.alt;
    qvKicker.textContent = product.kicker;
    qvTitle.textContent = product.name;
    qvPrice.textContent = money(product.price);
    qvCopy.textContent = product.description;
    qvSpecs.innerHTML = product.specs
      .map(([label, value]) => `<li><span>${escapeHtml(label)}</span><span>${escapeHtml(value)}</span></li>`)
      .join('');
    qvAdd.dataset.qvAdd = id;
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

  const updateActiveNav = () => {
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
        <img src="${product.image}" alt="" width="58" height="72" loading="lazy">
        <span class="search-result__info">
          <span class="search-result__text">
            <span class="search-result__name">${escapeHtml(product.name)}</span>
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
        <p class="search__hint">Browse all pieces · try “wallet”, “satchel” or “crossbody”</p>
        ${Object.keys(PRODUCTS).map(searchResultMarkup).join('')}`;
      return;
    }
    const matches = Object.keys(PRODUCTS).filter((id) => {
      const product = PRODUCTS[id];
      const haystack = `${product.name} ${product.color} ${product.kicker} ${product.keywords}`.toLowerCase();
      return haystack.includes(term);
    });
    if (!matches.length) {
      searchResults.innerHTML = `<p class="search__empty">No pieces found for “${escapeHtml(query.trim())}”. Try “wallet” or “bag”.</p>`;
      return;
    }
    searchResults.innerHTML = `
      <p class="search__hint">${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'} found</p>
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
    showToast('Signed in. Welcome back to the workshop. (Demo only)');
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
        newsletterMessage.textContent = 'Please enter a valid email address.';
        newsletterMessage.classList.add('is-error');
        emailInput.focus();
        return;
      }

      newsletterMessage.textContent = 'You are on the list. Welcome to the workshop.';
      newsletterForm.reset();
      submitButton.disabled = true;
      submitButton.innerHTML = 'Subscribed';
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
      event.preventDefault();
      showToast(`${link.dataset.soon} is a placeholder in this demo.`);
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
})();
