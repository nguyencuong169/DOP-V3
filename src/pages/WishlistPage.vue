<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import ProductGrid from '../components/product/ProductGrid.vue'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useFeedbackStore } from '../stores/feedback'
import type { Product } from '../types/product'
const router=useRouter(),products=useProductStore(),cart=useCartStore(),wishlist=useWishlistStore(),feedback=useFeedbackStore()
const favorites=computed(()=>products.items.filter(product=>wishlist.has(product.id)))
function add(product:Product){cart.add(product.id);feedback.show('Đã thêm '+product.name+' vào giỏ hàng')}
function open(product:Product){router.push({name:'product-detail',params:{slug:product.id}})}
function favorite(product:Product){wishlist.toggle(product.id);feedback.show(wishlist.has(product.id)?'Đã thêm vào yêu thích':'Đã bỏ khỏi yêu thích')}
</script>
<template><StorefrontLayout><main class="container wishlist-page"><p class="section-kicker">BỘ SƯU TẬP CỦA BẠN</p><h1 class="section-heading">Sản phẩm yêu thích</h1><ProductGrid :products="favorites" :favorite-ids="wishlist.ids" @open="open" @add="add" @favorite="favorite"/><div v-if="!favorites.length" class="empty-wishlist"><p>Danh sách yêu thích đang trống.</p><RouterLink to="/catalog">Khám phá sản phẩm →</RouterLink></div></main></StorefrontLayout></template>
<style scoped>.wishlist-page{min-height:60vh;padding:42px 0}.empty-wishlist{padding:38px 0;text-align:center;color:var(--text-muted)}.empty-wishlist a{display:inline-block;margin-top:12px;color:var(--primary);font-weight:750}@media(max-width:640px){.wishlist-page{padding:28px 0}}</style>
