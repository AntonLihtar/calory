export type Category = 'Все' | 'Хлеб' | 'Сыр' | 'Яйца' | 'Молочное'

export type Product = {
  id: number
  name: string
  category: Exclude<Category, 'Все'>
  emoji: string
  kcal: number
  protein: number
  fat: number
  carbs: number
}

export const productCategories: Category[] = ['Все', 'Хлеб', 'Сыр', 'Яйца', 'Молочное']

export const products: Product[] = [
  {
    id: 1,
    name: 'Хлеб цельнозерновой',
    category: 'Хлеб',
    emoji: '🍞',
    kcal: 220,
    protein: 12,
    fat: 3,
    carbs: 63,
  },
  {
    id: 2,
    name: 'Сыр российский',
    category: 'Сыр',
    emoji: '🧀',
    kcal: 350,
    protein: 23,
    fat: 29,
    carbs: 0,
  },
  {
    id: 3,
    name: 'Яйцо куриное (варёное)',
    category: 'Яйца',
    emoji: '🥚',
    kcal: 143,
    protein: 13,
    fat: 10,
    carbs: 1,
  },
  {
    id: 4,
    name: 'Йогурт натуральный',
    category: 'Молочное',
    emoji: '🥛',
    kcal: 200,
    protein: 4,
    fat: 3,
    carbs: 6,
  },
]
