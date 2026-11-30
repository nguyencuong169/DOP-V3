# DOP Mart — Vue 3 + TypeScript migration

## Baseline and safety

- Visual/behavioral baseline: branch `ui/step4-catelog-polish` (Step 1–4).
- Working branch: `refactor/vue-typescript`.
- Original `homepage/index.html` and `product-detail/index.html` are intentionally retained unchanged as references.
- This migration is a technology conversion, not a visual redesign. Existing spacing, colors, card proportions, product artwork and responsive behavior remain the acceptance baseline.
- The legacy cart and wishlist storage keys (`dop_v2_cart`, `dop_v2_wish`) are preserved and adapted by the new stores.

## Target architecture

- Vue 3 Single File Components with TypeScript.
- Vite, Vue Router and Pinia.
- Shared UI: `src/components/layout`, `src/components/product`, `src/components/category`, `src/components/overlays`, `src/components/feedback`.
- Domain: `src/types`, `src/data`, `src/stores`, `src/composables`.
- Pages: `src/pages`.

## Implemented in this migration pass

- Vite + Vue + TypeScript app entry, strict type-check/build scripts and a GitHub Actions build workflow.
- Extracted the existing global CSS baseline into `src/styles/legacy-baseline.css`; shared design variables remain available.
- Extracted the current product catalog into typed `Product` data and a Pinia product store.
- Ported the existing generated product SVG artwork to a TypeScript composable.
- Added reusable `ProductCard`, `ProductGrid`, `CategoryTile`, `SiteHeader`, `SiteFooter`, `AppModal`, and `AppToast` components.
- Added Pinia cart and wishlist stores with adapters for the legacy localStorage keys.
- Added Vue routes/pages for home, catalog, deals, cart, and product detail.

## Remaining migration work

1. Rebuild the original desktop/mobile header, announcement strip, drawer, footer and bottom navigation with exact markup and interactions.
2. Port all homepage sections and original hero/basket/promo artwork; current homepage composition is an interim Vue implementation, not final visual parity.
3. Convert the remaining existing views: checkout, account dashboard/subtabs, orders, login/auth, wishlist, product quick-view and collection/account modals.
4. Move remaining data and behavior out of DOM mutation and inline event handlers into typed Pinia stores, composables and component emits.
5. Preserve all existing checkout, coupon, address, payment, order, profile and authentication flows.
6. Build and resolve every type/runtime error. Full visual, responsive, functional and regression QA begins only after page migration and parity work is complete.

## Non-goals before migration completion

- No UI redesign or new features.
- No deleting legacy HTML/CSS references before parity is established.
- No claim of regression-test sign-off before the full Vue conversion is complete.
