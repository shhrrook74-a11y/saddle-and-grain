/* =========================================================
   SADDLE & GRAIN — shop page
   Renders the collection, filters, sorting and promo strip.
   ========================================================= */
(() => {
  'use strict';

  const root = document.querySelector('[data-shop-root]');
  if (!root || !window.SG) return;

  const { products, strings: T, money, asset, isArabic } = window.SG;
  const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>';
  const plus = '<svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>';

  const params = new URLSearchParams(window.location.search);
  const allowedFilters = ['all', 'wallets', 'bags'];
  let activeFilter = allowedFilters.includes(params.get('filter')) ? params.get('filter') : 'all';
  let activeSort = 'featured';

  const filters = [
    { key: 'all', label: T.filterAll },
    { key: 'wallets', label: T.filterWallets },
    { key: 'bags', label: T.filterBags }
  ];

  const sortOptions = [
    { key: 'featured', label: T.sortFeatured },
    { key: 'price-asc', label: T.sortPriceAsc },
    { key: 'price-desc', label: T.sortPriceDesc }
  ];

  const badgeFor = (id) => {
    if (id === 'field-bifold') return { label: isArabic ? 'الأكثر مبيعًا' : 'Bestseller', className: '' };
    if (id === 'slim-cardholder') return { label: isArabic ? 'جديد' : 'New', className: '' };
    return null;
  };

  const visibleIds = () => {
    let ids = Object.keys(products);
    if (activeFilter !== 'all') {
      ids = ids.filter((id) => products[id].category === activeFilter);
    }
    if (activeSort === 'price-asc') {
      ids = [...ids].sort((a, b) => products[a].price - products[b].price);
    } else if (activeSort === 'price-desc') {
      ids = [...ids].sort((a, b) => products[b].price - products[a].price);
    }
    return ids;
  };

  const cardMarkup = (id) => {
    const product = products[id];
    const name = window.SG.pName(product);
    const color = window.SG.pColor(product);
    const badge = badgeFor(id);
    return `
      <article class="product-card" data-product-card="${id}">
        <button class="product-card__media" type="button" data-quickview="${id}" aria-label="${T.quickView}: ${name}">
          <img src="${asset(product.image)}" alt="${window.SG.pAlt(product)}" width="900" height="900" loading="lazy">
          ${badge ? `<span class="badge">${badge.label}</span>` : ''}
          <span class="product-card__peek">${T.quickView} ${plus}</span>
        </button>
        <div class="product-card__row">
          <div>
            <a class="product-card__name-link" href="product.html?id=${encodeURIComponent(id)}">
              <h3 class="product-card__name">${name}</h3>
            </a>
            <p class="product-card__meta">${color} · ${T.fullGrain}</p>
          </div>
          <p class="product-card__price">${money(product.price)}</p>
        </div>
        <button class="add-btn" type="button" data-add="${id}">
          ${T.addToBag}
          ${plus}
        </button>
      </article>`;
  };

  const filterMarkup = filters.map((filter) => `
    <button class="chip${filter.key === activeFilter ? ' is-active' : ''}" type="button"
      data-filter="${filter.key}" aria-pressed="${filter.key === activeFilter}">
      ${filter.label}
    </button>`).join('');

  const sortMarkup = sortOptions.map((option) => `
    <option value="${option.key}"${option.key === activeSort ? ' selected' : ''}>${option.label}</option>`).join('');

  root.innerHTML = `
    <section class="page-hero page-hero--shop">
      <div class="container page-hero__inner">
        <nav class="breadcrumb breadcrumb--light" aria-label="${T.breadcrumbAria}">
          <a href="index.html">${T.breadcrumbHome}</a>
          <span class="sep">/</span>
          <span>${T.breadcrumbShop}</span>
        </nav>
        <p class="eyebrow">${T.shopEyebrow}</p>
        <h1>${T.shopTitle}</h1>
        <p class="page-hero__copy">${T.shopCopy}</p>
      </div>
    </section>

    <section class="section shop-page">
      <div class="container">
        <div class="shop-toolbar">
          <div class="shop-filters" role="group" aria-label="${T.filterAria}">
            ${filterMarkup}
          </div>
          <div class="shop-tools">
            <p class="shop-count" data-shop-count aria-live="polite"></p>
            <label class="shop-sort">
              <span>${T.sortLabel}</span>
              <select data-shop-sort aria-label="${T.sortLabel}">
                ${sortMarkup}
              </select>
            </label>
          </div>
        </div>

        <div class="products__grid shop-grid" data-shop-grid></div>
        <p class="shop-empty" data-shop-empty hidden>${T.noPieces}</p>

        <div class="shop-note">
          <span>${T.quickviewFine}</span>
          <a class="text-link" href="index.html#process">${T.navProcess} ${arrow}</a>
        </div>
      </div>
    </section>

    <section class="craft-band">
      <div class="container craft-band__inner">
        <div>
          <p class="eyebrow eyebrow--dark">${T.productStoryEyebrow}</p>
          <h2 class="craft-band__title">${T.productStoryTitle}</h2>
        </div>
        <a class="btn btn--dark" href="index.html#process">${T.navProcess} ${arrow}</a>
      </div>
    </section>`;

  const grid = root.querySelector('[data-shop-grid]');
  const count = root.querySelector('[data-shop-count]');
  const empty = root.querySelector('[data-shop-empty]');
  const chips = [...root.querySelectorAll('[data-filter]')];
  const sortSelect = root.querySelector('[data-shop-sort]');

  const updateLanguageLinks = () => {
    const search = window.location.search;
    document.querySelectorAll('.lang-btn').forEach((link) => {
      link.href = link.getAttribute('lang') === 'ar'
        ? `ar/shop.html${search}`
        : `../shop.html${search}`;
    });
  };

  const syncUrl = () => {
    const url = new URL(window.location.href);
    if (activeFilter === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', activeFilter);
    window.history.replaceState({}, '', url);
    updateLanguageLinks();
  };

  const renderGrid = () => {
    const ids = visibleIds();
    grid.innerHTML = ids.map(cardMarkup).join('');
    count.textContent = T.pieces(ids.length);
    empty.hidden = ids.length > 0;
    chips.forEach((chip) => {
      const selected = chip.dataset.filter === activeFilter;
      chip.classList.toggle('is-active', selected);
      chip.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    syncUrl();
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      renderGrid();
    });
  });

  sortSelect.addEventListener('change', () => {
    activeSort = sortSelect.value;
    renderGrid();
  });

  renderGrid();
  document.title = `${T.shopTitle} — Saddle & Grain`;
})();
