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
- Added Vue routes/pages for home, catalog, deals, cart, checkout, product detail, account, orders, wishlist and login.
- Extracted typed account/address/order models and Pinia stores; preserved legacy storage keys for profile, addresses, payment, orders, cart and wishlist.
- Ported order history filtering/re-order, profile/address management, demo login/register and checkout/order creation into Vue pages.
- Added a shared storefront layout with desktop header/footer, mobile bottom navigation and a global toast host.

## Remaining migration work

1. Rebuild the original desktop/mobile header, announcement strip, drawer and footer to match the Step 1–4 baseline; the current shared shell is a functional first pass, not yet pixel-parity.
2. Port all remaining homepage sections and original hero/basket/promo artwork; the current homepage composition is interim and does not yet reproduce the full source page.
3. Bring account, orders, checkout and login page markup/edge cases to full parity with the original dynamic views; the new pages are first functional Vue conversions.
4. Convert product quick-view, collection, cart and account edit/member modals into the shared modal component.
5. Complete the remaining domain logic (coupon rules, checkout totals, order statuses, auth demo behavior and account subtabs) and remove any temporary simplifications.
6. Build and resolve every type/runtime error. Full visual, responsive, functional and regression QA begins only after page migration and parity work is complete.

## Non-goals before migration completion

- No UI redesign or new features.
- No deleting legacy HTML/CSS references before parity is established.
- No claim of regression-test sign-off before the full Vue conversion is complete.
