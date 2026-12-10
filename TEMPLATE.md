# Saddle & Grain — Template Guide

A reusable static storefront template for a leather workshop or premium
goods brand. Bilingual English / Arabic (RTL), four inner pages, a dynamic
shop, a product detail page, a working cart and three colour presets.
No build step, framework or server-side code is required.

- Version: **1.0.0**
- Live demo: https://shhrrook74-a11y.github.io/saddle-and-grain/
- Repository: https://github.com/shhrrook74-a11y/saddle-and-grain
- Download kit: https://github.com/shhrrook74-a11y/saddle-and-grain/releases/download/v1.0.0/saddle-and-grain-template-v1.0.0.zip
- License: MIT for the template code; images and fonts keep their own licenses.

Screenshots for the kit live in `preview/` (desktop home, desktop shop,
Arabic home and mobile home). This is a static HTML/CSS/JS template, not a
WordPress theme; the design can be ported to WordPress/WooCommerce as a
separate project.

## Quick start

1. Download the release ZIP (or clone the repository).
2. Open the folder in your editor.
3. Edit `js/template.config.js` for the brand, contact details, social links,
   currency and default theme.
4. Replace the demo copy and photography.
5. Upload the folder to any static host (GitHub Pages, Netlify, Vercel,
   Cloudflare Pages, cPanel, S3, …).

For a local preview:

```bash
cd saddle-and-grain
python -m http.server 8080
# http://localhost:8080
```

> The Arabic pages load shared assets from the parent folder, so use a
> local server for previewing them rather than opening the HTML files
> directly from disk.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | English home |
| `shop.html` | Collection with filters, sorting and quick view |
| `product.html?id=...` | Product detail, gallery, quantity and related pieces |
| `about.html` | Story, stats, values and timeline |
| `contact.html` | Contact details and demo form |
| `ar/index.html` | Arabic home (RTL) |
| `ar/shop.html` | Arabic collection |
| `ar/product.html?id=...` | Arabic product detail |
| `ar/about.html` | Arabic about page |
| `ar/contact.html` | Arabic contact page |
| `404.html` | GitHub Pages not-found page |

## Configuration

`js/template.config.js` is loaded before the site scripts on every page.

```js
window.SG_TEMPLATE = {
  brand: {
    name: 'Saddle & Grain',
    script: 'Saddle & Grain',           // the script logo text
    subtitle: { en: 'Leather Goods', ar: 'جلود مصنوعة يدويًا' }
  },
  theme: {
    preset: 'espresso',                  // espresso | cognac | oak
    allowUrlOverride: true               // enables ?theme=...
  },
  commerce: {
    currency: 'USD',
    locale: 'en-US',
    freeShipping: 150,
    demoCheckout: true
  },
  contact: { email, phone, phoneHref, address: { en, ar } },
  social: [{ key, label, url }],
  features: { quickView, search, account, newsletter, bilingual, rtl, shopFilters }
};
```

The config updates the header/footer brand, contact blocks, social links,
copyright line, cart currency and free-shipping threshold where those
elements are wired. Body copy and page titles are ordinary HTML and should
be edited per page for a full rebrand.

### Themes

Three palettes ship with the kit:

| Preset | Mood |
| --- | --- |
| `espresso` | Dark chocolate, brass and cream (default) |
| `cognac` | Warmer red-brown leather and copper |
| `oak` | Olive-brown and muted gold |

Change `theme.preset`, or preview one without editing the config:

```
https://your-site.com/?theme=cognac
https://your-site.com/?theme=oak
https://your-site.com/?theme=espresso
```

The preview choice is kept in `sessionStorage` while you browse, so it
survives page changes in that tab. Add the query to any page to reset it.

The tokens live at the top of `css/styles.css` (`--ink`, `--brass`,
`--sand`, `--cream`, …). Add another preset by copying a
`html[data-theme="…"]` block.

### Typography

- **Allura** — script wordmark
- **Teko** — condensed display type (English)
- **Montserrat** — body type (English)
- **Amiri** — display type (Arabic)
- **Cairo** — body type (Arabic)

All fonts are self-hosted in `assets/fonts/` with their OFL licenses.

## Content

### Copy

English and Arabic interface strings are in `js/i18n.js`. Page-specific
prose is in the HTML files. The demo intentionally uses a fictional brand,
address and contact details; replace them all before launch.

### Products, prices and galleries

The catalogue lives in `js/main.js` (`PRODUCTS` and `PRODUCT_META`). Each
entry has English and Arabic names, descriptions, colours, specs, images,
keywords and a gallery. The shop and product pages render from this data,
so adding a product updates both languages automatically.

The three home-page cards and the spotlight sections are static HTML.
Keep their names/prices in sync with the catalogue if you change them.
Product image paths are relative (`assets/img/...`).

### Cart and checkout

Cart items are stored in `localStorage` under `saddle-grain-cart-v1`. The
checkout button is a demo action. Connect it to Snipcart, Shopify Buy
Button, WooCommerce, Stripe Payment Links or your own backend for real
orders. Shipping copy and threshold references are in `js/i18n.js` and
`js/main.js`.

### Languages

The English site lives at the root and Arabic under `/ar/`. Every page
includes a language switch generated by `js/i18n.js` / `js/layout.js`
(and static links on the English home). Product IDs and shop filters are
preserved when switching.

To add a third language:

1. Duplicate the `ar/` folder and translate the page HTML.
2. Add the locale to `js/i18n.js` and Arabic-equivalent fields in
   `js/main.js`.
3. Update the language link mapping in `js/layout.js` and the static home
   links.
4. Add an RTL/typography stylesheet if the language needs it.

`css/rtl.css` contains the RTL layout layer and Arabic typography
overrides.

## Shared markup

The inner pages (`shop`, `product`, `about`, `contact`) keep their unique
content in the HTML and get their header, mobile menu, cart, search,
account modal, quick view and footer from `js/layout.js`. The two home
pages are fully static for the main content. Template config is applied by
`js/template.js` after the shared layout is injected.

## Deployment

The included demo is set up for GitHub Pages. Any static host works.

- **GitHub Pages:** push to `main`, enable Pages on the branch root.
- **Netlify / Vercel / Cloudflare Pages:** connect the repository, no build
  command, publish directory `/`.
- **cPanel / classic hosting:** upload the folder contents to `public_html`.
- **Custom domain:** add the domain in your host's Pages settings (or a
  `CNAME` file), then point DNS at the host.

`404.html` is the custom error page. `.nojekyll` prevents Jekyll processing
on GitHub Pages.

## Credits

- Photography: Unsplash — see `assets/img/CREDITS.txt`.
- Fonts: Google Fonts / SIL Open Font License — see `assets/fonts/`.
- The template is an original interpretation of a classic leather
  workshop storefront; the reference theme's proprietary code, text and
  imagery were not used.

For a custom license, product support or a WordPress/WooCommerce
conversion, contact the template owner.
