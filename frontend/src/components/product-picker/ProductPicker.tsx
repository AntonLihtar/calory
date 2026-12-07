import { useMemo, useState } from 'react'

import { useNutrition } from '../../app/providers/useNutrition'
import { productCategories, products, type Category } from '../../entities/product/model'
import ui from '../ui.module.css'

import styles from './ProductPicker.module.css'

export function ProductPicker({ catalogOnly = false }: { catalogOnly?: boolean }) {
  const {
    selectedProduct,
    grams,
    totals,
    showAfterAdd,
    setSelectedProduct,
    setGrams,
    addToDiary,
  } = useNutrition()

  const [activeCategory, setActiveCategory] = useState<Category>('Все')
  const [query, setQuery] = useState('')

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          activeCategory === 'Все' || product.category === activeCategory
        const matchesQuery = product.name
          .toLocaleLowerCase('ru')
          .includes(query.toLocaleLowerCase('ru'))

        return matchesCategory && matchesQuery
      }),
    [activeCategory, query],
  )

  const factor = grams / 100
  const listVisible = catalogOnly || query.length > 0

  return (
    <section className={`${ui.panel} ${styles.panel}`}>
      <h2 className={styles.title}>
        {catalogOnly ? 'Каталог продуктов' : 'Добавить питание'}
      </h2>

      <label className={styles.searchBox}>
        <span className={styles.searchIcon} aria-hidden="true">
          ⌕
        </span>
        <input
          className={styles.searchInput}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Найти продукт..."
        />
      </label>

      {catalogOnly && (
        <div className={styles.categoryList} aria-label="Категории продуктов">
          {productCategories.map((category) => (
            <button
              className={`${styles.categoryChip}${
                activeCategory === category ? ` ${styles.categorySelected}` : ''
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {listVisible && (
        <div className={styles.productList}>
          {visibleProducts.map((product) => (
            <button
              className={`${styles.productOption}${
                selectedProduct?.id === product.id ? ` ${styles.productChosen}` : ''
              }`}
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              type="button"
            >
              <span className={ui.foodEmoji} aria-hidden="true">
                {product.emoji}
              </span>

              <span className={ui.productInfo}>
                <strong className={ui.productName}>{product.name}</strong>
                <small className={ui.productMeta}>{product.kcal} ккал / 100 г</small>
              </span>

              <span className={styles.productArrow}>›</span>
            </button>
          ))}

          {visibleProducts.length === 0 && (
            <p className={ui.emptyState}>
              Ничего не найдено. Попробуйте изменить запрос.
            </p>
          )}
        </div>
      )}

      {selectedProduct && (
        <div className={styles.selectedProduct}>
          <div className={styles.selectedFood}>
            <span
              className={`${ui.foodEmoji} ${styles.selectedEmoji}`}
              aria-hidden="true"
            >
              {selectedProduct.emoji}
            </span>

            <span className={ui.productInfo}>
              <strong className={`${ui.productName} ${styles.selectedName}`}>
                {selectedProduct.name}
              </strong>
              <small className={`${ui.productMeta} ${styles.selectedMeta}`}>
                {selectedProduct.kcal} ккал / 100 г
              </small>
            </span>

            <span className={styles.productArrow}>›</span>
          </div>

          <label className={styles.amountField}>
            Количество, г
            <input
              type="number"
              min="1"
              value={grams}
              onChange={(event) => setGrams(Number(event.target.value))}
            />
          </label>

          <div className={styles.nutritionStrip}>
            {Math.round(selectedProduct.kcal * factor)} ккал
            <span>•</span>Б {Math.round(selectedProduct.protein * factor * 10) / 10} г
            <span>•</span>Ж {Math.round(selectedProduct.fat * factor * 10) / 10} г
            <span>•</span>У {Math.round(selectedProduct.carbs * factor * 10) / 10} г
          </div>

          {!catalogOnly && (
            <div className={styles.addActions}>
              <button className={styles.primaryButton} onClick={addToDiary} type="button">
                Добавить в дневник
              </button>

              <span className={styles.todayButton}>
                ▦ <span>Сегодня</span>
              </span>
            </div>
          )}

          {!catalogOnly && showAfterAdd && (
            <div className={styles.afterAdd}>
              После добавления:{' '}
              <strong>{Math.round(totals.kcal).toLocaleString('ru-RU')} ккал</strong>
              <span>•</span>Б {Math.round(totals.protein * 10) / 10} г<span>•</span>Ж{' '}
              {Math.round(totals.fat * 10) / 10} г<span>•</span>У{' '}
              {Math.round(totals.carbs * 10) / 10} г
            </div>
          )}
        </div>
      )}
    </section>
  )
}
