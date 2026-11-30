<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import type { Product } from '../../types/product'
defineProps<{ products: Product[]; favoriteIds?: string[] }>()
defineEmits<{ open: [product: Product]; add: [product: Product]; favorite: [product: Product] }>()
</script>
<template>
  <div class="product-grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" :favorite="favoriteIds?.includes(product.id)" @open="$emit('open', $event)" @add="$emit('add', $event)" @favorite="$emit('favorite', $event)" />
    <p v-if="!products.length" class="empty-products">Không có sản phẩm phù hợp.</p>
  </div>
</template>
<style scoped>.empty-products{grid-column:1/-1;padding:16px 0;color:var(--text-muted)}</style>
