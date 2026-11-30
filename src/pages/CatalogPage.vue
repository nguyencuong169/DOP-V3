<script setup lang="ts">
import { useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import ProductCard from '../components/product/ProductCard.vue'
import { categories } from '../data/products'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useFeedbackStore } from '../stores/feedback'
import type { Product } from '../types/product'
const router=useRouter(),store=useProductStore(),cart=useCartStore(),wishlist=useWishlistStore(),feedback=useFeedbackStore()
function navigate(view:'home'|'catalog'|'deals'|'cart'){router.push({name:view})}
function add(p:Product){cart.add(p.id);feedback.show('Đã thêm '+p.name+' vào giỏ hàng')}
function open(p:Product){router.push({name:'product-detail',params:{slug:p.id}})}
function favorite(p:Product){wishlist.toggle(p.id);feedback.show(wishlist.has(p.id)?'Đã thêm vào yêu thích':'Đã bỏ khỏi yêu thích')}
</script>
<template><StorefrontLayout><main class="container catalog-page"><div class="catalog-heading"><p class="section-kicker">DANH MỤC SẢN PHẨM</p><h1 class="section-heading">Khám phá sản phẩm</h1></div><div class="catalog-tools"><input v-model="store.searchQuery" type="search" placeholder="Tìm tên sản phẩm, thương hiệu..."><select v-model="store.activeCategory"><option :value="null">Tất cả danh mục</option><option v-for="category in categories" :key="category.id" :value="category.id">{{category.name}}</option></select></div><div class="product-grid"><ProductCard v-for="p in store.filteredProducts" :key="p.id" :product="p" :favorite="wishlist.has(p.id)" @open="open" @add="add" @favorite="favorite"/></div><p v-if="!store.filteredProducts.length" class="empty-state">Không tìm thấy sản phẩm phù hợp.</p></main></StorefrontLayout></template>
<style scoped>.catalog-page{padding-top:42px;min-height:60vh}.catalog-heading{margin-bottom:24px}.catalog-tools{display:flex;gap:12px;margin-bottom:24px}.catalog-tools input,.catalog-tools select{min-width:0;padding:12px 14px;border:1px solid var(--border-hairline);border-radius:12px;background:#fff}.catalog-tools input{flex:1}.empty-state{padding:36px 0;color:var(--text-muted)}@media(max-width:640px){.catalog-page{padding-top:28px}.catalog-tools{flex-direction:column}}</style>
