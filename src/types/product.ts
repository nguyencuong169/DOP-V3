export type ProductCategory = 'drinks' | 'snacks' | 'noodles' | 'candy' | 'dry' | 'combo' | 'sale'

export interface Product {
  id: string
  name: string
  unit: string
  brand: string
  origin: string
  shelfLife: string
  calories: string
  sugar: string
  sodium: string
  protein: string
  category: ProductCategory
  price: number
  oldPrice: number | null
  badge: string | null
  isNew: boolean
  isFeatured: boolean
  artType: string
  desc: string
}
