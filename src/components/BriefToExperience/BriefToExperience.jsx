import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { PERSON, PROJECTS } from '../../data/content'
import github from '../../data/github.json'
import { toWeeks } from '../GitHubActivity/stats'
import styles from './BriefToExperience.module.css'

/*
  A notebook page becomes a laptop, scrubbed by scroll.

  It is one 3D object throughout. Seen from straight above, a closed laptop's
  lid is a flat page, so the sketch is drawn on the lid. Then:

    draw   0.00–0.24  the wireframe draws itself
    wipe   0.26–0.40  a pink line sweeps down, turning paper into metal
    turn   0.38–0.74  it tips up, spins once and opens
    build  0.62–0.80  the sketch comes alive as the product on screen
    title  0.76–0.89  the line slides out from under the laptop
    cta    0.88–0.95

  Sizes are in em, where 1em = 1% of the laptop's width (see .stage).
*/

const SKETCH = [
  'M4 4 H96 V10 H4 Z',
  'M7 7 h.1 M10 7 h.1 M13 7 h.1',
  'M4 14.5 H44',
  'M4 18.5 H30',
  'M4 23 H25.5 V33 H4 Z',
  'M27.5 23 H49 V33 H27.5 Z',
  'M51 23 H72.5 V33 H51 Z',
  'M74.5 23 H96 V33 H74.5 Z',
  'M4 36 H62 V58 H4 Z',
  'M65 36 H96 V58 H65 Z',
  'M8 53 C14 48 17 50 22 46 S31 49 36 43 S47 46 58 39',
  'M69 42 H91',
  'M69 47.5 H91',
  'M69 53 H84',
]
const PINK = 10 // the chart line is drawn in the accent

const weeks = toWeeks(github.days).slice(-30).map(w => w.reduce((n, d) => n + d.count, 0))
const peak = Math.max(...weeks, 1)
const chart = weeks.map((n, i) => `${i ? 'L' : 'M'}${((i / (weeks.length - 1)) * 100).toFixed(1)} ${(38 - (n / peak) * 34).toFixed(1)}`).join(' ')

function Sketch() {
  return (
    <svg className={styles.sketch} viewBox="0 0 100 62">
      {SKETCH.map((d, i) => (
        <path key={i} d={d} pathLength="1" className={i === PINK ? styles.pink : undefined} style={{ '--at': i / SKETCH.length }} />
      ))}
    </svg>
  )
}

/* One small picture per tile: a gauge, bars, switches, a set of swatches */
const TILES = [
  <svg key="gauge" viewBox="0 0 40 24"><path d="M8 20 A12 12 0 0 1 32 20" stroke="#F7CBE3" /><path d="M8 20 A12 12 0 0 1 27 10.3" stroke="#EA5DB4" /></svg>,
  <svg key="bars" viewBox="0 0 40 24"><path d="M8 20 V13 M16 20 V8 M24 20 V11 M32 20 V4" stroke="#F5B83D" /></svg>,
  <svg key="switches" viewBox="0 0 40 24"><path d="M14 7 H26" stroke="#FF8A63" strokeWidth="8" /><path d="M14 18 H26" stroke="#E4DCCF" strokeWidth="8" /><path d="M26 7 h.01 M14 18 h.01" stroke="#fff" strokeWidth="5.4" /></svg>,
  <svg key="swatches" viewBox="0 0 40 24"><path d="M10 12 h.01" stroke="#7FD1C4" strokeWidth="13" /><path d="M20 12 h.01" stroke="#F5B83D" strokeWidth="13" /><path d="M30 12 h.01" stroke="#EA5DB4" strokeWidth="13" /></svg>,
]

/* The sketch, made real: the same layout in colour. Pictures only, no words. */
function Product() {
  return (
    <div className={styles.product}>
      <div className={styles.bar}><i /><i /><i /></div>
      <div className={styles.lines}><i /><i /></div>
      <div className={styles.tiles}>
        {TILES.map((tile, i) => <div key={i} style={{ '--n': i }}>{tile}</div>)}
      </div>
      <div className={styles.panels}>
        <div className={styles.chart} style={{ '--n': 4 }}>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none">
            <path className={styles.area} d={`${chart} L100 40 L0 40 Z`} />
            <path className={styles.line} d={chart} pathLength="1" />
          </svg>
        </div>
        <div className={styles.list} style={{ '--n': 5 }}>
          {PROJECTS.map(p => <p key={p.slug}><i style={{ background: p.tint }} /><i /></p>)}
        </div>
      </div>
    </div>
  )
}

