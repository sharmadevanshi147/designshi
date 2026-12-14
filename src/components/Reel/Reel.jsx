import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { REELS } from './scenes'
import styles from './Reel.module.css'

/*
  A "product intro video", built from code instead of an MP4: scenes are
  animated React components, so they stay crisp at any size and weigh a few KB.
  Plays only while on screen and loops. Under reduced motion it starts paused
  on the first scene with manual controls.
*/
export default function Reel({ id, label, compact = false }) {
  const reel = REELS[id]
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(!!reduce)
  const playing = inView && !paused
  const scene = reel.scenes[i]

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setI(n => (n + 1) % reel.scenes.length), scene.dur * 1000)
    return () => clearTimeout(t)
  }, [i, playing, scene.dur, reel.scenes.length])

  const Scene = scene.C

  return (
    <div ref={ref} className={`${styles.player} ${compact ? styles.compact : ''}`} style={{ '--tint': reel.tint }}>
      <div className={styles.chrome} aria-hidden="true">
        <span className={styles.rec}><b className={playing ? styles.on : ''} /> {label} · intro</span>
        <span>{String(i + 1).padStart(2, '0')}/{String(reel.scenes.length).padStart(2, '0')} — {scene.label}</span>
      </div>

      <div className={styles.stage} role="img" aria-label={`${label} product intro: ${reel.scenes.map(s => s.label).join(', ')}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            className={styles.scene}
            initial={{ clipPath: 'inset(0 0 0 100%)' }}
            animate={{ clipPath: 'inset(0 0 0 0%)' }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
        <div className={styles.scan} aria-hidden="true" />
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.play}
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play intro' : 'Pause intro'}
        >
          {paused
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>}
        </button>
        <div className={styles.segments}>
          {reel.scenes.map((s, n) => (
            <button
              key={s.label}
              type="button"
              className={styles.seg}
              onClick={() => setI(n)}
              aria-label={`Scene ${n + 1}: ${s.label}`}
              aria-current={n === i}
            >
              <span
                className={styles.fill}
                data-state={n < i ? 'done' : n === i ? (playing ? 'run' : 'hold') : 'todo'}
                style={{ animationDuration: `${s.dur}s` }}
                key={n === i ? `run-${i}-${playing}` : n}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
