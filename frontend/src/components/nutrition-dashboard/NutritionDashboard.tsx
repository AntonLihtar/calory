import type { NutritionTotals } from '../../entities/diary/model'
import ui from '../ui.module.css'
import styles from './NutritionDashboard.module.css'

export function NutritionDashboard({ totals }: { totals: NutritionTotals }) {
  return (
    <section className={styles.dashboard} aria-label="Итоги питания">
      <MetricCard
        label="Калории"
        icon="🔥"
        value={totals.kcal}
        target={2000}
        color="teal"
      />
      <MetricCard
        label="Белки"
        icon="◉"
        value={totals.protein}
        target={120}
        color="pink"
      />
      <MetricCard label="Жиры" icon="●" value={totals.fat} target={60} color="yellow" />
      <MetricCard
        label="Углеводы"
        icon="◢"
        value={totals.carbs}
        target={245}
        color="blue"
      />
    </section>
  )
}

function MetricCard({
  label,
  icon,
  value,
  target,
  color,
}: {
  label: string
  icon: string
  value: number
  target: number
  color: string
}) {
  const percent = Math.min(100, Math.round((value / target) * 100))
  const remaining = Math.max(0, target - value)
  const unit = label === 'Калории' ? 'ккал' : 'г'
  const colorClass =
    color === 'teal'
      ? styles.teal
      : color === 'pink'
        ? styles.pink
        : color === 'yellow'
          ? styles.yellow
          : styles.blue

  return (
    <article className={`${ui.panel} ${styles.metricCard} ${colorClass}`}>
      <h2>
        <span className={styles.metricIcon} aria-hidden="true">
          {icon}
        </span>
        {label}
      </h2>
      <div className={styles.metricReadout}>
        <p>
          <strong>{Math.round(value).toLocaleString('ru-RU')}</strong>
          <span>
            {' '}
            / {target} {unit}
          </span>
        </p>
        <div className={styles.remaining}>
          <span>Осталось</span>
          <strong>
            {Math.round(remaining).toLocaleString('ru-RU')} {unit}
          </strong>
        </div>
      </div>
      <div className={styles.progress}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className={styles.percent}>{percent}%</div>
    </article>
  )
}