export default function BriefToExperience() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 55%', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const still = useTransform(() => 1) // reduced motion: the finished laptop, no scrubbing
  const p = reduce ? still : smooth

  const ease = { clamp: true }
  const draw = useTransform(p, [0.02, 0.24], [0, 1], ease)
  const wipe = useTransform(p, [0.26, 0.4], [-8, 104], ease)
  const tilt = useTransform(p, [0, 0.24, 0.38, 0.6, 0.74], [14, 0, 24, 70, 78], ease)
  const roll = useTransform(p, [0, 0.24, 0.4], [-7, -3, 0], ease)
  const spin = useTransform(p, [0.38, 0.5, 0.62, 0.76], [0, 70, 235, 360], ease)
  const open = useTransform(p, [0.44, 0.56, 0.74], [0, 62, 102], ease)
  const lift = useTransform(p, [0, 0.36, 0.5, 0.66, 0.76], [0, 0, 6, 28, 21], ease)
  const build = useTransform(p, [0.62, 0.8], [0, 1], ease)
  const titleY = useTransform(p, [0.76, 0.89], [-112, 0], ease)
  const ctaIn = useTransform(p, [0.88, 0.95], [0, 1], ease)
  const ctaY = useTransform(ctaIn, [0, 1], [20, 0])
  const ctaShown = useTransform(ctaIn, v => (v > 0.02 ? 'visible' : 'hidden'))
  const glow = useTransform(p, [0.55, 0.8], [0.25, 1], ease)

  const body = useMotionTemplate`translateY(${lift}em) rotateZ(${roll}deg) rotateY(${spin}deg) rotateX(${tilt}deg)`
  const lid = useMotionTemplate`translateZ(0.2em) rotateX(${open}deg)`
  const paperClip = useMotionTemplate`inset(${wipe}% -10% -10% -10%)`
  const wipeTop = useMotionTemplate`${wipe}%`
  const wipeOn = useTransform(p, [0.26, 0.27, 0.39, 0.4], [0, 1, 1, 0], ease)
  const title = useMotionTemplate`translateY(${titleY}%)`

  return (
    <section ref={ref} className={`${styles.section} ${reduce ? styles.static : ''}`} data-nav="dark" aria-labelledby="brief-title">
      <div className={styles.pin}>
        <motion.div className={styles.glow} style={{ opacity: glow }} aria-hidden="true" />

        <div className={styles.stage} aria-hidden="true">
          <motion.div className={styles.laptop} style={{ transform: body, '--draw': draw, '--build': build }}>
            <div className={styles.base}>
              <div className={styles.deck}>
                <div className={styles.keys} />
                <div className={styles.pad} />
              </div>
              <div className={styles.under} />
              <i className={styles.front} /><i className={styles.back} />
              <i className={styles.left} /><i className={styles.right} />
            </div>

            <motion.div className={styles.lid} style={{ transform: lid }}>
              <div className={styles.screen}><Product /></div>
              <i className={styles.lidFront} /><i className={styles.lidLeft} /><i className={styles.lidRight} />
              <div className={styles.cover}>
                <span className={styles.emblem} />
                <motion.div className={styles.paper} style={{ clipPath: paperClip }}>
                  <div className={styles.rings} />
                  <Sketch />
                </motion.div>
                <motion.div className={styles.sweep} style={{ top: wipeTop, opacity: wipeOn }} />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className={styles.words}>
          <div className={styles.slot}>
            <motion.h2 id="brief-title" className={styles.heading} style={{ transform: title }}>
              Turning briefs into <span className="serif">experiences</span>.
            </motion.h2>
          </div>
          <motion.a
            className={styles.cta}
            href={`mailto:${PERSON.email}`}
            style={{ opacity: ctaIn, y: ctaY, visibility: ctaShown }}
          >
            Send me your brief
          </motion.a>
        </div>
      </div>
    </section>
  )
}
