import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useProductStore } from './product'

interface CartLine { productId: string; quantity: number; checked: boolean }
function readCart(): CartLine[] {
  try { const raw = localStorage.getItem('dop_v3_cart'); return raw ? JSON.parse(raw) as CartLine[] : [] }
  catch { return [] }
}
export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>(readCart())
  const productStore = useProductStore()
  const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, line) => {
    const product = productStore.findById(line.productId)
    return sum + (product ? product.price * line.quantity : 0)
  }, 0))
  watch(lines, (value) => localStorage.setItem('dop_v3_cart', JSON.stringify(value)), { deep: true })
  function add(productId: string, quantity = 1) {
    const line = lines.value.find((item) => item.productId === productId)
    if (line) line.quantity += quantity
    else lines.value.push({ productId, quantity, checked: true })
  }
  function setQuantity(productId: string, quantity: number) {
    if (quantity <= 0) remove(productId)
    else { const line = lines.value.find((item) => item.productId === productId); if (line) line.quantity = quantity }
  }
  function remove(productId: string) { lines.value = lines.value.filter((item) => item.productId !== productId) }
  function clear() { lines.value = [] }
  return { lines, itemCount, subtotal, add, setQuantity, remove, clear }
})
