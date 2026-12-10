/* =========================================================
   SADDLE & GRAIN — product detail page
   Reads ?id=... and renders the piece, gallery and related items.
   ========================================================= */
(() => {
  'use strict';

  const root = document.querySelector('[data-product-root]');
  if (!root || !window.SG) return;

  const { products, strings: T, money, asset } = window.SG;
  const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>';
  const plus = '<svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>';
  const minus = '<svg class="icon" aria-hidden="true"><use href="#i-minus"></use></svg>';

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const id = requestedId && products[requestedId] ? requestedId : 'field-bifold';
  const product = products[id];
  const name = window.SG.pName(product);
  const gallery = window.SG.pGallery(product);
  const specs = window.SG.pSpecs(product);

  document.title = `${name} — Saddle & Grain`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', window.SG.pDescription(product));

  const thumbMarkup = gallery.map((src, index) => `
    <button class="product-thumb${index === 0 ? ' is-active' : ''}" type="button"
      data-gallery-src="${asset(src)}" data-gallery-index="${index}"
      aria-label="${name} ${index + 1}">
      <img src="${asset(src)}" alt="" width="300" height="300" loading="lazy">
    </button>`).join('');

  const specMarkup = specs.map(([label, value]) => (
    `<li><span>${label}</span><span>${value}</span></li>`
  )).join('');

  const relatedIds = Object.keys(products).filter((entry) => entry !== id).slice(0, 3);

  const relatedMarkup = relatedIds.map((entryId) => {
    const entry = products[entryId];
    return `
      <article class="product-card">
        <button class="product-card__media" type="button" data-quickview="${entryId}" aria-label="${T.quickView}: ${window.SG.pName(entry)}">
          <img src="${asset(entry.image)}" alt="${window.SG.pAlt(entry)}" width="900" height="900" loading="lazy">
          <span class="product-card__peek">${T.quickView} ${plus}</span>
        </button>
        <div class="product-card__row">
          <div>
            <a class="product-card__name-link" href="product.html?id=${encodeURIComponent(entryId)}">
              <h3 class="product-card__name">${window.SG.pName(entry)}</h3>
            </a>
            <p class="product-card__meta">${window.SG.pColor(entry)} · ${T.fullGrain}</p>
          </div>
          <p class="product-card__price">${money(entry.price)}</p>
        </div>
        <button class="add-btn" type="button" data-add="${entryId}">
          ${T.addToBag}
          ${plus}
        </button>
      </article>`;
  }).join('');

  root.innerHTML = `
    <section class="product-page">
      <div class="container">
        <nav class="breadcrumb" aria-label="${T.breadcrumbAria}">
          <a href="index.html">${T.breadcrumbHome}</a>
          <span class="sep">/</span>
          <a href="shop.html">${T.breadcrumbShop}</a>
          <span class="sep">/</span>
          <span>${name}</span>
        </nav>

        <div class="product-layout">
          <div class="product-gallery">
            <div class="product-gallery__main">
              <img data-gallery-main src="${asset(product.image)}" alt="${window.SG.pAlt(product)}" width="1200" height="1500" fetchpriority="high">
            </div>
            <div class="product-gallery__thumbs">
              ${thumbMarkup}
            </div>
          </div>

          <div class="product-info">
            <p class="eyebrow">${window.SG.pKicker(product)}</p>
            <h1>${name}</h1>
            <p class="product-info__price">${money(product.price)}</p>
            <p class="product-info__copy">${window.SG.pDescription(product)}</p>
            <p class="product-info__meta">
              <span>${window.SG.pColor(product)} · ${T.fullGrain}</span>
              <span class="stock">${T.productStock}</span>
            </p>

            <div class="product-actions">
              <div class="qty" aria-label="${T.productQty}">
                <button type="button" data-qty-change="-1" aria-label="${T.productQty} −">${minus}</button>
                <span data-product-qty aria-live="polite">1</span>
                <button type="button" data-qty-change="1" aria-label="${T.productQty} +">${plus}</button>
              </div>
              <button class="btn btn--dark" type="button" data-product-add>
                ${T.addToBag}
                ${plus}
              </button>
            </div>
            <p class="product-fine">${T.quickviewFine}</p>

            <div class="product-accordion">
              <details class="product-details" open>
                <summary>${T.productDetails}</summary>
                <ul class="spec-list">${specMarkup}</ul>
              </details>
              <details class="product-details">
                <summary>${T.productCare}</summary>
                <p>${T.productCareCopy}</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="product-story-strip">
      <div class="container product-story-grid">
        <div class="product-story-grid__media">
          <img src="${asset('assets/img/process-cut.jpg')}" alt="${T.productStoryAlt}" width="1200" height="900" loading="lazy">
        </div>
        <div>
          <p class="eyebrow">${T.productStoryEyebrow}</p>
          <h2>${T.productStoryTitle}</h2>
          <p>${T.productStoryCopy}</p>
        </div>
      </div>
    </section>

    <section class="section product-related">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">${T.productRelated}</p>
          <h2>${T.productRelated}</h2>
        </header>
        <div class="products__grid">
          ${relatedMarkup}
        </div>
        <div style="display:flex;justify-content:center;margin-top:42px">
          <a class="text-link" href="shop.html">${T.productViewAll} ${arrow}</a>
        </div>
      </div>
    </section>`;

  const mainImage = root.querySelector('[data-gallery-main]');
  const thumbs = [...root.querySelectorAll('[data-gallery-index]')];

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      mainImage.src = thumb.dataset.gallerySrc;
      thumbs.forEach((item) => item.classList.toggle('is-active', item === thumb));
    });
  });

  const qtyNode = root.querySelector('[data-product-qty]');
  let qty = 1;

  root.querySelectorAll('[data-qty-change]').forEach((button) => {
    button.addEventListener('click', () => {
      qty = Math.min(10, Math.max(1, qty + Number(button.dataset.qtyChange)));
      qtyNode.textContent = String(qty);
    });
  });

  root.querySelector('[data-product-add]').addEventListener('click', () => {
    window.SG.addToCart(id, qty);
  });
})();
