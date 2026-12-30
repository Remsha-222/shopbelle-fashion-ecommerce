# ShopBelle: Premium Fashion E-commerce Frontend

A polished, component-based storefront for a **fictional** premium fashion boutique, built with **React 19, Vite and React Router**.
It pairs an editorial look (warm "mocha mousse" mid-tones, Fraunces display type, generous whitespace) with practical shopping
interactions: filters, search, sorting, wishlist, a persistent cart and a mock checkout.

> **Frontend demo only.** ShopBelle is not a real brand. There is no backend and no payment provider, so no orders are placed,
> no payment details are ever requested and nothing is charged.

**Live demo:** _add your deployment URL here_

![Home page hero](docs/screenshots/home-hero.png)

## Highlights

- **Staged 3D "fitting" animation.** On the home page an outfit assembles itself in sequence: the blouse drops in, each sleeve
  swings on and attaches, the collar and buttons snap on, the skirt rises from below, the waistband fastens and the bag swings
  in and settles. It follows the pointer with gentle 3D parallax and can be replayed.
- **Every product image assembles too.** Product imagery is original layered SVG artwork (`GarmentArt`), split into pieces that
  build up in 3D the first time a card scrolls into view. All images share one 4:5 crop.
- **Practical shopping logic** kept in pure, unit-tested functions (`src/utils/cart.js`, `src/utils/filters.js`).
- **Accessible and responsive:** keyboard focus styles, ARIA labels on controls, a mobile menu drawer, a bottom-sheet filter
  panel on phones, 44px touch targets and `prefers-reduced-motion` support.

## Features

| Area | What it does |
| --- | --- |
| Home | Rotating announcement bar, sticky header, 3D hero campaign, marquee, featured categories, new arrivals, best sellers, editorial banner, newsletter form, footer |
| Shop | Product grid, multi-select category filter with live counts, dual-handle price slider, search (ignores case and accents), six sort options, product count, active filter chips, loading skeletons and an empty state. Filters live in the URL, so results can be shared and survive a refresh |
| Product detail | Four-view gallery (front, styled, detail, back), colour swatches that recolour the artwork, size selector with validation, quantity stepper, add to bag, wishlist, details and care, related products |
| Cart | Line items by colour and size, quantity controls, remove, subtotal, free-shipping progress bar, continue-shopping link. Saved in `localStorage` |
| Checkout | Mock form with field validation and delivery choice. It never asks for card details and shows a demo confirmation |
| Wishlist | Heart toggle on every product, saved in `localStorage`, with its own page |
| About & Contact | Brand story, values and timeline; contact form with validation and FAQs |
| Extras | Toast notifications, animated bag counter, 404 page, page titles per route |

## Tech stack

- React 19 + Vite
- React Router 7
- CSS Modules plus a small global token file (no UI framework)
- Context + `useReducer` for cart, wishlist and toasts
- Vitest for unit tests

## Getting started

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm test          # run the unit tests for cart and filter logic
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Requires Node 20 or newer.

## Project structure

```
src/
  components/
    layout/    Header, MobileMenu, Footer, AnnouncementBar, Logo, Layout
    home/      Hero, OutfitAssembly (3D hero), FeaturedCategories, ProductRail, EditorialBanner, Marquee, Newsletter
    product/   ProductCard, ProductGrid, GarmentArt, ProductGallery, ColorSwatches, SizeSelector, WishlistButton
    shop/      FilterPanel, PriceFilter, SearchInput, SortSelect, ActiveFilters
    ui/        Button, Icons, QuantityStepper, Rating, Reveal, SectionHeading, PageHeader, FormField, EmptyState, Skeleton, Toast
  context/     CartContext, WishlistContext, ToastContext
  data/        products.js (local catalogue), garments.js (artwork layers), site.js (navigation and copy)
  hooks/       useProducts, useLocalStorage, useInView, useDocumentTitle
  pages/       Home, Shop, ProductDetail, Cart, Checkout, Wishlist, About, Contact, NotFound
  styles/      global.css (design tokens, base styles)
  utils/       cart.js, filters.js, validation.js, format.js, color.js
tests/         cart.test.js, filters.test.js
docs/screenshots/
```

## Screenshots

| Shop filters | Product detail |
| --- | --- |
| ![Shop with filters](docs/screenshots/shop-filters.png) | ![Product detail](docs/screenshots/product-detail.png) |

| Cart | Mock checkout |
| --- | --- |
| ![Cart](docs/screenshots/cart.png) | ![Checkout](docs/screenshots/checkout.png) |

| Mobile home | Mobile menu | Mobile product | Mobile cart |
| --- | --- | --- | --- |
| ![](docs/screenshots/mobile-home.png) | ![](docs/screenshots/mobile-menu.png) | ![](docs/screenshots/mobile-product.png) | ![](docs/screenshots/mobile-cart.png) |

## Design notes

- **Palette:** oat greige base (`#E6DBCD`), espresso ink (`#2F2420`), mocha (`#A47864`), clay, sage, butter and plum accents.
  Nothing is pure white or pure black, so the page reads soft but still has contrast.
- **Type:** Fraunces (display, with italic accents) and Manrope (UI), both open source via Google Fonts.
- **Imagery:** all product artwork is original SVG drawn for this project. No stock photos or real brand assets are used.

## Deployment

The app is a static SPA. `vercel.json` and `public/_redirects` (Netlify) rewrite every route to `index.html`
so deep links such as `/product/sienna-wrap-midi-dress` work.

## Roadmap

- Connect a public product API once the local-data version is stable (only `src/hooks/useProducts.js` needs to change).
- Component tests for the product page and cart interactions.

## License

MIT. ShopBelle and all product names are fictional.
