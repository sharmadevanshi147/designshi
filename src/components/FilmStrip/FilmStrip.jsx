import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PHOTOS } from '../../data/content'
import styles from './FilmStrip.module.css'

const COUNT = PHOTOS.length

/*
  Life outside the Figma file, as a strip of film that drifts past.
  Hover or focus pauses it; open a photo to see the design thought behind it.
*/
export default function FilmStrip() {
  const [open, setOpen] = useState(null)
  const reduce = useReducedMotion()
  const opener = useRef(null)
  const dialog = useRef(null)
  const isOpen = open !== null

  const step = useCallback(d => setOpen(n => (n === null ? n : (n + d + COUNT) % COUNT)), [])
  const show = (i, e) => { opener.current = e.currentTarget; setOpen(i) }

  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    dialog.current?.querySelector('[data-close]')?.focus()

    const onKey = e => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab' && dialog.current) {
        /* Keep focus inside the viewer */
        const els = [...dialog.current.querySelectorAll('button')]
        const first = els[0]
        const last = els[els.length - 1]
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault()
          const target = e.shiftKey ? last : first
          target.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = before
      opener.current?.focus({ preventScroll: true })
    }
  }, [isOpen, step])

  /* The second copy makes the loop seamless; it is hidden from assistive tech */
  const strip = reduce ? PHOTOS : [...PHOTOS, ...PHOTOS]
  const photo = isOpen ? PHOTOS[open] : null

  return (
    <section id="life" className={styles.section} aria-labelledby="life-title">
      <div className={styles.header}>
        <h2 id="life-title" className={styles.heading}>
          Designing moments <span className="serif">inspired by life</span>.
        </h2>
        <p className={styles.sub}>
          The world outside the Figma file keeps teaching me design. Open any photo to see what it taught me.
        </p>
      </div>

      <div className={`${styles.viewport} ${isOpen ? styles.paused : ''}`}>
        <ul className={styles.track}>
          {strip.map((p, i) => {
            const copy = i >= COUNT
            return (
              <li key={i} className={styles.cell} aria-hidden={copy || undefined}>
                <button
                  type="button"
                  className={styles.photo}
                  onClick={e => show(i % COUNT, e)}
                  tabIndex={copy ? -1 : 0}
                  aria-label={`Open photo: ${p.alt}`}
                >
                  <img src={p.src} alt="" loading="lazy" decoding="async" />
                </button>
                <span className={styles.num} aria-hidden="true">{p.n}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <AnimatePresence>
        {photo && (
          <motion.div
            ref={dialog}
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.figure
              key={open}
              className={styles.print}
              initial={reduce ? false : { scale: 0.9, rotate: -3, opacity: 0 }}
              animate={{ scale: 1, rotate: reduce ? 0 : -1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <img src={photo.src} alt={photo.alt} />
              <figcaption>{photo.note}</figcaption>
            </motion.figure>

            <div className={styles.controls} onClick={e => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">←</button>
              <span className="mono" aria-live="polite">{open + 1} / {COUNT}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">→</button>
              <button type="button" data-close onClick={() => setOpen(null)} aria-label="Close photo">✕</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
