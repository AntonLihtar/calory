import { Link, NavLink, Outlet } from 'react-router-dom'
import { useNutrition } from '../providers/useNutrition'
import styles from './AppLayout.module.css'
import pageStyles from './PageLayout.module.css'

const links = [
  { to: '/', label: 'Главная', icon: '⌂', end: true },
  { to: '/products', label: 'Продукты', icon: '⌕', end: false },
  { to: '/diary', label: 'Дневник', icon: '▤', end: false },
]

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <Link className={styles.brand} to="/" aria-label="На главную">
          <span className={styles.brandMark} aria-hidden="true">
            ◢
          </span>
          <span>Подсчёт калорий</span>
        </Link>
        <nav className={styles.desktopNav} aria-label="Основная навигация">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ''}`
              }
              end={link.end}
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.topbarActions}>
          <span className={styles.syncStatus}>
            <span className={styles.syncIcon}>✓</span>
            <span>Синхронизировано</span>
          </span>
          <NavLink
            className={({ isActive }) =>
              `${styles.userButton}${isActive ? ` ${styles.userButtonActive}` : ''}`
            }
            to="/profile"
            aria-label="Профиль"
          >
            <span className={styles.avatar}>А</span>
            <span className={styles.userChevron}>⌄</span>
          </NavLink>
        </div>
      </header>
      <main className={styles.pageContent}>
        <Outlet />
      </main>
      <nav className={styles.mobileNav} aria-label="Основная навигация">
        {links.map((link) => (
          <NavLink
            className={({ isActive }) =>
              `${styles.mobileNavItem}${isActive ? ` ${styles.mobileNavItemActive}` : ''}`
            }
            end={link.end}
            key={link.to}
            to={link.to}
          >
            <span
              className={`${styles.navIcon}${link.to === '/products' ? ` ${styles.iconProducts}` : ''}`}
              aria-hidden="true"
            >
              {link.icon}
            </span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export function PageHeading({ title }: { title: string }) {
  const { dateOffset, setDateOffset } = useNutrition()
  const date = new Date()
  date.setDate(date.getDate() + dateOffset)
  const label = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)

  return (
    <div className={pageStyles.pageHeading}>
      <h1 className={pageStyles.pageTitle}>{title}</h1>
      <div className={pageStyles.datePicker} aria-label="Выбрать дату">
        <button
          className={pageStyles.dateArrow}
          onClick={() => setDateOffset((offset) => offset - 1)}
          type="button"
          aria-label="Предыдущий день"
        >
          ‹
        </button>
        <span className={pageStyles.dateLabel}>{label}</span>
        <button
          className={pageStyles.dateArrow}
          onClick={() => setDateOffset((offset) => offset + 1)}
          type="button"
          aria-label="Следующий день"
        >
          ›
        </button>
      </div>
    </div>
  )
}
