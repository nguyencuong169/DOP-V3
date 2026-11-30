<script setup lang="ts">
import type { Product } from '../../types/product'

defineProps<{
  product: Product
  imageSrc?: string
  favorite?: boolean
}>()

defineEmits<{
  open: [product: Product]
  add: [product: Product]
  favorite: [product: Product]
}>()

function formatMoney(value: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value)
}
</script>

<template>
  <article class="product-card" @click="$emit('open', product)">
    <div class="product-top">
      <span :class="product.badge?.startsWith('-') ? 'pill-sale' : 'pill-new'">{{ product.badge || 'Mới' }}</span>
      <button class="wish-btn" :class="{ active: favorite }" type="button" title="Yêu thích" aria-label="Yêu thích" @click.stop="$emit('favorite', product)">
        <svg viewBox="0 0 24 24" width="17" height="17" :fill="favorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </div>
    <div class="product-media">
      <img v-if="imageSrc" class="product-img" :src="imageSrc" :alt="product.name" loading="lazy" />
      <div v-else class="product-art-placeholder" aria-hidden="true">{{ product.name }}</div>
    </div>
    <div class="product-title">{{ product.name }}</div>
    <div class="product-bottom">
      <div class="price-col">
        <span class="price-now">{{ formatMoney(product.price) }}</span>
        <span v-if="product.oldPrice" class="price-was">{{ formatMoney(product.oldPrice) }}</span>
      </div>
      <button class="cart-add-btn" type="button" title="Thêm vào giỏ" aria-label="Thêm vào giỏ" @click.stop="$emit('add', product)">
        <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1.1" /><circle cx="20" cy="21" r="1.1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
      </button>
    </div>
  </article>
</template>

<style scoped>
.product-art-placeholder { width: 100%; height: 100%; display: grid; place-items: center; padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px; font-weight: 700; }
</style>
