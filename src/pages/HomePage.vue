<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SiteHeader from '../components/layout/SiteHeader.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'
import ProductGrid from '../components/product/ProductGrid.vue'
import CategoryTile from '../components/category/CategoryTile.vue'
import { categories } from '../data/products'
import { useProductStore } from '../stores/product'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import type { Product } from '../types/product'
const router = useRouter()
const productStore = useProductStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined
function notify(message: string) { toast.value = message; if (toastTimer) clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.value = '', 2200) }
function add(product: Product) { cart.add(product.id); notify('Đã thêm ' + product.name + ' vào giỏ hàng') }
function open(product: Product) { router.push({ name: 'product-detail', params: { slug: product.id } }) }
function favorite(product: Product) { wishlist.toggle(product.id); notify(wishlist.has(product.id) ? 'Đã thêm vào yêu thích' : 'Đã bỏ khỏi yêu thích') }
function navigate(view: 'home' | 'catalog' | 'deals' | 'cart') { router.push({ name: view }) }
const categoryIcons: Record<string, string> = { drinks: '🥤', snacks: '🍿', noodles: '🍜', candy: '🍪', dry: '🥜', combo: '🛍️', sale: '🏷️' }
function openCategory(id: string) { productStore.setCategory(id); router.push({ name: 'catalog' }) }
</script>
<template>
<div class="home-page">
  <div class="top-strip"><div class="top-strip-inner">Freeship cho đơn từ 199.000đ <span>|</span> 🎁 Ưu đãi mới mỗi tuần <span>|</span> ⚡ Mở cửa 8:30 – 17:30 • Giao nhanh 2 giờ tại Hà Nội</div></div>
  <SiteHeader @navigate="navigate" />
  <main>
    <section class="hero-section"><div class="container hero-grid">
      <div class="hero-copy-slot"><p class="hero-eyebrow">CỬA HÀNG TIỆN LỢI ONLINE</p><h1 class="hero-title">Mua sắm tiện lợi,<br><span class="hero-title-accent">vui mỗi ngày</span></h1><p class="hero-sub">Đồ uống, snack và những món ngon quen thuộc — giao nhanh đến tận tay bạn.</p>
        <div class="hero-actions"><button class="btn-pill-primary" @click="navigate('catalog')">Khám phá sản phẩm</button><button class="btn-pill-outline" @click="navigate('deals')">Xem ưu đãi</button></div>
      </div><div class="hero-visual-col"><div class="hero-cutout-wrap"><div class="hero-cutout-placeholder">DOP Mart</div></div></div>
    </div></section>
    <section class="section-block category-section"><div class="container"><div class="section-head"><div><p class="section-kicker">MUA SẮM THEO NHU CẦU</p><h2 class="section-heading">Danh mục sản phẩm</h2></div></div><div class="category-tiles"><CategoryTile v-for="category in categories" :key="category.id" :label="category.name" :icon="categoryIcons[category.id]" @select="openCategory(category.id)" /></div></div></section>
    <section class="section-block"><div class="container"><div class="section-head"><div><p class="section-kicker">DOP MART GỢI Ý</p><h2 class="section-heading">Sản phẩm mới</h2></div><button class="inline-link" @click="navigate('catalog')">Xem tất cả →</button></div>
      <ProductGrid :products="productStore.newProducts" :favorite-ids="wishlist.ids" @open="open" @add="add" @favorite="favorite" />
    </div></section>
    <section class="section-block"><div class="container"><div class="section-head"><div><p class="section-kicker">ĐƯỢC YÊU THÍCH</p><h2 class="section-heading">Sản phẩm nổi bật</h2></div></div>
      <ProductGrid :products="productStore.featuredProducts" :favorite-ids="wishlist.ids" @open="open" @add="add" @favorite="favorite" />
    </div></section>
  </main>
  <SiteFooter /><div v-if="toast" class="toast-msg" role="status">{{ toast }}</div>
</div>
</template>
<style scoped>
.hero-section{padding:54px 0 62px;background:linear-gradient(110deg,#fff8f2 0%,#fff1e7 56%,#ffe6d8 100%)}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:36px}
.hero-eyebrow,.section-kicker{color:var(--primary);font-size:11px;font-weight:800;letter-spacing:.12em}
.hero-title{margin:10px 0 16px;font-size:clamp(36px,5vw,62px);line-height:1.05;font-weight:900;letter-spacing:-.045em}
.hero-title-accent{color:var(--primary)}.hero-sub{max-width:520px;color:var(--text-muted);line-height:1.7}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}.hero-visual-col{display:grid;place-items:center;min-height:260px}
.hero-cutout-wrap{width:min(360px,100%);aspect-ratio:1.15;display:grid;place-items:center;border-radius:42% 58% 60% 40%;background:radial-gradient(circle,#ffd5c2,#fff0e5 65%,transparent 66%)}
.hero-cutout-placeholder{color:#e84b3c;font-size:40px;font-weight:950;transform:rotate(-8deg)}
.category-tiles{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:12px}.section-kicker{margin:0 0 6px}.section-block{padding:42px 0}.section-head{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:22px}
@media(max-width:900px){.category-tiles{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:560px){.category-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){.hero-section{padding:36px 0}.hero-grid{grid-template-columns:1fr}.hero-visual-col{min-height:150px}.hero-cutout-wrap{width:210px}.hero-cutout-placeholder{font-size:28px}.section-block{padding:28px 0}}
</style>