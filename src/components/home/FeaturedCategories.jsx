import { Link } from 'react-router-dom'
import { categories } from '../../data/products'
import GarmentArt from '../product/GarmentArt'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { ArrowIcon } from '../ui/Icons'
import styles from './FeaturedCategories.module.css'

export default function FeaturedCategories() {
  return (
    <section className={`container ${styles.section}`} aria-labelledby="categories-title">
      <SectionHeading
        eyebrow="Shop by category"
        title={
          <span id="categories-title">
            Find your <em>next favourite</em>
          </span>
        }
      />
      <div className={styles.grid}>
        {categories.map((category, i) => (
          <Reveal key={category.id} delay={i * 80}>
            <Link to={`/shop?category=${category.id}`} className={styles.card}>
              <GarmentArt garment={category.garment} color={category.color} backdrop={category.backdrop} label={category.label} />
              <span className={styles.label}>
                {category.label}
                <ArrowIcon width={16} height={16} />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
