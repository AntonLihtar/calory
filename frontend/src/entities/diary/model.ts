import type { Product } from '../product/model'

export type DiaryEntry = {
  id: number
  product: Product
  grams: number
}

export type NutritionTotals = {
  kcal: number
  protein: number
  fat: number
  carbs: number
}
