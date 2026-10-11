import { createContext } from 'react'
import type { DiaryEntry, NutritionTotals } from '../../entities/diary/model'
import type { Product } from '../../entities/product/model'

export type NutritionContextValue = {
  entries: DiaryEntry[]
  totals: NutritionTotals
  selectedProduct: Product | null
  grams: number
  dateOffset: number
  showAfterAdd: boolean
  setSelectedProduct: (product: Product) => void
  setGrams: (grams: number) => void
  setDateOffset: (update: (offset: number) => number) => void
  addToDiary: () => void
  removeEntry: (id: number) => void
}

export const NutritionContext = createContext<NutritionContextValue | null>(null)
