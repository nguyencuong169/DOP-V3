import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { ShippingAddress, UserProfile } from '../types/account'
const defaultProfile: UserProfile = { name: 'Nguyễn Hoàng Huy', phone: '0363 169 231', email: 'huy.dopmart@gmail.com', dob: '01/10/2001', tier: 'Thành viên', points: 420 }
const defaultAddresses: ShippingAddress[] = [
  { id: 'addr1', label: 'Văn phòng Tây Hồ', detail: '428 Lạc Long Quân, Phường Tây Hồ, Hà Nội', isDefault: true, type: 'office' },
  { id: 'addr2', label: 'Nhà riêng', detail: '27 ngõ 74/40 Thượng Thanh, Phường Việt Hưng, Hà Nội', isDefault: false, type: 'home' },
]
function readJson<T>(key: string, fallback: T): T { try { const raw=localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback } catch { return fallback } }
export const useAccountStore = defineStore('account', () => {
  const profile=ref<UserProfile>(readJson('dop_v2_user',defaultProfile))
  const addresses=ref<ShippingAddress[]>(readJson('dop_v2_addr',defaultAddresses))
  const selectedPayment=ref(localStorage.getItem('dop_v2_pay')||'qr')
  watch(profile,value=>localStorage.setItem('dop_v2_user',JSON.stringify(value)),{deep:true})
  watch(addresses,value=>localStorage.setItem('dop_v2_addr',JSON.stringify(value)),{deep:true})
  watch(selectedPayment,value=>localStorage.setItem('dop_v2_pay',value))
  function updateProfile(value: Partial<UserProfile>){profile.value={...profile.value,...value}}
  function addAddress(label:string,detail:string){addresses.value.push({id:'addr'+Date.now(),label:label.trim()||'Địa chỉ mới',detail:detail.trim(),isDefault:addresses.value.length===0,type:'home'})}
  function setDefaultAddress(id:string){addresses.value.forEach(address=>address.isDefault=address.id===id)}
  function removeAddress(id:string){if(addresses.value.length<=1)return;addresses.value=addresses.value.filter(address=>address.id!==id);if(!addresses.value.some(address=>address.isDefault)&&addresses.value[0])addresses.value[0].isDefault=true}
  return {profile,addresses,selectedPayment,updateProfile,addAddress,setDefaultAddress,removeAddress}
})
