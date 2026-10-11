import { PageHeading } from '../../app/layout/AppLayout'
import { ProductPicker } from '../../components/product-picker/ProductPicker'
import styles from './ProductsPage.module.css'

export function ProductsPage() {
  return (
    <section className={styles.page}>
      <PageHeading title="Продукты" />
      <div className={styles.grid}>
        <ProductPicker catalogOnly />
      </div>
    </section>
  )
}
