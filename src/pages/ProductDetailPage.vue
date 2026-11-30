<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import ProductCard from '../components/product/ProductCard.vue'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useFeedbackStore } from '../stores/feedback'
import { makeProductArtwork } from '../composables/useProductArtwork'
import { useCurrency } from '../composables/useCurrency'
import type { Product } from '../types/product'
const route=useRoute(),router=useRouter(),products=useProductStore(),cart=useCartStore(),wishlist=useWishlistStore()
const {formatMoney}=useCurrency(),feedback=useFeedbackStore()
const product=computed(()=>products.findById(String(route.params.slug||'p1'))||products.items[0])
const artwork=computed(()=>makeProductArtwork(product.value.artType))
const related=computed(()=>products.items.filter(item=>item.id!==product.value.id).slice(0,4))
function navigate(view:'home'|'catalog'|'deals'|'cart'){router.push({name:view})}
function add(item:Product){cart.add(item.id);feedback.show('Đã thêm '+item.name+' vào giỏ hàng')}
function open(item:Product){router.push({name:'product-detail',params:{slug:item.id}})}
function favorite(item:Product){wishlist.toggle(item.id);feedback.show(wishlist.has(item.id)?'Đã thêm vào yêu thích':'Đã bỏ khỏi yêu thích')}
</script>
<template>
<StorefrontLayout>
<div class="product-detail-page">
<main class="container pdp-container"><button class="back-link" type="button" @click="router.back()">← Quay lại</button>
<section class="pdp-main"><div class="pdp-image-panel"><img :src="artwork" :alt="product.name"></div><div class="pdp-info">
<span class="pdp-badge">{{product.badge||'Sản phẩm DOP Mart'}}</span><p class="pdp-brand">{{product.brand}}</p><h1>{{product.name}}</h1><p class="pdp-description">{{product.desc}}</p>
<div class="pdp-price">{{formatMoney(product.price)}} <del v-if="product.oldPrice">{{formatMoney(product.oldPrice)}}</del></div><p class="pdp-unit">{{product.unit}} · Xuất xứ: {{product.origin}}</p>
<div class="pdp-actions"><button class="btn-pill-primary" @click="add(product)">Thêm vào giỏ hàng</button><button class="btn-pill-outline" @click="favorite(product)">{{wishlist.has(product.id)?'Đã yêu thích':'Yêu thích'}}</button></div>
</div></section>
<section class="pdp-specs"><h2>Thông tin sản phẩm</h2><dl><div><dt>Thương hiệu</dt><dd>{{product.brand}}</dd></div><div><dt>Hạn sử dụng</dt><dd>{{product.shelfLife}}</dd></div><div><dt>Năng lượng</dt><dd>{{product.calories}}</dd></div><div><dt>Đường</dt><dd>{{product.sugar}}</dd></div><div><dt>Natri</dt><dd>{{product.sodium}}</dd></div><div><dt>Protein</dt><dd>{{product.protein}}</dd></div></dl></section>
<section class="section-block"><div class="section-head"><h2 class="section-heading">Có thể bạn cũng thích</h2></div><div class="product-grid"><ProductCard v-for="item in related" :key="item.id" :product="item" :favorite="wishlist.has(item.id)" @open="open" @add="add" @favorite="favorite" /></div></section>
</main></div>
</StorefrontLayout>
</template>
<style scoped>
.pdp-container{padding-top:28px}.back-link{border:0;background:none;color:var(--text-muted);padding:8px 0 20px}
.pdp-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:42px;align-items:center;padding:28px;background:#fff;border:1px solid var(--border-hairline);border-radius:22px}
.pdp-image-panel{min-height:320px;display:grid;place-items:center;background:#faf8f4;border-radius:18px}.pdp-image-panel img{width:min(80%,360px);height:280px;object-fit:contain}
.pdp-badge{display:inline-flex;padding:6px 10px;border-radius:99px;background:#fff0eb;color:var(--primary);font-size:12px;font-weight:800}
.pdp-brand,.pdp-unit{color:var(--text-muted);font-size:13px}.pdp-info h1{margin:8px 0 12px;font-size:clamp(26px,3vw,38px)}.pdp-description{color:var(--text-muted);line-height:1.7}
.pdp-price{margin:22px 0 8px;color:var(--primary);font-size:28px;font-weight:900}.pdp-price del{margin-left:8px;color:var(--text-muted);font-size:15px;font-weight:500}
.pdp-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.pdp-specs{margin:28px 0;padding:24px;border:1px solid var(--border-hairline);border-radius:20px;background:#fff}
.pdp-specs h2{margin-top:0}.pdp-specs dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}.pdp-specs dl div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--border-hairline)}
.pdp-specs dt{color:var(--text-muted)}.pdp-specs dd{margin:0;font-weight:650;text-align:right}
@media(max-width:760px){.pdp-main{grid-template-columns:1fr;gap:24px;padding:16px}.pdp-image-panel{min-height:240px}.pdp-image-panel img{height:220px}.pdp-specs{padding:16px}.pdp-specs dl{grid-template-columns:1fr}}
</style>