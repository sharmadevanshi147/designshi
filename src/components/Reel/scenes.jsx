import { motion } from 'framer-motion'
import { asset } from '../../data/content'
import s from './scenes.module.css'

const EXPO = [0.16, 1, 0.3, 1]
const rise = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: d, duration: 0.7, ease: EXPO },
})

/* ───────────────────────── Shared bits ───────────────────────── */

function TitleCard({ kicker, children, tint }) {
  return (
    <div className={s.title} style={{ '--t': tint }}>
      <motion.p className={s.kick} {...rise(0.1)}>{kicker}</motion.p>
      <motion.h4 className={s.big} {...rise(0.25)}>{children}</motion.h4>
    </div>
  )
}

function EndCard({ name, lines, tint }) {
  return (
    <div className={s.end} style={{ '--t': tint }}>
      <motion.div className={s.endName} initial={{ scale: 1.3, opacity: 0, letterSpacing: '0.3em' }} animate={{ scale: 1, opacity: 1, letterSpacing: '-0.04em' }} transition={{ duration: 0.9, ease: EXPO }}>
        {name}
      </motion.div>
      <div className={s.endLines}>
        {lines.map((l, n) => (
          <motion.span key={l} {...rise(0.4 + n * 0.12)}>{l}</motion.span>
        ))}
      </div>
    </div>
  )
}

function Phone({ children, className = '' }) {
  return (
    <div className={`${s.phone} ${className}`}>
      <div className={s.notch} />
      <div className={s.screen}>{children}</div>
    </div>
  )
}

function Shot({ src, alt, from = 1.12 }) {
  return (
    <motion.img
      className={s.shot}
      src={src}
      alt={alt}
      loading="lazy"
      initial={{ scale: from, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 3.4, ease: 'easeOut' }}
    />
  )
}

/* ───────────────────────── Fold Health ───────────────────────── */

const FOLD = '#EA5DB4'

function FoldBrief() {
  return (
    <TitleCard kicker="Client request · Digital insurance ID" tint={FOLD}>
      Put the patient’s insurance card <em>in their pocket.</em>
    </TitleCard>
  )
}

const FIELDS = [
  ['Plan name', 'Gold PPO 2025'],
  ['Member ID', '123-456-789-1011'],
  ['In-network deductible', '$1,500'],
  ['Out-of-network OOP max', '$6,000'],
  ['Third-party administrator', 'TPA · Theme 2'],
]

function FoldConfigure() {
  return (
    <div className={s.split}>
      <div className={s.panel}>
        <p className={s.panelHead}>New plan <span>1 Plan info — 2 Cost sharing</span></p>
        {FIELDS.map(([k, v], n) => (
          <div key={k} className={s.field}>
            <span>{k}</span>
            <motion.b initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 0.3 + n * 0.45, duration: 0.5, ease: 'linear' }}>{v}</motion.b>
          </div>
        ))}
      </div>
      <div className={s.previewCol}>
        <p className={s.mini}>Live preview</p>
        <motion.div
          className={s.idcard}
          animate={{ background: ['linear-gradient(135deg,#FFE3EE,#FFC2D9)', 'linear-gradient(135deg,#FFF1D6,#FFD58A)', 'linear-gradient(135deg,#2A2424,#141212)'], color: ['#141212', '#141212', '#F4EEE3'] }}
          transition={{ duration: 3.6, times: [0, 0.5, 1], delay: 0.4 }}
        >
          <span className={s.idLogo}>●● Health Plan</span>
          <span className={s.idLabel}>Member</span>
          <b>{'{PATIENT NAME}'}</b>
          <span className={s.idLabel}>Member ID</span>
          <b>123-456-789-1011</b>
          <div className={s.idRow}><span>Deductible<br /><b>$1,500</b></span><span>OOP max<br /><b>$6,000</b></span></div>
          <motion.i className={s.idBar} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2.2, duration: 0.6 }} />
        </motion.div>
        <div className={s.swatches}>
          {['#FFC2D9', '#FFD58A', '#141212'].map((c, n) => (
            <motion.i key={c} style={{ background: c }} animate={{ scale: [1, 1.35, 1] }} transition={{ delay: 0.4 + n * 1.8, duration: 0.5 }} />
          ))}
          <span>Client themes</span>
        </div>
      </div>
    </div>
  )
}

