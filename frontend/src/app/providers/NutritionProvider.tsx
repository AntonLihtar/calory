import { useMemo, useState, type ReactNode } from 'react'
import type { DiaryEntry } from '../../entities/diary/model'
import { products, type Product } from '../../entities/product/model'
import { NutritionContext } from './nutritionContext'

const initialEntries: DiaryEntry[] = [
  { id: 1, product: products[0], grams: 150 },
  { id: 2, product: products[1], grams: 60 },
  { id: 3, product: products[2], grams: 140 },
  { id: 4, product: products[3], grams: 250 },
]

export function NutritionProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState(initialEntries)
  const [selectedProduct, setSelectedProductState] = useState<Product | null>(products[2])
  const [grams, setGramsState] = useState(50)
  const [dateOffset, setDateOffset] = useState(0)
  const [showAfterAdd, setShowAfterAdd] = useState(false)

  const totals = useMemo(
    () =>
      entries.reduce(
        (sum, entry) => {
          const ratio = entry.grams / 100
          return {
            kcal: sum.kcal + entry.product.kcal * ratio,
            protein: sum.protein + entry.product.protein * ratio,
            fat: sum.fat + entry.product.fat * ratio,
            carbs: sum.carbs + entry.product.carbs * ratio,
          }
        },
        { kcal: 0, protein: 0, fat: 0, carbs: 0 },
      ),
    [entries],
  )

  function setSelectedProduct(product: Product) {
    setSelectedProductState(product)
    setGramsState(50)
  }

  function setGrams(value: number) {
    setGramsState(Math.max(1, value))
  }

  function addToDiary() {
    if (!selectedProduct || grams < 1) return
    setEntries((current) => [
      ...current,
      { id: Date.now(), product: selectedProduct, grams },
    ])
    setShowAfterAdd(true)
  }

  function removeEntry(id: number) {
    setEntries((current) => current.filter((entry) => entry.id !== id))
  }

  return (
    <NutritionContext.Provider
      value={{
        entries,
        totals,
        selectedProduct,
        grams,
        dateOffset,
        showAfterAdd,
        setSelectedProduct,
        setGrams,
        setDateOffset,
        addToDiary,
        removeEntry,
      }}
    >
      {children}
    </NutritionContext.Provider>
  )
}
