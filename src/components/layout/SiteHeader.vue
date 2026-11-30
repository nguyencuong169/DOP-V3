<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
defineEmits<{ navigate: [view: 'home' | 'catalog' | 'deals' | 'cart'] }>()
const cart = useCartStore()
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <button class="brand" type="button" @click="$emit('navigate', 'home')" aria-label="DOP Mart - Trang chủ">
        <span class="brand-dop">DOP</span><span class="brand-mart">Mart</span>
      </button>
      <nav aria-label="Điều hướng chính">
        <button type="button" @click="$emit('navigate', 'catalog')">Sản phẩm</button>
        <button type="button" @click="$emit('navigate', 'deals')">Combo & ưu đãi</button>
      </nav>
      <button class="cart-link" type="button" @click="$emit('navigate', 'cart')" aria-label="Mở giỏ hàng">
        Giỏ hàng <span v-if="cart.itemCount" class="cart-count">{{ cart.itemCount }}</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 20; background: #fff; border-bottom: 1px solid var(--color-border); }
.header-inner { width: min(1280px, calc(100% - 40px)); min-height: 76px; margin: auto; display: flex; align-items: center; gap: 32px; }
.brand { border: 0; background: none; font-size: 25px; font-weight: 900; letter-spacing: -1.2px; white-space: nowrap; }
.brand-dop { color: var(--color-primary); }.brand-mart { color: var(--color-ink); }
nav { display: flex; gap: 24px; flex: 1; } nav button,.cart-link { border: 0; background: none; color: var(--color-ink); font-weight: 650; }
.cart-count { display: inline-grid; place-items: center; min-width: 20px; height: 20px; margin-left: 4px; padding: 0 5px; border-radius: 999px; color: #fff; background: var(--color-primary); font-size: 11px; }
@media (max-width: 640px) { .header-inner { width: calc(100% - 28px); min-height: 64px; gap: 14px; } nav { gap: 10px; } nav button,.cart-link { font-size: 12px; } .brand { font-size: 22px; } }
</style>
