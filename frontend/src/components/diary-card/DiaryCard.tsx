import { Link } from 'react-router-dom'
import { useNutrition } from '../../app/providers/useNutrition'
import ui from '../ui.module.css'
import styles from './DiaryCard.module.css'

export function DiaryCard({ compact = false }: { compact?: boolean }) {
  const { entries, totals, removeEntry } = useNutrition()
  return (
    <section className={`${ui.panel} ${styles.panel}`}>
      <div className={styles.heading}>
        <h2>{compact ? 'Сегодня в дневнике' : 'Записи за день'}</h2>
        <span className={styles.entryCount}>{entries.length}</span>
      </div>
      <div className={styles.list}>
        {entries.map((entry) => (
          <div className={styles.entry} key={entry.id}>
            <span className={styles.entryEmoji} aria-hidden="true">
              {entry.product.emoji}
            </span>
            <span className={ui.productInfo}>
              <strong className={styles.entryName}>{entry.product.name}</strong>
              <small className={styles.entryMeta}>{entry.grams} г</small>
            </span>
            <strong className={styles.kcal}>
              {Math.round((entry.product.kcal * entry.grams) / 100)} ккал
            </strong>
            <button
              className={styles.remove}
              onClick={() => removeEntry(entry.id)}
              type="button"
              aria-label={`Удалить ${entry.product.name}`}
            >
              ×
            </button>
          </div>
        ))}
        {entries.length === 0 && (
          <p className={ui.emptyState}>Пока пусто — добавьте продукт в дневник.</p>
        )}
      </div>
      <div className={styles.total}>
        <strong>Итого за день</strong>
        <strong>{Math.round(totals.kcal).toLocaleString('ru-RU')} ккал</strong>
      </div>
      {compact && (
        <Link className={styles.link} to="/diary">
          Открыть дневник <span>→</span>
        </Link>
      )}
    </section>
  )
}
