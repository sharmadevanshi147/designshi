import { useState, useEffect } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { METRICS, PERSON } from '../../data/content'
import styles from './Hero.module.css'

const EXPO = [0.16, 1, 0.3, 1]

/* ── Marquee taglines ── */
const MARQUEE_ITEMS = [
  'AI First Product/UX Designer',
  'Turning Creative & Visual Thinking into User Scenarios',
  'From Enterprise Platforms to Consumer Apps',
  'Shipping in Code',
  'Experience with Different Industries',
]

/* settled: skip the entrance, because the splash is what reveals the hero */
export default function Hero({ settled = false }) {
  const shouldReduce = useReducedMotion()
  const still = shouldReduce || settled
  const [atFooter, setAtFooter] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const footer = document.getElementById('contact')
    if (!footer) return
    const obs = new IntersectionObserver(([e]) => {
      setAtFooter(e.isIntersecting)
      if (e.isIntersecting) setScrolled(true)
    }, { rootMargin: '0px 0px -30% 0px' })
    obs.observe(footer)
    return () => obs.disconnect()
  }, [])
  const [morphed, setMorphed] = useState(false)

  /* Devanshi ↔ Designshi — loops continuously */
  useEffect(() => {
    if (shouldReduce) return
    const t1 = setTimeout(() => setMorphed(true), 2400)
    const interval = setInterval(() => {
      setMorphed(prev => !prev)
    }, 4000)
    return () => { clearTimeout(t1); clearInterval(interval) }
  }, [shouldReduce])

  return (
    <section className={styles.hero} id="home" aria-label="Introduction">

      {/* Soft blobs */}
      <div className={styles.deco} aria-hidden="true">
        <div className={styles.decoBlob1} />
        <div className={styles.decoBlob2} />
      </div>

      {/* ── Two-column layout: content left, image right ── */}
      <div className={styles.heroGrid}>

        {/* ── Left column: centered content ── */}
        <div className={styles.leftCol}>

          {/* Greeting */}
          <motion.span
            className={styles.greeting}
            initial={still ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: EXPO }}
          >
            Hi, I&rsquo;m
          </motion.span>

          {/* Name */}
          <motion.div
            className={styles.nameWrap}
            initial={still ? false : { opacity: 0, filter: 'blur(32px)', scale: 0.97 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ delay: 0.55, duration: 1.6, ease: [0.25, 0.1, 0.25, 1] }}
            aria-label={morphed ? 'Designshi' : 'Devanshi'}
          >
            <span className={styles.name}>
              De
              <span className={styles.swapWrap}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={morphed ? 'sign' : 'van'}
                    className={`${styles.swap} ${morphed ? styles.swapPink : ''}`}
                    initial={{ y: '0.9em', opacity: 0, rotateX: -70 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: '-0.9em', opacity: 0, rotateX: 70 }}
                    transition={{ duration: 0.6, ease: EXPO }}
                  >
                    {morphed ? 'sign' : 'van'}
                  </motion.span>
                </AnimatePresence>
              </span>
              shi
            </span>
          </motion.div>

          <motion.h1
            className={styles.statement}
            initial={still ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EXPO }}
          >
            <span className="sr-only">Devanshi Sharma. </span>
            I design complex software that feels <em className="serif">human</em>, and ship it as code.
          </motion.h1>

          {/* Marquee tagline */}
          <motion.div
            className={styles.marqueeWrap}
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            aria-hidden="true"
          >
            <div className={styles.marqueeTrack}>
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span key={i} className={styles.marqueeItem}>
                  {item}
                  <span className={styles.marqueeDot}>✦</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className={styles.ctas}
            initial={still ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6, ease: EXPO }}
          >
            <a
              href="#projects"
              className={styles.ctaPrimary}
              onClick={e => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              See my work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="mailto:designshi186@gmail.com" className={styles.ctaSecondary}>
              Get in touch
            </a>
          </motion.div>

        </div>

        {/* ── Right column: portrait image ── */}
        <motion.div
          className={styles.rightCol}
          initial={still ? false : { opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, ease: EXPO }}
        >
          <div className={styles.portraitWrap}>
            <span className="tape" aria-hidden="true" />
            <img
              src={PERSON.portrait}
              alt="Devanshi Sharma"
              className={styles.portraitImg}
            />
          </div>
        </motion.div>

      </div>

      {/* ── Impact first: the four numbers to leave with ── */}
      <motion.ul
        className={styles.metrics}
        aria-label="Highlights"
        initial={still ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8, ease: EXPO }}
      >
        {METRICS.map(m => (
          <li key={m.value}>
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricLabel}>{m.label}</span>
          </li>
        ))}
      </motion.ul>

      {/* ── Social strip — fixed until the footer, which has the same links ── */}
      <motion.div
        className={styles.socials}
        initial={still ? false : { opacity: 0, x: 20 }}
        animate={atFooter ? { opacity: 0, x: 20, transitionEnd: { visibility: 'hidden' } } : { visibility: 'visible', opacity: 1, x: 0 }}
        transition={{ delay: atFooter || scrolled ? 0 : 1.4, duration: 0.6, ease: EXPO }}
      >
        {[
          {
            label: 'LinkedIn', href: 'https://linkedin.com/in/devanshi-sharma-746470213',
            icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
          },
          {
            label: 'Email', href: 'mailto:designshi186@gmail.com',
            icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="M22 7l-10 7L2 7"/></svg>,
          },
        ].map(({ label, href, icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className={styles.socialLink} aria-label={label}>
            {icon}
          </a>
        ))}
      </motion.div>

    </section>
  )
}
