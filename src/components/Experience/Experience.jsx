import { motion, useReducedMotion } from 'framer-motion'
import { CERTS, EDUCATION, EXPERIENCE, LEADERSHIP, PERSON } from '../../data/content'
import styles from './Experience.module.css'

const EXPO = [0.16, 1, 0.3, 1]
const NOTES = [['Education', EDUCATION], ['Certifications', CERTS], ['Leadership', LEADERSHIP]]

/* Heading stays in view on the left while the chapters scroll past, latest first. */
export default function Experience() {
  const reduce = useReducedMotion()
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px' },
    transition: { duration: 0.7, ease: EXPO },
  }

  return (
    <section className={styles.section} id="experience" aria-labelledby="experience-title">
      <aside className={styles.side}>
        <h2 id="experience-title" className={styles.heading}>
          The chapters <span className="serif">so far</span>.
        </h2>
        <p className={styles.sideText}>
          From testing screens as an intern to shipping my designs as React code. Latest chapter first.
        </p>
        <a className={styles.resume} href={PERSON.resume} target="_blank" rel="noopener noreferrer">
          Read my résumé <span aria-hidden="true">↗</span>
        </a>
      </aside>

      <div className={styles.jobs}>
        {EXPERIENCE.map((job, i) => (
          /* The wrapper animates so the card's own hover transform still works */
          <motion.div key={job.company} {...reveal}>
            <article className={styles.job}>
              <h3 className={styles.company}>
                {job.company}
                {job.current && <span className={styles.now}>Now</span>}
              </h3>
              <dl className={styles.facts}>
                <div><dt>Chapter</dt><dd>{EXPERIENCE.length - i}</dd></div>
                <div><dt>Role</dt><dd>{job.role}</dd></div>
                <div><dt>When</dt><dd>{job.period}</dd></div>
                <div><dt>Where</dt><dd>{job.mode}</dd></div>
              </dl>
              <ul className={styles.points}>
                {job.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          </motion.div>
        ))}

        <motion.div {...reveal}>
          <article className={styles.job}>
            <h3 className={styles.company}>In the margins</h3>
            <div className={styles.notes}>
              {NOTES.map(([label, items]) => (
                <section key={label} aria-label={label}>
                  <h4>{label}</h4>
                  <ul data-short={items.every(n => !n.detail) || undefined}>
                    {items.map(n => (
                      <li key={n.title}><b>{n.title}</b><span>{n.place || n.detail}</span></li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  )
}
