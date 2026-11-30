import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { useProductStore } from './product'

interface CartLine { productId: string; quantity: number; checked: boolean; stock: number }
interface LegacyCartLine { id: string; qty: number; checked?: boolean; stock?: number }
function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem('dop_v2_cart')
    const saved = raw ? JSON.parse(raw) as LegacyCartLine[] : null
    if (Array.isArray(saved) && saved.length) {
      return saved.map((line) => ({ productId: line.id, quantity: line.qty, checked: line.checked ?? true, stock: line.stock ?? 45 }))
    }
  } catch { /* recover with the original demo cart */ }
  return [
    { productId: 'p1', quantity: 2, checked: true, stock: 50 },
    { productId: 'p2', quantity: 1, checked: true, stock: 40 },
    { productId: 'p5', quantity: 2, checked: true, stock: 35 },
  ]
}
export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>(readCart())
  const productStore = useProductStore()
  const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, line) => {
    const product = productStore.findById(line.productId)
    return sum + (product && line.checked ? product.price * line.quantity : 0)
  }, 0))
  watch(lines, (value) => localStorage.setItem('dop_v2_cart', JSON.stringify(value.map((line) => ({
    id: line.productId, qty: line.quantity, checked: line.checked, stock: line.stock,
  })))), { deep: true })
  function add(productId: string, quantity = 1) {
    const line = lines.value.find((item) => item.productId === productId)
    if (line) { line.quantity += quantity; line.checked = true }
    else lines.value.push({ productId, quantity, checked: true, stock: 45 })
  }
  function setQuantity(productId: string, quantity: number) {
    if (quantity <= 0) remove(productId)
    else { const line = lines.value.find((item) => item.productId === productId); if (line) line.quantity = Math.min(quantity, line.stock) }
  }
  function remove(productId: string) { lines.value = lines.value.filter((item) => item.productId !== productId) }
  function clear() { lines.value = [] }
  return { lines, itemCount, subtotal, add, setQuantity, remove, clear }
})
