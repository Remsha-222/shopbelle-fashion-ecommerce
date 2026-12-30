import Button from '../ui/Button'
import { ArrowIcon } from '../ui/Icons'
import OutfitAssembly from './OutfitAssembly'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <span className={styles.ghostWord} aria-hidden="true">
        Atelier
      </span>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={`eyebrow ${styles.eyebrow}`}>Winter Atelier · Edit 06</span>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line} style={{ '--d': '0.1s' }}>Pieces that</span>
            <span className={styles.line} style={{ '--d': '0.25s' }}>
              come <em>together,</em>
            </span>
            <span className={styles.line} style={{ '--d': '0.4s' }}>
              slowly.
            </span>
          </h1>
          <p className={styles.lede}>
            Soft tailoring, washed silks and heavy knits in warm, muted tones. Designed in small runs to be
            mixed, layered and worn for years.
          </p>
          <div className={styles.ctas}>
            <Button to="/shop" size="lg">
              Shop the edit <ArrowIcon width={18} height={18} />
            </Button>
            <Button to="/about" variant="ghost">
              Our story
            </Button>
          </div>
          <dl className={styles.stats}>
            <div>
              <dt>Pieces in the edit</dt>
              <dd>16</dd>
            </div>
            <div>
              <dt>Natural fibres</dt>
              <dd>92%</dd>
            </div>
            <div>
              <dt>Customer rating</dt>
              <dd>4.8</dd>
            </div>
          </dl>
        </div>
        <OutfitAssembly />
      </div>
    </section>
  )
}
