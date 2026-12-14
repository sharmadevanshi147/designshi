import { useEffect, useRef, useState } from 'react'
import { preloadHome } from './preload'
import styles from './Splash.module.css'

/*
  Opening splash: the notebook's first page. A pencil underlines the name as the
  home page loads, then the page turns to reveal it.

  Shows once per browser session, only when the visit starts on the home page.
  Any click or key turns the page early, and visitors who prefer reduced motion
  never see it. index.html runs the same check before first paint (html.splash).
*/

const SEEN_KEY = 'designshi:splash-seen'
const MIN_MS = 1500   // long enough to read the name
const MAX_MS = 8000   // on a very slow connection, open anyway
const TURN_MS = 1350  // both sheets, see .sheet in the stylesheet
const STROKE = 'M4 15 C 60 5, 118 6, 172 11 S 290 18, 340 9 S 388 8, 396 11'

export const shouldSplash = () => document.documentElement.classList.contains('splash')

export default function Splash({ onDone }) {
  const [phase, setPhase] = useState('loading') // loading → ready → open
  const [progress, setProgress] = useState(0)
  const [tip, setTip] = useState({ x: 4, y: 15 })
  const stroke = useRef(null)
  const done = useRef(onDone)
  done.current = onDone

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'

    let loaded = 0
    let opening = false
    let raf
    let timer
    const start = performance.now()
    const length = stroke.current.getTotalLength()
    preloadHome(p => { loaded = p })

    const open = () => {
      if (opening) return
      opening = true
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      clearTimeout(limit)
      setPhase('open')
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* private mode */ }
      root.style.overflow = ''
      root.classList.remove('splash')
      timer = setTimeout(() => done.current?.(), TURN_MS)
    }

    /* The pencil follows real loading, but never outruns the minimum time */
    const tick = now => {
      const p = Math.max(0, Math.min(loaded, (now - start) / MIN_MS))
      const { x, y } = stroke.current.getPointAtLength(p * length)
      setProgress(p)
      setTip({ x, y })
      if (p >= 1) {
        setPhase('ready')
        timer = setTimeout(open, 380)
      } else {
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    const limit = setTimeout(open, MAX_MS)

    window.addEventListener('keydown', open)
    window.addEventListener('pointerdown', open)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      clearTimeout(limit)
      window.removeEventListener('keydown', open)
      window.removeEventListener('pointerdown', open)
      root.style.overflow = ''
    }
  }, [])

  const pct = Math.round(progress * 100)

  return (
    <div className={styles.splash} data-phase={phase}>
      <div className={styles.shade} aria-hidden="true" />
      <div className={`${styles.sheet} ${styles.under}`} aria-hidden="true" />

      <div className={styles.sheet}>
        <div className={styles.center}>
          <p className={styles.name}>De<em>sign</em>shi</p>
          <svg
            className={styles.pencil}
            viewBox="0 0 400 24"
            role="progressbar"
            aria-label="Loading portfolio"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <path
              ref={stroke}
              d={STROKE}
              pathLength="1"
              className={styles.stroke}
              style={{ strokeDashoffset: 1 - progress }}
            />
            {/* Drawn with its point at 0,0 so it can sit on the end of the line */}
            <g transform={`translate(${tip.x} ${tip.y}) rotate(38)`}>
              <path className={styles.wood} d="M0 0 L-5 -13 L5 -13 Z" />
              <path className={styles.lead} d="M0 0 L-1.9 -5 L1.9 -5 Z" />
              <rect className={styles.body} x="-5" y="-47" width="10" height="34" />
              <rect className={styles.rubber} x="-5" y="-54" width="10" height="7" rx="2" />
            </g>
          </svg>
          <p className={styles.status} aria-hidden="true">
            <span>{phase === 'loading' ? 'Opening my notebook' : 'Turn the page'}</span>
            <span>{pct}%</span>
          </p>
        </div>
      </div>
    </div>
  )
}
