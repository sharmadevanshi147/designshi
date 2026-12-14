import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion'
import { PERSON, asset } from '../../data/content'
import styles from './Footer.module.css'

const HELLO = 'Hope you enjoyed my work, this is for you.'
const NAME = 'Devanshi Sharma'
const PINKS = ['#F472B6', '#FFFFFF', '#FBC4DE']

/* Letters jump one after another: once on arrival, then on hover. A jump in
   progress always finishes first, so moving the mouse can't keep restarting it. */
function JumpingName({ awake }) {
  const reduce = useReducedMotion()
  const letters = useAnimationControls()
  const busy = useRef(false)

  const jump = useCallback(async () => {
    if (busy.current || reduce) return
    busy.current = true
    await letters.start(i => ({
      y: ['0em', '-0.2em', '0em'],
      color: ['#FFFFFF', PINKS[i % 3], '#FFFFFF'],
      transition: { duration: 0.6, delay: i * 0.04, ease: 'easeInOut' },
    }))
    busy.current = false
  }, [letters, reduce])

  useEffect(() => {
    if (!awake) return
    const t = setTimeout(jump, 1900)
    return () => clearTimeout(t)
  }, [awake, jump])

  return (
    <p className={styles.mega} onPointerEnter={jump} aria-hidden="true">
      {NAME.split('').map((ch, i) => (
        <motion.span
          key={i}
          custom={i}
          animate={letters}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </p>
  )
}

/* Walks in along the top of the name, then stands and breathes. It hops only when
   someone clicks it or copies the email. */
function Kitty({ awake, hops, saying, onPet }) {
  const reduce = useReducedMotion()
  const hop = useAnimationControls()

  useEffect(() => {
    if (!hops || reduce) return
    hop.start({
      y: ['0%', '0%', '-22%', '0%', '0%'],
      scaleY: [1, 0.93, 1.03, 0.95, 1],
      transition: { duration: 0.75, times: [0, 0.18, 0.48, 0.8, 1], ease: 'easeInOut' },
    })
  }, [hops, hop, reduce])

  return (
    <motion.button
      type="button"
      className={styles.kitty}
      onClick={onPet}
      aria-label="Pet the kitty"
      initial={reduce ? false : { x: '160%', opacity: 0 }}
      animate={awake ? { x: '0%', opacity: 1 } : undefined}
      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
    >
      {/* waddle while walking in */}
      <motion.span
        className={styles.layer}
        animate={awake && !reduce ? { rotate: [0, -4, 4, -4, 4, -2, 0] } : undefined}
        transition={{ duration: 1.5, delay: 0.3 }}
      >
        <motion.span className={styles.layer} animate={hop}>
          <img className={styles.breathe} src={asset('img/misc/flower-kitty.webp')} alt="" width="1170" height="964" loading="lazy" />
        </motion.span>
      </motion.span>

      <AnimatePresence>
        {awake && (
          <motion.span
            key={saying}
            className={styles.bubble}
            initial={{ scale: 0, rotate: 8 }}
            animate={{ scale: 1, rotate: -4 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 17, delay: saying === HELLO ? 1.7 : 0 }}
          >
            {saying}
          </motion.span>
        )}
      </AnimatePresence>

      {/* a few petals shaken loose by each hop */}
      {hops > 0 && !reduce && (
        <span key={hops} className={styles.petals} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <motion.i
              key={i}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{ x: -50 + i * 22, y: [0, -46 - (i % 3) * 14, 44], opacity: [0, 1, 0], rotate: 220 - i * 70 }}
              transition={{ duration: 1.35, delay: 0.25 + i * 0.03, ease: 'easeOut' }}
            />
          ))}
        </span>
      )}
    </motion.button>
  )
}

export default function Footer() {
  const stageRef = useRef(null)
  const awake = useInView(stageRef, { once: true, margin: '0px 0px -12% 0px' })
  const [hops, setHops] = useState(0)
  const [saying, setSaying] = useState(HELLO)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email)
      setCopied(true)
      setSaying('talk soon!')
      setHops(n => n + 1)
      setTimeout(() => { setCopied(false); setSaying(HELLO) }, 4000)
    } catch {
      window.location.href = `mailto:${PERSON.email}`
    }
  }

  return (
    <footer className={styles.footer} id="contact" data-nav="dark" aria-labelledby="contact-title">
      <div className={styles.inner}>
        <h2 id="contact-title" className={styles.heading}>
          Let’s write the <span className="serif">next chapter</span>.
        </h2>
        <p className={styles.sub}>
          Thanks for taking a sneak peek into my work. Leave a message to explore the canvas with me.
        </p>

        <div className={styles.row}>
          <a className={styles.hi} href={`mailto:${PERSON.email}`} aria-label={`Email ${PERSON.email}`}>
            <span className={styles.ring} aria-hidden="true" />
            <span>Say<br />hi</span>
          </a>

          <div className={styles.links}>
            <button type="button" className={styles.link} onClick={copy}>
              <span>Email</span><b>{PERSON.email}</b><i role="status">{copied ? 'Copied' : 'Copy'}</i>
            </button>
            <a className={styles.link} href="https://linkedin.com/in/devanshi-sharma-746470213" target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span><b>devanshi-sharma</b><i aria-hidden="true">↗</i>
            </a>
            <a className={styles.link} href="https://github.com/sharmadevanshi147" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span><b>sharmadevanshi147</b><i aria-hidden="true">↗</i>
            </a>
            <a className={styles.link} href={PERSON.resume} target="_blank" rel="noopener noreferrer">
              <span>Résumé</span><b>Open the PDF</b><i aria-hidden="true">↗</i>
            </a>
          </div>
        </div>
      </div>

      <div ref={stageRef} className={styles.stage}>
        <Kitty awake={awake} hops={hops} saying={saying} onPet={() => setHops(n => n + 1)} />
        <JumpingName awake={awake} />
      </div>

      <div className={styles.foot}>
        <span>© {new Date().getFullYear()} Devanshi Sharma</span>
        <span>Designed with care, pursuing each workflow like a dream</span>
        <span>Pune, India</span>
      </div>
    </footer>
  )
}
