import { motion, useReducedMotion } from 'framer-motion'
import { PERSON, SKILLS } from '../../data/content'
import styles from './About.module.css'

const EXPO = [0.16, 1, 0.3, 1]

export default function About() {
  const reduce = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-8% 0px' },
    transition: { duration: 0.8, ease: EXPO, delay },
  })

  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <motion.h2 id="about-title" className={styles.heading} {...reveal()}>
        I design for the person <span className="serif">behind the screen</span>.
      </motion.h2>

      <div className={styles.story}>
        <motion.p className={styles.bio} {...reveal(0.05)}>
          I design complex products that feel <em className="serif">human</em>, thinking about everything
          a user feels because of the product, not just while using it.
        </motion.p>
        <motion.div className={styles.more} {...reveal(0.12)}>
          <p>
            I start by taking the problem apart and picturing the person working on the workflow.
            Then I shape each detail around every step they take.
          </p>
          <p>
            2+ years across enterprise SaaS, startups and freelance. Currently <b>expanding design
            systems</b>, creating outcome-oriented workflows and running heuristic audits at Fold Health.
          </p>
          <a className={styles.resume} href={PERSON.resume} target="_blank" rel="noopener noreferrer">
            Download résumé <span aria-hidden="true">↓</span>
          </a>
        </motion.div>
      </div>

      <div className={styles.kit}>
        <h3 className={styles.kitTitle}>What’s in my <span className="serif">pencil case</span></h3>
        <div className={styles.groups}>
          {SKILLS.map((g, i) => (
            <motion.div key={g.group} className={styles.group} {...reveal(i * 0.07)}>
              <h4>{g.group}</h4>
              <ul>{g.items.map(it => <li key={it}>{it}</li>)}</ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
