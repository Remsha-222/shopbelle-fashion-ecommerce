import ProductGrid from '../product/ProductGrid'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import styles from './ProductRail.module.css'

export default function ProductRail({ id, eyebrow, title, intro, products, link, loading }) {
  return (
    <section className={`container ${styles.section}`} aria-labelledby={id}>
      <SectionHeading
        eyebrow={eyebrow}
        title={<span id={id}>{title}</span>}
        intro={intro}
        action={
          link && (
            <Button to={link.to} variant="secondary" size="sm">
              {link.label}
            </Button>
          )
        }
      />
      <ProductGrid products={products} loading={loading} skeletons={4} />
    </section>
  )
}
