import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { PROJECTS } from '../../data/content'
import Reel from '../Reel/Reel'
import styles from './Projects.module.css'

const EXPO = [0.16, 1, 0.3, 1]

/* One taped-in page per project: the name and its one-line story lead, the
   numbers back them up, and the animated intro shows the work moving. */
function ProjectPage({ project: p, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const reduce = useReducedMotion()

  const rise = delay => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: inView || reduce ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, ease: EXPO, delay },
  })

  return (
    <article
      ref={ref}
      className={`${styles.page} ${index % 2 ? styles.flip : ''}`}
      style={{ '--tint': p.tint, '--tape': p.tint, '--ink-l': p.ink, '--i': index, '--tape-at': `${[50, 24, 76][index % 3]}%` }}
      aria-labelledby={`project-${p.slug}`}
    >
      <span className="tape" aria-hidden="true" />

      <motion.div className={styles.info} {...rise(0.05)}>
        <p className={`mono ${styles.meta}`}>
          <span className={styles.num}>{p.num}</span>
          <span>{p.kicker}</span>
          <span>{p.year}</span>
        </p>

        <h3 id={`project-${p.slug}`} className={styles.name}>{p.name}</h3>
        <p className={`serif ${styles.title}`}>{p.title}</p>
        <p className={styles.blurb}>{p.blurb}</p>

        <dl className={styles.stats}>
          {p.stats.map(s => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>

        <Link to={`/projects/${p.slug}`} className={styles.cta} aria-label={`Read the story: ${p.name}`}>
          Read the story
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </motion.div>

      <motion.div className={styles.media} {...rise(0.18)}>
        <Reel id={p.reel} label={p.name} />
      </motion.div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className={styles.projects} id="projects" aria-labelledby="projects-title">
      <div className={styles.header}>
        <h2 id="projects-title" className={styles.heading}>
          Work worth <span className="serif">bookmarking</span>.
        </h2>
        <p className={styles.subheading}>
          Three stories, and what changed because of them. Watch the short intro, or open one for the full read.
        </p>
      </div>

      <div className={styles.stack}>
        {PROJECTS.map((p, i) => <ProjectPage key={p.slug} project={p} index={i} />)}
      </div>
    </section>
  )
}
