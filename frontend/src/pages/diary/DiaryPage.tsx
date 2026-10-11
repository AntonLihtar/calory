import { PageHeading } from '../../app/layout/AppLayout'
import { DiaryCard } from '../../components/diary-card/DiaryCard'
import { NutritionDashboard } from '../../components/nutrition-dashboard/NutritionDashboard'
import { useNutrition } from '../../app/providers/useNutrition'
import styles from './DiaryPage.module.css'

export function DiaryPage() {
  const { totals } = useNutrition()
  return (
    <section className={styles.page}>
      <PageHeading title="Дневник" />
      <NutritionDashboard totals={totals} />
      <div className={styles.grid}>
        <DiaryCard />
      </div>
    </section>
  )
}
