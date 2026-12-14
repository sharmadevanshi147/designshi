import { useRef } from 'react'
import { useInView } from 'framer-motion'
import data from '../../data/github.json'
import { summarise } from './stats'
import styles from './GitHubActivity.module.css'

const SHOWN_WEEKS = 34
const { weeks, total, activeDays, daily, weekly } = summarise(data.days)
const shown = weeks.slice(-SHOWN_WEEKS)

const fmt = (date, opts) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...opts })
const month = week => fmt(week[0].date, { month: 'short' })

/* Label a column when its month differs from the one before it */
const months = shown.map((w, i) => (i > 0 && month(w) !== month(shown[i - 1]) ? month(w) : ''))

/* A live daily streak takes a slot only while there is one worth showing */
const STATS = [
  daily.current > 1
    ? { value: daily.current, label: 'day streak, and counting' }
    : { value: daily.longest, label: 'days in a row at my best' },
  { value: total, label: 'contributions in the past year' },
  { value: activeDays, label: 'days spent building' },
]

export default function GitHubActivity() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <section className={styles.section} id="github" aria-labelledby="github-title">
      <div className={styles.header}>
        <h2 id="github-title" className={styles.heading}>
          Showing up, <span className="serif">commit by commit</span>.
        </h2>
        <p className={styles.sub}>I don&rsquo;t stop at the mockup. This is my GitHub, where designs turn into working code.</p>
      </div>

      <div ref={ref} className={`${styles.card} ${inView ? styles.seen : ''}`}>
        <span className="tape" aria-hidden="true" />

        <div className={styles.top}>
          <p className={styles.lead}>
            <b>{weekly.longest}</b>
            <span>{weekly.current === weekly.longest ? 'weeks in a row, and counting' : 'weeks in a row, my longest streak'}</span>
          </p>
          <ul className={styles.stats}>
            {STATS.map(s => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}
          </ul>
        </div>

        <div
          className={styles.graph}
          style={{ '--weeks': shown.length }}
          role="img"
          aria-label={`GitHub contribution calendar from ${fmt(shown[0][0].date, { day: 'numeric', month: 'long', year: 'numeric' })} to ${fmt(data.days.at(-1).date, { day: 'numeric', month: 'long', year: 'numeric' })}`}
        >
          {months.map((m, i) => <span key={`m${i}`} className={styles.month} style={{ gridColumn: i + 1 }}>{m}</span>)}
          {shown.map((week, w) => week.map((d, r) => (
            <i
              key={d.date}
              data-level={d.level}
              style={{ gridColumn: w + 1, gridRow: r + 2, '--d': `${w * 22}ms` }}
              title={`${d.count || 'No'} contribution${d.count === 1 ? '' : 's'}, ${fmt(d.date, { day: 'numeric', month: 'short' })}`}
            />
          )))}
        </div>

        <div className={styles.foot}>
          <p className={styles.legend} aria-hidden="true">
            Less {[0, 1, 2, 3, 4].map(l => <i key={l} data-level={l} />)} More
          </p>
          <a className={styles.link} href={`https://github.com/${data.user}`} target="_blank" rel="noopener noreferrer">
            See my GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
