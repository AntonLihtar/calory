import { DiaryCard } from '../../components/diary-card/DiaryCard'
import { NutritionDashboard } from '../../components/nutrition-dashboard/NutritionDashboard'
import { ProductPicker } from '../../components/product-picker/ProductPicker'
import { useNutrition } from '../../app/providers/useNutrition'
import styles from './HomePage.module.css'

export function HomePage() {
  const { totals } = useNutrition()
  return (
    <section className={styles.page}>
      <NutritionDashboard totals={totals} />
      <div className={styles.grid}>
        <ProductPicker />
        <DiaryCard compact />
      </div>
    </section>
  )
}
