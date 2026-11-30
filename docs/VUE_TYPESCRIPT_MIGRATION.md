# DOP Mart — Vue 3 + TypeScript migration

## Baseline

- Source branch: `ui/step4-catelog-polish`
- Migration branch: `refactor/vue-typescript`
- The original HTML pages remain in the repository as the visual/behavioral baseline during migration.
- Existing Step 1–4 UI work must be preserved; do not redesign components as part of this conversion.

## Target architecture

- Vue 3 Single File Components (`.vue`) with TypeScript.
- Vite for development/build.
- Vue Router for page-level routes.
- Pinia for shared commerce state.
- Shared layout, product, feedback, and overlay components under `src/components`.
- Page composition under `src/pages`.
- Domain types and data under `src/types` and `src/data`.
- Composables under `src/composables`; API/storage adapters under `src/services`.

## Migration sequence

1. Establish the Vue/TypeScript application shell and routing.
2. Extract design tokens, global styles, and shared layout (announcement strip, header, navigation, footer).
3. Extract reusable UI (product card, combo card, category tile, buttons, modal, drawer, toast).
4. Move product/catalog/cart/wishlist/account/order data and behavior into typed stores and composables.
5. Convert each existing view into page/feature components while preserving current appearance and behavior.
6. Remove legacy inline handlers and DOM mutation only after their Vue equivalents are in place.
7. Build and smoke-check the migrated routes. Full UI/responsive/functional/regression QA begins only after migration is complete.

## Non-goals during conversion

- No visual redesign or new feature work.
- No regression-test sign-off before all current views have been migrated.
- No deletion of the original HTML baseline until parity has been verified.
