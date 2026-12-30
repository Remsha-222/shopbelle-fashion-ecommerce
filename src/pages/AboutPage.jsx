import GarmentArt from '../components/product/GarmentArt'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/ui/Reveal'
import { values } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './AboutPage.module.css'

const timeline = [
  { year: '2019', text: 'Started as a two-person studio sewing samples above a fabric shop.' },
  { year: '2021', text: 'Launched our first edit of eight pieces. It sold out in a fortnight.' },
  { year: '2024', text: 'Partnered with three family-run ateliers for small-run production.' },
  { year: '2026', text: 'The Winter Atelier edit: our most considered collection so far.' },
]

export default function AboutPage() {
  useDocumentTitle('Our story')
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Our story' }]}
        eyebrow="About ShopBelle"
        title={
          <>
            Clothes made <em>slowly,</em> to be worn for years.
          </>
        }
      />

      <section className={`container ${styles.intro}`}>
        <Reveal className={styles.art}>
          <GarmentArt garment="dress" color="#A47864" backdrop="#CDB59E" speed="slow" label="Sienna wrap dress being assembled" />
        </Reveal>
        <Reveal className={styles.copy} delay={150}>
          <p className={styles.lead}>
            ShopBelle began with a simple frustration: beautiful clothes that fell apart after a season, and
            well-made clothes that felt joyless.
          </p>
          <p>
            We design in small seasonal edits, choosing fabrics first and drawing the shapes around them. Every
            piece goes through fittings on real bodies before we commit to a run, and we only make as much as we
            expect to sell.
          </p>
          <p>
            The result is a wardrobe of quiet, warm-toned pieces that work together, so you can own fewer
            things and wear them more.
          </p>
          <p className={styles.disclaimer}>ShopBelle is a fictional brand created for a frontend portfolio project.</p>
        </Reveal>
      </section>

      <section className={`container ${styles.values}`} aria-label="Our values">
        {values.map((value, i) => (
          <Reveal key={value.title} className={styles.value} delay={i * 120}>
            <span className={styles.num}>0{i + 1}</span>
            <h2>{value.title}</h2>
            <p>{value.text}</p>
          </Reveal>
        ))}
      </section>

      <section className={`container ${styles.timeline}`} aria-labelledby="timeline-title">
        <h2 id="timeline-title">
          A short <em>history</em>
        </h2>
        <ol>
          {timeline.map((item, i) => (
            <Reveal as="li" key={item.year} delay={i * 100}>
              <strong>{item.year}</strong>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ol>
        <Button to="/shop" size="lg">
          Shop the edit
        </Button>
      </section>
    </>
  )
}
