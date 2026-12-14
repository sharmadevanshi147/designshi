import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { PERSON, PROJECTS } from '../../data/content'
import { CASE_STUDIES } from '../../data/caseStudies'
import Reel from '../../components/Reel/Reel'
import Footer from '../../components/Footer/Footer'
import { CaseStudyBack } from '../../components/CaseStudyNav/CaseStudyNav'
import styles from './CaseStudy.module.css'

const EXPO = [0.16, 1, 0.3, 1]

function Figure({ src, alt, w, h, caption, onZoom }) {
  return (
    <figure className={styles.figure}>
      <button type="button" className={styles.zoom} onClick={() => onZoom({ src, alt })} aria-label={`Enlarge: ${alt}`}>
        <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Block({ b, onZoom }) {
  switch (b.t) {
    case 'p': return <p className={styles.p}>{b.text}</p>
    case 'h': return <h3 className={styles.h3}>{b.text}</h3>
    case 'list': return <ul className={styles.list}>{b.items.map(i => <li key={i}>{i}</li>)}</ul>
    case 'quote': return <blockquote className={styles.quote}>{b.text}</blockquote>
    case 'img': return <Figure {...b} onZoom={onZoom} />
    case 'cols':
      return (
        <div className={styles.cols} style={{ '--n': Math.min(b.items.length, 4) }}>
          {b.items.map(c => (
            <div key={c.label} className={styles.col}>
              <p className="mono">{c.label}</p>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      )
    case 'pao':
      return (
        <div className={styles.pao}>
          {[['Problem', b.problem], ['Approach', b.approach], ['Outcome', b.outcome]].map(([k, v]) => (
            <div key={k} className={`${styles.paoItem} ${k === 'Outcome' ? styles.outcome : ''}`}>
              <p className="mono">{k}</p>
              <p>{v}</p>
            </div>
          ))}
        </div>
      )
    case 'gallery':
      return (
        <div className={styles.gallery} style={{ '--c': b.cols || 2 }}>
          {b.items.map(it => (
            <div key={it.src} className={styles.galleryItem}>
              {it.title && (
                <div className={styles.galleryText}>
                  <h4>{it.title}</h4>
                  <p>{it.desc}</p>
                </div>
              )}
              <Figure src={it.src} alt={it.alt || `${it.title} screens`} w={it.w} h={it.h} onZoom={onZoom} />
            </div>
          ))}
        </div>
      )
    default: return null
  }
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = PROJECTS.find(p => p.slug === slug)
  const study = CASE_STUDIES[slug]
  const reduce = useReducedMotion()
  const [zoom, setZoom] = useState(null)
  const [active, setActive] = useState(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  useEffect(() => {
    if (!project) return
    document.title = `${project.name} — ${PERSON.name}`
    return () => { document.title = `${PERSON.name} — Portfolio` }
  }, [project])

  useEffect(() => {
    if (!study) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    study.sections.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [study])

  useEffect(() => {
    if (!zoom) return
    const onKey = e => e.key === 'Escape' && setZoom(null)
    const opener = document.activeElement
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      opener?.focus?.({ preventScroll: true })
    }
  }, [zoom])

  if (!project || !study) return <Navigate to="/" replace />

  const idx = PROJECTS.indexOf(project)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const rise = d => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: EXPO },
  })

  return (
    <>
      <motion.div className={styles.progress} style={{ scaleX: progress, '--tint': project.tint }} aria-hidden="true" />

      <main id="main" style={{ '--tint': project.tint, '--p-ink-l': project.ink }}>
        <header className={styles.hero}>
          <div className={styles.wrap}>
            <div className={styles.backRow}><CaseStudyBack /></div>
            <motion.p className={`mono ${styles.kicker}`} {...rise(0.05)}>
              <span>Project {project.num}</span><span>{project.kicker}</span><span>{project.year}</span>
            </motion.p>
            <motion.h1 className={styles.h1} {...rise(0.12)}>{project.name}</motion.h1>
            <motion.p className={styles.title} {...rise(0.2)}>{project.title}</motion.p>

            <motion.dl className={styles.meta} {...rise(0.3)}>
              {study.meta.map(([k, v]) => (
                <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
              ))}
            </motion.dl>

            <motion.div className={styles.tldr} {...rise(0.38)}>
              <div className={styles.tldrStats}>
                {project.stats.map(s => (
                  <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
                ))}
              </div>
              <div className={styles.tldrText}>
                <p className="mono">TL;DR · the 20-second read</p>
                <ul>{study.tldr.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </motion.div>

            <motion.div className={styles.reel} {...rise(0.46)}>
              <Reel id={project.reel} label={project.name} />
            </motion.div>
          </div>
        </header>

        <div className={`${styles.wrap} ${styles.body}`}>
          <nav className={styles.toc} aria-label="Sections">
            <p className="mono">In this story</p>
            <ol>
              {study.sections.map((s, n) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={active === s.id ? styles.tocOn : ''}>
                    <span className="mono">{String(n + 1).padStart(2, '0')}</span>{s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className={styles.article}>
            {study.sections.map(s => (
              <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-h`}>
                <p className={`mono ${styles.label}`}>{s.label}</p>
                <h2 id={`${s.id}-h`} className={styles.h2}>{s.title}</h2>
                {s.blocks.map((b, n) => <Block key={n} b={b} onZoom={setZoom} />)}
              </section>
            ))}
          </article>
        </div>

        <section className={styles.next} aria-label="Next case study">
          <Link to={`/projects/${next.slug}`} className={`${styles.wrap} ${styles.nextLink}`} style={{ '--nt': next.tint }}>
            <span className="mono">Next story · {next.num}</span>
            <span className={styles.nextName}>{next.name} <i aria-hidden="true">→</i></span>
            <span className={styles.nextTitle}>{next.title}</span>
          </Link>
          <div className={`${styles.wrap} ${styles.contactStrip}`}>
            <p>Like what you see?</p>
            <a href={`mailto:${PERSON.email}`} className={styles.mail}>{PERSON.email}</a>
            <a href={PERSON.resume} target="_blank" rel="noreferrer" className={styles.res}>Résumé ↗</a>
          </div>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {zoom && (
          <motion.div className={styles.lightbox} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)} role="dialog" aria-modal="true" aria-label={zoom.alt}>
            <motion.img src={zoom.src} alt={zoom.alt} initial={{ scale: 0.92 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 26 }} />
            <button type="button" className={styles.close} onClick={() => setZoom(null)} autoFocus aria-label="Close">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