function FoldPatient() {
  return (
    <div className={s.center}>
      <Phone>
        <p className={s.appHead}>My Insurance IDs</p>
        <div className={s.flipWrap}>
          <motion.div className={s.flip} initial={{ rotateY: 0 }} animate={{ rotateY: [0, 0, 180, 180, 360] }} transition={{ duration: 3.6, times: [0, 0.3, 0.45, 0.8, 1] }}>
            <div className={`${s.face} ${s.front}`}>
              <span className={s.idLogo}>●● Health Plan</span>
              <b>Jane Doe</b>
              <span>ID 123-456-789</span>
              <span>Dependents · 2</span>
            </div>
            <div className={`${s.face} ${s.back}`}>
              <span>RxBIN 610415</span>
              <span>RxPCN MTL</span>
              <span>Administered by TPA</span>
            </div>
          </motion.div>
        </div>
        <motion.div className={s.pill} {...rise(1.2)}>Show at check-in</motion.div>
        <motion.div className={s.pillGhost} {...rise(1.4)}>Add dependent card</motion.div>
      </Phone>
      <motion.p className={s.sideNote} {...rise(0.6)}>Subscribers <em>and</em> dependents.<br />Front, back, always on hand.</motion.p>
    </div>
  )
}

function FoldTeams() {
  const dots = Array.from({ length: 112 })
  return (
    <div className={s.teams}>
      <motion.p className={s.mini} {...rise(0)}>Implementation team · module access</motion.p>
      <motion.div className={s.dotGrid} initial={{ opacity: 1, scale: 1 }} animate={{ opacity: [1, 1, 0], scale: [1, 1, 0.2] }} transition={{ duration: 2.6, times: [0, 0.75, 1] }}>
        {dots.map((_, n) => (
          <motion.i key={n} initial={{ background: 'rgba(244,238,227,.14)' }} animate={{ background: '#EA5DB4' }} transition={{ delay: 0.1 + n * 0.014, duration: 0.1 }} />
        ))}
      </motion.div>
      <motion.p className={s.counter} initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 2.6, times: [0, 0.75, 1] }}>
        Selecting 112 providers… <span>again.</span>
      </motion.p>
      <motion.div className={s.chip} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.5, type: 'spring', stiffness: 300, damping: 18 }}>
        <span className={s.check}>✓</span> Team · Care North <b>112 providers</b>
      </motion.div>
      <motion.p className={s.caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.9 }}>
        Provider Teams + Clone Configuration: <b>hundreds of clicks → one.</b>
      </motion.p>
    </div>
  )
}

function FoldAI() {
  const lines = [
    ['72-year-old with Type 2 diabetes, A1c trending up over 2 visits', 1],
    ['Missed last two lab orders; outreach pending', 2],
    ['Enrolled in CCM program, step 3 of 6: referral', 3],
  ]
  return (
    <div className={s.ai}>
      <div className={s.aiCard}>
        <p className={s.aiHead}><span className={s.spark}>✦</span> AI chart synopsis</p>
        {lines.map(([t, c], n) => (
          <motion.p key={t} className={s.aiLine} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + n * 0.7 }}>
            {t} <motion.sup initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + n * 0.7, type: 'spring' }}>[{c}]</motion.sup>
          </motion.p>
        ))}
        <motion.div className={s.sources} {...rise(2.6)}>
          <span>[1] Labs · 03/12</span><span>[2] Orders log</span><span>[3] Care program</span>
        </motion.div>
      </div>
      <motion.p className={s.sideNote} {...rise(1)}>Every claim <em>cited</em>.<br />Clinicians trust what they can check.</motion.p>
    </div>
  )
}

function FoldEnd() {
  return <EndCard name="Fold Health" tint={FOLD} lines={['1M+ lives managed', '70% less config time', '25+ workflows · 50+ enhancements']} />
}

/* ───────────────────────── Goodreads ───────────────────────── */

const GR = '#F5B83D'

