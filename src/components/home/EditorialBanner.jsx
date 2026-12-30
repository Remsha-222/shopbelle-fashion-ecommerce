import GarmentArt from '../product/GarmentArt'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import styles from './EditorialBanner.module.css'

export default function EditorialBanner() {
  return (
    <section className={styles.banner} aria-labelledby="editorial-title">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <span className="eyebrow">The Journal · No. 14</span>
          <h2 id="editorial-title">
            The art of the <em>quiet</em> coat.
          </h2>
          <p>
            Our Odette trench took eleven fittings and three seasons to get right. We sat down with the
            atelier to talk gabardine, perfect lapels and why the best coats should never shout.
          </p>
          <Button to="/product/odette-belted-trench" variant="light" size="lg">
            Explore the trench
          </Button>
        </Reveal>
        <div className={styles.collage}>
          <Reveal className={`${styles.frame} ${styles.frameBack}`} delay={150}>
            <GarmentArt garment="coat" color="#6F5447" backdrop="#9C7F6B" view="styled" label="Basile wool overcoat" />
          </Reveal>
          <Reveal className={`${styles.frame} ${styles.frameFront}`} delay={350}>
            <GarmentArt garment="coat" color="#B98B5E" backdrop="#D8C3B0" speed="slow" label="Odette belted trench in camel" />
          </Reveal>
          <span className={styles.stamp} aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="stamp-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text>
                <textPath href="#stamp-circle">MADE IN SMALL RUNS · MADE TO LAST · </textPath>
              </text>
            </svg>
            <b>06</b>
          </span>
        </div>
      </div>
    </section>
  )
}
