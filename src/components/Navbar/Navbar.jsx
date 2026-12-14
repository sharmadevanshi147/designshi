import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { PERSON } from '../../data/content'
import styles from './Navbar.module.css'

const EXPO = [0.16, 1, 0.3, 1]

const LINKS = [
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Life', id: 'life' },
  { label: 'Experience', id: 'experience' },
]

const THEME_ICONS = {
  light: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  ),
  dark: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
}

/* Floating pill. Hides on scroll down, returns on scroll up, and turns dark over
   any section marked data-nav="dark". */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [onDark, setOnDark] = useState(false)
  const reduce = useReducedMotion()
  const { theme, cycleTheme } = useTheme()
  const isHome = useLocation().pathname === '/'

  useEffect(() => {
    let last = window.scrollY
    let turn = last // where the scroll direction last changed
    let down = true
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (y !== last && y > last !== down) {
        down = y > last
        turn = last
      }
      last = y
      /* Measured from the turn, so slow scrolling counts as much as fast */
      if (y < 400) setHidden(false)
      else if (Math.abs(y - turn) > 12) setHidden(down)
      setOnDark([...document.querySelectorAll('[data-nav="dark"]')].some(el => {
        const r = el.getBoundingClientRect()
        return r.top < 42 && r.bottom > 42
      }))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* On the home page, glide there. From a case study, the link navigates. */
  const glide = id => e => {
    if (!isHome) return
    e.preventDefault()
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className={[styles.nav, scrolled && styles.scrolled, hidden && styles.hidden, onDark && styles.onDark].filter(Boolean).join(' ')}>
      <Link to="/" className={`serif ${styles.logo}`} aria-label="Devanshi Sharma, home" onClick={glide()}>
        Devanshi Sharma
      </Link>

      <nav aria-label="Primary">
        <ul className={styles.links}>
          {LINKS.map(l => (
            <li key={l.id}><Link to={`/#${l.id}`} className={styles.link} onClick={glide(l.id)}>{l.label}</Link></li>
          ))}
        </ul>
      </nav>

      <div className={styles.right}>
        <button type="button" className={styles.toggle} onClick={cycleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <motion.span
            key={theme}
            initial={reduce ? false : { scale: 0.5, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: EXPO }}
          >
            {THEME_ICONS[theme]}
          </motion.span>
        </button>
        <a href={PERSON.resume} target="_blank" rel="noopener noreferrer" className={styles.resume}>
          Résumé <span aria-hidden="true">↗</span>
        </a>
        <a href={`mailto:${PERSON.email}`} className={styles.hi}>
          <span className={styles.dot} aria-hidden="true" />
          Say hi
        </a>
      </div>
    </header>
  )
}