function GrSurvey() {
  const bars = [['Bored', 100], ['Frustrated', 84], ['Neutral', 46], ['Delighted', 12]]
  return (
    <div className={s.survey}>
      <motion.p className={s.q} {...rise(0)}>“How do you usually feel using Goodreads?”</motion.p>
      {bars.map(([k, v], n) => (
        <div key={k} className={s.bar}>
          <span>{k}</span>
          <motion.i style={{ background: n < 2 ? GR : 'rgba(244,238,227,.25)' }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ delay: 0.4 + n * 0.18, duration: 1, ease: EXPO }} />
        </div>
      ))}
      <motion.p className={s.caption} {...rise(1.8)}>Survey of readers, mostly 20–25. Illustrative scale; the top two answers are real.</motion.p>
    </div>
  )
}

function GrTeardown() {
  const notes = [
    { x: '14%', y: '20%', t: 'No onboarding' },
    { x: '58%', y: '34%', t: 'Flat hierarchy' },
    { x: '22%', y: '62%', t: 'Generic recs' },
    { x: '64%', y: '72%', t: 'Hard to find friends' },
  ]
  return (
    <div className={s.teardown}>
      <div className={s.oldUi}>
        <i style={{ height: '12%' }} /><i style={{ height: '30%' }} /><i style={{ height: '18%' }} /><i style={{ height: '22%' }} />
      </div>
      {notes.map((n, k) => (
        <motion.div key={n.t} className={s.note} style={{ left: n.x, top: n.y }} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 + k * 0.5, type: 'spring', stiffness: 320, damping: 16 }}>
          <b>{k + 1}</b>{n.t}
        </motion.div>
      ))}
      <motion.p className={s.stamp} initial={{ scale: 2, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ delay: 2.4, duration: 0.3 }}>Heuristic teardown</motion.p>
    </div>
  )
}

function GrScreens() {
  return <Shot src={asset('img/goodreads/goodreads-screen-dashboard.webp')} alt="Redesigned Goodreads dashboard screens" />
}

function GrDiscover() {
  return <Shot src={asset('img/goodreads/goodreads-screen-discover.webp')} alt="Redesigned Goodreads discover screens" from={1.18} />
}

function GrChallenge() {
  const C = 2 * Math.PI * 70
  return (
    <div className={s.center}>
      <div className={s.ringWrap}>
        <svg viewBox="0 0 160 160" className={s.ring}>
          <circle cx="80" cy="80" r="70" stroke="rgba(244,238,227,.12)" strokeWidth="12" fill="none" />
          <motion.circle cx="80" cy="80" r="70" stroke={GR} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - 24 / 30) }} transition={{ duration: 2, ease: EXPO, delay: 0.3 }} transform="rotate(-90 80 80)" />
        </svg>
        <div className={s.ringText}><b>24<span>/30</span></b><span>books this year</span></div>
      </div>
      <motion.p className={s.sideNote} {...rise(1.2)}>The reading challenge,<br />now something you <em>see</em>.</motion.p>
    </div>
  )
}

function GrEnd() {
  return <EndCard name="Goodreads" tint={GR} lines={['Research → IA → component library', '14 screens rebuilt', 'From “bored” to bookish']} />
}

/* ───────────────────────── Balnce ───────────────────────── */

const BL = '#FF6A3D'

function BlDoom() {
  return (
    <div className={s.center}>
      <Phone>
        <div className={s.feed}>
          {Array.from({ length: 12 }).map((_, n) => <i key={n} style={{ height: 40 + (n % 3) * 26 }} />)}
          {Array.from({ length: 12 }).map((_, n) => <i key={`b${n}`} style={{ height: 40 + (n % 3) * 26 }} />)}
        </div>
      </Phone>
      <div className={s.doomText}>
        <motion.b initial={{ opacity: 0 }} animate={{ opacity: 1 }}>3h 42m</motion.b>
        <span>scrolled today</span>
        <motion.p className={s.sideNote} {...rise(1)}>What if putting the phone down <em>paid</em>?</motion.p>
      </div>
    </div>
  )
}

