<script setup lang="ts">
defineEmits<{
  navigate: [view: 'home' | 'catalog' | 'deals' | 'cart']
}>()
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <button class="brand" type="button" @click="$emit('navigate', 'home')" aria-label="DOP Mart - Trang chủ">
        <span class="brand-dop">DOP</span><span class="brand-mart">Mart</span>
      </button>
      <nav aria-label="Điều hướng chính">
        <button type="button" @click="$emit('navigate', 'catalog')">Sản phẩm</button>
        <button type="button" @click="$emit('navigate', 'deals')">Ưu đãi</button>
      </nav>
      <button class="cart-link" type="button" @click="$emit('navigate', 'cart')">Giỏ hàng</button>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 20; background: #fff; border-bottom: 1px solid var(--color-border); }
.header-inner { width: min(1280px, calc(100% - 40px)); min-height: 76px; margin: auto; display: flex; align-items: center; gap: 32px; }
.brand { border: 0; background: none; font-size: 25px; font-weight: 900; letter-spacing: -1.2px; }
.brand-dop { color: var(--color-primary); }.brand-mart { color: var(--color-ink); }
nav { display: flex; gap: 24px; flex: 1; } nav button,.cart-link { border: 0; background: none; color: var(--color-ink); font-weight: 650; }
@media (max-width: 640px) { .header-inner { width: calc(100% - 28px); min-height: 64px; gap: 16px; } nav { gap: 12px; } nav button { font-size: 13px; } }
</style>
