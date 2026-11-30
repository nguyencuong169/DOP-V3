<script setup lang="ts">
import { useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import ProductCard from '../components/product/ProductCard.vue'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useFeedbackStore } from '../stores/feedback'
import type { Product } from '../types/product'
const router=useRouter(),products=useProductStore(),cart=useCartStore(),wishlist=useWishlistStore(),feedback=useFeedbackStore()
const deals=products.items.filter(p=>p.oldPrice!==null||p.category==='combo'||p.category==='sale')
function navigate(view:'home'|'catalog'|'deals'|'cart'){router.push({name:view})}
function add(p:Product){cart.add(p.id);feedback.show('Đã thêm '+p.name+' vào giỏ hàng')}
function open(p:Product){router.push({name:'product-detail',params:{slug:p.id}})}
function favorite(p:Product){wishlist.toggle(p.id);feedback.show(wishlist.has(p.id)?'Đã thêm vào yêu thích':'Đã bỏ khỏi yêu thích')}
</script>
<template><StorefrontLayout><main class="container deals-page"><p class="section-kicker">ƯU ĐÃI DOP MART</p><h1 class="section-heading">Combo & khuyến mãi</h1><p class="deals-intro">Chọn những sản phẩm yêu thích với mức giá tiết kiệm hơn.</p><div class="product-grid"><ProductCard v-for="p in deals" :key="p.id" :product="p" :favorite="wishlist.has(p.id)" @open="open" @add="add" @favorite="favorite"/></div></main></StorefrontLayout></template>
<style scoped>.deals-page{min-height:60vh;padding-top:42px}.deals-intro{margin:8px 0 24px;color:var(--text-muted)}@media(max-width:640px){.deals-page{padding-top:28px}}</style>