function BlGoal() {
  return (
    <div className={s.goal}>
      <motion.p className={s.q} {...rise(0)}>Set a daily screen-time goal</motion.p>
      <div className={s.slider}>
        <motion.i className={s.sliderFill} initial={{ width: '82%' }} animate={{ width: '40%' }} transition={{ delay: 0.5, duration: 1.4, ease: EXPO }} />
        <motion.b className={s.knob} initial={{ left: '82%' }} animate={{ left: '40%' }} transition={{ delay: 0.5, duration: 1.4, ease: EXPO }} />
      </div>
      <div className={s.ticks}><span>0h</span><span>2h</span><span>4h</span><span>6h</span></div>
      <motion.p className={s.goalVal} {...rise(1.6)}>2h 00m / day</motion.p>
      <div className={s.apps}>
        {['Reels', 'Shorts', 'X', 'Games'].map((a, n) => (
          <motion.span key={a} initial={{ opacity: 1 }} animate={{ opacity: 0.35, textDecoration: 'line-through' }} transition={{ delay: 2 + n * 0.2 }}>{a}</motion.span>
        ))}
      </div>
    </div>
  )
}

function BlFocus() {
  const C = 2 * Math.PI * 64
  return (
    <div className={s.center}>
      <div className={s.ringWrap}>
        <svg viewBox="0 0 160 160" className={s.ring}>
          <circle cx="80" cy="80" r="64" stroke="rgba(244,238,227,.1)" strokeWidth="14" fill="none" />
          <motion.circle cx="80" cy="80" r="64" stroke={BL} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: 0 }} animate={{ strokeDashoffset: C }} transition={{ duration: 2.4, ease: 'linear' }} transform="rotate(-90 80 80)" />
        </svg>
        <div className={s.ringText}><b>25:00</b><span>focus session</span></div>
      </div>
      <div className={s.coins}>
        {[0, 1, 2].map(n => (
          <motion.i key={n} initial={{ y: -140, opacity: 0, rotateY: 0 }} animate={{ y: 0, opacity: 1, rotateY: 720 }} transition={{ delay: 2.3 + n * 0.18, type: 'spring', stiffness: 260, damping: 14 }}>B</motion.i>
        ))}
        <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8 }}>+20 coins</motion.span>
      </div>
    </div>
  )
}

function BlScreens() {
  return <Shot src={asset('img/balnce/balnce-home.webp')} alt="Balnce home dashboard on a phone" from={1.3} />
}

function BlReward() {
  return (
    <div className={s.center}>
      <motion.div className={s.coupon} initial={{ rotate: -6, scale: 0.6, opacity: 0 }} animate={{ rotate: -3, scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 }}>
        <span className={s.mini}>Reward unlocked</span>
        <b>Coffee on us</b>
        <span>Redeemed for 200 coins</span>
        <i className={s.perf} />
      </motion.div>
      <motion.p className={s.sideNote} {...rise(0.9)}>Less screen, <em>real</em> rewards.<br />Partner offers, not guilt.</motion.p>
    </div>
  )
}

function BlEnd() {
  return <EndCard name="Balnce" tint={BL} lines={['Idea → working demo in 24h', '2 judging rounds', 'MLH Track Award nominee']} />
}

export const REELS = {
  fold: {
    tint: FOLD,
    scenes: [
      { label: 'The brief', dur: 3, C: FoldBrief },
      { label: 'Admin config', dur: 4.6, C: FoldConfigure },
      { label: 'Patient app', dur: 4, C: FoldPatient },
      { label: 'Provider teams', dur: 4.6, C: FoldTeams },
      { label: 'AI synopsis', dur: 4.2, C: FoldAI },
      { label: 'Impact', dur: 3.2, C: FoldEnd },
    ],
  },
  goodreads: {
    tint: GR,
    scenes: [
      { label: 'The survey', dur: 3.8, C: GrSurvey },
      { label: 'Teardown', dur: 3.8, C: GrTeardown },
      { label: 'Dashboard', dur: 3.4, C: GrScreens },
      { label: 'Discover', dur: 3.4, C: GrDiscover },
      { label: 'Challenge', dur: 3.4, C: GrChallenge },
      { label: 'Wrap', dur: 3, C: GrEnd },
    ],
  },
  balnce: {
    tint: BL,
    scenes: [
      { label: 'Doomscroll', dur: 3.4, C: BlDoom },
      { label: 'Set a goal', dur: 3.6, C: BlGoal },
      { label: 'Focus & earn', dur: 3.8, C: BlFocus },
      { label: 'The app', dur: 3.2, C: BlScreens },
      { label: 'Rewards', dur: 3.2, C: BlReward },
      { label: '24 hours', dur: 3, C: BlEnd },
    ],
  },
}
