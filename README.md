# Saddle & Grain — leather goods storefront

A complete, original storefront for a handmade leather brand, in English
and Arabic (RTL). The layout and mood are inspired by classic leather
workshop templates: an editorial hero, a full collection, craft process,
a maker gallery, product pages, reviews, newsletter and a full footer.

Everything is built with plain HTML, CSS and JavaScript. No frameworks,
build tools or dependencies are required.

**Live demo:** https://shhrrook74-a11y.github.io/saddle-and-grain/
**Template version:** 1.0.0 · **Template guide:** [`TEMPLATE.md`](TEMPLATE.md)
**Download kit:** https://github.com/shhrrook74-a11y/saddle-and-grain/releases/download/v1.0.0/saddle-and-grain-template-v1.0.0.zip

![Saddle & Grain desktop home](preview/desktop-home.jpg)

## Pages

| English | Arabic | Description |
| --- | --- | --- |
| `index.html` | `ar/index.html` | Home: hero, featured pieces, craft, makers, spotlights, reviews, newsletter |
| `shop.html` | `ar/shop.html` | Collection with wallet/bag filters, sorting and quick view |
| `product.html?id=…` | `ar/product.html?id=…` | Product detail: gallery, quantity, specs, related pieces |
| `about.html` | `ar/about.html` | The workshop story, values, stats and timeline |
| `contact.html` | `ar/contact.html` | Contact details and a demo contact form |
| `404.html` | — | Custom GitHub Pages not-found page |

The language switch maps every page to its counterpart and preserves the
product ID or shop filter in the URL.

## Preview

![Desktop home](preview/desktop-home.jpg)
![Desktop shop](preview/desktop-shop.jpg)
![Arabic home](preview/arabic-home.jpg)
![Mobile home](preview/mobile-home.jpg)

Opening English pages directly from disk works, but the Arabic pages and
the shared layout load assets from parent folders, so use a local server
for the full preview:

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## Template configuration

Edit `js/template.config.js` to change the brand wordmark, subtitle,
contact details, social links, currency, free shipping threshold and
default theme. The config is applied to the shared header/footer, contact
blocks, social links, copyright and page titles.

Three ready colour presets:

- `espresso` (default) — dark chocolate, brass, cream
- `cognac` — warm red-brown leather and copper
- `oak` — olive-brown and muted gold

Preview a preset without editing code with `?theme=cognac` or
`?theme=oak`. See [`TEMPLATE.md`](TEMPLATE.md) for the full setup,
product data, language and deployment guide.

## What is included

- Reusable static **template kit** with central `js/template.config.js`
- Three colour presets with `?theme=` preview support
- Responsive header with transparent-to-solid scroll state and mobile menu
- English / Arabic language switch with full RTL layout, Arabic type
  (Cairo + Amiri), translated product data and interface copy
- Full-bleed hero and editorial home page
- Shop with category filters, price sorting, result count and quick view
- Dynamic product detail page driven by `?id=`
- Working cart drawer (add, remove, quantity, subtotal, localStorage)
- Product quick-view modal, full-details links and demo checkout
- Live bilingual product search
- Process image mosaic, staggered maker gallery, product spotlights
- About page with story, stats, values, timeline and CTA
- Contact page with details, opening hours and validated demo form
- Reviews, newsletter form with validation, values section and footer
- Login modal, toast messages, keyboard Escape handling and focus returns
- Reduced-motion support and visible focus states

## Files

```
index.html / shop.html / product.html / about.html / contact.html / 404.html
ar/index.html / ar/shop.html / ar/product.html / ar/about.html / ar/contact.html
css/styles.css         design system, inner pages and theme presets
css/rtl.css            Arabic RTL layer
js/template.config.js  central brand, theme, contact and commerce config
js/template.js         applies config, theme presets and shared placeholders
js/i18n.js             English + Arabic interface copy
js/main.js             catalogue, cart, search, quick view, menu, account
js/layout.js           shared header, menu, overlays and footer for inner pages
js/shop.js             shop filters, sorting and product grid
js/product.js          product detail page and gallery
js/pages.js            contact form
assets/img/            local photography + CREDITS.txt
assets/fonts/          self-hosted Latin + Arabic fonts + licenses
assets/favicon.svg     monogram favicon
preview/               marketing screenshots for the template kit
TEMPLATE.md            setup and customisation guide
LICENSE                template license (assets keep their own licenses)
```

## Make it yours

- **Brand:** replace “Saddle & Grain” in the page markup, `js/layout.js`
  and the language dictionary.
- **Colors:** edit the custom properties at the top of `css/styles.css`
  (`--ink`, `--brass`, `--sand`, `--cream`, ...).
- **Products:** change names, prices, images, descriptions, gallery images
  and Arabic copy in the `PRODUCTS` / `PRODUCT_META` objects at the top of
  `js/main.js`. Shop and product pages render from that data.
- **Interface copy:** English and Arabic strings live in `js/i18n.js`.
- **Photography:** swap files in `assets/img/`, keeping the same filenames
  or updating the paths in `js/main.js`.
- **Fonts:** Allura, Montserrat, Teko, Cairo and Amiri are self-hosted
  variable WOFF2 files in `assets/fonts/`; the page works offline.

## Demo notes

This is a static front-end demo. Checkout, login, newsletter and contact
forms are simulated in the browser; nothing is sent to a server. Cart data
is stored only in `localStorage`. The login modal intentionally states
that no account data is stored.

The photography is licensed from Unsplash and the fonts are open source;
see `assets/img/CREDITS.txt`. The reference template’s proprietary
assets, text and code were not copied.

## Hosting

The project is deployed as a static site with GitHub Pages:

- Live URL: https://shhrrook74-a11y.github.io/saddle-and-grain/
- Repository: https://github.com/shhrrook74-a11y/saddle-and-grain

Every push to `main` republishes the site automatically. `404.html` is
used as the custom error page and `.nojekyll` prevents a Jekyll build.

### Custom domain

To connect a custom domain, add the domain in the repository’s
**Settings → Pages → Custom domain** (or add a `CNAME` file), then point
DNS at GitHub Pages. No domain is configured yet.
