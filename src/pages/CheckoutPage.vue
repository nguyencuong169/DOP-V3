<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import StorefrontLayout from '../components/layout/StorefrontLayout.vue'
import { useCartStore } from '../stores/cart'
import { useProductStore } from '../stores/product'
import { useAccountStore } from '../stores/account'
import { useOrdersStore } from '../stores/orders'
import { useCurrency } from '../composables/useCurrency'
const router=useRouter(),cart=useCartStore(),products=useProductStore(),account=useAccountStore(),orders=useOrdersStore(),{formatMoney}=useCurrency()
const name=ref(account.profile.name),phone=ref(account.profile.phone),street=ref(account.addresses.find(a=>a.isDefault)?.detail||''),coupon=ref(''),couponDiscount=ref(0),message=ref('')
const selected=computed(()=>cart.lines.filter(line=>line.checked))
const subtotal=computed(()=>selected.value.reduce((sum,line)=>sum+(products.findById(line.productId)?.price||0)*line.quantity,0))
const total=computed(()=>Math.max(0,subtotal.value+20000-20000-couponDiscount.value))
function applyCoupon(){const code=coupon.value.trim().toUpperCase();couponDiscount.value=code==='DOP10K'?10000:code==='FREESHIP'?20000:code?5000:0;message.value=couponDiscount.value?'Đã áp dụng mã '+code:'Mã ưu đãi không hợp lệ'}
function placeOrder(){
 if(!name.value.trim()||!phone.value.trim()||!street.value.trim()){message.value='Vui lòng điền đầy đủ thông tin giao hàng';return}
 if(!selected.value.length){message.value='Không có sản phẩm nào để đặt hàng';return}
 const now=new Date(),id='DOP'+now.toISOString().slice(2,10).replace(/-/g,'')+'-'+String(Math.floor(1000+Math.random()*9000))
 orders.add({id,dateLabel:'Hôm nay • Vừa đặt',isoDate:now.toISOString().slice(0,10),statusKey:'pending',status:'Chờ xác nhận',statusNote:'Đang xử lý đơn hàng',items:selected.value.map(line=>({id:line.productId,qty:line.quantity})),total:total.value})
 selected.value.forEach(line=>cart.remove(line.productId))
 router.push({name:'orders'})
}
</script>
<template><StorefrontLayout><main class="container checkout-page"><div class="checkout-steps"><span>✓ Giỏ hàng</span><strong>2. Thanh toán</strong><span>3. Hoàn tất</span></div><h1 class="section-heading">Thanh toán đơn hàng</h1>
<div class="checkout-grid"><section class="checkout-panel"><h2>Thông tin giao hàng</h2><form class="checkout-form" @submit.prevent="placeOrder"><label>Họ và tên<input v-model="name" required></label><label>Số điện thoại<input v-model="phone" required inputmode="tel"></label><label>Địa chỉ giao hàng<textarea v-model="street" required rows="3"></textarea></label><h2>Phương thức thanh toán</h2><label class="payment-row"><input v-model="account.selectedPayment" type="radio" value="qr"> Chuyển khoản / QR</label><label class="payment-row"><input v-model="account.selectedPayment" type="radio" value="cod"> Thanh toán khi nhận hàng (COD)</label><label class="payment-row"><input v-model="account.selectedPayment" type="radio" value="ewallet"> Ví điện tử</label></form></section>
<aside class="checkout-panel"><h2>Đơn hàng của bạn</h2><div v-for="line in selected" :key="line.productId" class="checkout-line"><span>{{products.findById(line.productId)?.name}} × {{line.quantity}}</span><strong>{{formatMoney((products.findById(line.productId)?.price||0)*line.quantity)}}</strong></div><div class="coupon-row"><input v-model="coupon" placeholder="Mã giảm giá"><button type="button" @click="applyCoupon">Áp dụng</button></div><p v-if="message" class="form-message">{{message}}</p><div class="total-row"><span>Tạm tính</span><strong>{{formatMoney(subtotal)}}</strong></div><div class="total-row"><span>Phí giao hàng</span><strong>{{formatMoney(0)}}</strong></div><div v-if="couponDiscount" class="total-row discount"><span>Ưu đãi</span><strong>-{{formatMoney(couponDiscount)}}</strong></div><div class="total-row grand-total"><span>Tổng thanh toán</span><strong>{{formatMoney(total)}}</strong></div><button class="btn-pill-primary place-order" :disabled="!selected.length" @click="placeOrder">Đặt hàng</button><button class="back-cart" @click="router.push({name:'cart'})">← Quay lại giỏ hàng</button></aside></div></main></StorefrontLayout></template>
<style scoped>
.checkout-page{min-height:60vh;padding:36px 0}.checkout-steps{display:flex;justify-content:center;gap:28px;margin-bottom:30px;color:var(--text-muted);font-size:13px}.checkout-steps strong{color:var(--primary)}.checkout-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(300px,.7fr);gap:22px;margin-top:24px}.checkout-panel{padding:22px;border:1px solid var(--border-hairline);border-radius:18px;background:#fff}.checkout-panel h2{margin:0 0 18px;font-size:18px}.checkout-form{display:grid;gap:14px}.checkout-form>label:not(.payment-row){display:grid;gap:6px;color:var(--text-muted);font-size:13px}.checkout-form input,.checkout-form textarea,.coupon-row input{width:100%;padding:12px;border:1px solid var(--border-hairline);border-radius:10px;color:var(--text-main)}.payment-row{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border-hairline)}.checkout-line,.total-row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;font-size:13px}.checkout-line{border-bottom:1px solid var(--border-hairline)}.coupon-row{display:flex;gap:8px;margin:16px 0}.coupon-row button{padding:0 12px;border:0;border-radius:10px;background:var(--primary);color:white}.form-message{color:var(--primary);font-size:12px}.discount strong{color:#16824a}.grand-total{margin-top:8px;padding-top:16px;border-top:1px solid var(--border-hairline);font-size:16px}.grand-total strong{color:var(--primary);font-size:20px}.place-order{width:100%;margin-top:14px}.place-order:disabled{opacity:.5;cursor:not-allowed}.back-cart{width:100%;margin-top:12px;border:0;background:none;color:var(--text-muted)}@media(max-width:760px){.checkout-page{padding:24px 0}.checkout-grid{grid-template-columns:1fr}.checkout-panel{padding:16px}.checkout-steps{gap:12px;font-size:11px}}
</style>
