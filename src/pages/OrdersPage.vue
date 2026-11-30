<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import { useOrdersStore } from '../stores/orders'
import { useCartStore } from '../stores/cart'
import { useProductStore } from '../stores/product'
import { useCurrency } from '../composables/useCurrency'
import type { OrderStatus } from '../types/order'
const router=useRouter(),orders=useOrdersStore(),cart=useCartStore(),products=useProductStore(),{formatMoney}=useCurrency()
const activeStatus=ref<'all'|OrderStatus>('all'),query=ref('')
const tabs=[{id:'all',label:'Tất cả đơn'},{id:'pending',label:'Chờ xác nhận'},{id:'shipping',label:'Đang giao'},{id:'delivered',label:'Đã giao'},{id:'cancelled',label:'Đã hủy'}] as const
const filtered=computed(()=>orders.items.filter(order=>(activeStatus.value==='all'||order.statusKey===activeStatus.value)&&order.id.toLowerCase().includes(query.value.trim().toLowerCase())))
function rebuy(id:string){const order=orders.findById(id);order?.items.forEach(item=>{if(products.findById(item.id))cart.add(item.id,item.qty)});router.push({name:'cart'})}
function navigate(view:'home'|'catalog'|'deals'|'cart'){router.push({name:view})}
</script>
<template><StorefrontLayout><main class="container orders-page"><div class="orders-heading"><div><p class="section-kicker">TÀI KHOẢN CỦA TÔI</p><h1 class="section-heading">Đơn hàng của tôi</h1></div><button class="btn-pill-primary" @click="navigate('catalog')">+ Đặt đơn mới</button></div>
<div class="orders-tabs"><button v-for="tab in tabs" :key="tab.id" :class="{active:activeStatus===tab.id}" @click="activeStatus=tab.id">{{tab.label}}</button></div>
<input v-model="query" class="orders-search" type="search" placeholder="Tìm theo mã đơn hàng...">
<div class="orders-list"><article v-for="order in filtered" :key="order.id" class="order-card"><div class="order-top"><div><strong>{{order.id}}</strong><small>{{order.dateLabel}}</small></div><span class="order-status" :class="order.statusKey">{{order.status}}</span></div><p class="order-note">{{order.statusNote}}</p><div class="order-items"><span v-for="item in order.items" :key="item.id">{{products.findById(item.id)?.name}} × {{item.qty}}</span></div><div class="order-bottom"><strong>{{formatMoney(order.total)}}</strong><button class="btn-pill-outline" @click="rebuy(order.id)">Mua lại</button></div></article><p v-if="!filtered.length" class="empty-state">Không có đơn hàng phù hợp.</p></div></main></StorefrontLayout></template>
<style scoped>
.orders-page{min-height:60vh;padding:42px 0}.orders-heading{display:flex;align-items:end;justify-content:space-between;gap:16px}.orders-tabs{display:flex;gap:8px;overflow-x:auto;margin:24px 0 14px;padding-bottom:5px}.orders-tabs button{flex:0 0 auto;padding:9px 14px;border:1px solid var(--border-hairline);border-radius:99px;background:#fff;color:var(--text-muted)}.orders-tabs button.active{border-color:var(--primary);background:var(--primary-soft);color:var(--primary);font-weight:750}.orders-search{width:100%;padding:12px 14px;border:1px solid var(--border-hairline);border-radius:12px;background:#fff}.orders-list{display:grid;gap:14px;margin-top:18px}.order-card{padding:18px;border:1px solid var(--border-hairline);border-radius:18px;background:#fff}.order-top,.order-bottom{display:flex;justify-content:space-between;align-items:center;gap:14px}.order-top small{display:block;margin-top:5px;color:var(--text-muted)}.order-status{padding:5px 9px;border-radius:99px;background:#f1f1f1;font-size:12px;font-weight:750}.order-status.delivered{background:#e8f7ed;color:#18834a}.order-status.shipping{background:#eaf3ff;color:#2563b8}.order-status.pending{background:#fff5df;color:#9b6800}.order-status.cancelled{background:#fff0ef;color:#c33b32}.order-note{color:var(--text-muted);font-size:13px}.order-items{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;color:var(--text-muted);font-size:12px}.order-items span{padding:5px 8px;border-radius:8px;background:var(--bg-surface-soft)}.order-bottom{padding-top:12px;border-top:1px solid var(--border-hairline)}.order-bottom strong{color:var(--primary)}.empty-state{padding:28px;color:var(--text-muted)}@media(max-width:600px){.orders-page{padding:28px 0}.orders-heading{align-items:flex-start;flex-direction:column}}
</style>
