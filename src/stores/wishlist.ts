import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
function readWishlist(): string[] {
  try { const raw = localStorage.getItem('dop_v3_wishlist'); return raw ? JSON.parse(raw) as string[] : [] }
  catch { return [] }
}
export const useWishlistStore = defineStore('wishlist', () => {
  const ids = ref<string[]>(readWishlist())
  const count = computed(() => ids.value.length)
  watch(ids, (value) => localStorage.setItem('dop_v3_wishlist', JSON.stringify(value)), { deep: true })
  const has = (id: string) => ids.value.includes(id)
  function toggle(id: string) { ids.value = has(id) ? ids.value.filter((item) => item !== id) : [...ids.value, id] }
  return { ids, count, has, toggle }
})
