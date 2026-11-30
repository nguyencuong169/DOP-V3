import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { products } from '../data/products'
import type { Product } from '../types/product'

export const useProductStore = defineStore('products', () => {
  const items = ref<Product[]>(products)
  const searchQuery = ref('')
  const activeCategory = ref<string | null>(null)

  const filteredProducts = computed(() => {
    const query = searchQuery.value.trim().toLocaleLowerCase('vi')
    return items.value.filter((product) => {
      const matchesQuery = !query || [product.name, product.brand, product.category]
        .some((value) => value.toLocaleLowerCase('vi').includes(query))
      const matchesCategory = !activeCategory.value || product.category === activeCategory.value
      return matchesQuery && matchesCategory
    })
  })

  const newProducts = computed(() => items.value.filter((product) => product.isNew))
  const featuredProducts = computed(() => items.value.filter((product) => product.isFeatured))
  const findById = (id: string) => items.value.find((product) => product.id === id)

  function setSearchQuery(value: string) { searchQuery.value = value }
  function setCategory(value: string | null) { activeCategory.value = value }

  return { items, searchQuery, activeCategory, filteredProducts, newProducts, featuredProducts, findById, setSearchQuery, setCategory }
})
