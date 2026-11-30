import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
function readWishlist(): string[] {
  try {
    const raw = localStorage.getItem('dop_v2_wish')
    const saved = raw ? JSON.parse(raw) as string[] : null
    return Array.isArray(saved) ? saved : ['p1', 'p2', 'p3', 'p5']
  } catch { return ['p1', 'p2', 'p3', 'p5'] }
}
export const useWishlistStore = defineStore('wishlist', () => {
  const ids = ref<string[]>(readWishlist())
  const count = computed(() => ids.value.length)
  watch(ids, (value) => localStorage.setItem('dop_v2_wish', JSON.stringify(value)), { deep: true })
  const has = (id: string) => ids.value.includes(id)
  function toggle(id: string) { ids.value = has(id) ? ids.value.filter((item) => item !== id) : [...ids.value, id] }
  return { ids, count, has, toggle }
})
