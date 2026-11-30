<script setup lang="ts">
import { useRouter } from 'vue-router'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import MobileBottomNav from './MobileBottomNav.vue'
import AppToast from '../feedback/AppToast.vue'
import { useFeedbackStore } from '../../stores/feedback'
const props=withDefaults(defineProps<{announcement?:boolean}>(),{announcement:false})
const router=useRouter()
const feedback=useFeedbackStore()
type View='home'|'catalog'|'deals'|'cart'|'account'|'orders'|'wishlist'
function navigate(view:View){router.push({name:view})}
</script>
<template><div class="storefront-layout">
<div v-if="props.announcement" class="top-strip"><div class="top-strip-inner">Freeship cho đơn từ 199.000đ <span>|</span> 🎁 Ưu đãi mới mỗi tuần <span>|</span> ⚡ Mở cửa 8:30 – 17:30 • Giao nhanh 2 giờ tại Hà Nội</div></div>
<SiteHeader @navigate="navigate"/><slot/><SiteFooter/><MobileBottomNav @navigate="navigate"/><AppToast :visible="Boolean(feedback.message)" :message="feedback.message"/>
</div></template>
<style scoped>.storefront-layout{min-height:100vh;padding-bottom:0}@media(max-width:760px){.storefront-layout{padding-bottom:72px}}</style>