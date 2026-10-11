import ui from '../../components/ui.module.css'
import styles from './ProfilePage.module.css'

export function ProfilePage() {
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={ui.eyebrow}>ВАШ АККАУНТ</span>
          <h1 className={styles.title}>Профиль</h1>
        </div>
      </div>
      <div className={`${ui.panel} ${ui.profileCard}`}>
        <span className={ui.profileAvatar}>А</span>
        <div className={ui.profileText}>
          <h2>Пользователь</h2>
          <p>Настройки и цели питания</p>
        </div>
        <button className={ui.secondaryButton} type="button">
          Изменить
        </button>
      </div>
      <div className={`${ui.panel} ${ui.goalCard}`}>
        <h2>Дневная цель</h2>
        <p>Рекомендуемая норма калорий</p>
        <strong>2 000 ккал</strong>
      </div>
    </section>
  )
}
