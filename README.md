# Saddle & Grain — leather goods landing page

A complete, original one-page storefront for a handmade leather brand.
The layout and mood are inspired by classic leather-workshop templates:
an editorial hero, featured products, a craft process mosaic, a maker
gallery, product spotlights, reviews, newsletter and a full footer.

Everything is built with plain HTML, CSS and JavaScript. No frameworks,
build tools or dependencies are required.

**Live demo:** https://shhrrook74-a11y.github.io/saddle-and-grain/

## Preview

Open `index.html` in a browser.

For a local server (optional):

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## What is included

- Responsive header with transparent-to-solid scroll state and mobile menu
- Full-bleed hero with reveal animations
- Featured products with quick view
- Working cart drawer (add, remove, quantity, subtotal, localStorage persistence)
- Product quick-view modal and demo checkout
- Live product search
- Process image mosaic, staggered maker gallery, product spotlights
- Reviews, newsletter form with validation, values section and footer
- Login modal, toast messages and keyboard Escape handling
- Reduced-motion support and visible focus states

## Files

```
index.html             page markup
css/styles.css         design system and responsive layout
js/main.js             catalog, cart, search, modals and interactions
assets/img/            local photography
assets/img/CREDITS.txt image credits
assets/fonts/          self-hosted variable fonts + license files
assets/favicon.svg     monogram favicon
```

## Make it yours

- **Brand:** replace “Saddle & Grain” in `index.html` and update the copy.
- **Colors:** edit the custom properties at the top of `css/styles.css`
  (`--ink`, `--brass`, `--sand`, `--cream`, ...).
- **Products:** change prices, names, images and descriptions in the
  `PRODUCTS` object at the top of `js/main.js`. The product cards in
  `index.html` link to those IDs.
- **Photography:** swap the files in `assets/img/` with your own product
  shots, keeping the same filenames (or update the paths).
- **Fonts:** Allura, Montserrat and Teko are self-hosted variable
  WOFF2 files in `assets/fonts/`, so the page also works offline.

## Demo notes

This is a static front-end demo. Checkout, login and newsletter actions
are simulated in the browser; nothing is sent to a server. Cart data is
stored only in `localStorage`. The login modal intentionally states that
no account data is stored.

The photography is licensed from Unsplash and the fonts are open source;
see `assets/img/CREDITS.txt`. The reference template’s proprietary
assets, text and code were not copied.

## Hosting

The project is deployed as a static site with GitHub Pages:

- Live URL: https://shhrrook74-a11y.github.io/saddle-and-grain/
- Repository: https://github.com/shhrrook74-a11y/saddle-and-grain

Every push to the `main` branch republishes the site automatically.
`404.html` is picked up as the custom error page; `.nojekyll` keeps the
build from running Jekyll.
