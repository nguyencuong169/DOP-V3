<script setup lang="ts">
import { useRoute } from 'vue-router'
defineEmits<{ navigate: [view: 'home' | 'catalog' | 'wishlist' | 'orders' | 'account'] }>()
const route=useRoute()
</script>
<template><nav class="mobile-bottom-nav" aria-label="Điều hướng di động">
<button :class="{active:route.name==='home'}" @click="$emit('navigate','home')"><span>⌂</span><small>Trang chủ</small></button>
<button :class="{active:route.name==='catalog'}" @click="$emit('navigate','catalog')"><span>▦</span><small>Sản phẩm</small></button>
<button :class="{active:route.name==='wishlist'}" @click="$emit('navigate','wishlist')"><span>♡</span><small>Yêu thích</small></button>
<button :class="{active:route.name==='orders'}" @click="$emit('navigate','orders')"><span>▤</span><small>Đơn hàng</small></button>
<button :class="{active:route.name==='account'}" @click="$emit('navigate','account')"><span>♙</span><small>Tài khoản</small></button>
</nav></template>
<style scoped>.mobile-bottom-nav{display:none}@media(max-width:760px){.mobile-bottom-nav{position:fixed;z-index:35;right:0;bottom:0;left:0;display:grid;grid-template-columns:repeat(5,1fr);padding:8px 6px max(8px,env(safe-area-inset-bottom));border-top:1px solid var(--border-hairline);background:rgb(255 255 255 / 96%);backdrop-filter:blur(12px)}.mobile-bottom-nav button{display:grid;justify-items:center;gap:3px;border:0;background:none;color:var(--text-muted)}.mobile-bottom-nav button span{font-size:20px;line-height:1.1}.mobile-bottom-nav button small{font-size:10px;font-weight:650}.mobile-bottom-nav button.active{color:var(--primary)}}</style>